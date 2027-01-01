  // seats
  const rot=[0,Math.PI,-Math.PI/2,Math.PI/2],ink=mat('#1b1528',{roughness:.3}),white=mat('#f4f2f9',{roughness:.3}),eye=new T.MeshBasicMaterial({color:C('#7df3ff')});
  const line=new T.MeshBasicMaterial({color:C('#f4f2f9')});
  // shield: a big clay brick, rough red-brown with darker flecks, mortar round the edges
  const brickT=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle='#d8cfc2';g.fillRect(0,0,w,h);const m=6;
    const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#b5502f');gr.addColorStop(1,'#8e3a22');g.fillStyle=gr;g.fillRect(m,m,w-2*m,h-2*m);
    for(let i=0;i<w*h/60;i++){g.fillStyle=Math.random()<.5?'rgba(60,20,10,.25)':'rgba(230,150,110,.18)';g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*3,2+Math.random()*2)}
    const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t};
  const brickM=()=>{const side=brickT(256,96),end=brickT(96,96),top=brickT(256,96);return[end,end,top,top,side,side].map(map=>new T.MeshStandardMaterial({map,roughness:.95,transparent:true,opacity:1}))};
  const seats=COL.map((h,s)=>{const root=new T.Group();root.rotation.y=rot[s];sc.add(root);
    const z=mesh(new T.PlaneGeometry(2*G,GOALBACK-R),mat(h,{roughness:.8,transparent:true,opacity:.62}),root,0,.02,(R+GOALBACK)/2,0);z.rotation.x=-Math.PI/2;
    for(let i=0;i<6;i++){const u=mesh(new T.PlaneGeometry(1,.72),mat(h,{roughness:.6,emissive:C(h),emissiveIntensity:.35}),root,0,.03,R+.75+i*(GOALBACK-R-1.11)/5,0);u.rotation.x=-Math.PI/2}
    const ln=mesh(new T.PlaneGeometry(2*G,.22),line,root,0,.035,R,0);ln.rotation.x=-Math.PI/2;
    const k=new T.Group();root.add(k);
    // robot: round shell on one wheel, visor face, arms, and a gadget of its own on top
    const b=new T.Group();b.position.set(0,.2,PL+2.1);b.scale.setScalar(1.3);k.add(b);const shell=mat(h,{roughness:.25}),bulb=lit(h,1);
    const wheel=mesh(new T.CylinderGeometry(.42,.42,.5,18),ink,b,0,.36,0);wheel.rotation.z=Math.PI/2;
    mesh(new T.BoxGeometry(.56,.12,.86),steel,wheel,0,0,0,0);
    mesh(new T.SphereGeometry(1.05,32,16,0,6.2832,Math.PI/2,.95),white,b,0,1.3,0);
    mesh(new T.SphereGeometry(1.05,32,18,0,6.2832,0,Math.PI/2),shell,b,0,1.3,0);
    const belt2=mesh(new T.TorusGeometry(1.05,.09,8,40),ink,b,0,1.3,0);belt2.rotation.x=Math.PI/2;
    const vis=mesh(new T.SphereGeometry(.82,26,16),ink,b,0,1.5,-.42);vis.scale.set(1.02,.56,.88);
    const em=eye.clone(),eyes=[];for(const x of[-.32,.32]){const e=mesh(new T.SphereGeometry(.17,14,10),em,b,x,1.6,-1.06,0);e.scale.set(1,1.35,.5);eyes.push(e)}
    const face=new T.Group();face.position.set(0,0,0);b.add(face);const arcG=new T.TorusGeometry(.2,.045,6,16,Math.PI);
    const smile=mesh(arcG,em,face,0,1.4,-1.11,0);smile.rotation.set(-.25,0,Math.PI);const frown=mesh(arcG,em,face,0,1.3,-1.12,0);frown.rotation.set(-.25,0,0);
    const oh=mesh(new T.TorusGeometry(.09,.04,6,14),em,face,0,1.35,-1.115,0);oh.rotation.x=-.25;const flat=mesh(new T.BoxGeometry(.3,.06,.05),em,face,0,1.36,-1.12,0);flat.rotation.x=-.25;
    const brows=[-1,1].map(x=>{const g=new T.Group();g.position.set(x*.32,1.84,-.93);g.rotation.x=-.75;face.add(g);mesh(new T.BoxGeometry(.32,.07,.05),em,g,0,0,0,0);return g});
    for(let i=0;i<3;i++){const v=mesh(new T.BoxGeometry(.75-i*.13,.09,.12),ink,b,0,1.95-i*.2,.8+i*.075,0);v.rotation.x=.6}
    const arms=[],fing=[];for(const x of[-1,1]){const g=new T.Group();g.position.set(x*1.08,1.28,-.05);b.add(g);arms.push(g);mesh(new T.SphereGeometry(.24,14,10),ink,g,0,0,0);const a=mesh(new T.CylinderGeometry(.11,.11,.95,10),steel,g,x*.02,-.16,-.45);a.rotation.x=1.25;mesh(new T.SphereGeometry(.2,14,10),shell,g,x*.02,-.31,-.95);
      // two fingers in a V, pointing on along the arm, shown only for the peace sign
      const v=new T.Group();v.position.set(x*.02,-.31,-.95);v.rotation.x=-1.886;v.visible=false;g.add(v);fing.push(v);
      for(const a of[-.3,.3]){const f=new T.Group();f.rotation.z=a;v.add(f);mesh(new T.CylinderGeometry(.075,.085,.42,8),shell,f,0,.33,0);mesh(new T.SphereGeometry(.075,8,6),shell,f,0,.54,0)}}
    // each robot's own gadget is built on every seat, and the one for the seat's chosen character is shown
    let prop=null;const gd=[0,1,2,3].map(()=>{const g=new T.Group();b.add(g);return g});
    {const b=gd[0];mesh(new T.CylinderGeometry(.05,.07,.7,8),steel,b,0,2.6,.1);mesh(new T.SphereGeometry(.2,16,12),bulb,b,0,3,.1)}
    {const b=gd[1];for(const x of[-1,1]){const f=mesh(new T.ConeGeometry(.22,.95,12),white,b,x*.62,2.4,0);f.rotation.z=x*-.5;mesh(new T.SphereGeometry(.1,10,8),bulb,b,x*.86,2.84,0)}}
    {const b=gd[2];mesh(new T.CylinderGeometry(.06,.08,.5,8),steel,b,0,2.5,.1);const d=mesh(new T.SphereGeometry(.55,24,10,0,6.2832,0,1),white,b,0,3.15,.35);white.side=T.DoubleSide;d.rotation.x=2.1;mesh(new T.SphereGeometry(.13,10,8),bulb,b,0,2.85,-.2)}
    {const b=gd[3];mesh(new T.CylinderGeometry(.06,.08,.5,8),steel,b,0,2.5,0);prop=new T.Group();prop.position.y=2.78;b.add(prop);for(const x of[-1,1]){const f=mesh(new T.BoxGeometry(.85,.06,.26),white,prop,x*.46,0,0);f.rotation.x=x*.3}mesh(new T.SphereGeometry(.14,12,8),bulb,prop)}
    // force field: a shallow curved sheet of light between two emitters
    const sh=new T.Shape();const arc=x=>.28*(1-(x/PH)**2);for(let i=0;i<=16;i++){const x=-PH+i/16*2*PH;sh[i?'lineTo':'moveTo'](x,arc(x))}for(let i=16;i>=0;i--){const x=-PH+i/16*2*PH;sh.lineTo(x,arc(x)-.2)}
    const pm=mat(h,{transparent:true,opacity:.5,roughness:.1,emissive:C(h),emissiveIntensity:.75,depthWrite:false});
    const bar=mesh(new T.ExtrudeGeometry(sh,{depth:1.45,bevelEnabled:false}),pm,k,0,.12,PL,0);bar.rotation.x=-Math.PI/2;
    const rim=new T.Group();rim.position.set(0,0,PL);k.add(rim);const beam=new T.MeshBasicMaterial({color:C(h).lerp(C('#ffffff'),.3)}),bg=new T.ExtrudeGeometry(sh,{depth:.09,bevelEnabled:false});
    for(const y of[.12,.8,1.52]){const m=mesh(bg,beam,rim,0,y,0,0);m.rotation.x=-Math.PI/2}
    for(const x of[-PH,PH]){mesh(new T.CylinderGeometry(.15,.19,1.75,12),white,rim,x,.87,.05);mesh(new T.SphereGeometry(.17,12,8),bulb,rim,x,1.78,.05,0)}
    // knockout wall: a steel barrier standing exactly on the goal line, with a hazard band, ribs, a top rail and warning lights
    const wall=new T.Group();wall.position.set(0,0,R);root.add(wall);wall.visible=false;{const W=2*G;
      const c=document.createElement('canvas');c.width=1024;c.height=96;const g=c.getContext('2d');g.fillStyle='#ffc51c';g.fillRect(0,0,1024,96);g.fillStyle='#1b1528';for(let x=-96;x<1120;x+=64){g.beginPath();g.moveTo(x,96);g.lineTo(x+32,96);g.lineTo(x+80,0);g.lineTo(x+48,0);g.fill()}
      const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const plate=mat('#3a3448',{roughness:.45,metalness:.6}),rail=mat('#c9cdd8',{roughness:.25,metalness:.8});
      mesh(new T.BoxGeometry(W,1.2,.36),plate,wall,0,.6,0);
      mesh(new T.PlaneGeometry(W-.3,.42),new T.MeshStandardMaterial({map:t,roughness:.55,emissive:C('#ffc51c'),emissiveIntensity:.12}),wall,0,.66,-.185).rotation.y=Math.PI;
      mesh(new T.BoxGeometry(W,.1,.42),rail,wall,0,.38,0);mesh(new T.BoxGeometry(W,.1,.42),rail,wall,0,.94,0);
      const top=mesh(new T.CylinderGeometry(.13,.13,W,14),rail,wall,0,1.24,0);top.rotation.z=Math.PI/2;
      for(let i=0;i<=8;i++){const x=-W/2+i*W/8;mesh(new T.BoxGeometry(.14,1.15,.46),rail,wall,x,.58,0);mesh(new T.SphereGeometry(.05,8,6),rail,wall,x,1.05,-.24);mesh(new T.SphereGeometry(.05,8,6),rail,wall,x,.24,-.24)}
      const glow=lit('#ff3b2f',1.4);wall.lamps=[];for(let i=0;i<4;i++){const l=mesh(new T.SphereGeometry(.11,10,8),glow.clone(),wall,-W/2+W*(i+.5)/4,1.38,0);wall.lamps.push(l)}
      const strip=mesh(new T.BoxGeometry(W,.06,.06),lit('#ff3b2f',1.2),wall,0,.04,-.2)}
    // a podium that rises under the winner
    const pod=new T.Group();k.add(pod);pod.visible=false;mesh(new T.CylinderGeometry(1.55,1.75,1,28),mat('#f4c54a',{roughness:.35,metalness:.5}),pod,0,.5,0);const pr=mesh(new T.TorusGeometry(1.6,.08,8,36),lit('#fff3b0',1.2),pod,0,1.0,0,0);pr.rotation.x=Math.PI/2;
    return{pod,pdv:0,ls:-1,lsk:0,fd:0,fdT:3+Math.random()*6,sk:0,lk:-1,lkT:0,root,k,b,gd,bar,rim,pm,wheel,prop,bulb,eyes,arms,fing,wall,wk:0,em,smile,frown,oh,flat,brows,cel:-1,ck:0,zp:-1,emo:'',emoT:0,bw:0,by:0,x:0,fl:0,joy:0,sad:0,bl:0,blT:1+Math.random()*3,ch:0,cm:-1,cmF:null,dz:0,dn:0,tn:0}});
  // the back end of each goal zone: a glowing strip that flares when a goal goes in
  const backs=COL.map((h,s)=>{const r=new T.Group();r.rotation.y=rot[s];sc.add(r);const m=mat(h,{emissive:C(h),emissiveIntensity:.5});const q=mesh(new T.PlaneGeometry(2*G,.42),m,r,0,.05,GOALBACK-.21,0);q.rotation.x=-Math.PI/2;return{m,k:0}});
  const T1=new T.Vector3(),T2=new T.Vector3();let foc=false,focS=-1,fz=0,mz=0,mt=0;
