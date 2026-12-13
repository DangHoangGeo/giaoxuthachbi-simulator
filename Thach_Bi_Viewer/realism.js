/* Drawing-led refinement, 2026-10-05. Loaded before bundle.js; lengths in metres.
 * Plans govern grids/levels. Finish, stair tread counts and ornamental profiles
 * remain proposals. Keep this readable layer separate from the legacy bundle.
 */
(() => {
  'use strict';
  const stairs = [];
  let context;
  // Sky colours from the zenith (0) down to the horizon (0.5 of the dome's height
  // map); the horizon colour is also the fog and the plain background.
  const SKY = {
    day: { horizon: '#dbe8f1', stops: [[0, '#3b78c2'], [0.333, '#6ea4dd'], [0.444, '#a9cbea'], [0.492, '#d3e3f0'], [0.5, '#dbe8f1'], [1, '#dbe8f1']] },
    evening: { horizon: '#17283c', stops: [[0, '#070f1d'], [0.3, '#0d1a2e'], [0.46, '#152538'], [0.5, '#17283c'], [1, '#17283c']] }
  };
  const doorGroups = {};
  const api = window.CHURCH_REALISM = { prepare, lighting, finish, floorHeight, walkAllowed, bindBatches, update, setOpenings, setGlass, stainedTimber, paintTimber };
  let doorBatches, lastMode, openings = 'auto', glassKind = 'stained', lightMode = 'day';
  // Opening of the C/G side doors when open (rad): limited by the jamb colonnettes (see the door bays below).
  const SIDE_DOOR_OPEN = 1.45;
  function bindBatches(batches) {
    doorBatches = {closed:batches.get(doorGroups.closed), open:batches.get(doorGroups.open)};
    // Glass passes daylight: no glazed batch casts a shadow.
    for(const group of batches.values())group.traverse(o=>{if(o.isMesh&&context.artGlass.some(a=>a.m===o.material))o.castShadow=false;});
    update('explore');
    document.getElementById('openingsMode')?.addEventListener('change',event=>setOpenings(event.target.value));
    document.getElementById('glassMode')?.addEventListener('change',event=>setGlass(event.target.value));
    const glassSelect=document.getElementById('glassMode');
    if(glassSelect)glassSelect.value=glassKind;
    const landscape=[...batches.entries()].find(([group])=>group.name==='Two rows of courtyard trees')?.[1];
    document.getElementById('treesToggle')?.addEventListener('change',event=>{
      landscape.visible=event.target.checked;
      context.renderer.shadowMap.needsUpdate=true;
    });
  }
  // Doors and window shutters: 'auto' opens them while walking.
  function setOpenings(mode) {
    openings = ['open','closed'].includes(mode) ? mode : 'auto';
    const m = lastMode; lastMode = null; update(m || 'explore');
    return openings;
  }
  function update(mode) {
    if (!doorBatches || mode === lastMode) return;
    lastMode = mode;
    const open = openings === 'auto' ? mode === 'walk' : openings === 'open';
    for (const [state,group] of Object.entries(doorBatches)) {
      group.visible = state === (open ? 'open' : 'closed');
      doorGroups[state].userData.active = group.visible;
    }
    context.renderer.shadowMap.needsUpdate = true;
  }
  function floorHeight(x, z) {
    // Dais, recessed steps, low platform and side floors of the sanctuary (sanctuary.js).
    const sanctuary = window.CHURCH_SANCTUARY?.floorY(x, z);
    if (sanctuary !== null && sanctuary !== undefined) return sanctuary;
    // Entrance steps between the towers (facade.js spec.ground.steps): three 0.16 m risers.
    const ST = window.CHURCH_FACADE?.spec.ground.steps;
    if (ST && x > 0.99 && x < 2.3 && Math.abs(z) < 7.3) {
      const n = ST.risers.filter(r => x >= r).length;
      return n === ST.risers.length ? 0 : ST.landing + ST.rise * n;
    }
    const approach = window.CHURCH_ENTRANCE_APPROACH?.floorHeight(x, z);
    if (approach !== null && approach !== undefined) return approach;
    if (x >= -9.219 && x <= 0.99 && Math.abs(z) <= 10.392) return -.48;
    const height = stairHeight(x, z);
    if (height !== null) return height;
    for (const zone of stairs) {
      if (!zone.direction) continue;
      const bottom = zone.direction > 0 ? zone.minX : zone.maxX;
      if (Math.abs(x - bottom) < .8 && Math.abs(z) > zone.maxZ && Math.abs(z) <= 21) return -2.08;
    }
    return null;
  }
  function walkAllowed(x,z) {
    const az=Math.abs(z);
    // Shrine jambs on the axis-11 line (sanctuary.js); keep the central 1.44 m entrance open.
    const wx=window.CHURCH_SANCTUARY?.spec.wingX ?? 48.93;
    if(x>=wx-.425 && x<=wx+1.125 && az>=3.7 && az<=7.25 && Math.abs(az-5.5)>=.7)return false;
    // Door wall on the towers' rear pier line (facade.js, 25 Oct 2026): through the three doorways only.
    const EN=window.CHURCH_FACADE?.spec.entrance;
    if(EN?.openings && x>=EN.wall[0]-.1 && x<=EN.wall[1]+.1 && az<7.6)return EN.openings.some(o=>z>o.z0+.25&&z<o.z1-.25);
    // Tower bases are closed since 25 Oct 2026 (towers.js): no passage through them, and the
    // corner piers stand forward of the old front.
    if(x>=-1.0 && x<=5.15 && az>=6.85 && az<=13.45)return false;
    // Parish priest, 25 Oct 2026 (porches.js): no doorway in the C/G wall of bay 10–11, and the
    // 9–10 side bays are closed to the porches on axes 9 and 10.
    if(Math.abs(x-46.425)<=1.2 && az>=7.0 && az<=7.75)return false;
    if([36.975,44.175].some(e=>Math.abs(x-e)<=.2) && az>=7.3 && az<=10.6)return false;
    // Outer porch wall on B/H (owner, 8 Nov 2026; porches.js): through the stair-bay arches only.
    const PO=window.CHURCH_PORCHES?.spec;
    if(PO?.outer && az>=PO.lineZ-.3 && az<=PO.lineZ+.3 && ((x>=5.3&&x<=36.98)||(x>=44.1&&x<=53.1)))return PO.stairBays.some(c=>Math.abs(x-c)<=.85);
    // Lacquered chamber walls on the D/E lines, from the axis-10 columns back to axis 11.
    if(x>=44.4 && x<=48.6 && az>=3.2 && az<=3.85)return false;
    // Sanctuary fit-out: the open service room is bounded by the C/G walls and the
    // rear gable (its doors are closed); side benches, furniture.
    // Owner, 7 Nov 2026: one doorway on each side of the service room (bay 11–12) to the porch.
    if (x >= 48.7 && x <= 53.4 && az > 7.1 && az < 7.6 && Math.abs(x - 50.8455) >= .85) return false;
    if (x >= 52.7 && x <= 53.4 && az < 7.6) return false;
    if (x >= 37.7 && x <= 43.45 && Math.abs(x - 40.575) > .42 && [8.35,9.25,10.15,11.05,11.95].some(r => Math.abs(az - r) < .33)) return false;
    if (x >= 52.1 && x <= 53.1 && az < 3.1) return false;
    if (x >= 48.7 && x <= 49.8 && z >= 1.0 && z <= 1.8) return false;
    if (window.CHURCH_ENTRANCE_APPROACH?.floorHeight(x,z) != null) return true;
    if (x >= -9.219 && x <= -.38 && Math.abs(z) <= 10.392) return true;
    if (stairAllowed(x,z)) return true;
    return null;
  }

  function stairHeight(x, z) {
    for (const zone of stairs) {
      if (x < zone.minX || x > zone.maxX || Math.abs(z) < zone.minZ || Math.abs(z) > zone.maxZ) continue;
      if (!zone.direction) return -0.32;
      const progress = zone.direction > 0 ? x - zone.minX : zone.maxX - x;
      return -2.08 + Math.min(12, Math.max(1, Math.floor(progress / zone.run * 12) + 1)) * (1.76 / 12);
    }
    // Short, level approaches allow access from the existing courtyard route.
    if ([16.725, 34.725, 46.425].some(c => Math.abs(x - c) < 1.05) && Math.abs(z) >= 9.9 && Math.abs(z) <= 11.5) return -0.32;
    return null;
  }

  function stairAllowed(x, z) {
    if ([16.725, 34.725, 46.425].some(c => Math.abs(x - c) < 1.02) && Math.abs(z) >= 9.9 && Math.abs(z) <= 12.95) return true;
    for (const zone of stairs) {
      if (x >= zone.minX && x <= zone.maxX && Math.abs(z) >= zone.minZ + .18 && Math.abs(z) <= zone.maxZ - .18) return true;
      if (zone.direction && Math.abs(z) >= zone.minZ + .18 && Math.abs(z) <= 14.65) {
        const bottom = zone.direction > 0 ? zone.minX : zone.maxX;
        if (Math.abs(x - bottom) < .75) return true;
      }
    }
    return false;
  }

  function prepare(ctx) {
    context = ctx;
    ctx.woodGrain = new Map();
    // Contact shading and highlight roll-off for the display (display-finish.js).
    window.CHURCH_DISPLAY_FINISH?.attach(ctx);
    const { THREE: T, building, scene, roofs, structure, plinth, floors, exterior, mat, interior, renderer, data, sun } = ctx;
    const lightGraphics = new URLSearchParams(location.search).get('graphics') === 'light';
    let seed = 4012026;
    const rand = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
    const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const materialScale = new Map();

    function texture(kind, dataMap = false) {
      const c = document.createElement('canvas');
      c.width = c.height = 512;
      const g = c.getContext('2d');
      if (kind === 'roof') {
        g.fillStyle = dataMap ? '#454545' : '#583024'; g.fillRect(0, 0, 512, 512);
        for (let row = 0; row < 8; row++) for (let col = 0; col < 12; col++) {
          const x = col * 512 / 12, y = row * 64;
          const tone = rand() * 22;
          const grad = g.createLinearGradient(x, 0, x + 42, 0);
          if (dataMap) { grad.addColorStop(0, '#545454'); grad.addColorStop(.42, '#c5c5c5'); grad.addColorStop(1, '#787878'); }
          else { grad.addColorStop(0, `rgb(${112+tone},${49+tone*.6},${29+tone*.35})`); grad.addColorStop(.42, `rgb(${183+tone},${83+tone*.7},${47+tone*.3})`); grad.addColorStop(1, `rgb(${143+tone},${60+tone*.6},${34+tone*.3})`); }
          // A softly rounded exposed tile end and a narrow overlap shadow keep the
          // clay legible at close range. The same silhouette is used for relief.
          g.fillStyle = grad; g.beginPath(); g.moveTo(x+1.1,y+2);
          g.lineTo(x+41.8,y+2); g.lineTo(x+41.8,y+57);
          g.quadraticCurveTo(x+41.8,y+61,x+37.8,y+61);
          g.lineTo(x+5.1,y+61); g.quadraticCurveTo(x+1.1,y+61,x+1.1,y+57);
          g.closePath(); g.fill();
          g.strokeStyle = dataMap ? 'rgba(235,235,235,.6)' : 'rgba(244,169,112,.24)';
          g.lineWidth = 1.4; g.beginPath(); g.moveTo(x+4,y+58);
          g.quadraticCurveTo(x+21.5,y+60,x+39,y+58); g.stroke();
          g.fillStyle = dataMap ? '#333' : 'rgba(54,23,13,.45)'; g.fillRect(x,y+62,43,2);
          if (!dataMap) {
            // Fine firing variation, deterministic per tile; not a weather or
            // condition survey. No extra random calls alter the other finishes.
            g.strokeStyle = 'rgba(75,31,17,.09)'; g.lineWidth = .7;
            for (let n=0;n<3;n++) {
              const sx=x+7+((tone*3+n*11)%28);
              g.beginPath(); g.moveTo(sx,y+7); g.lineTo(sx+1.5,y+51); g.stroke();
            }
          }
        }
      } else if (kind === 'ashlar') {
        // Periodic jittered cells make irregular rubble with recessed mortar.
        g.fillStyle = dataMap ? '#444' : '#696a61'; g.fillRect(0,0,512,512);
        const points=[];
        for(let row=0;row<7;row++)for(let col=0;col<7;col++)points.push({x:(col+.15+rand()*.7)*512/7,y:(row+.15+rand()*.7)*512/7,tone:rand()});
        const sites=[];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)for(const p of points)sites.push({...p,x:p.x+dx*512,y:p.y+dy*512});
        for(const p of sites) {
          if(p.x < -100 || p.x > 612 || p.y < -100 || p.y > 612)continue;
          let poly=[[-160,-160],[672,-160],[672,672],[-160,672]];
          for(const q of sites) {
            if(q===p||Math.hypot(q.x-p.x,q.y-p.y)>190)continue;
            const nx=q.x-p.x,ny=q.y-p.y,c=(q.x*q.x+q.y*q.y-p.x*p.x-p.y*p.y)/2;
            const out=[];
            for(let i=0;i<poly.length;i++) {
              const a=poly[i],b=poly[(i+1)%poly.length],da=a[0]*nx+a[1]*ny-c,db=b[0]*nx+b[1]*ny-c;
              if(da<=0)out.push(a);
              if((da<=0)!==(db<=0)){const t=da/(da-db);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);}
            }
            poly=out;if(!poly.length)break;
          }
          if(!poly.length)continue;
          const v=115+p.tone*54,warm=p.tone>.72;
          g.beginPath();poly.forEach((v,i)=>{const x=p.x+(v[0]-p.x)*.93,y=p.y+(v[1]-p.y)*.93;i?g.lineTo(x,y):g.moveTo(x,y);});g.closePath();
          g.fillStyle=dataMap?'#bbb':`rgb(${v*(warm?1.13:.94)},${v},${v*(warm?.83:1.02)})`;g.fill();
          g.strokeStyle=dataMap?'#999':'rgba(224,223,204,.35)';g.lineWidth=2;g.stroke();
        }
      } else if (kind === 'wood') {
        g.fillStyle=dataMap?'#888':'#806143';g.fillRect(0,0,512,512);
        for(let i=0;i<650;i++) {
          const x=rand()*512, shade=rand();
          g.strokeStyle=dataMap?`rgba(${shade>.5?'230,230,230':'20,20,20'},.16)`:`rgba(${shade>.5?'242,191,118':'46,18,6'},${.07+rand()*.18})`;
          g.lineWidth=.25+rand()*2;g.beginPath();g.moveTo(x,0);
          g.bezierCurveTo(x+Math.sin(i)*9,160,x+Math.cos(i)*6,340,x,512);g.stroke();
        }
      } else if (kind === 'marble' || kind === 'paving') {
        g.fillStyle=dataMap?'#999':kind==='marble'?'#ded7c7':'#b7b4a9';g.fillRect(0,0,512,512);
        for(let row=0;row<4;row++)for(let col=0;col<4;col++) {
          let v=rand()*10;
          g.fillStyle=dataMap?'#c9c9c9':kind==='marble'?`rgb(${218+v},${210+v},${193+v})`:`rgb(${174+v},${174+v},${165+v})`;
          g.fillRect(col*128+1,row*128+1,126,126);
        }
        if(kind==='marble'&&!dataMap) for(let i=0;i<52;i++) {
          const x=rand()*512,y=rand()*512;
          g.strokeStyle='rgba(110,105,93,.09)';g.lineWidth=.4+rand();g.beginPath();g.moveTo(x,y);
          g.bezierCurveTo(x+40,y-20,x-30,y+100,x+90,y+140);g.stroke();
        }
      } else { g.fillStyle=dataMap?'#aaa':'#f4efe4';g.fillRect(0,0,512,512); }
      const pixels=g.getImageData(0,0,512,512);
      for(let i=0;i<pixels.data.length;i+=4) {
        const noise=(rand()-.5)*(kind==='ashlar'?20:kind==='plaster'?9:7);
        for(let j=0;j<3;j++)pixels.data[i+j]=clamp(pixels.data[i+j]+noise,0,255);
      }
      g.putImageData(pixels,0,0);
      const map=window.CHURCH_TEXTURES?.create(T,c) || new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=anisotropy;
      map.colorSpace=dataMap?T.NoColorSpace:T.SRGBColorSpace;
      map.name=`Reference finish ${kind}${dataMap?' relief':''}`;
      return map;
    }
    const textures = {};
    for(const type of ['roof','wood','ashlar','marble','paving','plaster'])textures[type]={map:texture(type),bump:texture(type,true)};
    function surface(m, kind, scale, color, roughness, bump=.02) {
      m.map=textures[kind].map;m.bumpMap=textures[kind].bump;m.bumpScale=bump;
      m.color.set(color);m.roughness=roughness;m.envMapIntensity=.45;m.needsUpdate=true;
      materialScale.set(m,{kind,scale}); return m;
    }
    surface(mat.wall,'plaster',3,'#faf3e1',.83,.012);
    surface(mat.trim,'plaster',2,'#ead7b8',.67,.008);
    surface(mat.darkTrim,'plaster',2,'#b89768',.65,.008);
    surface(mat.roof,'roof',2.8,'#ffffff',.84,.055);
    surface(mat.cap,'plaster',2,'#efdfbd',.64,.01);
    surface(mat.foundation,'ashlar',2.4,'#dadcdd',.85,.028);
    surface(mat.floor,'marble',3.6,'#c3c2bc',.48,.008);
    surface(mat.ground,'paving',4.8,'#e5e5dd',.65,.012);
    surface(mat.wood,'wood',1.8,'#b38d68',.39,.009);
    mat.recess.color.set('#302319');
    // One glazing plane per opening: clear bodies with coloured curved heads.
    // The old full-height interior artwork duplicated the structural panes.
    const art=window.CHURCH_GLASS_ART;
    function glassTexture(canvas,name,repeat){
      const t=window.CHURCH_TEXTURES?.create(T,canvas) || new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=anisotropy;t.name=name;
      if(repeat){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...repeat);}
      return t;
    }
    const originalGlass=mat.glass;
    mat.glass=new T.MeshPhysicalMaterial({name:'Clear float glass · window bodies',side:T.DoubleSide,
      metalness:0,roughness:.045,ior:1.52,clearcoat:.35,clearcoatRoughness:.08,
      transparent:true,opacity:.14,depthWrite:false,envMapIntensity:.85});
    const sashGlass=mat.glass.clone();
    sashGlass.name='Clear float glass · panelled timber windows';
    const artGlass=[{m:mat.glass,map:null},{m:sashGlass,map:null,clearOpacity:.006,clearReflection:.18}];
    function artMaterial(canvas,name){
      const m=mat.glass.clone(),maps=art.surfaceMaps(canvas);m.name=name;
      const bump=glassTexture(maps.bump,`${name} · rolled surface`),rough=glassTexture(maps.roughness,`${name} · lead and glass roughness`);
      bump.colorSpace=rough.colorSpace=T.NoColorSpace;
      artGlass.push({m,map:glassTexture(canvas,name),bump,rough});return m;
    }
    ctx.artGlass=artGlass;
    const fanCache=new Map();
    function fanMaterial(index,dims){
      const key=`${index%art.FAN_DESIGNS.length}|${JSON.stringify(dims)}`;
      if(!fanCache.has(key))fanCache.set(key,artMaterial(art.fanlight(art.FAN_DESIGNS[index%art.FAN_DESIGNS.length],dims),`Stained-glass fanlight ${index+1}`));
      return fanCache.get(key);
    }
    const glazing=[];interior.group.traverse(o=>{if(o.isMesh&&/^Proposed coloured glazing/.test(o.name))glazing.push(o);});
    glazing.forEach(o=>o.removeFromParent());
    const existingGlass=[];building.traverse(o=>{if(o.isMesh&&o.material===originalGlass)existingGlass.push(o);});
    for(const o of existingGlass)o.material=mat.glass;
    let roseMat=null;
    building.traverse(o=>{if(o.isMesh&&o.name==='Schematic rose-window infill'){roseMat??=artMaterial(art.rose(),'Stained-glass rose');o.material=roseMat;}});
    applyGlass();
    mat.metal.color.set('#927043');mat.metal.metalness=.72;mat.metal.roughness=.29;
    mat.wall.name='Ivory mineral plaster · reference finish';mat.roof.name='Terracotta tile · reference finish';
    mat.foundation.name='Gray stone plinth · reference finish';
    const im=interior.materials;
    surface(im.wood,'wood',1.6,'#b38d68',.4,.009);
    surface(im.woodInset,'wood',1.6,'#987553',.45,.008);
    surface(im.timber,'wood',2.1,'#ab8d6f',.5,.012);
    surface(im.lining,'plaster',3,'#fcf2d8',.88,.008);
    surface(im.whiteStone,'marble',3.2,'#fff9eb',.28,.007);
    surface(im.stone,'marble',3.6,'#f0e5d1',.4,.01);
    im.brass.color.set('#c59646');im.brass.metalness=.8;im.brass.roughness=.25;
    im.redStone.color.set('#68635d');

    const details = new T.Group();details.name='Reference refinements · stairs, joinery and mouldings';exterior.add(details);
    function mesh(geometry, material, parent, name) {
      const m=new T.Mesh(geometry,material);m.name=name;m.castShadow=true;m.receiveShadow=true;
      m.userData={status:'REFERENCE PROPOSAL / UNDIMENSIONED PROFILE',source:'Original plan and new reference images'};
      parent.add(m);return m;
    }
    function box(w,h,d,x,y,z,material,parent=details,name='Reference moulding') {
      const m=mesh(new T.BoxGeometry(w,h,d),material,parent,name);m.position.set(x,y,z);return m;
    }
    function rod(a,b,r,material,parent=details,name='Reference handrail') {
      const from=new T.Vector3(...a),to=new T.Vector3(...b),v=to.clone().sub(from);
      const m=mesh(new T.CylinderGeometry(r,r,v.length(),10),material,parent,name);
      m.position.copy(from.add(to).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m;
    }
    const balusterGeo=new T.LatheGeometry([[.07,0],[.09,.05],[.066,.13],[.052,.24],[.086,.35],[.079,.43],[.047,.52],[.05,.64],[.084,.69]].map(p=>new T.Vector2(...p)),12);
    function baluster(x,y,z,parent) {const m=mesh(balusterGeo,mat.trim,parent,'Turned stone baluster');m.position.set(x,y,z);}
    function post(x,y,z,parent) {
      box(.4,.12,.4,x,y+.06,z,mat.trim,parent);box(.27,.73,.27,x,y+.46,z,mat.trim,parent);
      box(.39,.1,.39,x,y+.875,z,mat.trim,parent);
      const ball=mesh(new T.SphereGeometry(.13,12,8),mat.trim,parent,'Stone newel finial');ball.position.set(x,y+1.05,z);
    }
    function rail(a,b,parent) {
      rod([a[0],a[1]+.89,a[2]],[b[0],b[1]+.89,b[2]],.075,mat.trim,parent);
      rod([a[0],a[1]+.09,a[2]],[b[0],b[1]+.09,b[2]],.065,mat.trim,parent);
      const length=Math.hypot(b[0]-a[0],b[2]-a[2]),count=Math.max(1,Math.floor(length/.29));
      for(let j=1;j<count;j++){const f=j/count;baluster(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f+.15,a[2]+(b[2]-a[2])*f,parent);}
      post(...a,parent);post(...b,parent);
    }
    // Keep the grid lines fixed; use plan outer witnesses for the supporting base.
    const all=[];building.traverse(o=>all.push(o));
    for(const o of all) {
      if(o.name.startsWith('Main plinth below'))o.scale.z=22.489/o.geometry.parameters.depth;
      if(o.name.startsWith('Side projection plinth')){
        o.scale.x=9.188/o.geometry.parameters.width;
        o.scale.z=(14.079-7.25)/o.geometry.parameters.depth;
        o.position.z=Math.sign(o.position.z)*(14.079+7.25)/2;
      }
      if(o.name.startsWith('Entrance forecourt'))o.scale.z=27.254/o.geometry.parameters.depth;
      if(o.name.startsWith('Schematic approach riser'))o.scale.z=26.55/o.geometry.parameters.depth;
    }
    for(const state of ['closed','open']){
      const group=new T.Group();group.name=`Entrance joinery · ${state}`;group.userData.doorState=state;building.add(group);doorGroups[state]=group;
    }
    // Reuse each traced main-door hinge, preserving its exact facade transform.
    building.updateMatrixWorld(true);
    // Owner, 21 Nov 2026: open doors and windows stand fully open, back against the wall, so the
    // church can be seen into from the porches. The main leaves swing a half turn out and lie flat
    // on the door wall: facade.js later moves every hinge to 0.198 m behind its outer face (45 % of
    // the 0.44 m wall), so the pivot steps out 0.198 m, plus the 50 mm jamb moulding, half the carved
    // leaf (0.11 m) and a 7 mm gap. Hinge hardware that throws the leaf clear: JOINERY HOLD.
    // The two outermost leaves have only 0.40 m of wall before the tower corner piers: from the same
    // pivot they swing 1.745 rad (100°) and rest just off the pier plinth and the hall side return.
    for(const hinge of all.filter(o=>o.name==='Open entry door leaf')) {
      const angle=hinge.rotation.y;
      hinge.updateWorldMatrix(true,false);
      const outermost=Math.abs(new T.Vector3().setFromMatrixPosition(hinge.matrixWorld).z)>5.5;
      for(const state of ['closed','open']) {
        hinge.rotation.y=state==='closed'?0:Math.sign(angle||1)*(outermost?1.745:Math.PI);hinge.updateWorldMatrix(true,true);
        const copy=hinge.clone(true);copy.matrix.copy(hinge.matrixWorld);copy.matrix.decompose(copy.position,copy.quaternion,copy.scale);
        if(state==='open'){copy.position.x-=.198+.05+.11+.007;copy.userData.fullyOpen=outermost?'against the tower corner pier':'flat on the outer face of the door wall';}
        doorGroups[state].add(copy);
        copy.traverse(o=>{if(o.isMesh&&/Door panel|door leaf/.test(o.name))o.material=mat.wood;});
      }
      hinge.removeFromParent();
    }
    // At each tower the front/side passages remain open. Repair the existing
    // rear wall plane at axis 2, several metres behind the front portal.
    for(const tower of all.filter(o=>o.name.startsWith('Tower ')&&o.type==='Group'&&o.name.includes('/ 1'))){
      const back=tower.children.find(o=>o.type==='Group'&&o.position.x>2&&o.position.y===0&&o.children.some(m=>m.name==='Tower stage 1 wall'));
      if(back){
        back.clear();box(4.9,8.39,.28,0,4.195,0,mat.wall,back,'Existing tower rear wall at axis 2');
        box(4.4,.16,.12,0,.68,.18,mat.trim,back,'Rear passage dado');
      }
    }
    // Outer openings share one joinery plane. The C/G inner doorways remain
    // open circulation; no duplicate leaves across the veranda.
    for(const leaf of all.filter(o=>o.name.startsWith('Open side door leaf')))leaf.parent.removeFromParent();
    // Since 25 Oct 2026 the porches are open arcades (porches.js): the windows and doors of the
    // outer elevation stand in the inner C/G wall, whose groups are named 'Inner wall …'. Only the
    // 9–10 side-bay gables keep windows on the outer line.
    const sideBays=all.filter(o=>(o.name.startsWith('Outer veranda')&&o.name.endsWith(' 9–10'))||o.name.startsWith('Inner wall '));
    let paneZ=.10;
    function pane(shape,parent,material,name){const m=mesh(new T.ShapeGeometry(shape,24),material,parent,name);m.position.z=paneZ;return m;}
    // A pane whose UVs run 0–1 across the opening, for the artwork.
    let fanIndex=0;
    function fanPane(shape,parent,material,name,x,bottom,width,height){
      const m=pane(shape,parent,material,name),uv=m.geometry.attributes.uv,pos=m.geometry.attributes.position;
      for(let i=0;i<pos.count;i++)uv.setXY(i,(pos.getX(i)-(x-width/2))/width,(pos.getY(i)-bottom)/height);
      uv.needsUpdate=true;return m;
    }
    function arch(x,bottom,width,spring,rise){const s=new T.Shape();s.moveTo(x-width/2,bottom);s.lineTo(x+width/2,bottom);s.lineTo(x+width/2,spring);s.absellipse(x,spring,width/2,rise,0,Math.PI,false);s.lineTo(x-width/2,bottom);return s;}
    function artworkUV(o,x,bottom,width,height){
      const uv=o.geometry.attributes.uv,pos=o.geometry.attributes.position;
      for(let i=0;i<pos.count;i++)uv.setXY(i,(pos.getX(i)-(x-width/2))/width,(pos.getY(i)-bottom)/height);
      uv.needsUpdate=true;
    }
    // Marian art (owner, 8 Nov 2026; marian-art.js): reliefs over the nine outside doors and the
    // silver M lunette over the inner windows.
    const marian=window.CHURCH_MARIAN_ART?.create(T);
    function reliefScene(o,front){
      if(!marian)return null;
      const D=window.CHURCH_MARIAN_ART.DOORS;
      if(front){const b=new T.Box3().setFromObject(o),z=(b.min.z+b.max.z)/2;return D[Math.abs(z)<3?'front main':z>0?'front H':'front B'];}
      let g=o.parent;while(g&&!/^Inner wall [CG] /.test(g.name))g=g.parent;
      return g?D[g.name.replace('Inner wall ','')]:null;
    }
    // The same picture seen from the other side: a copy with reversed winding and mirrored u, so it
    // reads the right way round (not a mirror image) from inside.
    function backFace(o,dz,name){
      const g=o.geometry.clone(),uv=g.attributes.uv,n=g.attributes.normal;
      for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i));
      if(n)for(let i=0;i<n.count;i++)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i));
      if(g.index){const a=g.index.array;for(let i=0;i<a.length;i+=3){const t=a[i+1];a[i+1]=a[i+2];a[i+2]=t;}g.index.needsUpdate=true;}
      const m=new T.Mesh(g,o.material);m.name=name;m.position.copy(o.position);m.rotation.copy(o.rotation);m.scale.copy(o.scale);
      m.translateZ(dz);m.castShadow=false;m.receiveShadow=true;m.userData={...o.userData};o.parent.add(m);return m;
    }
    // Split the traced C/G windows at the spring line, retaining source sizes.
    for(const o of existingGlass){
      if(o.name==='Opening infill'&&Math.abs(Math.abs(o.parent.position.z)-7.36)<.001){
        const spring=3.171,rise=1.14,width=2.25,bottom=.65;
        const body=new T.Shape();body.moveTo(-width/2,bottom);body.lineTo(width/2,bottom);body.lineTo(width/2,spring);body.lineTo(-width/2,spring);body.closePath();
        o.geometry=new T.ShapeGeometry(body);o.name='Inner window clear glass body';o.castShadow=false;
        const head=fanPane(arch(0,spring,width,spring,rise),o.parent,
          fanMaterial(fanIndex++,{width,bottom:spring,spring,rise,sectors:8}),'Inner window coloured oval',0,spring,width,rise);
        head.position.copy(o.position);head.castShadow=false;
        box(width,.045,.045,0,spring,o.position.z,mat.metal,o.parent,'Inner window transom');
      }else if(o.name.startsWith('Side doorway fixed fanlight')||o.name.startsWith('Upper entrance fanlight')){
        o.geometry.computeBoundingBox();const b=o.geometry.boundingBox,width=b.max.x-b.min.x,rise=b.max.y-b.min.y,x=(b.min.x+b.max.x)/2,spring=b.min.y;
        const front=o.name.startsWith('Upper entrance'),scene=reliefScene(o,front);
        if(scene){
          // Owner, 8 Nov 2026: a carved relief from the life of Our Lady fills the head of each of the
          // nine outside doors (church concept pictures, marian-art.js), seen from outside and inside.
          o.material=marian.relief(scene);artworkUV(o,x,spring,width,rise);o.castShadow=false;
          o.userData={...o.userData,status:window.CHURCH_MARIAN_ART.STATUS,source:window.CHURCH_MARIAN_ART.SOURCE,relief:scene};
          backFace(o,front?-.012:-.25,front?'Entrance door relief lunette · inside face':`Door relief ${scene} · inside face`);
          // A relief is not glazing: the glazing bars of a front fanlight go with the glass.
          if(front){const r=new T.Box3().setFromObject(o).expandByVector(new T.Vector3(.25,.05,.25));for(const m of o.parent.children.slice())if(/^Fanlight (radial|spring) bar$/.test(m.name)&&r.containsBox(new T.Box3().setFromObject(m)))m.removeFromParent();}
          o.name=front?'Entrance door relief lunette':'Inner doorway relief lunette';
          continue;
        }
        o.material=fanMaterial(fanIndex++,{width,bottom:spring,spring,rise,sectors:8});
        artworkUV(o,x,spring,width,rise);o.castShadow=false;
        o.name=front?'Entrance door coloured oval':'Inner doorway coloured oval';
      }
    }
    function panels(leaf,width,height) {
      for(const face of [-1,1])for(let row=0;row<3;row++) {
        const y=height*(.18+row*.31),pw=width*.74,ph=height*.255;
        box(pw,ph,.026,0,y,face*.058,im.woodInset,leaf,'Recessed carved timber panel');
        for(const sign of [-1,1]){
          box(pw+.04,.04,.044,0,y+sign*ph/2,face*.083,mat.wood,leaf,'Raised panel horizontal frame');
          box(.04,ph,.044,sign*pw/2,y,face*.083,mat.wood,leaf,'Raised panel vertical frame');
        }
        const relief=mesh(new T.TorusGeometry(Math.min(width*.20,ph*.27),.022,6,20),mat.wood,leaf,'Timber rosette relief');relief.position.set(0,y,face*.089);
        for(let k=0;k<6;k++){const a=k*Math.PI/3;rod([0,y,face*.09],[Math.cos(a)*width*.16,y+Math.sin(a)*width*.16,face*.09],.018,mat.wood,leaf,'Carved rosette petal');}
      }
    }
    for(const state of ['closed','open'])for(const hinge of doorGroups[state].children) {
      const leaf=hinge.children.find(o=>o.name==='Open timber door leaf');
      if(!leaf)continue;
      const carving=new T.Group();carving.position.set(leaf.position.x,0,leaf.position.z);hinge.add(carving);
      panels(carving,leaf.geometry.parameters.width,leaf.geometry.parameters.height);
    }
    // The owner moved the outside window type into the C/G wall. Read its native semicircles
    // and head band from the shared side specification; the CAD inside type differs. Side doors
    // retain the previous model while the native 150 mm band / 170 mm exit-case conflict is held.
    const sideCAD=window.CHURCH_PORCHES?.spec.openings;
    function sideArchBand(x,spring,r0,r1){
      const shape=new T.Shape();shape.moveTo(x+r0,spring);shape.absarc(x,spring,r0,0,Math.PI,false);
      shape.lineTo(x-r1,spring);shape.absarc(x,spring,r1,Math.PI,0,true);shape.closePath();return shape;
    }
    const K=window.CHURCH_CARVING.create(T);
    const trimCache=new Map();
    function carvedWindowBand() {
      const {TR,SC,RZ,place,merge}=K;
      const bloom=K.bloom({r:.052,petals:8,rings:1,seg:4});
      const leaf=K.leaf({len:.088,wid:.034,thick:.010,curl:.85,lobes:2,seg:5,fine:false});
      const vine=K.stem([[.044,-.011,0],[.22,-.035,.003],[.39,.016,.005],[.52,.019,.006],
        [.64,-.016,.004],[.81,-.026,.004],[.97,.012,.002]],.009,.004,18,6);
      const curl=K.stem(K.scroll(.932,.013,.045,1.12,-Math.PI/2,1,12),.005,.002,12,5);
      const parts=[[bloom,SC(1,1,.46)]];
      for(const sign of [-1,1]){
        const mirror=SC(sign,1,1);
        parts.push([vine,mirror],[curl,mirror]);
        parts.push([bloom,place(SC(.48,.48,.32),TR(.49,.028,.004),mirror)]);
        for(const [x,y,turn] of [[.16,-.027,-.89],[.30,-.025,-2.07],[.40,.018,-.95],[.57,.011,-2.10],[.68,-.023,-.94],[.78,-.027,-2.0]]){
          parts.push([leaf,place(SC(1,1,.63),RZ(turn),TR(x,y,.005),mirror)]);
        }
      }
      return merge(parts);
    }
    const windowVine=carvedWindowBand();
    function dressWindowFrame(bay,profile) {
      const inner=profile.width/2;
      const bandY=(profile.spring+profile.leafTop)/2;
      for(const face of [-1,1]){
        box(2*inner+.016,.196,.024,0,bandY,face*.111,im.woodInset,bay,'Inner window timber transom field');
        for(const y of [bandY-.078,bandY+.078]){
          box(2*inner-.016,.013,.018,0,y,face*.128,mat.wood,bay,'Inner window timber transom bead');
        }
        const relief=mesh(windowVine,mat.wood,bay,'Inner window carved lotus and vine');
        relief.position.set(0,bandY,face*.124);if(face<0)relief.rotation.y=Math.PI;
        relief.userData={status:'CONCEPT · CARVED TRANSOM',source:'docs/decoration-finishes.md'};
      }
    }
    function shutterPanel(leaf,w,h,y,face) {
      box(w,h,.012,0,y,face*.033,im.woodInset,leaf,'Shutter inset panel');
      const key=`${w}/${h}`;
      if(!trimCache.has(key)){
        function outline(path,x,y,r) {
          path.moveTo(-x+r,-y);path.lineTo(x-r,-y);path.quadraticCurveTo(x-r,-y+r,x,-y+r);
          path.lineTo(x,y-r);path.quadraticCurveTo(x-r,y-r,x-r,y);
          path.lineTo(-x+r,y);path.quadraticCurveTo(-x+r,y-r,-x,y-r);
          path.lineTo(-x,-y+r);path.quadraticCurveTo(-x+r,-y+r,-x+r,-y);
        }
        const shape=new T.Shape(), hole=new T.Path();
        outline(shape,w/2-.018,h/2-.018,.065);
        outline(hole,w/2-.040,h/2-.040,.053);shape.holes.push(hole);
        trimCache.set(key,new T.ExtrudeGeometry(shape,{depth:.009,bevelEnabled:true,bevelSize:.002,
          bevelThickness:.002,bevelSegments:1,curveSegments:3}));
      }
      const trim=mesh(trimCache.get(key),mat.wood,leaf,'Shutter shaped timber moulding');
      trim.position.set(0,y,face*.040);if(face<0)trim.rotation.y=Math.PI;
    }
    function latticeShutter(leaf,w,h) {
      const stile=Math.min(.068,w*.09), apron=h*.27, rail=.066;
      box(w,apron,.06,0,apron/2,0,mat.wood,leaf,'Window timber shutter leaf');
      for(const sign of [-1,1])
        box(stile,h-apron,.06,sign*(w-stile)/2,(h+apron)/2,0,mat.wood,leaf,'Shutter stile');
      for(const y of [apron,h-rail/2])
        box(w-2*stile,rail,.057,0,y,0,mat.wood,leaf,'Shutter rail');
      const span=w-2*stile, x=span*.27, low=apron+rail/2, high=h-rail;
      const middle=(low+high)/2, rise=Math.min(span*.58,(high-low)*.32);
      const half=Math.min(.016,span*.032);
      box(span,high-low,.018,0,(low+high)/2,0,im.woodInset,leaf,'Shutter recessed solid field');
      function moulding(shape,name){
        const geometry=new T.ExtrudeGeometry(shape,{depth:.026,bevelEnabled:true,
          bevelThickness:.004,bevelSize:.003,bevelSegments:2,curveSegments:14});
        geometry.translate(0,0,-.013);
        // Run the same moulding on both sides of the recessed field.
        for(const face of [-1,1]){
          const member=mesh(geometry,mat.wood,leaf,name);
          member.position.z=face*.022;
        }
      }
      for(const sign of [-1,1]){
        const cx=sign*x, upright=new T.Shape();
        upright.moveTo(cx-half,low);upright.lineTo(cx+half,low);
        upright.lineTo(cx+half,high);upright.lineTo(cx-half,high);upright.closePath();
        moulding(upright,'Shutter lattice bar');
      }
      // A single mitred outline gives the four corners a continuous bevel.
      function diamond(path,width,height){
        path.moveTo(0,middle-height);path.lineTo(width,middle);
        path.lineTo(0,middle+height);path.lineTo(-width,middle);path.closePath();
      }
      const ring=new T.Shape(),opening=new T.Path();
      diamond(ring,x-half-.003,rise);diamond(opening,x-3*half,rise*(x-3*half)/(x-half-.003));
      ring.holes.push(opening);moulding(ring,'Shutter diamond moulding');
      // Two curved shoulders meet at one pointed crown above the diamond.
      const shoulder=middle+rise*.28,crown=high-.035;
      const lancet=new T.Shape();
      lancet.moveTo(-x+half,shoulder);
      lancet.quadraticCurveTo(-x+half,crown-.17,0,crown);
      lancet.quadraticCurveTo(x-half,crown-.17,x-half,shoulder);
      lancet.quadraticCurveTo(x-half-.032,crown-.20,0,crown-.049);
      lancet.quadraticCurveTo(-x+half+.032,crown-.20,-x+half,shoulder);
      lancet.closePath();moulding(lancet,'Shutter lancet moulding');
      for(const face of [-1,1])shutterPanel(leaf,w-2*stile,apron-.07,apron/2,face);
    }
    function rebuildSideOpening(bay,profile,centres,colonnettes=false){
      const wall=bay.children.find(o=>o.name==='Inner C/G wall with opening'||o.name==='Outer arcade wall with arched openings');
      if(!wall)return;
      const old=wall.geometry,parameters=old.parameters,depth=parameters.options.depth;
      old.computeBoundingBox();const b=old.boundingBox;
      const shape=new T.Shape();shape.moveTo(b.min.x,b.min.y);shape.lineTo(b.max.x,b.min.y);
      shape.lineTo(b.max.x,b.max.y);shape.lineTo(b.min.x,b.max.y);shape.closePath();
      for(const x of centres){
        const hole=new T.Path();hole.moveTo(x-profile.width/2,profile.bottom);
        hole.lineTo(x+profile.width/2,profile.bottom);hole.lineTo(x+profile.width/2,profile.spring);
        hole.absarc(x,profile.spring,profile.radius,0,Math.PI,false);hole.lineTo(x-profile.width/2,profile.bottom);hole.closePath();
        shape.holes.push(hole);
      }
      wall.geometry=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:48});old.dispose();
      wall.userData={...wall.userData,status:'OWNER-ADOPTED OUTSIDE TYPE / NATIVE CAD SEMICIRCLE',source:'DWG E26/D29; 26 Oct 2026 audit'};
      // Remove both segmented proxy archivolts and their generic jamb columns; continuous
      // concentric mouldings now use the native radii. Relief depth/materials stay illustrative.
      for(const m of bay.children.slice())if(['Schematic arch moulding','Schematic round profile','Column base','Capital'].includes(m.name))m.removeFromParent();
      for(const x of centres)for(let i=0;i<profile.radii.length-1;i++){
        const a=profile.radii[i],b=profile.radii[i+1],z0=sideCAD.reliefDepth[0],z1=sideCAD.reliefDepth[1]-i*.008;
        const material=i===2||i===4?mat.darkTrim:mat.trim;
        const ring=mesh(new T.ExtrudeGeometry(sideArchBand(x,profile.spring,a,b),{depth:z1-z0,bevelEnabled:false,curveSegments:20}),material,bay,'Side CAD opening archivolt moulding');
        ring.position.z=z0;ring.userData={status:'NATIVE CAD RADII / CONCEPT RELIEF DEPTH',source:'DWG E26/D29'};
        // Where E02's colonnette stands (the side toward the bay centre) it replaces the flat jamb.
        for(const s of [-1,1])if(!colonnettes||s!==-Math.sign(x))box(b-a,profile.spring-profile.bottom,z1-z0,x+s*(a+b)/2,(profile.spring+profile.bottom)/2,(z0+z1)/2,material,bay,'Side CAD opening jamb moulding');
      }
    }
    // Inner C/G window bays (owner, 8 Nov 2026): one large opening, as the CAD's inside elevation
    // draws it. The E02 colonnettes, panels and roundel that stood here from 3 Nov 2026 belong to the
    // outer wall again (porches.js); the bundle's low parapet and schematic rose go. A sill on both faces.
    function dressInnerWindowBay(bay,profile){
      for(const m of bay.children.slice())if(/^(Window low parapet|Schematic parapet flute|Schematic rose-window infill|Schematic rosette ring|Schematic rosette ray)$/.test(m.name)){m.removeFromParent();m.geometry.dispose();}
      const w=profile.width+.16,y=profile.bottom;
      box(w,.05,.30,0,y-.025,0,mat.trim,bay,'Inner window stone sill').userData={status:'DERIVED SILL · CONCEPT',source:'Sheet 12 inside elevation (sill +0.65); owner 8 Nov 2026'};
      box(w,.04,.06,0,y-.07,.14,mat.trim,bay,'Inner window sill nosing');box(w,.04,.06,0,y-.07,-.14,mat.trim,bay,'Inner window sill nosing');
    }
    for(const bay of sideBays) {
      const inner=bay.name.startsWith('Inner wall '),door=inner&&/ (4–5|8–9|11–12)$/.test(bay.name),wing=bay.name.endsWith(' 9–10');
      // Owner, 3 Nov 2026: the wing-end windows follow EW too, at the drawn centres ±2.45 (were ±2.4).
      // Owner, 8 Nov 2026: the inner C/G windows take the single 2.25 m inside opening.
      const big=inner&&!door&&sideCAD?.innerWindow;
      const profile=big?sideCAD.innerWindow:wing&&sideCAD?sideCAD.window:null,centres=wing?[-2.45,2.45]:profile?.centres;
      if(profile)rebuildSideOpening(bay,profile,centres,false);
      if(big)dressInnerWindowBay(bay,profile);
      // Joinery planes: the inner wall is 0.22 m thick (porch face at +0.11), the outer 0.30 m.
      paneZ=inner?0:.10;const jz=inner?.07:.13,hz=inner?.07:.10;
      if(door) {
        // Inner doorway: its fixed fanlight is the bundle's (coloured above); leaves open to the porch.
        // Owner, 21 Nov 2026 asked for every leaf back against the wall. These cannot be, as drawn:
        // they are exit doors, so they stay single side-hung leaves (folding or sliding leaves are
        // generally not accepted on escape routes: fire/egress check pending); a 1.10 m leaf cannot
        // lie on the 0.83 m of wall before the side column; and the jamb colonnettes stand flush with
        // the opening, in front of the hinge, so the leaf already meets them at about 80°. They keep
        // their earlier 1.45 rad (83°); the open question is recorded in docs/design-excellence.md.
        for(const state of ['closed','open']) {
          const frame=new T.Group();frame.position.copy(bay.position);frame.rotation.copy(bay.rotation);doorGroups[state].add(frame);
          for(const sign of [-1,1]) {
            const hinge=new T.Group();hinge.position.set(sign*1.125,0,hz);hinge.rotation.y=state==='closed'?0:sign*SIDE_DOOR_OPEN;frame.add(hinge);
            const leaf=new T.Group();leaf.position.x=-sign*.551;hinge.add(leaf);
            box(1.102,2.951,.095,0,1.4755,0,mat.wood,leaf,'Exterior timber door leaf');panels(leaf,1.102,2.951);
            rod([-sign*.40,1.1,.12],[-sign*.40,1.45,.12],.025,mat.metal,leaf,'Bronze door pull');
          }
        }
      } else if(big) {
        // One 2.25 m window: clear glass body to the 0.22 m head band, then the silver M lunette on
        // both faces (church concept picture); panelled timber shutters inside the glass.
        const P=profile,half=P.width/2;
        const body=new T.Shape();body.moveTo(-half,P.bottom);body.lineTo(half,P.bottom);body.lineTo(half,P.leafTop);body.lineTo(-half,P.leafTop);body.closePath();
        pane(body,bay,sashGlass,'Inner window clear glass body').castShadow=false;
        box(P.width,P.spring-P.leafTop,.20,0,(P.spring+P.leafTop)/2,0,mat.trim,bay,'Inner window head band 220 mm').userData={status:'EXPLICIT HEIGHT',source:'Sheet 12 inside elevation (2301 + 220)'};
        dressWindowFrame(bay,P);
        if(marian)for(const face of [1,-1]){
          const lun=mesh(window.CHURCH_MARIAN_ART.lunette(T,0,P.spring,half,P.radius,false),marian.monogram,bay,face>0?'Inner window M lunette · porch face':'Inner window M lunette · nave face');
          lun.position.z=face*.05;if(face<0)lun.rotation.y=Math.PI;lun.castShadow=false;
          lun.userData={status:window.CHURCH_MARIAN_ART.STATUS,source:window.CHURCH_MARIAN_ART.SOURCE};
        }
        // Owner, 21 Nov 2026: open shutters fold right back so the veranda looks straight into the
        // nave. A 1.10 m leaf cannot lie flat on the 0.83 m of wall before the side column, so each
        // side is a pair of 0.55 m leaves hinged together (four per window), hung on the nave arris
        // (−0.11) inside the glass. Open, each pair folds back flat on the nave face beside the window,
        // 0.22 m deep, clear of the pews (−0.47), of the wall fitting 1.71 m from the centre and of the
        // stone sill. Closed, they stand 6 mm inside the glass. Hinges and stays: JOINERY HOLD.
        const h=P.leafTop-P.bottom,w=(half-.02)/2,arris=-.11,closedZ=-.058,pitch=.11;
        for(const state of ['closed','open']) {
          const frame=new T.Group();frame.position.copy(bay.position);frame.rotation.copy(bay.rotation);doorGroups[state].add(frame);
          for(const sign of [-1,1])for(const k of [0,1]) {
            const leaf=new T.Group();frame.add(leaf);
            if(state==='closed')leaf.position.set(sign*(half-(k+.5)*w),P.bottom,closedZ);
            else{leaf.position.set(sign*(half+w/2),P.bottom,2*arris-closedZ-k*pitch);leaf.userData.fullyOpen='folded flat on the nave face';}
            latticeShutter(leaf,w-.006,h);
          }
        }
      } else {
        // Half-round glazed fanlight over a timber transom, like the doors;
        // the shutter pair below swings out with the doors.
        const spring=profile?.spring??3.101,radius=profile?.radius??.507,leafTop=profile?.leafTop??3.0;
        for(const x of wing?[-2.45,2.45]:profile?profile.centres:inner?[-1.015,1.015]:[-1,1]) {
          const body=new T.Shape();body.moveTo(x-.5,.85);body.lineTo(x+.5,.85);body.lineTo(x+.5,leafTop);body.lineTo(x-.5,leafTop);body.closePath();
          const clearPane=pane(body,bay,sashGlass,inner?'Inner window clear glass body':'Outer window clear glass body');clearPane.castShadow=false;
          const headBottom=profile?spring:3.0,headHeight=spring+radius-headBottom;
          fanPane(arch(x,headBottom,1,spring,radius),bay,fanMaterial(fanIndex++,{width:1,bottom:headBottom,spring,rise:radius,sectors:6}),'Window stained-glass fanlight',x,headBottom,1,headHeight);
          box(1,profile?spring-leafTop:.085,.15,x,profile?(spring+leafTop)/2:3.0,jz,mat.wood,bay,'Window timber transom');
          for(let k=1;k<6;k++){const a=k*Math.PI/6;rod([x,profile?spring:3.04,jz],[x+Math.cos(a)*.47,spring+Math.sin(a)*.475,jz],.016,mat.metal,bay,'Fanlight radial bronze bar');}
          rod([x-.49,spring,jz],[x+.49,spring,jz],.012,mat.metal,bay,'Fanlight spring bar');
          for(const state of ['closed','open']) {
            const frame=new T.Group();frame.position.copy(bay.position);frame.rotation.copy(bay.rotation);doorGroups[state].add(frame);
            for(const sign of [-1,1]) {
              // Owner, 21 Nov 2026: fully open, a half turn back flat against the outside of the wall,
              // in front of the jamb mouldings (+0.30): a projecting hinge on the axis +0.2325 carries
              // the 0.49 m leaf from its closed plane (+0.10) to +0.365. Hardware: JOINERY HOLD.
              const axisZ=(hz+.365)/2;
              const hinge=new T.Group();hinge.position.set(x+sign*.5,.85,axisZ);hinge.rotation.y=state==='closed'?0:sign*Math.PI;frame.add(hinge);
              const leaf=new T.Group();leaf.position.set(-sign*.25,0,hz-axisZ);hinge.add(leaf);
              const shutterHeight=profile?leafTop-.85:2.1;
              latticeShutter(leaf,.49,shutterHeight);
            }
          }
        }
      }
    }
    // Side access: paired flights at axes 4–5, single flights flanking 9–10.
    const stairGroup=new T.Group();stairGroup.name='Plan-led side stairs · six landings, eight flights';plinth.add(stairGroup);
    const configurations=[{x:16.725,dir:[1,-1]},{x:34.725,dir:[1]},{x:46.425,dir:[-1]}];
    for(const sign of [-1,1])for(const {x,dir} of configurations) {
      const minZ=10.28,maxZ=13.20,z=sign*(minZ+maxZ)/2;
      box(2.5,1.76,2.92,x,-1.2,z,mat.foundation,stairGroup,'Side stair landing support');
      box(2.5,.10,2.92,x,-.37,z,mat.floor,stairGroup,'Side landing at −0.320 m');
      if(sign===1)stairs.push({minX:x-1.25,maxX:x+1.25,minZ,maxZ,direction:0});
      rail([x-1.25,-.32,sign*maxZ],[x+1.25,-.32,sign*maxZ],stairGroup);
      for(const direction of dir) {
        const top=x-direction*1.25,run=4.5,bottom=top-direction*run;
        if(sign===1)stairs.push({minX:Math.min(bottom,top),maxX:Math.max(bottom,top),minZ,maxZ,direction,run});
        for(let j=0;j<12;j++) {
          const height=(j+1)*1.76/12,stepX=bottom+direction*(j+.5)*run/12;
          box(run/12+.008,height,2.92,stepX,-2.08+height/2,z,mat.foundation,stairGroup,'Side stair riser');
          box(run/12+.022,.038,2.97,stepX,-2.08+height-.019,z,mat.floor,stairGroup,'Stone tread with projecting nosing');
        }
        rail([bottom,-2.08,sign*maxZ],[top,-.32,sign*maxZ],stairGroup);
      }
      // A closed end on each single-flight landing, matching the new side view.
      if(dir.length===1)rail([x+dir[0]*1.25,-.32,sign*minZ],[x+dir[0]*1.25,-.32,sign*maxZ],stairGroup);
    }
    // Superseded approach balustrades would block the P05 stair returns. Their
    // final replacement and handrails remain an access/engineering hold.
    const removals=[];
    plinth.traverse(o=>{if(/Schematic approach handrail|Schematic baluster/.test(o.name))removals.push(o);});
    removals.forEach(o=>o.removeFromParent());
    // Reference timber shafts on the existing column grids, no grid changes.
    structure.traverse(o=>{
      if(!o.isMesh)return;
      if(o.name.startsWith('Central column'))o.material=im.timber;
      if(o.name.startsWith('Column head'))o.material=im.timber;
    });
    for(const key of ['3','4','5','6','7','8','9','10','11'])for(const sign of [-1,1]) {
      const x=data.longitudinal[key],z=sign*3.6;
      box(.84,.095,.84,x,.63,z,im.whiteStone,structure,'Carved stone pedestal cap');
      box(.72,.10,.72,x,.73,z,im.timber,structure,'Timber shaft foot');
      box(.70,.12,.70,x,9.27,z,im.timber,structure,'Timber capital collar');
      for(const axis of [-1,1])rod([x,8.92,z],[x+axis*.8,9.16,z],.075,im.timber,roofs,'Timber knee brace · proposed section');
    }
    // Section sheet 5: a three-lobed opening under the sanctuary roof.
    // The plaster frame closes the sanctuary at axis 11 (its back wall), so the
    // timber columns on axis 10 stand free in front of it, as in the reference
    // interior. Curve radii and depth remain provisional.
    const SX=data.longitudinal['11'];
    const sanctuaryFrame=new T.Group();sanctuaryFrame.name='Sanctuary three-lobed frame · section sheet 5';
    sanctuaryFrame.position.x=SX;sanctuaryFrame.rotation.y=-Math.PI/2;structure.add(sanctuaryFrame);
    const obsoleteTies=[];
    roofs.traverse(o=>{
      if(o.isMesh&&Math.abs(o.position.x-SX)<.01&&/transverse tie|knee brace|truss diagonal|king post|connection block/i.test(o.name))obsoleteTies.push(o);
    });
    obsoleteTies.forEach(o=>o.removeFromParent());
    floors.traverse(o=>{if(o.name.startsWith('Sanctuary separation'))obsoleteTies.push(o);});
    obsoleteTies.forEach(o=>o.removeFromParent());
    function lobedLine(cx,half,spring,shoulder,crown){
      const line=new T.Shape();line.moveTo(cx-half,spring);
      line.quadraticCurveTo(cx-half,shoulder-.05,cx-half*.58,shoulder);
      line.bezierCurveTo(cx-half*.50,crown,cx-half*.15,crown+.04,cx,crown+.04);
      line.bezierCurveTo(cx+half*.15,crown+.04,cx+half*.50,crown,cx+half*.58,shoulder);
      line.quadraticCurveTo(cx+half,shoulder-.05,cx+half,spring);
      return line;
    }
    function lobedFrame(cx,half,spring,shoulder,crown,roofEnd,roofCrown) {
      const line=lobedLine(cx,half,spring,shoulder,crown);
      const trace=line.getPoints(48);
      line.lineTo(cx+half,roofEnd);line.lineTo(cx,roofCrown);line.lineTo(cx-half,roofEnd);line.closePath();
      const wall=mesh(new T.ExtrudeGeometry(line,{depth:.32,bevelEnabled:false,curveSegments:32}),mat.wall,sanctuaryFrame,'Sanctuary arch spandrel');wall.position.z=-.16;
      for(const depth of [-.19,.19]) {
        const path=new T.CatmullRomCurve3(trace.map(p=>new T.Vector3(p.x,p.y,depth)));
        mesh(new T.TubeGeometry(path,96,.055,8,false),mat.trim,sanctuaryFrame,'Three-lobed sanctuary arch moulding');
      }
    }
    lobedFrame(0,3.3,8.25,9.38,10.83,9.82,12.18);
    for(const sign of [-1,1]) {
      lobedFrame(sign*5.48,1.58,5.55,6.05,6.8,7.1,7.6);
      box(.72,9.25,.72,sign*3.6,4.775,0,mat.wall,sanctuaryFrame,'Sanctuary plaster pier on D/E grid · axis 11');
      box(.9,.18,.9,sign*3.6,9.42,0,mat.trim,sanctuaryFrame,'Sanctuary pier capital');
      box(.96,.9,.96,sign*3.6,.6,0,mat.trim,sanctuaryFrame,'Sanctuary pier base');
    }
    // Axis-10 timber columns stand on the dais: a 200 mm stone plinth from +0.80 to +1.00
    // (CAD file of 23 Oct 2026, section 25).
    for(const sign of [-1,1])box(.84,.2,.84,data.longitudinal['10'],.9,sign*3.6,im.whiteStone,structure,'Carved stone column base on the dais');

    const fit=new T.Group();fit.name='Sanctuary seating and service room · proposal';building.add(fit);
    // Back wall inside the central lobed arch, behind the reredos (plain).
    const back=lobedLine(0,3.3,8.25,9.38,10.83);
    back.lineTo(3.3,.15);back.lineTo(-3.3,.15);back.closePath();
    const backWall=mesh(new T.ExtrudeGeometry(back,{depth:.2,bevelEnabled:false,curveSegments:32}),mat.wall,sanctuaryFrame,'Sanctuary back wall behind the reredos');
    backWall.position.z=-.12;
    // Seating beside the altar on the +0.15 side platforms: the choir on the
    // right (H, +z) with three stepped rows and a keyboard; servers and
    // ministers on the left (B, −z). Benches face the altar across the dais.
    function sideBench(x0,x1,z,y,face,name){
      const len=x1-x0,cx=(x0+x1)/2,out=-face;
      box(len,.07,.42,cx,y+.44,z,im.wood,fit,`${name} seat`);
      box(len,.5,.06,cx,y+.84,z+out*.22,im.wood,fit,`${name} back`);
      box(len,.12,.07,cx,y+.13,z+out*.17,im.wood,fit,`${name} rail`);
      for(const x of [x0+.03,cx,x1-.03]){
        box(.06,.42,.4,x,y+.21,z,im.wood,fit,`${name} support`);
      }
      for(const x of [x0,x1])box(.07,.95,.5,x,y+.47,z+out*.03,im.wood,fit,`${name} end panel`);
    }
    // Benches in the two projecting wings between axes 9 and 10 (plan),
    // facing the nave: choir on the right (H, +z), ministers and servers on
    // the left (B, −z). Two blocks per row with a 0.9 m centre aisle.
    const wingRows=[8.35,9.25,10.15,11.05,11.95],wingY=-.32;
    api.wingSeats=[];
    for(const sign of [-1,1])wingRows.forEach((az,i)=>{
      for(const [x0,x1] of [[37.75,40.12],[41.03,43.4]]){
        sideBench(x0,x1,sign*az,wingY,-sign,`${sign>0?'Choir':'Ministers'} bench · wing row ${i+1}`);
        // Seats at 0.55 m for the simulator; the book is held toward the nave.
        const n=Math.floor((x1-x0-.075)/.55);
        for(let k=0;k<n;k++)api.wingSeats.push({x:(x0+x1)/2+(k-(n-1)/2)*.55,z:sign*az,y:wingY,book:[0,-sign*.25],block:'wing',pew:`${sign>0?'Choir':'Ministers'} bench · wing row ${i+1}`});
      }
    });
    // Choir keyboard at the front of the right wing, beside the nave.
    box(1.32,.08,.42,40.575,.33,7.75,im.wood,fit,'Choir keyboard case');
    box(1.22,.03,.16,40.575,.385,7.69,im.whiteStone,fit,'Keyboard keys');
    for(const x of [40.0,41.15])box(.06,.62,.36,x,-.01,7.75,im.wood,fit,'Keyboard stand side');

    // Service room (nhà áo / sacristy): one open room across the full width
    // behind the sanctuary back wall, reached from the passages behind the two
    // shrines through the side arches on axis 11. There are no inner partitions
    // or doors. A flat ceiling with a downstand edge beam spans the centre bay
    // from the back wall to the rear gable, over the vesting furniture and the
    // electrical and sound control; the side bays are open to the roof.
    const room={x0:SX+.12,x1:53.0,half:3.6,h:4.15};
    for(const sign of [-1,1])box(room.x1-room.x0,.22,.2,(room.x0+room.x1)/2,room.h-.11,sign*room.half,mat.wall,fit,'Service room ceiling edge beam');
    // The crucifix niche (sanctuary.js) stands back through the wall onto this slab,
    // which is notched round its plaster casing.
    const niche=window.CHURCH_SANCTUARY?.spec.niche,ceilingHalf=room.half+.1;
    if(niche){
      const nz=niche.half+niche.shell+.02,nx=niche.endX+.02;
      for(const sign of [-1,1])box(room.x1-room.x0,.12,ceilingHalf-nz,(room.x0+room.x1)/2,room.h+.06,sign*(ceilingHalf+nz)/2,mat.wall,roofs,'Service room ceiling');
      box(room.x1-nx,.12,nz*2,(nx+room.x1)/2,room.h+.06,0,mat.wall,roofs,'Service room ceiling');
    } else box(room.x1-room.x0,.12,ceilingHalf*2,(room.x0+room.x1)/2,room.h+.06,0,mat.wall,roofs,'Service room ceiling');
    const panelLight=new T.MeshStandardMaterial({color:'#fffaf0',emissive:'#fff3dc',emissiveIntensity:.9});panelLight.name='Service room ceiling panel';
    for(const x of [50.0,51.9])box(.6,.03,.6,x,room.h-.01,0,panelLight,fit,'Service room LED ceiling panel');
    // Vesting wardrobe and vesting counter along the rear wall.
    box(.62,2.15,2.6,52.55,.15+1.075,-1.75,im.wood,fit,'Vestment wardrobe');
    for(const z of [-2.4,-1.75,-1.1])box(.02,1.95,.02,52.23,1.225,z,mat.metal,fit,'Wardrobe door joint');
    box(.62,.9,2.2,52.55,.6,1.45,im.wood,fit,'Vesting counter with drawers');
    box(.68,.05,2.28,52.53,1.075,1.45,im.whiteStone,fit,'Vesting counter top');
    for(const y of [.4,.7])box(.02,.02,2.0,52.23,y,1.45,mat.metal,fit,'Drawer line');
    box(.05,.55,.04,52.95,2.1,1.45,im.wood,fit,'Vesting crucifix upright');box(.05,.04,.32,52.95,2.25,1.45,im.wood,fit,'Vesting crucifix arm');
    box(.8,.04,.8,50.9,.88,0,im.wood,fit,'Service room table');
    for(const dx of [-.33,.33])for(const dz of [-.33,.33])box(.05,.73,.05,50.9+dx,.515,dz,im.wood,fit,'Table leg');
    // Electrical and sound control on the back of the sanctuary wall.
    function label(text,w,h,x,y,z){
      const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const g=c.getContext('2d');
      g.fillStyle='#f4f1e8';g.fillRect(0,0,c.width,c.height);g.fillStyle='#2b3a36';g.font=`bold ${Math.round(c.height*.42)}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(text,c.width/2,c.height/2);
      const m=new T.MeshBasicMaterial({map:new T.CanvasTexture(c)});m.map.colorSpace=T.SRGBColorSpace;m.name=`Label · ${text}`;
      const plane=mesh(new T.PlaneGeometry(w,h),m,fit,`Label · ${text}`);plane.position.set(x,y,z);plane.rotation.y=Math.PI/2;plane.castShadow=false;return plane;
    }
    const steel=new T.MeshStandardMaterial({color:'#c9ccc8',roughness:.45,metalness:.55});steel.name='Powder-coated steel enclosure';
    const dark=new T.MeshStandardMaterial({color:'#1d2124',roughness:.5,metalness:.3});dark.name='Equipment rack black';
    const wx=SX+.12; // room face of the back wall
    const boards=[
      {z:-1.55,w:.8,h:1.1,y:1.75,text:'Main board (MSB)'},
      {z:-.55,w:.8,h:.9,y:1.85,text:'Lighting L1–L7 · scenes'},
      {z:.4,w:.6,h:.7,y:1.95,text:'Fans · speed control'},
    ];
    // DB-2: small sub-board for the towers, façade and entrance, inside the
    // main doors on the entrance wall (left of the main door), fed from DB-1.
    box(.16,.62,.46,2.73,1.5,-3.3,steel,fit,'Wall enclosure · DB-2 towers & entrance');
    label('DB-2 Towers',.4,.09,2.82,1.72,-3.3);
    for(const [i,c] of ['#4cae5d','#4cae5d','#d9534f'].entries()){const m=new T.MeshBasicMaterial({color:c});m.name='DB-2 indicator';box(.02,.03,.03,2.82,1.5,-3.42+i*.12,m,fit,'DB-2 indicator');}
    for(const b of boards){
      box(.2,b.h,b.w,wx+.1,b.y,b.z,steel,fit,`Wall enclosure · ${b.text}`);
      box(.01,b.h-.08,.01,wx+.205,b.y,b.z+b.w*.32,mat.metal,fit,'Enclosure handle');
      label(b.text,b.w*.92,.12,wx+.206,b.y+b.h/2+.09,b.z);
    }
    box(.05,.05,3.1,wx+.04,2.42,-.55,steel,fit,'Cable tray');
    // Sound rack: amplifiers, DSP, wireless microphone receivers.
    box(.8,1.6,.62,wx+.48,.95,1.4,dark,fit,'19-inch sound rack');
    const ledMat=new T.MeshBasicMaterial({color:'#5df08a'});ledMat.name='Status LEDs';
    for(let k=0;k<6;k++){box(.02,.16,.52,wx+.885,.45+k*.2,1.4,steel,fit,'Rack unit face');box(.02,.025,.025,wx+.9,.45+k*.2,1.62,ledMat,fit,'Rack status LED');}
    label('Sound · amps · DSP · mics',.56,.1,wx+.882,1.68,1.4);
    label('Phòng đồ lễ · Service room',.9,.14,52.98-.01,2.85,0).rotation.y=-Math.PI/2;
    const nodes=[];building.traverse(o=>{if(o.isMesh)nodes.push(o);});
    // Warm plaster window reveals, bronze rosettes, richer door-leaf panels.
    for(const o of nodes) {
      if(o.name!=='Small pew end cross arm' && /rosette ring|rosette ray|cap rib|cross support|cross arm|cross shaft/i.test(o.name))o.material=mat.darkTrim;
      if(o.name==='Schematic bell louver'){o.material=mat.wood;o.rotation.x=.18;}
      if(/Open side door leaf|Open entrance door leaf|Door leaf panel/.test(o.name)&&o.geometry.type==='BoxGeometry') {
        const {width:w,height:h,depth:d}=o.geometry.parameters;
        if(w>.65&&h>2) {
          for(const face of [-1,1])for(let row=0;row<3;row++) {
            const panel=box(w*.71,h*.22,.023,0,-h*.31+row*h*.31,face*(d/2+.015),im.woodInset,o,'Raised timber door panel');
            panel.userData.source='New exterior and interior references · proposed joinery';
          }
        }
      }
      if(o.name==='Proposed limestone paving grid'||o.material?.name==='Proposed limestone paving grid')surface(o.material,'marble',3.6,'#faf4e7',.32,.007);
    }
    // Add flowing brass arms to the retained candle positions.
    const chandeliers=[];interior.group.traverse(o=>{if(o.name.startsWith('Proposed nave chandelier'))chandeliers.push(o);});
    for(const chandelier of chandeliers) {
      const obsolete=chandelier.children.filter(o=>/ring|radial support|candle arm/.test(o.name));obsolete.forEach(o=>o.removeFromParent());
      for(let j=0;j<8;j++) {
        const a=j*Math.PI/4,points=[[.05,.25],[.22,-.12],[.58,-.20],[.9,-.08],[1.02,.25]].map(([r,y])=>new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r));
        mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),24,.024,8,false),im.brass,chandelier,'Curved brass chandelier arm');
      }
      const orb=mesh(new T.SphereGeometry(.19,20,12),im.brass,chandelier,'Turned chandelier body');orb.scale.y=1.45;orb.position.y=.08;
    }
    // Continuous tile ridge caps give a real silhouette without thousands of tile meshes.
    for(let x=5;x<53.35;x+=.42) {
      const cap=mesh(new T.CylinderGeometry(.145,.145,.43,10,1,true,0,Math.PI),mat.roof,roofs,'Terracotta half-round ridge cap');
      cap.rotation.z=Math.PI/2;cap.position.set(x,12.48,0);
    }
    // Low, simple planting: exactly two rows, clear of the facade and steps.
    // All foliage is deterministic geometry; no remote images or extra scenery.
    const landscape=new T.Group();landscape.name='Two rows of courtyard trees';building.add(landscape);
    const bark=new T.MeshStandardMaterial({color:'#66513a',roughness:1});
    const foliage=['#344a26','#496230','#627846'].map(color=>new T.MeshStandardMaterial({color,roughness:1,side:T.DoubleSide}));
    // Presentation-only landscape: the site has not been surveyed. Keep the
    // existing stair approaches and forecourt on their original surface.
    const grassCanvas=document.createElement('canvas');grassCanvas.width=grassCanvas.height=256;
    const grassContext=grassCanvas.getContext('2d');grassContext.fillStyle='#7c8d65';grassContext.fillRect(0,0,256,256);
    let grassSeed=30102026;const grassRand=()=>{grassSeed=(Math.imul(grassSeed,1664525)+1013904223)>>>0;return grassSeed/4294967296;};
    for(let i=0;i<4500;i++){
      const x=grassRand()*256,y=grassRand()*256,light=grassRand()>.5;
      grassContext.fillStyle=light?'rgba(194,204,155,.13)':'rgba(45,67,34,.13)';
      grassContext.fillRect(x,y,1+grassRand()*2,1+grassRand()*3);
    }
    const grassMap=window.CHURCH_TEXTURES?.create(T,grassCanvas)||new T.CanvasTexture(grassCanvas);
    grassMap.colorSpace=T.SRGBColorSpace;grassMap.wrapS=grassMap.wrapT=T.RepeatWrapping;grassMap.repeat.set(.18,.18);grassMap.anisotropy=anisotropy;
    const grass=new T.MeshStandardMaterial({name:'Proposed grass · presentation only',map:grassMap,roughness:1,side:T.DoubleSide});
    const soil=new T.MeshStandardMaterial({name:'Proposed tree-bed soil',color:'#5e4b35',roughness:1});
    const bedGeo=new T.CircleGeometry(.66,32);
    for(const sign of [-1,1]) {
      const edge=[[-244,22.4],[-12,22.4],[3,22.35],[16,22.5],[30,22.35],[44,22.5],[58,22.4],[284,22.4]];
      const outline=edge.concat([[284,177],[-244,177]]).map(([x,z])=>new T.Vector2(x,-sign*z));
      const lawn=mesh(new T.ShapeGeometry(new T.Shape(outline)),grass,landscape,'Proposed lawn beyond courtyard');
      lawn.rotation.x=-Math.PI/2;lawn.position.y=-2.025;lawn.castShadow=false;
      lawn.userData={status:'CONCEPT / UNSURVEYED LANDSCAPE',source:'Illustrative site context; final grading and access pending'};
    }
    const crownGeo=new T.IcosahedronGeometry(1,1);
    const leafShape=new T.Shape();leafShape.moveTo(0,-.5);leafShape.quadraticCurveTo(.35,0,0,.5);leafShape.quadraticCurveTo(-.35,0,0,-.5);
    const leafGeo=new T.ShapeGeometry(leafShape,3);
    for(const sign of [-1,1])for(let tree=0;tree<8;tree++) {
      const x=4+tree*6.9,z=sign*23.2,h=3.8+rand()*.7;
      const trunk=mesh(new T.CylinderGeometry(.13,.23,h,9),bark,landscape,'Tree trunk');trunk.position.set(x,-2.08+h/2,z);
      const treeGroup=new T.Group();treeGroup.name=`Tree ${tree+1} · ${sign<0?'left':'right'} row`;landscape.add(treeGroup);
      for(let b=0;b<5;b++) {
        const a=b*Math.PI*2/5;rod([x,.2,z],[x+Math.cos(a)*1.2,h-2.1,z+Math.sin(a)*1.2],.055,bark,treeGroup,'Tree branch');
      }
      for(let j=0;j<80;j++) {
        const a=rand()*Math.PI*2,r=Math.sqrt(rand())*1.8,y=rand()*2.4;
        const leaf=mesh(crownGeo,foliage[Math.floor(rand()*3)],treeGroup,'Foliage cluster');
        leaf.position.set(x+Math.cos(a)*r,h-2.6+y,z+Math.sin(a)*r);
        leaf.scale.set(.22+rand()*.3,.25+rand()*.4,.22+rand()*.3);leaf.rotation.set(rand(),rand()*6,rand());
        for(let k=0;k<12;k++) {
          const blade=mesh(leafGeo,foliage[k%3],treeGroup,'Individual foliage leaf');
          blade.position.copy(leaf.position).add(new T.Vector3((rand()-.5)*1.1,(rand()-.5)*1.1,(rand()-.5)*1.1));
          blade.scale.set(.7,.7,.7);blade.rotation.set(rand()*6,rand()*6,rand()*6);
        }
      }
      const bed=mesh(bedGeo,soil,landscape,'Tree bed soil · presentation concept');bed.rotation.x=-Math.PI/2;bed.position.set(x,-1.99,z);bed.castShadow=false;
      bed.userData={status:'CONCEPT / UNSURVEYED LANDSCAPE',source:'Existing proposed tree rows; final planting and drainage pending'};
      const curb=mesh(new T.TorusGeometry(.72,.07,6,24),mat.trim,landscape,'Tree bed stone edging');curb.rotation.x=Math.PI/2;curb.position.set(x,-2.045,z);
    }
    // The central facade above the cornice follows the CAD file of 23 Oct 2026 (facade.js).
    window.CHURCH_FACADE?.prepare(ctx);
    // Open side porches of the parish priest's decision, 25 Oct 2026 (porches.js).
    window.CHURCH_PORCHES?.prepare(ctx);
    // Fourteen Stations of the Cross between the columns (stations.js, 25 Oct 2026).
    window.CHURCH_STATIONS?.prepare(ctx);
    // Tower bases (closed fronts, corner piers) and tower tops after the CAD file (towers.js, 25 Oct 2026).
    window.CHURCH_TOWERS?.prepare(ctx);
    // Porch parapets, the 9–10 side gables and the rear gable after the CAD file (roofline.js, 25 Oct 2026).
    window.CHURCH_ROOFLINE?.prepare(ctx);
    window.CHURCH_ENTRANCE_APPROACH?.prepare(ctx);
    // Project maps in metres before the legacy renderer merges material batches.
    const p=new T.Vector3(),normal=new T.Vector3(),normalMatrix=new T.Matrix3();
    building.updateMatrixWorld(true);scene.updateMatrixWorld(true);
    function projectUV(o) {
      if(!o.isMesh||!materialScale.has(o.material))return;
      const config=materialScale.get(o.material),g=o.geometry.clone(),pos=g.attributes.position,norm=g.attributes.normal,uv=new Float32Array(pos.count*2);
      normalMatrix.getNormalMatrix(o.matrixWorld);
      for(let j=0;j<pos.count;j++) {
        p.fromBufferAttribute(pos,j);normal.fromBufferAttribute(norm,j);
        if(config.kind==='wood') {
          // Grain follows the longest local member direction.
          const dim=g.parameters||{},width=dim.width||0,height=dim.height||0,depth=dim.depth||0;
          if(width>height&&width>depth){uv[j*2]=p.z/config.scale;uv[j*2+1]=p.x/config.scale;}
          else if(depth>height){uv[j*2]=p.x/config.scale;uv[j*2+1]=p.z/config.scale;}
          else {uv[j*2]=(Math.abs(normal.z)>.5?p.x:p.z)/config.scale;uv[j*2+1]=p.y/config.scale;}
        } else {
          p.applyMatrix4(o.matrixWorld);normal.applyMatrix3(normalMatrix).normalize();
          if(config.kind==='roof'){uv[j*2]=p.x/config.scale;uv[j*2+1]=p.z*1.24/config.scale;}
          else if(Math.abs(normal.y)>.6){uv[j*2]=p.x/config.scale;uv[j*2+1]=p.z/config.scale;}
          else {uv[j*2]=(Math.abs(normal.z)>.5?p.x:p.z)/config.scale;uv[j*2+1]=p.y/config.scale;}
        }
      }
      g.setAttribute('uv',new T.BufferAttribute(uv,2));o.geometry=g;
    }
    building.traverse(projectUV);
    scene.children.forEach(o=>{if(o.name==='Presentation ground'){o.scale.set(6,1,6);o.position.y=-2.16;o.updateMatrixWorld();projectUV(o);}});
    // Sky reflection, kept local and deterministic for file:// use and GLB export.
    const sky=document.createElement('canvas');sky.width=1024;sky.height=512;
    const sg=sky.getContext('2d'),gradient=sg.createLinearGradient(0,0,0,512);
    gradient.addColorStop(0,'#6393b9');gradient.addColorStop(.43,'#c8deed');gradient.addColorStop(.5,'#ede6d6');gradient.addColorStop(.56,'#a7a99c');gradient.addColorStop(1,'#797b6e');
    sg.fillStyle=gradient;sg.fillRect(0,0,1024,512);
    const glow=sg.createRadialGradient(210,130,1,210,130,85);glow.addColorStop(0,'rgba(255,244,209,1)');glow.addColorStop(1,'rgba(255,244,209,0)');sg.fillStyle=glow;sg.fillRect(0,0,1024,512);
    const environment=new T.CanvasTexture(sky);environment.mapping=T.EquirectangularReflectionMapping;environment.colorSpace=T.SRGBColorSpace;
    scene.environment=environment;scene.environmentIntensity=.6;
    scene.fog=new T.Fog(SKY.day.horizon,120,380);
    // Visible sky: a dome that travels with the camera, blue overhead and paling
    // to the fog colour at the horizon, so the far ground meets it without a line.
    // Display only: it gives no light, casts no shadow and is not part of the
    // building, its exports or any calculation. Drawing views look along the
    // horizon or straight down and so keep a plain pale ground.
    const skyMap=(stops,day=false)=>{
      const c=document.createElement('canvas');c.width=day?1024:8;c.height=512;
      const g=c.getContext('2d'),fade=g.createLinearGradient(0,0,0,512);
      for(const [at,colour] of stops)fade.addColorStop(at,colour);
      g.fillStyle=fade;g.fillRect(0,0,c.width,c.height);
      if(day){
        // Periodic value noise in azimuth. Long, broken streaks soften as
        // they approach the horizon and disappear before the ground colour.
        const pixels=g.getImageData(0,0,c.width,c.height), rgba=pixels.data;
        const hash=(i,j)=>{
          let h=Math.imul(i+541,374761393)+Math.imul(j+71,668265263);
          h=Math.imul(h^(h>>>13),1274126177); return ((h^(h>>>16))>>>0)/4294967296;
        };
        const noise=(u,v,period)=>{
          const x=Math.floor(u), y=Math.floor(v);
          const fx=u-x, fy=v-y, a=fx*fx*(3-2*fx), b=fy*fy*(3-2*fy);
          const i=((x%period)+period)%period, k=(i+1)%period;
          return (hash(i,y)*(1-a)+hash(k,y)*a)*(1-b)+(hash(i,y+1)*(1-a)+hash(k,y+1)*a)*b;
        };
        for(let y=3;y<248;y++)for(let x=0;x<c.width;x++){
          const u=x/c.width, v=y/c.height, sweep=.65*Math.sin(2*Math.PI*u);
          const warp=noise(u*5,v*12,5);
          const n=.53*noise(u*7,v*27+sweep,7)+.29*noise(u*17,v*65+warp*3,17)
            +.13*noise(u*39,v*150+warp*6,39)+.05*noise(u*89,v*320,89);
          const alpha=Math.min(.66,Math.max(0,(n-.46)*2.3))*Math.min(1,(248-y)/32,y/32);
          const i=(y*c.width+x)*4;
          rgba[i]+=(249-rgba[i])*alpha; rgba[i+1]+=(242-rgba[i+1])*alpha; rgba[i+2]+=(229-rgba[i+2])*alpha;
        }
        g.putImageData(pixels,0,0);
      }
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map;
    };
    ctx.skyMaps={day:skyMap(SKY.day.stops,true),evening:skyMap(SKY.evening.stops)};
    const dome=new T.Mesh(new T.SphereGeometry(300,32,16),new T.MeshBasicMaterial({map:ctx.skyMaps.day,side:T.BackSide,fog:false,depthTest:false,depthWrite:false,toneMapped:false}));
    dome.name='Sky dome · display only';dome.renderOrder=-1000;dome.frustumCulled=false;dome.matrixAutoUpdate=false;dome.raycast=()=>{};
    dome.onBeforeRender=(r,s,camera)=>dome.matrixWorld.copyPosition(camera.matrixWorld);
    scene.add(dome);ctx.skyDome=dome;
    sun.position.set(-31,39,-58);sun.target.position.set(20,9,0);
    sun.shadow.mapSize.set(lightGraphics?1024:4096,lightGraphics?1024:4096);
    Object.assign(sun.shadow.camera,{left:-48,right:48,top:47,bottom:-39,near:.5,far:180});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035;sun.shadow.bias=-.00008;
    // Restrained facade illumination: four static spot lights in evening only.
    ctx.facadeLights=[];
    for(const z of [-10.153,10.153]) {
      const lamp=new T.SpotLight('#ffd098',0,65,.25,.55,1.5);lamp.position.set(-9,1.1,z);lamp.target.position.set(2.45,19,z);lamp.castShadow=false;scene.add(lamp,lamp.target);ctx.facadeLights.push(lamp);
    }
    for(const sign of [-1,1]) {
      const lamp=new T.SpotLight('#ffce96',0,50,.75,.8,1.5);lamp.position.set(27,1,sign*18);lamp.target.position.set(30,5,sign*10.4);lamp.castShadow=false;scene.add(lamp,lamp.target);ctx.facadeLights.push(lamp);
    }
    const centralWash=new T.SpotLight('#ffd49e',0,65,.85,.85,1.5);
    centralWash.position.set(-12,2,0);centralWash.target.position.set(2.4,9,0);scene.add(centralWash,centralWash.target);ctx.facadeLights.push(centralWash);
    data.revision='REFERENCE-REALISM-2026-10-05';
    data.refinement={date:'2026-10-05',mainOuterPlinthWidth:22.489,wingOuterPlinthWidth:28.158,frontPlatformWidth:27.084,frontPlatformRise:1.6,sideLandings:6,sideFlights:8,rearStairs:0,sideDoorPlane:10.414,stairRisersPerFlight:12,stairRiserHeight:1.76/12,treeRows:2,treeCount:16,stairCountStatus:'Proposed; measured floor levels retained',references:window.CHURCH_REFERENCES.map(r=>r.url)};
    data.assumptions=data.assumptions.filter(s=>!s.startsWith('The broad supporting plinth')&&!s.startsWith('Neutral and warm colors'));
    data.assumptions.push('Main plinth 22.489 m and projecting wing plinth 28.158 m use the plan overall witnesses. Structural axes and the 2.835 m projection per side remain fixed. P05 entrance steps return around the forecourt on both sides; the widest drawn nosing is approximately 27.084 m and the forecourt is 1.600 m above the courtyard. Heights and construction are not approved.');
    data.assumptions.push('Exterior side doors now occupy the same outer wall plane as the windows, following the latest user correction. Doors open in Walk mode. Tower front arches remain open with the existing rear wall plane visible beyond.');
    data.assumptions.push('The sanctuary frame uses the three-lobed central and side arch silhouettes from section sheet 5. Curvature, relief depth and placement at axis 10 remain visual reconstructions pending a detailed longitudinal section.');
    data.assumptions.push('Side access follows the plan and the corrected side reference: paired flights at the first doorway, single flights flanking the projecting bay. Stair count, tread run, balustrade profiles and exact landing edges are proposed.');
    data.assumptions.push('Ivory plaster, stone trim, terracotta tiles, rubble plinth and timber shafts follow the selected images. The finishes are proposed. Two rows of eight trees, lawn and tree-bed soil are unsurveyed presentation concepts; grading, planting, drainage and circulation require site design.');
    ctx.palettes=new Map();for(const m of materialScale.keys())ctx.palettes.set(m,{color:m.color.clone(),map:m.map,bump:m.bumpMap});
    api.stats={sideFlights:8,sideLandings:6,texturedMaterials:materialScale.size,lightGraphics};
    api.measurements=data.refinement;
    building.userData.refinement=data.refinement;
    building.userData.assumptions=data.assumptions;
    window.CHURCH_SANCTUARY?.prepare(ctx);
    window.CHURCH_DECORATION?.prepare(ctx);
    // Interior finish study, 10 Nov 2026: paving, skirting, cornice, ceiling panels, sanctuary details.
    window.CHURCH_INTERIOR_FINISH?.prepare(ctx);
    // Design excellence stage 2, 20 Nov 2026: altar, ambo, credence and candlesticks (CONCEPT).
    window.CHURCH_SANCTUARY_FURNISHINGS?.prepare(ctx);
    // Courtyard tree canopies, 20 Nov 2026 (presentation only, unsurveyed landscape).
    window.CHURCH_LANDSCAPE_TREES?.prepare(ctx);
    // Plinth rubble, granite paving and the designed courtyard, 20 Nov 2026 (CONCEPT, site unsurveyed).
    window.CHURCH_SITE_STONE?.prepare(ctx);
    // Façade grandeur, 20 Nov 2026: exterior daylight balance and stone tone hierarchy (CONCEPT, display only).
    window.CHURCH_FACADE_GRANDEUR?.prepare(ctx);
    applyJoineryColours();
    applyGlass();
    finish(true);
  }

  // Keep the material and texture handles stable through load, batching and
  // neutral/reference switches. The embedded photos work offline on file://.
  function timberMaps(grain, detail) {
    const { THREE: T, renderer, woodGrain } = context;
    const cacheKey = detail || grain;
    if (woodGrain.has(cacheKey)) return woodGrain.get(cacheKey);
    const entry = window.CHURCH_WOOD_GRAIN_TEXTURES?.[grain];
    if (!entry || typeof window.Image !== 'function') return {};
    const light = new URLSearchParams(location.search).get('graphics') === 'light';
    function texture(key, space, fallback) {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = light ? 384 : 768;
      const g = canvas.getContext('2d');
      g.fillStyle = fallback; g.fillRect(0, 0, canvas.width, canvas.height);
      const map = new T.CanvasTexture(canvas);
      map.name = `Photographic timber · ${grain} ${key}${detail ? " · panel" : ""}`;
      map.colorSpace = space;
      map.wrapS = map.wrapT = T.RepeatWrapping;
      map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      if (light) map.userData.displayResample = { kind: 'resampled display texture', source: [768, 768], display: [384, 384], mode: 'light' };
      const image = new window.Image();
      image.onload = () => {
        g.imageSmoothingQuality = 'high';
        // A translucent dark stain settles the light/dark bands in the source photograph.
        if (key === 'colour') {
          g.fillStyle = grain === 'pews' ? '#785540' : '#684637';
          g.fillRect(0, 0, canvas.width, canvas.height);
          g.globalAlpha = grain === 'pews' ? .34 : .28;
        }
        g.drawImage(image, 0, 0, canvas.width, canvas.height);
        g.globalAlpha = 1;
        detail?.(g, canvas.width, key);
        map.needsUpdate = true;
        window.CHURCH_PERFORMANCE?.invalidate();
      };
      image.onerror = () => console.error('Could not decode timber texture: ' + map.name);
      image.src = entry[key];
      return map;
    }
    const maps = {
      map: texture('colour', T.SRGBColorSpace, grain === 'pews' ? '#a88972' : '#735140'),
      bumpMap: texture('height', T.NoColorSpace, '#808080')
    };
    woodGrain.set(cacheKey, maps);
    return maps;
  }

  function stainedTimber(source, name, grain, color, roughness, detail) {
    const material = source.clone();
    material.name = name;
    material.color.set(color);
    Object.assign(material, timberMaps(grain, detail), { roughness, bumpScale: .00022, envMapIntensity: .30 });
    context.palettes.set(material, { color: material.color.clone(), map: material.map, bump: material.bumpMap });
    return material;
  }

  // The long axis follows the board on rails, seats, backs and stiles. UVs
  // are in local metres, so opening a leaf keeps the grain on that leaf.
  function paintTimber(part, material, phase = 0, upright = false) {
    const T = context.THREE;
    const geometry = part.geometry.clone();
    geometry.computeBoundingBox();
    const size = geometry.boundingBox.getSize(new T.Vector3());
    const axes = [0, 1, 2].sort((a, b) => size.getComponent(b) - size.getComponent(a));
    if (upright) { axes.splice(axes.indexOf(1), 1); axes.unshift(1); }
    const [along, middle, thin] = axes;
    const position = geometry.attributes.position, normal = geometry.attributes.normal;
    const uv = new T.BufferAttribute(new Float32Array(position.count * 2), 2);
    const p = new T.Vector3(), n = new T.Vector3();
    for (let i = 0; i < position.count; i++) {
      p.fromBufferAttribute(position, i); n.fromBufferAttribute(normal, i);
      const end = Math.abs(n.getComponent(along)) > .7;
      const across = end || Math.abs(n.getComponent(thin)) < Math.abs(n.getComponent(middle)) ? thin : middle;
      uv.setXY(i, p.getComponent(end ? middle : along) / 2.35 + phase, p.getComponent(across) / 1.10 + phase * .37);
    }
    geometry.setAttribute('uv', uv);
    part.geometry = geometry;
    part.material = material;
  }

  function applyJoineryColours() {
    const { building, mat, interior: { materials } } = context;
    const door = stainedTimber(mat.wood, 'Doors · red-brown timber', 'joinery', '#e4d1c9', .56);
    const doorPanel = stainedTimber(materials.woodInset, 'Doors · recessed red-brown timber', 'joinery', '#d4bfb5', .59);
    const doorEdge = stainedTimber(mat.wood, 'Doors · red-brown timber mouldings', 'joinery', '#ead9d1', .53);

    for (const group of Object.values(doorGroups)) group.traverse(part => {
      if (!part.isMesh) return;
      const phase = part.position.y * .19 + part.position.x * .23;
      if (/^(Recessed carved timber panel|Timber rosette relief|Carved rosette petal)$/.test(part.name)) paintTimber(part, doorPanel, phase, true);
      if (/^Raised panel (horizontal|vertical) frame$/.test(part.name)) paintTimber(part, doorEdge, phase);
      if (part.material === mat.wood && /^(Open timber door leaf|Exterior timber door leaf|Door panel(?: |$))/.test(part.name)) paintTimber(part, door, phase);
      if (/^(Window timber shutter leaf|Shutter stile)$/.test(part.name)) paintTimber(part, door, phase);
      if (/^(Shutter rail|Shutter lattice bar|Shutter diamond moulding|Shutter lancet moulding|Shutter shaped timber moulding)$/.test(part.name)) paintTimber(part, doorEdge, phase);
      if (part.name === 'Shutter recessed solid field') paintTimber(part, door, phase, true);
      if (part.name === 'Shutter inset panel') paintTimber(part, doorPanel, phase, true);
    });
    building.traverse(part => {
      if (!part.isMesh) return;
      if (part.name === 'Inner window timber transom field') paintTimber(part,doorPanel);
      if (/^(Window timber transom|Inner window timber transom bead|Inner window carved lotus and vine)$/.test(part.name)) paintTimber(part,doorEdge);
      // Fixed façade and rear meshes already carry their builder's per-part UVs.
      if (part.material===mat.wood&&/^(Triple window |Rear fixed window )/.test(part.name)) part.material = /rail|transom/.test(part.name) ? doorEdge : door;
    });
  }

  function finish(reference=true) {
    if(!context)return;
    for(const [material,original] of context.palettes) {
      material.color.copy(reference?original.color:new context.THREE.Color('#dfded7'));
      material.map=reference?original.map:null;material.bumpMap=reference?original.bump:null;material.needsUpdate=true;
    }
  }
  function applyGlass(){
    if(!context?.artGlass)return;
    const T=context.THREE,night=lightMode==='evening';
    for(const {m,map,bump,rough,clearOpacity=.14,clearReflection=.85} of context.artGlass){
      m.transparent=true;m.depthWrite=false;m.side=T.DoubleSide;m.metalness=0;
      if(glassKind==='stained'&&map){
        m.map=m.emissiveMap=map;m.color.set('#ffffff');m.emissive.set('#ffffff');
        m.emissiveIntensity=night?.012:.24;m.opacity=.92;m.roughness=.44;
        m.bumpMap=bump;m.bumpScale=.002;m.roughnessMap=rough;
        m.clearcoat=.28;m.clearcoatRoughness=.16;m.envMapIntensity=.72;
      }else{
        m.map=m.emissiveMap=m.bumpMap=m.roughnessMap=null;m.color.set('#edf6f5');m.emissive.set('#000000');
        m.emissiveIntensity=0;m.opacity=clearOpacity;m.roughness=.045;
        m.clearcoat=.35;m.clearcoatRoughness=.08;m.envMapIntensity=clearReflection;
      }
      m.needsUpdate=true;
    }
  }
  function setGlass(kind){
    glassKind=kind==='stained'?'stained':'clear';
    if(context){applyGlass();context.renderer.shadowMap.needsUpdate=true;}
    return glassKind;
  }
  function lighting(mode) {
    if(!context)return;
    lightMode=mode==='evening'?'evening':'day';applyGlass();
    window.CHURCH_DISPLAY_FINISH?.lighting(lightMode);
    const {scene,sun,fill,hemisphere,renderer,interior,facadeLights}=context,night=mode==='evening';
    scene.background.set(SKY[lightMode].horizon);scene.fog.color.copy(scene.background);
    if(context.skyDome)context.skyDome.material.map=context.skyMaps[lightMode];
    scene.environmentIntensity=night?.18:.6;
    hemisphere.color.set(night?'#9bb1cf':'#d9edff');hemisphere.groundColor.set(night?'#4c4038':'#b4a28a');hemisphere.intensity=night?.22:.91;
    sun.color.set(night?'#adbedc':'#fff0d5');sun.intensity=night?.09:3.15;
    fill.color.set(night?'#a5bada':'#d2e3f4');fill.intensity=night?.1:.33;
    renderer.toneMappingExposure=night?1.12:1;
    // Reset from the interior's registered values, so repeated toggles never compound.
    interior.setLighting(mode);
    window.CHURCH_INTERIOR_FINISH?.lighting(lightMode,interior);
    const dayBounce=window.CHURCH_FACADE_GRANDEUR?.lighting(lightMode) ?? 0;
    // Display daylight stays with the scene as the camera crosses an opening.
    window.CHURCH_SIMULATOR?.persistentLighting?.daylight?.(night?0:1,dayBounce);
    interior.lights.forEach(light=>{light.intensity*=night?1.9:.95;});
    facadeLights.forEach((light,index)=>{light.intensity=night?(index<2?430:index===4?450:230):0;});
    renderer.shadowMap.needsUpdate=true;
  }
})();
