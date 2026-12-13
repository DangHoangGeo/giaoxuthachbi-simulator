/* Thạch Bi simulator · recommended starting design.
 *
 * Built on the as-drawn timber frame (section sheet 4): every fixture has a
 * structural anchor, and lights never sit above spinning fan blades.
 *  - Reading light: twin-head projectors (28° centre, 36° outer) tilted ±8°
 *    along the nave, on side brackets on the main tie beams and side beams in
 *    the beam lacquer; four wall-plaster heads beside the axis-3 side-wall piers.
 *  - Air: 1.42 m ceiling fans mid-bay over the two side aisles; the reading
 *    beams are narrow enough to miss their blades.
 *  - Festival exterior (L7, off by default): bulb strings on the ridge, eaves,
 *    rear gable, front terrace and tower corners, plus tower-top floods.
 *  - Atmosphere: hidden uplights on top of the tie beams wash the timber roof;
 *    brass chandeliers and pier sconces give the evening character.
 *  - Sanctuary: key lights at ~45° for faces, accents for crucifix,
 *    tabernacle and statues.
 *  - Speech: slim wall-coloured columns in the corners where the side-wall
 *    piers (axes 4–9) meet the walls, time-aligned; veranda pendants for
 *    overflow; courtyard horns off.
 *  - Towers: cornice-coloured light bars and compact floods on the cornice
 *    ledges, behind the lips where they wash upward.
 * Values are a planning starting point to test, not an engineered design.
 */
(() => {
  'use strict';
  const aim = (from, to) => {
    const dx = to[0] - from[0], dy = to[1] - from[1], dz = to[2] - from[2];
    return { yaw: Math.atan2(dz, dx) * 180 / Math.PI, tilt: Math.atan2(dy, Math.hypot(dx, dz)) * 180 / Math.PI };
  };
  const side = z => z < 0 ? 'B' : 'H';
  // Beam faces and soffits that carry the reading heads (engine.js correctStructure). Owner, 8 Nov 2026: the
  // beams must look stronger, so the tie beams are 0.40 m wide (were 0.30) and the side beams 0.30 × 0.46 m
  // (were 0.22 × 0.34, soffit +6.66). The heads stay on the sanctuary face of their beam, cowl at the soffit.
  const BEAMS = { tieHalf: 0.20, sideHalf: 0.15, tieSoffit: 8.59, sideSoffit: 6.54 };
  const BEAMS_BEFORE = { tieHalf: 0.15, sideHalf: 0.11, tieSoffit: 8.59, sideSoffit: 6.66 };
  // Owner, 1 Nov 2026: tie heads toward the sanctuary at ±0.90 m (36°), toward the entrance at ±2.48 m (28°);
  // a tie head aimed toward a bay with a side-aisle fan tilts 5° along the nave (8° otherwise).
  const TIE_Z = { fwd: 0.9, twin: 2.48 }, TIE_AIM_Z = { fwd: 1.0, twin: 2.4 }, TIE_BEAM = { fwd: 36, twin: 28 };
  const facesBeamFan = (k, dir) => dir > 0 ? +k <= 8 : +k >= 4;
  function readingPlacement(A, k, s, block, dir, B = BEAMS, balanced = B === BEAMS) {
    const tie = block === 'central', soffit = tie ? B.tieSoffit : B.sideSoffit, faceX = A[k] + (tie ? B.tieHalf : B.sideHalf);
    const which = dir > 0 ? 'fwd' : 'twin', z = tie ? s * TIE_Z[which] : s * (dir > 0 ? 6.09 : 4.84), fan = tie && facesBeamFan(k, dir);
    const along = Math.tan((fan ? 5 : 8) * Math.PI / 180) * (soffit - 0.8);
    // Book plane, both seating layouts. Keep the longitudinal aim and the old
    // transverse targets available for identifying unedited saved layouts.
    const aimZ = tie ? (balanced && dir > 0 ? 1.6 : TIE_AIM_Z[which]) : (balanced && dir < 0 ? 5.2 : 5.6);
    const target = [A[k] + dir * along, 0.8, s * aimZ];
    return { name: `Reading light · axis ${k} · ${side(s)} ${block}${dir > 0 ? '' : ' · twin'}`, circuit: tie ? 'L1' : 'L2', beam: tie ? TIE_BEAM[which] : 36,
      lumens: tie ? (which === 'fwd' ? 2800 : 1500) : 2300, pos: [faceX, soffit + 0.18, z], anchorY: soffit, ...aim([faceX + 0.085, soffit, z], target) };
  }
  // Moves the 56 reading heads with their beam faces, once. Only heads still at their previous default
  // position and aim move (to the new default position and aim); moved, re-aimed or deleted heads are kept.
  const beamSectionRevision = '2026-11-08-stronger-beams-1';
  function upgradeBeamSections(items, design, geo) {
    const A = geo?.axes, next = new Map(design.map(it => [it.id, it]));
    if (!A) return items;
    return items.map(it => {
      const m = /^Reading light · axis (\d+) · ([BH]) (central|outer)( · twin)?$/.exec(it.name || '');
      const raw = next.get(it.id);
      if (!m || it.type !== 'readingProjector' || !raw || raw.name !== it.name) return it;
      const old = readingPlacement(A, m[1], m[2] === 'B' ? -1 : 1, m[3], m[4] ? -1 : 1, BEAMS_BEFORE);
      const same = it.pos.every((v, i) => Math.abs(v - old.pos[i]) < 0.005) && Math.abs((it.yaw ?? 0) - old.yaw) < 0.05 && Math.abs((it.tilt ?? 0) - old.tilt) < 0.05;
      return same ? { ...it, pos: [...raw.pos], yaw: raw.yaw, tilt: raw.tilt, anchorY: raw.anchorY } : it;
    });
  }
  const readingAimRevision = '2026-12-13-reading-aim-1';
  function upgradeReadingAim(items, design, geo) {
    const next = new Map(design.map(it => [it.id, it]));
    return items.map(it => {
      const m = /^Reading light · axis (\d+) · ([BH]) (central|outer)( · twin)?$/.exec(it.name || '');
      const raw = next.get(it.id);
      if (!m || !geo?.axes || !raw || it.hidden || it.type !== 'readingProjector' ||
          ['type', 'name', 'circuit', 'mount', 'mountYaw', 'anchorY', 'beam', 'lumens', 'cct'].some(k => it[k] !== raw[k]) ||
          it.params?.finish !== raw.params?.finish) return it;
      const old = readingPlacement(geo.axes, m[1], m[2] === 'B' ? -1 : 1, m[3], m[4] ? -1 : 1, BEAMS, false);
      const same = (a, b) => Math.abs(a - b) < 1e-7;
      if (!it.pos.every((v, i) => same(v, old.pos[i])) || !same(it.yaw, old.yaw) || !same(it.tilt, old.tilt)) return it;
      return { ...it, yaw: raw.yaw, tilt: raw.tilt };
    });
  }
  // Shrine lights under the gilded side vaults (1 Nov 2026, owner): X, |Z|, the rib underside (anchorY)
  // under the canopy and the output of each head. MODEL TRANSCRIPTION of the vault in sanctuary.js.
  const SIDE_VAULT_DROP = 0.16;
  const SIDE_VAULT_LIGHTS = {
    // The level vault places the inner rib at +6.063. The heads are set farther back
    // to screen them from sampled nave-centre eyes, with a 0.16 m drop for clearance.
    // Outputs are preliminary model values, not selected-product photometry.
    accent: { x: 47.03, z: 4.14, anchorY: 6.063, lumens: 45 },
    wash: { x: 46.25, z: 4.14, anchorY: 6.063, lumens: 480 }
  };
  // Wing downlights, 1 Nov 2026: bench-block centres (X), the two rows (|Z|), output and optic.
  // Wing roof of 1 Nov 2026 (second round): the heads hang from the 0.22 m purlins with soffits at 1.635 m either side of the wing
  // ridge (X 38.94 and 42.21) and put out 3 000 lm (2 100 lm / 17.5 W at the first issue, X 38.94 / 42.22).
  const WING_DOWNLIGHT = { x: [38.94, 42.21], z: [8.8, 11.4], lumens: 3000, beam: 24, purlinDepth: 0.22 };
  // Where a ledge fitting's optic sits: `reach` beyond its base along mountYaw, `rise` above it.
  const lensAt = (p, mountYaw, reach, rise) => {
    const r = mountYaw * Math.PI / 180;
    return [p[0] + reach * Math.cos(r), p[1] + rise, p[2] + reach * Math.sin(r)];
  };
  // Façade niches of the church's CAD file of 23 Oct 2026 (DWG sheet 1, E01B), adopted by the
  // owner on 24 Oct 2026; built in facade.js. Each row: code, statue type, name, Z, pedestal top,
  // niche crown, face height, niche half-width, jamb mid-height, jamb light length, statue X,
  // lip X. Side niches: 1,198 mm wide, springing +12.308; central niche: 1,422 mm wide,
  // springing +18.893, on the aedicule over the upper storey.
  // Owner, 21 Nov 2026: the central niche takes Our Lady of Grace on the globe (catalogue
  // statueOurLadyOfGrace) in place of the Assumption, and the globe replaces the drawn pedestal, so
  // she stands on the niche floor +15.997, 0.10 m further back; her face is at about +19.15. An
  // optional last field gives the candles' set-back and spacing from the statue.
  const facadeNiches = [
    ['C', 'statueOurLadyOfGrace', 'Our Lady of Grace', 0, 15.997, 19.604, 19.15, 0.711, 17.79, 2.0, 4.18, 3.95, [0.36, 0.47]],
    ['B', 'statuePeter', 'Saint Peter', -5.35, 10.391, 12.907, 12.03, 0.599, 11.35, 1.3, 4.15, 4.05],
    ['H', 'statuePaul', 'Saint Paul', 5.35, 10.391, 12.907, 12.03, 0.599, 11.35, 1.3, 4.15, 4.05]];
  // The central niche as it stood from 24 Oct to 21 Nov 2026: the Assumption on the drawn pedestal.
  const facadeNicheAssumption = ['C', 'statueAssumption', 'Assumption of Our Lady', 0, 16.683, 19.604, 18.98, 0.711, 17.79, 2.0, 4.08, 3.95];
  // The niches of the traced PDF facade (three gables) these replaced, for the one-time move.
  const facadeNichesBefore = [
    ['C', 'statueAssumption', 'Assumption of Our Lady', 0, 11.8, 15.63, 14.1, 0.925, 13.3, 2.0, 2.29, 2.13],
    ['B', 'statuePeter', 'Saint Peter', -5.48, 10.08, 12.61, 11.72, 0.525, 11.05, 1.3, 2.29, 2.13],
    ['H', 'statuePaul', 'Saint Paul', 5.48, 10.08, 12.61, 11.72, 0.525, 11.05, 1.3, 2.29, 2.13]];
  // Statue, three hidden lines and two candles per niche, as placed for a row above.
  function nicheFittings([code, type, name, z, base, crown, face, half, mid, length, nicheX, lipX, candles]) {
    const out = [{ id: `D-FACADE-${code}`, type, name: `Façade statue · ${name}`, circuit: 'DECOR', mount: 'floor', pos: [nicheX, base, z], yaw: 180, mountYaw: 180,
      note: type === 'statueOurLadyOfGrace'
        ? 'USER CONFIRMED subject (owner, 21 Nov 2026: Our Lady of Grace after a reference statue) and place. Generated figure on a globe standing on the niche floor in place of the drawn pedestal. Sculptor, size, material, weight and fixing pending.'
        : `${code === 'C' ? 'USER CONFIRMED subject and place.' : 'PROPOSED subject; owner to confirm the two saints.'} Generated figure on the drawn niche pedestal. Sculptor, size, material, weight and fixing pending.` }];
    const top = [lipX, crown + 0.01, z], down = aim(top, [nicheX - 0.09, face, z]);
    out.push({ id: `L-STATUE-${code}-ARCH`, type: 'nicheArchLine', name: `Hidden arch light · ${name}`, circuit: 'L10', mount: 'wall', pos: top, yaw: down.yaw, tilt: down.tilt, mountYaw: 180, lumens: code === 'C' ? 440 : 300, beam: 60, shadow: false, params: { length: code === 'C' ? 0.8 : 0.5 },
      note: 'CONCEPT: light line in a slot behind a matching lip under the arch; no lamp is seen. Slot, weatherproof product, driver place and access pending.' });
    for (const e of [-1, 1]) {
      const p = [lipX, mid, z + e * (half - 0.02)], a = aim(p, [nicheX + 0.16, mid, z]);
      out.push({ id: `L-STATUE-${code}-JAMB-${e < 0 ? '1' : '2'}`, type: 'nicheJambLine', name: `Hidden jamb light · ${name} · ${e < 0 ? 'B' : 'H'} side`, circuit: 'L10', mount: 'wall', pos: p, yaw: a.yaw, tilt: a.tilt, mountYaw: -e * 90, lumens: code === 'C' ? 260 : 140, beam: 80, shadow: false, params: { length },
        note: 'CONCEPT: light line in a slot behind a matching lip at the front edge of the jamb; no lamp is seen. Slot, weatherproof product, driver place and access pending.' });
      // The central pedestal of the CAD drawing is 0.93 m wide, so its candles stand at the
      // front corners, ahead of the cloud plinth; the side candles stand beside the feet.
      const candle = candles ? [nicheX - candles[0], base, z + e * candles[1]] : code === 'C' && nicheX > 3 ? [nicheX - 0.36, base, z + e * 0.30] : [nicheX - 0.19, base, z + e * (code === 'C' ? 0.47 : 0.31)];
      out.push({ id: `L-STATUE-${code}-CANDLE-${e < 0 ? '1' : '2'}`, type: 'nicheCandle', name: `Statue candle light · ${name} · ${e < 0 ? 'B' : 'H'} side`, circuit: 'L10', mount: 'floor', pos: candle, yaw: 180, mountYaw: 180,
        note: 'USER CONFIRMED: two candle lights on the base of each statue. CONCEPT electric candle; product, weather protection, fixing and lamp access pending.' });
    }
    return out;
  }
  // Upper façade washes from the towers' +15.84 m cornices: aimed at the face of the CAD file's
  // niche aedicule (front +3.805 m), which stands 1.6 m behind the gables they lit before.
  const CROWN_WASH_TARGET = [3.85, 19.6, 0], CROWN_WASH_TARGET_BEFORE = [2.2, 18.6, 0];

  // LW · wing gables, owner request of 7 November 2026: on each wing gable (roofline.js, EW) two
  // hidden uplights in the cornice colour lie on the ground-storey cornice ledge, one at each side
  // between the inner and the corner pier, aimed up and in so the rakes, inner piers, rose and
  // aedicule are washed evenly from both sides (owner, same day: 'ra hai bên … cân bằng hơn'; first
  // tried either side of the rose). Two candle lights stand on the pedestal in the aedicule niche at
  // the top, kept for a statue not chosen yet. (Pedestals and candles at the feet of the inner piers
  // were tried and dropped the same day at the owner's word.) Uplight output, optic, product,
  // weatherproofing, fixing and access at height: ENGINEERING HOLD.
  const WING_GABLE_UPLIGHT = { u: 3.15, w: 0.10, outreach: 0.06, target: [1.4, 11.6, 0.10], lumens: 3000, beam: 60 };
  function wingGableLights() {
    const G = window.CHURCH_ROOFLINE?.spec.side ?? { x: 40.575, face: 13.56, aedicule: { base: 9.829528705 } };
    const out = [], U = WING_GABLE_UPLIGHT;
    for (const s of [-1, 1]) {
      const B = side(s), at = (u, y, w) => [+(G.x + s * u).toFixed(4), +y.toFixed(4), +(s * (G.face + w)).toFixed(4)];
      const end = x => x < G.x ? 'front' : 'rear';
      for (const e of [-1, 1]) {
        const p = at(e * U.u, 6.324, U.w), lens = lensAt(p, s * 90, U.outreach, 0.075), a = aim(lens, at(e * U.target[0], U.target[1], U.target[2]));
        out.push({ id: `L-WING-GABLE-${B}-${end(p[0]) === 'front' ? 'F' : 'R'}`, type: 'ledgeFlood', name: `Wing gable uplight · ${B} · ${end(p[0])}`, circuit: 'LW', mount: 'floor',
          pos: p, yaw: a.yaw, tilt: a.tilt, mountYaw: s * 90, beam: U.beam, lumens: U.lumens, cct: 3000, params: { outreach: U.outreach },
          note: 'OWNER REQUEST 7 Nov 2026 / CONCEPT: compact flood in the cornice colour on the ground-storey cornice ledge, behind the lip. Product, photometry, glare, weatherproofing, fixing and safe access at height: ENGINEERING HOLD.' });
      }
      const places = [['N', 'aedicule niche', [-0.30, 0.30].map(u => at(u, G.aedicule.base + 0.55, 0.14))]];
      for (const [code, where, pair] of places) pair.forEach((pos, k) => out.push({ id: `L-WING-STATUE-${B}-${code}-${k + 1}`, type: 'nicheCandle',
        name: `Wing statue candle · ${B} · ${where} · ${k + 1}`, circuit: 'LW', mount: 'floor', pos, yaw: s * 90, mountYaw: s * 90,
        note: 'OWNER REQUEST 7 Nov 2026: two candle lights at each place kept for a statue; the statue is not chosen yet. CONCEPT electric candle; product, weather protection, fixing and lamp access at height pending.' }));
    }
    return out;
  }
  const wingGableLightsRevision = '2026-11-07-wing-gable-lights-1';
  // Adds the new LW fittings once, switched as the current scene sets LW. A fitting the user later deletes stays deleted.
  function upgradeWingGableLights(items, design, _geo, scene = {}) {
    const have = new Set(items.map(it => it.id)), dim = Math.max(0, Math.min(1, scene.LW ?? 0));
    return [...items, ...design.filter(it => it.circuit === 'LW' && /^L-WING-(GABLE|STATUE)-/.test(it.id) && !have.has(it.id)).map(it => ({ ...it, on: dim > 0, dim }))];
  }

  function recommended(GEO, SIM) {
    const A = GEO.axes, items = [];
    // Stamp every original slot before retiring items, so downstream IDs never shift.
    const add = o => {
      const cat = window.CHURCH_SIM_CATALOG.byId[o.type].cat;
      const prefix = { light: 'L', fan: 'F', speaker: 'S', decor: 'D', power: 'P' }[cat] || 'X';
      items.push({ ...o, id: o.id || prefix + (items.length + 1) });
    };
    const lining = z => SIM.liningY(z);
    const beamY = BEAMS.tieSoffit, sideBeamY = BEAMS.sideSoffit;
    // Inner face of the entrance wall: since 25 Oct 2026 the doors stand on the towers' rear pier
    // line (facade.js, door wall X 4.95–5.20); before, the inner face of the front façade (2.65).
    const facadeX = window.CHURCH_FACADE?.spec.entrance?.wall[1] ?? 5.2;
    const above = (x, z, y) => SIM.structureAbove(x, z, y)?.y ?? y;
    // Sanctuary geometry from sanctuary.js: shrine niches on the axis-11 line and
    // the timber-lined chamber between axes 10 and 11.
    const sanctuary = window.CHURCH_SANCTUARY?.spec ?? { frameX: 44.175, wingX: 48.93, wingZ: 5.5, nicheBase: 2.85, chamber: { x0: 44.49, x1: 48.42, face: 3.3 }, niche: { backX: 49 } };
    const shrine = { x: sanctuary.wingX - 0.1, y: sanctuary.nicheBase, z: sanctuary.wingZ };
    const CHAMBER_LINTEL = sanctuary.chamber.lintel ?? 7.0;
    const chamber = { face: sanctuary.chamber.face - 0.06, lightX: sanctuary.chamber.x0 + 0.26, sconceX: (sanctuary.chamber.x0 + sanctuary.chamber.x1) / 2 };
    for (const x of [50.0, 51.9]) add({ type: 'servicePanel', name: `Service-room ceiling panel · ${x.toFixed(1)} m`, circuit: 'L3', mount: 'pendant', pos: [x, 4.14, 0], anchorY: 4.15, note: 'Retains the existing ceiling-panel geometry; product light/output values are provisional.' });
    const nave = ['3', '4', '5', '6', '7', '8', '9'];

    // L1/L2 · reading light: twin-head projectors on the main tie beams
    // (central blocks, 28°) and the side beams (outer blocks, 36°), the heads
    // tilted ±8° along the nave so the mid-bay rows are lit as well as the rows
    // under the beams. Narrow optics keep the beams off the side-aisle fan blades.
    // Owner, 19 October 2026: the reading lights take the colour of the timber and
    // should look hidden. Each head is a compact projector on a side bracket fixed
    // to the sanctuary-facing face of its beam, finished in the beam's own lacquer.
    // The body stands beside the beam and only its glare cowl reaches the soffit, so
    // from most seats behind a beam the beam itself screens it. On a tie beam the heads
    // aimed toward the sanctuary stand at ±0.90 m and light the centre aisle and the
    // inner seat row; the entrance-facing heads stay on the inner side of the gilded band
    // at ±2.60 m (z ±2.48), away from the side-aisle fans (before 1 Nov 2026 both stood
    // at ±2.48/±2.72 m). On a side beam they stand either side of the gilded cartouche
    // (4.96–6.00 m), both aimed at the old point under the beam.
    // Fixing into the timber, the bracket and the product are ENGINEERING HOLD.
    // Head placement: readingPlacement() at module scope.
    // Since the side-aisle fans hang from the column-line beams (19 October 2026), a
    // tie-beam head aimed toward a bay with such a fan tilts 5° along the nave with a
    // 24° optic (8° and 28° before), which keeps its beam off the blades.
    // Owner, 1 November 2026: the centre of the nave looked dark. The four tie-beam heads sat in
    // two pairs 0.24 m apart at +-2.6 m and lit only the seats, leaving the 2 m centre aisle on
    // the indirect light alone (about 62 lux). The head aimed toward the sanctuary now stands
    // at +-0.90 m with a 36 degree optic and the entrance-facing head at +-2.48 m (28 degree),
    // so the four lines are spread across the nave and the aisle is lit as well as the seats.
    // Owner, 1 November: rebalance the central beams after comparing the aisle and seat planes.
    // Each central head is a 2,800 lm concept; the companion heads are 1,500 lm.
    // Placement shared with the beam-section migration (readingPlacement, module scope).
    const reading = (k, s, block) => {
      for (const dir of [1, -1]) {
        const r = readingPlacement(A, k, s, block, dir);
        add({ type: 'readingProjector', name: r.name, circuit: r.circuit, mount: 'wall', pos: r.pos, anchorY: r.anchorY, yaw: r.yaw, tilt: r.tilt, mountYaw: 0, lumens: r.lumens, beam: r.beam, params: { finish: 'timber' } });
      }
    };
    for (const k of nave) for (const s of [-1, 1]) reading(k, s, 'central');
    for (const k of nave) for (const s of [-1, 1]) reading(k, s, 'outer');
    // Rear reading heads: paired on each side-wall pier at axis 3, below fan blades.
    // Plaster finish and a short bracket; output and optics are unverified concepts.
    for (const z of [-7.25, 7.25]) {
      const sign = Math.sign(z);
      for (const outer of [true, false]) {
        const pos = [outer ? 9.25 : 9.60, 3.65, z];
        const from = [pos[0], pos[1], pos[2] - sign * 0.12];
        const target = [outer ? 7.62 : 9.2, 0.8, sign * (outer ? 5.8 : 2.4)];
        add({ type: 'readingProjector', name: `Rear ${outer ? 'rows' : 'centre'} light · axis 3 side wall · ${side(z)}`,
          circuit: 'L2', mount: 'wall', pos, mountYaw: -sign * 90, ...aim(from, target), lumens: 6000,
          beam: outer ? 44 : 36, params: { finish: 'wall' },
          note: 'CONCEPT / ENGINEERING HOLD: bracket, wall fixing, cable entry, glare, maintenance and selected photometry require review.' });
      }
    }
    // L8 · held wing review, 9 October. Smaller brass chandeliers match the
    // owner's intent; a separate downward optic supplies task light. The rear
    // row stays inward of the existing speaker/support envelope. No selected
    // photometry, mounting design, glare or concealment approval exists.
    // Owner, 1 November 2026: no chandeliers in the wings; downlights from above instead.
    // L63, L65, L67 and L69 (and the L64/L66/L68/L70 of the earlier review) are retired
    // (wingReviewRetiredIds); these calls stay so that every later ID keeps its number. The
    // wing downlights are appended below the Stations (explicit IDs L-WING-...).
    for (const sign of [-1, 1]) for (const x of [38.94, 42.22]) {
      for (const [z, rows] of [[10.6, 'back'], [8.8, 'front']]) {
        add({ type: 'chandelier6Reading', name: `Wing light · ${side(sign)} · ${x < 40.5 ? 'front' : 'rear'} block · ${rows} rows`, circuit: 'L8', mount: 'pendant',
          pos: [x, 3.8, sign * 10.15], anchorY: above(x, sign * 10.15, 3.85), yaw: 0, mountYaw: 0, tilt: -90, lumens: 5640, beam: 100, cct: 2700,
          note: 'HELD two-light wing concept: unchanged 5640 lm/51 W assembly. Some wing book points remain below200 lux. Photometry, glare, thermal design, support and maintenance pending. See docs/engineering/wing-review.md.' });
      }
    }
    // LA · hidden roof uplights on top of every tie beam. Axis 10 carries the
    // lobed sanctuary frame instead of a tie; the vault behind it has its own.
    for (const k of nave) add({ type: 'uplight', name: `Roof uplight · axis ${k}`, circuit: 'LA', mount: 'floor', pos: [A[k], 9.18, 0], yaw: 90, mountYaw: 90, tilt: 90 });

    // LD · chandeliers on chains from the ridge over the side-door crossings
    // and bay 6–7, plus a grand chandelier at the crossing.
    // Owner, 19 October 2026: the three nave chandeliers hang 1.0 m higher (the 6.3 m of
    // 4 October was an initial value with no recorded reason). Candles now at about
    // +6.85 m and the lowest point about +6.2 m: above the side beams (+6.66 soffit) and
    // below the tie beams (+8.59 soffit), mid-bay between them. The chain shortens; the
    // anchor stays. No seat's line to the crucifix or altar crosses them (saved seat plan,
    // 576 nave seats, eye +1.2 m) at any height from 6.3 to 8.3 m.
    for (const k of ['4', '6', '8']) add({ type: 'chandelier8', name: `Chandelier · bay ${k}–${Number(k) + 1}`, circuit: 'LD', mount: 'pendant', pos: [A[k] + 2.25, NAVE_CHANDELIER_Y, 0], anchorY: lining(0) - 0.13, yaw: 0, mountYaw: 0 });
    // Hung high enough that the lobed sanctuary frame and the reredos crown read below it from the nave.
    // The crossing chandelier and star hang from the soffit of the underside ridge member (top +12.23,
    // deepened to 0.28 m on 1 Nov 2026, sanctuary.js spec.roofTimber); lining(0) − 0.13 put the canopy
    // inside the ridge timber.
    const RIDGE_SOFFIT = +(12.23 - (window.CHURCH_SANCTUARY?.spec.roofTimber?.ridge.d ?? 0.16)).toFixed(3);
    add({ type: 'chandelier12', name: 'Grand chandelier · crossing 9–10', circuit: 'LD', mount: 'pendant', pos: [(A['9'] + A['10']) / 2, 9.2, 0], anchorY: RIDGE_SOFFIT, yaw: 0, mountYaw: 0 });
    // Sconces on the C/G piers, facing the nave, and on the sanctuary piers. Since 25 Oct 2026
    // they sit at +5.00 m (was +4.60) to leave room for the lowered wall fans below them.
    for (const k of ['3', '4', '5', '6', '7', '8', '9']) for (const s of [-1, 1]) {
      add({ type: 'sconce2', name: `Sconce · axis ${k} · ${side(s)}`, circuit: 'LD', mount: 'wall', pos: [A[k], 5.0, s * 7.07], yaw: -s * 90, mountYaw: -s * 90 });
    }
    for (const s of [-1, 1]) add({ type: 'sconce2', name: `Sconce · sanctuary pier · ${side(s)}`, circuit: 'LD', mount: 'wall', pos: [chamber.sconceX, 4.3, s * chamber.face], yaw: -s * 90, mountYaw: -s * 90, lumens: 560 });

    // L3 · sanctuary.
    // The ambo stands 2.3 m in front of the altar (bundle: x 41.3); the reader's head is
    // 0.32 m behind its centre. The corpus hangs inside the crucifix niche.
    const amboX = 41.3, altar = [43.95, 1.95, 0], ambo = [amboX + 0.32, 2.25, -2.62], crucifix = [sanctuary.niche.backX - 0.5, 5.1, 0];
    // Outside the frame, every head hangs from the axis-9 tie beam or side beams
    // and points away from the congregation. They take the beam lacquer like the
    // reading lights beside them (19 October 2026), so the tie shows no black heads.
    const outside = (name, type, z, y, target, o) => {
      const p = [A['9'], y - 0.005, z], a = aim(p, target);
      add({ type, name, circuit: 'L3', mount: 'pendant', pos: p, anchorY: y, ...a, mountYaw: a.yaw, params: { finish: 'timber' }, ...o });
    };
    for (const z of [-1.4, 1.4]) outside(`Altar key light · ${side(z)}`, 'projector24', z, beamY, [altar[0], altar[1], z * 0.3], { beam: 24, lumens: 4500, shadow: true });
    outside('Ambo key light', 'spot15', -3.15, beamY, ambo, { beam: 15, lumens: 1900, shadow: true });
    for (const z of [-1.9, 1.9]) outside(`Sanctuary step fill · ${side(z)}`, 'projector36', z, beamY, [41.6, 0.75, z * 1.2], { lumens: 4000 });
    // The presider's chair stands inside the chamber, beyond the altar keys.
    outside('Presider chair light', 'spot15', 3.0, beamY, [46.6, 2.3, 2.2], { beam: 15, lumens: 1400, shadow: false });
    // The lacquer is dark: the frame's gilding needs its own wash from the front,
    // and the same beams carry on to the reredos crown under the vault.
    for (const s of [-1, 1]) outside(`Sanctuary frame wash · ${side(s)}`, 'projector36', s * 0.6, beamY, [sanctuary.frameX - 0.2, 9.8, s * 1.8], { beam: 50, lumens: 3500, shadow: false });
    // Inside the chamber the heads sit on the lacquered side walls directly
    // behind the front frame, hidden from the nave by the axis-10 columns. They and
    // the vault uplights took the chamber's own lacquer (owner, 19 October 2026: all
    // the sanctuary lights). Since 3 November 2026 the face is the gilded cove and the cornice is
    // gilded, so they take the gilding of the vault boarding (owner).
    // Since 25 Oct 2026 the chamber is open below its lintel (+7.0 m, sanctuary.js): heads below it
    // move up onto the lintel face, stepped back along it (dx) so they do not touch.
    const inside = (name, type, y, s, target, o, dx = 0) => {
      const p = [chamber.lightX + dx, Math.max(y, CHAMBER_LINTEL + 0.25), s * chamber.face], a = aim(p, target);
      add({ type, name, circuit: 'L3', mount: 'wall', pos: p, yaw: a.yaw, tilt: a.tilt, mountYaw: -s * 90, shadow: false, params: { finish: 'gilt' }, ...o });
    };
    for (const s of [-1, 1]) {
      inside(`Crucifix accent · ${side(s)}`, 'spot15', 7.6, s, crucifix, { beam: 24, lumens: 700 });
      // Each wash covers the gilded side of the reredos on its own wall, aimed outside
      // the niche so that little of it reaches the blue recess; the lower pair crosses
      // the chamber to the base panels and the presider's chair.
      // From the lintel (+7.25 since 25 Oct 2026) the washes need 850 lm (650 from +6.7 m) to keep the gilding at about 140 lux.
      inside(`Reredos wash · ${side(s)}`, 'projector36', 6.7, s, [47.9, 5.0, s * 2.7], { beam: 36, lumens: 850 });
      inside(`Reredos base wash · ${side(s)}`, 'projector36', 5.4, s, [46.9, 2.3, -s * 2.3], { lumens: 1300 }, 0.45);
      // Gilded vault: a flood on the springing cornice, aimed up and back.
      const u = [chamber.lightX + 0.6, 8.42, s * (chamber.face - 0.3)], ua = aim(u, [47.6, 10.4, -s * 0.6]);
      add({ type: 'uplight', name: `Sanctuary vault uplight · ${side(s)}`, circuit: 'L3', mount: 'floor', pos: u, ...ua, mountYaw: ua.yaw, lumens: 2200, params: { finish: 'gilt' } });
    }
    // From the lintel the tabernacle accent needs 900 lm (300 from +4.9 m) to stay brighter than the mensa.
    inside('Tabernacle accent', 'spot15', 4.9, -1, [47.3, 2.05, 0], { beam: 10, lumens: 900 }, 0.9);
    // Our Lady (B) and Saint Joseph (H) in the shrines on the axis-11 line, level with the
    // crucifix (parish priest, 25 October 2026): a soft wash for the carved front and a narrow
    // accent for the figure. Since 1 November 2026 (owner, USER CONFIRMED) the gilded vault over each
    // side passage meets the back face of the axis-10 frame with no gap, so the four heads no longer
    // hang on that face: they hang from the lacquered longitudinal rib of the vault nearest the
    // chamber (the inner rib, |Z| 4.14), in the lacquer of the chamber, and light the shrine 3.9 to
    // 4.6 m behind. The frame's inner jamb screens them from most of the nave. Positions and
    // anchors are MODEL TRANSCRIPTIONS of the vault in sanctuary.js (rib underside at the canopy);
    // verify_simulator.cjs checks each canopy against the actual rib. The shorter, lower throw
    // would raise the statues from about 174 to 280 lux, so the outputs fall to 105 / 1 140 lm
    // (165 / 1 800 lm before) and the statues stay a little below the crucifix.
    const statues = { B: [shrine.x, shrine.y, -shrine.z], H: [shrine.x, shrine.y, shrine.z] };
    for (const [k, base] of Object.entries(statues)) {
      const s = Math.sign(base[2]);
      const underVault = (name, type, v, target, o) => {
        // Body plate 0.16 m under the rib; the head hangs 0.14 m below the plate.
        const p = [v.x, v.anchorY - SIDE_VAULT_DROP, s * v.z], a = aim([p[0], p[1] - 0.14, p[2]], target);
        add({ type, name, circuit: 'L3', mount: 'pendant', pos: p, anchorY: v.anchorY, yaw: a.yaw, tilt: a.tilt, mountYaw: 0, shadow: false, params: { finish: 'chamber' }, ...o });
      };
      underVault(`Statue accent · ${k}`, 'spot15', SIDE_VAULT_LIGHTS.accent, [base[0], shrine.y + 1.25, base[2]], { beam: 12, lumens: SIDE_VAULT_LIGHTS.accent.lumens });
      underVault(`Shrine wash · ${k}`, 'projector36', SIDE_VAULT_LIGHTS.wash, [base[0] - 0.2, 4.2, base[2]], { beam: 50, lumens: SIDE_VAULT_LIGHTS.wash.lumens });
    }

    // L4 · a veranda lantern at every pier (axes 3–11), the rhythm of the
    // reference night view; the veranda loudspeakers hang mid-bay between them.
    // Since 25 Oct 2026 walls close the 9–10 side bays on axes 9 and 10 (porches.js), so the
    // lanterns of those two axes hang 0.6 m inside the porch, clear of the wall.
    for (const s of [-1, 1]) for (const k of ['3', '4', '5', '6', '7', '8', '9', '10', '11']) {
      const x = A[k] + (k === '9' ? -0.6 : k === '10' ? 0.6 : 0);
      add({ type: 'lantern', name: `Veranda lantern · ${side(s)} · axis ${k}`, circuit: 'L4', mount: 'pendant', pos: [x, 4.55, s * 8.85], anchorY: above(x, s * 8.85, 4.55), yaw: 0, mountYaw: 0, lumens: 2000 });
    }
    // Only the middle of the three front doors receives decorative lanterns.
    // |Z| 2.30 (2.4 until 31 Oct 2026): clear of the CAD ground piers at ±2.489–3.469 (facade.js) and the door colonnettes.
    for (const s of [-1, 1]) add({ type: 'wallLantern', name: `Central front door lantern · ${side(s)}`, circuit: 'L9', mount: 'wall', pos: [2.2, 3.0, s * 2.3], yaw: 180, mountYaw: 180 });
    // Matching pairs beside the side doors, outside the leaf swing. Since 25 Oct 2026 the porch
    // has no outer wall (porches.js), so they stand on the porch face of the inner C/G wall
    // beside the doorway; bay 10–11 has a window instead of a door and its pair is retired
    // (kept in the list so later IDs do not shift). B/H share exact offsets.
    for (const s of [-1, 1]) for (const x of [16.725, 34.725, 46.425]) for (const e of [-1, 1]) {
      add({ type: 'wallLantern', name: `Side door lantern · ${side(s)} · ${x.toFixed(3)} · ${e < 0 ? 'front' : 'rear'}`, circuit: 'L5', mount: 'wall', pos: [x + e * 1.425, 2.6, s * 7.52], yaw: s * 90, mountYaw: s * 90 });
    }
    // The open service room behind the sanctuary has a door to the outside in the
    // rear gable of each side bay; each receives a lower-output pair on the wall
    // beside it. ('front' is the lantern nearer the centre.)
    for (const s of [-1, 1]) for (const e of [-1, 1]) add({ type: 'wallLantern', name: `Service door lantern · ${side(s)} · ${e < 0 ? 'front' : 'rear'}`, circuit: 'L3', mount: 'wall', pos: [52.8, 2.3, s * (5.48 + e * 1.0)], yaw: 180, mountYaw: 180, lumens: 400 });
    // E1 · exit signs.
    // Main doors: on the façade directly above the arched opening (6.67 m), visible down the nave.
    add({ type: 'exitSign', name: 'Exit sign · main doors', circuit: 'E1', mount: 'wall', pos: [facadeX, 6.95, 0], yaw: 0, mountYaw: 0 });
    for (const x of [16.725, 34.725]) for (const s of [-1, 1]) {
      add({ type: 'exitSign', name: `Exit sign · side door ${x.toFixed(1)} · ${side(s)}`, circuit: 'E1', mount: 'wall', pos: [x, 4.6, s * 7.245], yaw: -s * 90, mountYaw: -s * 90 });
    }

    // L5 · steps & paths; L6 · façade. Nothing stands on the courtyard, the
    // platform or the steps where people walk: every exterior light is fixed
    // to the building, on the tower faces and ledges or the terrace.
    const TX = 2.45, TZ = 10.153;
    // Festival flood on a veranda roof corner (L7, rear gable).
    const ledgeFlood = (name, circuit, p, target, beam, lumens, on = true) => {
      const a = aim([p[0], p[1] + 0.32, p[2]], target);
      add({ type: 'flood', name, circuit, mount: 'floor', pos: p, yaw: a.yaw, mountYaw: a.yaw, tilt: a.tilt, beam, lumens, on });
    };
    // Towers, revised 19 October 2026 (owner: the tower floods should be barely
    // noticed, not black and not where they were). The black floods on 0.5 m arms
    // give way to fittings in the colour of the cornice mouldings, about 0.11–0.15 m
    // tall, lying on the cornice ledges. A light bar washing the stage above lies
    // along the lip with its optic 0.06 m beyond it, just in front of the engaged
    // columns, so that their fronts and the louvres are lit as before; its two light
    // points sit in the bays either side of the central mullion. The washes over the
    // porch arches are compact floods at the free end of the same lip. Ledge, lip and
    // wall lines are ray casts on the current tower meshes (MODEL TRANSCRIPTION):
    //   ledge top   front lip / wall      side lip / wall (|z| − TZ)
    //   +8.39 m     x −0.38 / −0.05       2.83 / 2.465
    //   +15.84 m    x −0.29 / +0.05       2.705 / 2.365
    //   +23.14 m    x −0.19 / +0.335      2.605 / 2.09
    // Products, optics, fixings, weathering and safe access at height: ENGINEERING HOLD.
    const towerBar = (name, p, mountYaw, target, beam, lumens, length, reach = 0) => {
      const a = aim(lensAt(p, mountYaw, reach, 0.055), target);
      add({ type: 'ledgeBar', name, circuit: 'L6', mount: 'floor', pos: p, yaw: a.yaw, tilt: a.tilt, mountYaw, beam, lumens, cct: 3000, params: { length, outreach: reach } });
    };
    const towerFlood = (name, circuit, p, mountYaw, target, beam, lumens, reach = 0) => {
      const a = aim(lensAt(p, mountYaw, reach, 0.075), target);
      add({ type: 'ledgeFlood', name, circuit, mount: 'floor', pos: p, yaw: a.yaw, tilt: a.tilt, mountYaw, beam, lumens, params: { outreach: reach } });
    };
    // Bar origin 0.04 m behind the lip, optic 0.06 m beyond it (front x / side |z| − TZ).
    // The belfry bars take a 30° optic (was 40°): from the lip that keeps the light
    // on the belfry face rather than the sky above it.
    const front = lip => lip + 0.04, flank = lip => lip - 0.04;
    for (const s of [-1, 1]) {
      const z = s * TZ, out = d => s * (TZ + d);
      towerFlood(`Tower lower front wash · ${side(s)}`, 'L6', [-0.34, 8.39, out(1.3)], 180, [-0.28, 6.3, z], 50, 3500, 0.12);
      towerBar(`Tower stage 2 flood · ${side(s)}`, [front(-0.38), 8.39, z], 180, [-0.05, 13.5, z], 40, 7000, 2.0, 0.10);
      towerBar(`Tower stage 3 flood · ${side(s)}`, [front(-0.29), 15.84, z], 180, [0.05, 20.6, z], 40, 6000, 2.0, 0.10);
      towerBar(`Belfry front wash · ${side(s)}`, [front(-0.19), 23.14, z], 180, [0.335, 27.3, z], 30, 4500, 1.8, 0.10);
      // The dome from the 0.15 m ledge on the top cornice (+29.09 m), in front of the
      // balcony plinth and no higher than its step, head 0.06 m beyond the lip. Behind
      // the balustrade the drum leaves no room at the centre, and from the sides the
      // flood barely reaches the front of the dome (median 0 lux on its visible face).
      // Lower and closer than the old arm head, it takes 4 000 lm (was 2 500) for a
      // median about 90 % of before; the balustrade rail shades the lowest band of the
      // dome from this height (not in the light calculation).
      towerFlood(`Dome front wash · ${side(s)}`, 'L6', [0.14, 29.09, z], 180, [0.6, 30.3, z], 36, 4000, 0.12);
      add({ type: 'uplight', name: `Belfry glow · ${side(s)}`, circuit: 'L6', mount: 'floor', pos: [TX, 23.2, s * TZ], yaw: 0, mountYaw: 0, tilt: 90, lumens: 2500, cct: 2700 });
      towerFlood(`Tower lower side wash · ${side(s)}`, 'L6', [TX + 1.3, 8.39, out(2.79)], s * 90, [TX, 6.3, out(2.73)], 50, 2500, 0.12);
      towerBar(`Tower stage 2 side wash · ${side(s)}`, [TX, 8.39, out(flank(2.83))], s * 90, [TX, 13.5, out(2.465)], 40, 5000, 2.0, 0.10);
      towerBar(`Tower stage 3 side wash · ${side(s)}`, [TX, 15.84, out(flank(2.705))], s * 90, [TX, 20.6, out(2.365)], 40, 4000, 2.0, 0.10);
      towerBar(`Belfry side wash · ${side(s)}`, [TX, 23.14, out(flank(2.605))], s * 90, [TX, 27.3, out(2.09)], 30, 3000, 1.8, 0.10);
      // The doors and lower façade between the towers, from the inner corner of
      // each tower's first cornice, across its inner lip (|z| 7.32).
      towerFlood(`Façade wash · ${side(s)}`, 'L6', [-0.15, 8.39, s * 7.40], -s * 90, [2.4, 2.5, s * 1.5], 50, 6000, 0.15);
    }

    // L5 · downlights fixed high on the building for the open spaces: the
    // front stage (events) from the tower cornices, and the walkways around the
    // church from the arcade piers, the wing gables and the rear wall.
    const down = (name, p, target, beam, lumens, mount = 'floor', mountYaw) => {
      const a = aim(p, target);
      add({ type: mount === 'floor' ? 'flood' : 'projector36', name, circuit: 'L5', mount, pos: p, yaw: a.yaw, mountYaw: mountYaw ?? a.yaw, tilt: a.tilt, beam, lumens });
    };
    for (const s of [-1, 1]) {
      // The front stage from the towers' first cornices, across the front lip.
      for (const dz of [-1.7, 1.7]) towerFlood(`Stage flood · tower ${side(s)} · ${dz * s < 0 ? 'inner' : 'outer'}`, 'L5', [-0.30, 8.39, s * TZ + dz], 180, [-4.6, -0.48, s * (dz * s < 0 ? 2.2 : 7.5)], 45, 9000, 0.15);
      for (const k of ['4', '6', '11']) down(`Path light · axis ${k} · ${side(s)}`, [A[k], 5.9, s * 10.75], [A[k], -2.08, s * 14.5], 50, 2500, 'wall', s * 90);
      down(`Path light · wing gable ${side(s)}`, [40.575, 6.2, s * 13.13], [40.575, -2.08, s * 17], 55, 3000, 'wall', s * 90);
      down(`Path light · rear · ${side(s)}`, [53.2, 5.2, s * 4.5], [57.5, -2.08, s * 5], 55, 3000, 'wall', 0);
    }

    // L7 · festival exterior: bulb strings along the ridge, the main and veranda
    // eaves and the rear gable, across the front terrace and up the tower corners,
    // plus floods on the tower tops and the central shrine. Off except at feasts.
    const strand = (name, pos, yaw, length, slope = 0, mount = 'floor', mountYaw = yaw) =>
      add({ type: 'bulbString', name: `Festival lights · ${name}`, circuit: 'L7', mount, pos, yaw, mountYaw, on: false, params: { length, slope, spacing: 0.6 } });
    strand('roof ridge', [29.16, 12.69, 0], 90, 47.3);
    for (const s of [-1, 1]) {
      strand(`main eave ${side(s)} · nave`, [21.35, 7.32, s * 7.3], 90, 31.7);
      strand(`main eave ${side(s)} · sanctuary`, [48.4, 7.32, s * 7.3], 90, 8.9);
      // Since 25 Oct 2026 the porch eaves carry a balustrade (roofline.js): the strands run along
      // the cornice lip in front of it, and the rear-gable strand along the CAD lower rake.
      strand(`veranda eave ${side(s)} · nave`, [21.35, 6.4, s * 10.78], 90, 31.7);
      strand(`veranda eave ${side(s)} · sanctuary`, [48.4, 6.4, s * 10.78], 90, 8.9);
      strand(`rear gable ${side(s)}`, [53.72, 9.0, s * 5.475], 0, 4.05, -s * 41.0);
      // Up the corner pilasters of the first three tower stages, which step in as they rise.
      // Since 25 Oct 2026 (towers.js) they run up the front of the CAD corner piers.
      const TW = window.CHURCH_TOWERS?.spec;
      [[0, 8.39, 4.9, 4.9], [8.39, 15.84, 4.65, 4.72], [15.84, 23.14, 4.45, 4.52]].forEach(([y0, y1, d, u], i) => {
        for (const e of [-1, 1]) strand(`tower ${side(s)} · stage ${i + 1} · ${e < 0 ? 'inner' : 'outer'} corner`, TW ? [TW.pierFront[i] - 0.06, (y0 + y1) / 2, s * (10.153 + e * TW.pierCentre[i])] : [2.45 - u / 2 - 0.4, (y0 + y1) / 2, s * (10.153 + e * (d / 2 - 0.12))], 0, y1 - y0 - 0.6, 90, 'wall', 180);
      });
      // Belfry and dome lit from the +23.14 m ledge of each tower.
    }
    // Retired 2 Nov 2026 (owner): it crossed the E01B dentil course of the central cornice. The call
    // stays so every later ID keeps its number; L219 is filtered out below (festivalTerraceRevision).
    strand('front terrace between the towers', [2.15, 8.5, 0], 0, 14.8);
    for (const s of [-1, 1]) {
      // Rear gable from the rear corners of the veranda roofs.
      ledgeFlood(`Festival flood · rear gable ${side(s)}`, 'L7', [52.6, 6.55, s * 9.8], [53.3, 12.5, s * 1.5], 40, 9000, false);
    }
    // Overlapping lower and upper washes cover the central facade: the lower pair the
    // upper storey over the doors, the upper pair the CAD file's niche aedicule and its
    // cross (+24.65 m; until 24 October 2026 the traced gables and the +21.72 m cross).
    // Both pairs stand on the towers' inner front cornices, set back behind the
    // lips beside the corner pilasters (19 October 2026: cornice colour, compact).
    for (const s of [-1, 1]) {
      towerFlood(`Central gable flood · ${side(s)}`, 'L6', [-0.15, 8.39, s * 7.70], -s * 90, [2.2, 12.8, -s * 0.8], 60, 6500);
      towerFlood(`Central crown wash · ${side(s)}`, 'L6', [-0.10, 15.84, s * 7.70], -s * 90, CROWN_WASH_TARGET, 55, 6000);
    }

    // Fans · 1.42 m ceiling fans mid-bay over the two side aisles, nothing over
    // the processional aisle. Owner, 19 October 2026: for safety the fans hang
    // from the column-line beams that join the timber columns (B03, soffit
    // +8.73 m), mid-span, on the D/E column lines (Z ±3.60, were ±4.40 from purlin
    // brackets under the lining). The owner then asked for the fans a little higher:
    // the hub rises 0.30 m to +4.20 m (blades about +4.0 m, below the 4.2 m blade
    // height where seated air falls off), so the downrod is 4.53 m (5.13 m before).
    // Bay 2′–3 has no column-line beam, so its two fans keep their purlin brackets
    // and only rise with the others. B03 is
    // a visualization proxy: its section, connections and the fan's static,
    // dynamic and torque loads on it are ENGINEERING HOLD. Trade-offs measured in
    // docs/engineering/fans-on-column-beams.md: the centre blocks get more air,
    // the outer blocks less, and the tie-beam reading lights now cross the blades.
    for (const k of ['2′', '3', '4', '5', '6', '7', '8']) for (const s of [-1, 1]) {
      const back = k === '2′', x = back ? (A['2′'] + A['3']) / 2 : A[k] + 2.25, z = s * (back ? 4.4 : 3.6), bay = back ? '2′–3' : `${k}–${Number(k) + 1}`;
      add({ type: 'fanCeiling', name: `Ceiling fan · bay ${bay} · ${side(s)} aisle`, circuit: 'F1', mount: 'pendant', pos: [x, 4.2, z], anchorY: back ? lining(z) - 0.06 : 8.73, yaw: 0, mountYaw: 0, speed: 2,
        note: back ? 'Long downrod from a purlin bracket with an anti-sway restraint; structural engineer to verify.'
          : 'Downrod from a hanger under the column-line beam B03 at mid-span, with an anti-sway restraint. B03 section, connections and fan loads: structural engineer to verify.' });
    }

    // Held wing wall-fan comparison. Keep the original four item slots so
    // existing equipment IDs remain stable; append the extra four at the end.
    const wingFan = (sign, index) => {
      const x = index === 0 ? 38.05 : 43.10;
      const pos = [x, 4.05, sign * 13.06];
      return { type: 'fanWingWall', name: `Wall fan · wing ${side(sign)} · ${index + 1} · held review`, circuit: 'F5', mount: 'wall', pos, mountYaw: -sign * 90,
        ...aim(pos, [index === 0 ? 38.94 : 42.22, 0.28, sign * 10.15]), speed: 1, on: true, hidden: false,
        note: 'ENGINEERING HOLD: two fans per wing above window openings, clear of central saints strip. Same catalog flow/power/noise; extended bracket proxy unverified. Air, noise, speech, mounting, concealment and maintenance remain held.' };
    };
    for (const sign of [-1, 1]) for (const index of [0, 1]) add(wingFan(sign, index));
    // Parish priest, 25 Oct 2026: the nave wall fans hang lower, +4.10 m (was +5.55 m), just
    // under the column sconces (+4.39 m) and above the wall speakers (+3.51 m).
    const NAVE_FAN_Y = 4.10;
    // Preserve the original six numeric slots; append ten named IDs below.
    // Display visibility is separate from operation: full service keeps F2 off.
    for (const k of ['4', '6', '8']) for (const sign of [-1, 1]) {
      add({ type: 'fanNaveWall', name: `Wall fan · axis ${k} · ${side(sign)}`, circuit: 'F2', mount: 'wall', pos: [A[k], NAVE_FAN_Y, sign * 7.07], yaw: -sign * 90, mountYaw: -sign * 90, tilt: -38, speed: 1, hidden: false, on: false });
    }
    // Trial: two large circulators on the inside of the entrance wall, blowing
    // down the nave (F4, off). Compare the air map with them on and off. Each is
    // centred on the solid pier between the main door (opening ±1.55 m) and a
    // side door (4.55–6.45 m), within the upper band: clear of both fanlights
    // and above the rear-row spotlights, so no beam passes through the blades.
    // Aimed 8° inward and 14° down, the two throws meet over the centre blocks,
    // which the side-aisle ceiling fans reach least, and stay inside the column
    // line. Anywhere on the pier gives the same seat air within 0.02 m/s; the aim
    // decides it.
    for (const s of [-1, 1]) add({ type: 'fanWallLarge', name: `Entrance circulator · ${side(s)}`, circuit: 'F4', mount: 'wall', pos: [facadeX + 0.005, 6.0, s * 3.05], yaw: -s * 8, mountYaw: 0, tilt: -14, speed: 2, on: false });
    // Ventilation: exhaust fans draw out the hot air that collects under the
    // roof; fresh air comes in through the doors and windows. Four high
    // in the front gable (V1), two in the end gable of each 9–10 wing (V2), and
    // one over the service room behind the sanctuary wall (V3). Three circuits
    // since 18 October 2026: one 1,530 W circuit with an 86 m path to the front
    // gable needed 10 mm² in the review's hotter case; each zone passes at
    // 2.5 mm². The gable row is evenly
    // spaced about the ridge line on the wall's inner face (x 5.475), 0.70 m
    // above the terrace slab and 0.60 m below the roof lining at its outer corners.
    for (const z of [-2.4, -0.8, 0.8, 2.4]) add({ type: 'fanExhaust', name: `Exhaust fan · front gable · ${side(z)} ${Math.abs(z) > 2 ? 'outer' : 'inner'}`, circuit: 'V1', mount: 'wall', pos: [5.48, 9.4, z], yaw: 0, mountYaw: 0, speed: 1 });
    for (const s of [-1, 1]) for (const x of [39.7, 41.45]) add({ type: 'fanExhaust', name: `Exhaust fan · wing gable ${side(s)} · ${x < 40.5 ? 'front' : 'rear'}`, circuit: 'V2', mount: 'wall', pos: [x, 7.6, s * 13.13], yaw: -s * 90, mountYaw: -s * 90, speed: 1 });
    add({ type: 'fanExhaust', name: 'Exhaust fan · service room', circuit: 'V3', mount: 'wall', pos: [53.12, 3.3, 0], yaw: 180, mountYaw: 180, speed: 1 });

    // Loudspeakers · a discreet distributed system: slim 0.6 m columns painted
    // the wall colour beside the side-wall piers (axes 4–9), at 3.45 m between
    // the heights of the Stations of the Cross plaques (2.2–2.9 m) and the
    // sconces (4.6 m), turned 50° toward the back so each covers the rows behind
    // it, and time-aligned to the talker. Nothing is fixed to the timber columns.
    // Owner, 19 October 2026: off the concrete piers, into the corners where the
    // piers meet the walls, for a more open look. Each column now stands on the
    // masonry wall (Z ±7.25) on the entrance side of its pier, within the pier's
    // 0.18 m projection (the tilted top end stands about 35 mm proud of the pier
    // face), so the pier face keeps only its Station of the Cross and its sconce.
    // It still faces the rows behind it; the pier is at its back and does not
    // shade it. Moved off the pier the columns sit 0.18 m further from the outer
    // seats, so they tilt 22° down instead of 18°: in the seat calculation that
    // keeps nave clarity and the microphone margins at least as good as on the
    // piers (wing clarity is 0.01 lower; see docs/engineering/hidden-fittings.md).
    // Tilted and turned 50°, the column's lower end swings toward the pier: at
    // X axis − 0.43 m it clears the pier side by about 20 mm (the 0.58 m shaft is
    // an illustrative width). Fixing, tilt bracket, cable entry and the final pier
    // width: ENGINEERING HOLD.
    for (const k of ['4', '5', '6', '7', '8', '9']) for (const s of [-1, 1]) {
      add({ type: 'slimColumn', name: `Wall speaker · axis ${k} · ${side(s)}`, circuit: 'A1', mount: 'wall', pos: [A[k] - 0.43, 3.45, s * 7.25], yaw: -s * 140, mountYaw: -s * 90, tilt: -22, level: -6, delayMs: 0 });
    }
    // Back of the church: two slim columns on the inside of the entrance wall,
    // aimed steeply at the entrance hall and the last rows. Each is on the solid
    // pier between the main door and a side door, below the circulator and
    // clear of both door openings.
    for (const s of [-1, 1]) {
      const p = [facadeX + 0.005, 3.6, s * 3.05], a = aim(p, [7.5, 1.2, s * 3.6]);
      add({ type: 'slimColumn', name: `Wall speaker · entrance hall · ${side(s)}`, circuit: 'A5', mount: 'wall', pos: p, yaw: a.yaw, mountYaw: 0, tilt: a.tilt, level: -9, delayMs: 0, on: false });
    }
    // Wings: the wall speakers face the back of the nave, so each wing gets two
    // small pendants, one over each bench block behind the fans, just below the
    // blade level and aimed down toward the front rows: close to every bench,
    // so they need little level and add little to the reverberant sound that
    // returns to the altar microphones.
    for (const s of [-1, 1]) for (const x of [38.94, 42.22]) {
      const p = [x, 3.0, s * 11.6], a = aim(p, [x, 0.9, s * 9.6]);
      if (x < 40.5) {
        // Keep the original slot until all IDs are stamped; retire it below.
        add({ type: 'pendantSpeaker', name: `Wing speaker · ${side(s)} · front block`, circuit: 'A1', mount: 'pendant', pos: p, anchorY: above(x, s * 11.6, 3.0), yaw: a.yaw, mountYaw: 0, tilt: a.tilt, level: -10, delayMs: 0 });
      } else add({ type: 'slimColumn', name: `Wing speaker · ${side(s)} · toward entrance · held`, circuit: 'A1', mount: 'wall', pos: [43.72, 4.85, s * 13.06], anchorY: 4.85, yaw: 180, mountYaw: -s * 90, tilt: -50, level: -6, delayMs: s < 0 ? 22.9 : 37.1,
        note: 'ENGINEERING HOLD: two total wall speakers toward entrance (-X), raised for full fan/return-wall envelope clearance. Speech and feedback still require coordinated validation; product, concealment, fixing and commissioning pending.' });
    }
    for (const s of [-1, 1]) for (const x of [12.225, 25.725]) {
      add({ type: 'pendantSpeaker', name: `Veranda fill · ${side(s)} · ${x.toFixed(1)}`, circuit: 'A2', mount: 'pendant', pos: [x, 3.9, s * 8.85], anchorY: above(x, s * 8.85, 3.9), yaw: 0, mountYaw: 0, tilt: -90, level: -7 });
    }
    for (const s of [-1, 1]) {
      // On the tower fronts (x −0.14), beside the recessed central façade.
      const p = [-0.14, 6.2, s * 8.3], a = aim(p, [-24, 0, s * 5]);
      add({ type: 'horn', name: `Courtyard horn · ${side(s)}`, circuit: 'A3', mount: 'wall', pos: p, yaw: a.yaw, mountYaw: 180, tilt: a.tilt, level: -4, on: false });
      // A second horn on each tower, on the outer half of its front.
      const q = [-0.14, 6.2, s * 11.9], b = aim(q, [-24, 0, s * 15]);
      add({ type: 'horn', name: `Tower horn · ${side(s)} · outer`, circuit: 'A3', mount: 'wall', pos: q, yaw: b.yaw, mountYaw: 180, tilt: b.tilt, level: -4, on: false });
      // Two on each side, on the outer arcade piers, for the side courtyards.
      for (const k of ['5', '8']) {
        const r = [A[k], 5.6, s * 10.75], c = aim(r, [A[k], 0, s * 22]);
        add({ type: 'horn', name: `Side courtyard horn · axis ${k} · ${side(s)}`, circuit: 'A3', mount: 'wall', pos: r, yaw: c.yaw, mountYaw: s * 90, tilt: c.tilt, level: -6, on: false });
      }
    }
    // Fittings that stand on the dais follow its level (+0.80 since the CAD file of 23 Oct 2026).
    add({ type: 'mic', name: 'Ambo microphone', circuit: 'MIC', mount: 'floor', pos: [amboX - 0.22, 1.9 + DAIS_RISE, -2.62], yaw: 0, mountYaw: 0 });
    add({ type: 'mic', name: 'Altar microphone', circuit: 'MIC', mount: 'floor', pos: [44.45, 1.88 + DAIS_RISE, 0.45], yaw: 0, mountYaw: 0 });

    // Decoration · statues in the raised shrine niches on the axis-11 line, level with the crucifix.
    add({ type: 'statueMary', name: 'Statue · Our Lady', circuit: 'DECOR', mount: 'floor', pos: statues.B, yaw: 180, mountYaw: 180 });
    add({ type: 'statueJoseph', name: 'Statue · Saint Joseph', circuit: 'DECOR', mount: 'floor', pos: statues.H, yaw: 180, mountYaw: 180 });
    for (const s of [-1, 1]) {
      // Tall items stay out of the wing benches' view of the altar, celebrant and
      // ambo (checked seat by seat), and nothing stands on the way to the shrines:
      // flowers beside the tabernacle and a palm in each front corner of the
      // chamber beside the column, as in the concept. No votive candle stands.
      add({ type: 'flowerStand', name: `Flower stand · tabernacle ${side(s)}`, circuit: 'DECOR', mount: 'floor', pos: [47.2, DAIS_Y, s * 1.15], yaw: 180, mountYaw: 180 });
      add({ type: 'palm', name: `Palm · sanctuary ${side(s)}`, circuit: 'DECOR', mount: 'floor', pos: [sanctuary.chamber.x0 + 0.66, DAIS_Y, s * 2.9], yaw: 0, mountYaw: 0 });
      for (const e of [-1, 1]) add({ type: 'floorFlowers', name: `Shrine flowers · ${side(s)} · ${e * s < 0 ? 'inner' : 'outer'}`, circuit: 'DECOR', mount: 'floor', pos: [shrine.x - 0.05, shrine.y, s * shrine.z + e * 0.7], yaw: 180, mountYaw: 180 });
      add({ type: 'palm', name: `Palm · entrance ${side(s)}`, circuit: 'DECOR', mount: 'floor', pos: [6.3, 0, s * 6.55], yaw: 0, mountYaw: 0 });
      add({ type: 'banner', name: `Banner · axis 9 · ${side(s)}`, circuit: 'DECOR', mount: 'wall', pos: [A['9'] - 0.315, 6.6, s * 3.6], yaw: 180, mountYaw: 180 });
    }
    add({ type: 'paschal', name: 'Paschal candle', circuit: 'DECOR', mount: 'floor', pos: [amboX - 0.53, DAIS_Y, -1.55], yaw: 180, mountYaw: 180 });
    // Seasonal and festival items, hidden until needed.
    add({ type: 'carpet', name: 'Aisle carpet (weddings & feasts)', circuit: 'DECOR', mount: 'floor', pos: [6.2, 0, 0], yaw: 0, mountYaw: 0, hidden: true, params: { length: 32 } });
    add({ type: 'christmasTree', name: 'Christmas tree · front stage', circuit: 'X1', mount: 'floor', pos: [-4.2, -0.48, -5.6], yaw: 180, mountYaw: 180, hidden: true });
    add({ type: 'grotto', name: 'Nativity grotto (hang đá) · front stage', circuit: 'X1', mount: 'floor', pos: [-4.2, -0.48, 5.6], yaw: 180, mountYaw: 180, hidden: true });
    add({ type: 'star', name: 'Star over the crossing', circuit: 'X1', mount: 'pendant', pos: [(A['9'] + A['10']) / 2, 9.4, 0], anchorY: RIDGE_SOFFIT, yaw: 90, mountYaw: 90, hidden: true });
    // Festival lantern strings mid-bay, clear of the pier lanterns and of the loudspeaker bays (3–4, 6–7).
    for (const k of ['4', '5', '7', '8']) for (const s of [-1, 1]) {
      const x = A[k] + 2.25;
      add({ type: 'lanternString', name: `Red lanterns · veranda ${side(s)} · bay ${k}–${Number(k) + 1}`, circuit: 'X1', mount: 'pendant', pos: [x, 5.6, s * 8.85], anchorY: above(x, s * 8.85, 5.6), yaw: 90, mountYaw: 90, hidden: true, params: { length: 3.4 } });
    }
    for (const k of ['4', '6', '8']) add({ type: 'bunting', name: `Festival pennants · axis ${k}`, circuit: 'DECOR', mount: 'pendant', pos: [A[k], 7.2, 0], anchorY: 7.2, yaw: 0, mountYaw: 0, hidden: true, params: { length: 7 } });
    // Everything fixed to the towers and the front façade is switched at DB-2
    // inside the main doors: the stage floods on the tower cornices and the
    // central entrance lanterns form circuit L9 (L6 floods and L7 festival lights are
    // already there).
    for (const it of items) if (/^Stage flood · tower/.test(it.name)) it.circuit = 'L9';
    for (const sign of [-1, 1]) for (const index of [2, 3]) add({ ...wingFan(sign, index), id: `F-WING-${side(sign)}-${index + 1}` });
    for (const sign of [-1, 1]) for (const [saint, type, x] of [['PETER', 'saintPeterPicture', 39.7], ['PAUL', 'saintPaulPicture', 41.45]]) {
      add({ id: `D-WING-${side(sign)}-${saint}`, type, name: `Saint ${saint === 'PETER' ? 'Peter' : 'Paul'} picture · wing ${side(sign)} · concept`, circuit: 'DECOR', mount: 'wall',
        pos: [x, 2.2, sign * 13.095], yaw: -sign * 90, mountYaw: -sign * 90, on: true, hidden: false,
        note: 'USER CONFIRMED subjects/location: Peter and Paul between windows in each wing. CONCEPT 1.12 ×1.62 m frame proxy, Y2.20 centre. Actual size, height, substrate, frame, artwork and fixings pending. Unpowered.' });
    }
    // With the doors on the axis-2 line (1 Nov 2026) the door wall and the towers' inner rear piers
    // fill the axis-2′ corner, so the two axis-2′ wall fans stand further along the wall.
    const ENTRANCE_FAN_X = +(A['2′'] + 0.62).toFixed(3);
    for (const k of ['2′', '3', '5', '7', '9']) for (const sign of [-1, 1]) {
      add({ id: `F-NAVE-${side(sign)}-${k === '2′' ? '2P' : k}`, type: 'fanNaveWall', name: `Wall fan · axis ${k} · ${side(sign)}`, circuit: 'F2', mount: 'wall',
        pos: [k === '2′' ? ENTRANCE_FAN_X : A[k], NAVE_FAN_Y, sign * 7.07], yaw: -sign * 90, mountYaw: -sign * 90, tilt: -38, speed: 1, hidden: false, on: false });
    }
    // Socket outlets, 9 October 2026 (owner request). One 16 A radial per side
    // from DB-1 serves that side's sanctuary and mid-nave points along the wall
    // band the other circuits already use, so a trip on one side leaves the
    // opposite outlet at each place live. Each tower has its own 32 A event
    // circuit at DB-2, isolated outside events. Ratings, accessories, heights
    // and fixing into piers/walls are provisional and on ENGINEERING HOLD.
    for (const sign of [-1, 1]) {
      const code = side(sign);
      add({ id: `P-SANCT-${code}`, type: 'socketDouble', name: `Socket · sanctuary side ${code} · axis 10 pier`, circuit: sign < 0 ? 'P1' : 'P2', mount: 'wall',
        pos: [43.89, 0.85, sign * 7.25], yaw: 180, mountYaw: 180,
        note: 'CONCEPT: pier face toward the nave, 0.69 m above the side platform (+0.16) and 1.17 m above the wing floor. Surface or casing box; no chase into the structural pier. ENGINEERING HOLD.' });
      add({ id: `P-NAVE-${code}`, type: 'socketDouble', name: `Socket · mid-nave side ${code} · axis 6`, circuit: sign < 0 ? 'P1' : 'P2', mount: 'wall',
        pos: [22.83, 0.45, sign * 7.25], yaw: -sign * 90, mountYaw: -sign * 90,
        note: 'CONCEPT: masonry wall between the window and the axis-6 pier, 0.45 m above the nave floor, reached between the bench rows. Not in the structural pier. ENGINEERING HOLD.' });
      add({ id: `P-TOWER-${code}`, type: 'socketEvent', name: `Event power · tower ${code} · inside the porch`, circuit: sign < 0 ? 'P3' : 'P4', mount: 'wall',
        pos: [0.45, 1.3, sign * 7.85], yaw: sign * 90, mountYaw: sign * 90, on: false,
        note: 'CONCEPT: inside the tower porch on the front pier, hidden from the front view, 1.3 m above the tower floor. Own 32 A circuit at DB-2, isolated outside events. Supply and feeder size on ENGINEERING HOLD.' });
    }
    // Façade niche statues, 9 October 2026 (owner request). Our Lady (since 21 Nov 2026 Our Lady
    // of Grace on the globe, on the floor of the central niche) stands between the towers, with Saint Peter (B)
    // and Saint Paul (H) in the side niches. Owner direction the same day: no visible
    // lamps at the statues, and two candle lights on each base. Each niche is lit by
    // three concealed lines on circuit L10 at DB-2: one under the arch for the face and
    // one behind a lip on each jamb, so the niche glows and the figure stands in soft
    // relief. The electric candles stand at the feet (beside the globe in the central niche) and share L10.
    // Statues (L10), towers and façade (L6) and the open front stage (L9) switch
    // separately. Since 24 October 2026 the niches are those of the church's CAD file
    // (facadeNiches above): the side niches on the upper storey at +10.391, the central
    // one in the aedicule (pedestal top +16.683 until 21 Nov 2026, now the niche floor +15.997). Subjects of the side figures, sizes, sculptor,
    // weights, fixings, slots, lamps and drivers are proposals: CONCEPT / ENGINEERING HOLD.
    for (const row of facadeNiches) nicheFittings(row).forEach(add);
    // Parish priest, 25 Oct 2026: nave lighting by area. Each reading head goes to the circuit of
    // the bay it lights (heads aimed toward the sanctuary light the bay after their beam, the
    // twins the bay before): L1 the three front bays 6–9, L2 the four rear bays 2′–6 with the
    // rear side-wall lights. One chandelier stays, over the sanctuary at the crossing, on L3;
    // the nave chandeliers are retired (parishRetiredNames).
    for (const it of items) {
      if (it.circuit !== 'L1' && it.circuit !== 'L2') continue;
      const forward = Math.cos((it.yaw ?? 0) * Math.PI / 180) > 0, lit = it.pos[0] + (forward ? 2.25 : -2.25);
      it.circuit = lit > A['6'] ? 'L1' : 'L2';
    }
    for (const it of items) if (it.name === 'Grand chandelier · crossing 9–10') it.circuit = 'L3';
    // Parish priest, 25 Oct 2026: a candle light pair below each of the fourteen Stations of the
    // Cross (stations.js), on the nave face of the C/G wall, on their own circuit LS. In the two
    // door bays per side the exit sign stays centred between them.
    const ST = window.CHURCH_STATIONS?.spec;
    if (ST) for (let n = 1; n <= 14; n++) {
      const { s, x } = ST.place(n, A);
      for (const e of [-1, 1]) add({ id: `L-STATION-${n}-${e < 0 ? 'A' : 'B'}`, type: 'stationCandle', name: `Station candle · ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV'][n - 1]} · ${e < 0 ? 'front' : 'rear'}`,
        circuit: 'LS', mount: 'wall', pos: [x + e * ST.candles.dx, ST.candles.y, s * (ST.face - 0.02)], yaw: -s * 90, mountYaw: -s * 90, on: true });
    }
    // L8 · wing downlights, owner request of 1 November 2026: the two chandeliers on each side
    // are replaced by four narrow (24 degree) downlights from the wing roof, two over each
    // bench block (rows at Z 8.80 and 11.40, X 38.94 and 42.21), aimed straight down.
    // Each finish-matched projector hangs tight to the purlin, 3 000 lm / 25 W assumed.
    // The first 2 100 lm issue estimated 226 lux minimum / 260 average; this issue estimates
    // 319 / 380 lux. These are unvalidated estimates; see docs/systems/lighting.md.
    // Photometry, glare, fixing into the roof timber and maintenance access remain ENGINEERING HOLD.
    for (const sign of [-1, 1]) for (const [x, blk] of [[WING_DOWNLIGHT.x[0], 'front'], [WING_DOWNLIGHT.x[1], 'rear']]) for (const [az, row] of [[WING_DOWNLIGHT.z[0], 'inner'], [WING_DOWNLIGHT.z[1], 'outer']]) {
      // The canopy sits on the soffit of the lacquered purlin that carries the head (sanctuary.js spec.wingRoof).
      const WR = window.CHURCH_SANCTUARY?.spec.wingRoof, z = sign * az, roof = above(x, z, 3.0) - (WR ? WR.purlinDrop(WING_DOWNLIGHT.purlinDepth) : 0);
      add({ id: `L-WING-${sign < 0 ? 'B' : 'H'}-${blk === 'front' ? 'F' : 'R'}${row === 'inner' ? 'I' : 'O'}`, type: 'projector24', name: `Wing downlight · ${side(sign)} · ${blk} block · ${row} row`, circuit: 'L8', mount: 'pendant',
        pos: [x, roof - 0.02, z], anchorY: roof, yaw: 0, mountYaw: 0, tilt: -90, lumens: WING_DOWNLIGHT.lumens, beam: WING_DOWNLIGHT.beam, cct: 2700, shadow: false, params: { finish: 'timber' },
        note: 'CONCEPT: finish-matched 24 degree downlight on the wing roof timber replaces the held chandeliers (owner, 1 Nov 2026). Selected IES/LDT photometry, glare, fixing and access pending. See docs/systems/lighting.md.' });
    }
    // Two-way column wash: one finish-matched fixture on the nave-facing side of each timber column.
    // Concept only; the attachment, actual photometry and cable route through timber are not approved.
    for (const k of nave) for (const sign of [-1, 1]) add({
      id: `L-COLUMN-${k}-${side(sign)}`, type: 'columnUpDown', name: `Column up/down light · axis ${k} · ${side(sign)}`,
      circuit: 'LD', mount: 'wall', pos: [A[k], 5.5, sign * 3.29], yaw: -sign * 90, mountYaw: -sign * 90, tilt: 0,
      lumens: 800, beam: 30, cct: 2700, shadow: false,
      note: 'CONCEPT / ENGINEERING HOLD: two opposed 30 degree optics, 800 lm total / 8 W planning allowance. Fixing, glare, fire/heat, cable routing and maintenance remain unverified.'
    });
    wingGableLights().forEach(add);
    window.CHURCH_VERANDA_REVIEW?.apply(items,GEO);
    window.CHURCH_DOORHEAD_REVIEW?.apply(items,GEO,SIM);
    return items.filter(it => !['D299','D305','D296','D302','L219',...wingSoundRetiredIds, ...wingReviewRetiredIds].includes(it.id) && !parishRetiredNames.test(it.name) && !isFestivalString(it));
  }

  const columnWashRevision = '2026-11-01-column-up-down-1';
  const columnWashIds = ['3', '4', '5', '6', '7', '8', '9'].flatMap(k => ['B', 'H'].map(side => `L-COLUMN-${k}-${side}`));
  function upgradeColumnWash(items, design, _geo, scene = {}) {
    const have = new Set(items.map(it => it.id)), dim = Math.max(0, Math.min(1, scene.LD ?? 0));
    return [...items, ...design.filter(it => columnWashIds.includes(it.id) && !have.has(it.id))
      .map(it => ({ ...it, on: dim > 0, dim }))];
  }

  // Rebalance only untouched tie-beam heads; preserve moved, retuned, switched or deleted equipment.
  const centreReadingRevision = '2026-11-01-centre-reading-balance-1';
  function upgradeCentreReading(items, design) {
    const target = new Map(design.filter(it => it.type === 'readingProjector' && / · [BH] central(?: · twin)?$/.test(it.name) && [0.9, 2.48].some(z => Math.abs(Math.abs(it.pos[2]) - z) < 0.001)).map(it => [it.id, it]));
    return items.map(it => {
      const raw = target.get(it.id);
      if (!raw || !untouched(it, raw) || Math.abs((it.lumens ?? NaN) - 2300) >= 0.5 || Math.abs((it.beam ?? NaN) - raw.beam) >= 0.5) return it;
      return { ...it, lumens: raw.lumens };
    });
  }

  // Repair known pre-axis-2 entrance positions without overwriting independent edits.
  const entranceInteriorRevision = '2026-11-01-entrance-interior-1';
  function upgradeEntranceInterior(items, design) {
    const next=new Map(design.map(it=>[it.id,it]));
    const ids=new Set(['L59','L60','L61','L62','S273','S274','F250','F251']);
    return items.flatMap(it=>{
      if (['D299','D305'].includes(it.id) && it.type==='palm' && /^Palm · entrance [BH]$/.test(it.name) && Math.abs(it.pos[0]-6.3)<.005 && Math.abs(it.pos[1])<.005 && Math.abs(Math.abs(it.pos[2])-6.55)<.005) return [];
      let raw=next.get(it.id);
      if (raw && ['L59','L60','L61','L62'].includes(it.id) && / · entrance façade · /.test(it.name)) raw={...raw,name:it.name,pos:[5.475,it.id==='L59'||it.id==='L61'?3.45:3.9,it.id==='L59'||it.id==='L60'?-4.2:4.2]};
      if (!raw || raw.type!==it.type || raw.name!==it.name) return [it];
      if(it.id==='L155' && it.circuit==='E1' && it.mount==='wall' && Math.abs(it.pos[2])<.005 &&
        ((Math.abs(it.pos[0]-5.313)<.01 && Math.abs(it.pos[1]-raw.pos[1])<.01) || ([2.65,5.2].some(x=>Math.abs(it.pos[0]-x)<.01) && Math.abs(it.pos[1]-6.95)<.01)))
        return [{...it,pos:[...raw.pos],params:{...it.params,...raw.params},note:it.note && !it.note.startsWith('CONCEPT: inside-face transom clip') ? it.note : raw.note}];
      const priorY=it.id==='L59'||it.id==='L61'?[3.45]:it.id==='L60'||it.id==='L62'?[3.9,5.95]:it.id==='S273'||it.id==='S274'?[2.5,3.6]:[6];
      if(ids.has(it.id) && it.mount==='wall' && priorY.some(y=>Math.abs(it.pos[1]-y)<.005) && Math.abs(it.pos[2]-raw.pos[2])<.005 &&
        [2.65,2.655,5.2,5.205].some(x=>Math.abs(it.pos[0]-x)<.005))
        return [{...it,pos:[raw.pos[0],it.pos[1],it.pos[2]]}];
      return [it];
    });
  }

  // Relocate only the four untouched previous defaults. Never restore deleted or custom lights.
  const rearSideLightsRevision = '2026-11-02-rear-side-lights-1';
  function upgradeRearSideLights(items, design) {
    const targets = new Map(design.filter(it => ['L59','L60','L61','L62'].includes(it.id)).map(it => [it.id,it]));
    return items.map(it => {
      const raw = targets.get(it.id), outer = it.id === 'L59' || it.id === 'L61', sign = it.id === 'L59' || it.id === 'L60' ? -1 : 1;
      if (!raw || it.type !== 'readingProjector' || it.name !== `Rear ${outer?'rows':'centre'} light · entrance façade · ${side(sign)}` || it.mount !== 'wall') return it;
      const p = [5.475, outer ? 3.45 : 3.9, sign * 4.2], oldAim = aim(p, outer ? [7.4,0.8,sign*5.8] : [8.6,0.8,sign*2]);
      if (!it.pos.every((v,i)=>Math.abs(v-p[i])<0.005) || Math.abs(it.mountYaw??0)>0.05 || Math.abs(it.yaw-oldAim.yaw)>0.05 || Math.abs(it.tilt-oldAim.tilt)>0.05 || Math.abs(it.lumens-(outer?6000:3300))>0.5 || Math.abs(it.beam-(outer?44:50))>0.5) return it;
      return {...it, name:raw.name, pos:[...raw.pos], yaw:raw.yaw, tilt:raw.tilt, mountYaw:raw.mountYaw, lumens:raw.lumens, beam:raw.beam, note:it.note ?? raw.note};
    });
  }

  // Owner, 3 Nov 2026, gilded cove and level side vaults (sanctuary.js). (1) The chamber heads and vault
  // uplights stand on the gilded cove and the gilded springing cornice, so they take the gilding instead of
  // the chamber lacquer: a saved head still in the chamber lacquer is gilded once; one the user refinished
  // keeps its finish. (2) The side vaults run level, so their inner rib is lower at the front: a shrine light
  // still at its 1 November place, aim and output drops onto it, re-aimed and dimmed as in the design; ID,
  // switching, dimmer and finish are kept. A moved, re-aimed, retuned or deleted head stays as left.
  const goldCoveRevision = '2026-11-03-gold-cove-2';
  const goldCoveNames = name => /^(Crucifix accent · [BH]|Reredos wash · [BH]|Reredos base wash · [BH]|Tabernacle accent|Sanctuary vault uplight · [BH])$/.test(name);
  // BEGIN goldCove table · shrine lights before the move, from docs/electrical-grid/equipment-layout.json at 9a2e2e4.
  const goldCoveBefore = {
    "L115": {"type":"spot15","name":"Statue accent · B","pos":[44.68,6.424,-4.14],"anchorY":6.484,"yaw":-18.144530993963553,"tilt":-26.569451090024266,"lumens":105},
    "L116": {"type":"projector36","name":"Shrine wash · B","pos":[45.25,6.356000000000001,-4.14],"anchorY":6.416,"yaw":-21.918220291919713,"tilt":-28.95737340516594,"lumens":1140},
    "L117": {"type":"spot15","name":"Statue accent · H","pos":[44.68,6.424,4.14],"anchorY":6.484,"yaw":18.144530993963553,"tilt":-26.569451090024266,"lumens":105},
    "L118": {"type":"projector36","name":"Shrine wash · H","pos":[45.25,6.356000000000001,4.14],"anchorY":6.416,"yaw":21.918220291919713,"tilt":-28.95737340516594,"lumens":1140},
  };
  // END goldCove table
  function upgradeGoldCove(items, design) {
    const next = new Map(design.map(it => [it.id, it]));
    return items.map(it => {
      if (goldCoveNames(it.name) && it.params?.finish === 'chamber') return { ...it, params: { ...it.params, finish: 'gilt' } };
      const old = goldCoveBefore[it.id], raw = next.get(it.id);
      if (!old || !raw || it.type !== old.type || it.name !== old.name || it.mount !== 'pendant') return it;
      // Also recognise the earlier, uncommitted level-vault preview if it was saved in a browser.
      const sign = Math.sign(old.pos[2]), wash = old.type === 'projector36';
      const interimPos = [old.pos[0], 6.003, old.pos[2]];
      const interimAim = aim([interimPos[0], interimPos[1] - .14, interimPos[2]], [wash ? 48.63 : 48.83, wash ? 4.2 : 4.1, sign * 5.5]);
      const candidates = [old, { pos: interimPos, anchorY: 6.063, ...interimAim, lumens: wash ? 970 : 90 }];
      const matches = v => Array.isArray(it.pos) && it.pos.length === 3 && it.pos.every((n, i) => Number.isFinite(n) && Math.abs(n - v.pos[i]) <= .005) && Number.isFinite(it.anchorY) && Math.abs(it.anchorY - v.anchorY) <= .005 && [it.yaw, it.tilt, it.lumens].every(Number.isFinite) && Math.abs(it.yaw - v.yaw) <= .05 && Math.abs(it.tilt - v.tilt) <= .05 && Math.abs(it.lumens - v.lumens) < .5;
      if (!candidates.some(matches)) return it;
      return { ...it, pos: [...raw.pos], anchorY: raw.anchorY, yaw: raw.yaw, tilt: raw.tilt, lumens: raw.lumens };
    });
  }


  // Owner, 3 Nov 2026: the two palms either side of the altar (D296, D302) are removed. Their add() calls
  // stay so every later ID keeps its number; recommended() filters them out. A saved palm still at its
  // default place leaves the layout once; one the user moved or renamed stays.
  const sanctuaryPalmsRevision = '2026-11-03-sanctuary-palms-removed-1';
  function upgradeSanctuaryPalms(items) {
    return items.filter(it => !(['D296', 'D302'].includes(it.id) && it.type === 'palm' && /^Palm · sanctuary [BH]$/.test(it.name) && Array.isArray(it.pos)
      && Math.abs(it.pos[0] - 45.15) < .005 && Math.abs(it.pos[1] - DAIS_Y) < .005 && Math.abs(Math.abs(it.pos[2]) - 2.9) < .005));
  }

  // Owner, 3 Nov 2026: all festival string lights are removed for now — the L7 bulb strings (ridge,
  // main and porch eaves, rear gables, tower corners) and the hidden red lantern strings in the porch
  // bays. Their add() calls stay so every later ID keeps its number; recommended() filters them out and
  // saved layouts drop them once (festivalStringsRevision). The L7 floods and the pennants stay.
  const isFestivalString = it => (it.type === 'bulbString' && /^Festival lights · /.test(it.name)) || (it.type === 'lanternString' && /^Red lanterns · veranda /.test(it.name));
  const festivalStringsRevision = '2026-11-03-festival-strings-removed-1';
  function upgradeFestivalStrings(items) { return items.filter(it => !isFestivalString(it)); }

  // Owner, 2 Nov 2026: the festival string across the front terrace (L219, circuit L7) is removed.
  // Only the untouched default leaves a saved layout; a moved, renamed or retuned string is kept.
  const festivalTerraceRevision = '2026-11-02-festival-terrace-removed-1';
  function upgradeFestivalTerrace(items) {
    return items.filter(it => !(it.id === 'L219' && it.type === 'bulbString' && it.name === 'Festival lights · front terrace between the towers'
      && it.circuit === 'L7' && [2.15, 8.5, 0].every((v, i) => Math.abs(it.pos[i] - v) < 0.005) && Math.abs((it.params?.length ?? 0) - 14.8) < 0.005));
  }

  // Additive one-time issue for saved layouts, as for the outlets below.
  const facadeStatueRevision = '2026-10-09-facade-statues-3-concealed-light-candles';
  const facadeStatueIds = ['C', 'B', 'H'].flatMap(code => [`D-FACADE-${code}`, `L-STATUE-${code}-ARCH`, `L-STATUE-${code}-JAMB-1`, `L-STATUE-${code}-JAMB-2`, `L-STATUE-${code}-CANDLE-1`, `L-STATUE-${code}-CANDLE-2`]);
  function upgradeFacadeStatues(items, design, scene = {}) {
    return [...items, ...design.filter(it => facadeStatueIds.includes(it.id) && !items.some(have => have.id === it.id)).map(it => ({ ...it }))];
  }

  // Central façade of the CAD file of 23 Oct 2026, adopted by the owner on 24 Oct 2026: the
  // niches move back and up (facade.js), so the statues, their hidden lines and candles move
  // with them, and the two upper washes re-aim at the new aedicule. Only a fitting still at its
  // previous recommended place (and aim) moves; one the user moved or re-aimed stays as it is,
  // a deleted one stays deleted, and switching, dimming and circuits are kept.
  const facadeCadRevision = '2026-10-24-cad-facade-1';
  const near = (a, b, tol) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) <= tol);
  function upgradeFacadeCad(items, design) {
    const before = new Map(facadeNichesBefore.flatMap(nicheFittings).map(it => [it.id, it]));
    const next = new Map(design.map(it => [it.id, it])), byName = new Map(design.map(it => [it.name, it]));
    return items.map(it => {
      const old = before.get(it.id), raw = next.get(it.id);
      // old.type: a pre-CAD Assumption still moves to the central niche; upgradeFacadeGrace then retypes it.
      if (old && raw && it.type === old.type && near(it.pos, old.pos, 0.005) && (it.mount === 'floor' || (Math.abs(it.yaw - old.yaw) < 0.01 && Math.abs((it.tilt ?? 0) - (old.tilt ?? 0)) < 0.01)))
        return { ...it, pos: [...raw.pos], yaw: raw.yaw, tilt: raw.tilt, mountYaw: raw.mountYaw };
      if (/^Central crown wash · [BH]$/.test(it.name)) {
        const want = byName.get(it.name);
        if (!want || !near(it.pos, want.pos, 0.005)) return it;
        const was = aim(lensAt(it.pos, it.mountYaw, it.params?.outreach ?? 0, 0.075), CROWN_WASH_TARGET_BEFORE);
        if (Math.abs(it.yaw - was.yaw) < 0.01 && Math.abs(it.tilt - was.tilt) < 0.01) return { ...it, yaw: want.yaw, tilt: want.tilt };
      }
      return it;
    });
  }

  // Owner, 21 Nov 2026: the central façade statue becomes Our Lady of Grace on the globe, which
  // replaces the drawn pedestal (facade.js), so the statue and its two candles move down to the
  // niche floor and the arch light re-aims at the new face height. The statue always takes the new
  // type (the Assumption figure is retired from the catalogue); places, aims, names and notes change
  // only where they are still the previous recommended ones, so user moves and renames are kept,
  // a deleted fitting stays deleted, and switching, dimming and circuits are kept.
  // Issue 1 of this revision ran after loading had already dropped the statue (its retired type was
  // unknown), leaving the niche empty; the catalogue now maps the retired type, and a layout that
  // took issue 1 without the statue gets it back once (`from` is the stored revision).
  const facadeGraceRevision = '2026-11-21-facade-our-lady-of-grace-2';
  const facadeGraceLossy = '2026-11-21-facade-our-lady-of-grace-1';
  function upgradeFacadeGrace(items, design, from = '') {
    const before = new Map(nicheFittings(facadeNicheAssumption).map(it => [it.id, it]));
    const next = new Map(design.map(it => [it.id, it]));
    if (from === facadeGraceLossy && !items.some(it => it.id === 'D-FACADE-C') && next.has('D-FACADE-C')) items = [...items, { ...next.get('D-FACADE-C') }];
    return items.map(it => {
      const old = before.get(it.id), raw = next.get(it.id);
      if (!old || !raw) return it;
      const out = { ...it };
      if (it.id === 'D-FACADE-C' && it.type === 'statueAssumption') out.type = raw.type;
      if (out.type !== raw.type) return it;
      const aimed = it.mount === 'floor' || (Math.abs(it.yaw - old.yaw) < 0.01 && Math.abs((it.tilt ?? 0) - (old.tilt ?? 0)) < 0.01);
      if (near(it.pos, old.pos, 0.005) && aimed) Object.assign(out, { pos: [...raw.pos], yaw: raw.yaw, tilt: raw.tilt, mountYaw: raw.mountYaw });
      if (it.name === old.name) out.name = raw.name;
      if (it.note === old.note) out.note = raw.note;
      return out;
    });
  }

  // ENG-043, 31 Oct 2026: the tower corner piers take their CAD depth and width (towers.js), so the
  // festival strands up their fronts move with them; the two main-door lanterns step 0.10 m toward
  // the door, clear of the new CAD ground piers of the central facade (facade.js). A saved strand still at its previous
  // recommended place and aim (5 mm, 0.01°) moves to the new one and keeps its ID, switching,
  // dimmer, visibility and note; a moved or deleted strand stays as it is.
  const towerPierRevision = '2026-10-31-tower-pier-depth-2';
  const towerPierBefore = {
    "L137": {"type":"wallLantern","pos":[2.2, 3, -2.4],"yaw":180,"tilt":0,"mount":"wall","circuit":"L9"},
    "L138": {"type":"wallLantern","pos":[2.2, 3, 2.4],"yaw":180,"tilt":0,"mount":"wall","circuit":"L9"},
    "L202": {"type":"bulbString","pos":[-0.78, 4.195, -7.578],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L203": {"type":"bulbString","pos":[-0.78, 4.195, -12.728],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L204": {"type":"bulbString","pos":[-0.42, 12.115, -7.728],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L205": {"type":"bulbString","pos":[-0.42, 12.115, -12.578],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L206": {"type":"bulbString","pos":[-0.32, 19.49, -7.728],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L207": {"type":"bulbString","pos":[-0.32, 19.49, -12.578],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L213": {"type":"bulbString","pos":[-0.78, 4.195, 7.578],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L214": {"type":"bulbString","pos":[-0.78, 4.195, 12.728],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L215": {"type":"bulbString","pos":[-0.42, 12.115, 7.728],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L216": {"type":"bulbString","pos":[-0.42, 12.115, 12.578],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L217": {"type":"bulbString","pos":[-0.32, 19.49, 7.728],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L218": {"type":"bulbString","pos":[-0.32, 19.49, 12.578],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
  };
  function upgradeTowerPiers(items, design) {
    const next = new Map(design.map(it => [it.id, it]));
    return items.map(it => {
      const old = towerPierBefore[it.id], raw = next.get(it.id);
      if (!old || !raw || !untouched(it, old)) return it;
      return { ...it, pos: [...raw.pos], yaw: raw.yaw, tilt: raw.tilt, mountYaw: raw.mountYaw, ...(raw.params?.length ? { params: { ...it.params, length: raw.params.length } } : {}) };
    });
  }

  // Owner, 1 November 2026, open items of the review: the two axis-2′ wall fans stand 0.62 m along the
  // wall (the axis-2 door wall and the towers' inner rear piers fill that corner), and the crossing
  // chandelier and star hang from the soffit of the deeper ridge member. A saved item still at its
  // previous place and aim moves (keeping ID, switching, dimming, visibility and note); a moved or
  // deleted one stays as the user left it.
  const entranceFitRevision = '2026-11-01-entrance-fit-1';
  const entranceFitBefore = {
    "F-NAVE-B-2P": {"type":"fanNaveWall","pos":[5.475,4.1,-7.07],"yaw":90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F-NAVE-H-2P": {"type":"fanNaveWall","pos":[5.475,4.1,7.07],"yaw":-90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "L81": {"type":"chandelier12","pos":[40.575,9.2,0],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L3","anchorY":12.152},
    "D311": {"type":"star","pos":[40.575,9.4,0],"yaw":90,"tilt":0,"mount":"pendant","circuit":"X1","anchorY":12.152},
  };
  function upgradeEntranceFit(items, design) {
    const next = new Map(design.map(it => [it.id, it]));
    return items.map(it => {
      const old = entranceFitBefore[it.id], raw = next.get(it.id);
      if (!old || !raw || !untouched(it, old)) return it;
      if (old.anchorY !== undefined && Math.abs((it.anchorY ?? old.anchorY) - old.anchorY) > 0.005) return it;
      return { ...it, pos: [...raw.pos], yaw: raw.yaw, tilt: raw.tilt, mountYaw: raw.mountYaw, ...(raw.anchorY !== undefined ? { anchorY: raw.anchorY } : {}) };
    });
  }

  // Upgrade only unchanged first-issue downlights. Missing or user-modified items stay as saved.
  const wingRoofLightingRevision = '2026-11-01-wing-roof-lighting-1';
  const wingRoofLightingBefore = Object.fromEntries(['B', 'H'].flatMap(code =>
    [['F', 38.94], ['R', 42.22]].flatMap(([block, x]) =>
      [['I', 8.8], ['O', 11.4]].map(([row, z]) => {
        const anchorY = 9.39 - 0.787 * Math.abs(x - 40.56);
        return [`L-WING-${code}-${block}${row}`, { type: 'projector24', mount: 'pendant', circuit: 'L8',
          pos: [x, anchorY - 0.02, code === 'B' ? -z : z], anchorY, yaw: 0, tilt: -90, mountYaw: 0, lumens: 2100, beam: 24, cct: 2700, finish: 'timber', shadow: false }];
      }))));
  function upgradeWingRoofLighting(items, design) {
    const next = new Map(design.map(it => [it.id, it]));
    return items.map(it => {
      const old = wingRoofLightingBefore[it.id], raw = next.get(it.id);
      if (!old || !raw || !untouched(it, old) || !(Math.abs(it.anchorY - old.anchorY) < 0.005) ||
          Math.abs((it.mountYaw ?? 0) - old.mountYaw) > 0.01 || it.lumens !== old.lumens || it.beam !== old.beam || it.cct !== old.cct ||
          it.params?.finish !== old.finish || it.shadow !== old.shadow) return it;
      return { ...it, pos: [...raw.pos], anchorY: raw.anchorY, lumens: raw.lumens };
    });
  }

  // Owner, 1 November 2026: (2) the centre of the nave looked dark and (3) the wings use downlights
  // from above, not two chandeliers a side. The 28 tie-beam reading heads of the nave move and
  // re-aim (naveCentreBefore holds their previous place, aim, circuit, output and optic) and the
  // four wing chandeliers L63/L65/L67/L69 (wingChandelierBefore) are retired for four downlights
  // per wing (naveWingLightIds), with new stable IDs. A saved head still at its previous values
  // (5 mm, 0.01 degree, same output and optic) takes the new place and aim and keeps its ID,
  // switching, dimming, visibility and note. One the user moved, re-aimed, retuned or re-circuited
  // stays as the user left it. On each wing side the chandeliers are replaced only if none of that
  // side's chandeliers was changed by the user: the untouched ones are removed, the downlights are
  // added once (a side the user changed, or a downlight deleted later, is never touched again) and
  // each downlight takes the switching, dimming and visibility of the chandelier of its block.
  const naveWingLightingRevision = '2026-11-01-nave-wing-lighting-1';
  // BEGIN naveWingLighting table · exported from the recommended design at 05ccc17.
  const naveCentreBefore = {
    "L3": {"type":"readingProjector","name":"Reading light · axis 3 · B central","pos":[10.125,8.77,-2.48],"yaw":-15.042,"tilt":-86.6032,"mount":"wall","circuit":"L2","lumens":2300,"beam":24,"anchorY":8.59},
    "L4": {"type":"readingProjector","name":"Reading light · axis 3 · B central · twin","pos":[10.125,8.77,-2.72],"yaw":174.8437,"tilt":-80.2739,"mount":"wall","circuit":"L2","lumens":2300,"beam":28,"anchorY":8.59},
    "L5": {"type":"readingProjector","name":"Reading light · axis 3 · H central","pos":[10.125,8.77,2.48],"yaw":15.042,"tilt":-86.6032,"mount":"wall","circuit":"L2","lumens":2300,"beam":24,"anchorY":8.59},
    "L6": {"type":"readingProjector","name":"Reading light · axis 3 · H central · twin","pos":[10.125,8.77,2.72],"yaw":-174.8437,"tilt":-80.2739,"mount":"wall","circuit":"L2","lumens":2300,"beam":28,"anchorY":8.59},
    "L7": {"type":"readingProjector","name":"Reading light · axis 4 · B central","pos":[14.625,8.77,-2.48],"yaw":-15.042,"tilt":-86.6032,"mount":"wall","circuit":"L2","lumens":2300,"beam":24,"anchorY":8.59},
    "L8": {"type":"readingProjector","name":"Reading light · axis 4 · B central · twin","pos":[14.625,8.77,-2.72],"yaw":172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L2","lumens":2300,"beam":24,"anchorY":8.59},
    "L9": {"type":"readingProjector","name":"Reading light · axis 4 · H central","pos":[14.625,8.77,2.48],"yaw":15.042,"tilt":-86.6032,"mount":"wall","circuit":"L2","lumens":2300,"beam":24,"anchorY":8.59},
    "L10": {"type":"readingProjector","name":"Reading light · axis 4 · H central · twin","pos":[14.625,8.77,2.72],"yaw":-172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L2","lumens":2300,"beam":24,"anchorY":8.59},
    "L11": {"type":"readingProjector","name":"Reading light · axis 5 · B central","pos":[19.125,8.77,-2.48],"yaw":-15.042,"tilt":-86.6032,"mount":"wall","circuit":"L2","lumens":2300,"beam":24,"anchorY":8.59},
    "L12": {"type":"readingProjector","name":"Reading light · axis 5 · B central · twin","pos":[19.125,8.77,-2.72],"yaw":172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L2","lumens":2300,"beam":24,"anchorY":8.59},
    "L13": {"type":"readingProjector","name":"Reading light · axis 5 · H central","pos":[19.125,8.77,2.48],"yaw":15.042,"tilt":-86.6032,"mount":"wall","circuit":"L2","lumens":2300,"beam":24,"anchorY":8.59},
    "L14": {"type":"readingProjector","name":"Reading light · axis 5 · H central · twin","pos":[19.125,8.77,2.72],"yaw":-172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L2","lumens":2300,"beam":24,"anchorY":8.59},
    "L15": {"type":"readingProjector","name":"Reading light · axis 6 · B central","pos":[23.625,8.77,-2.48],"yaw":-15.042,"tilt":-86.6032,"mount":"wall","circuit":"L1","lumens":2300,"beam":24,"anchorY":8.59},
    "L16": {"type":"readingProjector","name":"Reading light · axis 6 · B central · twin","pos":[23.625,8.77,-2.72],"yaw":172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L2","lumens":2300,"beam":24,"anchorY":8.59},
    "L17": {"type":"readingProjector","name":"Reading light · axis 6 · H central","pos":[23.625,8.77,2.48],"yaw":15.042,"tilt":-86.6032,"mount":"wall","circuit":"L1","lumens":2300,"beam":24,"anchorY":8.59},
    "L18": {"type":"readingProjector","name":"Reading light · axis 6 · H central · twin","pos":[23.625,8.77,2.72],"yaw":-172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L2","lumens":2300,"beam":24,"anchorY":8.59},
    "L19": {"type":"readingProjector","name":"Reading light · axis 7 · B central","pos":[28.125,8.77,-2.48],"yaw":-15.042,"tilt":-86.6032,"mount":"wall","circuit":"L1","lumens":2300,"beam":24,"anchorY":8.59},
    "L20": {"type":"readingProjector","name":"Reading light · axis 7 · B central · twin","pos":[28.125,8.77,-2.72],"yaw":172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L1","lumens":2300,"beam":24,"anchorY":8.59},
    "L21": {"type":"readingProjector","name":"Reading light · axis 7 · H central","pos":[28.125,8.77,2.48],"yaw":15.042,"tilt":-86.6032,"mount":"wall","circuit":"L1","lumens":2300,"beam":24,"anchorY":8.59},
    "L22": {"type":"readingProjector","name":"Reading light · axis 7 · H central · twin","pos":[28.125,8.77,2.72],"yaw":-172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L1","lumens":2300,"beam":24,"anchorY":8.59},
    "L23": {"type":"readingProjector","name":"Reading light · axis 8 · B central","pos":[32.625,8.77,-2.48],"yaw":-15.042,"tilt":-86.6032,"mount":"wall","circuit":"L1","lumens":2300,"beam":24,"anchorY":8.59},
    "L24": {"type":"readingProjector","name":"Reading light · axis 8 · B central · twin","pos":[32.625,8.77,-2.72],"yaw":172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L1","lumens":2300,"beam":24,"anchorY":8.59},
    "L25": {"type":"readingProjector","name":"Reading light · axis 8 · H central","pos":[32.625,8.77,2.48],"yaw":15.042,"tilt":-86.6032,"mount":"wall","circuit":"L1","lumens":2300,"beam":24,"anchorY":8.59},
    "L26": {"type":"readingProjector","name":"Reading light · axis 8 · H central · twin","pos":[32.625,8.77,2.72],"yaw":-172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L1","lumens":2300,"beam":24,"anchorY":8.59},
    "L27": {"type":"readingProjector","name":"Reading light · axis 9 · B central","pos":[37.125,8.77,-2.48],"yaw":-7.9452,"tilt":-83.641,"mount":"wall","circuit":"L1","lumens":2300,"beam":28,"anchorY":8.59},
    "L28": {"type":"readingProjector","name":"Reading light · axis 9 · B central · twin","pos":[37.125,8.77,-2.72],"yaw":172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L1","lumens":2300,"beam":24,"anchorY":8.59},
    "L29": {"type":"readingProjector","name":"Reading light · axis 9 · H central","pos":[37.125,8.77,2.48],"yaw":7.9452,"tilt":-83.641,"mount":"wall","circuit":"L1","lumens":2300,"beam":28,"anchorY":8.59},
    "L30": {"type":"readingProjector","name":"Reading light · axis 9 · H central · twin","pos":[37.125,8.77,2.72],"yaw":-172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L1","lumens":2300,"beam":24,"anchorY":8.59},
  };
  const wingChandelierBefore = {
    "L63": {"type":"chandelier6Reading","name":"Wing light · B · front block · back rows","pos":[38.94,3.8,-10.15],"yaw":0,"tilt":-90,"mount":"pendant","circuit":"L8","lumens":5640,"beam":100,"anchorY":8.1151},
    "L65": {"type":"chandelier6Reading","name":"Wing light · B · rear block · back rows","pos":[42.22,3.8,-10.15],"yaw":0,"tilt":-90,"mount":"pendant","circuit":"L8","lumens":5640,"beam":100,"anchorY":8.0836},
    "L67": {"type":"chandelier6Reading","name":"Wing light · H · front block · back rows","pos":[38.94,3.8,10.15],"yaw":0,"tilt":-90,"mount":"pendant","circuit":"L8","lumens":5640,"beam":100,"anchorY":8.1151},
    "L69": {"type":"chandelier6Reading","name":"Wing light · H · rear block · back rows","pos":[42.22,3.8,10.15],"yaw":0,"tilt":-90,"mount":"pendant","circuit":"L8","lumens":5640,"beam":100,"anchorY":8.0836},
  };
  // END naveWingLighting table
  const naveWingChandelierIds = { B: [['L63', 'F'], ['L65', 'R']], H: [['L67', 'F'], ['L69', 'R']] };
  const naveWingLightIds = code => ['F', 'R'].flatMap(b => ['I', 'O'].map(r => `L-WING-${code}-${b}${r}`));
  function upgradeNaveWingLighting(items, design) {
    const next = new Map(design.map(it => [it.id, it]));
    const sameOutput = (it, old) => Math.abs((it.lumens ?? NaN) - old.lumens) < 0.5 && Math.abs((it.beam ?? NaN) - old.beam) < 0.5;
    const asBefore = (it, old) => untouched(it, old) && sameOutput(it, old);
    let out = items.map(it => {
      const old = naveCentreBefore[it.id], raw = next.get(it.id);
      if (!old || !raw || !asBefore(it, old)) return it;
      return { ...it, pos: [...raw.pos], yaw: raw.yaw, tilt: raw.tilt, mountYaw: raw.mountYaw, anchorY: raw.anchorY, lumens: old.lumens, beam: raw.beam };
    });
    const have = new Set(out.map(it => it.id)), gone = new Set(), added = [];
    for (const code of ['B', 'H']) {
      const present = naveWingChandelierIds[code].map(([id, block]) => ({ block, it: out.find(it => it.id === id) })).filter(row => row.it);
      if (present.some(row => !asBefore(row.it, wingChandelierBefore[row.it.id]))) continue; // the user changed this side
      present.forEach(row => gone.add(row.it.id));
      for (const id of naveWingLightIds(code)) {
        const raw = next.get(id);
        if (!raw || have.has(id)) continue;
        const old = present.find(row => row.block === id.split('-')[3][0])?.it;
        added.push({ ...raw, ...(old ? { on: old.on, dim: old.dim, hidden: old.hidden } : {}) });
      }
    }
    return [...out.filter(it => !gone.has(it.id)), ...added];
  }

  // Shrine lights under the side vaults, 1 November 2026 (owner, USER CONFIRMED: the gilded vault over each
  // side passage meets the back face of the axis-10 frame). The four heads L115-L118 (statue accents and
  // shrine washes) hung on that face; they now hang from the inner longitudinal rib of the vault, with lower
  // outputs (the throw is shorter). A saved head still at its 25 October place, aim, mount, circuit, output
  // and optic takes the new place, aim, output and finish once, and keeps its ID, switching, dimmer,
  // visibility and note. A head the user moved, re-aimed, retuned, re-circuited or deleted stays as left, and
  // a deleted head is never added again (the IDs exist in every saved layout since 25 October).
  const sideVaultLightsRevision = '2026-11-01-side-vault-lights-1';
  // BEGIN sideVaultLights table · values before the move, from docs/electrical-grid/equipment-layout.json at 3f162a3.
  const sideVaultLightsBefore = {
    "L115": {"type":"spot15","name":"Statue accent · B","pos":[44.419999999999995,7.75,-4.75],"yaw":-9.651833466804238,"tilt":-39.21267771222643,"mount":"wall","circuit":"L3","lumens":165,"beam":12,"finish":"timber"},
    "L116": {"type":"projector36","name":"Shrine wash · B","pos":[44.419999999999995,7.75,-6.25],"yaw":10.101118347708251,"tilt":-39.69810503390403,"mount":"wall","circuit":"L3","lumens":1800,"beam":50,"finish":"timber"},
    "L117": {"type":"spot15","name":"Statue accent · H","pos":[44.419999999999995,7.75,4.75],"yaw":9.651833466804238,"tilt":-39.21267771222643,"mount":"wall","circuit":"L3","lumens":165,"beam":12,"finish":"timber"},
    "L118": {"type":"projector36","name":"Shrine wash · H","pos":[44.419999999999995,7.75,6.25],"yaw":-10.101118347708251,"tilt":-39.69810503390403,"mount":"wall","circuit":"L3","lumens":1800,"beam":50,"finish":"timber"},
  };
  // END sideVaultLights table
  function upgradeSideVaultLights(items, design) {
    const next = new Map(design.map(it => [it.id, it]));
    return items.map(it => {
      const old = sideVaultLightsBefore[it.id], raw = next.get(it.id);
      if (!old || !raw || !untouched(it, old)) return it;
      if (Math.abs((it.lumens ?? NaN) - old.lumens) >= 0.5 || Math.abs((it.beam ?? NaN) - old.beam) >= 0.5) return it;
      const params = it.params?.finish === old.finish ? { ...it.params, finish: raw.params.finish } : it.params;
      return { ...it, pos: [...raw.pos], yaw: raw.yaw, tilt: raw.tilt, mount: raw.mount, mountYaw: raw.mountYaw, anchorY: raw.anchorY, lumens: raw.lumens, beam: raw.beam, params };
    });
  }

  // Parish priest's decisions of 25 October 2026 (docs/engineering/parish-meeting-2026-10-25.md).
  // For each recommended item that changed, the table below holds its values before the
  // meeting. A saved item still at those values (type, mount, circuit, place within 5 mm and
  // aim within 0.01°) takes the new recommended place, aim, mount, circuit and output, and keeps
  // its ID, switching, dimmer, visibility and note; a retired one that is still untouched is
  // removed. An item the user moved, re-aimed or re-circuited stays as it is, a deleted item
  // stays deleted, and each new ID is added once. The revision changes each time the table grows.
  const parishMeetingRevision = '2026-10-25-parish-meeting-7';
  // Recommended items the meeting retires (their add() calls stay so later IDs keep their numbers).
  const parishRetiredNames = /^(Side door lantern · [BH] · 46\.425 · |Chandelier · bay [468]–|Sconce · sanctuary pier · )/;
  // BEGIN parish-meeting table · generated by scripts/build_parish_migration.mjs from
  // docs/electrical-grid/equipment-layout.json at 015f9a8 and the current export. Do not edit by hand.
  const parishMeetingBefore = {
    "L3": {"type":"readingProjector","name":"Reading light · axis 3 · B central","pos":[10.125,8.77,-2.48],"yaw":-15.042,"tilt":-86.6032,"mount":"wall","circuit":"L1"},
    "L4": {"type":"readingProjector","name":"Reading light · axis 3 · B central · twin","pos":[10.125,8.77,-2.72],"yaw":174.8437,"tilt":-80.2739,"mount":"wall","circuit":"L1"},
    "L5": {"type":"readingProjector","name":"Reading light · axis 3 · H central","pos":[10.125,8.77,2.48],"yaw":15.042,"tilt":-86.6032,"mount":"wall","circuit":"L1"},
    "L6": {"type":"readingProjector","name":"Reading light · axis 3 · H central · twin","pos":[10.125,8.77,2.72],"yaw":-174.8437,"tilt":-80.2739,"mount":"wall","circuit":"L1"},
    "L7": {"type":"readingProjector","name":"Reading light · axis 4 · B central","pos":[14.625,8.77,-2.48],"yaw":-15.042,"tilt":-86.6032,"mount":"wall","circuit":"L1"},
    "L8": {"type":"readingProjector","name":"Reading light · axis 4 · B central · twin","pos":[14.625,8.77,-2.72],"yaw":172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L1"},
    "L9": {"type":"readingProjector","name":"Reading light · axis 4 · H central","pos":[14.625,8.77,2.48],"yaw":15.042,"tilt":-86.6032,"mount":"wall","circuit":"L1"},
    "L10": {"type":"readingProjector","name":"Reading light · axis 4 · H central · twin","pos":[14.625,8.77,2.72],"yaw":-172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L1"},
    "L11": {"type":"readingProjector","name":"Reading light · axis 5 · B central","pos":[19.125,8.77,-2.48],"yaw":-15.042,"tilt":-86.6032,"mount":"wall","circuit":"L1"},
    "L12": {"type":"readingProjector","name":"Reading light · axis 5 · B central · twin","pos":[19.125,8.77,-2.72],"yaw":172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L1"},
    "L13": {"type":"readingProjector","name":"Reading light · axis 5 · H central","pos":[19.125,8.77,2.48],"yaw":15.042,"tilt":-86.6032,"mount":"wall","circuit":"L1"},
    "L14": {"type":"readingProjector","name":"Reading light · axis 5 · H central · twin","pos":[19.125,8.77,2.72],"yaw":-172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L1"},
    "L16": {"type":"readingProjector","name":"Reading light · axis 6 · B central · twin","pos":[23.625,8.77,-2.72],"yaw":172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L1"},
    "L18": {"type":"readingProjector","name":"Reading light · axis 6 · H central · twin","pos":[23.625,8.77,2.72],"yaw":-172.5408,"tilt":-83.2329,"mount":"wall","circuit":"L1"},
    "L43": {"type":"readingProjector","name":"Reading light · axis 6 · B outer","pos":[23.585,6.84,-6.09],"yaw":37.9381,"tilt":-82.255,"mount":"wall","circuit":"L2"},
    "L45": {"type":"readingProjector","name":"Reading light · axis 6 · H outer","pos":[23.585,6.84,6.09],"yaw":-37.9381,"tilt":-82.255,"mount":"wall","circuit":"L2"},
    "L47": {"type":"readingProjector","name":"Reading light · axis 7 · B outer","pos":[28.085,6.84,-6.09],"yaw":37.9381,"tilt":-82.255,"mount":"wall","circuit":"L2"},
    "L48": {"type":"readingProjector","name":"Reading light · axis 7 · B outer · twin","pos":[28.085,6.84,-4.84],"yaw":-143.2717,"tilt":-77.7637,"mount":"wall","circuit":"L2"},
    "L49": {"type":"readingProjector","name":"Reading light · axis 7 · H outer","pos":[28.085,6.84,6.09],"yaw":-37.9381,"tilt":-82.255,"mount":"wall","circuit":"L2"},
    "L50": {"type":"readingProjector","name":"Reading light · axis 7 · H outer · twin","pos":[28.085,6.84,4.84],"yaw":143.2717,"tilt":-77.7637,"mount":"wall","circuit":"L2"},
    "L51": {"type":"readingProjector","name":"Reading light · axis 8 · B outer","pos":[32.585,6.84,-6.09],"yaw":37.9381,"tilt":-82.255,"mount":"wall","circuit":"L2"},
    "L52": {"type":"readingProjector","name":"Reading light · axis 8 · B outer · twin","pos":[32.585,6.84,-4.84],"yaw":-143.2717,"tilt":-77.7637,"mount":"wall","circuit":"L2"},
    "L53": {"type":"readingProjector","name":"Reading light · axis 8 · H outer","pos":[32.585,6.84,6.09],"yaw":-37.9381,"tilt":-82.255,"mount":"wall","circuit":"L2"},
    "L54": {"type":"readingProjector","name":"Reading light · axis 8 · H outer · twin","pos":[32.585,6.84,4.84],"yaw":143.2717,"tilt":-77.7637,"mount":"wall","circuit":"L2"},
    "L55": {"type":"readingProjector","name":"Reading light · axis 9 · B outer","pos":[37.085,6.84,-6.09],"yaw":37.9381,"tilt":-82.255,"mount":"wall","circuit":"L2"},
    "L56": {"type":"readingProjector","name":"Reading light · axis 9 · B outer · twin","pos":[37.085,6.84,-4.84],"yaw":-143.2717,"tilt":-77.7637,"mount":"wall","circuit":"L2"},
    "L57": {"type":"readingProjector","name":"Reading light · axis 9 · H outer","pos":[37.085,6.84,6.09],"yaw":-37.9381,"tilt":-82.255,"mount":"wall","circuit":"L2"},
    "L58": {"type":"readingProjector","name":"Reading light · axis 9 · H outer · twin","pos":[37.085,6.84,4.84],"yaw":143.2717,"tilt":-77.7637,"mount":"wall","circuit":"L2"},
    "L59": {"type":"readingProjector","name":"Rear rows light · entrance façade · B","pos":[2.65,3.45,-4.2],"yaw":-8.2024,"tilt":-25.2951,"mount":"wall","circuit":"L1"},
    "L60": {"type":"readingProjector","name":"Rear centre light · entrance façade · B","pos":[2.65,5.95,-4.2],"yaw":40.2002,"tilt":-47.9339,"mount":"wall","circuit":"L1"},
    "L61": {"type":"readingProjector","name":"Rear rows light · entrance façade · H","pos":[2.65,3.45,4.2],"yaw":8.2024,"tilt":-25.2951,"mount":"wall","circuit":"L1"},
    "L62": {"type":"readingProjector","name":"Rear centre light · entrance façade · H","pos":[2.65,5.95,4.2],"yaw":-40.2002,"tilt":-47.9339,"mount":"wall","circuit":"L1"},
    "L78": {"type":"chandelier8","name":"Chandelier · bay 4–5","pos":[16.725,7.3,0],"yaw":0,"tilt":0,"mount":"pendant","circuit":"LD"},
    "L79": {"type":"chandelier8","name":"Chandelier · bay 6–7","pos":[25.725,7.3,0],"yaw":0,"tilt":0,"mount":"pendant","circuit":"LD"},
    "L80": {"type":"chandelier8","name":"Chandelier · bay 8–9","pos":[34.725,7.3,0],"yaw":0,"tilt":0,"mount":"pendant","circuit":"LD"},
    "L81": {"type":"chandelier12","name":"Grand chandelier · crossing 9–10","pos":[40.575,9.2,0],"yaw":0,"tilt":0,"mount":"pendant","circuit":"LD"},
    "L82": {"type":"sconce2","name":"Sconce · axis 3 · B","pos":[9.975,4.6,-7.07],"yaw":90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L83": {"type":"sconce2","name":"Sconce · axis 3 · H","pos":[9.975,4.6,7.07],"yaw":-90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L84": {"type":"sconce2","name":"Sconce · axis 4 · B","pos":[14.475,4.6,-7.07],"yaw":90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L85": {"type":"sconce2","name":"Sconce · axis 4 · H","pos":[14.475,4.6,7.07],"yaw":-90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L86": {"type":"sconce2","name":"Sconce · axis 5 · B","pos":[18.975,4.6,-7.07],"yaw":90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L87": {"type":"sconce2","name":"Sconce · axis 5 · H","pos":[18.975,4.6,7.07],"yaw":-90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L88": {"type":"sconce2","name":"Sconce · axis 6 · B","pos":[23.475,4.6,-7.07],"yaw":90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L89": {"type":"sconce2","name":"Sconce · axis 6 · H","pos":[23.475,4.6,7.07],"yaw":-90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L90": {"type":"sconce2","name":"Sconce · axis 7 · B","pos":[27.975,4.6,-7.07],"yaw":90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L91": {"type":"sconce2","name":"Sconce · axis 7 · H","pos":[27.975,4.6,7.07],"yaw":-90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L92": {"type":"sconce2","name":"Sconce · axis 8 · B","pos":[32.475,4.6,-7.07],"yaw":90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L93": {"type":"sconce2","name":"Sconce · axis 8 · H","pos":[32.475,4.6,7.07],"yaw":-90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L94": {"type":"sconce2","name":"Sconce · axis 9 · B","pos":[36.975,4.6,-7.07],"yaw":90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L95": {"type":"sconce2","name":"Sconce · axis 9 · H","pos":[36.975,4.6,7.07],"yaw":-90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L96": {"type":"sconce2","name":"Sconce · sanctuary pier · B","pos":[46.455,4.3,-3.24],"yaw":90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L97": {"type":"sconce2","name":"Sconce · sanctuary pier · H","pos":[46.455,4.3,3.24],"yaw":-90,"tilt":0,"mount":"wall","circuit":"LD"},
    "L107": {"type":"projector36","name":"Reredos wash · B","pos":[44.75,6.7,-3.24],"yaw":9.7276,"tilt":-28.0095,"mount":"wall","circuit":"L3"},
    "L108": {"type":"projector36","name":"Reredos base wash · B","pos":[44.75,5.4,-3.24],"yaw":68.7894,"tilt":-27.5493,"mount":"wall","circuit":"L3"},
    "L111": {"type":"projector36","name":"Reredos wash · H","pos":[44.75,6.7,3.24],"yaw":-9.7276,"tilt":-28.0095,"mount":"wall","circuit":"L3"},
    "L112": {"type":"projector36","name":"Reredos base wash · H","pos":[44.75,5.4,3.24],"yaw":-68.7894,"tilt":-27.5493,"mount":"wall","circuit":"L3"},
    "L114": {"type":"spot15","name":"Tabernacle accent","pos":[44.75,4.9,-3.24],"yaw":51.7959,"tilt":-34.6532,"mount":"wall","circuit":"L3"},
    "L115": {"type":"spot15","name":"Statue accent · B","pos":[36.975,6.655,-5.25],"yaw":-1.9614,"tilt":-19.2796,"mount":"pendant","circuit":"L3"},
    "L116": {"type":"projector36","name":"Shrine wash · B","pos":[36.975,6.655,-4.9],"yaw":-4.8304,"tilt":-19.0112,"mount":"pendant","circuit":"L3"},
    "L117": {"type":"spot15","name":"Statue accent · H","pos":[36.975,6.655,5.25],"yaw":1.9614,"tilt":-19.2796,"mount":"pendant","circuit":"L3"},
    "L118": {"type":"projector36","name":"Shrine wash · H","pos":[36.975,6.655,4.9],"yaw":4.8304,"tilt":-19.0112,"mount":"pendant","circuit":"L3"},
    "L119": {"type":"lantern","name":"Veranda lantern · B · axis 3","pos":[9.975,4.55,-8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L120": {"type":"lantern","name":"Veranda lantern · B · axis 4","pos":[14.475,4.55,-8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L121": {"type":"lantern","name":"Veranda lantern · B · axis 5","pos":[18.975,4.55,-8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L122": {"type":"lantern","name":"Veranda lantern · B · axis 6","pos":[23.475,4.55,-8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L123": {"type":"lantern","name":"Veranda lantern · B · axis 7","pos":[27.975,4.55,-8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L124": {"type":"lantern","name":"Veranda lantern · B · axis 8","pos":[32.475,4.55,-8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L125": {"type":"lantern","name":"Veranda lantern · B · axis 9","pos":[36.975,4.55,-8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L126": {"type":"lantern","name":"Veranda lantern · B · axis 10","pos":[44.175,4.55,-8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L127": {"type":"lantern","name":"Veranda lantern · B · axis 11","pos":[48.675,4.55,-8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L128": {"type":"lantern","name":"Veranda lantern · H · axis 3","pos":[9.975,4.55,8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L129": {"type":"lantern","name":"Veranda lantern · H · axis 4","pos":[14.475,4.55,8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L130": {"type":"lantern","name":"Veranda lantern · H · axis 5","pos":[18.975,4.55,8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L131": {"type":"lantern","name":"Veranda lantern · H · axis 6","pos":[23.475,4.55,8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L132": {"type":"lantern","name":"Veranda lantern · H · axis 7","pos":[27.975,4.55,8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L133": {"type":"lantern","name":"Veranda lantern · H · axis 8","pos":[32.475,4.55,8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L134": {"type":"lantern","name":"Veranda lantern · H · axis 9","pos":[36.975,4.55,8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L135": {"type":"lantern","name":"Veranda lantern · H · axis 10","pos":[44.175,4.55,8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L136": {"type":"lantern","name":"Veranda lantern · H · axis 11","pos":[48.675,4.55,8.85],"yaw":0,"tilt":0,"mount":"pendant","circuit":"L4"},
    "L139": {"type":"wallLantern","name":"Side door lantern · B · 16.725 · front","pos":[15.3,2.6,-10.55],"yaw":-90,"tilt":0,"mount":"wall","circuit":"L5"},
    "L140": {"type":"wallLantern","name":"Side door lantern · B · 16.725 · rear","pos":[18.15,2.6,-10.55],"yaw":-90,"tilt":0,"mount":"wall","circuit":"L5"},
    "L141": {"type":"wallLantern","name":"Side door lantern · B · 34.725 · front","pos":[33.3,2.6,-10.55],"yaw":-90,"tilt":0,"mount":"wall","circuit":"L5"},
    "L142": {"type":"wallLantern","name":"Side door lantern · B · 34.725 · rear","pos":[36.15,2.6,-10.55],"yaw":-90,"tilt":0,"mount":"wall","circuit":"L5"},
    "L143": {"type":"wallLantern","name":"Side door lantern · B · 46.425 · front","pos":[45,2.6,-10.55],"yaw":-90,"tilt":0,"mount":"wall","circuit":"L5"},
    "L144": {"type":"wallLantern","name":"Side door lantern · B · 46.425 · rear","pos":[47.85,2.6,-10.55],"yaw":-90,"tilt":0,"mount":"wall","circuit":"L5"},
    "L145": {"type":"wallLantern","name":"Side door lantern · H · 16.725 · front","pos":[15.3,2.6,10.55],"yaw":90,"tilt":0,"mount":"wall","circuit":"L5"},
    "L146": {"type":"wallLantern","name":"Side door lantern · H · 16.725 · rear","pos":[18.15,2.6,10.55],"yaw":90,"tilt":0,"mount":"wall","circuit":"L5"},
    "L147": {"type":"wallLantern","name":"Side door lantern · H · 34.725 · front","pos":[33.3,2.6,10.55],"yaw":90,"tilt":0,"mount":"wall","circuit":"L5"},
    "L148": {"type":"wallLantern","name":"Side door lantern · H · 34.725 · rear","pos":[36.15,2.6,10.55],"yaw":90,"tilt":0,"mount":"wall","circuit":"L5"},
    "L149": {"type":"wallLantern","name":"Side door lantern · H · 46.425 · front","pos":[45,2.6,10.55],"yaw":90,"tilt":0,"mount":"wall","circuit":"L5"},
    "L150": {"type":"wallLantern","name":"Side door lantern · H · 46.425 · rear","pos":[47.85,2.6,10.55],"yaw":90,"tilt":0,"mount":"wall","circuit":"L5"},
    "L155": {"type":"exitSign","name":"Exit sign · main doors","pos":[2.65,6.95,0],"yaw":0,"tilt":0,"mount":"wall","circuit":"E1"},
    "L199": {"type":"bulbString","name":"Festival lights · veranda eave B · nave","pos":[21.35,6.47,-10.6],"yaw":90,"tilt":0,"mount":"floor","circuit":"L7"},
    "L200": {"type":"bulbString","name":"Festival lights · veranda eave B · sanctuary","pos":[48.4,6.47,-10.6],"yaw":90,"tilt":0,"mount":"floor","circuit":"L7"},
    "L201": {"type":"bulbString","name":"Festival lights · rear gable B","pos":[53.45,10,-3.65],"yaw":0,"tilt":0,"mount":"floor","circuit":"L7"},
    "L202": {"type":"bulbString","name":"Festival lights · tower B · stage 1 · inner corner","pos":[-0.4,4.195,-7.823],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L203": {"type":"bulbString","name":"Festival lights · tower B · stage 1 · outer corner","pos":[-0.4,4.195,-12.483],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L204": {"type":"bulbString","name":"Festival lights · tower B · stage 2 · inner corner","pos":[-0.31,12.115,-7.948],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L205": {"type":"bulbString","name":"Festival lights · tower B · stage 2 · outer corner","pos":[-0.31,12.115,-12.358],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L206": {"type":"bulbString","name":"Festival lights · tower B · stage 3 · inner corner","pos":[-0.21,19.49,-8.048],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L207": {"type":"bulbString","name":"Festival lights · tower B · stage 3 · outer corner","pos":[-0.21,19.49,-12.258],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L210": {"type":"bulbString","name":"Festival lights · veranda eave H · nave","pos":[21.35,6.47,10.6],"yaw":90,"tilt":0,"mount":"floor","circuit":"L7"},
    "L211": {"type":"bulbString","name":"Festival lights · veranda eave H · sanctuary","pos":[48.4,6.47,10.6],"yaw":90,"tilt":0,"mount":"floor","circuit":"L7"},
    "L212": {"type":"bulbString","name":"Festival lights · rear gable H","pos":[53.45,10,3.65],"yaw":0,"tilt":0,"mount":"floor","circuit":"L7"},
    "L213": {"type":"bulbString","name":"Festival lights · tower H · stage 1 · inner corner","pos":[-0.4,4.195,7.823],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L214": {"type":"bulbString","name":"Festival lights · tower H · stage 1 · outer corner","pos":[-0.4,4.195,12.483],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L215": {"type":"bulbString","name":"Festival lights · tower H · stage 2 · inner corner","pos":[-0.31,12.115,7.948],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L216": {"type":"bulbString","name":"Festival lights · tower H · stage 2 · outer corner","pos":[-0.31,12.115,12.358],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L217": {"type":"bulbString","name":"Festival lights · tower H · stage 3 · inner corner","pos":[-0.21,19.49,8.048],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "L218": {"type":"bulbString","name":"Festival lights · tower H · stage 3 · outer corner","pos":[-0.21,19.49,12.258],"yaw":0,"tilt":0,"mount":"wall","circuit":"L7"},
    "F244": {"type":"fanNaveWall","name":"Wall fan · axis 4 · B","pos":[14.475,5.55,-7.07],"yaw":90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F245": {"type":"fanNaveWall","name":"Wall fan · axis 4 · H","pos":[14.475,5.55,7.07],"yaw":-90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F246": {"type":"fanNaveWall","name":"Wall fan · axis 6 · B","pos":[23.475,5.55,-7.07],"yaw":90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F247": {"type":"fanNaveWall","name":"Wall fan · axis 6 · H","pos":[23.475,5.55,7.07],"yaw":-90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F248": {"type":"fanNaveWall","name":"Wall fan · axis 8 · B","pos":[32.475,5.55,-7.07],"yaw":90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F249": {"type":"fanNaveWall","name":"Wall fan · axis 8 · H","pos":[32.475,5.55,7.07],"yaw":-90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F250": {"type":"fanWallLarge","name":"Entrance circulator · B","pos":[2.655,6,-3.05],"yaw":8,"tilt":-14,"mount":"wall","circuit":"F4"},
    "F251": {"type":"fanWallLarge","name":"Entrance circulator · H","pos":[2.655,6,3.05],"yaw":-8,"tilt":-14,"mount":"wall","circuit":"F4"},
    "S273": {"type":"slimColumn","name":"Wall speaker · entrance hall · B","pos":[2.655,3.6,-3.05],"yaw":-6.4764,"tilt":-26.2062,"mount":"wall","circuit":"A5"},
    "S274": {"type":"slimColumn","name":"Wall speaker · entrance hall · H","pos":[2.655,3.6,3.05],"yaw":6.4764,"tilt":-26.2062,"mount":"wall","circuit":"A5"},
    "S279": {"type":"pendantSpeaker","name":"Veranda fill · B · 12.2","pos":[12.225,3.9,-8.85],"yaw":0,"tilt":-90,"mount":"pendant","circuit":"A2"},
    "S280": {"type":"pendantSpeaker","name":"Veranda fill · B · 25.7","pos":[25.725,3.9,-8.85],"yaw":0,"tilt":-90,"mount":"pendant","circuit":"A2"},
    "S281": {"type":"pendantSpeaker","name":"Veranda fill · H · 12.2","pos":[12.225,3.9,8.85],"yaw":0,"tilt":-90,"mount":"pendant","circuit":"A2"},
    "S282": {"type":"pendantSpeaker","name":"Veranda fill · H · 25.7","pos":[25.725,3.9,8.85],"yaw":0,"tilt":-90,"mount":"pendant","circuit":"A2"},
    "D293": {"type":"statueMary","name":"Statue · Our Lady","pos":[44.275,2.85,-5.5],"yaw":180,"tilt":0,"mount":"floor","circuit":"DECOR"},
    "D294": {"type":"statueJoseph","name":"Statue · Saint Joseph","pos":[44.275,2.85,5.5],"yaw":180,"tilt":0,"mount":"floor","circuit":"DECOR"},
    "D297": {"type":"floorFlowers","name":"Shrine flowers · B · outer","pos":[44.225,2.85,-6.2],"yaw":180,"tilt":0,"mount":"floor","circuit":"DECOR"},
    "D298": {"type":"floorFlowers","name":"Shrine flowers · B · inner","pos":[44.225,2.85,-4.8],"yaw":180,"tilt":0,"mount":"floor","circuit":"DECOR"},
    "D303": {"type":"floorFlowers","name":"Shrine flowers · H · inner","pos":[44.225,2.85,4.8],"yaw":180,"tilt":0,"mount":"floor","circuit":"DECOR"},
    "D304": {"type":"floorFlowers","name":"Shrine flowers · H · outer","pos":[44.225,2.85,6.2],"yaw":180,"tilt":0,"mount":"floor","circuit":"DECOR"},
    "D312": {"type":"lanternString","name":"Red lanterns · veranda B · bay 4–5","pos":[16.725,5.6,-8.85],"yaw":90,"tilt":0,"mount":"pendant","circuit":"X1"},
    "D313": {"type":"lanternString","name":"Red lanterns · veranda H · bay 4–5","pos":[16.725,5.6,8.85],"yaw":90,"tilt":0,"mount":"pendant","circuit":"X1"},
    "D314": {"type":"lanternString","name":"Red lanterns · veranda B · bay 5–6","pos":[21.225,5.6,-8.85],"yaw":90,"tilt":0,"mount":"pendant","circuit":"X1"},
    "D315": {"type":"lanternString","name":"Red lanterns · veranda H · bay 5–6","pos":[21.225,5.6,8.85],"yaw":90,"tilt":0,"mount":"pendant","circuit":"X1"},
    "D316": {"type":"lanternString","name":"Red lanterns · veranda B · bay 7–8","pos":[30.225,5.6,-8.85],"yaw":90,"tilt":0,"mount":"pendant","circuit":"X1"},
    "D317": {"type":"lanternString","name":"Red lanterns · veranda H · bay 7–8","pos":[30.225,5.6,8.85],"yaw":90,"tilt":0,"mount":"pendant","circuit":"X1"},
    "D318": {"type":"lanternString","name":"Red lanterns · veranda B · bay 8–9","pos":[34.725,5.6,-8.85],"yaw":90,"tilt":0,"mount":"pendant","circuit":"X1"},
    "D319": {"type":"lanternString","name":"Red lanterns · veranda H · bay 8–9","pos":[34.725,5.6,8.85],"yaw":90,"tilt":0,"mount":"pendant","circuit":"X1"},
    "F-NAVE-B-2P": {"type":"fanNaveWall","name":"Wall fan · axis 2′ · B","pos":[5.475,5.55,-7.07],"yaw":90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F-NAVE-H-2P": {"type":"fanNaveWall","name":"Wall fan · axis 2′ · H","pos":[5.475,5.55,7.07],"yaw":-90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F-NAVE-B-3": {"type":"fanNaveWall","name":"Wall fan · axis 3 · B","pos":[9.975,5.55,-7.07],"yaw":90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F-NAVE-H-3": {"type":"fanNaveWall","name":"Wall fan · axis 3 · H","pos":[9.975,5.55,7.07],"yaw":-90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F-NAVE-B-5": {"type":"fanNaveWall","name":"Wall fan · axis 5 · B","pos":[18.975,5.55,-7.07],"yaw":90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F-NAVE-H-5": {"type":"fanNaveWall","name":"Wall fan · axis 5 · H","pos":[18.975,5.55,7.07],"yaw":-90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F-NAVE-B-7": {"type":"fanNaveWall","name":"Wall fan · axis 7 · B","pos":[27.975,5.55,-7.07],"yaw":90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F-NAVE-H-7": {"type":"fanNaveWall","name":"Wall fan · axis 7 · H","pos":[27.975,5.55,7.07],"yaw":-90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F-NAVE-B-9": {"type":"fanNaveWall","name":"Wall fan · axis 9 · B","pos":[36.975,5.55,-7.07],"yaw":90,"tilt":-38,"mount":"wall","circuit":"F2"},
    "F-NAVE-H-9": {"type":"fanNaveWall","name":"Wall fan · axis 9 · H","pos":[36.975,5.55,7.07],"yaw":-90,"tilt":-38,"mount":"wall","circuit":"F2"},
  };
  const parishMeetingAdded = ["L-STATION-1-A","L-STATION-1-B","L-STATION-2-A","L-STATION-2-B","L-STATION-3-A","L-STATION-3-B","L-STATION-4-A","L-STATION-4-B","L-STATION-5-A","L-STATION-5-B","L-STATION-6-A","L-STATION-6-B","L-STATION-7-A","L-STATION-7-B","L-STATION-8-A","L-STATION-8-B","L-STATION-9-A","L-STATION-9-B","L-STATION-10-A","L-STATION-10-B","L-STATION-11-A","L-STATION-11-B","L-STATION-12-A","L-STATION-12-B","L-STATION-13-A","L-STATION-13-B","L-STATION-14-A","L-STATION-14-B"];
  // END parish-meeting table
  const untouched = (it, old) => it.type === old.type && (it.mount ?? '') === (old.mount ?? '') && (it.circuit ?? '') === (old.circuit ?? '')
    && near(it.pos, old.pos, 0.005) && Math.abs((it.yaw ?? 0) - (old.yaw ?? 0)) < 0.01 && Math.abs((it.tilt ?? 0) - (old.tilt ?? 0)) < 0.01;
  function upgradeParishMeeting(items, design) {
    const next = new Map(design.map(it => [it.id, it]));
    const kept = items.flatMap(it => {
      const old = parishMeetingBefore[it.id];
      if (!old || !untouched(it, old)) return [it];
      const raw = next.get(it.id);
      if (!raw) return [];
      return [{ ...raw, on: it.on ?? raw.on, dim: it.dim ?? raw.dim, hidden: it.hidden ?? raw.hidden, note: it.note || raw.note }];
    });
    const have = new Set(items.map(it => it.id));
    return [...kept, ...design.filter(it => parishMeetingAdded.includes(it.id) && !have.has(it.id)).map(it => ({ ...it }))];
  }

  // Additive one-time issue: a saved layout gains the six outlets it does not
  // have. Outlets deleted afterwards stay deleted; nothing else is touched.
  // Sanctuary dais, CAD file of 23 Oct 2026 (sections 25 and 45), adopted by the owner on
  // 24 Oct 2026: +0.80 m, 0.05 m above the +0.75 m of the earlier PDF set.
  const DAIS_Y = 0.8, DAIS_BEFORE_Y = 0.75, DAIS_RISE = DAIS_Y - DAIS_BEFORE_Y;
  const onDais = (x, z) => x >= 39.75 && x <= 48.65 && Math.abs(z) <= 3.6;

  // One-time lift for saved layouts, 24 October 2026. A dais fitting from the recommended
  // design that is still at its old default place, and any floor-standing item still
  // resting on the old +0.75 m dais surface, rise 0.05 m with the floor. ID, aim and
  // switching are kept. Anything placed at another height, moved off the dais, mounted on
  // walls or hung from the structure, and any deleted item, stays as it is.
  const daisLevelRevision = '2026-10-24-dais-0-80-1';
  function upgradeDaisLevel(items, design) {
    const next = new Map(design.filter(it => it.mount === 'floor' && Array.isArray(it.pos) && onDais(it.pos[0], it.pos[2])).map(it => [it.name, it]));
    return items.map(it => {
      if (!Array.isArray(it.pos) || it.mount !== 'floor' || !onDais(it.pos[0], it.pos[2])) return it;
      const raw = next.get(it.name);
      const atOldDefault = raw && raw.type === it.type && [raw.pos[0], raw.pos[1] - DAIS_RISE, raw.pos[2]].every((v, i) => Math.abs(v - it.pos[i]) <= 0.005);
      const onOldFloor = Math.abs(it.pos[1] - DAIS_BEFORE_Y) <= 0.005;
      return atOldDefault || onOldFloor ? { ...it, pos: [it.pos[0], it.pos[1] + DAIS_RISE, it.pos[2]] } : it;
    });
  }

  const outletRevision = '2026-10-09-socket-outlets-1';
  const outletIds = ['B', 'H'].flatMap(code => [`P-SANCT-${code}`, `P-NAVE-${code}`, `P-TOWER-${code}`]);
  function upgradeOutlets(items, design) {
    return [...items, ...design.filter(it => outletIds.includes(it.id) && !items.some(have => have.id === it.id)).map(it => ({ ...it }))];
  }

  // One-time circuit split for saved layouts: the recommended wing-gable and
  // service-room exhaust fans move from V1 to V2 and V3. Only a fan whose
  // circuit is still V1 moves; one the user put on another circuit stays there,
  // a deleted fan stays deleted and positions, speeds and switching are kept.
  const exhaustSplitRevision = '2026-10-18-exhaust-split-1';
  function upgradeExhaustSplit(items, design) {
    const moved = new Map(design.filter(it => it.type === 'fanExhaust' && it.circuit !== 'V1').map(it => [it.id, it.circuit]));
    return items.map(it => moved.has(it.id) && it.circuit === 'V1' ? { ...it, circuit: moved.get(it.id) } : it);
  }

  // One-time move for saved layouts, 19 October 2026: the reading lights onto the
  // beam faces in the beam lacquer (wall plaster on the entrance wall), the tower
  // lights onto the cornice ledges in the cornice colour, and the nave wall speakers
  // into the pier–wall corners. Only a fitting still at its previous default place
  // and aim moves; it takes the new type, mount, place, aim and finish and keeps
  // its ID, switching, dimmer, output, beam, level, delay and circuit. A fitting the
  // user moved, re-aimed or deleted stays as it is.
  const hiddenFittingsRevision = '2026-10-19-hidden-fittings-1';
  function hiddenFittingsBefore(GEO) {
    const A = GEO.axes, TZ = 10.153, before = new Map();
    const put = (name, type, pos, yaw, tilt) => before.set(name, { type, pos, yaw, tilt });
    for (const k of ['3', '4', '5', '6', '7', '8', '9']) for (const s of [-1, 1]) for (const [tag, yaw] of [['', 0], [' · twin', 180]]) {
      put(`Reading light · axis ${k} · ${side(s)} central${tag}`, 'projector36', [A[k], 8.585, s * 2.6], yaw, -81.995);
      put(`Reading light · axis ${k} · ${side(s)} outer${tag}`, 'projector36', [A[k], 6.655, s * 5.6], yaw, -81.993);
    }
    for (const s of [-1, 1]) {
      const B = side(s), z = s * TZ;
      put(`Rear rows light · entrance façade · ${B}`, 'projector36', [2.65, 3.45, s * 4.2], s * 8.202, -25.295);
      put(`Rear centre light · entrance façade · ${B}`, 'projector36', [2.65, 5.95, s * 4.2], -s * 40.2, -47.934);
      for (const [name, pos, yaw, tilt] of [
        ['Tower lower front wash', [-0.125, 8.4, s * (TZ + 0.7)], -s * 63.763, -72.127], ['Tower stage 2 flood', [-0.125, 8.4, z], 0, 84.8],
        ['Tower stage 3 flood', [-0.035, 15.88, z], 0, 84.225], ['Belfry front wash', [0.065, 23.2, z], 0, 80.538], ['Dome front wash', [0.35, 29.26, z], 0, 61.429],
        ['Tower lower side wash', [3.05, 8.4, s * (TZ + 2.585)], -s * 149.389, -73.929], ['Tower stage 2 side wash', [2.45, 8.4, s * (TZ + 2.585)], -s * 90, 84.266],
        ['Tower stage 3 side wash', [2.45, 15.88, s * (TZ + 2.46)], -s * 90, 84.096], ['Belfry side wash', [2.45, 23.2, s * (TZ + 2.36)], -s * 90, 80.538]])
        put(`${name} · ${B}`, 'corniceFlood', pos, yaw, tilt);
      for (const [name, pos, yaw, tilt] of [
        [`Façade wash · ${B}`, [-0.075, 8.4, s * 7.9], -s * 68.858, -42.191], [`Central gable flood · ${B}`, [-0.075, 8.4, s * 7.75], -s * 75.1, 24.757],
        [`Central crown wash · ${B}`, [-0.035, 15.88, s * 7.9], -s * 74.203, 16.295],
        [`Stage flood · tower ${B} · outer`, [-0.075, 8.4, s * (TZ + 1.7)], -s * 136.11, -54.737], [`Stage flood · tower ${B} · inner`, [-0.075, 8.4, s * (TZ - 1.7)], -s * 125.891, -49.003]])
        put(name, 'flood', pos, yaw, tilt);
      for (const k of ['4', '5', '6', '7', '8', '9']) put(`Wall speaker · axis ${k} · ${B}`, 'slimColumn', [A[k], 3.45, s * 7.07], -s * 140, -18);
    }
    return before;
  }
  function upgradeHiddenFittings(items, design, GEO) {
    const before = hiddenFittingsBefore(GEO), next = new Map(design.map(it => [it.name, it]));
    const turn = (a, b) => Math.abs(((a - b) % 360 + 540) % 360 - 180);
    return items.map(it => {
      const old = before.get(it.name), raw = next.get(it.name);
      if (!old || !raw || it.type !== old.type || !Array.isArray(it.pos) || it.pos.some((v, i) => Math.abs(v - old.pos[i]) > 0.005) ||
        turn(it.yaw ?? 0, old.yaw) > 0.01 || Math.abs((it.tilt ?? 0) - old.tilt) > 0.01) return it;
      const moved = { ...it, type: raw.type, mount: raw.mount, pos: [...raw.pos], yaw: raw.yaw, tilt: raw.tilt, mountYaw: raw.mountYaw, params: { ...raw.params } };
      if (raw.anchorY === undefined) delete moved.anchorY; else moved.anchorY = raw.anchorY;
      return moved;
    });
  }

  // One-time change for saved layouts, 19 October 2026 (owner: all the sanctuary lights in
  // the lacquer; nave chandeliers 1.0 m higher). The accent heads hung from the axis-9 tie
  // and side beams take the beam lacquer, the heads and vault uplights on the chamber walls
  // the chamber lacquer: only a fitting of the same type still at its default place and
  // aim and still in its metal finish changes, and only its finish. A nave chandelier still
  // at its old +6.3 m default place rises to its new height and keeps its ID, chain anchor,
  // switching and dimmer. A moved, re-aimed, re-typed, refinished or deleted item stays.
  const NAVE_CHANDELIER_Y = 7.3, NAVE_CHANDELIER_BEFORE_Y = 6.3;
  const finishChandelierRevision = '2026-10-19-sanctuary-lacquer-chandeliers-1';
  const lacqueredNames = name => /^(Altar key light · [BH]|Ambo key light|Sanctuary step fill · [BH]|Presider chair light|Sanctuary frame wash · [BH]|Statue accent · [BH]|Shrine wash · [BH]|Crucifix accent · [BH]|Reredos wash · [BH]|Reredos base wash · [BH]|Tabernacle accent|Sanctuary vault uplight · [BH])$/.test(name);
  const naveChandelier = name => /^Chandelier · bay [468]–[579]$/.test(name);
  function upgradeFinishChandeliers(items, design) {
    const next = new Map(design.filter(it => (lacqueredNames(it.name) && ['timber', 'chamber', 'gilt'].includes(it.params?.finish)) || (naveChandelier(it.name) && it.type === 'chandelier8')).map(it => [it.name, it]));
    const turn = (a, b) => Math.abs(((a - b) % 360 + 540) % 360 - 180);
    const at = (it, pos) => Array.isArray(it.pos) && it.pos.every((v, i) => Math.abs(v - pos[i]) <= 0.005);
    return items.map(it => {
      // The nave chandeliers left the recommended design on 25 Oct 2026 (parish meeting), so this
      // step raises an untouched one from its own recorded heights; the parish step removes it.
      if (naveChandelier(it.name) && it.type === 'chandelier8') return Array.isArray(it.pos) && Math.abs(it.pos[1] - NAVE_CHANDELIER_BEFORE_Y) <= 0.005 && Math.abs(it.pos[2]) <= 0.005 ? { ...it, pos: [it.pos[0], NAVE_CHANDELIER_Y, it.pos[2]] } : it;
      const raw = next.get(it.name);
      if (!raw || it.type !== raw.type) return it;
      if (!at(it, raw.pos) || turn(it.yaw ?? 0, raw.yaw) > 0.01 || Math.abs((it.tilt ?? 0) - raw.tilt) > 0.01 || ![undefined, 'black', 'bronze'].includes(it.params?.finish)) return it;
      return { ...it, params: { ...it.params, finish: raw.params.finish } };
    });
  }

  // One-time move for saved layouts, 19 October 2026 (owner: fans onto the beams that
  // join the columns, and a little higher). A side-aisle ceiling fan still at its old
  // default place (hub +3.90 m under the purlins at Z ±4.40) takes its new place and
  // anchor: under the column-line beam in bays 3–4 to 8–9, and 0.30 m higher in every
  // bay. Its ID, speed, switching and oscillation are kept. A moved or deleted fan
  // stays as it is.
  const FAN_HUB_BEFORE_Y = 3.9;
  const fanBeamRevision = '2026-10-19-fans-on-column-beams-1';
  function upgradeFanBeams(items, design) {
    const next = new Map(design.filter(it => /^Ceiling fan · bay [2-8]′?–[3-9] · [BH] aisle$/.test(it.name)).map(it => [it.name, it]));
    // The 5 degree / 24 degree heads of this step are those of the design before 1 Nov 2026 (naveCentreBefore);
    // the nave-and-wing lighting step then moves them on.
    const heads = new Map(Object.values(naveCentreBefore).filter(row => row.beam === 24).map(row => [row.name, row]));
    return items.map(it => {
      const raw = next.get(it.name);
      if (!raw || it.type !== 'fanCeiling' || !Array.isArray(it.pos)) return it;
      const old = [raw.pos[0], FAN_HUB_BEFORE_Y, Math.sign(raw.pos[2]) * 4.4];
      if (!it.pos.every((v, i) => Math.abs(v - old[i]) <= 0.005)) return it;
      return { ...it, pos: [...raw.pos], anchorY: raw.anchorY, note: raw.note };
    }).map(it => {
      // A tie-beam reading head now aimed 5° / 24° takes that aim and optic if it is
      // still in its place with the earlier 8° / 28° aim; output and switching stay.
      const raw = heads.get(it.name);
      if (!raw || it.type !== raw.type || !Array.isArray(it.pos) || !it.pos.every((v, i) => Math.abs(v - raw.pos[i]) <= 0.005)) return it;
      const dir = / · twin$/.test(it.name) ? -1 : 1, axisX = raw.pos[0] - 0.15, before = aim([raw.pos[0] + 0.085, 8.59, raw.pos[2]], [axisX + dir * Math.tan(8 * Math.PI / 180) * 7.79, 0.8, Math.sign(raw.pos[2]) * 2.6]);
      if (Math.abs(((it.yaw - before.yaw) % 360 + 540) % 360 - 180) > 0.01 || Math.abs(it.tilt - before.tilt) > 0.01 || (it.beam ?? 28) !== 28) return it;
      return { ...it, yaw: raw.yaw, tilt: raw.tilt, beam: raw.beam };
    });
  }

  const naveFanRevision = '2026-10-09-eight-wall-fans-per-side';
  const naveFanLegacyIds = ['F244', 'F245', 'F246', 'F247', 'F248', 'F249'];
  function naveFanTargets(design, code) {
    if (!['B', 'H'].includes(code)) throw new Error('Choose nave side B or H.');
    return design.filter(it => it.circuit === 'F2' && Math.sign(it.pos[2]) === (code === 'B' ? -1 : 1));
  }
  function upgradeNaveFans(items, design) {
    const added = [], replacements = new Map();
    for (const code of ['B', 'H']) {
      const targets = naveFanTargets(design, code);
      const legacy = targets.filter(it => naveFanLegacyIds.includes(it.id));
      // State overrides survive. Geometry, deletion, visibility, name or notes
      // block this side's automatic additions; explicit adoption is separate.
      const fields = ['type', 'name', 'circuit', 'mount', 'pos', 'yaw', 'mountYaw', 'tilt', 'hidden', 'params', 'oscillate', 'note'];
      const untouched = legacy.every(raw => {
        const prior = items.find(it => it.id === raw.id);
        return prior && fields.every(k => JSON.stringify(prior[k]) === JSON.stringify((k === 'type' ? 'fanWall' : raw[k]) ?? (k === 'params' ? {} : k === 'oscillate' ? true : undefined)));
      });
      if (!untouched || targets.some(t => !naveFanLegacyIds.includes(t.id) && items.some(it => it.id === t.id))) continue;
      for (const t of legacy) replacements.set(t.id, { ...items.find(it => it.id === t.id), type: t.type });
      added.push(...targets.filter(t => !naveFanLegacyIds.includes(t.id)));
    }
    return [...items.map(it => replacements.get(it.id) || it), ...added];
  }

  const lightingRevision = '2026-10-05-balanced-doors-towers';
  const reviewedLight = it => /^(Sconce · main door|Side door lantern|Tower lantern|Central front door lantern|Service door lantern|Tower (stage [23] (flood|side wash)|side wash|lower (front|side) wash)|Belfry (& dome flood|front wash|side wash)|Dome front wash) ·/.test(it.name);
  function upgradeLighting(items, design, scene = {}) {
    const old = items.filter(reviewedLight), byName = new Map(old.map(it => [it.name, it]));
    const revised = design.filter(reviewedLight).map(raw => {
      const sideTag = raw.name.endsWith(' · B') ? 'B' : 'H';
      let prior = byName.get(raw.name);
      if (!prior && raw.name.startsWith('Central front door lantern')) prior = byName.get(`Sconce · main door · ${sideTag}`);
      if (!prior && raw.name.startsWith('Belfry front wash')) prior = byName.get(`Belfry & dome flood · ${sideTag}`);
      if (!prior && /^Side door lantern · [BH] · 16.725 · front$/.test(raw.name)) prior = byName.get(raw.name.split(' · ').slice(0, 2).join(' · '));
      const neighbour = prior || old.find(it => it.circuit === raw.circuit);
      const level = scene[raw.circuit];
      return { ...raw, ...(prior ? { id: prior.id, hidden: prior.hidden } : {}),
        on: prior ? prior.on : level !== undefined ? level > 0 : neighbour?.on ?? true,
        dim: prior?.dim ?? (level > 0 ? Math.min(1, level) : neighbour?.dim ?? 1) };
    });
    return [...items.filter(it => !reviewedLight(it)), ...revised];
  }

  const facadeRevision = '2026-10-05-continuous-facade-wash-2';
  const facadeLight = it => /^(Façade wash|Central gable flood|Central crown wash) ·/.test(it.name);
  function upgradeFacade(items, design, scene = {}) {
    const byName = new Map(items.filter(facadeLight).map(it => [it.name, it]));
    const revised = design.filter(facadeLight).map(raw => {
      const prior = byName.get(raw.name);
      const neighbour = prior || items.find(it => it.circuit === raw.circuit);
      const level = scene[raw.circuit];
      return { ...raw, ...(prior ? { id: prior.id, hidden: prior.hidden } : {}),
        on: prior ? prior.on : level !== undefined ? level > 0 : neighbour?.on ?? true,
        dim: prior?.dim ?? (level > 0 ? Math.min(1, level) : neighbour?.dim ?? 1) };
    });
    return [...items.filter(it => !facadeLight(it)), ...revised];
  }

  // Entrance wall review: saved layouts keep each fitting's switching, level
  // and circuit, and take only its corrected position and aim.
  const entranceRevision = '2026-10-07-entrance-wall-2';
  const entranceFitting = it => /^(Entrance circulator|Exhaust fan · front gable|Wall speaker · entrance hall) ·/.test(it.name);
  function upgradeEntrance(items, design) {
    const byName = new Map(design.filter(entranceFitting).map(raw => [raw.name, raw]));
    return items.map(it => {
      const raw = entranceFitting(it) && byName.get(it.name);
      return raw ? { ...it, pos: [...raw.pos], yaw: raw.yaw, mountYaw: raw.mountYaw, tilt: raw.tilt ?? it.tilt } : it;
    });
  }

  // Bump when the recommended design changes: browsers holding a layout saved
  // from an older version then load the new design (the old one is kept aside).
  // This lighting review migrates only the reviewed fixtures, preserving the
  // rest of saved layouts. A removed fitting stays removed after the revision.
  const sanctuaryRevision = '2026-10-07-sanctuary-8';
  // Fittings and furnishings that belong to the rebuilt sanctuary take their
  // reviewed place and output. The axis-10 uplight lost its tie beam and the
  // votive candle stands stood in the way to the shrines: both are removed.
  // Everything else in a saved layout, including its switching, is left as it was.
  const sanctuaryRemoved = /^(Roof uplight · axis 10$|Votive candles ·)/;
  const sanctuaryNames = /^(Service door lantern ·|Ambo microphone$|Ambo key light$|Paschal candle$|Statue ·|Statue accent ·|Crucifix accent ·|Tabernacle accent|Reredos wash ·|Sanctuary vault uplight ·|Sconce · sanctuary pier ·|Flower stand · tabernacle|Palm · sanctuary|Shrine flowers ·|Shrine wash ·|Sanctuary frame wash ·|Reredos base wash ·|Presider chair light|Altar key light ·|Grand chandelier · crossing)/;
  // Revision 8 only lowers lamp outputs: at night the centre of the sanctuary was bright
  // enough to wash out the blue recess and the red lacquer. A layout already at revision 6
  // keeps every position it has and takes the new output of these fittings.
  const sanctuaryRetuned = /^(Crucifix accent ·|Reredos wash ·|Reredos base wash ·|Sanctuary vault uplight ·|Tabernacle accent|Altar key light ·|Ambo key light$|Presider chair light|Sanctuary frame wash ·|Shrine wash ·|Statue accent ·|Sconce · sanctuary pier ·)/;
  function upgradeSanctuary(items, design, from) {
    const names = new Map(design.filter(it => sanctuaryNames.test(it.name)).map(it => [it.name,it]));
    if (from === '2026-10-07-sanctuary-6') return items.map(it => {
      const raw = sanctuaryRetuned.test(it.name) && names.get(it.name);
      if (!raw) return it;
      // The reredos washes are also re-aimed, where they still hang in their reviewed place.
      const aimed = /^Reredos wash ·/.test(it.name) && it.pos.every((v, i) => Math.abs(v - raw.pos[i]) < 0.01) ? { yaw: raw.yaw, tilt: raw.tilt } : {};
      return { ...it, ...aimed, beam: raw.beam ?? it.beam, lumens: raw.lumens ?? it.lumens };
    });
    // The tall flower stands move from the statues to the tabernacle and take its name.
    const renamed = name => name.replace(/^Flower stand · statue /, 'Flower stand · tabernacle ');
    const kept = items.filter(it => !sanctuaryRemoved.test(it.name)).map(it => renamed(it.name) === it.name ? it : { ...it, name: renamed(it.name) }).map(it => {
      const raw=names.get(it.name);names.delete(it.name);
      return raw ? {...it,type:raw.type,pos:[...raw.pos],anchorY:raw.anchorY ?? it.anchorY,yaw:raw.yaw,mountYaw:raw.mountYaw,tilt:raw.tilt ?? it.tilt,beam:raw.beam ?? it.beam,lumens:raw.lumens ?? it.lumens} : it;
    });
    // Only the fittings this revision introduces are added; a deleted statue stays deleted.
    return [...kept, ...[...names.values()].filter(it => /^(Reredos wash ·|Reredos base wash ·|Sanctuary vault uplight ·|Sanctuary frame wash ·|Shrine wash ·|Presider chair light|Shrine flowers ·|Palm · sanctuary)/.test(it.name))];
  }

  // Conservative one-time update: only an entire untouched wing can migrate.
  // Deleted, moved, renamed, hidden or retuned items block that wing's update.
  // The exact pre-review default records are retained for audit and comparison.
  const wingReviewRevision = '2026-10-09-wing-two-light-art-2';
  // L63/L65/L67/L69 joined the list on 1 Nov 2026 (wing chandeliers replaced by L-WING-... downlights).
  const wingReviewRetiredIds = ['L63', 'L64', 'L65', 'L66', 'L67', 'L68', 'L69', 'L70', 'F-WING-B-3', 'F-WING-B-4', 'F-WING-H-3', 'F-WING-H-4'];
  const wingBefore = [
    {"id":"L63","type":"projector36","name":"Wing light · B · front block · back rows","circuit":"L8","mount":"wall","pos":[40.26,4.15,-13.06],"yaw":123.95905981967627,"tilt":-57.22322254475144,"mountYaw":90,"on":true,"hidden":false,"dim":1,"params":{},"lumens":3800,"beam":50,"shadow":false},
    {"id":"L64","type":"projector36","name":"Wing light · B · front block · front rows","circuit":"L8","mount":"wall","pos":[40.26,2.92,-13.06],"yaw":106.84380855172743,"tilt":-28.17456054434298,"mountYaw":90,"on":true,"hidden":false,"dim":1,"params":{},"lumens":4000,"beam":36,"shadow":false},
    {"id":"L65","type":"projector36","name":"Wing light · B · rear block · back rows","circuit":"L8","mount":"wall","pos":[40.86,4.15,-13.06],"yaw":55.24408744645866,"tilt":-56.97477586582589,"mountYaw":90,"on":true,"hidden":false,"dim":1,"params":{},"lumens":3800,"beam":50,"shadow":false},
    {"id":"L66","type":"projector36","name":"Wing light · B · rear block · front rows","circuit":"L8","mount":"wall","pos":[40.86,2.92,-13.06],"yaw":72.67591046002903,"tilt":-28.113168044859762,"mountYaw":90,"on":true,"hidden":false,"dim":1,"params":{},"lumens":4000,"beam":36,"shadow":false},
    {"id":"L67","type":"projector36","name":"Wing light · H · front block · back rows","circuit":"L8","mount":"wall","pos":[40.26,4.15,13.06],"yaw":-123.95905981967627,"tilt":-57.22322254475144,"mountYaw":-90,"on":true,"hidden":false,"dim":1,"params":{},"lumens":3800,"beam":50,"shadow":false},
    {"id":"L68","type":"projector36","name":"Wing light · H · front block · front rows","circuit":"L8","mount":"wall","pos":[40.26,2.92,13.06],"yaw":-106.84380855172743,"tilt":-28.17456054434298,"mountYaw":-90,"on":true,"hidden":false,"dim":1,"params":{},"lumens":4000,"beam":36,"shadow":false},
    {"id":"L69","type":"projector36","name":"Wing light · H · rear block · back rows","circuit":"L8","mount":"wall","pos":[40.86,4.15,13.06],"yaw":-55.24408744645866,"tilt":-56.97477586582589,"mountYaw":-90,"on":true,"hidden":false,"dim":1,"params":{},"lumens":3800,"beam":50,"shadow":false},
    {"id":"L70","type":"projector36","name":"Wing light · H · rear block · front rows","circuit":"L8","mount":"wall","pos":[40.86,2.92,13.06],"yaw":-72.67591046002903,"tilt":-28.113168044859762,"mountYaw":-90,"on":true,"hidden":false,"dim":1,"params":{},"lumens":4000,"beam":36,"shadow":false},
    {"id":"F240","type":"fanCeiling","name":"Ceiling fan · wing B · front","circuit":"F1","mount":"pendant","pos":[39.3,3.3,-10.15],"yaw":0,"tilt":0,"mountYaw":0,"anchorY":8.398379999999996,"on":true,"hidden":false,"dim":1,"params":{},"speed":2,"oscillate":true},
    {"id":"F241","type":"fanCeiling","name":"Ceiling fan · wing B · rear","circuit":"F1","mount":"pendant","pos":[41.85,3.3,-10.15],"yaw":0,"tilt":0,"mountYaw":0,"anchorY":8.374770000000002,"on":true,"hidden":false,"dim":1,"params":{},"speed":2,"oscillate":true},
    {"id":"F242","type":"fanCeiling","name":"Ceiling fan · wing H · front","circuit":"F1","mount":"pendant","pos":[39.3,3.3,10.15],"yaw":0,"tilt":0,"mountYaw":0,"anchorY":8.398379999999996,"on":true,"hidden":false,"dim":1,"params":{},"speed":2,"oscillate":true},
    {"id":"F243","type":"fanCeiling","name":"Ceiling fan · wing H · rear","circuit":"F1","mount":"pendant","pos":[41.85,3.3,10.15],"yaw":0,"tilt":0,"mountYaw":0,"anchorY":8.374770000000002,"on":true,"hidden":false,"dim":1,"params":{},"speed":2,"oscillate":true},
    {"id":"F244","type":"fanWall","name":"Wall fan · axis 4 · B","circuit":"F2","mount":"wall","pos":[14.475,5.55,-7.07],"yaw":90,"tilt":-38,"mountYaw":90,"on":true,"hidden":true,"dim":1,"params":{},"speed":2,"oscillate":true},
    {"id":"F245","type":"fanWall","name":"Wall fan · axis 4 · H","circuit":"F2","mount":"wall","pos":[14.475,5.55,7.07],"yaw":-90,"tilt":-38,"mountYaw":-90,"on":true,"hidden":true,"dim":1,"params":{},"speed":2,"oscillate":true},
    {"id":"F246","type":"fanWall","name":"Wall fan · axis 6 · B","circuit":"F2","mount":"wall","pos":[23.475,5.55,-7.07],"yaw":90,"tilt":-38,"mountYaw":90,"on":true,"hidden":true,"dim":1,"params":{},"speed":2,"oscillate":true},
    {"id":"F247","type":"fanWall","name":"Wall fan · axis 6 · H","circuit":"F2","mount":"wall","pos":[23.475,5.55,7.07],"yaw":-90,"tilt":-38,"mountYaw":-90,"on":true,"hidden":true,"dim":1,"params":{},"speed":2,"oscillate":true},
    {"id":"F248","type":"fanWall","name":"Wall fan · axis 8 · B","circuit":"F2","mount":"wall","pos":[32.475,5.55,-7.07],"yaw":90,"tilt":-38,"mountYaw":90,"on":true,"hidden":true,"dim":1,"params":{},"speed":2,"oscillate":true},
    {"id":"F249","type":"fanWall","name":"Wall fan · axis 8 · H","circuit":"F2","mount":"wall","pos":[32.475,5.55,7.07],"yaw":-90,"tilt":-38,"mountYaw":-90,"on":true,"hidden":true,"dim":1,"params":{},"speed":2,"oscillate":true},
  ];
  // Frozen intermediate four-chandelier/four-wall-fan review. Only complete
  // exact records may migrate; operating overrides/notes/deletions retain it.
  const wingIntermediate = [{"id":"L63","type":"chandelier6Reading","name":"Wing light · B · front block · back rows","circuit":"L8","mount":"pendant","pos":[38.94,4.4,-10.6],"yaw":0,"tilt":-90,"mountYaw":0,"anchorY":8.115059999999996,"on":true,"hidden":false,"dim":1,"params":{},"note":"HELD wing concept: 6 brass candle lamps plus downward reading optic. Unverified photometry, glare, thermal design, support and maintenance. See docs/engineering/wing-review.md.","lumens":5640,"cct":2700,"beam":100,"shadow":false},{"id":"L64","type":"chandelier6Reading","name":"Wing light · B · front block · front rows","circuit":"L8","mount":"pendant","pos":[38.94,4.4,-8.8],"yaw":0,"tilt":-90,"mountYaw":0,"anchorY":8.115059999999996,"on":true,"hidden":false,"dim":1,"params":{},"note":"HELD wing concept: 6 brass candle lamps plus downward reading optic. Unverified photometry, glare, thermal design, support and maintenance. See docs/engineering/wing-review.md.","lumens":5640,"cct":2700,"beam":100,"shadow":false},{"id":"L65","type":"chandelier6Reading","name":"Wing light · B · rear block · back rows","circuit":"L8","mount":"pendant","pos":[42.22,4.4,-10.6],"yaw":0,"tilt":-90,"mountYaw":0,"anchorY":8.083580000000003,"on":true,"hidden":false,"dim":1,"params":{},"note":"HELD wing concept: 6 brass candle lamps plus downward reading optic. Unverified photometry, glare, thermal design, support and maintenance. See docs/engineering/wing-review.md.","lumens":5640,"cct":2700,"beam":100,"shadow":false},{"id":"L66","type":"chandelier6Reading","name":"Wing light · B · rear block · front rows","circuit":"L8","mount":"pendant","pos":[42.22,4.4,-8.8],"yaw":0,"tilt":-90,"mountYaw":0,"anchorY":8.083580000000003,"on":true,"hidden":false,"dim":1,"params":{},"note":"HELD wing concept: 6 brass candle lamps plus downward reading optic. Unverified photometry, glare, thermal design, support and maintenance. See docs/engineering/wing-review.md.","lumens":5640,"cct":2700,"beam":100,"shadow":false},{"id":"L67","type":"chandelier6Reading","name":"Wing light · H · front block · back rows","circuit":"L8","mount":"pendant","pos":[38.94,4.4,10.6],"yaw":0,"tilt":-90,"mountYaw":0,"anchorY":8.115059999999996,"on":true,"hidden":false,"dim":1,"params":{},"note":"HELD wing concept: 6 brass candle lamps plus downward reading optic. Unverified photometry, glare, thermal design, support and maintenance. See docs/engineering/wing-review.md.","lumens":5640,"cct":2700,"beam":100,"shadow":false},{"id":"L68","type":"chandelier6Reading","name":"Wing light · H · front block · front rows","circuit":"L8","mount":"pendant","pos":[38.94,4.4,8.8],"yaw":0,"tilt":-90,"mountYaw":0,"anchorY":8.115059999999996,"on":true,"hidden":false,"dim":1,"params":{},"note":"HELD wing concept: 6 brass candle lamps plus downward reading optic. Unverified photometry, glare, thermal design, support and maintenance. See docs/engineering/wing-review.md.","lumens":5640,"cct":2700,"beam":100,"shadow":false},{"id":"L69","type":"chandelier6Reading","name":"Wing light · H · rear block · back rows","circuit":"L8","mount":"pendant","pos":[42.22,4.4,10.6],"yaw":0,"tilt":-90,"mountYaw":0,"anchorY":8.083580000000003,"on":true,"hidden":false,"dim":1,"params":{},"note":"HELD wing concept: 6 brass candle lamps plus downward reading optic. Unverified photometry, glare, thermal design, support and maintenance. See docs/engineering/wing-review.md.","lumens":5640,"cct":2700,"beam":100,"shadow":false},{"id":"L70","type":"chandelier6Reading","name":"Wing light · H · rear block · front rows","circuit":"L8","mount":"pendant","pos":[42.22,4.4,8.8],"yaw":0,"tilt":-90,"mountYaw":0,"anchorY":8.083580000000003,"on":true,"hidden":false,"dim":1,"params":{},"note":"HELD wing concept: 6 brass candle lamps plus downward reading optic. Unverified photometry, glare, thermal design, support and maintenance. See docs/engineering/wing-review.md.","lumens":5640,"cct":2700,"beam":100,"shadow":false},{"id":"F240","type":"fanWall","name":"Wall fan · wing B · 1 · held review","circuit":"F5","mount":"wall","pos":[39.15,3.5,-13.06],"yaw":97.66680426181422,"tilt":-63.94867424281879,"mountYaw":90,"on":true,"hidden":false,"dim":1,"params":{},"note":"ENGINEERING HOLD: 4 per wing at low speed cover 68/80 seats; noise and speech criteria fail. Gable anchors, concealment, sweep clearance and maintenance unapproved.","speed":1,"oscillate":true},{"id":"F241","type":"fanWall","name":"Wall fan · wing B · 2 · held review","circuit":"F5","mount":"wall","pos":[39.95,2.7,-13.06],"yaw":103.96981360840223,"tilt":-30.04635493627147,"mountYaw":90,"on":true,"hidden":false,"dim":1,"params":{},"note":"ENGINEERING HOLD: 4 per wing at low speed cover 68/80 seats; noise and speech criteria fail. Gable anchors, concealment, sweep clearance and maintenance unapproved.","speed":1,"oscillate":true},{"id":"F242","type":"fanWall","name":"Wall fan · wing H · 1 · held review","circuit":"F5","mount":"wall","pos":[39.15,3.5,13.06],"yaw":-97.66680426181422,"tilt":-63.94867424281879,"mountYaw":-90,"on":true,"hidden":false,"dim":1,"params":{},"note":"ENGINEERING HOLD: 4 per wing at low speed cover 68/80 seats; noise and speech criteria fail. Gable anchors, concealment, sweep clearance and maintenance unapproved.","speed":1,"oscillate":true},{"id":"F243","type":"fanWall","name":"Wall fan · wing H · 2 · held review","circuit":"F5","mount":"wall","pos":[39.95,2.7,13.06],"yaw":-103.96981360840223,"tilt":-30.04635493627147,"mountYaw":-90,"on":true,"hidden":false,"dim":1,"params":{},"note":"ENGINEERING HOLD: 4 per wing at low speed cover 68/80 seats; noise and speech criteria fail. Gable anchors, concealment, sweep clearance and maintenance unapproved.","speed":1,"oscillate":true},{"id":"F-WING-B-3","type":"fanWall","name":"Wall fan · wing B · 3 · held review","circuit":"F5","mount":"wall","pos":[41.2,2.7,-13.06],"yaw":75.89736516026656,"tilt":-30.031965296126412,"mountYaw":90,"on":true,"hidden":false,"dim":1,"params":{},"note":"ENGINEERING HOLD: 4 per wing at low speed cover 68/80 seats; noise and speech criteria fail. Gable anchors, concealment, sweep clearance and maintenance unapproved.","speed":1,"oscillate":true},{"id":"F-WING-B-4","type":"fanWall","name":"Wall fan · wing B · 4 · held review","circuit":"F5","mount":"wall","pos":[42,3.5,-13.06],"yaw":81.9727624895681,"tilt":-63.92906953677533,"mountYaw":90,"on":true,"hidden":false,"dim":1,"params":{},"note":"ENGINEERING HOLD: 4 per wing at low speed cover 68/80 seats; noise and speech criteria fail. Gable anchors, concealment, sweep clearance and maintenance unapproved.","speed":1,"oscillate":true},{"id":"F-WING-H-3","type":"fanWall","name":"Wall fan · wing H · 3 · held review","circuit":"F5","mount":"wall","pos":[41.2,2.7,13.06],"yaw":-75.89736516026656,"tilt":-30.031965296126412,"mountYaw":-90,"on":true,"hidden":false,"dim":1,"params":{},"note":"ENGINEERING HOLD: 4 per wing at low speed cover 68/80 seats; noise and speech criteria fail. Gable anchors, concealment, sweep clearance and maintenance unapproved.","speed":1,"oscillate":true},{"id":"F-WING-H-4","type":"fanWall","name":"Wall fan · wing H · 4 · held review","circuit":"F5","mount":"wall","pos":[42,3.5,13.06],"yaw":-81.9727624895681,"tilt":-63.92906953677533,"mountYaw":-90,"on":true,"hidden":false,"dim":1,"params":{},"note":"ENGINEERING HOLD: 4 per wing at low speed cover 68/80 seats; noise and speech criteria fail. Gable anchors, concealment, sweep clearance and maintenance unapproved.","speed":1,"oscillate":true}];
  function wingReviewTargets(design, code) {
    if (!['B', 'H'].includes(code)) throw new Error('Choose wing B or H.');
    const sign = code === 'B' ? -1 : 1;
    const ids = wingBefore.filter(it => Math.sign(it.pos[2]) === sign && (it.circuit === 'L8' || it.type === 'fanCeiling') && !wingReviewRetiredIds.includes(it.id)).map(it => it.id);
    return [...ids, ...naveWingLightIds(code)].map(id => {
      const raw = design.find(it => it.id === id);
      if (!raw) throw new Error('Incomplete wing review template: ' + id);
      return { ...raw };
    });
  }
  function wingReviewScope(code) {
    if (!['B', 'H'].includes(code)) throw new Error('Choose wing B or H.');
    const sign = code === 'B' ? -1 : 1;
    return [...wingIntermediate.filter(it => Math.sign(it.pos[2]) === sign).map(it => it.id), ...naveWingLightIds(code)];
  }
  function upgradeWingReview(items, design) {
    const same = (a, b) => {
      if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 1e-9;
      if (a && b && typeof a === 'object' && typeof b === 'object') return [...new Set([...Object.keys(a), ...Object.keys(b)])].every(k => same(a[k], b[k]));
      return a === b;
    };
    // The pre-review projectors had no finish setting; the default black one added on
    // 19 October 2026 still counts as untouched.
    const unfinished = it => it?.params?.finish === 'black' ? { ...it, params: Object.fromEntries(Object.entries(it.params).filter(([k]) => k !== 'finish')) } : it;
    const replacements = new Map(), retired = new Set();
    for (const code of ['B', 'H']) {
      const sign = code === 'B' ? -1 : 1;
      const original = wingBefore.filter(it => Math.sign(it.pos[2]) === sign && (it.circuit === 'L8' || it.type === 'fanCeiling'));
      const intermediate = wingIntermediate.filter(it => Math.sign(it.pos[2]) === sign);
      const hasExtra = items.some(it => it.id.startsWith(`F-WING-${code}-`));
      const untouched = (!hasExtra && original.every(it => same(it, unfinished(items.find(raw => raw.id === it.id))))) || intermediate.every(it => same(it, items.find(raw => raw.id === it.id)));
      if (!untouched) continue;
      let targets; try { targets = wingReviewTargets(design, code); } catch { continue; }
      targets.forEach(it => replacements.set(it.id, it));
      wingReviewScope(code).filter(id => wingReviewRetiredIds.includes(id)).forEach(id => retired.add(id));
    }
    for (const old of wingBefore.filter(it => it.type === 'fanWall')) if (same(old, items.find(it => it.id === old.id))) replacements.set(old.id, { ...old, hidden: false, on: false });
    return items.filter(it => !retired.has(it.id)).map(it => replacements.get(it.id) || it);
  }

  const wingArtRevision = '2026-10-09-wing-peter-paul-concept-1';
  function wingArtTargets(design, code) {
    if (!['B', 'H'].includes(code)) throw new Error('Choose wing B or H.');
    return ['PETER', 'PAUL'].map(saint => {
      const id = `D-WING-${code}-${saint}`, target = design.find(it => it.id === id);
      if (!target) throw new Error('Incomplete saints concept template: ' + id);
      return { ...target };
    });
  }
  function upgradeWingArt(items, design) {
    const additions = [];
    for (const code of ['B', 'H']) {
      let targets; try { targets = wingArtTargets(design, code); } catch { continue; }
      // A partial/edited pair stays partial. The engine runs this additive
      // first-issue migration once; subsequent deleted pictures stay deleted.
      if (!targets.some(t => items.some(it => it.id === t.id))) additions.push(...targets);
    }
    return [...items, ...additions];
  }


  const wingSoundRevision = '2026-10-09-wing-sound-art-clearance-2';
  const wingSoundRetiredIds = ['S275', 'S277'];
  const wingSoundBefore = [{"id":"S275","type":"pendantSpeaker","name":"Wing speaker · B · front block","circuit":"A1","mount":"pendant","pos":[38.94,3,-11.6],"yaw":90,"tilt":-46.39718102729638,"mountYaw":0,"anchorY":8.115059999999996,"on":true,"hidden":false,"dim":1,"params":{},"level":-10,"delayMs":25.2},{"id":"S276","type":"pendantSpeaker","name":"Wing speaker · B · rear block","circuit":"A1","mount":"pendant","pos":[42.22,3,-11.6],"yaw":90,"tilt":-46.39718102729638,"mountYaw":0,"anchorY":8.083580000000003,"on":true,"hidden":false,"dim":1,"params":{},"level":-10,"delayMs":23.7},{"id":"S277","type":"pendantSpeaker","name":"Wing speaker · H · front block","circuit":"A1","mount":"pendant","pos":[38.94,3,11.6],"yaw":-90,"tilt":-46.39718102729638,"mountYaw":0,"anchorY":8.115059999999996,"on":true,"hidden":false,"dim":1,"params":{},"level":-10,"delayMs":39.4},{"id":"S278","type":"pendantSpeaker","name":"Wing speaker · H · rear block","circuit":"A1","mount":"pendant","pos":[42.22,3,11.6],"yaw":-90,"tilt":-46.39718102729638,"mountYaw":0,"anchorY":8.083580000000003,"on":true,"hidden":false,"dim":1,"params":{},"level":-10,"delayMs":38.5}];
  function wingSoundTargets(design, code) {
    const id = code === 'B' ? 'S276' : code === 'H' ? 'S278' : null;
    if (!id) throw new Error('Choose wing B or H.');
    const target = design.find(it => it.id === id);
    if (!target) throw new Error('Incomplete wing sound review template: ' + id);
    return [{ ...target }];
  }
  function upgradeWingSound(items, design) {
    const same = (a, b) => {
      if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 1e-9;
      if (a && b && typeof a === 'object' && typeof b === 'object') return [...new Set([...Object.keys(a), ...Object.keys(b)])].every(k => same(a[k], b[k]));
      return a === b;
    };
    const replacements = new Map(), retired = new Set();
    for (const code of ['B', 'H']) {
      const old = wingSoundBefore.filter(it => Math.sign(it.pos[2]) === (code === 'B' ? -1 : 1));
      if (!old.every(it => same(it, items.find(raw => raw.id === it.id)))) continue;
      let targets;
      try { targets = wingSoundTargets(design, code); } catch { continue; }
      targets.forEach(it => replacements.set(it.id, it));
      old.filter(it => wingSoundRetiredIds.includes(it.id)).forEach(it => retired.add(it.id));
    }
    return items.filter(it => !retired.has(it.id)).map(it => replacements.get(it.id) || it);
  }

  window.CHURCH_SIM_DESIGN = { readingAimRevision, upgradeReadingAim, beamSectionRevision, upgradeBeamSections, BEAMS, BEAMS_BEFORE, readingPlacement, wingGableLightsRevision, upgradeWingGableLights, WING_GABLE_UPLIGHT, sanctuaryPalmsRevision, upgradeSanctuaryPalms, goldCoveRevision, goldCoveNames, goldCoveBefore, upgradeGoldCove, festivalStringsRevision, upgradeFestivalStrings, festivalTerraceRevision, upgradeFestivalTerrace, rearSideLightsRevision, upgradeRearSideLights, entranceInteriorRevision, upgradeEntranceInterior, centreReadingRevision, upgradeCentreReading, columnWashRevision, columnWashIds, upgradeColumnWash, wingRoofLightingRevision, wingRoofLightingBefore, upgradeWingRoofLighting, entranceFitRevision, entranceFitBefore, upgradeEntranceFit, sideVaultLightsRevision, sideVaultLightsBefore, upgradeSideVaultLights, naveWingLightingRevision, naveCentreBefore, wingChandelierBefore, naveWingLightIds, upgradeNaveWingLighting, WING_DOWNLIGHT, towerPierRevision, towerPierBefore, upgradeTowerPiers, parishMeetingRevision, parishMeetingBefore, parishMeetingAdded, upgradeParishMeeting, facadeCadRevision, upgradeFacadeCad, facadeGraceRevision, facadeGraceLossy, upgradeFacadeGrace, facadeNicheAssumption, facadeNiches, facadeNichesBefore, daisLevelRevision, upgradeDaisLevel, DAIS_Y, DAIS_BEFORE_Y, fanBeamRevision, upgradeFanBeams, finishChandelierRevision, upgradeFinishChandeliers, NAVE_CHANDELIER_BEFORE_Y, hiddenFittingsRevision, hiddenFittingsBefore, upgradeHiddenFittings, exhaustSplitRevision, upgradeExhaustSplit, facadeStatueRevision, facadeStatueIds, upgradeFacadeStatues, outletRevision, outletIds, upgradeOutlets, naveFanRevision, naveFanLegacyIds, naveFanTargets, upgradeNaveFans, wingArtRevision, wingArtTargets, upgradeWingArt, wingReviewRetiredIds, wingReviewScope, wingSoundRevision, wingSoundRetiredIds, wingSoundTargets, upgradeWingSound, wingReviewRevision, upgradeWingReview, wingReviewTargets, sanctuaryRevision, upgradeSanctuary, recommended, aim, upgradeLighting, lightingRevision, upgradeFacade, facadeRevision, upgradeEntrance, entranceRevision, version: '2026-10-16-tower-board' };
})();
