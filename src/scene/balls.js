  // plasma balls: white-hot core, colored shell, a spinning arc, and a ring on the deck
  const pool=[];
  const pearl=()=>{const q=new T.Group();sc.add(q);const m=mesh(new T.SphereGeometry(BR*.68,22,16),new T.MeshBasicMaterial({color:0xffffff}),q,0,BR,0);
    const sm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}),shell=mesh(new T.SphereGeometry(BR+.08,26,18),sm,q,0,BR,0,0);
    const arc=mesh(new T.TorusGeometry(BR+.1,.05,6,30,4.2),new T.MeshBasicMaterial({color:0xffffff}),q,0,BR,0,0);
    const rm=new T.MeshBasicMaterial({color:0xffffff}),r=mesh(new T.TorusGeometry(BR+.16,.12,10,36),rm,q,0,.16,0,0);r.rotation.x=Math.PI/2;
    const hm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.32,depthWrite:false}),hl=mesh(new T.CircleGeometry(BR+.5,32),hm,q,0,.05,0,0);hl.rotation.x=-Math.PI/2;
    const lobes=new T.Group();q.add(lobes);lobes.visible=false;const lbm=new T.MeshBasicMaterial({color:0xffffff}),edm=new T.MeshBasicMaterial({color:C('#2a0d33'),side:T.BackSide}),lg=new T.SphereGeometry(BR*.72,20,14),gl=new T.MeshBasicMaterial({color:0xffffff});
    for(let i=0;i<3;i++){const o=new T.Group();lobes.add(o);mesh(lg,lbm,o,0,0,0,0);mesh(lg,edm,o,0,0,0,0).scale.setScalar(1.16);mesh(new T.SphereGeometry(BR*.17,8,6),gl,o,-.14,BR*.66,-.14,0)}
    return{q,m,rm,hm,sm,shell,arc,lobes,lbm,id:0}};
  for(let i=0;i<9;i++)pool.push(pearl());
  const gold=lit('#ffb300',.7),spikeG=new T.OctahedronGeometry(BR*1.28,0);
  /* the countdown over a bomb: 0 to 15, as far as the tuning panel's bombN slider goes */{const nums=[...Array(16).keys()].map(n=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle=n?'#ffe14a':'#e8261c';g.beginPath();g.arc(64,64,57,0,7);g.fill();g.lineWidth=12;g.strokeStyle=n?'#0d0a14':'#ffffff';g.stroke();g.fillStyle=n?'#0d0a14':'#ffffff';g.font='900 '+(n>9?70:96)+'px "Russo One",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n?n:'!',64,70);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t});
    for(const q of pool){const o=q.bomb=new T.Group();q.q.add(o);o.visible=false;const body=new T.MeshStandardMaterial({color:C('#1c1a24'),roughness:.3,metalness:.55,emissive:C('#000000')});q.bbm=body;mesh(new T.SphereGeometry(BR*1.15,22,16),body,o,0,0,0,0);mesh(new T.CylinderGeometry(BR*.34,BR*.34,BR*.4,12),steel,o,0,BR*1.2,0,0);q.fuse=mesh(new T.SphereGeometry(BR*.22,8,6),lit('#ffd23a',2),o,0,BR*1.55,0,0);
      q.brm=new T.MeshBasicMaterial({color:0xffffff});const r=mesh(new T.TorusGeometry(BR*1.2,BR*.13,8,30),q.brm,o,0,0,0,0);r.rotation.x=Math.PI/2;
      q.num=new T.Sprite(new T.SpriteMaterial({map:nums[5],depthTest:false,transparent:true}));q.num.renderOrder=9;q.num.position.y=BR*3.4;o.add(q.num)}
    var bombNums=nums}
  for(const q of pool){q.star=new T.Group();q.q.add(q.star);for(const a of[0,.785])mesh(spikeG,gold,q.star,0,0,0,0).rotation.y=a;q.star.visible=false}
