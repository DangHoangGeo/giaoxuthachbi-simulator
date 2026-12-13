/* Simulator only. Compare book-plane lighting and export a logical control
 * schedule directly from the same switches and route IDs as the viewer.
 * Run with --write to refresh docs/electrical-grid/board-controls.csv. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { loadStudyModel } = require('./lib/study_model.cjs');
const full = 'Full service · evening', balanced = 'Evening Mass · balanced';
const file = 'docs/electrical-grid/board-controls.csv';
const window = {};
vm.runInNewContext(fs.readFileSync('Thach_Bi_Viewer/simulator/design.js', 'utf8'), { window });
const D = window.CHURCH_SIM_DESIGN;
const study = loadStudyModel(), { SIM: sim, CAT, P, planning } = study;
const apply = name => assert(sim.applyScene(name, { record: false }));
const round = x => +x.toFixed(2);

function bookReport(name) {
  const power = sim.powerSummary(), emitters = sim.emitters();
  const flux = emitters.reduce((sum, e) => sum + (e.interior ? e.lumens : 0), 0);
  for (const blocks of [4, 2]) {
    planning.setLayout(blocks);
    sim.refreshSeating();
    const diffuse = P.indirectIlluminance(flux, sim.room().light);
    // Same book offsets, interreflection and plane as analysis.js seat task.
    const seats = sim.seats().map(q => {
      const x = q.x + (q.book?.[0] ?? .25), z = q.z + (q.book?.[1] ?? 0);
      const p = [x, q.y + .8, z], r = sim.roomCouplingAt(p);
      const gain = r === 1 ? (sim.inWing(x, z) ? .6 : 1) : r > 0 ? .35 : 0;
      const raw = P.illuminance(p, [0,1,0], emitters, sim.GEO.occluders) + gain * diffuse;
      return { lux: raw * sim.state.settings.maintenance, raw, x, z };
    }).sort((a,b) => a.lux - b.lux);
    const min = seats[0], max = seats.at(-1), count = seats.length;
    assert.equal(count, blocks === 4 ? 356 : 352);
    console.log(JSON.stringify({ name, blocks, count, W: round(power.total), towerW: round(power.boards.db2),
      kWh: round(power.kWhService), min: round(min.lux), avg: round(seats.reduce((a,s) => a+s.lux,0)/count),
      max: round(max.lux), minXZ: [round(min.x), round(min.z)], maxXZ: [round(max.x), round(max.z)],
      under200: seats.filter(s => s.lux < 200).length, over300: seats.filter(s => s.lux > 300).length,
      under200atMF70: seats.filter(s => s.raw * .7 < 200).length }));
    if (name !== 'prior aim') assert(min.lux >= 200);
    if (name === balanced) assert(max.lux < 600);
  }
  return power;
}

function checkAim() {
  const design = sim.state.items.map(it => ({ ...it }));
  const old = [];
  for (const it of sim.state.items) {
    const m = /^Reading light · axis (\d+) · ([BH]) (central|outer)( · twin)?$/.exec(it.name);
    if (!m) continue;
    const prev = D.readingPlacement(sim.GEO.axes, m[1], m[2] === 'H' ? 1 : -1, m[3], m[4] ? -1 : 1, D.BEAMS, false);
    if (prev.yaw !== it.yaw) old.push({ ...it, yaw: prev.yaw, tilt: prev.tilt });
  }
  assert.equal(old.length, 28);
  const migrated = D.upgradeReadingAim(old, design, sim.GEO);
  for (const it of migrated) assert.equal(it.yaw, sim.item(it.id).yaw);
  const custom = old.slice(1).map((it, i) => ({ ...it, ...[
    { yaw: 1 }, { pos: [1,2,3] }, { hidden: true }, { beam: 25 }, { circuit: 'L5' }, { lumens: 2026 }
  ][i % 6] }));
  assert.deepEqual(D.upgradeReadingAim(custom, design, sim.GEO), custom);
  const set = list => sim.batch(() => list.forEach(({ id, yaw, tilt }) => sim.update(id, { yaw, tilt }, { record: false })));
  set(old);
  bookReport('prior aim');
  set(migrated);
  const a = bookReport(full);
  apply(balanced);
  const b = bookReport(balanced);
  assert(b.total < a.total && b.boards.db2 < a.boards.db2);
  for (const r of a.byCircuit.filter(c => !['L2','L6','L8','L10','LW'].includes(c.circuit)))
    assert.equal(b.byCircuit.find(c => c.circuit === r.circuit).watts, r.watts, r.circuit);
}

function schedule() {
  const grid = sim.electrical, scenes = Object.keys(sim.SCENES);
  const rows = [['Equipment ID','Name','X m','Y m','Z m','Board','Source','Circuit','Operator label','Function (concept)',
    'Physical channel','Path kind','Upstream feeders','Trunk','Branch','Full service model W', ...scenes]];
  const points = sim.state.items.filter(it => grid.connectionTrace(it.id).length);
  const controls = new Map();
  for (const name of scenes) {
    apply(name);
    for (const it of points) {
      const t = CAT.byId[it.type];
      if (!controls.has(it.id)) controls.set(it.id, []);
      controls.get(it.id).push(t.outlet ? 'manual' : !it.on ? 'off' : t.light ? Math.round(it.dim * 100) + '%' :
        t.fan ? 'step ' + it.speed : t.speaker ? 'on ' + it.level + ' dB' : 'on');
    }
  }
  apply(full);
  const routes = new Set(grid.routes.map(r => r.id));
  for (const it of points) {
    const c = sim.CIRCUITS[it.circuit], t = CAT.byId[it.type];
    const fn = it.circuit === 'E1' ? 'maintained' : t.outlet ? 'manual only' : t.fan ? 'switch / speed' :
      t.speaker ? 'mute / level' : t.mic ? 'mute' : sim.rearTrim(it) ? 'switch / rear wall trim' :
      t.light ? 'switch / dim' : 'switch';
    for (const path of grid.connectionTrace(it.id)) {
      const { upstreamIds, source, kind, trunkId, branchId } = path;
      for (const id of [...upstreamIds, trunkId, branchId].filter(Boolean)) assert(routes.has(id), id);
      if (source === 'EB1') assert.equal(upstreamIds.join(' '), 'feeder:DB2 feeder:EB1');
      rows.push([it.id, it.name, ...it.pos.map(x => x.toFixed(3)), c.board, source, it.circuit, c.label, fn,
        'pending', kind, upstreamIds.join(' '), trunkId || '', branchId, round(sim.itemWatts(it)), ...controls.get(it.id)]);
    }
  }
  assert.equal(points.length, 374);
  assert.equal(rows.length, points.length + 1);
  const csv = rows.map(row => row.map(v => '"' + String(v).replaceAll('"','""') + '"').join(',')).join('\n') + '\n';
  if (process.argv.includes('--write')) fs.writeFileSync(file, csv);
  else assert.equal(fs.readFileSync(file, 'utf8'), csv, 'Refresh board-controls.csv with --write');
  console.log({ points: points.length, modes: scenes.length, routes: routes.size, cable: sim.powerSummary().cable });
}

function checkFeeder() {
  const sub = () => sim.state.items.filter(i => sim.CIRCUITS[i.circuit]?.board === 'DB2');
  const dead = () => {
    assert(sub().every(i => !i.on && sim.itemWatts(i) === 0));
    assert.equal(sim.powerSummary().boards.db2, 0);
    assert(sim.state.items.filter(i => i.circuit === 'E1').every(i => i.on && i.dim === 1));
  };
  const tower = sub().find(i => i.circuit === 'L6').id;
  const socket = sub().find(i => i.circuit === 'P3').id;
  const exit = sim.state.items.find(i => i.circuit === 'E1').id;
  sim.update(socket, { on: true });
  sim.saveScene('test');
  const custom = sim.state.customScenes.at(-1).items;
  custom[exit] = { on: false, dim: 0 };
  custom[socket] = { on: true };
  sim.setFeeder(false);
  dead();
  sim.undo(); assert(sim.item(tower).on);
  sim.redo(); dead();
  apply('All off'); dead();
  apply('test'); dead();
  sim.update(tower, { on: true }); dead();
  apply(balanced); dead();
  const isolated = JSON.stringify(sim.exportLayout());
  sim.setFeeder(true);
  assert(sim.item(tower).on && sim.item(tower).dim === .5 && !sim.item(socket).on);
  apply('test'); assert(!sim.item(socket).on);
  const live = JSON.stringify(sim.exportLayout());
  sim.importLayout(isolated); dead();
  sim.importLayout(live); dead();
  apply('All off');
  sim.setFeeder(true); assert(sub().every(i => !i.on));
  console.log('Feeder, E1, custom scenes, overrides, undo/redo and import passed.');
}

try {
  apply(full);
  checkAim();
  schedule();
  checkFeeder();
} finally { study.dispose(); }
