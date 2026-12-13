/* Façade grandeur, design excellence stage 4 (20 November 2026). See docs/design-excellence.md.
 *
 * CONCEPT · In development · Not for construction. The owner found the front of the church
 * (towers and façade) still too flat. Two display measures live here; the depth measures (portal
 * orders, carving relief, cornice projection, tower openings) are in facade.js, towers.js and
 * exterior-ornament.js, each kept to the traced outlines.
 *   1. A fixed raking sun and outdoor fill for the whole scene. The nave
 *      receives a separate reflected-daylight term on its interior surfaces.
 *   2. Tone hierarchy. Carved work, arch orders, mouldings and pinnacle crowns (the accent and
 *      cap finishes) take a slightly warmer, deeper stone than the pale wall, so structure and
 *      ornament separate at courtyard distance. The owner's stone-grey wall stays as it is.
 * `?grandeur=off` restores both for comparison.
 */
(() => {
  'use strict';
  const spec = {
    revision: '2026-12-13-stone-relief',
    status: 'CONCEPT · design excellence stage 4 · display only',
    exterior: { hemisphere: .5, fill: .1, sun: 3.5, environment: .45,
      // Late-morning sun high in the south-east (bearing 150°, elevation 40°) rakes across the east front.
      sunFrom: [-0.383, 0.643, -0.663] },
    interiorDayBounce: .48,
    tones: { darkTrim: '#a79070', cap: '#bdb4a2', recess: '#1e1712' },
    archivolt: { outer: 1.80, step: .07, wall: 2.21 }
  };
  let ctx, eveningSun, daylightSun;

  function prepare(c) {
    const off = new URLSearchParams(globalThis.location?.search || '').get('grandeur') === 'off';
    window.CHURCH_FACADE_GRANDEUR.enabled = !off;
    if (off) return;
    ctx = c;
    const { mat, palettes } = c;
    const tint = (m, colour) => {
      if (!m) return;
      m.color.set(colour); m.userData.facadeGrandeur = spec.revision; m.needsUpdate = true;
      const p = palettes?.get(m); if (p) p.color = m.color.clone();
    };
    tint(mat.darkTrim, spec.tones.darkTrim);
    tint(mat.cap, spec.tones.cap);
    if (mat.recess) mat.recess.color.set(spec.tones.recess);
    archivolts(c);
    window.CHURCH_EXTERIOR_RELIEF?.prepare(c);
    if (c.sun) {
      const target = c.sun.target.position;
      eveningSun = c.sun.position.clone();
      daylightSun = eveningSun.clone().fromArray(spec.exterior.sunFrom).normalize()
        .multiplyScalar(eveningSun.distanceTo(target)).add(target);
    }
  }

  // Second pass, 20 Nov 2026: stepped archivolt orders at the three entrance arches. The bundle's
  // four continuous mouldings per arch stood almost flush and inverted (inner ring forward). Their
  // elevation outlines and the clear opening are kept; the rolled profiles still step back: the outer order
  // stands forward at X 1.80 and each inner order steps 70 mm deeper, all reaching the wall face.
  function archivolts({ THREE: T, building }) {
    const A = spec.archivolt, groups = new Map(), box = new T.Box3();
    building.updateMatrixWorld(true);
    building.traverse(o => {
      if (!o.isMesh || o.name !== 'Continuous curved arch moulding') return;
      box.setFromObject(o);
      if (box.max.x > 3 || box.min.x < 1.5) return;
      const key = Math.round((box.min.z + box.max.z) / 2 * 10);
      (groups.get(key) || groups.set(key, []).get(key)).push({ o, w: box.max.z - box.min.z, centre: (box.min.z + box.max.z) / 2, bottom: box.min.y, top: box.max.y });
    });
    let rings = 0;
    for (const list of groups.values()) {
      list.sort((a, b) => a.w - b.w);
      list.forEach((r, i) => {
        const front = A.outer + A.step * (list.length - 1 - i), back = A.wall;
        // Recover the original ellipse from its two jamb feet and spring. The
        // centre and side entrances have different spans AND different rises.
        const m = r.o.matrixWorld, v = new T.Vector3(), p = r.o.geometry.attributes.position;
        let spring = r.bottom, radius = r.w / 2;
        for (let k = 0; k < p.count; k++) {
          v.fromBufferAttribute(p, k).applyMatrix4(m);
          const offset = Math.abs(v.z - r.centre);
          if (Math.abs(v.y - r.bottom) < 1e-5) radius = Math.min(radius, offset);
          if (Math.abs(offset - r.w / 2) < 1e-5) spring = Math.max(spring, v.y);
        }
        const width = r.w / 2 - radius;
        const g = window.CHURCH_EXTERIOR_ORNAMENT.archOrder(T, {
          radius, rise: r.top - spring - width, width, leg: spring - r.bottom, depth: back - front
        }).rotateY(-Math.PI / 2).translate(back, spring, r.centre).applyMatrix4(m.clone().invert());
        g.computeBoundingBox(); g.computeBoundingSphere();
        r.o.geometry = g; r.o.userData.archivoltOrder = { order: i + 1, front, back, revision: spec.revision };
        rings++;
      });
    }
    window.CHURCH_FACADE_GRANDEUR.stats.archivoltRings = rings;
  }

  function lighting(mode) {
    if (!ctx?.sun) return 0;
    const { sun, fill, hemisphere, scene } = ctx;
    if (mode === 'evening') {
      sun.position.copy(eveningSun);
      return 0;
    }
    const outdoor = spec.exterior;
    sun.position.copy(daylightSun);
    sun.intensity = outdoor.sun;
    fill.intensity = outdoor.fill;
    hemisphere.intensity = outdoor.hemisphere;
    scene.environmentIntensity = outdoor.environment;
    return spec.interiorDayBounce;
  }

  window.CHURCH_FACADE_GRANDEUR = { spec, prepare, lighting, enabled: false, stats: {} };
})();
