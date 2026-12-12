/* Two wide seating blocks or four short-bench blocks. Columns stay on source grids. */
(() => {
  'use strict';
  let context, mode = 4;
  const groups = {}, display = {};
  window.CHURCH_PLANNING = { prepare, bindBatches, setLayout, state };

  function prepare(ctx) {
    context = ctx;
    const { THREE, building, interior, data } = ctx;
    const shortPews = interior.group.getObjectByName('Proposed pews and kneelers — clear aisles');
    groups[4] = shortPews;
    building.add(shortPews);
    shortPews.userData = {seatingOption:4,active:true,status:'CONCEPT FURNITURE'};
    for (const pew of shortPews.children) {
      pew.userData.seatingLayout = 4;
      pew.userData.seatingBlock = Math.abs(pew.position.z)>4 ? 'outer' : 'central';
    }
    for (const collider of interior.colliders) if (collider.kind === 'pew') {
      collider.seatingLayout = 4;
      collider.active = true;
    }
    const longPews = groups[2] = new THREE.Group();
    longPews.name = 'Two wide seating blocks — long benches';
    longPews.userData = {seatingOption:2,active:false,status:'CONCEPT FURNITURE'};
    building.add(longPews);
    // Long benches cross D/E. Rows fit between bases and avoid doorway cross aisles.
    const rowXs = [8.75];
    const columnXs = ['3','4','5','6','7','8','9','10','11'].map(key=>data.longitudinal[key]);
    for (const axis of ['3','4','5','6','7']) for (const offset of [1,2.13,3.26]) {
      rowXs.push(Number((data.longitudinal[axis]+offset).toFixed(3)));
    }
    let rowIndex = 0;
    for (const x of rowXs) {
      if ([16.725,34.725].some(door=>x+.65>door-1.2 && x-.35<door+1.2)) continue;
      if (columnXs.some(col=>x+.615>col-.41-.19 && x-.35<col+.41+.19)) continue;
      for (const side of [-1,1]) {
        const pew = interior.createPew(x,side*3.625,4.65,rowIndex,side<0?'long B':'long H');
        pew.userData.seatingLayout = 2;
        pew.userData.seatingBlock = 'long';
        longPews.add(pew);
        const collider = interior.colliders[interior.colliders.length-1];
        collider.seatingLayout = 2;
        collider.active = false;
      }
      rowIndex++;
    }
    // Additional complete rows in the requested drawing bays, in both layouts.
    // Door-bay rows flank a 1.20 m crossing; do not silently fill the door route.
    // Bay 8–9 keeps only the row behind the crossing: the row in front of it
    // (x 35.79) stood too close to the sanctuary steps and is removed.
    const additions = [
      {bay:'2–3',xs:[7.62]},
      {bay:'4–5',xs:[15.61,17.79]},
      {bay:'8–9',xs:[33.61]}
    ];
    const crossAisles = ['4','8'].map(axis=>({bay:axis==='4'?'4–5':'8–9',minX:data.longitudinal[axis]+1.75,maxX:data.longitudinal[axis]+2.95,widthM:1.2}));
    for (const layout of [2,4]) {
      let index = new Set(groups[layout].children.map(pew=>pew.position.x)).size;
      for (const addition of additions) for (const x of addition.xs) {
        for (const side of [-1,1]) {
          const blocks = layout===2 ? [[3.625,4.65,'long']] : [[2.15,1.86,'central'],[5.985,1.73,'outer']];
          for (const [z,length,block] of blocks) {
            const pew = interior.createPew(x,side*z,length,index,`${block} ${side<0?'B':'H'}, added bay ${addition.bay}`);
            Object.assign(pew.userData,{seatingLayout:layout,seatingBlock:block,addedRowBay:addition.bay});
            groups[layout].add(pew);
            Object.assign(interior.colliders[interior.colliders.length-1],{seatingLayout:layout,active:layout===mode});
          }
        }
        index++;
      }
    }
    applyPewColours(interior.materials);
    window.CHURCH_DISPLAY_FINISH?.prepareContacts(building);
    interior.setSeatingLayout = setLayout;
    interior.seatingState = state;
    data.seatingStudy = {status:'Concept layouts; not approved occupancy',layouts:[2,4],selected:4,longBenchLengthM:4.65,longBenchCentreZ:3.625,additions,crossAisles,note:'The entrance-end row at X 6.49 m is removed in both layouts at the owner’s request. One added row remains in bay 2–3, two in 4–5 and one in 8–9. Proposed door-bay crossings are 1.20 m. Kneeler clearance requires a mock-up.'};
    setLayout(4);
  }
  // Register a carved walnut panel to the outside of each shaped end. X and
  // Y below are local millimetres in the existing profile, with Y up. This is
  // colour and shallow relief only. The two brass pieces remain actual meshes.
  function endPanel(g, size, channel) {
    const height = channel === 'height';
    g.save();
    g.setTransform(0, size / 700, size / 1100, 0, size / 22, size / 2);
    g.lineJoin = g.lineCap = 'round';
    const stroke = (path, width, colour, level) => {
      g.strokeStyle = height ? level : colour;
      g.lineWidth = width;
      g.stroke(path);
    };
    function bead(path, w) {
      stroke(path, w + 6, '#321908', '#383838');
      stroke(path, w, '#99613a', '#a9a9a9');
      stroke(path, w * .48, '#be8851', '#dedede');
    }

    // Outer bead follows the shoulder, curving around the original cross.
    const rim = new Path2D('M-277 105 L-277 900 Q-277 980 -172 980 Q-71 980 -68 866 L-48 500 Q-47 451 18 463 L213 506 Q278 519 277 387 L277 105 Z');
    bead(rim, 9);
    const panel = new Path2D('M-248 170 Q-210 170 -210 132 H210 Q210 170 248 170 V395 Q207 395 203 436 Q0 399 -203 436 Q-207 395 -248 395 Z');
    g.fillStyle = height ? '#606060' : 'rgba(37,12,4,.32)';
    g.fill(panel);
    bead(panel, 12);

    // A lotus with a pair of returning tendrils recalls the gilt nave timber,
    // in quieter, burnished wood here below the cross.
    const petal = new Path2D('M0 0 C-29 29 -24 62 0 104 C24 62 29 29 0 0 Z');
    const scroll = new Path2D('M0 205 C62 187 81 197 118 248 C160 308 208 261 197 230 C189 209 162 216 166 236 Q170 247 177 237');
    const leaf = new Path2D('M98 223 C141 190 139 147 202 188 Q167 180 154 207 Q142 231 98 223 Z');
    for (const side of [-1, 1]) {
      g.save(); g.scale(side, 1);
      bead(scroll, 6); bead(leaf, 5);
      g.restore();
    }
    g.translate(0, 226);
    for (const angle of [-1.19, 1.19, -.62, .62, 0]) {
      g.save(); g.rotate(angle);
      g.scale(1, 1.37 - .38 * Math.abs(angle));
      g.fillStyle = height ? '#a0a0a0' : '#995a32';
      g.fill(petal);
      bead(petal, 5);
      stroke(new Path2D('M0 15 Q-6 46 0 77'), 4, '#603617', '#626262');
      g.restore();
    }
    g.restore();
  }

  function panelUV(part) {
    const { normal, position, uv } = part.geometry.attributes;
    const side = Math.sign(part.position.z);
    for (let i = 0; i < uv.count; i++) {
      const x = position.getX(i), y = position.getY(i);
      if (normal.getZ(i) * side > .99) uv.setXY(i, (y + .05) / 1.1, .5 - x / .7);
      // Use the undecorated margin on the back and narrow edges of the board.
      else uv.setXY(i, (y + .05) / 1.1, .045 - x * .11);
    }
  }

  function applyPewColours({ wood, woodInset }) {
    const { stainedTimber: stain, paintTimber } = window.CHURCH_REALISM;
    const body = stain(wood, 'Pews · walnut-brown timber', 'pews', '#9b887a', .60);
    const end = stain(wood, 'Pews · lotus panel in walnut', 'pews', '#ad9783', .54, endPanel);
    end.bumpScale = .003;
    const seat = stain(wood, 'Pews · warm walnut seat and handrail', 'pews', '#a28e81', .59);
    const base = stain(woodInset, 'Pews · shaded walnut supports', 'pews', '#8d7e72', .64);
    for (const group of Object.values(groups)) group.traverse(part => {
      if (!part.isMesh) return;
      const phase = part.parent.position.x * .23 + part.parent.position.z * .31 + part.position.y * .53;
      if (part.name === 'Shaped pew end') {
        paintTimber(part, end);
        panelUV(part);
      } else if (part.material === wood) paintTimber(part, /^(Pew seat|Rounded-profile back rail)$/.test(part.name) ? seat : body, phase);
      if (part.material === woodInset) paintTimber(part, base, phase);
    });
  }
  function bindBatches(batches) {
    for (const layout of [2,4]) display[layout] = batches.get(groups[layout]);
    setLayout(mode);
  }
  function state() {
    const pews = groups[mode].children;
    return {blocks:mode,pewRows:new Set(pews.map(p=>p.position.x)).size,pewCount:pews.length,benchLengthM:mode===2?4.65:null};
  }
  function setLayout(value) {
    if (![2,4].includes(Number(value))) throw new Error('Choose two or four seating blocks.');
    mode = Number(value);
    window.CHURCH_DISPLAY_FINISH?.setSeating(mode);
    for (const layout of [2,4]) {
      groups[layout].visible = layout===mode;
      groups[layout].userData.active = layout===mode;
      if (display[layout]) display[layout].visible = layout===mode;
    }
    for (const collider of context.interior.colliders) if (collider.seatingLayout) collider.active = collider.seatingLayout===mode;
    context.data.seatingStudy.selected = mode;
    context.interior.stats.activePewCount = state().pewCount;
    context.interior.stats.activePewRows = state().pewRows;
    document.getElementById('mapShortPews')?.setAttribute('display',mode===4?'inline':'none');
    document.getElementById('mapLongPews')?.setAttribute('display',mode===2?'inline':'none');
    context.renderer.shadowMap.needsUpdate = true;
    for (const blocks of [2,4]) {
      const button = document.getElementById(`seating${blocks}`);
      button?.setAttribute('aria-pressed',String(mode===blocks));
      button?.classList.toggle('active',mode===blocks);
    }
    const caption = document.getElementById('seatingSummary');
    if(caption) caption.textContent = `${state().pewCount} benches · ${mode===2?'4.65 m long':'1.73–1.86 m long'} · ${state().pewRows} rows · concept`;
    window.CHURCH_SIMULATOR?.refreshSeating();
    return state();
  }
})();
