  // hearts for a blown kiss: flat shapes that turn to face the camera and float towards it
  const hearts=[];{const h=new T.Shape();h.moveTo(0,-.5);h.bezierCurveTo(-.2,-.32,-.62,-.08,-.6,.2);h.bezierCurveTo(-.58,.5,-.22,.6,0,.34);h.bezierCurveTo(.22,.6,.58,.5,.6,.2);h.bezierCurveTo(.62,-.08,.2,-.32,0,-.5);
    const g=new T.ShapeGeometry(h,10);for(let i=0;i<12;i++){const m=new T.Mesh(g,new T.MeshBasicMaterial({color:C(i%3?'#ff4f9a':'#ff8cc0'),transparent:true,side:T.DoubleSide,depthWrite:false}));m.visible=false;sc.add(m);hearts.push({m,t:0})}}
  let hi=0;const heart=(x,y,z,vx,vy,vz,k)=>{const h=hearts[hi=(hi+1)%hearts.length];h.m.position.set(x,y,z);h.v=[vx,vy,vz];h.t=h.L=1.9;h.k=k;h.ph=Math.random()*6;h.m.visible=true};
  // winner close-up: camera pulled from the center (ZB of the way to the robot, ZH high), aimed ZL above its base, zoom ZF
  const ZB=-.38,ZH=8.2,ZL=1.6,ZF=0;
  // grinding streaks: thin glowing slivers that point along their flight, cool from white to orange to red, and bounce once off the floor
  const streaks=[],stG=new T.BoxGeometry(.05,1,.05),V3=new T.Vector3(),UP=new T.Vector3(0,1,0);let sti=0;
  for(let i=0;i<160;i++){const m=new T.Mesh(stG,new T.MeshBasicMaterial({color:0xffffff,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));m.visible=false;sc.add(m);streaks.push({m,t:0,v:new T.Vector3()})}
  function streak(x,y,z,vx,vy,vz,life){const k=streaks[sti=(sti+1)%streaks.length];k.m.position.set(x,y,z);k.v.set(vx,vy,vz);k.t=k.L=life;k.b=0;k.m.visible=true}
  // a flare at the grinding point: a soft hot glow that flickers
  const flareT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,235,1)');r.addColorStop(.25,'rgba(255,200,90,.8)');r.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
  seats.forEach(q=>{q.fx=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:flareT,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));q.fx.visible=false;sc.add(q.fx)});
  // confetti: paper bits that tumble, flutter and drift down
  const conf=[];{const g=new T.PlaneGeometry(.3,.17),cols=['#ff4f6d','#ffd23a','#34d6ea','#7dff6a','#b48cff','#ff9a2e','#ffffff','#2673f0'];for(let i=0;i<460;i++){const m=new T.Mesh(g,new T.MeshBasicMaterial({color:C(cols[i%cols.length]),side:T.DoubleSide,transparent:true}));m.visible=false;sc.add(m);conf.push({m,t:0,v:new T.Vector3(),r:new T.Vector3(),ph:Math.random()*6})}}
  let ci=0;const paper=(p,v,life)=>{const c=conf[ci=(ci+1)%conf.length];c.m.position.copy(p);c.v.copy(v);c.r.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14);c.t=c.L=life;c.m.visible=true};
  // sparks
  const sparks=[];const sg=new T.SphereGeometry(.2,8,6);
  for(let i=0;i<420;i++){const m=new T.Mesh(sg,new T.MeshBasicMaterial({transparent:true}));m.visible=false;sc.add(m);sparks.push({m,t:0})}let si=0;
  const CC=COL.map(C),CW=C('#ffffff'),CGOLD=C('#ffc83a'),CSMOKE=C('#9a95a3'),CZAP=C('#8fe9ff'),CPINK=C('#ff6fae'),CFIRE=C('#ff6a1a'),CFIRE2=C('#ffd04a'),CSPL=C('#ff2e8b'),CSPL2=C('#ffffff');
  function spark(x,y,z,c,vx,vy,vz,life,k=1,fy=.1,g=16){const s=sparks[si=(si+1)%420];s.fy=fy;s.g=g;s.m.position.set(x,y,z);s.m.material.color.copy(c<0?CW:c==5?CFIRE:c==4?CFIRE2:c==9?CGOLD:c==8?CSMOKE:c==7?CZAP:c==6?CPINK:CC[c]);s.v=[vx,vy,vz];s.t=s.L=life;s.k=k;s.m.visible=true}
  const burst=(x,z,c,n,f)=>{for(let i=0;i<n;i++){const a=Math.random()*6.3,v=f*(.4+Math.random());spark(x,.7,z,c,v*Math.cos(a),2+Math.random()*f,v*Math.sin(a),.35+Math.random()*.35,1+Math.random()*.6)}};
  let ballF=1,shake=0,tm=0,rallyK=0,glowK=0,push=0,snapT=0;
  const V=new T.Vector3(),V2=new T.Vector3(0,1,0);
