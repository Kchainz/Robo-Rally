// touch point (0 middle, 1 end) to launch angle: across, a narrow bank-shot band, far side, then short side
const TOUCH=[0,.31,.38,0.86,.99],ANGLE=[0,.40,.52,.9,1.22];
const along=(v,A,B)=>{const a=Math.min(Math.abs(v),A[4]);let i=0;while(i<3&&a>A[i+1])i++;return Math.sign(v)*(B[i]+(B[i+1]-B[i])*(a-A[i])/(A[i+1]-A[i]))};
// one shot off seat s's field. l: where on the lane, off: where it touches the field (-1..1), vl: the ball's sideways speed, pv: how fast the field slides
function shot(S,s,l,off,vl,sp,pv,sm,perf,pw,mul=1,hd=0,lt=.5){const f=fast(S)*(1+.3*ramp(S)),sl=Math.abs(pv)>3?cl(pv/PV,-1,1):0;
  // steepest angle to each side that still clears the player's own corner wedge, kept 1.2 clear of the neighbor's near goal post
  // so short-side shots don't score far more easily than long ones
  const lim=d=>{const x=Math.max(.01,G-l*d-1.2),y=PL-BR-G;return Math.min(sm?AMAX:.95,Math.max(.3,Math.atan2(x,y)-Math.asin(Math.min(1,BR*1.1/Math.hypot(x,y)))))},hi=lim(1),lo=-lim(-1);
  // touch point picks the target; a smash shrugs off the incoming angle, a plain block keeps some of it
  let aim=cl(along(off,TOUCH,ANGLE)*(sm?1:.68)+Math.asin(cl(vl/sp,-1,1))*(perf?0:sm?.07:.26),sm&&sl<0?-AMAX:lo,sm&&sl>0?AMAX:hi);
  // timing and direction: a later hit goes out at a sharper angle (an early one straighter), and holding left or right while hitting pushes the shot that way
  if(sm)aim*=1+.36*(lt-.5);aim=cl(aim+hd*(sm?.2:.08),sm&&(sl<0||hd<-.5)?-AMAX:lo,sm&&(sl>0||hd>.5)?AMAX:hi);
  // nothing aimed at the far corner: a shot goes into the goal across, or well clear of the corner into the side goal
  {const g=Math.sign(aim)||1,lg=l*g,ac=Math.atan2(G-BR*1.0-lg,PL-BR+R+1),sd=Math.atan2(R+1-lg,PL-BR+G-BR*.9),A=Math.abs(aim);
   // the middle of that band is left alone, so a few shots do hit the far corner
   if(A>ac&&A<sd){const u=(A-ac)/(sd-ac);if(u<.42)aim=g*ac;else if(u>.56)aim=g*Math.min(sd,g>0?hi:-lo)}}
  // a slide bends the shot, so it starts off to the other side by just enough to still arrive on target; with no room to swing out it bends less
  // a perfect smash always bends, at least 15% more than the same slide would bend a plain hit (gently, so it scores about as often as a plain smash), and a well-charged shot bends harder
  // a smash at a neighbor's far side while holding toward it (or a perfect one) bends round in a big curve
  const fd=Math.min((2*PL-BR)/Math.cos(aim),(PL-BR-l*Math.sign(aim))/Math.max(.05,Math.sin(Math.abs(aim)))),farC=sm&&fd>=13&&Math.abs(aim)>.45&&(perf||hd*aim>.3||pw>.3);
  // the widest arc in the game: only these get the "Big arc!" call when they score
  let k=TN.curve*(farC?Math.sign(aim)*BIG*(perf||pw>.5?.95:.85):1.05*(perf?(Math.sign(sl)||Math.sign(aim)||1)*Math.max(BIG*.3,Math.abs(sl)**1.3*.12*1.15):sm&&pw>.5?(Math.sign(sl)||Math.sign(aim)||1)*BIG*pw*.85:Math.sign(sl)*Math.abs(sl)**1.3*(sm?.12:.05)));const D=Math.min((2*PL-BR)/Math.cos(aim),(PL-BR-l*Math.sign(aim))/Math.max(.05,Math.sin(Math.abs(aim)))),h=k*16*(1-Math.exp(-D/32)),g=Math.sign(aim)||1;let a=cl(aim-h,lo,hi);
  if(h)k*=cl((aim-a)/h,0,1);
  // follow the first stretch of a smash past the player's own corner; if it would clip, launch further in and let the curve carry it round
  if(sm)for(let n=0;n<26;n++){let x=l*g,y=0,t=a*g,ok=true;for(let i=0;i<60&&x<G+1.5;i++){t+=k*g*.15;x+=Math.sin(t)*.15;y+=Math.cos(t)*.15;if(Math.hypot(Math.max(0,G-x),Math.max(0,y-(PL-BR-G)))<BR*1.06){ok=false;break}}if(ok)break;a-=g*.05}
  // a short trip to a goal gets a slower ball, so the defender always has a moment to react
  const blk=Math.min(Math.max(sp,pace(S))*1.06+1.6,21*f)*mul,v=sm?cl(sp*1.33+4,15.7*f,21.6*f)*(1+.4*pw)*(perf?1.06:1)*mul*TN.smash:blk;
  // a charged smash keeps most of its extra power even on a short trip
  const bon=sm?1+.6*pw:1,cap=x=>D<13?Math.min(x,D/TN.react*bon*Math.max(1,mul)):x;let out=cap(v);
  // a far-side shot into a neighbor's goal leaves them a moment to get across
  if(D>=13&&Math.abs(aim)>.45)out=Math.min(out,D/TN.far*bon*Math.max(1,mul));
  // a smash never comes off slower than a plain block would from the same spot
  if(sm)out=Math.max(out,Math.min(v,cap(blk)*1.1));
  // no touch takes pace off the ball (a hit keeps all of it, a block 97%) unless the goal is right next to it
  out=Math.max(out,Math.min(sp*(sm?1:.97)*Math.min(1,mul),D/.13))
  // the widest arcs travel 5% slower; a well-timed hit made while sliding gets up to 10% extra speed: more the faster the slide and the later the hit
  if(farC)out*=.95;else if(sm)out*=1+.1*Math.abs(sl)*lt;
  return{a,w:SG[s]*(k-(sm?0:off*Math.abs(off)*.016)),sp:out,wide:farC}}
// a ball that rebounds off a corner heads back toward the shooter's side, then curves round the rival guarding the lane that corner touches,
// aiming for the end of their goal nearest the shooter. Tries launch angles and spins, following each path, and keeps the best
function around(S,b,ix,iz,ux,uz){const o=b.l;if(o<0)return null;
  const t=o<2?(ux<0?2:3):(uz>0?0:1);if(team(S,t)==team(S,o))return null;
  const p=S.p[t],ph=half(p)+BR*.6+.3,lT=(o<2?(o?-1:1):(o==2?-1:1))*(G-1.6),h0=Math.atan2(-iz,-ix);let best=null,bc=1e9;
  for(let dh=-1.4;dh<=1.401;dh+=.07)for(let w0=-.2;w0<=.2001;w0+=.02){if(Math.abs(w0)<.015)continue;
    let x=b.x,z=b.z,h=h0+dh,w=w0,end=30,blocked=0;
    for(let i=0;i<400;i++){h+=w*.15;w*=.99533;x+=Math.cos(h)*.15;z+=Math.sin(h)*.15;
      if(Math.hypot(Math.max(0,G-Math.abs(x)),Math.max(0,G-Math.abs(z)))<BR*.9)break;
      const q={x,z};let hit=0;for(let s=0;s<4;s++)if(getO(s,q)>R+1){hit=1;if(s==t&&Math.abs(getL(t,q))<G+1)end=Math.abs(getL(t,q)-lT);break}
      if(hit)break;
      const ot=getO(t,q);if(ot+BR>PL-.3&&ot-BR<PL+.6&&Math.abs(getL(t,q)-p.x)<ph)blocked=1}
    const c=end+blocked*6+Math.abs(dh)*.8+Math.abs(w0)*3;if(c<bc){bc=c;best={h:h0+dh,w:w0,end}}}
  return best&&best.end<3?best:null}
