  // a critter that wanders by outside the arena now and then: a forklift in the factory, a penguin on the ice, a rat in the junkyard, a delivery drone over the belts
  function critBuild(v){const g=new T.Group();g.visible=false;lvG.add(g);const c={g,v,t:-1,next:6+Math.random()*8,parts:{}};lvP.crit=c;const P=c.parts;
    if(v==0){const y=mat('#f5b81c',{roughness:.5}),dk=mat('#2a2438'),st=mat('#9a96a8',{metalness:.5,roughness:.4});mesh(new T.BoxGeometry(2.4,1,1.5),y,g,0,.9,0);mesh(new T.BoxGeometry(.9,.9,1.3),dk,g,-.55,1.85,0);for(const z of[-.6,.6])mesh(new T.BoxGeometry(.08,1.2,.08),y,g,-.15,1.95,z);mesh(new T.BoxGeometry(1.1,.08,1.5),y,g,-.55,2.55,0);
      for(const z of[-.45,.45])mesh(new T.BoxGeometry(.12,2.6,.12),st,g,1.3,1.4,z);for(const z of[-.4,.4])mesh(new T.BoxGeometry(1.1,.08,.18),st,g,1.85,.55,z);mesh(new T.BoxGeometry(.9,.8,1.1),mat('#b07a3c',{roughness:.8}),g,1.9,1,0);
      for(const x of[-.75,.75])for(const z of[-.78,.78]){const w=mesh(new T.CylinderGeometry(.38,.38,.28,14),dk,g,x,.38,z);w.rotation.x=Math.PI/2}P.lamp=mesh(new T.SphereGeometry(.14,8,6),lit('#ff9a2e',1.5),g,-.55,2.7,0);g.scale.setScalar(1.7)}
    if(v==1){const bk=mat('#1d1d26',{roughness:.5}),wh=mat('#f4f6fb',{roughness:.6}),or=mat('#ff9a2e',{roughness:.5});const bd=new T.Group();g.add(bd);P.bd=bd;
      mesh(new T.SphereGeometry(.7,16,12),bk,bd,0,1,0).scale.set(.9,1.35,.9);mesh(new T.SphereGeometry(.58,14,10),wh,bd,.22,.92,0).scale.set(.8,1.2,.95);mesh(new T.SphereGeometry(.46,14,10),bk,bd,0,2.05,0);
      const bkc=mesh(new T.ConeGeometry(.12,.38,8),or,bd,.5,2.0,0);bkc.rotation.z=-Math.PI/2;for(const z of[-.17,.17]){mesh(new T.SphereGeometry(.1,8,6),wh,bd,.36,2.15,z);mesh(new T.SphereGeometry(.05,6,4),bk,bd,.44,2.16,z)}
      P.f=[-.25,.25].map(z=>mesh(new T.BoxGeometry(.42,.08,.24),or,g,.15,.05,z));P.w=[-1,1].map(sd=>{const w=mesh(new T.BoxGeometry(.22,.75,.1),bk,bd,0,1.2,sd*.62);w.rotation.x=sd*.35;return w});g.scale.setScalar(1.9)}
    if(v==2){const gr=mat('#7d7584',{roughness:.8}),pk=mat('#f2a3b8',{roughness:.6});const bd=new T.Group();g.add(bd);P.bd=bd;mesh(new T.SphereGeometry(.5,14,10),gr,bd,0,.42,0).scale.set(1.6,.8,.9);mesh(new T.SphereGeometry(.3,12,8),gr,bd,.75,.5,0).scale.set(1.3,.9,.9);
      const ns=mesh(new T.ConeGeometry(.16,.4,8),gr,bd,1.12,.47,0);ns.rotation.z=-Math.PI/2;mesh(new T.SphereGeometry(.06,6,4),pk,bd,1.32,.47,0);for(const z of[-.17,.17]){mesh(new T.SphereGeometry(.15,10,6),pk,bd,.68,.8,z).scale.set(.4,1,1);mesh(new T.SphereGeometry(.045,6,4),mat('#111'),bd,.95,.6,z*.7)}
      const tl=mesh(new T.CylinderGeometry(.035,.02,1.5,6),pk,bd,-1.35,.35,0);tl.rotation.z=Math.PI/2-.25;P.tl=tl;g.scale.setScalar(2.2)}
    if(v==3){const bd=mat('#e8e4f0',{roughness:.4}),dk=mat('#2a2438');mesh(new T.BoxGeometry(1.2,.4,1.2),bd,g,0,0,0);P.r=[];for(const x of[-1,1])for(const z of[-1,1]){mesh(new T.BoxGeometry(.9,.08,.08),dk,g,x*.55,.1,z*.55).rotation.y=x*z>0?-.785:.785;const r=mesh(new T.CylinderGeometry(.42,.42,.03,16),new T.MeshBasicMaterial({color:C('#cfd6e6'),transparent:true,opacity:.45}),g,x*.95,.22,z*.95,0);P.r.push(r)}
      mesh(new T.BoxGeometry(.06,.9,.06),dk,g,0,-.6,0);mesh(new T.BoxGeometry(1,.8,1),mat('#b07a3c',{roughness:.8}),g,0,-1.4,0);P.lamp=mesh(new T.SphereGeometry(.1,8,6),lit('#3bff7a',1.5),g,.62,0,0,0);g.scale.setScalar(1.8)}}
  function critDraw(dt){const c=lvP.crit;if(!c)return;const g=c.g,P=c.parts;
    if(c.t<0){c.next-=dt;if(c.next<=0&&mode!='demo'&&c.v!=3){c.t=0;c.rv=rot[view]||0;c.side=c.v==1?-1:Math.random()<.5?1:-1;c.dir=Math.random()<.5?1:-1;c.dur=c.v==2?7:c.v==3?8:11}else{g.visible=false;return}}
    c.t+=dt;const u=c.t/c.dur;if(u>=1){c.t=-1;c.next=16+Math.random()*16;g.visible=false;return}
    let k=u;if(c.v==2){k=u<.28?u:u<.37?.28:u<.6?u-.09:u<.69?.51:u-.18;k/=.82}
    // along one side of the screen, beside the arena, where the camera can see the ground
    const lz=c.dir*(k-.5)*24-4,pw=V.set(c.side*(c.v==3?21:c.v==1?20.4:23.9),0,lz).applyAxisAngle(V2,c.rv),tw=LKC.set(0,0,c.dir).applyAxisAngle(V2,c.rv);
    g.visible=true;g.position.set(pw.x,c.v==3?-1.2+.25*Math.sin(c.t*2):-7,pw.z);g.rotation.set(0,Math.atan2(-tw.z,tw.x),0);const t=c.t;
    if(c.v==0)P.lamp.material.emissiveIntensity=Math.sin(t*10)>0?2:.2;
    if(c.v==1){P.bd.rotation.x=Math.sin(t*7)*.18;g.position.y+=Math.abs(Math.sin(t*7))*.12;P.f.forEach((f,i)=>f.position.x=.15+Math.sin(t*7+i*Math.PI)*.18);P.w.forEach((w,i)=>w.rotation.x=(i?1:-1)*(.35+.25*Math.abs(Math.sin(t*7))))}
    if(c.v==2){P.bd.position.y=Math.abs(Math.sin(t*22))*.06;P.tl.rotation.y=Math.sin(t*9)*.4;if(u>.28&&u<.37||u>.6&&u<.69){P.bd.rotation.z=.12+.05*Math.sin(t*30);P.bd.position.y=0}else P.bd.rotation.z=0}
    if(c.v==3){P.r.forEach(r=>r.rotation.y+=dt*40);P.lamp.material.emissiveIntensity=Math.sin(t*6)>0?2:.3;g.rotation.z=.08*Math.sin(t*1.3)}}
