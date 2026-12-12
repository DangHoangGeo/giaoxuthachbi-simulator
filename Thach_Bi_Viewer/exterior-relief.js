/* CONCEPT · exterior stone shading only. Build a small orthographic depth
 * image of each elevation once from the assembled masonry. Retain only local
 * shade and depth, never a second copy of a mesh or a new scene pass.
 * Model metres, +Y up. See docs/decoration-finishes.md. */
(() => {
  'use strict';

  // The lower two strips cover the arcades, including their projecting wings.
  // Above them the two towers have separate side views extended to the cross.
  // These are cropping rectangles with margins, not design dimensions.
  const width = 56, height = 72;
  const views = [
    // axis toward observer, horizontal axis, depth origin, u limits, y limits, atlas origin
    ['-x', 'z', -6, -14, 14, 0, 38, 0, 34],
    ['+x', 'z', 52, -12, 12, 0, 18, 28, 34],
    ['-z', 'x',  9,  -2, 54, 0, 17, 0, 0],
    ['+z', 'x',  9,  -2, 54, 0, 17, 0, 17],
    ['-z', 'x',  9,  -2,  6, 16, 36, 28, 52],
    ['+z', 'x',  9,  -2,  6, 16, 36, 36, 52]
  ];

  // Orthographic triangle scan conversion. Work in pixel centres. Interpolate
  // depth across sloping pediments, cylindrical mouldings and carved leaves.
  function raster(parts, view, scale) {
    const [axis, u, origin, left, right, bottom, top] = view;
    const w = (right-left)*scale, h = (top-bottom)*scale;
    const depth = new Float32Array(w*h);
    const sign = axis[0] === '-' ? -1 : 1, d = axis[1];
    const p = { x:0, y:0, z:0 };
    let scratch = new Float32Array(1024);
    for (const {geometry, matrixWorld, box} of parts) {
      if (box.max[u] < left || box.min[u] > right || box.max.y < bottom || box.min.y > top ||
          sign * (sign > 0 ? box.max[d] : box.min[d]) <= origin ||
          sign * (sign > 0 ? box.min[d] : box.max[d]) >= origin+8) continue;
      const a = geometry.attributes.position, index = geometry.index?.array, m = matrixWorld.elements;
      if (scratch.length < a.count*3) scratch = new Float32Array(a.count*3);
      for (let i=0; i<a.count; i++) {
        const x=a.getX(i), y=a.getY(i), z=a.getZ(i);
        p.x=m[0]*x+m[4]*y+m[8]*z+m[12];
        p.y=m[1]*x+m[5]*y+m[9]*z+m[13];
        p.z=m[2]*x+m[6]*y+m[10]*z+m[14];
        scratch[3*i]=(p[u]-left)*scale-.5;
        scratch[3*i+1]=(p.y-bottom)*scale-.5;
        scratch[3*i+2]=sign*p[d]-origin;
      }
      const count = index ? index.length : a.count;
      for (let i=0; i<count; i+=3) {
        const a0 = index ? index[i]*3 : i*3, b = index ? index[i+1]*3 : a0+3, c = index ? index[i+2]*3 : a0+6;
        const x=scratch[a0], y=scratch[a0+1], z=scratch[a0+2];
        const bx=scratch[b], by=scratch[b+1], cx=scratch[c], cy=scratch[c+1];
        const x0=Math.max(0,Math.ceil(Math.min(x,bx,cx))), x1=Math.min(w-1,Math.floor(Math.max(x,bx,cx)));
        const y0=Math.max(0,Math.ceil(Math.min(y,by,cy))), y1=Math.min(h-1,Math.floor(Math.max(y,by,cy)));
        if (x0>x1 || y0>y1) continue;
        const det=(bx-x)*(cy-y)-(by-y)*(cx-x);
        if (Math.abs(det)<1e-7) continue;
        const du=(cy-y)/det, dv=(y-by)/det;
        for (let row=y0; row<=y1; row++) {
          let s=(x0-x)*du-(row-y)*(cx-x)/det, t=(x0-x)*dv+(row-y)*(bx-x)/det;
          for (let col=x0; col<=x1; col++, s+=du, t+=dv) {
            if (s<-.00001 || t<-.00001 || s+t>1.00001) continue;
            const value=z+s*(scratch[b+2]-z)+t*(scratch[c+2]-z);
            if (value>depth[row*w+col] && value<8) depth[row*w+col]=value;
          }
        }
      }
    }
    return {depth,w,h};
  }

  // Compare nearby stone at three scales. Ignore large depth discontinuities
  // across a doorway. A slight overhead bias darkens the undersides of ledges.
  function bake(parts, view, scale, bytes) {
    const {depth,w,h} = raster(parts, view, scale);
    const stride=width*scale, start=(view[8]*stride+view[7])*scale;
    const offsets = [1,-1,w,-w,w+1,w-1,1-w,-1-w];
    for (let y=8; y<h-8; y++) for (let x=8; x<w-8; x++) {
      const i=y*w+x, z=depth[i];
      if (!z) continue;
      let shade=0;
      for (let j=0; j<8; j++) {
        const k=offsets[j];
        const near=depth[i+k]-z, mid=depth[i+k*3]-z, far=depth[i+k*8]-z;
        const a=near<.65 ? Math.min(1,near*32) : 0;
        const b=mid<.65 ? Math.min(1,mid*10) : 0;
        const c=far<.65 ? Math.min(1,far*4) : 0;
        const weight=j===2 || j===4 || j===5 ? 1.35 : .85;
        shade+=weight*(.44*Math.max(0,a)+.34*Math.max(0,b)+.22*Math.max(0,c));
      }
      const out=2*(start+y*stride+x);
      bytes[out]=Math.min(255,Math.round(shade*38));
      bytes[out+1]=Math.round(z*255/8);
    }
    // Smooth single-texel steps at the arch edges without bleeding shade
    // through an opening or averaging the depth used to reject other faces.
    const line=new Uint8Array(w);
    for (let y=8; y<h-8; y++) {
      const row=2*(start+y*stride);
      for (let x=8; x<w-8; x++) {
        const j=row+x*2;
        line[x]=(bytes[j]*4+bytes[j-2]+bytes[j+2]+bytes[j-2*stride]+bytes[j+2*stride]+4)>>3;
      }
      for (let x=8; x<w-8; x++) bytes[row+2*x]=line[x];
    }
  }

  function prepare({ THREE: T, exterior, mat, renderer }) {
    if (!exterior || !renderer.isWebGLRenderer || window.CHURCH_TEXTURES?.stats().mode==='light') return;
    const scale = Math.min(40, Math.floor(renderer.capabilities.maxTextureSize/height));
    if (scale<24) return;
    const start=performance.now();
    const materials=new Set([mat.wall,mat.trim,mat.darkTrim,mat.cap]);
    const parts=[];
    exterior.updateWorldMatrix(true,true);
    exterior.traverse(o => {
      if (!o.isMesh) return;
      if (/^(Arcade · cream passage face|Arcade mouldings · cream passage face|Side walls · cream room face|Rear wall · cream room face|Portal leaf relief · grey limestone)$/.test(o.material.name))
        materials.add(o.material);
      if (!materials.has(o.material)) return;
      const geometry=o.geometry;
      if (!geometry.boundingBox) geometry.computeBoundingBox();
      parts.push({geometry, matrixWorld:o.matrixWorld, box:geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)});
    });
    const bytes=new Uint8Array(2*width*height*scale*scale);
    for (const view of views) bake(parts,view,scale,bytes);
    const texture=new T.DataTexture(bytes,width*scale,height*scale,T.RGFormat);
    texture.name='Exterior · masonry contact and depth';
    texture.minFilter=T.LinearMipmapLinearFilter;
    texture.magFilter=T.LinearFilter;
    texture.generateMipmaps=true;
    texture.needsUpdate=true;

    // Match the receiving surface to the stored depth. A pier seen in front of
    // another wall must never print its carving through onto the room side.
    // The complete façade must leave no marks in the isolated site layers.
    const enabled = { get value() { return window.CHURCH_CONSTRUCTION?.state().open ? 0 : 1; } };
    const select = views.map(([axis,u,origin,left,right,bottom,top,x,y]) => `
      if (${axis[0]}stoneN.${axis[1]} > 0.65 && stoneP.${u} >= ${left}.0 && stoneP.${u} < ${right}.0 &&
          stoneP.y >= ${bottom===16 ? 16.5 : bottom.toFixed(1)} && stoneP.y < ${top}.0 && ${axis[0]}stoneP.${axis[1]} > ${origin}.0) {
        atlasUV = vec2(stoneP.${u},stoneP.y) + vec2(${x-left}.0,${y-bottom}.0);
        stoneDepth = ${axis[0]}stoneP.${axis[1]} - ${origin}.0;
      }`).join('');
    for (const m of materials) {
      const previous=m.onBeforeCompile, key=m.customProgramCacheKey();
      m.customProgramCacheKey=()=>key+'|stone-contact';
      m.onBeforeCompile=function(shader, r) {
        previous.call(this,shader,r);
        shader.uniforms.stoneContact={value:texture};
        shader.uniforms.stoneStrength=enabled;
        const anchor='#include <normal_fragment_maps>';
        shader.fragmentShader='uniform sampler2D stoneContact; uniform float stoneStrength;\n'+shader.fragmentShader.replace(anchor,`${anchor}
          #ifdef USE_BUMPMAP
            vec3 stoneP=cameraPosition-(vec4(vViewPosition,0.0)*viewMatrix).xyz;
            vec3 stoneN=transformNormalByInverseViewMatrix(normal,viewMatrix);
            vec2 atlasUV=vec2(0.0);
            float stoneDepth=-1.0;
            ${select}
            vec2 field=texture2D(stoneContact, atlasUV/vec2(${width}.0,${height}.0)).rg;
            float matchDepth=1.0-smoothstep(0.05,0.24,abs(field.g*8.0-stoneDepth));
            // Mineral wash. Reuse the seamless trowel texture on two scales,
            // aligned through adjoining piers without a grid of painted joints.
            vec2 wallUV=vec2(stoneP.x+stoneP.z,stoneP.y);
            float mineral=texture2D(bumpMap,wallUV*.19).r+texture2D(bumpMap,wallUV*1.21).r;
            float wash=clamp((mineral-1.38)*1.35,-.115,.075);
            diffuseColor.rgb *= 1.0 + stoneStrength*matchDepth*(wash-vec3(.73,.76,.79)*field.r);
          #endif`);
      };
    }
    window.CHURCH_EXTERIOR_RELIEF.stats={parts:parts.length, scale, bytes:bytes.length, buildMs:Math.round(performance.now()-start)};
  }
  window.CHURCH_EXTERIOR_RELIEF={prepare};
})();
