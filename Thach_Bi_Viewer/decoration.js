/* Appearance refinement only. Local, deterministic surface studies for the
 * stone-grey walls, terracotta and red lacquer with gilding. No measured product
 * reflectance, structural section, equipment or analytical input is implied.
 * See docs/decoration-finishes.md for provenance and remaining artwork holds. */
(() => {
  'use strict';
  const revision = '2026-12-13-architectural-finishes';
  window.CHURCH_DECORATION = { revision, prepare };

  // Painted finishes on the existing faces, in model metres. All paths are
  // original display studies. No openings, structural cuts or new fittings.
  function stripe(g, x, y, w, h, colour) {
    g.fillStyle = colour;
    g.fillRect(x, y, w, h);
  }

  function flower(g, x, y, radius, petals, dark, light) {
    g.save(); g.translate(x, y);
    for (let i = 0; i < petals; i++) {
      g.rotate(Math.PI * 2 / petals);
      g.beginPath(); g.ellipse(0, radius * .55, radius * .21, radius * .45, 0, 0, Math.PI * 2);
      g.fillStyle = dark; g.fill();
      g.beginPath(); g.ellipse(radius * .035, radius * .56, radius * .11, radius * .34, .08, 0, Math.PI * 2);
      g.fillStyle = light; g.fill();
    }
    g.beginPath(); g.arc(0, 0, radius * .20, 0, Math.PI * 2); g.fill();
    g.restore();
  }

  // A lotus flanked by two unfurling leaves, repeated at different scales.
  function spray(g, x, y, scale, dark, light) {
    g.save(); g.translate(x, y); g.scale(scale, scale);
    for (const side of [-1, 1]) {
      g.save(); g.scale(side, 1);
      g.beginPath(); g.moveTo(0, 0);
      g.bezierCurveTo(.36, .05, .32, .72, .84, .49);
      g.bezierCurveTo(.56, .47, .85, .28, .52, .28);
      g.bezierCurveTo(.38, .24, .36, -.02, 0, 0);
      g.fillStyle = dark; g.fill();
      g.beginPath(); g.moveTo(.06, .025); g.quadraticCurveTo(.3, .1, .53, .40);
      g.strokeStyle = light; g.lineWidth = .055; g.stroke();
      g.restore();
    }
    for (const a of [-.55, .55, 0]) {
      g.save(); g.rotate(a);
      const h = a === 0 ? 1 : .70;
      g.beginPath(); g.moveTo(0, .12); g.bezierCurveTo(-.22, .52, -.16, h * .81, 0, h);
      g.bezierCurveTo(.16, h * .81, .22, .52, 0, .12);
      g.fillStyle = dark; g.fill();
      g.beginPath(); g.moveTo(0, .26); g.quadraticCurveTo(-.08, .5, -.01, h * .89);
      g.strokeStyle = light; g.lineWidth = .06; g.stroke(); g.restore();
    }
    g.restore();
  }

  // One half of the symmetrical entrance. Keep the wall fittings, water
  // stoups, exit sign and the owner's lunette artwork in front of the paint.
  function entranceStudy(g, openings) {
    const red = '#8a4640', gold = '#daa455', ivory = '#fff9ec';
    for (const o of openings.filter(o => o.z1 > 0)) {
      const c = (o.z0 + o.z1) / 2, r = (o.z1 - o.z0) / 2;
      const spring = o.spring, rise = o.y1 - spring;
      g.save(); g.translate(c, spring);
      // Concentric painted orders and a fine gilt line on a lacquer ground.
      for (const [offset, width, colour] of [
        [.145,.29,'#b69679'], [.136,.26,ivory], [.12,.20,'#94554a'],
        [.12,.154,red], [.19,.023,gold], [.051,.023,gold], [.244,.015,'#c7a578']
      ]) {
        g.beginPath(); g.moveTo(-r-offset, -spring);
        g.ellipse(0, 0, r+offset, rise+offset, 0, Math.PI, 0, true);
        g.lineTo(r+offset, -spring);
        g.strokeStyle=colour; g.lineWidth=width; g.stroke();
      }
      const count = c === 0 ? 24 : 18;
      for (let i=0; i<=count; i++) {
        const a = i * Math.PI / count;
        flower(g, (r+.12)*Math.cos(a), (rise+.12)*Math.sin(a), .053, 6, gold, ivory);
      }
      for (const sign of [-1,1]) {
        const x = sign * (r+.125);
        for (const y of [-spring+.19, -.13]) {
          for (const [dy,w,h,col] of [[0,.34,.18,red],[0,.37,.024,gold],[.15,.37,.023,gold],[.182,.4,.03,red]])
            stripe(g,x-w/2,y+dy,w,h,col);
          flower(g,x,y+.09,.064,8,gold,ivory);
        }
      }
      g.restore();
    }
    // A low panelled dado, interrupted at the doors and below the stoups.
    for (let i=0;i<3;i++) {
      const x = 1.93 + .66*i;
      stripe(g,x,.17,.65,.68,'#ceaf91');
      stripe(g,x+.023,.19,.602,.64,'#f4e9d6');
      stripe(g,x+.064,.234,.52,.548,'#e0c9ac');
      stripe(g,x+.082,.25,.484,.516,'#f6eddc');
      flower(g,x+.325,.51,.124,8,'#c69b66',ivory);
    }
    for (const [y,h,col] of [[.84,.045,'#97664c'],[.885,.034,gold],[.919,.02,'#b18a62']])
      stripe(g,1.83,y,2.16,h,col);
    // Shoulder of the side arch and continuous vine above the cornice.
    spray(g,5.345,5.46,.74,'#c59355','#fff9e4');
    for (const [y,h,col] of [[6.96,.09,'#b08b60'],[7.05,.57,red],[7.08,.026,gold],[7.56,.026,gold],[7.62,.06,'#be9f75']])
      stripe(g,0,y,7.25,h,col);
    for (let i=0;i<9;i++) {
      const x = i*.88;
      spray(g,x,7.14,.38,gold,'#fff0b0');
      flower(g,x+.44,7.32,.103,8,gold,ivory);
    }
  }

  // A single 4.5 m bay and one purlin pitch. Align the borders to the
  // existing three panels, leaving their real alternate bosses exposed.
  function ceilingStudy(g, R, bay) {
    const width = (bay - .4) / R.divisions, cos = 1 / Math.hypot(1, R.slope);
    const h = (R.pitch - R.purlin) / cos, middle = R.pitch / (2*cos);
    g.scale(1, cos);
    for (let i=0; i<R.divisions; i++) {
      const x = .2 + width * (i+.5), w = width-R.fillet.width;
      for (const [inset,colour] of [[0,'#ac8463'],[.025,'#ddc5a4'],[.048,'#fff8e8'],[.075,'#d0a875'],[.092,'#f6ebd4']])
        stripe(g,x-w/2+inset,middle-h/2+inset,w-2*inset,h-2*inset,colour);
      for (const side of [-1,1]) {
        g.save(); g.translate(x+side*(w/2-.13), middle); g.rotate(side*Math.PI/2);
        spray(g,0,0,.152,'#ae7e42','#fff9dc');
        g.restore();
      }
    }
  }

  function prepare({ THREE: T, building, mat, interior, renderer, palettes, data }) {
    const size = 256, anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    // Separate seed: decoration must not change any layout or another generator.
    let seed = 25102026;
    const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
    function map(name, draw, colour = false) {
      const canvas = document.createElement('canvas'); canvas.width = canvas.height = size;
      draw(canvas.getContext('2d'));
      const texture = window.CHURCH_TEXTURES?.create(T, canvas) || new T.CanvasTexture(canvas);
      texture.name = `Decoration study · ${name}`;
      texture.wrapS = texture.wrapT = T.RepeatWrapping;
      texture.colorSpace = colour ? T.SRGBColorSpace : T.NoColorSpace;
      texture.anisotropy = anisotropy;
      return texture;
    }
    function noise(g, base, amplitude) {
      const pixels = g.getImageData(0, 0, size, size);
      for (let i = 0; i < pixels.data.length; i += 4) {
        const value = base + (rand() - .5) * amplitude;
        pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = value;
        pixels.data[i + 3] = 255;
      }
      g.putImageData(pixels, 0, 0);
    }
    // Seamless trowel clouds and fine aggregate, without fake cracks or dirt.
    const mineral = map('mineral plaster microtexture', g => {
      noise(g, 180, 12);
      for (let i = 0; i < 65; i++) {
        const x = rand() * size, y = rand() * size, r = 12 + rand() * 28;
        for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) {
          const fade = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
          fade.addColorStop(0, 'rgba(100,100,100,.045)'); fade.addColorStop(1, 'rgba(100,100,100,0)');
          g.fillStyle = fade; g.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
        }
      }
    });
    const stoneRoughness = map('honed stone roughness', g => noise(g, 218, 14));
    const foil = map('gold leaf surface', g => {
      noise(g, 218, 22);
      // Faint leaf overlaps: roughness only, never black painted grid lines.
      g.fillStyle = 'rgb(236,236,236)';
      for (let y = 0; y < size; y += 64) {
        g.fillRect(0, y, size, 1);
        for (let x = (y / 64 % 2) * 32; x < size; x += 64) g.fillRect(x, y, 1, 64);
      }
    });
    const lacquer = map('satin lacquer roughness', g => noise(g, 235, 12));
    const changed = new Set();
    function surface(material, values, tint) {
      if (!material) return;
      if (tint) material.color.set(tint);
      Object.assign(material, values);
      material.userData.decoration = { revision, status: 'CONCEPT · display finish, not measured reflectance' };
      material.needsUpdate = true; changed.add(material);
      // Keep reference / neutral display switching coherent with the new maps.
      const palette = palettes.get(material);
      if (palette) {
        if (tint) palette.color.copy(material.color);
        palette.map = material.map;
        palette.bump = material.bumpMap;
      }
    }
    for (const m of [mat.wall, mat.trim, mat.darkTrim, mat.cap, interior.materials.lining]) {
      surface(m, { bumpMap: mineral, bumpScale: .0012, roughness: .98, roughnessMap: stoneRoughness, envMapIntensity: .3 });
    }
    // The enclosing walls and the mineral-finished column shafts use the same
    // uninterrupted colour in every bay, including the fluted tower piers.
    mat.wall.name = 'Stone-grey mineral finish · walls and supports';
    surface(mat.wall, { map: null, bumpScale: .00035 }, '#c1beb4');
    // Stone trim and cut sandstone have broader bedding than the lime wall.
    // Work in the existing world-projected two-metre repeat, with periodic
    // bands and fine aggregate. Keep the profiles legible at courtyard scale.
    const limestone = map('honed limestone bedding', g => {
      const pixels=g.getImageData(0,0,size,size), d=pixels.data, turn=2*Math.PI/size;
      for(let y=0;y<size;y++)for(let x=0;x<size;x++){
        const a=x*turn,b=y*turn;
        const drift=b+.18*Math.sin(a)+.09*Math.sin(3*a-b);
        const bed=1.6*Math.sin(drift*4)+.8*Math.sin(drift*11+Math.cos(2*a))
          +.5*Math.sin(23*drift+a)+(rand()-.5)*4;
        const i=4*(y*size+x);
        d[i]=249+bed; d[i+1]=248+bed; d[i+2]=246+bed; d[i+3]=255;
      }
      g.putImageData(pixels,0,0);
    },true);
    for (const [material, tint] of [[mat.trim, '#c5c1b7'], [mat.darkTrim, '#bcb9b0'], [mat.cap, '#c8c4b9']]) {
      surface(material, { map: limestone, roughness: .82, bumpScale: .0008, envMapIntensity: .32 }, tint);
    }
    // The six portal leaves need a little more contrast when seen from the courtyard.
    const portalLeafStone = mat.darkTrim.clone();
    portalLeafStone.name = 'Portal leaf relief · grey limestone';
    surface(portalLeafStone, {}, '#9b886b');
    palettes.set(portalLeafStone, { color: portalLeafStone.color.clone(), map: limestone, bump: mineral });
    for (const name of ['Facade arch spandrel leaf · E01B T12', 'Facade carved leaf backs · E01B T12']) {
      const mesh = building.getObjectByName(name);
      if (mesh) mesh.material = portalLeafStone;
    }
    // C/G walls share this finish throughout. Outer walls take cream on the room side.
    const cream = mat.wall.clone();
    cream.name = 'Interior wall paint · pale yellow cream';
    surface(cream, {}, '#f4e4bd');
    palettes.set(cream, { color: cream.color.clone(), map: null, bump: cream.bumpMap });
    function twoSidedPaint(name, inward, stone = mat.wall) {
      const paint = stone.clone();
      paint.name = name;
      const base = paint.color.clone();
      const ratio = cream.color.clone();
      ratio.r /= base.r; ratio.g /= base.g; ratio.b /= base.b;
      paint.onBeforeCompile = shader => {
        shader.uniforms.wallCreamRatio = { value: ratio };
        shader.fragmentShader = 'uniform vec3 wallCreamRatio;\n' + shader.fragmentShader;
        shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
           vec3 wallNormal = transformNormalByInverseViewMatrix(normal, viewMatrix);
           vec3 wallPoint = cameraPosition - (vec4(vViewPosition, 0.0) * viewMatrix).xyz;
           if (${inward} && distance(diffuse, vec3(${base.r}, ${base.g}, ${base.b})) < 0.001) diffuseColor.rgb *= wallCreamRatio;`);
      };
      paint.customProgramCacheKey = () => name;
      palettes.set(paint, { color: paint.color.clone(), map: paint.map, bump: paint.bumpMap });
      return paint;
    }
    const entrancePaint = twoSidedPaint('Entrance · cream nave face', 'wallNormal.x > 0.5');
    const sidePaint = twoSidedPaint('Side walls · cream room face', 'wallNormal.z * sign(wallPoint.z) < -0.5');
    const wingReturnPaint = twoSidedPaint('Wing returns · cream room face', 'wallNormal.x * sign(wallPoint.x - 40.575) < -0.5');
    const rearPaint = twoSidedPaint('Rear wall · cream room face', 'wallNormal.x < -0.5');
    // One mipmapped colour layer per surface. Project in model coordinates to
    // bridge separate piers and arch heads, without overlays or new draw calls.
    // Neutral mode removes the base bump map and the matching painted layer.
    const studies = {};
    function project(material, name, pixels, metres, draw, condition, coords, repeat = false) {
      const canvas = document.createElement('canvas');
      [canvas.width, canvas.height] = pixels;
      const g = canvas.getContext('2d');
      g.setTransform(canvas.width/metres[0], 0, 0, -canvas.height/metres[1], 0, canvas.height);
      stripe(g, 0, 0, ...metres, '#ffffff');
      draw(g);
      const texture = window.CHURCH_TEXTURES?.create(T, canvas) || new T.CanvasTexture(canvas);
      texture.name = 'Decoration study · ' + name;
      texture.colorSpace = T.SRGBColorSpace;
      texture.anisotropy = anisotropy;
      if (repeat) texture.wrapS = texture.wrapT = T.RepeatWrapping;
      studies[name] = pixels;
      const previous = material.onBeforeCompile, key = material.customProgramCacheKey();
      material.customProgramCacheKey = () => key + '|' + name;
      material.onBeforeCompile = function (shader, renderer) {
        previous.call(this, shader, renderer);
        shader.uniforms.finishStudy = { value: texture };
        const anchor = '#include <normal_fragment_maps>';
        shader.fragmentShader = 'uniform sampler2D finishStudy;\n' + shader.fragmentShader.replace(anchor,
          `${anchor}
           #ifdef USE_BUMPMAP
             vec3 pFinish = cameraPosition - (vec4(vViewPosition, 0.0) * viewMatrix).xyz;
             vec3 nFinish = transformNormalByInverseViewMatrix(normal, viewMatrix);
             if (${condition}) diffuseColor.rgb *= texture2D(finishStudy, (${coords}) / vec2(${metres.join(',')})).rgb;
           #endif`);
      };
    }
    const entrance = window.CHURCH_FACADE?.spec.entrance;
    if (entrance?.openings) {
      project(entrancePaint, 'entrance', [1024,1152], [entrance.half,8.5], g => entranceStudy(g, entrance.openings),
        `nFinish.x > 0.9 && pFinish.x > ${entrance.wall[1]-.01}`, 'vec2(abs(pFinish.z), pFinish.y)');
    }
    // Small shaded stone fields behind the existing traced roses. Both backs
    // stay solid. The painted borders finish inside the modelled outer rings.
    const rear = window.CHURCH_ROOFLINE?.spec.rear;
    const frontRose = building.getObjectByName('Central rose rosette');
    const rose = window.CHURCH_FACADE?.spec.central.rose;
    function roseField(material, name, y, radius, face) {
      const side = radius*2;
      project(material, name, [256,256], [side,side], g => {
        const bg=g.createRadialGradient(radius,radius,0,radius,radius,radius);
        bg.addColorStop(0,'#67777b'); bg.addColorStop(.75,'#465962');
        bg.addColorStop(.94,'#36444d'); bg.addColorStop(1,'#caba98');
        g.beginPath(); g.arc(radius,radius,radius,0,2*Math.PI); g.fillStyle=bg; g.fill();
      }, `${face} && abs(pFinish.z)<${radius} && abs(pFinish.y-${y})<${radius}`,
      `vec2(pFinish.z+${radius},pFinish.y-${y}+${radius})`);
    }
    if (rear) roseField(rearPaint, 'rear rose', rear.rose[1], rear.roseRings[1],
      `nFinish.x > 0.9 && pFinish.x > ${rear.face-.02}`);
    if (frontRose && rose) {
      const slate = mat.wall.clone();
      slate.name = 'Central rose · slate stone ground';
      palettes.set(slate, {color:slate.color.clone(), map:slate.map, bump:slate.bumpMap});
      roseField(slate, 'central rose', rose.y, rose.rings[1][0], 'nFinish.x < -0.9');
      frontRose.material = slate;
    }
    // A soft, cool reflection on the five opaque window backs. The original
    // stained heads, muntins and timber remain separate and the wall is closed.
    const pane = building.getObjectByName('Rear fixed window glazing')?.material;
    if (pane) {
      const sky = map('courtyard reflection', g => {
        const gradient = g.createLinearGradient(0,0,0,size);
        for (const [offset,colour] of [[0,'#456170'],[.42,'#8da3ab'],[.62,'#abb6b6'],[.74,'#647372'],[1,'#534e45']])
          gradient.addColorStop(offset,colour);
        stripe(g,0,0,size,size,gradient);
      },true);
      surface(pane, {map:sky,roughness:.21,metalness:.26}, '#d0d7da');
      palettes.set(pane, {color:pane.color.clone(),map:sky,bump:null});
    }
    const finish = window.CHURCH_INTERIOR_FINISH?.spec;
    if (finish && interior.materials.lining) {
      const R = finish.ceiling, axes = data.longitudinal;
      const start = axes[finish.bays[0][0]], end = axes[finish.bays.at(-1)[1]], bay = axes[finish.bays[0][1]] - start;
      project(interior.materials.lining, 'ceiling', [1024,160], [bay,R.pitch], g => ceilingStudy(g, R, bay),
        `pFinish.x >= ${start} && pFinish.x <= ${end} && abs(pFinish.z) >= ${R.first} && abs(pFinish.z) < ${R.first + R.strips*R.pitch}`,
        `vec2(pFinish.x - ${start}, abs(pFinish.z) - ${R.first})`, true);
    }
    // B/H piers wrap the outer wall. Carry cream around their passage-side
    // returns and relief, up to the axis where the exterior stone resumes.
    const passage = `abs(wallPoint.z) < ${Math.abs(data.transverse.B)}`;
    const porchPier = twoSidedPaint('Arcade · cream passage face', passage);
    const porchTrim = twoSidedPaint('Arcade mouldings · cream passage face', passage, mat.trim);

    // Square section with small eased steps, like the E02 outer pedestal.
    // Profile pairs are [level above nave datum, half-width] in metres.
    const K = window.CHURCH_CARVING.create(T);
    function squareMoulding(profile) {
      const section = profile.map(([y, half]) => [half * Math.SQRT2, y]);
      const geometry = K.turned(section, 4).rotateY(Math.PI / 4).toNonIndexed();
      geometry.computeVertexNormals(); // crisp square corners at the four mitres
      return geometry;
    }
    const floor = data.levels.veranda;
    const baseTop = .6, baseHalf = .42, die = .356;
    const body = squareMoulding([
      [floor, 0], [floor, baseHalf], [floor + .09, baseHalf], [floor + .115, .398],
      [.045, .398], [.066, .382], [.085, .382], [.104, die],
      [.465, die], [.48, .371], [.496, .377], [.514, .377],
      [.53, .363], [.545, .34], [.566, .323], [baseTop, .323], [baseTop, 0]
    ]);
    const flower = K.bloom({ r: .085, petals: 6, rings: 1, seg: 4 });
    const carvedBase = K.merge([[body, null], ...[-1, 1].map(side => [flower,
      K.place(K.SC(1, 1, .42), K.RY(side < 0 ? Math.PI : 0), K.TR(0, .285, side * die))])]);
    building.traverse(o => {
      if (!o.isMesh) return;
      // Use the existing sandstone batch on raised sprays and recessed beds.
      // Keep the field, shaft, inner arcade returns and moulded rims pale.
      if (o.material === mat.trim &&
          /^(Facade niche crest ·|Porch spandrel carving ·|Porch outer colonnette carving ·|Rear bay corner leaf ·|Rear centre-arch (capitals|spandrel leaf) ·)|fluted (panel|field) bed$/.test(o.name)) {
        o.material = mat.darkTrim;
        return;
      }
      if (o.name === 'Side column base') {
        o.geometry = carvedBase;
        o.position.y = 0;
        o.material = cream;
        return;
      }
      if (o.parent.name.startsWith('Inner wall ')) {
        if (o.name === 'Column base') {
          // The little door responds formerly stopped above even the nave datum.
          // Fit the plain moulded profile within each jamb's width and top.
          o.geometry.computeBoundingBox();
          const bounds = o.geometry.boundingBox;
          const top = o.position.y + bounds.max.y;
          const size = bounds.getSize(new T.Vector3());
          o.geometry = body;
          o.scale.set(size.x / (2 * baseHalf), (top - floor) / (baseTop - floor), size.z / (2 * baseHalf));
          o.position.y = floor * (1 - o.scale.y);
        }
        // Includes the arch mouldings, jambs, sill and door head in this bay.
        if ([mat.wall, mat.trim, mat.darkTrim].includes(o.material)) o.material = cream;
      }
      if (/^(Porch cross arch |Porch arch moulding|Porch roof slab |Porch outer opening inner band|Side-bay end wall)/.test(o.name)) {
        o.material = cream;
        return;
      }
      if (/^(Porch column · E02 pier|Porch entablature ·|Porch outer sill$)/.test(o.name) ||
          (o.name === 'Porch rose window frame' && o.material === mat.trim)) {
        o.material = o.material === mat.wall ? porchPier : porchTrim;
        return;
      }
      if (o.material !== mat.wall) return;
      if (/^(Side column —|Sanctuary back wall|Sanctuary arch spandrel)/.test(o.name)) o.material = cream;
      else if (o.name.startsWith('Porch outer wall ·')) o.material = porchPier;
      else if (o.name.startsWith('Entrance door wall')) o.material = entrancePaint;
      else if (/^(Outer arcade wall with arched openings|Side gable wall · CAD)/.test(o.name)) o.material = sidePaint;
      else if (o.name === 'Side-gable return wall') o.material = wingReturnPaint;
      else if (o.name === 'Rear gable wall · CAD silhouette' || o.name === 'Ornate opposite-end gable') o.material = rearPaint;
    });
    for (const m of [mat.floor, interior.materials.whiteStone, interior.materials.stone]) {
      // The tile/vein colour remains; the old 7–10 mm bump exaggerated polished stone.
      surface(m, { roughness: .52, roughnessMap: stoneRoughness, bumpScale: .0008, envMapIntensity: .38 });
    }
    surface(mat.roof, { roughness: .9, envMapIntensity: .22 });
    const materials = new Set();
    building.traverse(o => { if (o.isMesh) for (const m of Array.isArray(o.material) ? o.material : [o.material]) materials.add(m); });
    for (const m of materials) {
      if (/^(Sanctuary · (carved gilding|gilded vault boarding)|Stations · gilded frame)$/.test(m.name)) {
        surface(m, { roughnessMap: foil, roughness: .48, envMapIntensity: .48 });
      } else if (/^Sanctuary · gilded (scrollwork on lacquer|relief)$/.test(m.name)) {
        // Retain the separate lacquer/metal channel masks and the drawn motif.
        // Bump affects shading only; carved geometry continues to carry relief.
        surface(m, { bumpScale: .003, envMapIntensity: .48 });
      } else if (m.name === 'Sanctuary · oxblood lacquer') {
        surface(m, { roughness: .36, roughnessMap: lacquer, clearcoat: .42, clearcoatRoughness: .28, envMapIntensity: .42 });
      } else if (m.name === 'Sanctuary · carved lacquered timber' || m.name === 'Stations · red lacquer ground') {
        surface(m, { roughnessMap: lacquer, roughness: .5, envMapIntensity: .35 });
      }
    }
    // The drawn roof timbers share the column lacquer; preserve that coordinated
    // finish while leaving the simulator's saved natural timber palette intact.
    surface(interior.materials.timber, { roughness: .36, envMapIntensity: .42 });
    const record = { revision, status: 'CONCEPT', materials: changed.size, newEquipment: 0, newRoutes: 0,
      source: 'Approved project concepts; docs/decoration-finishes.md', textureSize: size, studies };
    building.userData.decoration = record;
    data.decoration = record;
    data.assumptions.push('Decoration surface study: continuous warm grey stone-coloured walls, mineral plaster, honed stone, satin red lacquer and gold-leaf roughness. The shared C/G walls and grounded, moulded veranda pedestals use the nave cream. Profiles and colours are visual concepts. Equipment, routes and engineering holds are unchanged.');
    window.CHURCH_DECORATION.stats = record;
  }
})();
