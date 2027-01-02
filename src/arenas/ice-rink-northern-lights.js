  // the ice rink: night falls as the match goes on and the northern lights come out, round the edges of the screen
  let polarK=0;const aur=(()=>{const paint=(hues,seed)=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');
      hues.forEach(([rgb,base,amp,tall,f],n)=>{for(let i=0;i<1024;i+=3){const a=i/1024*6.2832,y=base+amp*Math.sin(a*f+seed+n)+amp*.5*Math.sin(a*(f*2+1)+n*2),h=tall*(.55+.45*Math.sin(a*(7+n*2)+seed*3)**2)*(.8+.2*Math.random()),g=x.createLinearGradient(0,y-h,0,y+14);
        g.addColorStop(0,'rgba('+rgb+',0)');g.addColorStop(.75,'rgba('+rgb+',.55)');g.addColorStop(.93,'rgba('+rgb+',.95)');g.addColorStop(1,'rgba('+rgb+',0)');x.fillStyle=g;x.fillRect(i,y-h,4,h+14)}});return c.toDataURL()};
    return[paint([['60,255,160',190,60,170,2],['150,90,255',400,45,190,1]],1),paint([['40,220,255',120,45,120,3],['70,255,140',320,70,200,2],['200,80,220',470,30,130,3]],4)].map(u=>{const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none;opacity:0;mix-blend-mode:screen;background:url('+u+') repeat-x;background-size:110% 100%';
      d.style.webkitMaskImage=d.style.maskImage='radial-gradient(60% 72% at 50% 55%,transparent 60%,rgba(0,0,0,.7) 78%,#000 94%)';rn.domElement.after(d);return d})})();
  const NIGHT=['#8fa6e8','#4a5ca8','#141c40','#3fe0a8'].map(C);
  // the snow field stops glowing white, so the colors in the sky show on it
  // by day the dark veil round the arena is almost lifted, so the snow is white; it comes back with the night
  let snowVeil=.34;const snowM=n=>{const m=snowG.children[0].material;snowVeil=.05+.29*n;m.emissiveIntensity=DAYSNOW[3]+(.036-DAYSNOW[3])*n;m.color.setRGB(...[.38,.45,.64].map((v,i)=>DAYSNOW[i]+(v-DAYSNOW[i])*n))};
  const DAYSNOW=[.46,.52,.7,.15];// the snow's own color and glow by day
  function iceSky(dt){const on=lvOn==1&&mode!='demo';if(!on){if(polarK){polarK=0;for(const d of aur)d.style.opacity=0;snowM(0)}return}
    const d=S.ph=='count'?0:S.ph=='over'?.9:progLin(S);polarK+=(d-polarK)*Math.min(1,dt*(Math.abs(d-polarK)>.3?8:.5))||1e-6;const x=cl((polarK-.12)/.55,0,1),n=x*x*(3-2*x),w=.5+.5*Math.sin(tm*.23);
    sun.color.lerp(NIGHT[0],n*.8);sun.intensity*=1-.42*n;hemi.color.lerp(NIGHT[1].clone().lerp(NIGHT[3],w*.45),n*.85);hemi.intensity=.8-.16*n;sc.background.lerp(NIGHT[2],n);sc.fog.color.copy(sc.background);snowM(n);
    aur.forEach((el,i)=>{el.style.opacity=n*(i?.65+.25*Math.sin(tm*.7):.85+.15*Math.sin(tm*.45+2));el.style.backgroundPosition=(i?-tm*1.7:tm*2.6)%110+'% '+Math.sin(tm*.3+i*2)*6+'px'})}
