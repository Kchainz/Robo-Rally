  // golden goal explosion
  const add=c=>new T.MeshBasicMaterial({color:C(c),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
  const wave=[0,1].map(i=>{const m=mesh(new T.RingGeometry(.7,1.25,64),add(i?'#fff2c0':'#ffb020'),sc,0,.25+i*.1,0,0);m.rotation.x=-Math.PI/2;m.visible=false;return m});
  const ball=mesh(new T.SphereGeometry(1,24,16),add('#ffd25a'),sc,0,0,0,0);ball.visible=false;
  const pillar=mesh(new T.CylinderGeometry(.6,1.6,1,24,1,true),add('#ffe08a'),sc,0,0,0,0);pillar.visible=false;
  const boomL=new T.PointLight(0xffc040,0,48,1.6);boomL.position.y=3;sc.add(boomL);let bt=-1;
  // more detail: a white-hot core, light rays, a third late shockwave, tumbling gold shards, smoke and a scorch mark on the deck
  const core=mesh(new T.SphereGeometry(1,20,14),add('#ffffff'),sc,0,0,0,0);core.visible=false;
  const wave3=mesh(new T.RingGeometry(.9,1.05,64),add('#ffffff'),sc,0,.4,0,0);wave3.rotation.x=-Math.PI/2;wave3.visible=false;
  const rayG=new T.PlaneGeometry(1,1);rayG.translate(.5,0,0);
  const rays=[...Array(10)].map(()=>{const r=new T.Group(),m=mesh(rayG,add('#fff0b0'),r,0,0,0,0);m.rotation.x=-Math.PI/2;const m2=mesh(rayG,m.material,r,0,0,0,0);sc.add(r);r.visible=false;return{r,m:m.material}});
  const shardG=new T.TetrahedronGeometry(.42,0),shardM=new T.MeshStandardMaterial({color:0xffc23a,emissive:0xff9a10,emissiveIntensity:1.4,metalness:.6,roughness:.3});
  const shards=[...Array(16)].map(()=>{const m=mesh(shardG,shardM,sc,0,0,0,0);m.visible=false;return{m,v:[0,0,0],w:[0,0,0]}});
  const puffG=new T.SphereGeometry(1,12,9);
  const puffs=[...Array(12)].map(()=>{const m=mesh(puffG,new T.MeshBasicMaterial({color:0x6d6577,transparent:true,opacity:0,depthWrite:false}),sc,0,0,0,0);m.visible=false;return{m,v:[0,0,0],d:0}});
  const scorch=mesh(new T.CircleGeometry(1,40),new T.MeshBasicMaterial({color:0x140c04,transparent:true,opacity:0,depthWrite:false}),sc,0,.06,0,0);scorch.rotation.x=-Math.PI/2;scorch.visible=false;
  const glowR=mesh(new T.RingGeometry(.2,1,48),add('#ff8a00'),sc,0,.07,0,0);glowR.rotation.x=-Math.PI/2;glowR.visible=false;
  let boomX=0,boomZ=0,crackle=false;
