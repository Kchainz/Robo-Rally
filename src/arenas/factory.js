  // the factory below: floor, conveyor belts carrying crates, turning cogs
  // factory floor: steel plates with seams, rivets, scuffs and oil stains, painted once and tiled
  const fc=document.createElement('canvas');fc.width=fc.height=512;const fg=fc.getContext('2d');fg.fillStyle='#463a5c';fg.fillRect(0,0,512,512);
  for(let y=0;y<4;y++)for(let x=0;x<4;x++){const X=x*128,Y=y*128;fg.fillStyle=['#4a3d61','#43385a','#4d4065','#46395d'][(x+y*3)%4];fg.fillRect(X+2,Y+2,124,124);
    fg.strokeStyle='#2f2642';fg.lineWidth=4;fg.strokeRect(X+2,Y+2,124,124);fg.strokeStyle='#5e5078';fg.lineWidth=2;fg.beginPath();fg.moveTo(X+5,Y+122);fg.lineTo(X+5,Y+5);fg.lineTo(X+122,Y+5);fg.stroke();
    fg.fillStyle='#6a5c86';for(const u of[12,116])for(const v of[12,116]){fg.beginPath();fg.arc(X+u,Y+v,3.2,0,7);fg.fill()}
    if((x*5+y*3)%4==0){fg.strokeStyle='#584a73';fg.lineWidth=2;for(let i=0;i<5;i++){fg.beginPath();fg.moveTo(X+30+i*14,Y+40);fg.lineTo(X+60+i*14,Y+90);fg.stroke()}}}
  for(let i=0;i<9;i++){const x=Math.random()*512,y=Math.random()*512,r=14+Math.random()*30,gr=fg.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(20,14,30,.55)');gr.addColorStop(1,'rgba(20,14,30,0)');fg.fillStyle=gr;fg.beginPath();fg.arc(x,y,r,0,7);fg.fill()}
  for(let i=0;i<500;i++){fg.fillStyle=Math.random()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.08)';fg.fillRect(Math.random()*512,Math.random()*512,2,2)}
  const ft=new T.CanvasTexture(fc);ft.encoding=T.sRGBEncoding;ft.wrapS=ft.wrapT=T.RepeatWrapping;ft.repeat.set(16,16);ft.anisotropy=8;
  const fac0=sc.children.length;
  const floor=mesh(new T.PlaneGeometry(260,260),new T.MeshStandardMaterial({map:ft,roughness:.85,metalness:.15}),sc,0,-7,0,0);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
  // hazard-striped walkways round the pit
  const hc=document.createElement('canvas');hc.width=256;hc.height=32;const hx=hc.getContext('2d');hx.fillStyle='#f5b81c';hx.fillRect(0,0,256,32);hx.fillStyle='#1b1528';for(let i=-1;i<9;i++){hx.beginPath();hx.moveTo(i*32,32);hx.lineTo(i*32+16,0);hx.lineTo(i*32+32,0);hx.lineTo(i*32+16,32);hx.fill()}
  const ht=new T.CanvasTexture(hc);ht.encoding=T.sRGBEncoding;ht.wrapS=T.RepeatWrapping;ht.repeat.set(14,1);const hm=new T.MeshStandardMaterial({map:ht,roughness:.7});
  for(const[x,z,ry]of[[0,-36,0],[0,36,0],[-36,0,Math.PI/2],[36,0,Math.PI/2]]){const q=mesh(new T.PlaneGeometry(90,1.2),hm,sc,x,-6.97,z,0);q.rotation.set(-Math.PI/2,0,ry)}
  // pipes with flanges and valve wheels
  const pipeM=[mat('#3fb6c8',{roughness:.35,metalness:.4}),mat('#e0782a',{roughness:.4,metalness:.3}),mat('#8f86a8',{roughness:.35,metalness:.5})],flM=mat('#2a2438',{roughness:.4,metalness:.5});
  for(const[x,z,h,c,len]of[[0,-41,1,0,110],[0,-43.5,1,1,110],[0,41,1,2,110],[0,43.5,1,0,110],[-41,0,0,1,110],[-43.5,0,0,2,110],[41,0,0,0,110],[43.5,0,0,1,110]]){
    const pp=mesh(new T.CylinderGeometry(.7,.7,len,16),pipeM[c],sc,x,-6.2,z,0);pp.rotation[h?'z':'x']=Math.PI/2;
    for(let i=-5;i<=5;i++){const f=mesh(new T.CylinderGeometry(.95,.95,.35,16),flM,sc,h?x+i*10:x,-6.2,h?z:z+i*10,0);f.rotation[h?'z':'x']=Math.PI/2}}
  for(const[x,z]of[[-30,-41],[22,41],[41,-26],[-41,24]]){mesh(new T.CylinderGeometry(.16,.16,1.6,8),flM,sc,x,-5.2,z,0);const w=mesh(new T.TorusGeometry(.9,.14,8,24),mat('#e0442a',{roughness:.4}),sc,x,-4.4,z,0);w.rotation.x=Math.PI/2;for(let i=0;i<3;i++)mesh(new T.BoxGeometry(1.8,.1,.12),mat('#e0442a'),sc,x,-4.4,z,0).rotation.y=i*Math.PI/3}
  // control cabinets with screens and blinking lights
  const leds=[];
  for(const[x,z,ry]of[[-36,-14,Math.PI/2],[36,13,-Math.PI/2],[-37,28,Math.PI/2],[37,-30,-Math.PI/2],[-14,-38,0],[16,38,Math.PI]]){const q=new T.Group();q.position.set(x,-7,z);q.rotation.y=ry;sc.add(q);
    mesh(new T.BoxGeometry(5,4.6,2.2),mat('#5b5470',{roughness:.5,metalness:.3}),q,0,2.3,0);mesh(new T.BoxGeometry(5.2,.4,2.4),mat('#2a2438'),q,0,4.7,0);
    const sm=new T.MeshBasicMaterial({color:C('#1d6f6a')});mesh(new T.PlaneGeometry(2.6,1.5),sm,q,-.8,3.1,1.11,0);
    for(let i=0;i<5;i++){const m=new T.MeshBasicMaterial({color:C(['#ff3b3b','#34d6ea','#a6ff3a','#ffd23a','#ff9a2e'][i])});mesh(new T.SphereGeometry(.13,8,6),m,q,1.1+(i%2)*.45,3.6-(i>>1)*.45,1.12,0);leds.push({m,c:m.color.clone(),ph:Math.random()*9,sp:1+Math.random()*3})}
    leds.push({m:sm,c:sm.color.clone(),ph:Math.random()*9,sp:.6,scr:1})}
  const crates=[],cogs=[],belt=mat('#1f1a2e'),cyan=lit('#34d6ea',.9),boxG=new T.BoxGeometry(3,2.6,3),lidG=new T.BoxGeometry(3.1,.5,1);
  for(const[r,x,z]of[[1,27.5,0],[-1,-27.5,0],['x',0,-27.5],['x',0,27.5]]){const h=r=='x';
    mesh(new T.BoxGeometry(h?120:5.4,1.4,h?5.4:120),belt,sc,x,-5.6,z,0);
    for(const e of[-2.9,2.9])mesh(new T.BoxGeometry(h?120:.3,.4,h?.3:120),cyan,sc,x+(h?0:e),-5.4,z+(h?e:0),0).position.y=-4.8;
    for(const d of[-1,1]){const q=new T.Group(),v=d*32.6;q.position.set(h?v:x,-3.8,h?z:v);q.rotation.y=h?(d>0?Math.PI/2:-Math.PI/2):(d>0?0:Math.PI);sc.add(q);
      // local -z faces back along the belt toward the arena side; the opening is at local z=-3.6
      mesh(new T.BoxGeometry(7.4,5.4,7.6),mat('#2f2842',{roughness:.6,metalness:.2}),q,0,0,0,0);mesh(new T.BoxGeometry(7.8,.6,8),mat('#1b1528'),q,0,2.9,0,0);
      const hole=mesh(new T.PlaneGeometry(5.8,3.9),new T.MeshBasicMaterial({color:0x000000}),q,0,-.55,-3.82,0);hole.rotation.y=Math.PI;
      const fr=mesh(new T.PlaneGeometry(7.4,.55),hm,q,0,1.75,-3.83,0);fr.rotation.y=Math.PI;
      for(let k=0;k<7;k++){const f=mesh(new T.PlaneGeometry(.78,3.6),new T.MeshStandardMaterial({color:C('#10131c'),transparent:true,opacity:.75,roughness:.3,side:T.DoubleSide}),q,-2.5+k*.83,-.45,-3.9,0);f.rotation.y=Math.PI}
      mesh(new T.SphereGeometry(.28,10,8),lit(d>0?'#ff3b3b':'#a6ff3a',1.2),q,2.9,2.25,-3.9,0)}
    for(let i=0;i<7;i++){const m=new T.Group();m.position.set(x,-3.6,z);sc.add(m);const kind=i%3;
      if(kind==0){mesh(boxG,mat(['#f08a24','#e8e4f0','#f08a24','#8f86a8'][i%4]),m,0,0,0,0);mesh(lidG,mat('#2a2438'),m,0,1.2,0,0)}
      else if(kind==1){// a broken bot: dented grey shell knocked over, one dead eye, a loose arm
        const b=new T.Group();b.position.y=-.2;b.rotation.set(.5,i,1.1);m.add(b);mesh(new T.SphereGeometry(1.1,18,12,0,6.2832,0,Math.PI/2),mat('#7d7890',{roughness:.6}),b,0,0,0,0);mesh(new T.SphereGeometry(1.1,18,8,0,6.2832,Math.PI/2,.7),mat('#4b465c',{roughness:.7}),b,0,0,0,0);
        const v=mesh(new T.SphereGeometry(.7,14,10),mat('#1b1528',{roughness:.3}),b,0,.25,-.5,0);v.scale.set(1,.5,.8);mesh(new T.SphereGeometry(.14,8,6),mat('#3a5a60'),b,-.25,.3,-1.05,0);mesh(new T.BoxGeometry(.3,.08,.05),mat('#ff5a3b',{emissive:C('#ff5a3b'),emissiveIntensity:.8}),b,.25,.3,-1.05,0);
        const a=mesh(new T.CylinderGeometry(.11,.11,1.2,8),mat('#cfcadc'),m,1.2,-.9,.4,0);a.rotation.set(1.5,0,.6);mesh(new T.SphereGeometry(.22,10,8),mat('#7d7890'),m,1.6,-.9,.9,0)}
      else{// spare parts: a wheel, a small cog, a spring and bolts
        const w=mesh(new T.TorusGeometry(.55,.25,10,20),mat('#1b1528',{roughness:.4}),m,-.6,-.9,0,0);w.rotation.x=1.3;mesh(new T.CylinderGeometry(.75,.75,.25,10),mat('#f5b81c',{roughness:.4}),m,.6,-.95,.3,0).rotation.z=.2;
        const sp=mesh(new T.TorusGeometry(.3,.07,6,14),mat('#cfcadc'),m,.1,-.5,-.6,0);sp.rotation.y=1;mesh(new T.CylinderGeometry(.12,.12,.6,6),mat('#8f86a8'),m,.9,-.9,-.5,0).rotation.z=1.4;mesh(new T.CylinderGeometry(.12,.12,.6,6),mat('#8f86a8'),m,-1,-.9,.7,0).rotation.x=1.4;
        mesh(new T.SphereGeometry(.45,12,8),mat(COL[i%4],{roughness:.3}),m,-.1,-.75,.7,0)}
      crates.push({m,r,t:i/7})}}
  const circ=(p,r,x=0,y=0,n=24,rev)=>{const q=new T.Path();for(let i=0;i<=n;i++){const a=(rev?-1:1)*i/n*6.2832;q[i?'lineTo':'moveTo'](x+r*Math.cos(a),y+r*Math.sin(a))}p.holes.push(q)};
  const cogGeo=(R,N)=>{const sh=new T.Shape(),r0=R-.9,st=N*4;for(let i=0;i<=st;i++){const a=i/st*6.2832,k=i%4,q=k==0||k==3?r0:R;sh[i?'lineTo':'moveTo'](q*Math.cos(a+(k==1?.012:k==2?-.012:0)*48/N),q*Math.sin(a+(k==1?.012:k==2?-.012:0)*48/N))}
    circ(sh,R*.2,0,0,20,1);for(let i=0;i<5;i++){const a=i/5*6.2832;circ(sh,R*.17,R*.55*Math.cos(a),R*.55*Math.sin(a),16,1)}
    const g=new T.ExtrudeGeometry(sh,{depth:.7,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:1,curveSegments:4});g.rotateX(-Math.PI/2);return g};
  const boltG=new T.CylinderGeometry(.16,.16,.3,6),axM=mat('#2a2438',{roughness:.3,metalness:.6});
  const makeCog=(x,z,R,N,h,w,y=-6)=>{const q=new T.Group();q.position.set(x,y,z);sc.add(q);const m=mat(h,{roughness:.38,metalness:.35});mesh(cogGeo(R,N),m,q,0,0,0,0);
    const hubM=mat(h,{roughness:.3,metalness:.5});mesh(new T.CylinderGeometry(R*.3,R*.32,1.3,24),hubM,q,0,.45,0,0);mesh(new T.TorusGeometry(R*.72,.12,6,48),m,q,0,.88,0,0).rotation.x=Math.PI/2;
    for(let i=0;i<6;i++){const a=i/6*6.2832;mesh(boltG,axM,q,R*.24*Math.cos(a),1.15,R*.24*Math.sin(a),0)}mesh(new T.CylinderGeometry(R*.12,R*.12,2.2,12),axM,q,0,.6,0,0);
    cogs.push({m:q,w});return q};
  for(const[x,z,R,N,h,w]of[[21,-21,3.2,12,'#f5b81c',.5],[-21,-21,3.3,13,'#8f86a8',-.4],[-21,21,3.2,12,'#f5b81c',.5],[21,21,3.3,13,'#8f86a8',-.45],[38,-8,7.6,26,'#8f86a8',.3],[-38,6,7.6,26,'#f5b81c',-.3]])makeCog(x,z,R,N,h,w);
  // small gears meshing with the two big side cogs, and a few more round the edges
  makeCog(38+7.6+2.7,-8+3.5,3.2,11,'#f5b81c',-.3*7.6/3.2,-5.8);makeCog(-38-7.6-2.7,6-3.5,3.2,11,'#8f86a8',.3*7.6/3.2,-5.8);
  makeCog(30,-33,5,18,'#d1543a',.35);makeCog(-31,33,5,18,'#3fb6c8',-.35);makeCog(36.5,-24.8,2.6,9,'#8f86a8',-.35*5/2.6,-5.8);
  // the factory's big window wall: a night city, a moon and stars behind tall glass panes (seen from the title and menu camera)
  {const wc=document.createElement('canvas');wc.width=2048;wc.height=640;const w=wc.getContext('2d');const sky=w.createLinearGradient(0,0,0,640);sky.addColorStop(0,'#0b0a24');sky.addColorStop(.6,'#2a1d4f');sky.addColorStop(1,'#5a3566');w.fillStyle=sky;w.fillRect(0,0,2048,640);
    for(let i=0;i<260;i++){w.fillStyle=`rgba(255,255,255,${.3+Math.random()*.6})`;w.fillRect(Math.random()*2048,Math.random()*360,Math.random()<.1?3:1.6,Math.random()<.1?3:1.6)}
    const mg=w.createRadialGradient(1220,450,30,1220,450,220);mg.addColorStop(0,'rgba(255,250,225,.6)');mg.addColorStop(1,'rgba(255,250,225,0)');w.fillStyle=mg;w.fillRect(1000,230,440,440);w.fillStyle='#fff7dc';w.beginPath();w.arc(1220,450,80,0,7);w.fill();w.fillStyle='rgba(200,190,170,.35)';for(const[a,b,r]of[[1195,430,15],[1250,475,11],[1230,410,8]]){w.beginPath();w.arc(a,b,r,0,7);w.fill()}
    for(const[layer,col,lit]of[[0,'#26193f',.25],[1,'#160f29',.55]]){let x=0;while(x<2048){const bw=40+Math.random()*110,nearMoon=Math.abs(x-1220)<230,bh=((layer?120:200)+Math.random()*(layer?200:170))*(nearMoon?.22:1);w.fillStyle=col;w.fillRect(x,640-bh,bw,bh);
      if(Math.random()<.3){w.fillRect(x+bw/2-3,640-bh-40,6,40);w.fillStyle='#ff3b3b';w.fillRect(x+bw/2-4,640-bh-44,8,6);w.fillStyle=col}
      for(let yy=640-bh+12;yy<630;yy+=18)for(let xx=x+8;xx<x+bw-8;xx+=14)if(Math.random()<lit){w.fillStyle=['#ffd98a','#fff1c2','#9fe8ff'][Math.random()*3|0];w.fillRect(xx,yy,6,9)}
      x+=bw+Math.random()*10}}
    w.strokeStyle='#120d1e';w.lineWidth=26;for(let x=0;x<=2048;x+=256){w.beginPath();w.moveTo(x,0);w.lineTo(x,640);w.stroke()}w.lineWidth=14;for(const y of[210,430]){w.beginPath();w.moveTo(0,y);w.lineTo(2048,y);w.stroke()}
    const wt=new T.CanvasTexture(wc);wt.encoding=T.sRGBEncoding;wt.anisotropy=4;const wall=new T.Group();sc.add(wall);
    mesh(new T.PlaneGeometry(200,62),new T.MeshBasicMaterial({map:wt,fog:false}),wall,0,24,-47,0);mesh(new T.BoxGeometry(206,6,3),mat('#2a2438'),wall,0,-4,-46,0);mesh(new T.BoxGeometry(206,3,3),mat('#2a2438'),wall,0,55,-46,0);
    // moonlight falling through the panes onto the floor
    const sm=new T.MeshBasicMaterial({color:C('#8fa8ff'),transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false});for(let i=-3;i<=3;i++){const q=mesh(new T.PlaneGeometry(9,60),sm,sc,i*24+6,-6.9,-14,0);q.rotation.set(-Math.PI/2,0,.35)}}
  // the other three walls: dark steel panels with ribs, a hazard stripe, vents and a loading door, fading into the dark up high.
  // They only show from inside the room, so a camera that sits farther out still sees in
  {const c=document.createElement('canvas');c.width=1024;c.height=768;const w=c.getContext('2d'),box=(x,y,a,b,k)=>{w.fillStyle=k;w.fillRect(x,y,a,b)};box(0,0,1024,768,'#3b3152');
    for(let x=0;x<1024;x+=128)for(let y=0;y<768;y+=192){box(x+4,y+4,120,184,['#41365a','#372d4d','#3d3355'][(x/128*2+y/192)%3]);box(x+4,y+4,120,3,'#554872');w.fillStyle='#2a2240';for(const u of[14,114])for(const v of[16,176]){w.beginPath();w.arc(x+u,y+v,4,0,7);w.fill()}}
    for(const x of[0,512])for(const[o,k]of[[0,'#231b36'],[6,'#4f4369'],[24,'#2b2240']])box(x+o,0,o==6?18:10,768,k);
    /* the loading door, with its stripes and lamp */box(150,470,250,298,'#1a1428');for(let y=484;y<768;y+=26)box(160,y,230,20,'#2f2742');w.save();w.beginPath();w.rect(136,452,278,18);w.clip();box(136,452,278,18,'#1b1528');w.fillStyle='#d9a11a';for(let x=120;x<430;x+=36){w.beginPath();w.moveTo(x,470);w.lineTo(x+18,470);w.lineTo(x+36,452);w.lineTo(x+18,452);w.fill()}w.restore();box(262,424,26,12,'#ffb347');
    /* vents, a pipe run and two lit office windows */for(const x of[610,820]){box(x,560,120,90,'#1f1830');for(let y=570;y<645;y+=14)box(x+8,y,104,6,'#4a3f63')}box(0,392,1024,14,'#8a5636');box(0,392,1024,4,'#b5764c');for(let x=40;x<1024;x+=170)box(x,386,14,26,'#5d5470');
    for(const x of[600,720,840]){box(x,250,96,70,'#1a1428');box(x+6,256,84,58,x==720?'#4a3f63':'#d9a860');box(x+45,256,5,58,'#1a1428')}
    const dark=w.createLinearGradient(0,0,0,768);dark.addColorStop(0,'rgba(20,14,32,1)');dark.addColorStop(.28,'rgba(20,14,32,.75)');dark.addColorStop(.75,'rgba(20,14,32,0)');w.fillStyle=dark;w.fillRect(0,0,1024,768);
    const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=T.RepeatWrapping;t.repeat.x=2;t.anisotropy=4;const m=new T.MeshBasicMaterial({map:t,fog:false}),geo=new T.PlaneGeometry(106,42);
    for(const[x,z,ry]of[[0,53,Math.PI],[53,0,-Math.PI/2],[-53,0,Math.PI/2]])mesh(geo,m,sc,x,14,z,0).rotation.y=ry}
  // overhead cranes in two far corners: an arm sweeps slowly back and forth, a crate swinging on its cable
  const cranes=[[34,-21,-1.87],[-32.5,8,1.37]].map(([x,z,a0],i)=>{const t1=mesh(new T.CylinderGeometry(.9,1.3,20,12),mat('#f5b81c',{roughness:.5}),sc,x,3,z,0),t2=mesh(new T.BoxGeometry(2.6,1.2,2.6),mat('#2a2438'),sc,x,13.4,z,0);
    const arm=new T.Group();arm.position.set(x,13.6,z);sc.add(arm);mesh(new T.BoxGeometry(18,1,1.2),mat('#f5b81c',{roughness:.5}),arm,8,0,0,0);for(let k=0;k<6;k++)mesh(new T.BoxGeometry(.25,1.05,1.25),mat('#1b1528'),arm,1.5+k*2.8,0,0,0);mesh(new T.BoxGeometry(4,1.6,2.2),mat('#8f86a8'),arm,-2.4,0,0,0);
    const hang=new T.Group();hang.position.set(14,-.5,0);arm.add(hang);mesh(new T.CylinderGeometry(.06,.06,7,6),mat('#1b1528'),hang,0,-3.5,0,0);const cr=new T.Group();cr.position.y=-7.6;hang.add(cr);mesh(new T.BoxGeometry(2.8,2.4,2.8),mat(i?'#e0782a':'#3fb6c8'),cr,0,0,0);mesh(new T.BoxGeometry(2.9,.4,2.9),mat('#2a2438'),cr,0,1.2,0,0);
    const mats=new Set([t1.material,t2.material]);arm.traverse(o=>{if(o.material)mats.add(o.material)});for(const m of mats)m.transparent=true;
    return{arm,hang,cr,a0,ph:i*2,mats:[...mats],top:new T.Vector3(x,13.4,z),cp:new T.Vector3()}});
  // a welding robot arm in one corner, showering sparks
  const welder=(()=>{const x=-34,z=-15,q=new T.Group();q.position.set(x,-7,z);sc.add(q);mesh(new T.CylinderGeometry(1.6,1.9,1,16),mat('#3a3350'),q,0,.5,0);const tw=new T.Group();tw.position.y=1;q.add(tw);mesh(new T.CylinderGeometry(.9,.9,1.4,14),mat('#e0782a',{roughness:.5}),tw,0,.7,0);
    const s1=new T.Group();s1.position.y=1.4;tw.add(s1);mesh(new T.BoxGeometry(.7,4.4,.7),mat('#e0782a',{roughness:.5}),s1,0,2.2,0);mesh(new T.SphereGeometry(.6,14,10),mat('#2a2438'),s1,0,4.4,0);
    const s2=new T.Group();s2.position.y=4.4;s1.add(s2);mesh(new T.BoxGeometry(.55,3.6,.55),mat('#e0782a',{roughness:.5}),s2,0,1.8,0);const tip=new T.Group();tip.position.y=3.6;s2.add(tip);mesh(new T.ConeGeometry(.3,.9,10),mat('#8f86a8'),tip,0,.3,0).rotation.x=Math.PI;
    const glow=new T.MeshBasicMaterial({color:C('#bfe9ff'),transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}),gm=mesh(new T.SphereGeometry(.5,12,8),glow,tip,0,-.3,0,0);
    mesh(new T.BoxGeometry(3,1.2,2),mat('#5b5470'),q,3.2,.6,.6,0);mesh(new T.BoxGeometry(3.2,.2,2.2),mat('#8f86a8'),q,3.2,1.3,.6,0);
    return{root:q,tw,s1,s2,tip,glow,gm,v:new T.Vector3(),on:0}})();
  // little cleaning drones zipping around the factory floor
  const drones=[[0,31.8,-6,1.3,10,.5],[1,-31.8,-3,1.3,9,.45],[2,0,-22.5,13,.9,.35],[3,22.6,2,.7,7,.6]].map(([i,cx,cz,rx,rz,sp])=>{const q=new T.Group();sc.add(q);mesh(new T.CylinderGeometry(.9,1,.45,20),mat(['#e8e4f0','#f5b81c','#3fb6c8','#e8e4f0'][i],{roughness:.35}),q,0,.25,0);
    mesh(new T.SphereGeometry(.55,16,8,0,6.2832,0,Math.PI/2),mat('#2a2438',{roughness:.2}),q,0,.45,0);const lm=new T.MeshBasicMaterial({color:C(COL[i])});mesh(new T.SphereGeometry(.16,8,6),lm,q,0,1,0,0);
    const br=new T.Group();br.position.set(0,.1,-.95);q.add(br);for(const k of[0,1.57])mesh(new T.BoxGeometry(.9,.08,.12),mat('#1b1528'),br,0,0,0,0).rotation.y=k;
    return{q,br,lm,cx,cz,rx,rz,sp,ph:i*1.7}});
  // warning beacons with a turning beam
  const beacons=[[33,15],[-33,-15],[33,-20],[-33,20]].map(([x,z],i)=>{mesh(new T.CylinderGeometry(.25,.3,4.2,10),mat('#3a3350'),sc,x,-4.9,z,0);const m=lit('#ff8a1f',1.2);mesh(new T.SphereGeometry(.7,16,12),m,sc,x,-2.4,z,0);
    const beam=new T.Group();beam.position.set(x,-2.4,z);sc.add(beam);const bm=new T.MeshBasicMaterial({color:C('#ffb347'),transparent:true,opacity:.28,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
    for(const a of[0,Math.PI]){const c=new T.Mesh(new T.ConeGeometry(1.6,7,16,1,true),bm);c.rotation.z=Math.PI/2;c.position.x=3.5;const h=new T.Group();h.rotation.y=a;h.add(c);beam.add(h)}return{m,beam,ph:i*1.3}});
  // chasing lights round the rim, in the four team colors
  const rimL=[],rimB=[],OCT=[];for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;OCT.push([20.35*Math.sin(a),20.35*Math.cos(a)])}
  const fac1=sc.children.length;
  const bulbG=new T.SphereGeometry(.32,10,8);for(let e=0;e<8;e++)for(let j=0;j<8;j++){const[a,b]=OCT[e],[c,d]=OCT[(e+1)%8],u=(j+.5)/8,m=new T.MeshBasicMaterial({color:0xffffff});rimB.push(mesh(bulbG,m,sc,a+(c-a)*u,-.3,b+(d-b)*u,0));rimL.push(m)}
  const DIM=C('#2a2138');
  // during a match the factory round the arena sits under a light dark veil, so the balls stand out
  const veilM=new T.MeshBasicMaterial({color:0x0c0816,transparent:true,opacity:0,depthWrite:false}),veil=mesh(new T.RingGeometry(20.6,220,8,1,Math.PI/8),veilM,sc,0,-.95,0,0);veil.rotation.x=-Math.PI/2;veil.renderOrder=2;let veilK=0;
