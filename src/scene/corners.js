  // corner wedges: tiled blocks whose square point faces the center, split between the two neighbors' colors
  const posts=[],steel=mat('#d9d6e4',{roughness:.35}),FAR=15.2,MID=(G+FAR)/2,EH=1;
  const gc=document.createElement('canvas');gc.width=gc.height=128;const gx=gc.getContext('2d');gx.fillStyle='#e9e6f2';gx.fillRect(0,0,128,128);gx.fillStyle='#b9b4c9';gx.fillRect(0,0,64,64);gx.fillRect(64,64,64,64);gx.strokeStyle='#ffffff';gx.lineWidth=7;gx.strokeRect(0,0,64,64);gx.strokeRect(64,64,64,64);gx.strokeRect(0,64,64,64);gx.strokeRect(64,0,64,64);
  const gt=new T.CanvasTexture(gc);gt.encoding=T.sRGBEncoding;gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(.42,.42);gt.offset.set(-G*.42,-G*.42);gt.anisotropy=8;
  const poly=(p,d)=>{const v=new T.Shape();p.forEach((q,i)=>v[i?'lineTo':'moveTo'](q[0],q[1]));v.closePath();const x=d?new T.ExtrudeGeometry(v,{depth:d,bevelEnabled:false}):new T.ShapeGeometry(v);x.rotateX(Math.PI/2);return x};
  const bodyG=poly([[G,G],[FAR,G],[G,FAR]],EH+.3),nearX=poly([[G,G],[FAR,G],[MID,MID]]),nearZ=poly([[G,G],[MID,MID],[G,FAR]]),W=.3,
    trimG=poly([[G,G],[FAR,G],[FAR-W,G+W],[G+W,G+W],[G+W,FAR-W],[G,FAR]],.14),body=mat('#2a2438',{side:T.DoubleSide});
  for(const x of[-R,R])for(const z of[-R,R]){const q=new T.Group();sc.add(q);const tile=h=>new T.MeshStandardMaterial({map:gt,color:C(h),emissive:C(h),emissiveIntensity:.12,roughness:.5,side:T.DoubleSide}),
      a=tile(COL[x>0?3:2]),b=tile(COL[z>0?0:1]),trim=mat('#f4f2f9',{emissive:C('#ffffff'),emissiveIntensity:.15,side:T.DoubleSide});
    const ms=[mesh(bodyG,body,q,0,EH,0),mesh(nearX,a,q,0,EH+.02,0,0),mesh(nearZ,b,q,0,EH+.02,0,0),mesh(trimG,trim,q,0,EH+.1,0,0)];for(const m of ms)m.scale.set(Math.sign(x),1,Math.sign(z));ms[0].receiveShadow=false;
    posts.push({q,x,z,k:0,a,b,trim})}
