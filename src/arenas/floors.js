  const rnd=(a,b)=>a+Math.random()*(b-a);
  // the junkyard deck: old steel plates fitted edge to edge in even, staggered rows
  function scrapFloor(){const COL=['#684a3a','#624637','#6d4f3e','#604a40','#665047'],W=160,Ht=128,dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
    for(let row=0,y=0;y<1024;y+=Ht,row++)for(let x=row%2?-W/2:0;x<1024;x+=W){g.save();g.beginPath();g.rect(x,y,W,Ht);g.clip();g.fillStyle=COL[Math.random()*COL.length|0];g.fillRect(x,y,W,Ht);
      for(let i=0;i<3;i++){const a=x+rnd(0,W),b=y+rnd(0,Ht),r=rnd(26,60),q=g.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,Math.random()<.6?'rgba(150,84,40,.22)':'rgba(32,22,18,.2)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(a-r,b-r,2*r,2*r)}
      for(let i=0;i<190;i++)dot(x+rnd(0,W),y+rnd(0,Ht),rnd(.6,1.8),Math.random()<.55?'rgba(36,18,8,.34)':'rgba(196,128,78,.28)');
      // rust eating in: clumps of pits, mostly along the edges
      for(let k=0;k<3;k++){const a=x+rnd(0,W),b=Math.random()<.6?y+(Math.random()<.5?rnd(0,14):Ht-rnd(0,14)):y+rnd(0,Ht);for(let i=0;i<34;i++){const t=rnd(0,6.28),d=rnd(0,1)*rnd(8,26);dot(a+Math.cos(t)*d,b+Math.sin(t)*d*.6,rnd(1,3.6),['rgba(150,72,28,.5)','rgba(72,34,18,.5)','rgba(176,98,44,.36)'][i%3])}}
      // gouges and scrapes, lit on one side
      for(let i=0;i<4;i++){const a=x+rnd(8,W-8),b=y+rnd(8,Ht-8),dx=rnd(-48,48),dy=rnd(-30,30);for(const[c,o,w]of[['rgba(22,12,8,.55)',0,2.6],['rgba(228,196,170,.3)',2,1.2]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(a,b+o);g.quadraticCurveTo(a+dx/2+rnd(-5,5),b+dy/2+o+rnd(-5,5),a+dx,b+dy+o);g.stroke()}}
      // dents
      if(Math.random()<.6){const a=x+rnd(30,W-30),b=y+rnd(30,Ht-30),r=rnd(10,24),q=g.createLinearGradient(a-r,b-r,a+r,b+r);q.addColorStop(0,'rgba(14,8,5,.42)');q.addColorStop(1,'rgba(226,186,150,.3)');g.fillStyle=q;g.beginPath();g.ellipse(a,b,r,r*.7,rnd(0,3),0,7);g.fill()}
      g.restore();g.lineWidth=2;g.strokeStyle='rgba(235,205,180,.14)';g.beginPath();g.moveTo(x+3,y+Ht-3);g.lineTo(x+3,y+3);g.lineTo(x+W-3,y+3);g.stroke();g.lineWidth=3;g.strokeStyle='rgba(24,14,10,.6)';g.strokeRect(x,y,W,Ht);
      // a chipped, ragged seam
      g.fillStyle='rgba(20,11,7,.65)';for(let i=0;i<11;i++){const t=rnd(0,1),h=Math.random()<.5;dot(h?x+t*W:x,h?y:y+t*Ht,rnd(1.5,5),g.fillStyle)}
      for(const a of[x+13,x+W-13])for(const b of[y+13,y+Ht-13]){if(Math.random()<.14){dot(a,b,3,'rgba(16,9,6,.75)');continue}dot(a+1,b+1.5,3.6,'rgba(20,10,5,.45)');dot(a,b,3,'#857266')}}}
  // the airport deck: a gate floor of square tiles, with painted lead-in lines
  function gateFloor(){g.fillStyle='#3d4658';g.fillRect(0,0,1024,1024);for(let y=0;y<1024;y+=64)for(let x=0;x<1024;x+=64){g.fillStyle=['#566278','#505c72','#5a667c'][(x/64*5+y/64*3)%3];g.fillRect(x+1,y+1,62,62);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x+1,y+1,62,2)}
    for(let i=0;i<1400;i++){g.fillStyle=Math.random()<.5?'rgba(255,255,255,.1)':'rgba(0,0,0,.12)';g.fillRect(rnd(0,1024),rnd(0,1024),2,2)}}
  function lvPaint(v){g.drawImage(deckBase,0,0);if(v==1){oct(486);g.rect(1024,0,-1024,1024);g.fillStyle='#eef7fc';g.fill();for(let i=0;i<260;i++){const a=Math.random()*6.283,r=rnd(486,520);g.fillStyle=Math.random()<.5?'rgba(170,205,228,.5)':'rgba(255,255,255,.9)';g.beginPath();g.arc(512+r*Math.cos(a),512+r*Math.sin(a),rnd(3,12),0,7);g.fill()}oct(480);g.strokeStyle='#b9d7ea';g.lineWidth=6;g.stroke()}g.save();oct(v>1?800:478);g.clip();
    if(v==1){g.fillStyle='rgba(196,234,250,.62)';g.fillRect(0,0,1024,1024);      g.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<9;i++){g.save();g.translate(rnd(200,824),rnd(200,824));g.rotate(-.6);g.fillRect(-80,-6,160,12);g.restore()}}
    else if(v==2)scrapFloor();
    else if(v==3)gateFloor();
    g.restore();if(v==1){g.strokeStyle='#58e6f5';g.lineWidth=6;g.beginPath();g.arc(512,512,62,0,7);g.stroke()}tx.needsUpdate=true}
  const seatPlane=(s,m)=>{const q=mesh(new T.PlaneGeometry(2*G,2.2),m,lvG,0,.05,0,0);q.rotation.x=-Math.PI/2;const d=R-1.1;if(s<2){q.position.z=s?-d:d}else{q.rotation.z=Math.PI/2;q.position.x=s==2?-d:d}return q};
