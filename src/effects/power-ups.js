  // capsule: a bubble with its power drawn inside
  const cap=new T.Group();sc.add(cap);cap.visible=false;const capC={[WIDE]:'#34d6ea',[FREEZE]:'#bfe9ff',[SPLIT]:'#ff2e8b',[BOOST]:'#a6ff3a',[SHIELD]:'#b48cff',[DASH]:'#ff8a2a',[BOMB]:'#ff4d3d',[SHRINK]:'#ffd23a'},icons={};
  const bub=new T.MeshBasicMaterial({transparent:true,opacity:.28,depthWrite:false}),capR=new T.MeshBasicMaterial();mesh(new T.SphereGeometry(1.15,26,18),bub,cap,0,1.5,0,0);const cr=mesh(new T.TorusGeometry(1.25,.1,8,40),capR,cap,0,.12,0,0);cr.rotation.x=Math.PI/2;
  for(const k of[WIDE,FREEZE,SPLIT,BOOST,SHIELD,DASH,BOMB,SHRINK]){const o=icons[k]=new T.Group();o.position.y=1.5;cap.add(o);const m=lit(capC[k],.8);
    if(k==WIDE){mesh(new T.BoxGeometry(1,.26,.26),m,o,0,0,0,0);for(const x of[-1,1]){const c=mesh(new T.ConeGeometry(.34,.42,4),m,o,x*.66,0,0,0);c.rotation.z=-x*Math.PI/2}}
    if(k==FREEZE)for(let i=0;i<3;i++){mesh(new T.BoxGeometry(1.6,.2,.2),m,o,0,0,0,0).rotation.z=i*Math.PI/3}
    if(k==BOOST)for(const x of[-.3,.3]){const c=mesh(new T.ConeGeometry(.38,.5,4),m,o,x,0,0,0);c.rotation.z=-Math.PI/2}
    if(k==SHIELD){mesh(new T.BoxGeometry(1.1,1.1,.22),m,o,0,0,0,0)}
    if(k==DASH){for(const x of[-.28,.22])for(const y of[-1,1]){const c=mesh(new T.BoxGeometry(.5,.16,.16),m,o,x+.08,y*.17,0,0);c.rotation.z=-y*.62}for(const y of[-.3,0,.3])mesh(new T.BoxGeometry(.32,.07,.07),m,o,-.72,y,0,0)}
    if(k==BOMB){mesh(new T.SphereGeometry(.56,18,14),mat('#1c1a24',{roughness:.35,metalness:.5}),o,-.05,-.08,0,0);mesh(new T.CylinderGeometry(.17,.17,.2,10),m,o,.3,.4,0,0).rotation.z=-.65;mesh(new T.SphereGeometry(.14,8,6),lit('#ffd23a',2),o,.48,.64,0,0)}
    if(k==SHRINK){mesh(new T.BoxGeometry(.26,.26,.26),m,o,0,0,0,0);for(const x of[-1,1]){const c=mesh(new T.ConeGeometry(.34,.42,4),m,o,x*.45,0,0,0);c.rotation.z=x*Math.PI/2;mesh(new T.BoxGeometry(.3,.18,.18),m,o,x*.8,0,0,0)}}
    if(k==SPLIT)for(const x of[-.4,.4])mesh(new T.SphereGeometry(.38,16,12),m,o,x,0,0,0)}
  // the bomb's explosion: a white-hot fireball, an orange shell and a shock ring that swell and fade
  const xp={t:9,g:new T.Group()};sc.add(xp.g);xp.g.visible=false;{const am=c=>new T.MeshBasicMaterial({color:C(c),transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});xp.core=mesh(new T.SphereGeometry(1,24,16),am('#fff3c0'),xp.g,0,0,0,0);xp.fire=mesh(new T.SphereGeometry(1,24,16),am('#ff5a14'),xp.g,0,0,0,0);xp.fire.material.blending=T.NormalBlending;xp.ring=mesh(new T.RingGeometry(.75,1,56),am('#ffb43a'),xp.g,0,-.9,0,0);xp.ring.rotation.x=-Math.PI/2}
  // the shrink ray: a gun in the shooter's hands and a crackling beam in the shooter's colour
  const zp={t:9,s:0,v:0};{const g=zp.gun=new T.Group(),metal=mat('#cfd3e0',{roughness:.3,metalness:.6}),dark=mat('#2a2438');
    const c=mesh(new T.CylinderGeometry(.24,.3,1,16),metal,g,0,0,.2,0);c.rotation.x=Math.PI/2;mesh(new T.BoxGeometry(.2,.5,.26),dark,g,0,-.32,-.1,0).rotation.x=.3;mesh(new T.SphereGeometry(.32,16,12),metal,g,0,0,-.3,0);
    zp.coil=[0,1,2].map(i=>mesh(new T.TorusGeometry(.36-i*.05,.06,8,24),lit('#7dff6a',1.4),g,0,0,.35+i*.26,0));const b=mesh(new T.CylinderGeometry(.09,.09,.45,10),dark,g,0,0,.9,0);b.rotation.x=Math.PI/2;zp.tip=mesh(new T.SphereGeometry(.18,14,10),lit('#c8ff9a',2.4),g,0,0,1.18,0);sc.add(g);g.visible=false;
    const bm=()=>new T.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false}),geo=new T.BoxGeometry(1,1,1);zp.core=bm();zp.glow=bm();zp.glow.opacity=.55;
    zp.segs=[0,1].map(k=>Array.from({length:14},()=>{const m=mesh(geo,k?zp.glow:zp.core,sc,0,0,0,0);m.visible=false;return m}));
    zp.hit=mesh(new T.TorusGeometry(1,.1,8,40),bm(),sc,0,0,0,0);zp.hit.rotation.x=Math.PI/2;zp.hit.visible=false;zp.A=new T.Vector3();zp.B=new T.Vector3();zp.P=new T.Vector3();zp.Q=new T.Vector3()}
  function zapDraw(dt){if(zp.t>1.6)return;zp.t+=dt;const t=zp.t,q=seats[zp.s],o=seats[zp.v],col=CC[zp.s],on=t<1.35&&S.ph=='play',beam=on&&t>.47&&t<1.2;
    zp.gun.visible=on;if(on){q.b.updateWorldMatrix(true,false);zp.gun.position.set(0,1.25,-1.55).applyMatrix4(q.b.matrixWorld);o.bar.updateWorldMatrix(true,false);o.bar.getWorldPosition(zp.B);zp.B.y=.9;zp.gun.lookAt(zp.B);
      const pop=Math.min(1,t/.18);zp.gun.scale.setScalar(1.35*pop*(t>.47&&t<.62?1.15:1));zp.coil.forEach((c,i)=>c.scale.setScalar(1+(t<.47?.35*Math.max(0,Math.sin(t*30-i*1.6)):0)));zp.tip.scale.setScalar(t<.47?.4+2.2*t:1.3+.3*Math.sin(t*60));zp.gun.updateMatrixWorld(true);zp.tip.getWorldPosition(zp.A)}
    for(const k of[0,1])zp.segs[k].forEach(m=>m.visible=beam);zp.hit.visible=beam;
    if(beam){zp.core.color.set(0xffffff);zp.glow.color.copy(col);const n=14;zp.P.copy(zp.A);for(let i=1;i<=n;i++){const u=i/n;zp.Q.lerpVectors(zp.A,zp.B,u);if(i<n){zp.Q.x+=(Math.random()-.5)*.8;zp.Q.y+=(Math.random()-.5)*.6;zp.Q.z+=(Math.random()-.5)*.8}
        const len=zp.P.distanceTo(zp.Q);for(const k of[0,1]){const m=zp.segs[k][i-1];m.position.addVectors(zp.P,zp.Q).multiplyScalar(.5);m.lookAt(zp.Q);m.scale.set(k?.55:.17,k?.55:.17,len)}zp.P.copy(zp.Q)}
      const u=(t*4)%1;zp.hit.position.copy(zp.B);zp.hit.scale.setScalar(2.6*(1-u)+.3);zp.hit.material.color.copy(col);zp.hit.material.opacity=.9;if(Math.random()<dt*50)spark(zp.B.x+(Math.random()-.5)*2,1,zp.B.z+(Math.random()-.5)*2,zp.s,(Math.random()-.5)*6,3+Math.random()*3,(Math.random()-.5)*6,.4,1.2)}}
  // per seat: charge orb, ice block, team ring
  const ice=new T.MeshStandardMaterial({color:C('#9fe4ff'),transparent:true,opacity:.55,roughness:.05,emissive:C('#4fbfe8'),emissiveIntensity:.35}),tmat=[lit('#34d6ea',.9),lit('#ff9a2e',.9)];
  seats.forEach((q,s)=>{q.orbM=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85});q.orb=mesh(new T.SphereGeometry(.5,18,14),q.orbM,q.k,0,1,PL+.75,0);
    q.ice=mesh(new T.BoxGeometry(3.3,3.3,3.2),ice,q.k,0,1.65,PL+2,0);
    q.dot=new T.Group();q.dot.position.set(0,.55,PL+3.85);q.k.add(q.dot);mesh(new T.SphereGeometry(.3,16,12),lit('#ff8a2a',1.6),q.dot,0,0,0);const dr=mesh(new T.TorusGeometry(.48,.06,8,28),lit('#ffd23a',1.2),q.dot,0,-.4,0,0);dr.rotation.x=Math.PI/2;q.dot.visible=false;
    q.shd=mesh(new T.BoxGeometry(SHW,1.5,SH1-SH0),brickM(),q.root,0,.75,(SH0+SH1)/2,0);q.shd.visible=false;
    q.boost=mesh(new T.TorusGeometry(1.25,.12,8,40),lit('#a6ff3a',1),q.k,0,.14,PL+2.1,0);q.boost.rotation.x=Math.PI/2;q.boost.visible=false;q.ring=mesh(new T.TorusGeometry(1.6,.13,8,40),tmat[0],q.k,0,.1,PL+2.1,0);q.ring.rotation.x=Math.PI/2;
    q.stars=new T.Group();q.stars.position.set(0,3.1,PL+2);q.k.add(q.stars);for(let i=0;i<3;i++){const a=i*2.094;mesh(new T.OctahedronGeometry(.28),lit('#ffe14a',1.4),q.stars,Math.cos(a)*1.05,0,Math.sin(a)*1.05,0)}q.stars.visible=false;
    q.wd=1;});
