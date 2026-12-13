/* Indexed display buffers. Original model objects remain the source for picking,
 * export, collisions and engineering data. No vertex welding or simplification.
 */
(() => {
  'use strict';
  function merge(THREE, parts) {
    let vertices = 0, indices = 0;
    for (const { geo } of parts) {
      vertices += geo.attributes.position.count;
      indices += geo.index ? geo.index.count : geo.attributes.position.count;
    }
    const position = new Float32Array(vertices * 3), normal = new Float32Array(vertices * 3);
    const uv = new Float32Array(vertices * 2);
    const index = vertices > 65535 ? new Uint32Array(indices) : new Uint16Array(indices);
    const p = new THREE.Vector3(), n = new THREE.Vector3(), nm = new THREE.Matrix3();
    let vertexOffset = 0, indexOffset = 0;
    for (const { geo, matrix, flipWinding = false } of parts) {
      // Work on one temporary geometry at a time only if normals are absent.
      const g = geo.attributes.normal ? geo : geo.clone();
      if (!g.attributes.normal) g.computeVertexNormals();
      const a = g.attributes;
      if (matrix) nm.getNormalMatrix(matrix);
      for (let i = 0; i < a.position.count; i++) {
        p.fromBufferAttribute(a.position, i);
        n.fromBufferAttribute(a.normal, i);
        if (matrix) {
          p.applyMatrix4(matrix);
          n.applyNormalMatrix(nm);
        }
        p.toArray(position, (vertexOffset + i) * 3);
        n.toArray(normal, (vertexOffset + i) * 3);
        if (a.uv) { uv[(vertexOffset + i) * 2] = a.uv.getX(i); uv[(vertexOffset + i) * 2 + 1] = a.uv.getY(i); }
      }
      const count = g.index ? g.index.count : a.position.count;
      for (let i = 0; i < count; i++) index[indexOffset + i] = vertexOffset + (g.index ? g.index.getX(i) : i);
      if (flipWinding) for (let i = indexOffset; i < indexOffset + count; i += 3) {
        const second = index[i + 1];
        index[i + 1] = index[i + 2];
        index[i + 2] = second;
      }
      vertexOffset += a.position.count; indexOffset += count;
      if (g !== geo) g.dispose();
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.BufferAttribute(position, 3));
    out.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
    out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    out.setIndex(new THREE.BufferAttribute(index, 1));
    out.computeBoundingBox(); out.computeBoundingSphere();
    return out;
  }
  function build(THREE, building, displayRoot) {
    const batches = new Map();
    // Optional construction-layer key (construction.js). Parts are ordered by
    // layer so each layer is one contiguous index range of the merged buffer;
    // the site view shows, ghosts or hides a layer through draw groups
    // without copying geometry. Normal viewing ignores the ranges.
    const layerOf = window.CHURCH_CONSTRUCTION?.layerOf;
    building.updateMatrixWorld(true);
    for (const source of building.children) {
      const display = new THREE.Group();
      display.name = source.name; displayRoot.add(display); batches.set(source, display);
      const materials = new Map();
      source.traverse(object => {
        if (!object.isMesh || Array.isArray(object.material)) return;
        const material = object.material;
        if (!materials.has(material)) materials.set(material, []);
        materials.get(material).push({ geo: object.geometry, matrix: object.matrixWorld, layer: layerOf ? layerOf(object, source) : '' });
      });
      for (const [material, unordered] of materials) {
        const order = [...new Set(unordered.map(part => part.layer))];
        const parts = layerOf ? order.flatMap(layer => unordered.filter(part => part.layer === layer)) : unordered;
        const ranges = [];
        let start = 0;
        for (const part of parts) {
          const count = part.geo.index ? part.geo.index.count : part.geo.attributes.position.count;
          const last = ranges[ranges.length - 1];
          if (last && last.layer === part.layer) last.count += count;
          else ranges.push({ layer: part.layer, start, count });
          start += count;
        }
        const mesh = new THREE.Mesh(merge(THREE, parts), material);
        mesh.userData.layerRanges = ranges;
        mesh.castShadow = mesh.receiveShadow = true;
        // Display architecture is static. Visibility/material switches remain live.
        mesh.matrixAutoUpdate = false;
        display.add(mesh);
      }
      display.matrixAutoUpdate = false;
    }
    // This retained hierarchy is an immutable source/picking/export model. Its
    // transforms were resolved above; doors/frame/seating change visibility only.
    // Dynamic equipment lives separately in the simulator's scene group.
    building.traverse(object => { object.matrixAutoUpdate = false; object.matrixWorldAutoUpdate = false; });
    displayRoot.matrixAutoUpdate = false;
    return batches;
  }
  window.CHURCH_BATCHES = { merge, build };
})();
