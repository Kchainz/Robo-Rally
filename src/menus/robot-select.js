// 3D robot select: every player picks at once on their own pedestal while the menu music keeps playing.
// Players use their own Left/Right to browse, Hit to lock in and Dash to change their mind. Computer seats are changed by tapping their arrows.
const CSL=[['Calm hands. Clean sweep.','Stay cool. Score more.','Another night, another trophy.'],['Too easy! Who’s next?','Spikes up, goals in!','Too slow.'],['Whee! Again! Again!','Bzzt! I calculated that. Probably.','My circuits are fizzing with joy!'],['Hehe! Pick me?','Mom, I’m on the big screen!','Beginner’s luck is still luck!']];
const CS3=(()=>{let G=null,on=false,raf=0,last=0;const P=[0,1,2,3].map(()=>({ready:false,n:0,sayT:0}));
  let NETM=false;
  const human=s=>NETM&&net?(s==0&&!net.tv)||!!net.seat[s]:s<pref.np,lab=s=>NETM&&net?(human(s)?(names[s]||'Player')+(s==mine()?' (you)':''):'CPU'):human(s)?(pref.np==1?'You':'Player '+(s+1)):'CPU';
  const voice=(c,win)=>{const x=ROB[c].vox;if(!x||!ac)return;tone.try=1;let t=0;const say=k=>{for(const[a,d,b]of x.score){tone(x.f*a*k,d,x.w,x.v,x.f*b*k,t);t+=d+.035}};say(1);if(win){t+=.08;say(1.25);t+=.05;tone(x.f*1.5,.38,x.w,x.v,x.f*3,t)}tone.try=0};
  function build(){const T=THREE,cv=$('csCv'),rn=new T.WebGLRenderer({canvas:cv,antialias:true});rn.setPixelRatio(Math.min(2,devicePixelRatio||1));rn.outputEncoding=T.sRGBEncoding;rn.shadowMap.enabled=true;rn.shadowMap.type=T.PCFSoftShadowMap;
    const C=h=>new T.Color(h).convertSRGBToLinear(),sc=new T.Scene();sc.background=C('#2a2138');sc.fog=new T.Fog(sc.background,22,48);const cam=new T.PerspectiveCamera(32,1,.5,100);
    const mat=(h,o={})=>new T.MeshStandardMaterial(Object.assign({color:C(h),roughness:.6},o)),lit=(h,k=.9)=>mat(h,{emissive:C(h),emissiveIntensity:k});
    const mesh=(g,m,p,x=0,y=0,z=0,sh=1)=>{const a=new T.Mesh(g,m);a.position.set(x,y,z);a.castShadow=!!sh;a.receiveShadow=true;p.add(a);return a};
    sc.add(new T.HemisphereLight(C('#efe9ff'),C('#4a3350'),.75));const sun=new T.DirectionalLight(C('#fff1dc'),.9);sun.position.set(-8,18,14);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-14,right:14,top:10,bottom:-10});sc.add(sun);
    const spot=new T.SpotLight(C('#ffffff'),2.2,40,.55,.5,1.2);spot.position.set(0,18,8);spot.castShadow=true;sc.add(spot,spot.target);
    // floor: the arena's steel deck plates (seams, bevel and rivets), painted once and tiled
    const fc=document.createElement('canvas');fc.width=fc.height=516;const fg=fc.getContext('2d');
    for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x*86,Y=y*86;fg.fillStyle=['#5b566d','#544f66','#605b73'][(x*7+y*5+x*y)%3];fg.fillRect(X,Y,86,86);fg.strokeStyle='#39344a';fg.lineWidth=3;fg.strokeRect(X,Y,86,86);fg.strokeStyle='#777189';fg.lineWidth=1.5;fg.beginPath();fg.moveTo(X+3,Y+82);fg.lineTo(X+3,Y+3);fg.lineTo(X+82,Y+3);fg.stroke();
      fg.fillStyle='#8e88a1';for(const u of[11,75])for(const v of[11,75]){fg.beginPath();fg.arc(X+u,Y+v,2.6,0,7);fg.fill()}}
    const ft=new T.CanvasTexture(fc);ft.encoding=T.sRGBEncoding;ft.wrapS=ft.wrapT=T.RepeatWrapping;ft.repeat.set(4,4);ft.anisotropy=8;
    const fl=mesh(new T.CircleGeometry(40,48),new T.MeshStandardMaterial({map:ft,roughness:.7}),sc,0,0,0,0);fl.rotation.x=-Math.PI/2;mesh(new T.PlaneGeometry(80,20),mat('#221b30',{roughness:.9}),sc,0,10,-9,0);
    for(let i=0;i<4;i++)mesh(new T.PlaneGeometry(80,.35),lit(COL[i],.7),sc,0,3+i*.55,-8.95,0);
    const bulbs=[];for(let i=-9;i<=9;i++)bulbs.push(mesh(new T.SphereGeometry(.16,10,8),lit('#ffd27a',1),sc,i*2.2,6.2,-8.8,0));
    const steel=mat('#d9d6e4',{roughness:.35}),ink=mat('#1b1528',{roughness:.3}),white=mat('#f4f2f9',{roughness:.3,side:T.DoubleSide});
    // the same robot as in the arena: round shell on one wheel, visor face, arms, and each robot's own gadget on top
    const robot=h=>{const root=new T.Group(),b=new T.Group();root.add(b);const shell=mat(h,{roughness:.25}),bulb=lit(h,1);
      const wheel=mesh(new T.CylinderGeometry(.42,.42,.5,18),ink,b,0,.36,0);wheel.rotation.z=Math.PI/2;mesh(new T.BoxGeometry(.56,.12,.86),steel,wheel,0,0,0,0);
      mesh(new T.SphereGeometry(1.05,32,16,0,6.2832,Math.PI/2,.95),white,b,0,1.3,0);mesh(new T.SphereGeometry(1.05,32,18,0,6.2832,0,Math.PI/2),shell,b,0,1.3,0);
      const belt=mesh(new T.TorusGeometry(1.05,.09,8,40),ink,b,0,1.3,0);belt.rotation.x=Math.PI/2;const vis=mesh(new T.SphereGeometry(.82,26,16),ink,b,0,1.5,.42);vis.scale.set(1.02,.56,.88);
      const em=new T.MeshBasicMaterial({color:C('#7df3ff')}),eyes=[];for(const x of[-.32,.32]){const e=mesh(new T.SphereGeometry(.17,14,10),em,b,x,1.6,1.06,0);e.scale.set(1,1.35,.5);eyes.push(e)}
      const arcG=new T.TorusGeometry(.2,.045,6,16,Math.PI);const smile=mesh(arcG,em,b,0,1.4,1.11,0);smile.rotation.set(.25,0,Math.PI);const frown=mesh(arcG,em,b,0,1.3,1.12,0);frown.rotation.set(.25,0,0);
      const oh=mesh(new T.TorusGeometry(.09,.04,6,14),em,b,0,1.35,1.115,0);oh.rotation.x=.25;const flat=mesh(new T.BoxGeometry(.3,.06,.05),em,b,0,1.36,1.12,0);flat.rotation.x=.25;
      const brows=[-1,1].map(x=>{const g=new T.Group();g.position.set(x*.32,1.84,.93);g.rotation.x=.75;b.add(g);mesh(new T.BoxGeometry(.32,.07,.05),em,g,0,0,0,0);return g});
      for(let i=0;i<3;i++){const v=mesh(new T.BoxGeometry(.75-i*.13,.09,.12),ink,b,0,1.95-i*.2,-.8-i*.075,0);v.rotation.x=-.6}
      const arms=[],fing=[];for(const x of[-1,1]){const g=new T.Group();g.position.set(x*1.08,1.28,.05);b.add(g);arms.push(g);mesh(new T.SphereGeometry(.24,14,10),ink,g,0,0,0);const a=mesh(new T.CylinderGeometry(.11,.11,.95,10),steel,g,x*.02,-.16,.45);a.rotation.x=-1.25;mesh(new T.SphereGeometry(.2,14,10),shell,g,x*.02,-.31,.95);
        const v=new T.Group();v.position.set(x*.02,-.31,.95);v.rotation.x=1.886;v.visible=false;g.add(v);fing.push(v);for(const a of[-.3,.3]){const f=new T.Group();f.rotation.z=a;v.add(f);mesh(new T.CylinderGeometry(.075,.085,.42,8),shell,f,0,.33,0);mesh(new T.SphereGeometry(.075,8,6),shell,f,0,.54,0)}}
      let prop=null;const gd=[0,1,2,3].map(()=>{const g=new T.Group();b.add(g);return g});
      {const g=gd[0];mesh(new T.CylinderGeometry(.05,.07,.7,8),steel,g,0,2.6,-.1);mesh(new T.SphereGeometry(.2,16,12),bulb,g,0,3,-.1)}
      {const g=gd[1];for(const x of[-1,1]){const f=mesh(new T.ConeGeometry(.22,.95,12),white,g,x*.62,2.4,0);f.rotation.z=x*-.5;mesh(new T.SphereGeometry(.1,10,8),bulb,g,x*.86,2.84,0)}}
      {const g=gd[2];mesh(new T.CylinderGeometry(.06,.08,.5,8),steel,g,0,2.5,-.1);const d=mesh(new T.SphereGeometry(.55,24,10,0,6.2832,0,1),white,g,0,3.15,-.35);d.rotation.x=-2.1;mesh(new T.SphereGeometry(.13,10,8),bulb,g,0,2.85,.2)}
      {const g=gd[3];mesh(new T.CylinderGeometry(.06,.08,.5,8),steel,g,0,2.5,0);prop=new T.Group();prop.position.y=2.78;g.add(prop);for(const x of[-1,1]){const f=mesh(new T.BoxGeometry(.85,.06,.26),white,prop,x*.46,0,0);f.rotation.x=x*.3}mesh(new T.SphereGeometry(.14,12,8),bulb,prop)}
      const ped=new T.Group();root.add(ped);mesh(new T.CylinderGeometry(1.55,1.7,.35,40),mat('#2c2440',{roughness:.5}),ped,0,-.18,0);const ring=mesh(new T.TorusGeometry(1.6,.06,8,48),lit(h,.3),ped,0,0,0,0);ring.rotation.x=Math.PI/2;
      return{root,b,wheel,eyes,smile,frown,oh,flat,brows,arms,fing,prop,gd,bulb,ring,ci:0,sw:0,lock:0,t:Math.random()*9}};
    const bots=COL.map(h=>{const r=robot(h);sc.add(r.root);return r});
    const sparks=[],sG=new T.SphereGeometry(.07,6,4);const spark=(x,y,z,col,vx,vy,vz,life)=>{const m=new T.Mesh(sG,new T.MeshBasicMaterial({color:C(col),transparent:true}));m.position.set(x,y,z);sc.add(m);sparks.push({m,vx,vy,vz,life,max:life})};
    const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;rn.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};new ResizeObserver(size).observe(cv);
    const ray=new T.Raycaster(),mv=new T.Vector2();
    cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mv,cam);
      for(const h of ray.intersectObjects(sc.children,true)){const i=bots.findIndex(q=>{let o=h.object;while(o){if(o==q.root)return true;o=o.parent}return false});if(i>=0){pick(i,1);return}}});
    G={T,rn,sc,cam,bots,bulbs,spark,sparks,size,look:new T.Vector3(),hv:new T.Vector3()}}
  // what each robot does while it waits: Volt cool, Rivet cocky, Sparky can't sit still, Gizmo nervous and giggly
  function act(r,dt){r.t+=dt;const t=r.t,b=r.b;let y=0,ry=0,rz=0,rx=0,a0=[0,0,0],a1=[0,0,0],ey=1,br=[0,0],m='smile',px=0,pz=0;r.fing.forEach(f=>f.visible=false);r.gd.forEach((g,i)=>g.visible=i==r.ci);
    if(r.ci==0){rz=Math.sin(t*1.1)*.06;y=Math.sin(t*2.2)*.03;a0=[-.9,0,1.2];a1=[-.9,0,-1.2];ey=.62;br=[-.15,.15];m=Math.sin(t*.7)>.2?'smile':'flat';const c=(t%6)/6;if(c>.75)ry=(c-.75)/.25*Math.PI*2}
    if(r.ci==1){y=Math.abs(Math.sin(t*6))*.4;br=[.45,-.45];m=Math.sin(t*1.3)>0?'frown':'smile';const p=Math.max(0,Math.sin(t*6)),q=Math.max(0,-Math.sin(t*6));a0=[-1.4*p-.2,0,0];a1=[-1.4*q-.2,0,0];rz=Math.sin(t*6)*.08;ry=Math.sin(t*.8)*.25}
    if(r.ci==2){px=Math.sin(t*3.3)*.35;pz=Math.sin(t*6.6)*.2;ry=Math.sin(t*3)*.6+Math.sin(t*1.7)*.2;rz=-Math.cos(t*3.3)*.15;a0=[-2.4-Math.sin(t*12)*.5,0,0];a1=[-2.4+Math.sin(t*12)*.5,0,0];ey=1.2;m=Math.sin(t*1.1)>.4?'smile':'oh';
      r.wheel.rotation.x-=dt*12;if(!calm&&Math.random()<dt*10)G.spark(r.root.position.x+px+(Math.random()-.5),2.6+Math.random(),r.root.position.z+pz,Math.random()<.5?'#ffd23a':'#7df3ff',(Math.random()-.5)*3,2+Math.random()*2,(Math.random()-.5)*3,.5)}
    if(r.ci==3){if(r.prop)r.prop.rotation.y+=dt*30;y=.7+Math.sin(t*3)*.12;rz=Math.sin(t*2.3)*.12;rx=Math.sin(t*1.6)*.08;
      // arms swing forward and back in turn, then both reach forward and hold up peace signs, blending smoothly between the two
      const c=(t%6)/6,ss=x=>x<=0?0:x>=1?1:x*x*(3-2*x),w=ss((c-.55)/.08)*(1-ss((c-.9)/.08)),sw=Math.sin(t*5)*.65,mx=(a,b)=>a.map((v,i)=>v+(b[i]-v)*w);
      a0=mx([.25+sw,0,.15],[-.45,0,.25]);a1=mx([.25-sw,0,-.15],[-.45,0,-.25]);r.fing[0].visible=r.fing[1].visible=w>.6;m=w>.3?'smile':Math.sin(t*4)>0?'oh':'smile';ry=Math.sin(t*2.5)*.15*(1-w);ey=1.1;br=[-.25,.25]}
    if(r.sw>0){r.sw-=dt;const u=1-r.sw/.35;y+=Math.sin(u*Math.PI)*.6;ry+=u*Math.PI*2}
    if(r.lock>0){r.lock-=dt;const u=1-r.lock/1.6;y+=Math.sin(Math.min(1,u*1.6)*Math.PI)*1.4;ry+=Math.min(1,u*1.6)*Math.PI*2;a0=[-2.9,0,.5];a1=[-2.9,0,-.5];m='smile';ey=1.2}
    b.position.set(px,y,pz);b.rotation.set(rx,ry,rz);{const k=r.armK?Math.min(1,dt*14):1;r.armK=1;[a0,a1].forEach((a,j)=>{const o=r.arms[j].rotation;o.set(o.x+(a[0]-o.x)*k,o.y+(a[1]-o.y)*k,o.z+(a[2]-o.z)*k)})}
    const bl=(t%3.7)<.12?.1:1;r.eyes.forEach(e=>e.scale.y=1.35*ey*bl);r.brows[0].rotation.z=-br[0];r.brows[1].rotation.z=-br[1];
    r.smile.visible=m=='smile';r.frown.visible=m=='frown';r.oh.visible=m=='oh';r.flat.visible=m=='flat';r.bulb.emissiveIntensity=.8+.6*Math.sin(t*(r.ci==0?2:6))}
  // who sits where: same screen uses the local players; online and TV use the joined seats, with the host (not on TV) in seat 0
  const NM=()=>NETM&&!!net;
  const mine=()=>!NM()?-1:mode=='client'?view:net.tv?-1:0;
  const remote=s=>NM()&&mode=='host'&&!!net.seat[s];
  const ctrl=()=>!NM()?[...Array(pref.np).keys()]:mine()>=0?[mine()]:[];
  // a seat this screen may change: its own players, and the computer seats on the host's screen (or a phone's seat on the TV)
  const canEdit=s=>!NM()?true:mode=='client'?s==view:true;
  const chOf=s=>!NM()?pref.chs[s]:mode=='host'?chars()[s]:s==view&&pref.myc!=null?pref.myc:(S.cs||[0,1,2,3])[s];
  const rdOf=s=>!NM()||s==mine()?P[s].ready:mode=='host'?!!(net.rc&&net.rc[s]):!!(net.rdv&&net.rdv[s]);
  function setCh(s,c){if(!NM()){pref.chs[s]=c;save();return}
    if(mode=='client'){pref.myc=c;save();S.cs[view]=c;net.r.presence({ch:c}).catch(()=>{});return}
    if(remote(s)){(net.cc=net.cc||[])[s]=c}else{pref.chs[s]=c;save()}send(true)}
  function setRd(s,v){if(!NM()||s==mine())P[s].ready=v;if(!NM())return;if(mode=='client'){net.r.presence({rd:v?1:0}).catch(()=>{});return}(net.rc=net.rc||[])[s]=v?1:0;send(true)}
  const seen=[null,null,null,null],seenR=[false,false,false,false];let goT=0;
  function frame(now){if(!on)return;raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;const{cam,bots,look,hv}=G;
    const nar=cam.aspect<1,d=nar?Math.max(17,13/cam.aspect):Math.max(13,23/cam.aspect);cam.position.set(0,nar?12:4.2,d);look.set(0,nar?.4:1.6,0);cam.lookAt(look);
    const say=$('csStage').querySelectorAll('.say');let dirty=false;
    bots.forEach((r,i)=>{const c=chOf(i),rd=human(i)&&rdOf(i);
      // a change from any screen gets the same hop, voice and line; a lock-in gets the jump and sparks
      if(seen[i]!=null&&c!=seen[i]){r.sw=.35;voice(c,false);sayIt(i,CSL[c][P[i].n++%3]);dirty=true}seen[i]=c;
      if(rd&&!seenR[i])celebrate(i,c);if(rd!=seenR[i])dirty=true;seenR[i]=rd;
      r.root.position.set(nar?[-2.2,2.2,-2.2,2.2][i]:[-5.4,-1.8,1.8,5.4][i],0,nar?[2.3,2.3,-2.3,-2.3][i]:0);if(r.sw<.2)r.ci=c;act(r,calm?dt*.3:dt);r.ring.material.emissiveIntensity=rd?1.4:.3;
      hv.set(r.root.position.x,3.9+(r.ci==3?.8:0),r.root.position.z).project(cam);const e=say[i];e.style.left=((hv.x+1)/2*100)+'%';e.style.top=((1-hv.y)/2*100)+'%';
      if(P[i].sayT>0){P[i].sayT-=dt;if(P[i].sayT<=0)e.style.opacity=0}});
    if(NM()&&(cards.key!=ckey()))cards();else if(dirty)paint();
    G.bulbs.forEach((m,i)=>m.material.emissiveIntensity=.6+.5*Math.sin(now/300+i));
    for(let i=G.sparks.length-1;i>=0;i--){const p=G.sparks[i];p.life-=dt;p.vy-=9*dt;p.m.position.x+=p.vx*dt;p.m.position.y+=p.vy*dt;p.m.position.z+=p.vz*dt;p.m.material.opacity=Math.max(0,p.life/p.max);if(p.life<=0){G.sc.remove(p.m);p.m.material.dispose();G.sparks.splice(i,1)}}
    pads();phones();
    // online and TV: once everyone is locked in, the host starts the match a moment later
    if(NM()&&mode=='host'){if(allReady()){if(!goT)goT=now+1600;else if(now>goT){goT=0;go();return}}else goT=0}
    G.rn.render(G.sc,cam)}
  const allReady=()=>[0,1,2,3].some(human)&&[0,1,2,3].every(s=>!human(s)||rdOf(s));
  const ckey=()=>[0,1,2,3].map(s=>human(s)+lab(s)).join()+mine();
  function cards(){cards.key=ckey();const K=s=>{const k=pref.kb[NM()?0:s],n=c=>c?keyName(c):'';return n(k[0])+' '+n(k[1])+' to browse, '+n(k[2])+' to lock in'};
    const hint=s=>!human(s)?'Computer player':NM()&&s!=mine()?(net.tv?'Move on your phone to browse, Hit to lock in':'Picking on their own screen'):K(s);
    $('csCards').innerHTML=[0,1,2,3].map(s=>{const ed=canEdit(s)&&(!NM()||!human(s)||s==mine()||(mode=='host'&&net.tv)),own=!NM()?human(s):s==mine();
      return`<div class="csc${s==2?' csyl':''}${human(s)?'':' cscp'}" style="--c:${COL[s]}"><div class="csp"></div><div class="crow2">${ed?`<button data-s="${s}" data-d="-1" aria-label="previous robot">◀</button>`:'<i></i>'}<b></b>${ed?`<button data-s="${s}" data-d="1" aria-label="next robot">▶</button>`:'<i></i>'}</div><div class="csk"></div>${own||(human(s)&&mode=='host'&&NM()&&net.tv)?`<button class="csg" data-s="${s}"></button>`:human(s)?'<div class="csg csw"></div>':''}<div class="csy"></div></div>`}).join('');
    const cs=$('csCards').children;for(let s=0;s<4;s++){cs[s].querySelector('.csp').textContent=lab(s);cs[s].querySelector('.csy').textContent=hint(s)}paint()}
  function paint(){const cs=$('csCards').children;for(let s=0;s<4;s++){const c=cs[s];if(!c)continue;const ch=chOf(s),rd=human(s)&&rdOf(s);if(on&&P[s].lc!=null&&P[s].lc!=ch&&!rd)voice(ch,false);P[s].lc=ch;c.querySelector('b').textContent=ROB[ch].name;c.querySelector('.csk').textContent=pref.chp||(NM()&&mode=='client'&&S.chp)?PERKT[ch]:'Perks off';c.classList.toggle('csr',rd);const g=c.querySelector('.csg');if(g)g.textContent=rd?'Ready!':g.tagName=='BUTTON'?'Lock in':'Choosing…'}
    $('csAll').hidden=NM()||!allReady();$('csPerk').hidden=NM()&&mode=='client';$('csPerk').textContent=pref.chp?'Character perks on':'Character perks off';$('csPerk').setAttribute('aria-checked',!!pref.chp);
    if(NM())$('csHint').textContent=allReady()?'Everyone’s ready. Starting…':mode=='client'?'Pick your robot and lock in. The match starts when everyone is ready.':net.tv?'Each player picks on the TV with their phone. The match starts when everyone is ready.':'Pick your robot and lock in. Tap a computer player’s arrows to change its robot.'}
  function sayIt(s,t){return;const e=$('csStage').querySelectorAll('.say')[s];e.textContent=t;e.style.opacity=1;P[s].sayT=2.4}
  function celebrate(s,c){const r=G.bots[s];r.lock=1.6;voice(c,true);sayIt(s,CSL[c][P[s].n++%3]);
    const x=r.root.position.x,z=r.root.position.z;for(let k=0;k<36;k++){const a=Math.random()*6.283,v=2+Math.random()*3;G.spark(x,2,z,k%3?COL[s]:'#ffffff',Math.cos(a)*v*.5,3+Math.random()*5,Math.sin(a)*v*.5,1+Math.random()*.6)}}
  function pick(s,d){if(!on||!canEdit(s)||(human(s)&&rdOf(s)))return;if(NM()&&human(s)&&s!=mine()&&!(mode=='host'&&net.tv))return;wake();setCh(s,(chOf(s)+d+4)%4);paint()}
  function lock(s){if(!on||!human(s))return;if(NM()&&s!=mine()&&!(mode=='host'&&net.tv&&remote(s)))return;wake();setRd(s,!rdOf(s));paint()}
  function go(){if(!allReady())return;if(NM()){if(mode!='host')return;close();net.st='arena';LVS.open(true);lobby();send(true);return}close();LVS.open(false)}
  function back(){if(NM()){close();if(mode=='host'){net.st='lobby';net.rc=[];lobby();send(true)}else leave();return}close();show('pMenu')}
  // controllers: stick or d-pad to browse, A to lock in (or start once everyone is ready), B to change your mind
  const pw=[{},{},{},{}];
  function pads(){const gp=allPads(),seats=ctrl();let auto=gp.filter(g=>!pref.gp.some(c=>c.pad==g.index));for(const s of seats){const c=pref.gp[seats.length<=1?0:s];let g=c.pad>=0?gp.find(q=>q.index==c.pad):c.pad==-2?null:auto.shift();if(!g)continue;
      const b=i=>g.buttons[i]&&g.buttons[i].pressed,ax=s>1&&seats.length>1?(g.axes[1]||0):(g.axes[0]||0),L=ax<-.5||c.n.some(b),R=ax>.5||c.p.some(b),A=b(0),B=b(1),w=pw[s];
      if(L&&!w.L)pick(s,-1);if(R&&!w.R)pick(s,1);if(A&&!w.A){if(rdOf(s)&&allReady())go();else if(!rdOf(s))lock(s)}if(B&&!w.B&&rdOf(s))lock(s);Object.assign(w,{L,R,A,B})}}
  // TV: each phone's stick browses, Hit locks in and Dash changes their mind
  const ph=[{},{},{},{}];
  function phones(){if(!NM()||mode!='host'||!net.tv)return;for(let s=0;s<4;s++){const p=net.seat[s]&&net['p'+s];if(!p)continue;const i=p.presence.i||{},m=num(i.m),h=num(i.h),ds=num(i.ds),w=ph[s];
      if(w.id!=net.seat[s]){Object.assign(w,{id:net.seat[s],m:0,h,ds});continue}
      const dir=m>.5?1:m<-.5?-1:0;if(dir&&dir!=w.m){if(!rdOf(s))pick(s,s>1?-dir:dir)}w.m=dir;
      if(h!=w.h&&!rdOf(s))lock(s);w.h=h;if(ds!=w.ds&&rdOf(s))lock(s);w.ds=ds}}
  function open(netMode){NETM=!!netMode;if(!window.THREE){if(NM()){startNet();return}charsUp();show('pChar');return}try{if(!G)build()}catch(e){console.error(e);if(NM()){startNet();return}charsUp();show('pChar');return}
    P.forEach(p=>{p.ready=false;p.sayT=0;p.lc=null});if(NM()&&mode=='client')net.r.presence({rd:0}).catch(()=>{});seen.fill(null);seenR.fill(false);goT=0;ph.forEach(w=>w.id=null);$('csStage').querySelectorAll('.say').forEach(e=>e.style.opacity=0);show(null);$('cs3').hidden=false;on=true;G.size();
    $('csBack').textContent=NM()?(mode=='client'?'Leave match':'Back to lobby'):'Back';cards();
    if(!NM())$('csHint').textContent=pref.np>1?'Each player uses their own keys or controller. Everyone locks in, then the match starts.':'Pick your robot and lock in. Tap a computer player’s arrows to change its robot.';
    last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);setTimeout(()=>{const g=$('csCards').querySelector('button.csg');g&&g.focus()},0)}
  function close(){on=false;cancelAnimationFrame(raf);$('cs3').hidden=true}
  $('csCards').onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=+b.dataset.s;b.dataset.d?pick(s,+b.dataset.d):lock(s)};
  $('csAll').onclick=go;$('csBack').onclick=back;$('csPerk').onclick=()=>{pref.chp=!pref.chp;save();paint();if(NM())send(true)};
  addEventListener('keydown',e=>{if(!on||typing(e)||e.repeat)return;if(e.code=='Escape'){back();return}
    const seats=ctrl();for(const s of seats){const k=pref.kb[NM()?0:s];if(e.code==k[0])pick(s,-1);else if(e.code==k[1])pick(s,1);else if(e.code==k[2]){if(rdOf(s)&&allReady())go();else if(!rdOf(s))lock(s)}else if(e.code==k[3]&&rdOf(s))lock(s);else continue;e.preventDefault();e.stopPropagation();return}
    if(e.code=='Enter'&&allReady()&&!/BUTTON/.test(e.target.tagName||'')){e.preventDefault();go()}},true);
return{open,close,get on(){return on},P,get G(){return G}}})();

