  // blizzard: snowballs of many sizes blow across the screen; players watch the balls through the gaps between them
  const blzB=[];for(let i=0;i<127;i++)blzB.push({x:Math.random(),y:Math.random(),r:.5+Math.random()*Math.random()*2.6,v:.5+Math.random()*.7,w:Math.random()*6});
  function blzDraw(dt){const c=$('blz');if(blzO<.01){if(!c.hidden){c.hidden=true}return}c.hidden=false;const W=c.clientWidth,H=c.clientHeight;if(c.width!=W||c.height!=H){c.width=W;c.height=H}const x=c.getContext('2d'),u=Math.min(W,H)/40;x.clearRect(0,0,W,H);
    x.fillStyle='rgba(225,240,252,'+(.18*blzO).toFixed(3)+')';x.fillRect(0,0,W,H);const n=Math.round(blzB.length*Math.min(1,blzO*1.2));
    for(let i=0;i<n;i++){const b=blzB[i];b.x+=b.v*dt*(.55+b.r*.25);b.y+=Math.sin(tm*2+b.w)*dt*.05+dt*.06;if(b.x>1.1){b.x=-.1;b.y=Math.random()}if(b.y>1.1)b.y=-.1;const r=b.r*u,px=b.x*W,py=b.y*H;
      const gr=x.createRadialGradient(px-r*.35,py-r*.35,r*.1,px,py,r);gr.addColorStop(0,'#ffffff');gr.addColorStop(.7,'#eef6fc');gr.addColorStop(1,'#b8d2e6');x.globalAlpha=Math.min(1,blzO*1.3)*.95;x.fillStyle=gr;x.beginPath();x.arc(px,py,r,0,7);x.fill();
      x.globalAlpha=Math.min(1,blzO*1.3)*.35;x.fillStyle='#ffffff';x.fillRect(px-r*3.2,py-r*.25,r*2.6,r*.5)}x.globalAlpha=1}
