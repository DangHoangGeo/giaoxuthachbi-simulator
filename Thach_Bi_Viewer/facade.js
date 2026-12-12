/* Central facade between the towers, upper storey and crown, metres.
   Follows the church's CAD file of 23 October 2026, adopted by the owner on 24 October 2026:
   DWG sheet 1, drawing E01B (the full twin-tower end elevation) for heights and widths, and the
   tower-end plans at +10.128 and +15.840 m for depths. The bundle's traced facade (PDF sheet 1:
   three pinnacled gables over a broad entablature) is kept below +8.45 m, where the CAD file
   agrees with it: doors, arches, spandrels and the side-bay cornice. Everything above, and the
   central cornice, is replaced here.
   Faces, levels and arc radii are read from the drawing (see docs/facade-model.md). Moulding
   profiles, relief depths and the carving are illustrative; nothing here implies a structure,
   a fixing or a construction detail. */
(() => {
  const SOURCE = 'CAD file 23 Oct 2026 · DWG sheet 1, drawing E01B; tower-end plans +10.128 and +15.840 m';
  const DRAWN = 'TRACED CAD ELEVATION / SCHEMATIC DEPTH';
  const CARVED = 'TRACED CAD ELEVATION / ILLUSTRATIVE CARVING';
  // World axes: X from axis 1 toward the sanctuary (the street side is smaller X), Y up from the
  // nave floor, Z from the D/E midpoint, positive toward H. The facade is symmetric about Z 0.
  const spec = {
    revision: '2026-11-03-cad-front-detail-1',
    cut: 8.45, // bundle meshes wholly above this level are superseded
    // Ground-storey arch spandrels, owner 2 Nov 2026: E01B draws the tower T12 leaf (75 entities) at full
    // size over the central portal and both side-bay arches; the bundle's flat sprays are replaced.
    // [origin Z, mirror (Z = origin + k·u), lift dY, omitted source handles, witness arc]; the B side
    // mirrors H within 0.1 mm. Leaf X = the wall face behind the old sprays less the stroke (CONCEPT relief).
    leaves: { face: 2.210, copies: [[0.534416, 1, 1.335006, ['C44AAA'], 'C4491B'], [5.424284, -1, 0, [], 'C44B3A'],
      [5.275515, 1, 0, ['C44A87', 'C44AA0', 'C44AA8'], 'C44B84']] },
    // E01B centre bay (owner 2 Nov 2026: match the drawing as the towers do): bed moulding C4508A/C4508B,
    // dentils 0.0663 m wide on a 0.1326 m pitch from +8.405 to +8.605, Greek key +8.833 to +9.025.
    cornice: { bed: [8.157, 8.207], dentil: [8.405, 8.605], dentilWidth: 0.0663, dentilPitch: 0.1326,
      corona: [8.605, 8.773], frieze: [8.773, 9.073], key: [8.833, 9.025], band: [9.073, 9.115] },
    // E01B side bays (C45C07–C45C3F): the tower-base entablature continues at the same levels between
    // the central ground piers (|Z| 3.469) and the tower piers; the bundle's corbel cornice is replaced.
    // Levels and profile follow towers.js spec.entablature; wall face X 1.975 (DERIVED from the bundle).
    sideEntablature: { face: 1.975, z: [3.469, 6.988] },
    // E01B stops at ±7.128. The rebuilt tower inner piers start at ±7.103 here,
    // so the former extension to ±7.5 is unnecessary (25 mm overlap remains).
    plinth: { body: [9.115, 9.424], cap: [9.424, 9.626], top: [9.626, 9.741], half: 7.128 },
    storey: [9.741, 15.333], entablature: [15.333, 15.84],
    // Piers on the D/E side of the central bay: 621 mm each side of the 5,958.8 mm chain (E01B).
    pier: { z: 2.979, half: 0.435, front: 2.30, back: 5.466 },
    // Ground-storey central piers, owner review 31 Oct 2026: the same pier as above (±2.979), traced on
    // E01B (shaft Z ±2.489–3.469; flutes 2.844–3.114) and P05 (front face X 1.561, wall 2.225). The
    // pedestal steps out as the tower piers do, to the same +1.848 top; only its four lowest band levels
    // differ. [y0, y1, projection beyond the shaft face, material]; the cyma bands are one mean step.
    ground: { half: 0.49, front: 1.561, back: 2.6, top: 8.39, flutes: [1.948, 8.505], // E01B flute ends; field ±0.27
      // Entrance steps between the towers, section A-A D7E712–D7E716 and plan P05: three 0.16 m risers
      // at X 1.321, 1.551 and 1.781 from the −0.48 forecourt up to ±0 (the bundle had four 0.12 m
      // risers from X 0.99, which left the pier bases standing above the treads).
      steps: { landing: -0.48, risers: [1.321, 1.551, 1.781], rise: 0.16, half: 7.25, back: 2.6 },
      panel: { y: [0.54, 0.9], half: 0.204 },
      bands: [[0, .18, .269, 'S'], [.18, .24, .207, 'S'], [.24, .348, .15, 'S'], [.348, .408, .096, 'S'], [.408, 1.032, .066, 'W'],
        [1.032, 1.092, .096, 'S'], [1.092, 1.188, .144, 'S'], [1.188, 1.284, .096, 'S'], [1.284, 1.368, .048, 'S'], [1.368, 1.668, 0, 'W'],
        [1.668, 1.716, .03, 'S'], [1.716, 1.788, .066, 'S'], [1.788, 1.848, .03, 'S']] },
    central: {
      half: 2.544, face: 2.936, tympanum: [3.226, 3.556], room: [3.666, 4.716], back: 5.046,
      arch: { y: 12.677, r: [1.96, 2.07, 2.27] },
      lights: { z: [-1.19, 0, 1.19], half: 0.415, sill: 9.983731258, spring: 12.240985225,
        rings: [0.43, 0.54, 0.65], inner: 0.374997839, mullion: 0.08, stile: 0.04,
        // C49A51–C49A85: eight rectangular fields, 77.782 mm rails; top rail 80 mm.
        rail: 0.077781746, pitch: 0.277781746, rows: 8, topRail: 12.160985225 },
      rose: { y: 13.709352439, r: 0.54, rings: [[0.45, 0.54], [0.394742245, 0.418742245]] },
    },
    side: {
      z: 5.35, inner: 3.614, outer: 7.128, face: 4.017, back: 4.936,
      arch: { y: 12.96, r: [1.626, 1.736, 1.936] },
      niche: { half: 0.599, spring: 12.308, x: 4.117, rings: [0.709, 0.986] },
      pedestal: [9.741, 10.391],
    },
    crest: { from: 3.614, to: 7.086, front: 3.376, back: 3.706, posts: [3.79, 4.407, 5.024, 5.641, 6.258, 6.875], finial: 17.4 },
    pinnacle: { front: [2.096, 3.40], back: [4.60, 5.42], top: 20.55 },
    // Parish priest, 25 Oct 2026, and owner, 1 Nov 2026: the main and side doors belong to the body of
    // the church, on the axis-2 line, not between axes 1 and 2. Plan P05 draws that door wall at
    // X 5.035–5.475 (jamb faces D7BF88/D7C117 at 5.035, rebates to 5.145, inner face D7BF80/D7C10F on
    // axis 2′). It rises to the hall ceiling (+8.39) and takes the leaves, fanlights and transoms back
    // from the front arches, which become an open entrance porch. The openings follow the moved
    // fanlights: main |Z| ≤ 1.55 (P05: 1.55, D7BF85/D7C114); the side doorways move 0.135 m toward
    // the axis to the drawn |Z| 4.275–6.425 (owner, 1 Nov 2026).
    entrance: { wall: [5.035, 5.475], top: 8.39, front: 2.6, half: 7.5, sideShift: 0.135, // ends meet the towers' rear piers
      // The axis-2′ wall fans stand 0.62 m along the wall (design.js ENTRANCE_FAN_X, X 6.095), away from the
      // side column whose face (|z| 7.07) carries the other nave wall fans; a plastered backing pad brings the
      // wall out to that face. Proposal: fixing and backing on ENGINEERING HOLD.
      fanPad: { x: 6.095, half: 0.2, y: [3.82, 4.38], z: [7.07, 7.25] } },
    aedicule: {
      pier: { z: 1.68, half: 0.30 }, front: 3.805, wall: 3.915, back: 5.046,
      niche: { half: 0.711, floor: 15.997, spring: 18.893, x: 4.225, rings: [0.799, 1.112], face: 4.115, recess: 1.33 },
      pedestal: [15.997, 16.683], // drawn pedestal, not built since 21 Nov 2026 (globe statue instead)
      rake: [20.42, 21.07], cross: { ball: 22.921, top: 24.648 },
    },
  };
  window.CHURCH_FACADE = { spec, prepare };

  function prepare({ THREE: T, exterior, building, mat, data }) {
    if (!exterior) return;
    const facade = exterior.getObjectByName('Tower-end central facade — traced from supplied elevation');
    if (!facade) return;
    exterior.updateMatrixWorld(true);
    const K = window.CHURCH_CARVING.create(T);
    const { TR, RY, RX, RZ, SC, place, merge } = K;

    // ---- Superseded bundle parts: the gables, shrines, entablature and central cornice ----
    let crossMaterial = mat.trim;
    const remove = [], box3 = new T.Box3();
    const corbel = /^(Layered cornice \/ frieze|Cornice dentil|Corbel capital|Tapered cornice corbel|Corbel drop)$/;
    facade.traverse(o => {
      if (!o.isMesh) return;
      if (o.name === 'Central cross') crossMaterial = o.material;
      box3.setFromObject(o);
      const centralCornice = corbel.test(o.name) && Math.abs((box3.min.z + box3.max.z) / 2) < 3.5 && box3.max.y > 8.2;
      // Side-bay corbel cornice of the bundle, between the central ground piers and the towers.
      const sideCornice = corbel.test(o.name) && box3.min.y > 7.2 && box3.max.y < 8.45
        && Math.min(Math.abs(box3.min.z), Math.abs(box3.max.z)) > 3.9 && Math.max(Math.abs(box3.min.z), Math.abs(box3.max.z)) < 7.1;
      // The old ground pilasters at |Z| 3.6 stood 0.62 m outboard of the piers above them.
      const oldPilaster = /^(Paneled facade pilaster|Pilaster )/.test(o.name) && Math.abs((box3.min.z + box3.max.z) / 2) > 3.2
        && Math.abs((box3.min.z + box3.max.z) / 2) < 4.0 && box3.max.y < 8.5 && box3.max.x < 2.5;
      // The bundle's flat spandrel sprays over the three ground arches (replaced by the traced leaf).
      const cy = (box3.min.y + box3.max.y) / 2, cz = Math.abs((box3.min.z + box3.max.z) / 2);
      const oldSpray = /^(Spandrel foliate branch|Spandrel hanging foliage|Fleur stem|Fleur tip|Abstract drawn foliage)$/.test(o.name)
        && box3.max.x < 2.1 && ((cz > .8 && cz < 2.5 && cy > 7 && cy < 8.2) || (cz > 3.5 && cz < 7.2 && cy > 5.8 && cy < 7));
      if (box3.min.y >= spec.cut || centralCornice || sideCornice || oldPilaster || oldSpray) remove.push(o);
    });
    remove.forEach(o => o.removeFromParent());
    // The shrine groups are left empty.
    const hasMesh = o => { let found = false; o.traverse(c => { found ||= c.isMesh; }); return found; };
    facade.children.filter(o => !o.isMesh && !hasMesh(o)).forEach(o => o.removeFromParent());
    facade.name = 'Tower-end central facade — ground storey traced from supplied elevation';
    facade.userData.supersededAbove = spec.cut;
    delete facade.userData.traceLevels;
    delete facade.userData.noStatues;

    const root = new T.Group();
    root.name = 'Tower-end upper facade — CAD file 23 Oct 2026';
    root.userData = { status: DRAWN, source: SOURCE, revision: spec.revision,
      depthStatus: 'Faces from the +10.128 and +15.840 m plans; moulding profiles and carving relief are illustrative.' };
    exterior.add(root);

    // ---- Collect placed parts per name and finish, merged into one mesh each ----
    const bins = new Map();
    const add = (name, material, geometry, matrix = null, status = DRAWN) => {
      const key = name + '\u0000' + material.uuid;
      if (!bins.has(key)) bins.set(key, { name, material, status, parts: [] });
      bins.get(key).parts.push([geometry, matrix]);
    };
    // Axis-aligned block by its world extents.
    const block = (name, material, [x0, x1], [y0, y1], [z0, z1], status) =>
      add(name, material, new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), TR((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), status);
    // Carving is built facing +Z in its own XY plane; this turns it to face the street (−X),
    // with its x along world Z.
    const facing = (x, y, z, ...steps) => place(...steps, RY(-Math.PI / 2), TR(x, y, z));
    // Shapes are drawn in the elevation plane (u = world Z, v = world Y) and extruded back
    // from the face at x0 to x1.
    const slab = (name, material, shape, [x0, x1], status, segments = 20) => {
      const g = new T.ExtrudeGeometry(shape, { depth: x1 - x0, bevelEnabled: false, curveSegments: segments });
      add(name, material, g, place(RY(-Math.PI / 2), TR(x1, 0, 0)), status);
    };
    const outline = (path, zc, half, y0, spring) => {
      path.moveTo(zc - half, y0); path.lineTo(zc + half, y0); path.lineTo(zc + half, spring);
      path.absarc(zc, spring, half, 0, Math.PI, false); path.lineTo(zc - half, y0);
      return path;
    };
    const archOpening = (zc, half, y0, spring) => outline(new T.Path(), zc, half, y0, spring);
    const rect = (z0, z1, y0, y1) => { const s = new T.Shape(); s.moveTo(z0, y0); s.lineTo(z1, y0); s.lineTo(z1, y1); s.lineTo(z0, y1); s.lineTo(z0, y0); return s; };
    // Arch band between radii r0 and r1 about (zc, yc); with legs, it runs down to y0.
    const band = (zc, yc, r0, r1, y0 = yc) => {
      const s = new T.Shape();
      s.moveTo(zc + r1, y0); s.lineTo(zc + r1, yc); s.absarc(zc, yc, r1, 0, Math.PI, false); s.lineTo(zc - r1, y0);
      s.lineTo(zc - r0, y0); s.lineTo(zc - r0, yc); s.absarc(zc, yc, r0, Math.PI, 0, true); s.lineTo(zc + r0, y0);
      return s;
    };
    const order = (name, z, spring, r0, r1, [front, back], bottom = spring) => {
      const g = window.CHURCH_EXTERIOR_ORNAMENT.archOrder(T, {
        radius: r0, width: r1 - r0, depth: back - front, leg: spring - bottom, steps: 40 // match the adjacent wall arcs
      });
      add(name, S, g, facing(back, spring, z), DRAWN + ' / ROLLED SECTION CONCEPT');
    };
    const annulus = (zc, yc, r0, r1) => {
      const s = new T.Shape(); s.absarc(zc, yc, r1, 0, Math.PI * 2, false);
      const hole = new T.Path(); hole.absarc(zc, yc, r0, 0, Math.PI * 2, true);
      s.holes.push(hole); return s;
    };
    const both = fn => { for (const s of [-1, 1]) fn(s); };
    const W = mat.wall, S = mat.trim, D = mat.darkTrim;
    // Mineral carving shares the exterior stone palette. Its relief supplies the contrast.
    const ACCENT = D || S;

    // Shared exterior carving geometry; placements and materials remain local.
    const { fleur, pilasterCapital, meanderGeo } = window.CHURCH_EXTERIOR_ORNAMENT.create(T, K);
    // ---- Niche crests: E01B outlines over the side and central aedicules (owner permission
    // 2 Nov 2026), drawn with the T12 contour tube; relief CONCEPT. They replace the procedural
    // crown and arch leaf cresting.
    const crestStroke = window.CHURCH_TOWERS.spec, crestGeo = {};
    for (const k of ['side', 'central'])
      crestGeo[k] = window.CHURCH_EXTERIOR_ORNAMENT.create(T, K).towerSpandrel(window.CHURCH_FACADE_CREST_PROFILE[k], crestStroke.leafStroke, crestStroke.leafSagitta);
    const capitalGeo = window.CHURCH_EXTERIOR_ORNAMENT.create(T, K).towerSpandrel(window.CHURCH_FACADE_CREST_PROFILE.pierCapital, crestStroke.leafStroke, crestStroke.leafSagitta);
    const nicheCrest = (g, face, zc) => add('Facade niche crest · E01B', S, g, facing(face - crestStroke.leafStroke - .002, 0, zc),
      'E01B TRACED NICHE CREST / RELIEF CONCEPT');
    // ---- Ground arch spandrels: the tower T12 leaf, at the E01B positions ----
    {
      const { towerSpandrel, spandrelRelief } = window.CHURCH_EXTERIOR_ORNAMENT.create(T, K), L = spec.leaves;
      const profile = window.CHURCH_TOWER_SPANDREL_PROFILE.outer, { leafStroke: stroke, leafSagitta: sagitta } = window.CHURCH_TOWERS.spec;
      for (const [oz, k, dy, omit] of L.copies) {
        const curves=profile.filter(r=>!omit.includes(r[0]));
        const g=towerSpandrel(curves,stroke,sagitta), relief=spandrelRelief(curves);
        both(s=>{
          // Design excellence 20 Nov 2026: carved relief about 37 mm proud (was 11 mm) so the leaves cast their own shadow.
          const transform=facing(L.face-.003,dy,s*oz,SC(s*k,1,2.2));
          add('Facade arch spandrel leaf · E01B T12',ACCENT,g,transform,'E01B TRACED T12 AT FULL SIZE / RELIEF CONCEPT');
          if(relief)add('Facade carved leaf backs · E01B T12',ACCENT,relief,transform,CARVED);
        });
      }
    }
    // ---- Front decoration pass (owner, 3 Nov 2026): E01B outlines in detail-front-profile.js, drawn
    // with the same contour tube; positions and levels are the drawing's, relief depth is CONCEPT.
    const FRONT = window.CHURCH_DETAIL_PROFILE_FRONT || {};
    const frontTrace = (key, stroke, light) => FRONT[key]?.length
      ? window.CHURCH_EXTERIOR_ORNAMENT.create(T, K).towerSpandrel(FRONT[key], stroke, light ? .003 : .001, light ? 3 : 6) : null;
    const TRACED = 'E01B TRACED CARVING / RELIEF CONCEPT';
    // Central pier capital with the traced E01B foliage on a plain bell that runs up to the cornice or
    // entablature break above (the drawing has no separate abacus there). Falls back to the procedural one.
    const tracedCapital = (name, zc, half, [y0, y1], xFront, depth, geo, stroke) => {
      if (!geo) return capital(name, zc, half, [y0, y1], xFront, depth);
      block(name, S, [xFront + .03, xFront + depth], [y0, y1], [zc - half, zc + half]);
      add(name + ' foliage · E01B', ACCENT, geo, facing(xFront + .03 - stroke - .002, 0, zc), TRACED);
    };
    // Corinthian-type pilaster capital: bell, leaves and abacus, by world extents.
    const capital = (name, zc, half, [y0, y1], xFront, depth = .3) => {
      const h = y1 - y0;
      block(name, S, [xFront + .03, xFront + depth], [y0, y1 - h * .12], [zc - half * .92, zc + half * .92]);
      block(name, S, [xFront - .02, xFront + depth], [y1 - h * .12, y1], [zc - half * 1.08, zc + half * 1.08]);
      add(name + ' foliage', ACCENT, pilasterCapital(half * 2, h * .88), facing(xFront + .03, y0, zc), CARVED);
    };
    // The street sees the inside of these three niches. Wind the shell
    // inward so grazing light follows the hollow down to the statue plinth.
    const hood = (name, zc, half, [y0, spring], x) => {
      const inward = g => {
        const idx = g.index.array;
        for (let i=0; i<idx.length; i+=3) [idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];
        g.computeVertexNormals(); return g;
      };
      const drum = new T.CylinderGeometry(half,half,spring-y0,48,1,true,0,Math.PI);
      add(name,W,inward(drum),TR(x,(y0+spring)/2,zc));
      // Flutes open like a shell above the figure. Both the perimeter at the
      // mouth and the spring line retain the drawn outline. Relief is CONCEPT.
      const cap = new T.SphereGeometry(half,56,14,Math.PI/2,Math.PI,0,Math.PI/2);
      const pos = cap.attributes.position;
      for (let i=0; i<pos.count; i++) {
        const dx=pos.getX(i), dy=pos.getY(i), dz=pos.getZ(i);
        const angle=Math.atan2(dy,dz);
        const scallop=Math.sin(11*angle)**2;
        const taper=Math.max(0,dx/half)*Math.hypot(dy,dz)/half;
        const scale=1-.13*scallop*taper;
        pos.setXYZ(i,dx*scale,dy*scale,dz*scale);
      }
      add(name,S,inward(cap),TR(x,spring,zc),CARVED);
    };
    // Round colonnette with base, shaft, foliate capital and abacus, by world extents.
    const column = (name, x, zc, r, [y0, y1], capH) => {
      block(name + ' base', S, [x - r * 1.5, x + r * 1.5], [y0, y0 + .12], [zc - r * 1.5, zc + r * 1.5]);
      add(name + ' base', S, new T.CylinderGeometry(r * 1.32, r * 1.4, .1, 16), TR(x, y0 + .17, zc));
      add(name, S, new T.CylinderGeometry(r, r * 1.04, y1 - y0 - .22 - capH, 16), TR(x, (y0 + .22 + y1 - capH) / 2, zc));
      const c = K.capital({ r, h: capH * .8, flare: r * .45, leaves: 6 });
      for (const g of [c.core, c.foliage, c.gilt]) add(name + ' capital', S, g, TR(x, y1 - capH, zc), CARVED);
      block(name + ' abacus', S, [x - r * 1.6, x + r * 1.6], [y1 - capH * .2, y1], [zc - r * 1.6, zc + r * 1.6]);
    };
    const pyramid = (name, x, zc, half, [y0, y1], depthHalf = half) =>
      add(name, S, new T.ConeGeometry(Math.SQRT2, 1, 4, 1), place(RY(Math.PI / 4), SC(depthHalf, y1 - y0, half), TR(x, (y0 + y1) / 2, zc)));
    // Shared E01B fluted field (exterior-ornament.js) on a pier face at xFront.
    const flutedPanel = (name, zc, half, y, f, xFront) => {
      const g = window.CHURCH_EXTERIOR_ORNAMENT.create(T, K).flutedField({ half, y, flutes: f });
      add(name, W, g.field, facing(xFront, 0, zc)); add(name + ' bed', S, g.bed, facing(xFront, 0, zc));
    };
    // Shared pinnacle crown (E01B aedicule piers), its gablet base on the pinnacle cap.
    const crownGeo = window.CHURCH_EXTERIOR_ORNAMENT.create(T, K).pinnacleCrown();
    const crown = (name, x, zc, y, depth = 1) => add(name, S, crownGeo, facing(x, y, zc, SC(1, 1, depth)), CARVED);

    // ===================================================================================
    // 1. Central cornice over the main door (+8.42 to +9.115) and pier capitals
    const C = spec.cornice, P = spec.pier;
    // Owner, 2 Nov 2026: above the centre door it reads like the side bays and the towers: the same
    // profile about a frieze face at X 2.19 (dentils 0.16 m proud, key on the frieze face), with the
    // drawn fillets at +8.605 / 8.653 / 8.725 / 8.773 in place of the former 0.54 m deep corona.
    block('Central cornice bed moulding', S, [2.08, 2.6], C.bed, [-2.49, 2.49]); // design excellence: deeper bed (was 2.13)
    block('Central cornice dentil band', W, [2.29, 2.6], C.dentil, [-2.49, 2.49]); // wall-finish ground behind the dentils (owner, 3 Nov 2026)
    for (let z = 0; z <= 2.49 - C.dentilWidth / 2 + 1e-6; z += C.dentilPitch)
      for (const e of z ? [-1, 1] : [1]) block('Central cornice dentil', S, [2.05, 2.29], C.dentil, [e * z - C.dentilWidth / 2, e * z + C.dentilWidth / 2]);
    block('Central cornice fillet', S, [1.99, 2.6], [C.corona[0], 8.653], [-2.49, 2.49]); // corona 0.30 m proud of the frieze (was 0.03)
    block('Central cornice fillet band', W, [2.19, 2.6], [8.653, 8.725], [-2.49, 2.49]);
    block('Central cornice fillet', S, [2.03, 2.6], [8.725, C.corona[1]], [-2.49, 2.49]);
    block('Central cornice frieze', W, [2.19, 2.6], C.frieze, [-2.49, 2.49]);
    // The key fills the frieze as on the towers and side bays: meanderGeo's fixed 35 mm bars collapse
    // at the drawn 0.192 m key height (C.key), so the band height follows the sides (owner, 2 Nov 2026).
    add('Central cornice Greek-key frieze', ACCENT, meanderGeo(4.96, C.frieze[1] - C.frieze[0]), place(RY(-Math.PI / 2), TR(2.19, C.frieze[0], -2.48)), CARVED);
    block('Central cornice crown band', S, [2.05, 2.6], C.band, [-3.53, 3.53]);
    // 1b. Side bays: the tower-base entablature continued (architrave, dentils, Greek key, cornice).
    {
      const E = window.CHURCH_TOWERS.spec.entablature, SE = spec.sideEntablature, f = SE.face, [za, zb] = SE.z;
      both(s => {
        const zr = s > 0 ? [za, zb] : [-zb, -za];
        block('Side bay architrave', S, [f - .18, f], E.architrave, zr);
        for (let z = za + .03; z + C.dentilWidth <= zb - .02; z += C.dentilPitch)
          block('Side bay dentil', S, [f - .16, f], E.dentils, s > 0 ? [z, z + C.dentilWidth] : [-z - C.dentilWidth, -z]);
        block('Side bay frieze', W, [f - .1, f], [E.dentils[1], E.cornice[0]], zr);
        add('Side bay Greek-key frieze', ACCENT, meanderGeo(zb - za, E.frieze[1] - E.frieze[0]), place(RY(-Math.PI / 2), TR(f - .1, E.frieze[0], zr[0])), CARVED);
        for (const [dy, out, m] of [[[E.cornice[0], 7.98], .1, S], [[7.98, 8.2], .2, W], [[8.2, 8.39], .24, S]])
          block('Side bay cornice', m, [f - out, f], dy, zr);
      });
    }
    // 0. Ground-storey central piers (E01B / P05), under the frieze blocks and capitals below.
    const G = spec.ground, groundCap = frontTrace('groundCapital', .01, true), pedestalRosette = frontTrace('pedestalRosette', .006, true);
    both(s => {
      const zc = s * P.z;
      for (const [y0, y1, d, m] of G.bands) block('Central ground pier pedestal', m === 'W' ? W : S, [G.front - d, G.back], [y0, y1], [zc - G.half - d, zc + G.half + d]);
      // Owner, 1 Nov 2026: no gap between the pier bases and the entrance steps. Section A-A draws the
      // base running down through the steps (D7E717–D7E71B to −0.32 at X 1.36–1.48); the plinth
      // course goes down to the −0.48 forecourt under the lowest band's footprint.
      const [, , d0] = G.bands[0];
      block('Central ground pier plinth course', S, [G.front - d0, G.back], [G.steps.landing, 0], [zc - G.half - d0, zc + G.half + d0]);
      const pf = G.front - .066, [p0, p1] = G.panel.y, ph = G.panel.half;
      for (const [z0, z1, y0, y1] of [[-ph, ph, p0, p0 + .04], [-ph, ph, p1 - .04, p1], [-ph, -ph + .04, p0, p1], [ph - .04, ph, p0, p1]])
        block('Central ground pier pedestal panel', S, [pf - .025, pf], [y0, y1], [zc + z0, zc + z1]);
      // E01B C44804–C4481C: quatrefoil rosette, centre +0.72 on the pier axis (was the procedural bloom).
      if (pedestalRosette) add('Central ground pier pedestal rosette · E01B', ACCENT, pedestalRosette, facing(pf - .006 - .002, 0, zc), TRACED);
      else add('Central ground pier pedestal rosette', ACCENT, K.bloom({ r: .1, petals: 8, rings: 1, seg: 3 }), facing(pf - .01, (p0 + p1) / 2, zc), CARVED);
      block('Central ground pier shaft', W, [G.front, G.back], [1.848, G.top], [zc - G.half, zc + G.half]);
      flutedPanel('Central ground pier fluted panel', zc, .27, [1.848, 8.605], G.flutes, G.front);
      // Frieze block and capital break forward with the pier (until 31 Oct 2026 set back at 2.12/2.08).
      block('Central pier frieze block', W, [G.front - .02, 2.6], [8.39, C.corona[0]], [zc - .5, zc + .5]);
      // Owner, 2 Nov 2026: no empty slots over the piers. The corona and crown band break forward over
      // each pier (E01B draws their lines across the pier to |Z| 3.535) instead of stopping at X 2.06.
      block('Central pier corona break', S, [G.front - .07, 2.6], C.corona, [zc - .55, zc + .55]);
      // E01B C4586D–C45929: foliage +8.774 to +9.07, about ±0.56 wide, under the crown band break.
      tracedCapital('Central pier capital · cornice', zc, .55, C.frieze, G.front - .05, .5, groundCap, .01);
      block('Central pier crown band break', S, [G.front - .09, 2.6], C.band, [zc - .56, zc + .56]);
    });

    // 2. Upper-storey plinth across the three bays (+9.115 to +9.741), the terrace slab behind
    const L = spec.plinth;
    block('Upper storey attic behind the cornice', W, [2.36, 4.95], [8.39, L.body[0]], [-L.half, L.half]);
    block('Upper storey plinth', W, [2.30, 4.95], L.body, [-L.half, L.half]);
    block('Upper storey plinth cap moulding', S, [2.20, 4.95], [L.cap[0], L.cap[0] + .1], [-L.half, L.half]);
    block('Upper storey plinth cap moulding', S, [2.08, 4.95], [L.cap[0] + .1, L.cap[1]], [-L.half, L.half]);
    block('Upper storey terrace slab and plinth top', S, [2.0, 4.95], L.top, [-L.half, L.half]);
    both(s => {
      const zc = s * P.z;
      block('Pier pedestal on the plinth', W, [1.80, 2.4], L.body, [zc - .5, zc + .5]);
      block('Pier pedestal cap moulding', S, [1.68, 2.4], L.cap, [zc - .6, zc + .6]);
      block('Pier pedestal top', S, [1.56, 2.4], L.top, [zc - .73, zc + .73]);
    });

    // 3. Piers of the central bay, +9.741 to the upper entablature
    const [Y0, Y1] = spec.storey, bayCap = frontTrace('bayCapital', .01, true);
    both(s => {
      const zc = s * P.z;
      block('Central bay pier base', S, [1.62, 2.4], [Y0, 9.85], [zc - .62, zc + .62]);
      block('Central bay pier base moulding', S, [1.75, 2.4], [9.85, 10.0], [zc - .55, zc + .55]);
      block('Central bay pier base die', W, [1.86, 2.4], [10.0, 10.2], [zc - .49, zc + .49]);
      add('Central bay pier torus moulding', S, new T.CylinderGeometry(.075, .075, 1.14, 12), place(RX(Math.PI / 2), TR(1.70, 10.275, zc)));
      block('Central bay pier torus moulding', S, [1.70, 2.4], [10.2, 10.35], [zc - .57, zc + .57]);
      block('Central bay pier shaft', W, [P.front, P.back], [10.35, 14.95], [zc - P.half, zc + P.half]);
      block('Central bay pier core', W, [2.9, P.back], [Y0, Y1], [s > 0 ? 2.5 : -3.614, s > 0 ? 3.614 : -2.5]);
      flutedPanel('Central bay pier fluted panel', zc, .235, [10.401, 14.893], [10.501, 14.793], P.front); // E01B field ±0.235
      block('Central bay pier necking', S, [P.front - .03, 2.6], [14.95, 15.0], [zc - .47, zc + .47]);
      // E01B C49000–C490C1: foliage +15.035 to the entablature at +15.333, about ±0.49 wide.
      tracedCapital('Central bay pier capital', zc, .51, [15.0, Y1], 2.22, .4, bayCap, .01);
    });

    // 4. Central bay: wall, great arch, triple window and rose
    const CB = spec.central, A = CB.arch, LT = CB.lights;
    {
      const wall = rect(-CB.half, CB.half, Y0, Y1);
      wall.holes.push(archOpening(0, A.r[2], Y0, A.y));
      slab('Central bay upper wall', W, wall, [CB.face, CB.tympanum[0]]);
      order('Central bay great arch moulding', 0, A.y, A.r[1], A.r[2], [2.786, CB.face], 12.217);
      order('Central bay great arch inner ring', 0, A.y, A.r[0], A.r[1], [3.006, CB.tympanum[0]], 12.217);
      // The jambs below the springing step back to the tympanum.
      both(s => {
        block('Central bay arch jamb', W, [2.786, CB.tympanum[0]], [Y0, 12.217], s > 0 ? [A.r[0], A.r[2]] : [-A.r[2], -A.r[0]]);
        block('Central bay arch impost', S, [2.70, CB.tympanum[0]], [12.55, A.y], s > 0 ? [1.75, 2.30] : [-2.30, -1.75]);
        block('Central bay arch impost band', S, [2.74, CB.tympanum[0]], [12.20, 12.25], s > 0 ? [1.75, 2.30] : [-2.30, -1.75]);
      });
      const tymp = new T.Shape(); outline(tymp, 0, A.r[0], Y0, A.y);
      for (const z of LT.z) tymp.holes.push(archOpening(z, LT.half, LT.sill, LT.spring));
      slab('Central bay tympanum wall', W, tymp, CB.tympanum);
      for (const z of LT.z) {
        // Design excellence, 20 Nov 2026: stepped orders, outer 0.21 m proud of the tympanum (was 0.11), inner 0.12 (was 0.06).
        slab('Triple window arch moulding', S, band(z, LT.spring, LT.rings[1], LT.rings[2]), [3.02, CB.tympanum[0]]);
        slab('Triple window arch moulding', S, band(z, LT.spring, LT.rings[0], LT.rings[1]), [3.11, CB.tympanum[0]]);
        block('Triple window sill', S, [3.12, CB.tympanum[1]], [LT.sill - .05, LT.sill], [z - LT.half - .05, z + LT.half + .05]);
        // E01B shows eight rectangular fields and an 80 mm centre stile, rather than
        // the former uniformly spaced slats. Timber finish and unseen depth stay illustrative.
        const leaf = new T.Shape(); outline(leaf, z, LT.half, LT.sill, LT.spring);
        slab('Triple window louvre backing', mat.wood, leaf, [3.70, 3.72]);
        block('Triple window centre stile · CAD', mat.wood, [3.556, 3.64], [LT.sill, LT.spring + LT.inner], [z - LT.mullion / 2, z + LT.mullion / 2]);
        for (const e of [-1, 1]) {
          const edge = z + e * LT.half;
          block('Triple window side stile · CAD', mat.wood, [3.556, 3.64], [LT.sill, LT.spring], [edge, edge - e * LT.stile].sort((a, b) => a - b));
        }
        for (let i = 0; i < LT.rows; i++) {
          const y = LT.sill + i * LT.pitch;
          block('Triple window horizontal rail · CAD', mat.wood, [3.556, 3.64], [y, y + LT.rail], [z - LT.half, z + LT.half]);
        }
        block('Triple window spring rail · CAD', mat.wood, [3.556, 3.64], [LT.topRail, LT.spring], [z - LT.half, z + LT.half]);
        slab('Triple window arched timber frame · CAD', mat.wood, band(z, LT.spring, LT.inner, LT.rings[0]), [3.556, 3.64]);
      }
      // Pilasters between and beside the lights, as E01B draws them (3 Nov 2026; until then round
      // colonnettes with carved capitals): centre pair ±0.165 about ±0.595 with three 0.11 m faces
      // (C4989A/C4989C/C49854/C49852), outer pair ±0.11 about ±1.73 (C49898/C498AB/C498A9), shaft
      // +9.741 to the +11.781–11.851 band, and plain stepped caps +12.101–12.171–12.241 under the arches
      // (C49855–C498B0). Projections are DERIVED (the old colonnettes' 0.10 m); the middle face of the
      // centre pilasters standing 30 mm further forward is a reading of the drawn face lines (CONCEPT).
      const xf = CB.tympanum[0] - .1;
      for (const s of [-1, 1]) for (const [zc, half, band, cap0, cap1] of [[.595, .165, .195, .195, .245], [1.73, .11, .14, .14, .18]]) {
        const z = s * zc, zr = h => [z - h, z + h];
        block('Triple window pilaster', W, [xf, CB.tympanum[0]], [Y0, 12.101], zr(half), DRAWN);
        if (half > .15) block('Triple window pilaster middle face', W, [xf - .03, xf], [Y0, 12.101], zr(.055), DRAWN);
        block('Triple window pilaster band', S, [xf - .045, CB.tympanum[0]], [11.781, 11.851], zr(band), DRAWN);
        block('Triple window pilaster cap', S, [xf - .05, CB.tympanum[0]], [12.101, 12.171], zr(cap0), DRAWN);
        block('Triple window pilaster cap', S, [xf - .07, CB.tympanum[0]], [12.171, LT.spring], zr(cap1), DRAWN);
      }
      block('Central bay room behind the window', D, [CB.room[1] - .02, CB.room[1]], [Y0, 14.6], [-2.2, 2.2]);
      block('Central bay back wall', W, [CB.room[1], CB.back], [Y0, Y1], [-CB.half, CB.half]);
      // Rose in the tympanum.
      const R = CB.rose;
      // C49973–C49976 define four circles. Their projected radii replace the
      // oversized torus envelopes; extrusion/relief depth is still schematic.
      for (const [r0, r1] of R.rings) slab('Central rose moulding', S, annulus(0, R.y, r0, r1), [CB.tympanum[0] - .055, CB.tympanum[0] - .015]);
      // E01B C49977–C49A3E (3 Nov 2026): the drawn tracery, twelve interlaced foils round a hub with
      // twelve spokes, replaces the procedural bloom. The disc behind takes the wall finish so the trim
      // tracery reads against it; whether the field is pierced or blind is not stated (CONCEPT).
      const roseTracery = frontTrace('rose', .012, false);
      add('Central rose rosette', roseTracery ? W : S, new T.CylinderGeometry(R.rings[1][0], R.rings[1][0], .03, 48), place(RZ(Math.PI / 2), TR(CB.tympanum[0] - .015, R.y, 0)));
      if (roseTracery) add('Central rose tracery · E01B', ACCENT, roseTracery, facing(CB.tympanum[0] - .03 - .012 - .002, 0, 0), TRACED);
      else add('Central rose carved rosette', ACCENT, K.bloom({ r: .3, petals: 12, rings: 2, seg: 4 }), facing(CB.tympanum[0] - .03, R.y, 0), CARVED);
    }
    // Dentils under the upper entablature across the three bays.
    const dentils = (z0, z1, x) => {
      block('Upper entablature dentil band', W, [x + .06, x + .3], [15.15, Y1], [z0, z1]); // wall-finish ground behind the dentils
      for (let z = z0 + .06; z <= z1 - .06 + 1e-6; z += .13) block('Upper entablature dentil', S, [x, x + .06], [15.15, Y1 - .01], [z - .035, z + .035]);
    };
    dentils(-2.27, 2.27, CB.face - .09);

    // 5. Side bays: great arch, aedicule with an empty niche and pedestal
    const SB = spec.side, N = SB.niche;
    both(s => {
      const zc = s * SB.z, [a, b] = s > 0 ? [SB.inner, SB.outer] : [-SB.outer, -SB.inner];
      const wall = rect(a, b, Y0, Y1);
      wall.holes.push(archOpening(zc, N.half, Y0, N.spring));
      slab('Side bay upper wall', W, wall, [SB.face, SB.back]);
      hood('Side bay niche', zc, N.half, [Y0, N.spring], N.x);
      block('Side bay niche back', W, [N.x + N.half, SB.back], [Y0, N.spring + N.half], [zc - N.half, zc + N.half]);
      order('Side bay great arch moulding', zc, SB.arch.y, SB.arch.r[0], SB.arch.r[1], [3.686, SB.face], Y0);
      order('Side bay great arch moulding', zc, SB.arch.y, SB.arch.r[1], SB.arch.r[2], [3.85, SB.face]);
      for (const e of [-1, 1]) {
        const [p, q] = [zc + e * 1.47, zc + e * 1.80].sort((m, n) => m - n);
        block('Side bay arch impost', S, [3.62, SB.face], [12.85, SB.arch.y], [p, q]);
        block('Side bay arch impost band', S, [3.66, SB.face], [12.50, 12.56], [p, q]);
        column('Side aedicule column', 3.907, zc + e * .896, .09, [Y0, N.spring], .3);
        column('Side aedicule colonnette', 3.975, zc + e * .75, .05, [Y0, N.spring], .3);
      }
      slab('Side aedicule arch moulding', S, band(zc, N.spring, N.rings[0], N.rings[1]), [3.797, SB.face]);
      slab('Side aedicule arch moulding', S, band(zc, N.spring, N.half, N.rings[0]), [3.95, SB.face]);
      // E01B C48E1C–C48EE8 (H) / C48EEA–C48FB6 (B, the same outline translated): traced crest.
      nicheCrest(crestGeo.side, SB.face, zc);
      // Empty-niche pedestal of the drawing; the owner's statue stands on it (simulator item).
      const [p0, p1] = SB.pedestal;
      block('Side niche statue pedestal base', S, [3.84, 4.46], [p0, p0 + .11], [zc - .6, zc + .6]);
      block('Side niche statue pedestal', W, [3.92, 4.40], [p0 + .11, p1 - .15], [zc - .40, zc + .40]);
      block('Side niche statue pedestal cap', S, [3.84, 4.46], [p1 - .15, p1], [zc - .6, zc + .6]);
      dentils(a + .1, b - .1, SB.face - .09);
    });

    // 6. Upper entablature (+15.333 to +15.840), broken forward over the piers
    const E = spec.entablature, layers = (name, zs, fronts) => {
      const [f0, f1, f2, f3] = fronts;
      block(name + ' architrave', S, [f0, 5.36], [E[0], 15.528], zs);
      block(name + ' fillet', S, [f1, 5.36], [15.528, 15.576], zs);
      block(name + ' corona', S, [f2, 5.36], [15.576, 15.744], zs);
      block(name + ' crown', S, [f3, 5.36], [15.744, E[1]], zs);
    };
    layers('Upper entablature', [-2.344, 2.344], [2.86, 2.80, 2.70, 2.736]);
    both(s => {
      layers('Upper entablature over the pier', s > 0 ? [2.344, 3.614] : [-3.614, -2.344], [2.25, 2.20, 2.10, 2.12]);
      layers('Upper entablature over the side bay', s > 0 ? [SB.inner, SB.outer] : [-SB.outer, -SB.inner], [3.95, 3.70, 3.42, 3.376]);
    });

    // 7. Fleur-de-lis cresting over the side bays, +15.84 to +17.41. Rebuilt from E01B on 3 Nov 2026
    // (C4AFC6–C4B1C9 and the post lines about Z 4.405 / 4.716): narrow posts on CR.posts with stepped caps
    // to +16.383 carry the big fleurs; wider posts between them (caps to +16.66) carry the small fleurs on
    // an urn; curved ribs spring from each narrow cap out to the wide caps and from the wide posts back up
    // to the big fleur's base, leaving a pointed opening over every narrow post. Rib outlines are the
    // traced arcs (detail-front-profile.js crestRib), extruded 0.12 m; post sections are the drawn widths
    // made square in plan (DERIVED); the fleurs keep the shared carved shape at the drawn size (CONCEPT).
    const CR = spec.crest;
    {
      const rib = FRONT.crestRib || [], byHandle = new Map(rib.map(r => [r[0], r]));
      const arcPts = h => { const [, , u, v, r, a0, sp, hd] = byHandle.get(h); const n = Math.ceil(sp / 9); return Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + sp * i / n) * Math.PI / 180; return [u + hd * r * Math.cos(a), v + r * Math.sin(a)]; }); };
      const chain = handles => {
        const runs = handles.map(arcPts), d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), pts = [];
        const nextEnds = runs[1] ? [runs[1][0], runs[1][runs[1].length - 1]] : [];
        if (nextEnds.length && Math.min(...nextEnds.map(q => d(runs[0][0], q))) < Math.min(...nextEnds.map(q => d(runs[0][runs[0].length - 1], q)))) runs[0].reverse();
        for (const run of runs) { if (pts.length && d(pts[pts.length - 1], run[0]) > d(pts[pts.length - 1], run[run.length - 1])) run.reverse(); pts.push(...run); }
        return pts;
      };
      const plates = rib.length === 12 ? [chain(['C4B19D', 'C4B19B', 'C4B1C5', 'C4B1C7', 'C4B1C6', 'C4B19C']), chain(['C4B1C3', 'C4B1C2', 'C4B1C8', 'C4B1C9', 'C4B1C4', 'C4B155'])] : [];
      const bigFleur = fleur(.33), littleFleur = fleur(.31);
      both(s => {
        const zs = s > 0 ? [CR.from, CR.to] : [-CR.to, -CR.from], xm = (CR.front + CR.back) / 2, sq = (name, h, y, z, m = S) => block(name, m, [xm - h, xm + h], y, [z - h, z + h]);
        block('Cresting balustrade base rail', S, [CR.front - .05, CR.back + .05], [E[1], 15.94], zs);
        block('Cresting balustrade back upstand', W, [4.85, 4.95], [E[1], 16.1], zs);
        for (const z of [CR.from - .1, CR.to + .1]) block('Cresting balustrade end post', S, [CR.front - .02, CR.back + .02], [15.94, 16.55], [s * z - .1, s * z + .1]);
        const posts = CR.posts, mids = posts.slice(0, -1).map((p, i) => (p + posts[i + 1]) / 2);
        for (const p of posts) {
          const z = s * p;
          sq('Cresting narrow post', .0685, [15.94, 16.27], z);
          sq('Cresting post ring', .083, [16.165, 16.195], z);
          for (const [h, y] of [[.083, [16.27, 16.293]], [.1, [16.293, 16.335]], [.116, [16.335, 16.355]], [.132, [16.355, 16.383]]]) sq('Cresting narrow post cap', h, y, z);
          for (const g of plates) slab('Cresting rib · E01B', S, new T.Shape(g.map(([u, v]) => new T.Vector2(z + u, v))), [xm - .06, xm + .06], TRACED, 4);
          sq('Cresting fleur plinth', .055, [16.98, 17.06], z);
          sq('Cresting fleur collar', .045, [17.06, 17.10], z);
          add('Cresting big fleur-de-lis', ACCENT, bigFleur, facing(xm, 17.10, z, SC(1.4, 1, 1.4)), CARVED);
        }
        for (const p of mids) {
          const z = s * p;
          sq('Cresting wide post', .085, [15.94, 16.54], z);
          for (const y of [[16.385, 16.42], [16.515, 16.54]]) sq('Cresting post ring', .105, y, z);
          for (const [h, y] of [[.13, [16.54, 16.60]], [.145, [16.60, 16.62]], [.166, [16.62, 16.66]]]) sq('Cresting wide post cap', h, y, z);
          add('Cresting fleur urn', S, K.turned([[.11, 0], [.075, .025], [.055, .055], [.05, .08], [.062, .085], [.066, .105], [.062, .125], [.05, .13]], 12), TR(xm, 16.66, z), CARVED);
          add('Cresting small fleur-de-lis', ACCENT, littleFleur, facing(xm, 16.79, z, SC(1.5, 1, 1.4)), CARVED);
        }
      });
    }

    // 8. Pinnacles on the central piers, front and back (+15.84 to +20.55)
    const pinnacle = (zc, [x0, x1], label) => {
      const xm = (x0 + x1) / 2, k = Math.min(1, (x1 - x0) / 1.04), tier = (y, half, name = 'Pier pinnacle moulding', m = S) => block(name, m, [xm - half * k, xm + half * k], y, [zc - half, zc + half]);
      block(`Pier pinnacle pedestal · ${label}`, S, [x0, x1], [E[1], 15.94], [zc - .56, zc + .56]);
      tier([15.94, 16.05], .47);
      tier([16.05, 17.17], .40, `Pier pinnacle shaft · ${label}`, W);
      if (label === 'front') flutedPanel('Pier pinnacle fluted panel', zc, .235, [16.05, 17.168], [16.12, 17.068], xm - .40 * k);
      tier([17.17, 17.23], .43); tier([17.23, 17.37], .40); tier([17.37, 17.43], .55); tier([17.43, 17.54], .58);
      pyramid('Pier pinnacle gablet', xm, zc, .36, [17.54, 17.80], .36 * k);
      tier([17.54, 18.23], .24, `Pier pinnacle upper shaft · ${label}`, W);
      tier([18.23, 18.27], .33); tier([18.27, 18.33], .30); tier([18.33, 18.62], .24, `Pier pinnacle upper shaft · ${label}`, W);
      tier([18.62, 18.66], .30); tier([18.66, 18.78], .36); tier([18.78, 18.85], .42);
      crown('Pier pinnacle crown', xm, zc, 18.85, k);
    };
    both(s => {
      pinnacle(s * P.z, spec.pinnacle.front, 'front');
      pinnacle(s * P.z, spec.pinnacle.back, 'back');
    });
    // The central terrace at +15.84 between the pinnacles and the aedicule.
    block('Central terrace at +15.84', S, [2.736, 5.36], [E[1] - .02, E[1]], [-2.344, 2.344]);

    // 9. Central aedicule: niche, pedestal, piers with pinnacles, pediment, cross on a disc
    const AE = spec.aedicule, AN = AE.niche;
    {
      const r = AE.rake, run = 1.316 - .36, slope = (r[1] - r[0]) / run, top = z => r[0] + (1.316 - Math.abs(z)) * slope;
      const wall = new T.Shape();
      wall.moveTo(-1.40, E[1]); wall.lineTo(1.40, E[1]); wall.lineTo(1.40, top(1.40)); wall.lineTo(.36, r[1]); wall.lineTo(-.36, r[1]); wall.lineTo(-1.40, top(1.40)); wall.lineTo(-1.40, E[1]);
      // Plan +15.840 (PT15 D80D91–D80D9C): beside the niche the face steps back to X 4.115 for
      // |Z| 0.711–1.33, and the two column plinths (|Z| 0.906–1.112) come forward to 3.915. Until
      // 21 Nov 2026 the whole wall stood at 3.915 and hid the columns (owner). The recess runs from
      // the niche floor to the springing, where the archivolt rests on the capitals; above it the
      // face stays at 3.915. Elevation and plan DRAWN; height of the recess DERIVED.
      const recess = new T.Path();
      recess.moveTo(-AN.recess, AN.floor); recess.lineTo(AN.recess, AN.floor); recess.lineTo(AN.recess, AN.spring); recess.lineTo(AN.half, AN.spring);
      recess.absarc(0, AN.spring, AN.half, 0, Math.PI, false); recess.lineTo(-AN.recess, AN.spring); recess.lineTo(-AN.recess, AN.floor);
      wall.holes.push(recess);
      slab('Central aedicule wall', W, wall, [AE.wall, AE.back]);
      // The niche keeps a jamb strip as wide as its inner arch ring (E01B draws the ring's legs down to
      // the floor); its side face carries the hidden jamb lights (simulator L-STATUE-C-JAMB-1/2).
      both(s => {
        const [z0, z1] = [s * AN.half, s * AN.recess].sort((a, b) => a - b);
        block('Central aedicule recess back', W, [AN.face, AE.back], [AN.floor, AN.spring], [z0, z1]);
        const [j0, j1] = [s * AN.half, s * AN.rings[0]].sort((a, b) => a - b);
        block('Central aedicule niche jamb', S, [AE.wall, AN.face], [AN.floor, AN.spring], [j0, j1]);
      });
      block('Central aedicule floor step', S, [3.80, AE.back], [E[1], AN.floor], [-1.206, 1.206]);
      hood('Central aedicule niche', 0, AN.half, [AN.floor, AN.spring], AN.x);
      block('Central aedicule niche back', W, [AN.x + AN.half, AE.back + .05], [AN.floor, AN.spring + AN.half], [-AN.half, AN.half]);
      slab('Central aedicule arch moulding', S, band(0, AN.spring, AN.rings[0], AN.rings[1]), [3.88, AE.wall]);
      slab('Central aedicule arch moulding', S, band(0, AN.spring, AN.half, AN.rings[0]), [3.95, AE.wall + .1]);
      nicheCrest(crestGeo.central, AE.wall, 0); // E01B C49BF8–C49CC4
      for (const e of [-1, 1]) column('Central aedicule niche column', 4.015, e * 1.009, .1, [AN.floor, AN.spring], .3);
      // The drawing's pedestal (930 mm wide at its mouldings, 686 mm high, AE.pedestal) is left out
      // at the owner's request of 21 Nov 2026: Our Lady of Grace stands on a globe on the niche floor
      // instead (simulator item D-FACADE-C), so the figure can be larger under the same arch.
      // DEPARTURE FROM THE DRAWING, USER CONFIRMED; globe support and fixing on ENGINEERING HOLD.
      // Raking cornice of the pediment, 0.36 m deep on the face.
      both(s => {
        const rake = new T.Shape(), z0 = s * 1.40, z1 = s * .36;
        rake.moveTo(z0, top(1.40) - .02); rake.lineTo(z1, r[1] - .02); rake.lineTo(z1, r[1] + .36); rake.lineTo(z0, top(1.40) + .36); rake.lineTo(z0, top(1.40) - .02);
        slab('Central aedicule raking cornice', S, rake, [3.76, AE.back]);
      });
      block('Central aedicule pediment plinth', S, [3.84, 4.95], [21.29, 21.55], [-.711, .711]);
      block('Central aedicule cross pedestal', W, [3.95, 4.85], [21.55, 22.037], [-.48, .48]);
      // E01B C49E85–C49EB0: a 0.61 m wide rosette with four long rays on the die (centre +21.787),
      // which replaces the procedural bloom and two leaves.
      const crossRosette = frontTrace('crossRosette', .01, false);
      if (crossRosette) add('Central aedicule pedestal rosette · E01B', ACCENT, crossRosette, facing(3.95 - .01 - .002, 0, 0), TRACED);
      else {
        add('Central aedicule pedestal rosette', ACCENT, K.bloom({ r: .16, petals: 8, rings: 2, seg: 3 }), facing(3.94, 21.80, 0), CARVED);
        for (const e of [-1, 1]) add('Central aedicule pedestal leaf', ACCENT, K.leaf({ len: .3, wid: .1, thick: .02, curl: .2, lobes: 0, seg: 4, fine: false }), facing(3.94, 21.80, e * .2, RZ(e * Math.PI / 2)), CARVED);
      }
      block('Central aedicule cross pedestal cornice', S, [3.88, 4.92], [22.037, 22.155], [-.52, .52]);
      block('Central aedicule cross pedestal cornice', S, [3.94, 4.86], [22.155, 22.23], [-.42, .42]);
      block('Central aedicule cross pedestal cornice', S, [4.0, 4.80], [22.23, 22.364], [-.35, .35]);
      // Concave foot under the disc (E01B C49E04–C49E2A, 3 Nov 2026; until then a pyramid). The outer
      // arcs (centre ±0.4407, +22.5728, r 0.2583) narrow it from ±0.289 at +22.364 to ±0.182 at +22.573;
      // the inner arcs, 62 mm inside, are read as corner chamfers. Four chamfered blocks follow to +22.734
      // and a gablet (C49E04–C49E0A) stands on each face. Square plan and chamfers are DERIVED.
      {
        const xc = 4.40, CH = .062, ring = (w, c) => [[w - c, w], [w, w - c], [w, c - w], [w - c, -w], [c - w, -w], [-w, c - w], [-w, w - c], [c - w, w]];
        const loft = sections => { // [y, half, chamfer] rows → faceted octagonal skin, open top and bottom
          const pos = [];
          for (let i = 0; i < sections.length - 1; i++) {
            const [ya, wa, ca] = sections[i], [yb, wb, cb] = sections[i + 1], A = ring(wa, ca), B = ring(wb, cb);
            for (let j = 0; j < 8; j++) {
              const k = (j + 1) % 8, a0 = [A[j][0], ya, A[j][1]], a1 = [A[k][0], ya, A[k][1]], b0 = [B[j][0], yb, B[j][1]], b1 = [B[k][0], yb, B[k][1]];
              pos.push(...a0, ...a1, ...b0, ...a1, ...b1, ...b0); // outward winding
            }
          }
          const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
        };
        const foot = [];
        for (let i = 0; i <= 10; i++) { const y = 22.364 + (22.5728 - 22.364) * i / 10; foot.push([y, .4407 - Math.sqrt(.2583 ** 2 - (y - 22.5728) ** 2), CH]); }
        add('Central cross concave foot · E01B', S, loft(foot), TR(xc, 0, 0), DRAWN);
        const octo = (w, [y0, y1]) => { const s = new T.Shape(ring(w, CH).map(([a, b]) => new T.Vector2(a, b)));
          return [new T.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false }), place(RX(-Math.PI / 2), TR(xc, y0, 0))]; };
        for (const [w, y] of [[.197, [22.5721, 22.6058]], [.224, [22.6058, 22.653]], [.1834, [22.653, 22.6935]], [.157, [22.6935, 22.734]]]) {
          const [g, m] = octo(w, y); add('Central cross foot block · E01B', S, g, m, DRAWN);
        }
        // Gablets: outer rake extended to the foot base (±0.213), standing out to 0.27 from the axis on
        // each face, with the drawn inner triangle (±0.158 to +22.572) raised 15 mm on the front.
        const gab = (h, top) => new T.Shape([new T.Vector2(-h, 22.364), new T.Vector2(h, 22.364), new T.Vector2(0, top)]);
        for (const r of [0, Math.PI / 2]) add('Central cross foot gablet · E01B', S, new T.ExtrudeGeometry(gab(.213, 22.6446), { depth: .54, bevelEnabled: false }), place(TR(0, 0, -.27), RY(r + Math.PI / 2), TR(xc, 0, 0)), DRAWN);
        for (const r of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) add('Central cross foot gablet · E01B', S, new T.ExtrudeGeometry(gab(.158, 22.572), { depth: .015, bevelEnabled: false }), place(TR(0, 0, .27), RY(r - Math.PI / 2), TR(xc, 0, 0)), DRAWN);
      }
      add('Central cross disc', S, new T.SphereGeometry(.213, 20, 14), TR(4.40, AE.cross.ball, 0));
      const c0 = AE.cross.ball + .213, c1 = AE.cross.top, arm = 24.10;
      block('Central cross', crossMaterial, [4.34, 4.46], [c0, c1 - .1], [-.055, .055], DRAWN);
      block('Central cross arm', crossMaterial, [4.34, 4.46], [arm - .055, arm + .055], [-.48, .48], DRAWN);
      // Trefoil ends, as drawn.
      for (const [y, z] of [[c1 - .105, 0], [arm, -.5], [arm, .5]]) {
        const dir = z === 0 ? [0, 1] : [Math.sign(z), 0];
        for (const [u, v] of [[0, .05], [-.06, -.01], [.06, -.01]]) {
          const dz = dir[0] ? dir[0] * v : u, dy = dir[0] ? u : v;
          add('Central cross trefoil end', crossMaterial, new T.SphereGeometry(.055, 10, 8), place(SC(1, 1, 1), TR(4.40, y + dy, z + dz)), DRAWN);
        }
      }
      // Aedicule piers with their own pinnacles.
      both(s => {
        const zc = s * AE.pier.z, hw = AE.pier.half, x0 = AE.front;
        block('Central aedicule pier base', S, [x0 - .1, 4.80], [E[1], 16.0], [zc - hw - .1, zc + hw + .1]);
        block('Central aedicule pier base die', W, [x0 - .04, 4.75], [16.0, 16.30], [zc - hw - .04, zc + hw + .04]);
        add('Central aedicule pier torus moulding', S, new T.CylinderGeometry(.06, .06, hw * 2 + .14, 12), place(RX(Math.PI / 2), TR(x0 - .05, 16.38, zc)));
        block('Central aedicule pier torus moulding', S, [x0 - .08, 4.75], [16.30, 16.45], [zc - hw - .07, zc + hw + .07]);
        block('Central aedicule pier shaft', W, [x0, 4.713], [16.45, 20.35], [zc - hw, zc + hw]);
        flutedPanel('Central aedicule pier fluted panel', zc, .2225, [16.50, 20.273], [16.60, 20.173], x0);
        // E01B capital traced (C49F71–C4A15A) on a bell and abacus; relief depth is a CONCEPT.
        block('Central aedicule pier capital', S, [x0, 4.713], [20.35, 20.62], [zc - .36, zc + .36]);
        block('Central aedicule pier capital abacus', S, [x0 - .06, 4.75], [20.62, 20.65], [zc - .42, zc + .42]);
        add('Central aedicule pier capital foliage · E01B', ACCENT, capitalGeo, facing(x0 - crestStroke.leafStroke - .002, -.04, zc),
          'E01B TRACED CAPITAL / RELIEF CONCEPT');
        const [b0, b1] = [zc - s * .58, zc + s * .50].sort((m, n) => m - n);
        block('Central aedicule pier entablature block', S, [x0 - .1, 4.85], [20.65, 21.05], [b0, b1]);
        block('Central aedicule pier entablature cap', S, [x0 - .14, 4.89], [20.97, 21.05], [b0 - .04, b1 + .04]);
        crown('Central aedicule pier crown', 4.25, zc, 21.05);
        // Concave spur from the pier pinnacle up to the aedicule pier (arc centre ±3.404, +18.866, r 1.317–1.417).
        const spur = new T.Shape(), cz = s * 3.404, cy = 18.866, rr = 1.367;
        spur.moveTo(s * 2.55, E[1]);
        for (let i = 0; i <= 12; i++) { const z = 2.55 - (2.55 - 2.04) * i / 12, dz = 3.404 - z; spur.lineTo(s * z, cy - Math.sqrt(Math.max(0, rr * rr - dz * dz))); }
        spur.lineTo(s * 1.98, 18.96); spur.lineTo(s * 1.98, E[1]); spur.lineTo(s * 2.55, E[1]);
        slab('Central aedicule scroll spur', W, spur, [4.273, 4.493]);
        add('Central aedicule scroll spur moulding', S, K.stem(Array.from({ length: 7 }, (_, i) => { const z = 2.55 - (2.55 - 2.02) * i / 6, dz = 3.404 - z; return [4.26, cy - Math.sqrt(Math.max(0, rr * rr - dz * dz)) + .03, s * z]; }), .05, .04, 12, 6), null, CARVED);
        add('Central aedicule scroll spur volute', ACCENT, K.stem(K.scroll(0, 0, .14, 1.2, 0, 1), .04, .015, 10, 5), facing(4.25, 17.86, s * 2.50, SC(-s, 1, 1)), CARVED);
      });
    }

    // ---- Entrance steps between the towers (spec.ground.steps, 1 Nov 2026) ----
    if (building) {
      const FP = spec.entrance.fanPad;
      for (const s of [-1, 1]) {
        const pad = new T.Mesh(new T.BoxGeometry(2 * FP.half, FP.y[1] - FP.y[0], FP.z[1] - FP.z[0]), W);
        pad.name = 'Wall fan backing pad · axis 2′ · proposal'; pad.userData = { status: 'PROPOSAL / ENGINEERING HOLD', source: 'Owner review 1 Nov 2026; fan moved clear of the axis-2 door wall' };
        pad.position.set(FP.x, (FP.y[0] + FP.y[1]) / 2, s * (FP.z[0] + FP.z[1]) / 2); pad.castShadow = pad.receiveShadow = true; building.add(pad);
      }
      const ST = spec.ground.steps, old = [];
      building.traverse(o => { if (o.isMesh && o.name.startsWith('Entrance threshold step')) old.push(o); });
      const parent = old[0]?.parent, floorMat = old[0]?.material;
      for (const o of old) { o.removeFromParent(); o.geometry.dispose(); }
      if (parent) ST.risers.forEach((x, i) => {
        const top = ST.landing + ST.rise * (i + 1), step = new T.Mesh(new T.BoxGeometry(ST.back - x, top - ST.landing, 2 * ST.half), floorMat);
        step.name = 'Entrance step · CAD section A-A'; step.userData = { status: DRAWN, source: 'Section A-A D7E712–D7E716; plan P05' };
        step.position.set((x + ST.back) / 2, (ST.landing + top) / 2, 0); step.castShadow = step.receiveShadow = true; parent.add(step);
      });
    }

    // ---- Doors on the rear pier line (25 Oct 2026) ----
    if (building) {
      const EN = spec.entrance, dx = EN.wall[0] + (EN.wall[1] - EN.wall[0]) * .45 - EN.front;
      building.updateMatrixWorld(true);
      const moved = [], fans = [];
      // Fanlights, transoms and radial bars of the three doorways, and the leaves of both joinery states.
      // Since 8 Nov 2026 the fanlights hold the Marian door reliefs (marian-art.js, realism.js).
      facade.traverse(o => { if (o.isMesh && /^(Entrance door coloured oval|Entrance door relief lunette( · inside face)?|Entrance transom|Fanlight radial bar|Fanlight spring bar)$/.test(o.name)) moved.push(o); });
      facade.traverse(o => { if (o.isMesh && /^Entrance door (coloured oval|relief lunette)$/.test(o.name)) fans.push(new T.Box3().setFromObject(o)); });
      building.traverse(o => { if (/^Entrance joinery · /.test(o.name)) for (const c of o.children) { const p = c.getWorldPosition(new T.Vector3()); if (p.x < 3.2 && Math.abs(p.z) < 7.2) moved.push(c); } });
      // The side doorways also shift 0.135 m toward the axis to the P05 jambs (|Z| 4.275–6.425;
      // the front arches had them at 4.41–6.55). EN.sideShift is that inward move.
      const dz = z => Math.abs(z) > 3 ? -Math.sign(z) * EN.sideShift : 0;
      for (const o of moved) { const p = o.getWorldPosition(new T.Vector3()); p.x += dx; p.z += dz(p.z); o.parent.worldToLocal(p); o.position.copy(p); }
      for (const b of fans) { const s = dz((b.min.z + b.max.z) / 2); b.min.z += s; b.max.z += s; }
      // The door wall, with an opening under each fanlight (straight jambs to the spring, then the
      // arch). Built as solid piers between the doorways and a head piece over each arch, without
      // holes, so the triangulation cannot drop a doorway.
      const openings = fans.map(b => { const zc = (b.min.z + b.max.z) / 2, half = (b.max.z - b.min.z) / 2, spring = b.min.y, rise = b.max.y - b.min.y; return { zc, half, spring, rise }; }).sort((a, b) => a.zc - b.zc);
      const rectZ = (z0, z1, y0, y1) => new T.Shape([new T.Vector2(z0, y0), new T.Vector2(z1, y0), new T.Vector2(z1, y1), new T.Vector2(z0, y1)]);
      let z = -EN.half;
      for (const o of openings) { slab('Entrance door wall · rear pier line', W, rectZ(z, o.zc - o.half, -.1, EN.top), EN.wall, DRAWN); z = o.zc + o.half; }
      slab('Entrance door wall · rear pier line', W, rectZ(z, EN.half, -.1, EN.top), EN.wall, DRAWN);
      for (const o of openings) {
        const head = new T.Shape(); head.moveTo(o.zc - o.half, o.spring);
        for (let i = 0; i <= 16; i++) { const a = Math.PI - Math.PI * i / 16; head.lineTo(o.zc + Math.cos(a) * o.half, o.spring + Math.sin(a) * o.rise); }
        head.lineTo(o.zc + o.half, EN.top); head.lineTo(o.zc - o.half, EN.top); head.lineTo(o.zc - o.half, o.spring);
        slab('Entrance door wall · rear pier line', W, head, EN.wall, DRAWN);
      }
      for (const o of openings) {
        const ring = new T.Shape(), r = .12, pts = [];
        for (let i = 0; i <= 16; i++) { const a = Math.PI - Math.PI * i / 16; pts.push([o.zc + Math.cos(a) * (o.half + r), o.spring + Math.sin(a) * (o.rise + r)]); }
        ring.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(([u, v]) => ring.lineTo(u, v));
        for (let i = 16; i >= 0; i--) { const a = Math.PI - Math.PI * i / 16; ring.lineTo(o.zc + Math.cos(a) * o.half, o.spring + Math.sin(a) * o.rise); }
        slab('Entrance door wall arch moulding', S, ring, [EN.wall[0] - .05, EN.wall[0]], DRAWN);
        for (const e of [-1, 1]) block('Entrance door wall jamb moulding', S, [EN.wall[0] - .05, EN.wall[0]], [0, o.spring], [o.zc + e * (o.half + .06) - .06, o.zc + e * (o.half + .06) + .06]);
      }
      spec.entrance.openings = openings.map(o => ({ z0: o.zc - o.half, z1: o.zc + o.half, spring: o.spring, y1: o.spring + o.rise }));
      spec.entrance.moved = moved.length;
    }

    // ---- Meshes ----
    // Shared corners are welded into an index, as in the bundle's own geometry, so the display
    // batches keep their memory saving.
    const indexed = g => {
      const pos = g.attributes.position.array, nor = g.attributes.normal.array, uv = g.attributes.uv.array, n = pos.length / 3;
      const seen = new Map(), index = new Uint32Array(n), P = [], Nn = [], U = [];
      for (let i = 0; i < n; i++) {
        const key = [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2], uv[i * 2], uv[i * 2 + 1]].map(v => Math.round(v * 1e5)).join();
        let k = seen.get(key);
        if (k === undefined) { k = P.length / 3; seen.set(key, k); P.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]); Nn.push(nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2]); U.push(uv[i * 2], uv[i * 2 + 1]); }
        index[i] = k;
      }
      const out = new T.BufferGeometry();
      out.setAttribute('position', new T.Float32BufferAttribute(P, 3)); out.setAttribute('normal', new T.Float32BufferAttribute(Nn, 3)); out.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
      out.setIndex(new T.BufferAttribute(index, 1)); g.dispose();
      return out;
    };
    let meshes = 0, triangles = 0;
    for (const { name, material, status, parts } of bins.values()) {
      const geometry = indexed(merge(parts));
      const mesh = new T.Mesh(geometry, material);
      mesh.name = name; mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.userData = { status, source: SOURCE };
      root.add(mesh);
      meshes++; triangles += geometry.index.count / 3;
    }
    root.userData.meshCount = meshes; root.userData.triangles = triangles; root.userData.removedBundleMeshes = remove.length;
    root.userData.levels = { plinthTop: L.top[1], entablatureTop: E[1], centralArchSpring: A.y, sideNicheSpring: N.spring, centralNicheSpring: AN.spring, crossTop: AE.cross.top };
    data?.assumptions?.push('The central facade above +8.45 m follows the church’s CAD file of 23 October 2026 (DWG sheet 1, E01B; plans at +10.128 and +15.840 m): upper storey with a triple window and rose, side niches with pedestals, fleur-de-lis cresting, pinnacled piers and a niche aedicule with a cross on a disc to +24.648 m. Faces and levels are traced; moulding profiles and carving are illustrative.');
    window.CHURCH_FACADE.stats = { meshes, triangles: Math.round(triangles), removed: remove.length };
  }
})();
