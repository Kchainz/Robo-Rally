  // entrances: Volt skids in, Rivet drops, Sparky rolls in, Gizmo flies down; the camera takes each in turn, then pulls back
  let iT=null,iS=1,iX=null,iDone=[0,0,0,0],iFrom=null;const iV=new T.Vector3();
  function entrances(){const cl=k=>Math.max(0,Math.min(1,k)),sm=k=>{k=cl(k);return k*k*(3-2*k)},out=k=>1-Math.pow(1-cl(k),3),mix=(a,b,k)=>a+(b-a)*k;
    if(iT==null){if(iX&&iX.on){iX.on=0;iFrom=null;iX.ring.visible=false;for(const m of iX.marks)m.visible=false;for(const q of seats){q.b.visible=true;q.b.position.x=0;q.b.rotation.x=0}}return}
    if(!iX){const mm=new T.MeshBasicMaterial({color:0x0b0812,transparent:true,opacity:.6,depthWrite:false}),mg=new T.CircleGeometry(.17,8),marks=[];for(let i=0;i<60;i++){const m=new T.Mesh(mg,mm);m.rotation.x=-Math.PI/2;m.visible=false;sc.add(m);marks.push(m)}
      const ring=new T.Mesh(new T.RingGeometry(.8,1,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}));ring.rotation.x=-Math.PI/2;sc.add(ring);iX={marks,mi:0,ring,on:0}}
    if(!iX.on){iX.on=1;iX.mi=0;iDone=[0,0,0,0];iFrom=null}
    const t=iT,A=iS==2,cs=S.cs||[0,1,2,3],ord=INTRO_ORD(cs),DUR=A?[1.7,.55,2,2.7]:[.95,.42,1,.95],z0=[];iX.ring.visible=false;
    ord.forEach((n,slot)=>{const q=seats[n],c=cs[n],u=t-(A?INTRO_WIDE[c]:INTRO_AT[slot]),k=u/DUR[c],b=q.b,z=z0[n]=b.position.z,world=(x,z)=>b.parent.localToWorld(new T.Vector3(x,0,z));
      b.position.x=0;b.rotation.x=0;b.visible=u>=0;if(u<0)return;b.parent.updateWorldMatrix(true,false);
      const puff=(x,z,col,num,v)=>{const w=world(x,z);burst(w.x,w.z,col,num,v)};
      if(c==0){const e=out(k),x=(1-e)*(1-e)*-5.2+2*(1-e)*e*-4.6,zz=(1-e)*(1-e)*15.4+2*(1-e)*e*11+e*e*z,skid=Math.sin(cl((k-.45)/.75)*Math.PI),wob=k>1&&k<1.5?Math.sin((k-1)*25)*(1.5-k)*.25:0;
        b.position.x=x+skid*.9;b.position.z=zz;b.rotation.z=(k<.45?-.35*cl(k*6):mix(-.35,.45,sm((k-.45)/.3))*(1-sm((k-.8)/.4)))+wob;b.rotation.y+=-skid*1.1;
        if(k<1.05&&k>.02){if(k>.4)for(const d of[-.6,.6]){const m=iX.marks[iX.mi++%60],w=world(b.position.x+d*.4,zz+d);m.position.set(w.x,.06,w.z);m.visible=true}if(iX.mi%3==0||k<.4)puff(b.position.x-1.2,zz+.4,-1,k>.4?7:2,4)}}
      if(c==1){if(k<1)b.position.y+=17*(1-k*k);else{const v=u-DUR[c];b.position.y+=Math.abs(Math.sin(v*11))*1.2*Math.exp(-v*6);
          if(!iDone[n]){iDone[n]=1;for(let i=-1;i<2;i++)puff(i*1.7,z,-1,24,10)}const a=v/.6,w=world(0,z);if(a<1){iX.ring.visible=true;iX.ring.position.set(w.x,.25,w.z);iX.ring.scale.setScalar(1+7*out(a));iX.ring.material.opacity=.85*(1-a)}}}
      if(c==2){const e=out(k),x=mix(5.3,0,e),zz=mix(15.4,z,e),dx=-5.3,dz=z-15.4,l=Math.hypot(dx,dz),ang=e*Math.PI*4,h=2.1;
        if(k<1){const qu=new T.Quaternion().setFromAxisAngle(new T.Vector3(dz/l,0,-dx/l),ang),m=new T.Vector3(0,h,0),rc=m.clone().applyQuaternion(qu);b.quaternion.copy(qu);b.position.x=x+m.x-rc.x;b.position.z=zz+m.z-rc.z;b.position.y+=m.y-rc.y}
        else{const v=u-DUR[c];b.position.y+=Math.abs(Math.sin(v*9))*.9*Math.exp(-v*5);if(!iDone[n]){iDone[n]=1;puff(0,z,-1,20,7)}}}
      if(c==3){const e=cl(k),fall=(1-e)*(1-e*.35),sway=Math.sin(u*(A?4:8))*(1-e);b.position.y+=13*fall;b.position.x=sway*1.6;b.rotation.z=-sway*.22;if(q.prop)q.prop.rotation.y+=k<1?1.25:.4*Math.max(0,1.4-k);
        if(k>=1){const v=u-DUR[c];b.position.y+=Math.abs(Math.sin(v*9))*.6*Math.exp(-v*6);if(!iDone[n]){iDone[n]=1;puff(0,z,-1,18,6)}}}});
    if(A)return;// the wide view keeps the normal playing camera
    const slot=Math.min(3,Math.floor(t/1.35)),k=(t-slot*1.35)/1.35,n=ord[slot],q=seats[n],c=cs[n];
    // tall screens get a wider lens so the robot still fits from side to side
    const lens=f=>Math.min(84,2*Math.atan(Math.tan(f*Math.PI/360)*Math.max(1,1.15/cam.aspect))*180/Math.PI);
    if(t<5.05){const h=q.b.parent.localToWorld(new T.Vector3(0,0,z0[n])),m=Math.hypot(h.x,h.z),fx=-h.x/m,fz2=-h.z/m;q.b.updateWorldMatrix(true,false);q.b.getWorldPosition(iV);
      const at=(a,d,y,lx,ly,lz,fov)=>{const ca=Math.cos(a),sa=Math.sin(a);cam.position.set(h.x+(fx*ca-fz2*sa)*d,y,h.z+(fx*sa+fz2*ca)*d);cam.up.set(0,1,0);cam.lookAt(lx,ly,lz);fov=lens(fov);if(cam.fov!=fov){cam.fov=fov;cam.updateProjectionMatrix()}};
      const w=sm((k-.35)/.5),lx=mix(iV.x,h.x,w),lz=mix(iV.z,h.z,w),j=(a,d)=>k>a&&k<a+d?Math.sin(t*80)*(a+d-k)*1.2:0;
      if(c==0)at(mix(.5,.15,sm(k)),mix(16,11.5,out(k)),mix(5.5,3.4,k),lx,1.9,lz,46);
      if(c==1)at(mix(-.45,.2,sm(k)),12,1.4+j(.31,.25),h.x,mix(7,2.6,sm(k/.45)),h.z,52);
      if(c==2)at(mix(-.6,-.1,sm(k)),mix(15,11,out(k)),mix(5,3.2,k),lx,2,lz,46);
      if(c==3)at(mix(.6,.1,sm(k)),11,mix(2.2,3.4,k),h.x,mix(10,2.8,sm(k/.75)),h.z,50);
      iFrom={p:cam.position.clone(),q:cam.quaternion.clone(),f:cam.fov}}
    else if(t<5.5&&iFrom){const e=sm((t-5.05)/.45),hq=cam.quaternion.clone(),hf=cam.fov;cam.position.lerpVectors(iFrom.p,cam.position.clone(),e);cam.quaternion.copy(iFrom.q).slerp(hq,e);cam.fov=mix(iFrom.f,hf,e);cam.updateProjectionMatrix()}}
