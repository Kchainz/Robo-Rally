  // steel deck, painted once: plates, rivets, hazard edge, launch ring
  const cv=document.createElement('canvas');cv.width=cv.height=1024;const g=cv.getContext('2d');
  g.fillStyle='#f5b81c';g.fillRect(0,0,1024,1024);g.fillStyle='#1b1528';
  for(let i=0;i<72;i+=2){const a=i/72*6.2832,b=a+6.2832/72;g.beginPath();g.moveTo(512+400*Math.cos(a),512+400*Math.sin(a));g.lineTo(512+560*Math.cos(a+.05),512+560*Math.sin(a+.05));g.lineTo(512+560*Math.cos(b+.05),512+560*Math.sin(b+.05));g.lineTo(512+400*Math.cos(b),512+400*Math.sin(b));g.fill()}
  const oct=q=>{g.beginPath();for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;g.lineTo(512+q*Math.cos(a),512+q*Math.sin(a))}g.closePath()};
  g.save();oct(478);g.clip();for(let y=0;y<12;y++)for(let x=0;x<12;x++){const X=x*86-4,Y=y*86-4;g.fillStyle=['#5b566d','#544f66','#605b73'][(x*7+y*5+x*y)%3];g.fillRect(X,Y,86,86);g.strokeStyle='#39344a';g.lineWidth=3;g.strokeRect(X,Y,86,86);g.strokeStyle='#777189';g.lineWidth=1.5;g.beginPath();g.moveTo(X+3,Y+82);g.lineTo(X+3,Y+3);g.lineTo(X+82,Y+3);g.stroke();
    g.fillStyle='#8e88a1';for(const u of[11,75])for(const v of[11,75]){g.beginPath();g.arc(X+u,Y+v,2.6,0,7);g.fill()}}
  g.restore();oct(478);g.strokeStyle='#1b1528';g.lineWidth=8;g.stroke();
  g.strokeStyle='#58e6f5';g.lineWidth=6;g.beginPath();g.arc(512,512,62,0,7);g.stroke();g.lineWidth=3;g.beginPath();g.arc(512,512,46,0,7);g.stroke();
  for(let i=0;i<4;i++){const a=i*Math.PI/2;g.lineWidth=6;g.beginPath();g.moveTo(512+62*Math.cos(a),512+62*Math.sin(a));g.lineTo(512+150*Math.cos(a),512+150*Math.sin(a));g.stroke()}
  const hg=g.createRadialGradient(512,512,10,512,512,44);hg.addColorStop(0,'#000');hg.addColorStop(.75,'#0b0812');hg.addColorStop(1,'#2a2438');g.fillStyle=hg;g.beginPath();g.arc(512,512,44,0,7);g.fill();
  const tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;
  const deck=mat('#3b3450',{roughness:.7});
  const deckM=mesh(new T.CylinderGeometry(19.6,20.4,2.2,8,1,false,Math.PI/8),[deck,new T.MeshStandardMaterial({map:tx,roughness:.6}),deck],sc,0,-1.1,0,0);
  const band=mesh(new T.CylinderGeometry(20.1,20.1,.35,8,1,true,Math.PI/8),lit('#ff2e8b',1),sc,0,-.75,0,0);
  mesh(new T.CylinderGeometry(15,16.5,6,8,1,false,Math.PI/8),mat('#2d2740'),sc,0,-4.5,0,0);
