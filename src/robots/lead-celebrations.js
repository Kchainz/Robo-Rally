  let ldLast=-1;
  function leadWatch(){if(mode=='demo'||S.ph!='play')return;let m=0,k=-1,tie=0;for(let i=0;i<4;i++){if(S.ko&&S.ko[i])continue;const v=S.sc[i];if(v>m){m=v;k=i;tie=0}else if(v==m)tie=1}
    if(!m){ldLast=-1;return}if(!tie&&k!=ldLast){ldLast=k;seats.forEach(q=>q.ld=0);seats[k].ld=2.6;seats[k].ldNew=1}}
  function leadTag(q){const c=document.createElement('canvas');c.width=384;c.height=128;const x=c.getContext('2d');x.font='900 64px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=14;x.strokeStyle='#1b1528';x.strokeText('\u2605 LEAD \u2605',192,66);x.fillStyle='#ffd23a';x.fillText('\u2605 LEAD \u2605',192,66);
    const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const sp=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthTest:false,depthWrite:false}));sp.renderOrder=9;return sp}
  // each robot celebrates going in front in its own way; it waits for any goal celebration to finish first
  function leadEmote(q,s,cz,b,dt,o){if(!(q.ld>0)||S.ph!='play'){if(q.ldS)q.ldS.visible=false;return}if(q.cel>=0||q.zp>=0){if(q.ldS)q.ldS.visible=false;return}
    if(q.ldNew){q.ldNew=0;q.sk=0;q.fd=0;chirp(s,'yay');const v=b.localToWorld(V.set(0,2,0));for(let i=0;i<26;i++){const a=i/26*6.2832;spark(v.x,v.y,v.z,i%2?s:-1,Math.cos(a)*4,2+Math.random()*3,Math.sin(a)*4,.5,.8,.1,7)}}
    q.ld-=dt;const u=Math.min(1,1-q.ld/2.6),e=Math.sin(u*Math.PI),ss=x=>{x=cl(x,0,1);return x*x*(3-2*x)};o.cm='smile';
    if(cz==0){b.rotation.y+=ss(u/.65)*6.2832;o.ar[1]=2.8*e;o.ay[1]=-.35*e;b.position.y+=.5*e}// Volt: a spin, then one arm to the sky
    else if(cz==1){b.position.y+=Math.abs(Math.sin(u*12.566))*.95*e;o.ar[0]=o.ar[1]=2.5*e;o.az[0]=o.az[1]=.35*Math.sin(u*25)*e}// Rivet: pounding double fist pumps
    else if(cz==2){const w=ss((u-.15)/.55);b.rotation.x-=w*6.2832;b.position.y+=Math.sin(w*Math.PI)*2.8;o.ar[0]=o.ar[1]=2*e}// Sparky: a backflip
    else{b.rotation.y+=ss(u/.8)*12.566;o.ar[0]=1.2*e;o.ar[1]=2.6*e;o.ay[1]=-.6*Math.sin(u*30)*e;b.position.y+=.8*e;o.wk[0]=u>.6?.1:1}// Gizmo: a double twirl, a wave and a wink
    const sp=q.ldS||(q.ldS=leadTag(q));if(sp.parent!==b.parent)b.parent.add(sp);const k=Math.min(1,u*8,q.ld*4)*(1+.08*Math.sin(u*40));sp.visible=true;sp.position.set(b.position.x,6.1+.3*e,b.position.z);sp.scale.set(4.2*k,1.4*k,1)}
