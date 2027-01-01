  // winner film: four shots cut to the jingle (0.88s, 1.38s and its big final chord at 2.04s)
  let cineT=0,cineF=null,cineR=null,cineL=0;const cineP=new T.Vector3(),cineB=new T.Box3();
  function cine(t){const q=seats[focS];/* follow the middle of the robot as drawn, so a flip or a jump stays in frame */cineB.setFromObject(q.b).getCenter(cineP);cineP.y-=2.2;/* glide after the robot instead of copying every hop and wobble, and settle on its spot for the last shot so the picture comes to rest */
    if(cineF==null){cineF=cineP.clone();cineR=cineP.clone();cineL=t}else{cineF.lerp(cineP,1-Math.exp(-Math.max(0,t-cineL)*4.5));cineL=t}
    const rest=Math.max(0,Math.min(1,(t-2.5)/2));cineP.copy(cineF).lerp(cineR,rest*rest*(3-2*rest));const m=Math.hypot(cineP.x,cineP.z)||1,fx=-cineP.x/m,fz2=-cineP.z/m,s=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)},mix=(a,b,k)=>a+(b-a)*k;
    const y=cineP.y;let a,d,hh,ly,fv,roll=0;
    if(t<.88){const k=t/.88;a=mix(-.75,-.3,s(k));d=mix(11.5,9.5,k);hh=mix(.9,1.6,k);ly=y+1.5;fv=40}
    else if(t<1.38){const k=(t-.88)/.5;a=.12;d=mix(10.5,8.6,s(k));hh=y+3.4;ly=y+2.2;fv=34;roll=.13}
    else if(t<2.04){const k=(t-1.38)/.66;a=mix(1.15,.45,s(k));d=12;hh=1.1;ly=y+1.7;fv=44;roll=-.12}
    else if(t<2.8){const k=(t-2.04)/.76,o=s(k);a=mix(.45,-.75,o);d=mix(12,18,o);hh=mix(1.1,11,o);ly=mix(y+1.7,1.6,o);fv=mix(44,48,o);roll=-.12*(1-o)}
    else{const k=s((t-2.8)/2.3);a=mix(-.75,0,k);d=mix(18,m*1.38,k);hh=mix(11,8.2,k);ly=1.6;fv=mix(48,34,k)}
    if(cam.aspect<1){const w=mix(Math.min(1.7,1/Math.sqrt(cam.aspect)),1,s((t-3)/2.1));fv=2*Math.atan(Math.tan(fv*Math.PI/360)*w)*180/Math.PI}
    const ca=Math.cos(a),sa=Math.sin(a);
    cam.position.set(cineP.x+(fx*ca-fz2*sa)*d,hh,cineP.z+(fx*sa+fz2*ca)*d);cam.up.set(0,1,0);cam.lookAt(cineP.x,ly,cineP.z);cam.rotateZ(roll);if(cam.fov!=fv){cam.fov=fv;cam.updateProjectionMatrix()}}
