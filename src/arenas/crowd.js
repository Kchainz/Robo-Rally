  // the crowd: little robots on stands at the four corners. They bob, jump at every goal and do a wave on big ones
  function crowdBuild(v){const N=40,cr={t:0,jump:0,wave:-1,nw:7,bots:[]};lvP.crowd=cr;const dm=new T.Object3D();
    const body=new T.InstancedMesh(new T.SphereGeometry(.5,14,10),new T.MeshStandardMaterial({roughness:.35}),N),vis=new T.InstancedMesh(new T.BoxGeometry(.7,.32,.16),mat('#1b1528',{roughness:.3}),N),eye=new T.InstancedMesh(new T.BoxGeometry(.46,.09,.04),new T.MeshBasicMaterial({color:C('#7df3ff')}),N),ant=new T.InstancedMesh(new T.SphereGeometry(.1,8,6),lit('#ffd23a',1),N);
    const arm=new T.InstancedMesh(new T.CylinderGeometry(.1,.1,.62,8),new T.MeshStandardMaterial({roughness:.35}),N*2);
    body.castShadow=arm.castShadow=false;lvG.add(body,vis,eye,ant,arm);cr.m=[body,vis,eye,ant,arm];
    const bench=mat(v==1?'#cfe0ee':v==2?'#5d4330':'#3a3448',{roughness:.8}),trim=mat(v==1?'#9fb8cf':v==2?'#8a6a3a':'#ffc83a',{roughness:.6});
    const tint=['#ffd23a','#3a8bff','#ff4b3e','#2fd067','#c9c4d8','#ff9a2e','#b98cff','#e8e4f0'];
    for(let c=0;c<4;c++){const a=Math.PI/4+c*Math.PI/2,g=new T.Group();const cd=v==2?18.4:21.6;g.position.set(Math.cos(a)*cd,1.2,Math.sin(a)*cd);g.lookAt(0,0,0);lvG.add(g);
      mesh(new T.BoxGeometry(6.2,8.5,1.3),bench,g,0,-4.25,0,0);mesh(new T.BoxGeometry(6.2,9.65,1.3),bench,g,0,-3.675,-1.3,0);mesh(new T.BoxGeometry(6.3,.12,.14),trim,g,0,.02,.66,0);mesh(new T.BoxGeometry(6.3,.12,.14),trim,g,0,1.17,-.64,0);
      g.updateMatrixWorld(true);
      for(let r=0;r<2;r++)for(let i=0;i<5;i++){const w=g.localToWorld(new T.Vector3((i-2)*1.18+(r?.55:0),(r?1.15:0)+.5,r?-1.3:0));let da=Math.atan2(w.z,w.x)-a;da=Math.atan2(Math.sin(da),Math.cos(da));cr.bots.push({x:w.x,y:w.y,z:w.z,ph:Math.random()*6.28,seq:c+cl(da/.32+.5,0,1)*.85,sp:2+Math.random()*2})}}
    cr.bots.forEach((q,i)=>body.setColorAt(i,C(tint[(i*7+3)%tint.length])));cr.bots.forEach((q,i)=>{const c=C(tint[(i*7+3)%tint.length]);arm.setColorAt(i*2,c);arm.setColorAt(i*2+1,c)});body.instanceColor.needsUpdate=arm.instanceColor.needsUpdate=true;cr.dm=dm;crowdDraw(0)}
  function crowdDraw(dt){const cr=lvP.crowd;if(!cr)return;cr.t+=dt;cr.jump=Math.max(0,cr.jump-dt);
    // a wave starts now and then during play, after big goals, and keeps going on the winner screen
    if(cr.wave<0&&!paused){cr.nw-=dt;if(cr.nw<=0||S.ph=='over'){cr.wave=0;cr.nw=18+Math.random()*10}}
    if(cr.wave>=0){if(!paused)cr.wave+=dt;if(cr.wave>5.2)cr.wave=-1}
    const[body,vis,eye,ant,arm]=cr.m,dm=cr.dm;
    cr.bots.forEach((q,i)=>{let y=q.y+.05*Math.sin(cr.t*q.sp+q.ph);if(cr.jump>0)y+=Math.abs(Math.sin(cr.t*9+q.ph))*.55*Math.min(1,cr.jump);
      let w=0;if(cr.wave>=0){let u=cr.wave*2-q.seq;if(u>0&&u<8){u%=4;if(u<.8)w=Math.sin(u/.8*Math.PI)}}y+=w*1.15;
      dm.position.set(q.x,y,q.z);dm.rotation.set(0,0,0);dm.scale.set(1,1+.45*w,1);dm.updateMatrix();body.setMatrixAt(i,dm.matrix);dm.scale.setScalar(1);
      const d=Math.hypot(q.x,q.z),tx=-q.z/d,tz=q.x/d;
      for(const e of[-1,1]){dm.position.set(q.x+tx*e*(.5+.1*w),y-.18+1.15*w,q.z+tz*e*(.5+.04*w));dm.rotation.set(0,0,0);dm.scale.set(1+.3*w,.6+1.1*w,1+.3*w);dm.updateMatrix();arm.setMatrixAt(i*2+(e>0?1:0),dm.matrix)}dm.scale.setScalar(1);
      y+=.22*w;dm.position.set(q.x-q.x/d*.4,y+.1,q.z-q.z/d*.4);dm.lookAt(0,y+.1,0);dm.updateMatrix();vis.setMatrixAt(i,dm.matrix);
      dm.position.set(q.x-q.x/d*.49,y+.13,q.z-q.z/d*.49);dm.lookAt(0,y+.13,0);dm.scale.set(1,Math.sin(cr.t*2.1+q.ph*3)>.97?.2:1,1);dm.updateMatrix();eye.setMatrixAt(i,dm.matrix);dm.scale.setScalar(1);
      dm.position.set(q.x,y+.72+(cr.jump>0?.08*Math.sin(cr.t*20+i):0),q.z);dm.rotation.set(0,0,0);dm.updateMatrix();ant.setMatrixAt(i,dm.matrix)});
    for(const m of cr.m)m.instanceMatrix.needsUpdate=true}
