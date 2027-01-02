  // the Junkyard swaps the factory for a scrap yard at dusk: dirt, piles of wrecked cars, tire stacks, a fence and a big magnet crane
  const junkG=new T.Group();sc.add(junkG);junkG.visible=false;
  // wrecked cars: a real side profile (sedan, hatchback, van or pickup), then squashed, caved in, folded or rammed, so no two match
  const WK={gls:mat('#7f9dad',{roughness:.2,metalness:.45,flatShading:true}),ty:mat('#17161a',{roughness:1}),hub:mat('#8d8a92',{roughness:.45,metalness:.6}),rust:mat('#6d3f26',{roughness:.95,flatShading:true}),lamp:mat('#d9d2b8',{roughness:.3})};
  function junker(parent,m,sq){const q=new T.Group();parent.add(q);const R2=Math.random,j=a=>(R2()-.5)*a,type=R2()*4|0;if(sq==null)sq=.3+R2()*.7;
    const cave=R2()<.65?.15+R2()*.4:0,cx=j(1.6),end=R2()<.45?(R2()<.5?-1:1):0,ac=.35+R2()*.4,bend=R2()<.25?j(.5):0,lean=j(.22),seed=R2()*9;
    const warp=geo=>{const a=geo.attributes.position;for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i);
        if(y>.3)y=.3+(y-.3)*sq;if(y>.7)y-=cave*sq*Math.exp(-(x-cx)*(x-cx)*1.4)*(1-.3*Math.abs(z));
        if(end&&end*x>.7){const d=Math.abs(x)-.7;x=end*(.7+d*ac);y+=Math.sin(d*9+z*3+seed)*.16*(y>.5?1:.3);z*=1+d*.12}
        y+=bend*(Math.abs(x)-1)*.45;z+=lean*(y-.3)*.6;
        const n=Math.sin(x*5.3+seed)*Math.sin(y*7.9+seed*2)*Math.sin(z*4.7+seed*3);x+=n*.09;y+=n*.11;z+=n*.12;a.setXYZ(i,x,Math.max(.12,y),z)}
      geo.computeVertexNormals();return geo};
    // a side profile pulled out to the car's width, with extra points along each edge so it can crumple
    const part=(pts,w,mm)=>{const sh=new T.Shape(),all=[];pts.forEach(([x,y],i)=>{const[x2,y2]=pts[(i+1)%pts.length],n=Math.max(1,Math.ceil(Math.hypot(x2-x,y2-y)/.45));for(let k=0;k<n;k++)all.push([x+(x2-x)*k/n,y+(y2-y)*k/n])});
      all.forEach(([x,y],i)=>sh[i?'lineTo':'moveTo'](x,y));const geo=new T.ExtrudeGeometry(sh,{depth:w,bevelEnabled:false,steps:3});geo.translate(0,0,-w/2);const o=mesh(warp(geo),mm,q);return o};
    const box=(w,h,d,mm,x,y,z,seg=1)=>{const geo=new T.BoxGeometry(w,h,d,seg,1,1).toNonIndexed();geo.translate(x,y,z);return mesh(warp(geo),mm,q)};
    const body=R2()<.16?WK.rust:m;
    part([[-2,.32],[-1.75,.22],[1.75,.22],[2.05,.4],[2.05,.68],[1.85,.84],[.95,.98],[-1.3,1],[-2,.9]],2,body);
    const cab=[[[-1.3,.95],[.95,.95],[.3,1.6],[-.8,1.6]],[[-1.95,.95],[.85,.95],[.2,1.58],[-1.65,1.55]],[[-1.95,.95],[1.25,.95],[.8,1.9],[-1.9,1.9]],[[-.2,.95],[1,.95],[.55,1.75],[-.2,1.75]]][type];
    part(cab,1.78,WK.gls);
    const tl=cab[3][0],tr=cab[2][0],ty=cab[2][1];box(tr-tl+.16,.13,1.86,body,(tl+tr)/2,ty+.04,0,6);
    for(const x of[cab[0][0]+.12,(cab[0][0]+cab[1][0])/2,cab[1][0]-.3])for(const z of[-.9,.9])box(.13,Math.min(ty,1.75)-.95,.08,body,x,(ty+.95)/2,z);
    if(type==3){for(const z of[-.95,.95])box(1.75,.34,.12,body,-1.12,1.14,z,5);box(.12,.34,2,body,-1.98,1.14,0)}
    // odd panels: a door off another car, or a patch of rust
    if(R2()<.5)box(.95,.55,.04,R2()<.5?WK.rust:WK.hub,j(1.6),.6,1.02*(R2()<.5?-1:1),2);
    if(R2()<.7)box(.18,.2,2.08,WK.hub,2.08,.4,0);if(R2()<.7)box(.18,.2,2.08,WK.hub,-2.04,.45,0);
    for(const z of[-.68,.68]){if(R2()<.7)box(.06,.18,.34,WK.lamp,2.09,.64,z)}
    for(const x of[-1.3,1.3])for(const z of[-1,1])if(R2()<.66){const flat=R2()<.35?.65:1,w=mesh(new T.CylinderGeometry(.4,.4,.3,12),WK.ty,q,x+j(.15),.4*flat,z*1.02);w.rotation.x=Math.PI/2+j(.3);w.scale.z=flat;const h=mesh(new T.CylinderGeometry(.19,.19,.33,8),WK.hub,q,w.position.x,w.position.y,w.position.z);h.rotation.x=w.rotation.x}
    else{const h=mesh(new T.CylinderGeometry(.22,.22,.2,8),WK.ty,q,x,.34,z*.92);h.rotation.x=Math.PI/2}
    q.userData.h=.3+((type==2?1.95:1.7)-.3)*sq;return q}
  // loose scrap is pushed farther out wherever a working machine needs the room
  const jclr=(a,d,far)=>[.62,1.57,3.76,5.64].some(b=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))<.46)?Math.max(d,far):d;
  const LCJ={sun0:C('#ffd6a0'),sun1:C('#ff7a5c'),sky0:C('#ffd9b8'),sky1:C('#ffb0a0'),gr0:C('#5a3d2a'),gr1:C('#7a2030'),bg0:C('#c9825a'),bg1:C('#4a1a2a')};
  {const dc=document.createElement('canvas');dc.width=dc.height=256;const d=dc.getContext('2d');d.fillStyle='#6b5039';d.fillRect(0,0,256,256);
    for(let i=0;i<60;i++){const x=Math.random()*256,y=Math.random()*256,r=6+Math.random()*24,q=d.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,Math.random()<.5?'rgba(40,28,18,.45)':'rgba(140,100,64,.4)');q.addColorStop(1,'rgba(0,0,0,0)');d.fillStyle=q;d.fillRect(x-r,y-r,2*r,2*r)}
    for(let i=0;i<700;i++){d.fillStyle=Math.random()<.5?'rgba(0,0,0,.18)':'rgba(255,230,190,.12)';d.fillRect(Math.random()*256,Math.random()*256,2,2)}
    const dt2=new T.CanvasTexture(dc);dt2.encoding=T.sRGBEncoding;dt2.wrapS=dt2.wrapT=T.RepeatWrapping;dt2.repeat.set(26,26);
    const gnd=mesh(new T.PlaneGeometry(320,320),new T.MeshStandardMaterial({map:dt2,roughness:.95}),junkG,0,-7,0,0);gnd.rotation.x=-Math.PI/2;gnd.receiveShadow=true;
    const paints=['#8b2f2a','#2f5f8b','#3f7a3a','#b88a2a','#6a6a74','#7a4a2a'].map(h=>mat(h,{roughness:.75,metalness:.3})),glass=mat('#2b3440',{roughness:.3}),tireM=mat('#1d1b22',{roughness:.9}),rust=mat('#7a4f33',{roughness:.95,flatShading:true});
    const car=(p,x,y,z,ry,rz)=>{const q=junker(p,paints[Math.random()*paints.length|0]);q.position.set(x,y,z);q.rotation.set(0,ry,rz||0);q.scale.setScalar(.85+Math.random()*.35);return q};
    // piles of wrecked cars and scrap round the arena
    for(let i=0;i<11;i++){const a=i/11*6.2832+Math.random()*.3,d=jclr(a,34+Math.random()*16,48),x=Math.cos(a)*d,z=Math.sin(a)*d,pile=new T.Group();pile.position.set(x,-7,z);pile.rotation.y=Math.random()*6;junkG.add(pile);
      const mh=2.4+Math.random()*1.6,mound=mesh(new T.SphereGeometry(7+Math.random()*3,10,6,0,6.2832,0,Math.PI/2),rust,pile,0,0,0,0);mound.scale.y=mh/8;mound.rotation.y=Math.random();
      for(let k=0;k<4;k++)car(pile,(Math.random()-.5)*6,.6+Math.random()*1.8,(Math.random()-.5)*6,Math.random()*6,(Math.random()-.5)*.9)}
    // stacks of crushed cars
    for(let i=0;i<6;i++){const a=i/6*6.2832+.4,d=58+Math.random()*10,st=new T.Group();st.position.set(Math.cos(a)*d,-7,Math.sin(a)*d);st.rotation.y=Math.random()*6;junkG.add(st);
      for(let k=0,y=0;k<5+Math.random()*3;k++){const c=junker(st,paints[(i+k*5)%paints.length],.25+Math.random()*.4);c.position.set((Math.random()-.5)*.6,y,(Math.random()-.5)*.6);c.rotation.y=(Math.random()-.5)*.5+(Math.random()<.5?Math.PI:0);y+=c.userData.h*.92}}
    // tire stacks
    for(let i=0;i<10;i++){const a=Math.random()*6.2832,d=jclr(a,27+Math.random()*24,41),st=new T.Group();st.position.set(Math.cos(a)*d,-7,Math.sin(a)*d);junkG.add(st);for(let k=0;k<3+(i%3);k++){const t=mesh(new T.TorusGeometry(1,.42,8,16),tireM,st,(Math.random()-.5)*.3,.42+k*.8,0,0);t.rotation.x=Math.PI/2}}
    // a chain-link fence on posts, far out
    const post=mat('#77737e',{metalness:.6,roughness:.5}),fence=new T.MeshBasicMaterial({color:C('#9a96a0'),transparent:true,opacity:.35,wireframe:true});
    for(let i=0;i<24;i++){const a=i/24*6.2832,b=(i+1)/24*6.2832,d=80,x=Math.cos(a)*d,z=Math.sin(a)*d,x2=Math.cos(b)*d,z2=Math.sin(b)*d;mesh(new T.CylinderGeometry(.2,.2,7,6),post,junkG,x,-3.5,z,0);
      const w=mesh(new T.PlaneGeometry(Math.hypot(x2-x,z2-z),6,10,5),fence,junkG,(x+x2)/2,-4,(z+z2)/2,0);w.rotation.y=-Math.atan2(z2-z,x2-x)}
    // a big crane with a magnet hanging over a pile
    const yel=mat('#e0a21c',{roughness:.5}),cr=new T.Group();cr.position.set(-40,-7,-30);junkG.add(cr);mesh(new T.BoxGeometry(5,2,6),yel,cr,0,1.5,0);mesh(new T.BoxGeometry(2.6,2.2,2.6),yel,cr,-1,3.6,0);
    const boom=mesh(new T.BoxGeometry(1,1,22),yel,cr,0,10,9,0);boom.rotation.x=-.6;mesh(new T.CylinderGeometry(.05,.05,8,4),post,cr,0,12.5,17.5,0);mesh(new T.CylinderGeometry(2,2,.8,20),mat('#4a4750',{metalness:.6}),cr,0,8.2,17.5,0);
    // more scrapyard: shared materials only, so the start-up merge folds all of this into a handful of draw calls
    const gry=mat('#5d5a63',{roughness:.6,metalness:.5}),wht=mat('#d8d4cc',{roughness:.6}),drk=mat('#15131a',{roughness:.3}),lmp=lit('#ffe7a8',1.6),wood=mat('#6e4a30',{roughness:.9}),weed=mat('#5d6b2e',{roughness:.9,flatShading:true}),pud=mat('#3a2c20',{roughness:.12,metalness:.25}),org=mat('#c2561c',{roughness:.6,metalness:.3}),bus=mat('#e2b32a',{roughness:.6,metalness:.2});
    const grp=(x,z,ry)=>{const q=new T.Group();q.position.set(x,-7,z);q.rotation.y=ry||0;junkG.add(q);return q};
    const B=(q,w,h,d,m,x,y,z,rx,ry,rz)=>{const o=mesh(new T.BoxGeometry(w,h,d),m,q,x,y,z,0);o.rotation.set(rx||0,ry||0,rz||0);return o},Cy=(q,r,h,m,x,y,z,rx,rz,n)=>{const o=mesh(new T.CylinderGeometry(r,r,h,n||12),m,q,x,y,z,0);o.rotation.set(rx||0,0,rz||0);return o};
    // a rusty shipping container office with a lit window, a sign and steps
    {const q=grp(-38,-5,1.1);B(q,12,5,5,org,0,2.5,0);for(let i=0;i<12;i++)B(q,.18,4.8,5.12,rust,-5.6+i*1.02,2.5,0);B(q,2,1.3,.1,lmp,-2.5,3,2.58);B(q,1.3,2.6,.1,drk,2.5,1.9,2.58);
      for(let k=0;k<3;k++)B(q,1.6,.3,.9,gry,2.5,.15+k*.5,3.6-k*.6);const sc2=document.createElement('canvas');sc2.width=256;sc2.height=64;const sg=sc2.getContext('2d');sg.fillStyle='#f2e6c8';sg.fillRect(0,0,256,64);sg.fillStyle='#8b2f2a';sg.font='bold 44px sans-serif';sg.textAlign='center';sg.fillText('SCRAP',128,48);
      const st3=new T.CanvasTexture(sc2);st3.encoding=T.sRGBEncoding;B(q,5,1.25,.2,new T.MeshStandardMaterial({map:st3,roughness:.8}),0,5.9,0);for(const x of[-2,2])Cy(q,.08,1,post,x,5.3,0);Cy(q,.3,1.6,gry,-2.68,5.6,-.24)}
    // an old school bus tipped on its side and a pickup truck sitting on its rims
    {const q=grp(37.5,0,1.5);B(q,11,2.8,3,bus,0,1.5,0,Math.PI/2.1,0,0);for(let i=0;i<7;i++)B(q,1.1,.8,.1,drk,-4.2+i*1.35,1.1,-1.45,Math.PI/2.1,0,0);B(q,.1,1,2,drk,5.5,2,0)}
    {const q=grp(-36.5,13,-.6);B(q,2.6,2,2.4,paints[2],2.4,1.4,0);B(q,2.4,.8,2.3,glass,2.4,2.1,0);B(q,4.6,.9,2.4,paints[2],-1.3,.9,0);for(const x of[2.4,-2.5])for(const z of[-1.2,1.2])Cy(q,.45,.3,gry,x,.4,z,Math.PI/2)}
    // oil drums, some knocked over and leaking
    for(const[x,z]of[[-38,-22],[17,-30],[-38,6],[39,21]]){const q=grp(x,z,Math.random()*6);for(let i=0;i<5;i++){const m=[paints[1],paints[0],rust][i%3],a=i*1.3,r=i?1.3:0,lie=i==4;Cy(q,.6,1.8,m,Math.cos(a)*r,lie?.6:.9,Math.sin(a)*r,lie?Math.PI/2:0,0)}
      const pd=mesh(new T.CircleGeometry(1.3,20),pud,q,1.8,.02,1.2,0);pd.rotation.x=-Math.PI/2;pd.scale.set(1,.7,1)}
    // a scrap heap with a conveyor ramp running up onto it
    {const q=grp(-12,-44,.3);const h=mesh(new T.SphereGeometry(7,10,6,0,6.2832,0,Math.PI/2),rust,q,0,0,0,0);h.scale.y=.75;B(q,1.8,.3,13,drk,0,3.2,9.5,.42,0,0);for(const x of[-1,1])B(q,.15,.5,13,post,x*.95,3.45,9.5,.42,0,0);for(const z of[11,14])Cy(q,.12,z==11?3.5:1.5,post,0,z==11?1.75:.75,z)}
    // a pile of old fridges, washing machines and TVs
    {const q=grp(39,-13,-.9);for(let i=0;i<4;i++)B(q,1.3,2.6,1.2,wht,-2+i*1.5,1.3,(i%2)*.6,0,0,(i%2?.25:-.1));for(let i=0;i<3;i++){B(q,1.3,1.3,1.3,wht,-1.2+i*1.4,3.25,.3,0,i*.4,0);Cy(q,.42,.05,drk,-1.2+i*1.4,3.25,.97,Math.PI/2)}
      for(let i=0;i<3;i++){B(q,1.6,1.1,1,gry,1.6+i*.9,.55+i*.2,2,0,i,0);B(q,1.3,.8,.05,drk,1.6+i*.9,.55+i*.2,2.52,0,i,0)}}
    // an empty dog house with a bowl
    {const q=grp(-7,-29,.5);B(q,2.4,1.6,2.8,wood,0,.8,0);for(const sd of[-1,1])B(q,1.7,.15,3.1,paints[0],sd*.6,1.95,0,0,0,sd*-.75);B(q,.9,1,.06,drk,0,.6,1.42);Cy(q,.35,.18,paints[1],1.3,.09,1.6,0,0,14)}
    // floodlights on poles
    for(const[x,z]of[[-26,-36],[28,-38],[-42,12],[44,10]]){const q=grp(x,z,Math.atan2(-x,-z));Cy(q,.22,12,post,0,6,0);B(q,2.6,.3,.3,post,0,12,0);for(const dx of[-.8,.8]){B(q,.8,.6,.5,drk,dx,12.2,.3);B(q,.66,.46,.06,lmp,dx,12.2,.56)}}
    // weeds and stray tires in the dirt, mud puddles
    for(let i=0;i<40;i++){const a=Math.random()*6.2832,d=23+Math.random()*26,q=grp(Math.cos(a)*d,Math.sin(a)*d,Math.random()*6);for(let k=0;k<3;k++){const c=mesh(new T.ConeGeometry(.18,.9+Math.random()*.6,4),weed,q,(Math.random()-.5)*.6,.45,(Math.random()-.5)*.6,0);c.rotation.z=(Math.random()-.5)*.5}}
    for(let i=0;i<10;i++){const a=Math.random()*6.2832,d=jclr(a,25.5+Math.random()*20,41),t=mesh(new T.TorusGeometry(1,.4,8,16),tireM,junkG,Math.cos(a)*d,-6.6,Math.sin(a)*d,0);t.rotation.set(Math.PI/2+(Math.random()-.5)*.3,0,0)}
    for(let i=0;i<8;i++){const a=Math.random()*6.2832,d=23+Math.random()*20,pd=mesh(new T.CircleGeometry(1+Math.random()*1.3,18),pud,junkG,Math.cos(a)*d,-6.98,Math.sin(a)*d,0);pd.rotation.x=-Math.PI/2;pd.scale.set(1,.6,1)}
    // barbed wire along the top of the fence: one line strip, one draw call
    {const pts=[];for(let i=0;i<=720;i++){const a=i/720*6.2832,r=80+.35*Math.cos(i*1.7),y=-.7+.35*Math.sin(i*1.7);pts.push(new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r))}junkG.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0x8a8690})))}}
  const dustN=160,dustG=new T.BufferGeometry(),dp=new Float32Array(dustN*3);for(let i=0;i<dustN;i++){dp[i*3]=(Math.random()-.5)*90;dp[i*3+1]=-6.8+Math.random()*2.2;dp[i*3+2]=(Math.random()-.5)*90}dustG.setAttribute('position',new T.BufferAttribute(dp,3));
  const dustP=new T.Points(dustG,new T.PointsMaterial({color:C('#c9a27a'),size:.55,transparent:true,opacity:.35,depthWrite:false}));junkG.add(dustP);
  function dustBlow(dt){for(let i=0;i<dustN;i++){let x=dp[i*3]+dt*(5+(i%7)),y=dp[i*3+1]+Math.sin(tm*1.3+i)*dt*.4;if(x>45){x-=90;y=-6.8+Math.random()*2.2}dp[i*3]=x;dp[i*3+1]=y}dustG.attributes.position.needsUpdate=true}
