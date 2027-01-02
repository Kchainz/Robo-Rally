  // phones: a lower, closer camera that fills the screen. It aims a little off centre so the far wall and your own goal line both
  // sit right at the edges of the screen. Used for a sideways match and behind the phone's arena menu
  function placeLow(asp,menu){const up=menu&&asp<1,e=up?.95:.8,top=menu?.9:.93,bot=menu?-.93:-.97,zf=menu?-16.5:-16.8,zn=menu?16:14.2,Y=new T.Vector3(0,1,0);let L=0;
    for(let d=10;d<110;d+=.3){let lo=-12,hi=16,t=0,b=0;
      for(let i=0;i<20;i++){L=(lo+hi)/2;cam.position.set(0,Math.sin(e)*d,Math.cos(e)*d+L);cam.lookAt(0,0,L);cam.updateMatrixWorld();cam.updateProjectionMatrix();t=V.set(0,0,zf).project(cam).y;b=V.set(0,0,zn).project(cam).y;if(t-top>bot-b)hi=L;else lo=L}
      if(t<=top+.004&&b>=bot-.004&&V.set(13.4,0,8).project(cam).x<=.99)break}
    cam.position.applyAxisAngle(Y,rot[view]);cam.aim.set(0,0,L).applyAxisAngle(Y,rot[view]);cam.home=cam.position.clone();cam.pmax=0;const f=cam.home.length();sc.fog.near=f+12;sc.fog.far=f+62;cam.lookAt(cam.aim);cam.updateMatrixWorld()}
  function place(){const el=$('stage'),w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;rn.setSize(w,h,false);cam.aspect=w/h;
    const still=document.body.classList.contains('lvsOn')&&matchMedia('(max-width:700px),(orientation:landscape) and (max-height:520px)').matches,flat=mode!='demo'&&h<520&&w/h>1.5;
    cam.still=still;cam.aim.set(0,0,0);cam.fov=34;if(still||flat){placeLow(w/h,still);return}const e=mode=='demo'?.42:w/h<.95?1.2:1.0,a=rot[view];let d=24;
    for(;d<110;d+=.8){cam.position.set(Math.sin(a)*Math.cos(e)*d,Math.sin(e)*d,Math.cos(a)*Math.cos(e)*d);cam.lookAt(0,0,0);cam.updateMatrixWorld();cam.updateProjectionMatrix();
      let ok=true;for(const x of[-13.1,13.1])for(const z of[-13,13]){V.set(x,0,z).project(cam);if(Math.abs(V.x)>.99||V.y<-.95||V.y>.95)ok=false}if(ok&&mode!='demo'){V.set(Math.sin(a)*14.3,0,Math.cos(a)*14.3).project(cam);if(V.y<-.97)ok=false}if(ok)break}
    cam.home=cam.position.clone();sc.fog.near=d+12;sc.fog.far=d+62;
    // how far a long rally may zoom in while the near player stays on screen
    let m=.16;for(;m>0;m-=.01){cam.position.copy(cam.home).multiplyScalar(1-m);cam.lookAt(0,0,0);cam.updateMatrixWorld();V.set(Math.sin(a)*14.3,0,Math.cos(a)*14.3).project(cam);if(V.y>-.975&&Math.abs(V.x)<.99)break}cam.pmax=Math.max(0,m);cam.position.copy(cam.home);cam.lookAt(0,0,0);cam.updateMatrixWorld()}
  const ro=new ResizeObserver(place);ro.observe($('stage'));
