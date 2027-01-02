  // arenas: each one repaints the deck and adds its own moving parts. The deck keeps a clean copy to paint over
  const deckBase=document.createElement('canvas');deckBase.width=deckBase.height=1024;deckBase.getContext('2d').drawImage(cv,0,0);
  // the Ice Rink swaps the factory for a snowy mountain valley: snowfield, peaks, pines, falling snow and a pale sky
  const factory=sc.children.slice(fac0,fac1),snowG=new T.Group();sc.add(snowG);snowG.visible=false;
  const LCF={},LCI={sun0:C('#fffaf0'),sun1:C('#ff7a5c'),sky0:C('#eaf6ff'),sky1:C('#ffb0a0'),gr0:C('#8aa4c4'),gr1:C('#7a2030'),bg0:C('#a7c9e6'),bg1:C('#4a1a2a')};for(const k in LC)LCF[k]=LC[k];
  {const sn=document.createElement('canvas');sn.width=sn.height=256;const s=sn.getContext('2d');s.fillStyle='#eef6fc';s.fillRect(0,0,256,256);for(let i=0;i<900;i++){s.fillStyle=Math.random()<.5?'rgba(170,200,230,.25)':'rgba(255,255,255,.7)';s.fillRect(Math.random()*256,Math.random()*256,2,2)}
    const st=new T.CanvasTexture(sn);st.encoding=T.sRGBEncoding;st.wrapS=st.wrapT=T.RepeatWrapping;st.repeat.set(30,30);
    const gnd=mesh(new T.PlaneGeometry(320,320),new T.MeshStandardMaterial({map:st,roughness:.95,emissive:C('#b9cfe4'),emissiveIntensity:.45}),snowG,0,-7,0,0);gnd.rotation.x=-Math.PI/2;gnd.receiveShadow=true;
    const rock=mat('#6d7d96',{roughness:.9,flatShading:true}),rock2=mat('#55647c',{roughness:.9,flatShading:true}),cap=mat('#f7fbff',{roughness:.8,flatShading:true});
    const peaks=[];// where each mountain stands and how wide it is, so nothing gets planted inside one
    for(let i=0;i<16;i++){const a=i/16*6.2832+Math.random()*.25,r=13+Math.random()*12,d=Math.max(62+Math.random()*26,r+49),h=20+Math.random()*20,x=Math.cos(a)*d,z=Math.sin(a)*d;peaks.push([x,z,r]);
      const m=mesh(new T.ConeGeometry(r,h,7),i%2?rock:rock2,snowG,x,-7+h/2,z,0);m.rotation.y=Math.random()*3;/* each peak wears its own amount of snow, with a ragged lower edge and the odd long tongue running down */{const base=.2+Math.random()*.45,v=[],apex=[0,h/2,0],N=28,pt=[];for(let k=0;k<N;k++){const f=Math.floor(k/4),u=(k%4)/4,a0=f/7*6.2832,a1=(f+1)/7*6.2832,ex=(Math.sin(a0)*(1-u)+Math.sin(a1)*u)*r*1.015,ez=(Math.cos(a0)*(1-u)+Math.cos(a1)*u)*r*1.015,t=Math.min(.92,base*(k%2?.7+Math.random()*.3:1+Math.random()*.35)+(Math.random()<.08?.25:0));pt.push([ex*t,h/2-h*t+.08,ez*t])}for(let k=0;k<N;k++)v.push(...apex,...pt[k],...pt[(k+1)%N]);const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(v,3));gg.computeVertexNormals();const c=mesh(gg,cap,snowG,x,-7+h/2,z,0);c.rotation.y=m.rotation.y}}
    const bark=mat('#5a3d2b'),pine=mat('#2f5a45',{flatShading:true}),frost=mat('#dcebf2',{flatShading:true});
    // a log cabin with a snowy roof, warm windows and a smoking chimney
    const wood=mat('#7a4a2c',{roughness:.9}),wood2=mat('#5b3620',{roughness:.9}),glow=lit('#ffcf6e',1.4),roofS=mat('#8fb3d9',{roughness:.85}),ridgeS=mat('#ffffff',{roughness:.8});
    const cabin=(x,z,ry,k)=>{const c=new T.Group();c.position.set(x,-7,z);c.rotation.y=ry;c.scale.setScalar(k);snowG.add(c);mesh(new T.BoxGeometry(6,3.2,4.4),wood,c,0,1.6,0);for(let i=0;i<5;i++)mesh(new T.CylinderGeometry(.16,.16,6.2,8),wood2,c,0,.35+i*.65,2.22,0).rotation.z=Math.PI/2;
      for(const sd of[-1,1]){const r=mesh(new T.BoxGeometry(6.8,.35,3.1),roofS,c,0,4.05,sd*1.15);r.rotation.x=sd*.62;for(const ex of[-3.42,3.42]){const e=mesh(new T.BoxGeometry(.16,.5,3.15),wood2,c,ex,4.05,sd*1.15,0);e.rotation.x=sd*.62}}mesh(new T.BoxGeometry(7,.4,.9),ridgeS,c,0,4.98,0,0);mesh(new T.BoxGeometry(.7,1.6,.7),mat('#8d8a99'),c,1.8,4.8,-.6);
      for(const wx of[-1.6,1.6])mesh(new T.PlaneGeometry(1,.9),glow,c,wx,1.9,2.36,0);mesh(new T.BoxGeometry(1,2,.1),wood2,c,0,1,2.25,0)};
    cabin(-36.5,-22,.5,1);cabin(33,-27,-.6,.9);
    // everything that has its place, so trees and boulders only go where there is room
    const used=[[-36.5,-22,5],[33,-27,5],[-33,14,2],[28,16,2],[-37,-6,2],[22,-32,2],[39,4,2],[-30,24,6.5],[30,22,4.5],[-22,27,2],...peaks];for(let z=-30;z<=18;z+=4)used.push([-23.6,z,4]);for(let z=-10;z<=8;z+=3)used.push([31,z,3]);
    const spot=(d0,dd,r)=>{let x,z;for(let k=0;k<60;k++){const a=Math.random()*6.2832,d=d0+Math.random()*dd;x=Math.cos(a)*d;z=Math.sin(a)*d;if(used.every(u=>Math.hypot(x-u[0],z-u[1])>u[2]+r)){used.push([x,z,r]);return[x,z]}}return null};
    // snowmen with coal eyes, carrot noses and stick arms
    const snw=mat('#f7fbff',{roughness:.8}),coal=mat('#1b1528'),carrot=mat('#ff8a2a');
    for(const[x,z,ry,k]of[[-33,14,.8,1.1],[28,16,-.9,1],[-37,-6,.3,1.3],[22,-32,-.2,1],[39,4,-1.4,1.2]]){const m=new T.Group();m.position.set(x,-7,z);m.rotation.y=ry;m.scale.setScalar(k);snowG.add(m);
      mesh(new T.SphereGeometry(1.2,16,12),snw,m,0,1.1,0);mesh(new T.SphereGeometry(.85,16,12),snw,m,0,2.75,0);mesh(new T.SphereGeometry(.6,16,12),snw,m,0,3.95,0);
      for(const ex of[-.2,.2])mesh(new T.SphereGeometry(.07,8,6),coal,m,ex,4.08,.53,0);const n=mesh(new T.ConeGeometry(.1,.6,8),carrot,m,0,3.95,.8,0);n.rotation.x=Math.PI/2;
      for(const sx of[-1,1]){const a=mesh(new T.CylinderGeometry(.05,.05,1.5,5),wood2,m,sx*1.35,3,0,0);a.rotation.z=sx*1.05}mesh(new T.CylinderGeometry(.42,.42,.6,14),coal,m,0,4.6,0);mesh(new T.CylinderGeometry(.62,.62,.06,14),coal,m,0,4.32,0)}
    // a frozen pond with a sled beside it
    {const pd=mesh(new T.CircleGeometry(6,40),new T.MeshStandardMaterial({color:C('#9fd3f0'),roughness:.08,metalness:.3}),snowG,-30,-6.95,24,0);pd.rotation.x=-Math.PI/2;pd.scale.set(1,.6,1);
      const sl=new T.Group();sl.position.set(-22,-6.7,27);sl.rotation.y=.7;snowG.add(sl);mesh(new T.BoxGeometry(1.2,.12,2.4),mat('#d23b2f'),sl,0,.25,0);for(const sx of[-.5,.5])mesh(new T.BoxGeometry(.08,.08,2.8),mat('#8d8a99'),sl,sx,0,.1,0)}
    // an igloo
    {const ig=new T.Group();ig.position.set(30,-7,22);ig.rotation.y=-2.3;snowG.add(ig);const im=mat('#eaf4fb',{roughness:.7});mesh(new T.SphereGeometry(3,24,12,0,6.2832,0,Math.PI/2),im,ig,0,0,0);
      const tu=mesh(new T.CylinderGeometry(1.1,1.1,2,16,1,false,0,Math.PI),im,ig,0,0,3,0);tu.rotation.set(Math.PI/2,0,Math.PI/2);tu.rotation.order='ZXY';mesh(new T.CircleGeometry(.85,16,0,Math.PI),coal,ig,0,0,4.01,0)}
    // boulders with snow caps
    for(let i=0;i<14;i++){const r=.8+Math.random()*1.6,at=spot(31,20,r);if(!at)continue;const[x,z]=at,b=mesh(new T.DodecahedronGeometry(r,0),rock,snowG,x,-7+r*.5,z,0);b.rotation.set(Math.random(),Math.random()*3,0);const c=mesh(new T.SphereGeometry(r*.85,10,6,0,6.2832,0,1.1),cap,snowG,x,-7+r*.75,z,0);c.scale.y=.6}
    for(let i=0;i<46;i++){const k=.75+Math.random()*.75,at=spot(33,26,1.9*k);if(!at)continue;const[x,z]=at,t=new T.Group(),kind=i%4;t.position.set(x,-7,z);t.scale.set(k,k*(.85+Math.random()*.4),k);t.rotation.y=Math.random()*6;snowG.add(t);
      mesh(new T.CylinderGeometry(.25,.32,1.6,6),bark,t,0,.8,0,0);for(let j=0;j<3;j++){const rr=1.9-j*.5,y=2+j*1.25;mesh(new T.ConeGeometry(rr,2.2,7),pine,t,0,y,0,0);
        if(kind==0)mesh(new T.ConeGeometry(rr*.82,1.45,7),frost,t,0,y+.46,0,0);// buried
        else if(kind==1)mesh(new T.ConeGeometry(rr*.36,.66,7),frost,t,0,y+.82,0,0);// a dusting on each tier
        else if(kind==2){if(j==2)mesh(new T.ConeGeometry(rr*.72,1.5,7),frost,t,0,y+.45,0,0)}// only the crown
        else for(let c=0;c<3;c++){const b=c*2.1+j*1.3+Math.random(),o=mesh(new T.IcosahedronGeometry(.32+Math.random()*.2,0),frost,t,Math.cos(b)*rr*.62,y-.28,Math.sin(b)*rr*.62,0);o.scale.y=.55}}}}
  const flakeN=700,flakes=new T.BufferGeometry(),fp=new Float32Array(flakeN*3);for(let i=0;i<flakeN;i++){fp[i*3]=(Math.random()-.5)*70;fp[i*3+1]=Math.random()*30-6;fp[i*3+2]=(Math.random()-.5)*70}
  flakes.setAttribute('position',new T.BufferAttribute(fp,3));const snowP=new T.Points(flakes,new T.PointsMaterial({color:0xffffff,size:.22,transparent:true,opacity:.85,depthWrite:false}));snowG.add(snowP);
