  // the airport: parked and departing airliners, a terminal, a control tower, baggage tugs and ground crew. It turns with each player's camera
  let ap=null;
  function apBuild(){if(ap){lvG.add(ap.g);return}const g=new T.Group();lvG.add(g);ap={g,t:0};
    const G=(p,x=0,y=0,z=0)=>{const q=new T.Group();q.position.set(x,y,z);p.add(q);return q},B=(q,w,h,d,m,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),m,q,x,y,z),Cy=(q,r,r2,h,m,x,y,z,n=16)=>mesh(new T.CylinderGeometry(r,r2,h,n),m,q,x,y,z),Sp=(q,r,m,x,y,z)=>mesh(new T.SphereGeometry(r,16,10),m,q,x,y,z);
    const wh=mat('#eef0f6',{roughness:.35,metalness:.2}),gy=mat('#8d94a6',{roughness:.5,metalness:.4}),dk=mat('#23222e',{roughness:.6}),gl=mat('#2d4a66',{roughness:.12,metalness:.6}),bl=mat('#1f6fd1',{roughness:.4}),rd=mat('#d23b2f',{roughness:.45}),yl=mat('#f5b81c',{roughness:.5}),or=mat('#ff7a1a',{roughness:.6}),win=lit('#bfe6ff',.8),conc=mat('#c3c2cc',{roughness:.8});
    // the apron: concrete slabs, taxi lines and a runway
    {const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#5a5f6b';x.fillRect(0,0,256,256);for(let i=0;i<900;i++){x.fillStyle=Math.random()<.5?'rgba(255,255,255,.08)':'rgba(0,0,0,.14)';x.fillRect(Math.random()*256,Math.random()*256,2,2)}x.strokeStyle='#474b56';x.lineWidth=3;x.strokeRect(0,0,256,256);
      const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(34,34);const q=mesh(new T.PlaneGeometry(320,320),new T.MeshStandardMaterial({map:t,roughness:.9}),g,0,-7,0,0);q.rotation.x=-Math.PI/2;q.receiveShadow=true}
    const flat=G(g);const line=(w,d,m,x,z)=>B(flat,w,.03,d,m,x,-6.97,z);
    for(const x of[-23,22])line(.28,70,yl,x,0);line(.28,70,yl,29.5,0);for(let z=-32;z<34;z+=5){line(.5,2.6,wh,-44,z)}for(const x of[-49,-39])line(.3,70,wh,x,0);
    for(let z=-24;z<=24;z+=4)for(const x of[-21.6,21])Sp(flat,.2,lit(z%8?'#3aa0ff':'#3aff8b',1.4),x,-6.8,z);bake(flat);
    // an airliner: nose toward -z, wings, tail, engines and a row of windows
    const liner=(p,stripe)=>{const q=G(p),b=G(q);const f=Cy(b,1.7,1.7,13,wh,0,0,0,20);f.rotation.x=Math.PI/2;const n=Sp(b,1.7,wh,0,0,-6.5);n.scale.z=1.9;const tc=Cy(b,.5,1.7,5,wh,0,.3,8.9,20);tc.rotation.x=Math.PI/2;tc.rotation.z=0;
      for(const sx of[-1,1]){const w=B(b,7.6,.22,2.6,gy,sx*4.6,-.55,.9);w.rotation.y=-sx*.42;B(b,.18,1,.9,stripe,sx*8,-.05,2.6);const e=Cy(b,.72,.62,2.4,stripe,sx*3.6,-1.45,-.1);e.rotation.x=Math.PI/2;const i=Cy(b,.55,.55,.1,dk,sx*3.6,-1.45,-1.32);i.rotation.x=Math.PI/2;const tw=B(b,3.2,.18,1.3,gy,sx*1.9,.6,9.8);tw.rotation.y=-sx*.4;
        for(let k=0;k<11;k++)B(b,.08,.42,.42,gl,sx*1.69,.35,-4.8+k*.95);B(b,.1,.28,12,stripe,sx*1.69,-.25,.2)}
      const fin=B(b,.24,3.8,2.4,stripe,0,2.8,9.6);fin.rotation.x=.45;B(b,2.3,.55,1,gl,0,.75,-7.6).rotation.x=.45;
      const gear=G(q);for(const[x,z]of[[0,-6],[-1.3,1.4],[1.3,1.4]]){B(gear,.18,1.5,.18,gy,x,-2.2,z);for(const o of[-.22,.22]){const w=Cy(gear,.48,.48,.3,dk,x+o,-2.85,z,12);w.rotation.z=Math.PI/2}}bake(b);bake(gear);q.gear=gear;return q};
    const parked=liner(g,bl);parked.position.set(-30.4,-3.6,4);
    // behind the near goal: two more airliners waiting on the far apron, and a low city skyline all round the horizon
    for(const[x,z,ry,c]of[[-13,47,.35,rd],[14,50,-.3,yl]]){const q=liner(g,c);q.position.set(x,-3.6,z);q.rotation.y=ry;const s=mesh(new T.CircleGeometry(1,24),new T.MeshBasicMaterial({color:0x0c0816,transparent:true,opacity:.38,depthWrite:false}),q,0,-3.34,1,0);s.rotation.x=-Math.PI/2;s.scale.set(3.6,10,1)}
    {const c=document.createElement('canvas'),e=document.createElement('canvas');c.width=e.width=2048;c.height=e.height=128;const x=c.getContext('2d'),y=e.getContext('2d');y.fillStyle='#000';y.fillRect(0,0,2048,128);
      for(const[col,lo,hi]of[['#8fa3bd',30,70],['#6d809c',14,48]])for(let u=0;u<2048;){const w=Math.min(2048-u,18+Math.random()*52),h=lo+Math.random()*(hi-lo);x.fillStyle=col;x.fillRect(u,128-h,w,h);if(Math.random()<.2)x.fillRect(u+w/2-1,128-h-12,3,12);y.fillStyle='#000';y.fillRect(u,128-h,w,h);
        for(let v=128-h+5;v<124;v+=8)for(let k=u+4;k<u+w-5;k+=7)if(Math.random()<.45){x.fillStyle='rgba(225,240,255,.35)';x.fillRect(k,v,3,4);y.fillStyle='#ffd98a';y.fillRect(k,v,3,4)}u+=w+(Math.random()<.25?8:0)}
      const tx=q=>{const t=new T.CanvasTexture(q);t.encoding=T.sRGBEncoding;t.wrapS=T.RepeatWrapping;t.repeat.x=2;t.anisotropy=8;return t};
      ap.city=new T.MeshStandardMaterial({map:tx(c),emissiveMap:tx(e),emissive:C('#ffffff'),emissiveIntensity:.05,roughness:1,alphaTest:.5,side:T.BackSide});mesh(new T.CylinderGeometry(92,92,17,64,1,true),ap.city,g,0,1.5,0,0)}
    ap.jet=liner(g,rd);ap.jet.scale.setScalar(.6);ap.jt=8;
    // the terminal along the far side: a glass front, a flat roof and a departures board
    const tm2=G(g);B(tm2,7,6.6,42,conc,37,-3.7,-4);B(tm2,7.8,.5,42.6,dk,36.8,-.15,-4);for(let k=0;k<17;k++){B(tm2,.14,3.6,2,gl,33.45,-4,-23.5+k*2.45);B(tm2,.18,.5,2,win,33.45,-1.6,-23.5+k*2.45)}
    for(let k=0;k<5;k++)B(tm2,2,.8,2.6,gy,37.5,.5,-20+k*8.2);
    // a jet bridge on stilts
    B(tm2,6,2.2,2.6,wh,30.6,-3.4,-13);B(tm2,.3,3.4,2.9,dk,27.4,-3.5,-13);for(const x of[28.6,32])B(tm2,.35,2.6,.35,gy,x,-5.7,-13);
    for(let k=0;k<4;k++)B(tm2,.1,.8,1,gl,28.6+k*1.3,-3.2,-11.65);bake(tm2);
    {const c=document.createElement('canvas');c.width=1024;c.height=400;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;
      const ST=['ON TIME','DELAYED','BOARDING','LAST CALL','DEPARTED'],CL=['#4dff9a','#ff5a4e','#ffd23a','#ff9a2e','#9fb0c8'],F=[['ROBO CITY','A1',2],['SCRAP BAY','B4',0],['FROST PEAK','C2',1],['VOLTVILLE','A3',4]],row=F.map(f=>({i:f[2],want:f[2],t:0}));
      const draw=()=>{x.fillStyle='#10131c';x.fillRect(0,0,1024,400);x.textBaseline='middle';x.textAlign='center';x.font='900 66px sans-serif';x.fillStyle='#ffd23a';x.fillText('✈  DEPARTURES  ✈',512,48);x.fillRect(20,92,984,5);x.textAlign='left';x.font='900 52px monospace';
        row.forEach((r,n)=>{const y=138+n*70;x.fillStyle='#ffffff';x.fillText(F[n][0],28,y);x.fillText(F[n][1],450,y);x.fillStyle='#1d2233';x.fillRect(600,y-31,400,62);
          /* a split flap: the old word folds away to the middle and the next one opens out of it */
          const u=r.t>0?1-r.t/.22:0,word=u>.5?(r.i+1)%5:r.i,k=r.t>0?Math.abs(1-2*u):1;x.save();x.translate(616,y);x.scale(1,Math.max(.05,k));x.fillStyle=CL[word];x.fillText(ST[word],0,2);x.restore();x.fillStyle='#10131c';x.fillRect(600,y-1,400,2)});t.needsUpdate=true};
      draw();
      /* one flight moves on every 4 seconds of the match, so everyone in an online game sees the same board */
      ap.sign={step:(el,dt)=>{const n=Math.floor(el/4);let dirty=false;row.forEach((r,k)=>{const want=(F[k][2]+Math.floor((n+3-k)/4))%5;if(r.t>0){r.t-=dt;dirty=true;if(r.t<=0){r.i=(r.i+1)%5;r.t=r.i!=r.want?.22:0}}r.want=want;if(r.t<=0&&r.i!=want){r.t=.22;dirty=true}});if(dirty)draw()}};
      /* tall steel legs from the ground, well clear of the raised arena */
      const st_=G(g,0,-7,-25);for(const sx of[-7,7]){B(st_,.7,8,.7,gy,sx,4,-.5);B(st_,2.2,.5,2.2,conc,sx,.25,-.5);const br=B(st_,.3,7,.3,gy,sx,3,-2.6);br.rotation.x=.62}for(const y of[2.2,4.6]){B(st_,14.6,.3,.3,gy,0,y,-.5)}for(const sx of[-1,1]){const br=B(st_,7.6,.18,.18,gy,sx*3.5,3.4,-.5);br.rotation.z=sx*.33}bake(st_);
      const bd=G(g,0,4.2,-25);bd.rotation.x=-.3;mesh(new T.PlaneGeometry(17,6.64),new T.MeshBasicMaterial({map:t,fog:false}),bd,0,0,.3,0);B(bd,17.7,7.3,.45,dk,0,0,0);B(bd,18,.3,.7,yl,0,3.75,0);for(const x of[-6,-2,2,6])Sp(bd,.26,lit('#fff2c8',1.8),x,4.05,.45)}
    // the control tower: a banded shaft, a lit glass cab and the radar turning on its roof
    const TX=-28.5,TZ=-11,tw=G(g,TX,-7,TZ);{const red=mat('#d9463d',{roughness:.6}),glass=lit('#9fe6ff',.75);B(tw,3.6,1.2,3.6,conc,0,.6,0);for(let k=0;k<6;k++)Cy(tw,1.08-k*.05,1.13-k*.05,1,k%2?red:wh,0,1.7+k,0,14);
      Cy(tw,1.9,1.1,.5,dk,0,7.45,0,8);Cy(tw,2.05,1.7,1.3,glass,0,8.35,0,8);for(let k=0;k<8;k++){const an=(k+.5)*.7854;B(tw,.12,1.34,.12,dk,1.9*Math.cos(an),8.35,1.9*Math.sin(an))}Cy(tw,2.3,2.3,.28,wh,0,9.15,0,8);Cy(tw,.14,.14,.9,gy,0,9.7,0,6);bake(tw)}
    ap.radar=G(g,TX,3.3,TZ);{const d=B(ap.radar,2.2,.7,.14,wh,0,0,0);d.rotation.x=-.3;B(ap.radar,.14,.14,.7,rd,0,0,.4)}
    ap.beacon=Sp(g,.24,lit('#ff3b2f',2),TX,4,TZ);
    // a fuel truck, a stair car, cones and a stack of waiting luggage
    const st=G(g);{const q=G(st,27,-7,-21.5);B(q,2.2,1.6,2,yl,0,1.3,3);B(q,2.24,.6,1.6,gl,0,1.7,3.25);const tk=Cy(q,1.15,1.15,4.2,wh,0,1.6,-.2,16);tk.rotation.x=Math.PI/2;B(q,2,.4,6.4,dk,0,.8,.9);for(const z of[-1.6,0,3.2])for(const x of[-1,1]){const w=Cy(q,.55,.55,.4,dk,x*1.1,.55,z,12);w.rotation.z=Math.PI/2}}
    {const q=G(st,-24.5,-7,11);B(q,2,.7,3.6,wh,0,.8,0);for(let k=0;k<7;k++)B(q,1.6,.2,.55,gy,0,1.2+k*.34,1.6-k*.52);for(const x of[-.85,.85]){const r=B(q,.1,.14,4.4,rd,x,3,0);r.rotation.x=.58}for(const z of[-1.3,1.3])for(const x of[-1,1]){const w=Cy(q,.42,.42,.3,dk,x,.42,z,10);w.rotation.z=Math.PI/2}}
    for(const[x,z]of[[-21.4,13],[31,-9.5],[-27,16]]){Cy(st,.08,.42,1.1,or,x,-6.45,z,10);Cy(st,.22,.3,.24,wh,x,-6.4,z,10);B(st,.9,.1,.9,or,x,-6.95,z)}
    const bags=[rd,bl,yl,mat('#1f8f8a'),mat('#7b4fc4')];for(let i=0;i<16;i++){const x=31.8+(i%3)*.9-1,y=-6.6+(i/6|0)*.62,z=12+(i%2)*1.5+(i>>2&1)*.4;B(st,.85,.55,1.25,bags[i%5],x,y,z);B(st,.3,.12,.5,dk,x,y+.33,z)}bake(st);
    // a hangar with its doors open, a windsock, and floodlight masts that throw pools of light once it gets dark
    // a windsock
    {const h=G(g);Cy(h,.1,.14,5,gy,-22.6,-4.5,-15,8);const so=Cy(h,.42,.14,2,or,-21.6,-2.2,-15,10);so.rotation.z=Math.PI/2-.25;bake(h)}
    {const paint=()=>{const c=document.createElement('canvas');c.width=256;c.height=160;const x=c.getContext('2d');for(let k=0;k<22;k++){const px=128+(Math.random()-.5)*150,py=84+(Math.random()-.5)*52,r=22+Math.random()*30*(1-Math.abs(px-128)/130),gr=x.createRadialGradient(px,py-r*.3,0,px,py,r);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(.6,'rgba(236,238,246,.55)');gr.addColorStop(1,'rgba(220,224,240,0)');x.fillStyle=gr;x.beginPath();x.arc(px,py,r,0,7);x.fill()}const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;return tx},tex=[paint(),paint(),paint(),paint()];
      ap.cm=new T.Color(1,1,1);ap.co=.6;ap.clouds=[];
      for(let i=0;i<18;i++){const tx=tex[i%4],m=new T.SpriteMaterial({map:tx,transparent:true,opacity:0,depthWrite:false,fog:false}),sm=new T.MeshBasicMaterial({map:tx,color:0x000000,transparent:true,opacity:0,depthWrite:false}),a=i/18*6.2832+Math.random()*.3,d=23+(i%3)*8+Math.random()*5,w=7+Math.random()*4,q=new T.Sprite(m);q.scale.set(w,w*.62,1);g.add(q);const sh=mesh(new T.PlaneGeometry(w,w*.62),sm,g,0,-6.9,0,0);sh.rotation.x=-Math.PI/2;
        ap.clouds.push({q,sh,m,sm,y:9+Math.random()*2,x:Math.cos(a)*d,z:Math.sin(a)*d,vx:.25+Math.random()*.35,vz:.4+Math.random()*.6})}}
    ap.pools=[];const masts=G(g),poolM=new T.MeshBasicMaterial({color:C('#ffe2a0'),transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending});
    for(const[x,z]of[[-22.6,15],[21.4,-18],[32.6,17],[-21.6,-19]]){const q=G(masts,x,-7,z);Cy(q,.14,.22,8,gy,0,4,0,8);B(q,1.6,.35,.5,dk,0,8.1,0);for(const dx of[-.5,.5])Sp(q,.2,lit('#fff2c8',1.8),dx,8,.25);const o=mesh(new T.CircleGeometry(3.6,28),poolM,g,x+(x<0?1.4:-1.4),-6.93,z,0);o.rotation.x=-Math.PI/2;ap.pools.push(o)}
    bake(masts);
    // a helipad in the corner, with a helicopter that lifts off, flies a circuit and comes home
    {const pad=G(g,27,-7,7.5);Cy(pad,3.6,3.6,.16,dk,0,.08,0,32);const ring=mesh(new T.TorusGeometry(3.1,.13,6,40),yl,pad,0,.2,0,0);ring.rotation.x=Math.PI/2;for(const x of[-1,1])B(pad,.4,.04,2.6,wh,x,.19,0);B(pad,2,.04,.4,wh,0,.19,0);for(let k=0;k<8;k++)Sp(pad,.14,lit(k%2?'#ffd23a':'#3aff8b',1.6),3.5*Math.cos(k*.785),.22,3.5*Math.sin(k*.785));
      bake(pad);const h=ap.heli=G(g,27,-6.8,7.5),b=G(h);const body=Sp(b,1.15,rd,.25,1.5,0);body.scale.set(1.45,1,1);const nose=Sp(b,.86,gl,1.15,1.55,0);nose.scale.set(1.1,.95,1.02);const boom=Cy(b,.17,.36,3.4,rd,-2.6,1.75,0,8);boom.rotation.z=Math.PI/2;B(b,.5,1.1,.12,wh,-4.2,2.2,0);B(b,.7,.1,1.5,wh,-3.6,1.75,0);B(b,.26,.1,2.34,wh,.2,1.25,0);Cy(b,.14,.14,.6,gy,0,2.7,0,8);
      for(const z of[-.85,.85]){const k=Cy(b,.08,.08,3.2,gy,.2,.18,z,6);k.rotation.z=Math.PI/2;for(const x of[-.6,.9])Cy(b,.06,.06,1,gy,x,.62,z*.9,6)}bake(b);
      ap.rotor=G(h,0,3.05,0);for(let k=0;k<2;k++)B(ap.rotor,7,.06,.3,dk,0,0,0).rotation.y=k*Math.PI/2;const disc=mesh(new T.CircleGeometry(3.5,28),new T.MeshBasicMaterial({color:C('#d8d8e8'),transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}),ap.rotor,0,.02,0,0);disc.rotation.x=-Math.PI/2;ap.disc=disc;
      ap.trot=G(h,-4.2,2.2,.14);B(ap.trot,1.3,.12,.04,wh,0,0,0);B(ap.trot,.12,1.3,.04,wh,0,0,0);ap.hl=Sp(h,.14,lit('#ff3b2f',2),-4.3,2.85,0);ap.ht=4}
    // a belt loader at the parked jet's hold, with two handlers slinging bags onto it
    {const BL=ap.bl=G(g,-2.4,0,0),q=G(BL),Z=-1.5,x0=-20.9,y0=-5.5,x1=-26.1,y1=-3.55,len=Math.hypot(x1-x0,y1-y0),sl=Math.atan2(y1-y0,x1-x0)-Math.PI;
      B(q,3.2,.75,1.9,yl,-22.7,-6.35,Z);B(q,.9,.9,1.9,yl,-20.9,-5.9,Z);B(q,.94,.4,1.94,gl,-20.9,-5.7,Z);for(const x of[-23.9,-21.4])for(const z of[-1,1]){const w=Cy(q,.5,.5,.34,dk,x,-6.5,Z+z,12);w.rotation.x=Math.PI/2}
      const belt=B(q,len,.16,1.2,dk,(x0+x1)/2,(y0+y1)/2,Z);belt.rotation.z=sl;for(const z of[-.68,.68]){const r=B(q,len,.3,.1,gy,(x0+x1)/2,(y0+y1)/2+.06,Z+z);r.rotation.z=sl}for(const x of[-22.4,-24]){const u=(x-x0)/(x1-x0),top=y0+(y1-y0)*u;B(q,.22,top+6.2,.22,gy,x,(top-6.2)/2,Z)}
      B(q,.2,1.3,1.5,dk,-26.28,-3.5,Z);// the open hold door
      B(q,2,.25,1.5,gy,-21.4,-6.3,1.6);for(const x of[-22.2,-20.6])for(const z of[1,2.2]){const w=Cy(q,.3,.3,.2,dk,x,-6.6,z,10);w.rotation.x=Math.PI/2}for(let i=0;i<4;i++)B(q,.8,.45,.6,bags[(i*2)%5],-21.8+(i%2)*.85,-5.95+(i>1)*.46,1.6);bake(q);
      // a raised platform beside the top of the belt
      {const pl=G(BL);B(pl,1.5,.2,1.4,gy,-25.3,-4.6,Z-1.55);for(const x of[-25.95,-24.65])for(const z of[Z-.95,Z-2.15])B(pl,.12,2.3,.12,dk,x,-5.85,z);B(pl,1.5,.1,.08,yl,-25.3,-3.7,Z-2.22);for(const x of[-25.95,-24.65])B(pl,.08,.9,.08,yl,x,-4.1,Z-2.22);bake(pl)}
      ap.load=[0,1,2,3].map(i=>{const k=G(BL);B(k,.95,.55,.7,bags[i],0,0,0);B(k,.4,.12,.12,dk,0,.34,0);return k});ap.belt={x0,y0,x1,y1,Z,sl};
      ap.hand=[0,1].map(()=>{const h=G(BL),b=G(h);h.scale.setScalar(1.25);B(b,.3,.9,.3,dk,-.22,.45,0);B(b,.3,.9,.3,dk,.22,.45,0);bake(b);const t=G(h,0,.9,0),tb=G(t);B(tb,.9,1.05,.52,or,0,.55,0);B(tb,.92,.15,.54,wh,0,.5,0);Sp(tb,.4,wh,0,1.45,0);B(tb,.62,.2,.62,yl,0,1.78,0);bake(tb);h.t=t;
        h.arm=[-1,1].map(sd=>{const a=G(t,sd*.55,.95,0);B(a,.21,.9,.21,or,0,-.45,0);Sp(a,.21,yl,0,-.92,0);a.userData.sd=sd;return a});return h})}
    // a flock of gulls pecking about by the terminal; a jet's takeoff roll sends them up
    {const gm=mat('#f6f7fb',{roughness:.6}),wm=mat('#c9ccd8',{roughness:.6}),bk=mat('#ff9a2e');ap.birds=[];ap.bt=-1;
      const N=23,shape=G(g);{const body=Sp(shape,.26,gm,0,0,0);body.scale.set(1.7,.9,.9);Sp(shape,.15,gm,.42,.2,0);B(shape,.34,.05,.24,gm,-.5,.03,0);bake(shape)}
      const bg=shape.children[0].geometry;g.remove(shape);const cone=new T.ConeGeometry(.06,.24,6);cone.rotateZ(-Math.PI/2);cone.translate(.66,.19,0);
      ap.bm=[new T.InstancedMesh(bg,gm,N),new T.InstancedMesh(cone,bk,N),(()=>{const P=[[.2,0],[.2,.42],[-.2,1.02],[-.14,.42],[-.2,0]],v=[],c=[],w=[.95,.96,1],d=[.09,.09,.13];for(const t of[[0,1,3],[0,3,4],[1,2,3]])for(const k of t){v.push(P[k][0],0,P[k][1]);c.push(...(k==2?d:w))}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setAttribute('color',new T.Float32BufferAttribute(c,3));q.computeVertexNormals();return new T.InstancedMesh(q,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),N*2)})()];for(const m of ap.bm){m.frustumCulled=false;g.add(m)}
      ap.fly=14;for(let i=0;i<N;i++){const q=new T.Group();const wing=[-1,1].map(sd=>{const w=new T.Group();w.position.set(0,.08,sd*.12);q.add(w);const tip=new T.Group();tip.scale.z=sd;w.add(tip);return w});
        ap.birds.push({q,wing,x:31.2+Math.random()*1.6,z:-7+Math.random()*9,ry:Math.random()*6.28,ph:Math.random()*9,r:5+Math.random()*7,h:6+Math.random()*6,sp:.75+Math.random()*.5,dir:Math.random()<.5?1:-1})}}
    // a baggage train doing laps
    ap.cars=[0,1,2,3].map(k=>{const q=G(g),b=G(q);if(!k){B(b,2.4,.8,1.6,yl,0,.8,0);B(b,1,.9,1.5,yl,.6,1.6,0);B(b,1.04,.45,1.54,gl,.6,1.75,0);B(b,.3,.5,.3,dk,-.5,1.45,0);Sp(b,.36,wh,-.45,2,0);B(b,.4,.12,.5,dk,-.15,2.05,0)}else{B(b,2.2,.2,1.6,gy,0,.62,0);for(const x of[-1,1])for(const z of[-.72,.72])B(b,.1,1,.1,gy,x,1.2,z);for(let i=0;i<5;i++)B(b,i<3?.66:.9,.5,1.1-(i%2)*.3,bags[(i+k)%5],i<3?-.72+i*.72:-.45+(i-3)*.95,i<3?.98:1.5,0)}
      for(const x of[-.75,.75])for(const z of[-.85,.85]){const w=Cy(b,.38,.38,.28,dk,x,.38,z,10);w.rotation.x=Math.PI/2}bake(b);return q});
    // behind the far goal: freight containers, a shuttle bus, a little propeller plane, fuel tanks and two round-roofed hangars
    {const q=G(g),cols=[bl,rd,yl,mat('#1f8f8a'),mat('#7b4fc4')];
      const box=(x,y,z,m)=>{B(q,2.3,1.5,1.9,m,x,y+.75,z);for(let k=-2;k<3;k++)B(q,.08,1.3,1.94,dk,x+k*.42,y+.75,z);B(q,2.36,.1,1.96,wh,x,y+1.52,z)};
      for(const[x,y,z,c]of[[-11.2,0,-20.2,0],[-8.7,0,-20.2,1],[-10,1.6,-20.2,2],[-8.9,0,-22.8,3],[12.4,0,-24,4],[14.9,0,-24,0],[13.6,1.6,-24,1]])box(x,-7+y,z,cols[c]);
      {const u=G(q,10.4,-7,-20.4);B(u,5.6,1.9,2.2,wh,0,1.6,0);B(u,5.64,.75,2.24,gl,0,2,0);B(u,5.66,.28,2.26,bl,0,1.15,0);B(u,5.2,.2,1.8,gy,0,2.65,0);for(const x of[-1.9,1.9])for(const z of[-1.1,1.1]){const w=Cy(u,.5,.5,.3,dk,x,.55,z,12);w.rotation.x=Math.PI/2}}
      for(const x of[16.4,18.9]){Cy(q,1.15,1.15,3.4,wh,x,-5.3,-20.6,18);Sp(q,1.15,wh,x,-3.6,-20.6).scale.y=.35;Cy(q,1.18,1.18,.3,rd,x,-4.6,-20.6,18)}
      for(const[x,c]of[[-9,bl],[9,rd]]){const h=G(q,x,-7,-29);const r=mesh(new T.CylinderGeometry(4.6,4.6,6,24,1,false,Math.PI/2,Math.PI),gy,h,0,0,0);r.rotation.x=Math.PI/2;mesh(new T.CircleGeometry(3.6,24,0,Math.PI),dk,h,0,0,3.04,0);B(h,9.4,.35,.2,c,0,.18,3.1)}
      bake(q);const p=liner(g,yl);p.scale.setScalar(.42);p.position.set(-16.4,-5.6,-21.4);p.rotation.y=Math.PI/2}
    // behind the near goal: a gate number painted on the ground, a tug pulling freight, another small plane, cones and waiting cases
    {const q=G(g),cols=[rd,bl,yl,mat('#1f8f8a'),mat('#7b4fc4')];
      {const c=document.createElement('canvas');c.width=512;c.height=192;const x=c.getContext('2d');x.strokeStyle='#ffd23a';x.lineWidth=14;x.strokeRect(10,10,492,172);x.fillStyle='#ffd23a';x.font='900 124px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('GATE A3',256,102);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const m=mesh(new T.PlaneGeometry(7.4,2.8),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),g,0,-6.94,19.4,0);m.rotation.x=-Math.PI/2}
      {const u=G(q,-11.4,-7,20.4);B(u,2,.8,1.5,yl,0,.75,0);B(u,.8,.8,1.4,yl,-.5,1.5,0);B(u,.84,.4,1.44,gl,-.5,1.65,0);for(const x of[-.65,.65])for(const z of[-.8,.8]){const w=Cy(u,.36,.36,.26,dk,x,.36,z,10);w.rotation.x=Math.PI/2}
        for(let k=0;k<2;k++){const x=2.5+k*2.2;B(u,1.9,.22,1.5,gy,x,.55,0);B(u,.5,.08,.1,dk,x-1.1,.55,0);B(u,1.6,1,1.25,cols[k*2+1],x,1.18,0);for(const dx of[-.6,.6])for(const z of[-.7,.7]){const w=Cy(u,.24,.24,.18,dk,x+dx,.26,z,8);w.rotation.x=Math.PI/2}}}
      for(const x of[-3.4,-1.7,0,1.7,3.4]){Cy(q,.07,.34,.9,or,x,-6.55,22,10);B(q,.7,.08,.7,or,x,-6.96,22);Cy(q,.2,.24,.18,wh,x,-6.5,22,10)}
      for(let i=0;i<11;i++){const x=6+(i%4)*.95,y=-6.7+(i/8|0)*.56,z=18.4+((i/4|0)%2)*1.4;B(q,.85,.5,1.1,cols[i%5],x,y,z);B(q,.3,.12,.45,dk,x,y+.3,z)}
      bake(q);const p=liner(g,bl);p.scale.setScalar(.42);p.position.set(13.6,-5.6,21);p.rotation.y=Math.PI/2}
    // ground crew waving an aircraft in
    ap.crew=[[23,-12,-Math.PI/2],[-23,-6,Math.PI/2]].map(([x,z,ry])=>{const q=G(g,x,-7,z),b=G(q);q.rotation.y=ry;B(b,.3,1,.3,dk,-.22,.5,0);B(b,.3,1,.3,dk,.22,.5,0);B(b,.95,1.1,.55,or,0,1.55,0);B(b,.97,.16,.57,wh,0,1.5,0);Sp(b,.42,wh,0,2.5,0);B(b,.5,.18,.1,dk,0,2.52,.38);for(const x of[-.3,.3]){const e=Sp(b,.14,yl,x*1.4,2.5,0)}bake(b);
      q.arm=[-1,1].map(sd=>{const a=G(q,sd*.6,1.95,0);B(a,.2,.9,.2,or,0,-.4,0);B(a,.14,.8,.14,lit('#ff3b2f',1.6),0,-1.2,0);return a});q.scale.setScalar(1.25);return q})}
  function apDraw(dt){if(!ap||paused)return;const a=ap,rv=rot[view]||0;a.t+=dt;const t=a.t;a.g.rotation.y=rv;
    if(a.sign)a.sign.step(S.ph=='play'&&mode!='demo'?S.el:mode=='demo'?t:S.el||0,dt);
    // the public-address chime as the match gets under way
    if(S.ph=='play'&&a.ph=='count')paChime();a.ph=S.ph;a.g.updateMatrixWorld(true);
    // clouds drift across, and wrap round once they've left the airfield
    for(const c of a.clouds){c.x+=c.vx*dt;c.z+=c.vz*dt;if(c.x>42)c.x=-42;if(c.z>36)c.z=-36;c.q.position.set(c.x,c.y,c.z);c.sh.position.set(c.x+1.5,-6.9,c.z+1);
      // thin out over the arena so the balls stay clear, and fade at the edges of the map so wrapping never pops
      a.g.localToWorld(V.copy(c.q.position)).project(cam);const near=cl((Math.abs(V.x)-.9)/.18,0,1)*cl((Math.max(Math.abs(c.x),Math.abs(c.z))-18)/7,0,1),edge=cl(Math.min(42-Math.abs(c.x),36-Math.abs(c.z))/5,0,1);c.m.color.copy(a.cm);c.m.opacity=a.co*near*edge;c.sm.opacity=.16*near*edge}
    // the helicopter: rest, spool up, lift, one circuit of the field, settle back on the pad
    {a.ht+=dt;const T0=a.ht%34,ss=u=>{u=cl(u,0,1);return u*u*(3-2*u)},h=a.heli,spin=ss((T0-3)/3)*(1-ss((T0-31)/3)),lift=ss((T0-6)/4)*(1-ss((T0-26.5)/4.5)),u=ss((T0-9.5)/17.5),R0=Math.hypot(27,7.5),a0=Math.atan2(7.5,27),an=a0+u*6.2832,far=R0-(R0-23)*Math.min(1,1.6*Math.sin(u*Math.PI));
      h.position.set(far*Math.cos(an),-6.8+13*lift+.15*Math.sin(t*2.3)*lift,far*Math.sin(an));h.rotation.y=-an-Math.PI/2;h.rotation.z=-.16*Math.sin(u*Math.PI)*lift;a.rotor.rotation.y+=dt*(1.5+30*spin);a.trot.rotation.z+=dt*(2+40*spin);a.disc.material.opacity=.22*spin;a.hl.visible=t%1<.5;
      if(spin>.7&&h.position.y<-4&&Math.random()<dt*22){const w=h.localToWorld(V.set(0,.2,0)),d=Math.random()*6.28;spark(w.x,-6.8,w.z,8,Math.cos(d)*6,.4,Math.sin(d)*6,.6,.8,-6.9,-.2)}}
    // the bag line: a handler lifts each case off the cart and sets it on the belt; it rides up to the second handler, who swings it into the hold
    {const{x0,y0,x1,y1,Z,sl}=a.belt,T=2.6,c=t/T,u=c%1,ss=x=>{x=cl(x,0,1);return x*x*(3-2*x)},on=x=>y0+(y1-y0)*(x-x0)/(x1-x0)+.36;
      const CART=[-21.2,-5.35,Z+3.1],PUT=[-21.6,on(-21.6),Z+.1],TOP=[-25.5,on(-25.5),Z],IN=[-26.9,-3.1,Z-.2],mix=(p,q,k,h=0)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k+Math.sin(cl(k,0,1)*Math.PI)*h,p[2]+(q[2]-p[2])*k];
      // where each handler's hands are through one cycle
      const hA=u<.2?mix(PUT,CART,ss(u/.2),.5):u<.3?CART:u<.66?mix(CART,PUT,ss((u-.3)/.36),.9):u<.76?PUT:mix(PUT,[-21.2,-4.6,Z+1.4],ss((u-.76)/.24)),
        hB=u<.3?mix([-25.6,-3.6,Z-.9],TOP,ss(u/.3)):u<.7?mix(TOP,IN,ss((u-.3)/.4),.8):mix(IN,[-25.6,-3.6,Z-.9],ss((u-.7)/.3));
      a.load.forEach((k,i)=>{const age=((c-i)%4+4)%4;let p,rz=0;k.visible=true;
        if(age<.25)p=CART;else if(age<.68)p=hA;else if(age<2.3){const w=(age-.68)/1.62;p=[PUT[0]+(TOP[0]-PUT[0])*w,on(PUT[0]+(TOP[0]-PUT[0])*w),PUT[2]+(Z-PUT[2])*Math.min(1,w*5)];rz=sl}else if(age<2.68){p=hB;k.visible=age<2.64}else{k.visible=false;return}
        k.position.set(...p);k.rotation.set(0,0,rz)});
      // each handler turns to face their hands, stoops if need be, and reaches so both gloves meet the case
      const Y=V2;a.hand.forEach((h,i)=>{const g_=i?hB:hA,pos=i?[-25.3,-4.5,Z-1.35]:[-20.55,-7,Z+1.5+ss(u<.3?1-u/.3:(u-.3)/.36>1?1-(u-.76)/.24:0)*.7-.35];
        h.position.set(...pos);h.rotation.y=Math.atan2(g_[0]-pos[0],g_[2]-pos[2]);const low=cl((pos[1]+2.3-g_[1])/1.6,0,1);h.t.rotation.x=.7*low;h.t.position.y=.9-.28*low;h.updateMatrixWorld(true);
        h.arm.forEach(m=>{const sd=m.userData.sd,q=V.set(g_[0],g_[1],g_[2]);a.bl.localToWorld(q);h.t.worldToLocal(q);q.x+=sd*.34;q.sub(m.position);const len=q.length()||1;m.quaternion.setFromUnitVectors(V3.set(0,-1,0),q.divideScalar(len));m.scale.y=cl(len/.92,.55,1.7)})})}
    // the gulls: pecking on the ground until the jet rolls, then up in a wheeling burst before settling again
    {if(a.jt%24<.6&&a.bt<0)a.bt=0;if(a.bt>=0){a.bt+=dt;if(a.bt>11)a.bt=-1}const ss=u=>{u=cl(u,0,1);return u*u*(3-2*u)};
      for(let i=0;i<a.birds.length;i++){const b=a.birds[i];if(i>=a.fly){// the V, wheeling round above the crowd
        const k=i-a.fly-4,an=t*.55-Math.abs(k)*.3,r=4.6+k*.3+.2*Math.sin(t*1.3+i);b.q.position.set(-28.5+r*Math.cos(an),4.6+.35*Math.sin(t*2+i),-11+r*Math.sin(an));b.q.rotation.set(0,-an-Math.PI/2,0);const flap=.7*Math.sin(t*9+i*.8);b.wing[0].rotation.x=-flap;b.wing[1].rotation.x=flap;b.q.scale.setScalar(.95);b.q.updateMatrixWorld(true);a.bm[0].setMatrixAt(i,b.q.matrixWorld);a.bm[1].setMatrixAt(i,b.q.matrixWorld);b.wing.forEach((w,n)=>a.bm[2].setMatrixAt(i*2+n,w.children[0].matrixWorld));continue}
        const f=a.bt<0?0:ss(a.bt/1.3)*(1-ss((a.bt-7.5)/3.2)),an=b.ph+Math.max(0,a.bt)*b.sp*b.dir,x=b.x+(Math.cos(an)*b.r-2)*f,z=b.z+Math.sin(an)*b.r*1.3*f,peck=f?0:Math.max(0,Math.sin(t*2.4*b.sp+b.ph*3));
        b.q.position.set(x,-6.6+b.h*f+(f>.02?.4*Math.sin(t*3+b.ph):0),z);b.q.rotation.y=f>.02?-an-b.dir*Math.PI/2:b.ry+.5*Math.sin(t*.4+b.ph);b.q.rotation.z=-peck*.5;const flap=f>.02?.95*Math.sin(t*15*b.sp+b.ph):-.12;b.wing[0].rotation.x=-flap;b.wing[1].rotation.x=flap;b.q.scale.setScalar(1.05);b.q.updateMatrixWorld(true);a.bm[0].setMatrixAt(i,b.q.matrixWorld);a.bm[1].setMatrixAt(i,b.q.matrixWorld);b.wing.forEach((w,k)=>a.bm[2].setMatrixAt(i*2+k,w.children[0].matrixWorld))}
      for(const m of a.bm)m.instanceMatrix.needsUpdate=true}
    a.radar.rotation.y=t*2.2;a.beacon.visible=t%1.2<.6;
    a.cars.forEach((q,k)=>{const u=t*.2-k*.27,f=v=>[25.6+2.2*Math.cos(v),-3.6+5.4*Math.sin(v)],[x,z]=f(u),[x2,z2]=f(u+.05);q.position.set(x,-7,z);q.rotation.y=Math.atan2(-(z2-z),x2-x)});
    a.crew.forEach((q,i)=>q.arm.forEach((m,k)=>{const sd=k?1:-1;m.rotation.z=sd*(2.3+.55*Math.sin(t*3.4+i*2))}));
    // every so often a jet rolls down the runway, lifts off and tucks its wheels away
    a.jt+=dt;const u=a.jt%24/9,j=a.jet;j.visible=u<1;if(u<1){const lift=Math.max(0,u-.42);j.position.set(-44,-5.3+lift*lift*34,30-u*u*30-u*34);j.rotation.x=Math.min(.32,lift*1.4);j.gear.visible=u<.55}}
