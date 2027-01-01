  // background pieces don't cast shadows; robots, balls, capsules and the arena walls still do
  {const keep=new Set;const mark=o=>o.traverse(c=>keep.add(c));seats.forEach(q=>mark(q.root));pool.forEach(q=>mark(q.q));mark(cap);posts.forEach(p=>mark(p.q));sc.traverse(o=>{if(o.isMesh&&!keep.has(o))o.castShadow=false})}
  let lowQ=0;
  const quality=q=>{lowQ=q;rn.setPixelRatio(q?1:Math.min(2,devicePixelRatio||1));sun.castShadow=!q;rn.shadowMap.enabled=!q;sc.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>m.needsUpdate=true)});
    for(const c of cranes){c.arm.visible=!q;c.mats.forEach(m=>m.visible=!q)}welder.root.visible=!q;drones.forEach(d=>d.q.visible=!q);beacons.forEach(b=>b.beam.visible=!q);place()};
  // fewer draw calls: a few seconds in, the factory's still background pieces (anything that hasn't moved or changed color) are
  // merged into one mesh per look, so the whole backdrop costs dozens of draws instead of hundreds
  {const far=16,samples=new Map,V=new T.Vector3();let n=0;
    const zoneS=new Set([snowG,junkG,...factory]),vis=o=>{for(let x=o;x;x=x.parent)if(!x.visible&&!zoneS.has(x))return false;return true};// the arena backdrops count as shown, so each one is merged even while another arena is up
    const look=m=>[m.type,m.color&&m.color.getHex(),m.emissive&&m.emissive.getHex(),m.emissiveIntensity,m.roughness,m.metalness,m.opacity,m.transparent,m.side,m.map&&m.map.uuid,m.emissiveMap&&m.emissiveMap.uuid,m.vertexColors,m.depthWrite,m.blending,m.visible].join('|');
    const state=o=>o.matrixWorld.elements.map(v=>v.toFixed(5)).join()+'/'+look(o.material)+'/'+vis(o);
    const inLv=o=>{for(let x=o;x;x=x.parent)if(x===lvG)return true;return false};const pick=()=>{const out=[];sc.traverse(o=>{if(!o.isMesh||inLv(o)||o.isInstancedMesh||o.isSkinnedMesh||Array.isArray(o.material)||o.material.transparent||o.material.emissive&&o.material.emissive.getHex()&&o.material.emissiveIntensity>0||!o.geometry.isBufferGeometry||o.userData.live||!vis(o))return;o.getWorldPosition(V);if(Math.hypot(V.x,V.z)<far)return;out.push(o)});return out};
    const facS=new Set(factory),zone=o=>{for(let x=o;x;x=x.parent){if(x===snowG)return'S';if(x===junkG)return'J';if(facS.has(x))return'F'}return''};
    const merge=list=>{const groups=new Map,keep=new Set(list),shared=new Set;sc.traverse(o=>{if(o.isMesh&&!keep.has(o))[].concat(o.material).forEach(m=>shared.add(m))});
      for(const o of list){const g=o.geometry,at=Object.keys(g.attributes).sort().join(),k=look(o.material)+(shared.has(o.material)?o.material.uuid:'')+'#'+at+'#'+o.castShadow+o.receiveShadow+zone(o);if(!g.attributes.position||g.morphAttributes&&Object.keys(g.morphAttributes).length)continue;(groups.get(k)||groups.set(k,[]).get(k)).push(o)}
      let made=0,gone=0;for(const objs of groups.values()){if(objs.length<2)continue;
        const names=Object.keys(objs[0].geometry.attributes);let nv=0,ni=0;for(const o of objs){const g=o.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}
        const out={},NM=new T.Matrix3();for(const a of names)out[a]=new Float32Array(nv*objs[0].geometry.attributes[a].itemSize);const idx=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let vo=0,io=0;
        for(const o of objs){const g=o.geometry,c=g.attributes.position.count;NM.getNormalMatrix(o.matrixWorld);
          for(const a of names){const src=g.attributes[a],sz=src.itemSize,dst=out[a];
            for(let i=0;i<c;i++){if(a=='position'){V.fromBufferAttribute(src,i).applyMatrix4(o.matrixWorld);dst[(vo+i)*3]=V.x;dst[(vo+i)*3+1]=V.y;dst[(vo+i)*3+2]=V.z}
              else if(a=='normal'){V.fromBufferAttribute(src,i).applyMatrix3(NM).normalize();dst[(vo+i)*3]=V.x;dst[(vo+i)*3+1]=V.y;dst[(vo+i)*3+2]=V.z}
              else for(let j=0;j<sz;j++)dst[(vo+i)*sz+j]=src.array[(src.isInterleavedBufferAttribute?src.offset:0)+i*(src.isInterleavedBufferAttribute?src.data.stride:sz)+j]}}
          // a mirrored piece (negative scale) needs its triangles turned round to keep facing out
          const flip=o.matrixWorld.determinant()<0;
          if(g.index){const s=g.index.array;for(let i=0;i<s.length;i+=3){idx[io++]=s[i]+vo;idx[io++]=s[flip?i+2:i+1]+vo;idx[io++]=s[flip?i+1:i+2]+vo}}
          else for(let i=0;i<c;i+=3){idx[io++]=vo+i;idx[io++]=vo+(flip?i+2:i+1);idx[io++]=vo+(flip?i+1:i+2)}
          vo+=c}
        const G=new T.BufferGeometry();for(const a of names)G.setAttribute(a,new T.BufferAttribute(out[a],objs[0].geometry.attributes[a].itemSize));G.setIndex(new T.BufferAttribute(idx,1));G.computeBoundingSphere();
        const M=new T.Mesh(G,objs[0].material);M.castShadow=objs[0].castShadow;M.receiveShadow=objs[0].receiveShadow;M.matrixAutoUpdate=false;M.userData.baked=1;{const z=zone(objs[0]);if(z=='S')snowG.add(M);else if(z=='J')junkG.add(M);else{sc.add(M);if(z=='F')factory.push(M)}}made++;
        for(const o of objs){o.visible=false;o.userData.baked=M;gone++}}
      return[made,gone]};
    // watch candidates for six seconds (glowing pieces are never merged, as lamps may blink); anything that moves, recolors or blinks in that time is left alone
    const watch=setInterval(()=>{try{if(!rn.info.render.frame)return;const list=n?[...samples.keys()]:pick();
      for(const o of list){const s=state(o);if(!n)samples.set(o,s);else if(samples.get(o)!==s)samples.delete(o)}
      if(++n>=26){clearInterval(watch);const r=merge([...samples.keys()]);window.__baked=r}}catch(e){clearInterval(watch)}},230)}
