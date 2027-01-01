const VOXG=2.3,chirpAt=[0,0,0,0];
function chirp(s,kind,at=0){const x=rob(s).vox;if(!x||hushed())return;const f=x.f,v=x.v*VOXG*TN.vVox;
  // short remarks are spaced out per robot so a fast rally doesn't turn into noise
  if(kind=='hah'||kind=='yay'||kind=='hmm'){const now=performance.now();if(now<chirpAt[s])return;chirpAt[s]=now+(kind=='hmm'?900:1600)}
  if(kind=='hah'){tone(f,.07,x.w,v,f*1.3,at);tone(f*1.5,.11,x.w,v,f*1.7,at+.08)}
  if(kind=='yay'){[1,1.26,1.5,2].forEach((k,i)=>tone(f*k,.07,x.w,v,f*k*1.08,at+i*.07))}
  if(kind=='hmm'){const k=rob(s).vox.score;k.forEach(([a,d,b],i)=>tone(f*a*.9,d*.8,x.w,v*.55,f*b*.9,at+i*(d*.8+.05)))}
  if(kind=='ouch'){tone(f*1.25,.12,x.w,v,f*1.1,at);tone(f*1.05,.32,x.w,v,f*.45,at+.14)}
  if(kind=='brr')for(let i=0;i<6;i++)tone(f*(i%2?1.05:.92),.05,x.w,v*.8,f*(i%2?.98:.9),at+i*.055)}
