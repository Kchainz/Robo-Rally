// seats: 0 bottom(+z) 1 top(-z) 2 left(-x) 3 right(+x). o = distance toward that goal, l = position along it
const getO=(s,b)=>s==0?b.z:s==1?-b.z:s==2?-b.x:b.x,getL=(s,b)=>s<2?b.x:b.z;
const velO=(s,b)=>s==0?b.vz:s==1?-b.vz:s==2?-b.vx:b.vx,velL=(s,b)=>s<2?b.vx:b.vz;
function setO(s,b,o){if(s==0)b.z=o;else if(s==1)b.z=-o;else if(s==2)b.x=-o;else b.x=o}
function setV(s,b,vo,vl){if(s<2){b.vx=vl;b.vz=s?-vo:vo}else{b.vz=vl;b.vx=s==2?-vo:vo}}
// match options, one bit each
// TN.perf: seconds from pressing hit to contact that count as perfect timing
const CURVED=.02; // spin that counts as a curve. TN.swing: how often a corner swings it back round the rival into their goal
// TN.corner: a ball leaves a corner this much faster than it would off a plain wall
const GOALBACK=15.2;/* level with the back edges of the corner pieces */ // back end of each colored goal zone
// TN.rally: each back-and-forth short-side return between neighbors adds this much speed, up to 7 times
// TN.far: (was .62, then .50) least time, in seconds, a far-side shot takes to reach a neighbor's goal, so they have a chance to save it
const BIG=.15; // TN.react: least time, in seconds, a shot takes to reach a goal (short-side rallies speed this up)
 // spin of the big arc thrown by a perfect smash while sliding
const GOLD=1,CHARGE=2,WIDE=4,FREEZE=8,SPLIT=16,SUDDEN=32,BOOST=64,SHIELD=128,DASH=256,STREAK=512,BOMB=1024,SHRINK=2048,POWERS=1|2|4|8|16|64|128|256|512|1024|2048;
const DASHT=.14,DASHV=2.4,DASHCD=.3; // a dash lasts this long at this many times top speed (one per dash capsule held)
// shield: one tile of the goal mouth, between the force field and the goal line
const TILE=2*G/8,SHW=TILE*2.25,SH0=R-.1,SH1=R+.9;
const thrust=p=>{const h=p.h,d=1.2+.5*p.pw;return h<.09?d*h/.09:h<.17?d:h<.32?d*(1-(h-.17)/.15):0};
const half=p=>PH*TN.width*(p.kw||1)*(p.wd>0?1.32:1)*(p.sk>0?.65:1)*(p.sh||1);
// S.goal: points that win the match at once, 0 when only the clock ends it
// S.tp: 0 everyone for themselves, else the seat that partners seat 0
const team=(S,s)=>S.tp?(s==0||s==S.tp?0:1):s;
const tops=S=>{const m=Math.max(...S.sc);return[0,1,2,3].filter(i=>S.sc[i]==m)},one=(S,a)=>a.every(i=>team(S,i)==team(S,a[0]));
function score(S,s,d){for(let i=0;i<4;i++)if(team(S,i)==team(S,s))S.sc[i]=cl(S.sc[i]+d,0,S.goal||99)}
// host's choices: travel speed, and when extra balls join: [first at, then every] seconds, up to S.mx in play
// how often power-up capsules show up: gaps between them are divided by this
const PF=[['Rare',.6],['Few',1],['Normal',1.6],['Many',2.4],['Lots',3.4]],pfq=S=>(PF[S.pf]||PF[2])[1];
const SPEED=[['Slow',.75],['Normal',1.21],['Fast',1.35],['Turbo',1.6]],DROPS=[['Relaxed',20,20],['Normal',12,14],['Quick',5,7],['Chaos',0,.01]];
// how much faster the match gets by its end (a match with no clock tops out after 90 seconds)
const RAMP=[['Off',0],['Steady',1],['Strong',1.5]];
// the speed goes up in 3 steps: a quarter, half and three quarters of the way through (30, 60 and 90 s when only points end the match)
const progLin=S=>S.sd?1:Math.min(1,S.el/(S.len||120)),prog=S=>S.sd?1:Math.min(3,Math.floor(progLin(S)*4))/3,ramp=S=>RAMP[S.ru][1]*prog(S)*TN.ramp;
const fast=S=>SPEED[S.sv][1]*TN.ball;
// the fastest a ball may travel: charged shots get extra room above everything else
const topV=(S,b)=>29*fast(S)*(b&&b.cg?1.18:1)*(b&&b.fi?TN.fire:1);
// how fast the robots slide (15% up on all speeds since 1.4): 8% faster on Fast, 15% on Turbo, and up to 6% more as the match speeds up
const mv=S=>1.15*TN.rob*[1,1,1.08,1.15][S.sv]*(1+(S.ru?.06*prog(S):0));
// last man standing: lm = seconds between knockouts (0 = normal match), ko = seats knocked out, du = seats tied for last in a duel (the first of them to let a goal in is out),
// nx = when the next knockout comes, kn counts knockouts, ord = seats in the order they went out
