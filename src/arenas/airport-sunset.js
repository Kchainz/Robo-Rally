  let skyMode='',skyK=0;
  const dusk=[['soft-light','linear-gradient(175deg,#ff9ab8,#ff74b4 45%,#c878c8 80%,#9a86cc)'],
    ['screen','radial-gradient(120% 90% at 88% -8%,rgba(255,224,200,.95),rgba(255,150,170,.6) 18%,rgba(232,112,196,.3) 38%,transparent 62%)'],
    ['screen','repeating-conic-gradient(from 195deg at 90% -6%,rgba(255,192,214,.17) 0 3deg,transparent 7deg 13deg)'],
    ['screen','linear-gradient(rgba(255,128,178,.42),rgba(196,110,210,.2) 22%,transparent 48%)']].map(([m,bg])=>{const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none;opacity:0;mix-blend-mode:'+m+';background:'+bg;rn.domElement.after(d);return d});
  dusk[2].style.webkitMaskImage=dusk[2].style.maskImage='radial-gradient(110% 100% at 90% -6%,#000,transparent 72%)';
  // as the match goes on the light turns golden and then blue, and the shadows stretch out
  function airDay(dt){const on=lvOn==3&&mode!='demo';if(!on){if(skyK){skyK=0;sun.position.set(-14,30,10);for(const d of dusk)d.style.opacity=0}return}
    const d=S.ph=='count'?0:S.ph=='over'?.6:progLin(S);skyK+=(d-skyK)*Math.min(1,dt*(Math.abs(d-skyK)>.3?8:.5))||1e-6;const k=skyK,ss=x=>{x=cl(x,0,1);return x*x*(3-2*x)},set=ss((k-.22)/.3),night=ss((k-.76)/.24);
    const tri=(a,b,c)=>night>0?b.clone().lerp(c,night):a.clone().lerp(b,set);
    sun.color.copy(tri(AIR[0],AIR[1],AIR[2]));sun.intensity=1.15-.05*set-.38*night;hemi.color.copy(tri(AIR[3],AIR[4],AIR[5]));hemi.intensity=.82-.02*set+.06*night;sc.background.copy(tri(AIR[6],AIR[7],AIR[8]));sc.fog.color.copy(sc.background);
    const low=ss(k/.75);sun.position.set(-14-18*low,30-20*low,10+2*low);
    {const g=set*(1-night);dusk[0].style.opacity=set*(.32-.26*night);dusk[1].style.opacity=g*.6;dusk[2].style.opacity=g*(.55+.2*Math.sin(tm*.6));dusk[3].style.opacity=g*.3}
    if(ap){ap.cm.copy(tri(AIR[9],AIR[10],AIR[11]));ap.co=.5+.1*set-.18*night}
    if(ap)ap.city.emissiveIntensity=.05+.95*Math.max(set*.35,night);// the city's windows light up
    if(ap)for(const q of ap.pools)q.material.opacity=.05+.38*Math.max(set*.5,night);}
  const AIR=['#fff6e6','#ffac98','#8aa0e8','#dbeaff','#ffbcda','#6a6ab8','#9cc4e8','#e896b8','#141a38','#ffffff','#ffa8c8','#4a4a78'].map(C);
