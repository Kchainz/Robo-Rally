const $=id=>document.getElementById(id),COL=['#2673f0','#e8372f','#ffc51c','#1fa35c'],CN=['Blue','Red','Yellow','Green'];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let isNew=true;try{isNew=!localStorage.getItem('beetle-bounce')}catch(e){}
let pref={np:1,lv:2,snd:true,mus:true,vs:null,vm:null,nick:'',sv:2,dr:2,tl:60,pts:5,end:0,op:255,off1:false,ru:2,spl:2,tm:0,mate:2,mx:3,pf:2,def5:false,def6:false,def2:false,def3:false,def4:false};try{Object.assign(pref,JSON.parse(localStorage.getItem('beetle-bounce')||'{}'))}catch(e){}
// one time: bring saved match settings back to the new defaults (sound and name are kept)
// volumes 0 to 100; 80 is the old full level. Older saves only had sound on/off and music on/off
if(pref.vs==null)pref.vs=pref.snd===false?0:80;if(pref.vm==null)pref.vm=pref.snd===false||pref.mus===false?0:50;if(!pref.defM3){pref.vm=50;if(!pref.vs)pref.vs=80;pref.defM=pref.defM2=pref.defM3=true;try{localStorage.setItem('beetle-bounce',JSON.stringify(pref))}catch(e){}}pref.vs=cl(+pref.vs||0,0,100);pref.vm=cl(+pref.vm||0,0,100);delete pref.snd;delete pref.mus;
if(!pref.def2){Object.assign(pref,{np:1,tm:0,end:0,tl:60,lv:1,sv:1,ru:1,dr:1,mx:3,def2:true});try{localStorage.setItem('beetle-bounce',JSON.stringify(pref))}catch(e){}}
pref.spl=2;pref.pf=[0,1,2,3,4].includes(pref.pf)&&pref.def5?pref.pf:2;pref.def5=true;pref.def6=true;
if(![0,1,2].includes(pref.ru))pref.ru=2;
// new defaults, applied once to saved settings too: split into 2, quick extra balls, strong speed-up, hard computer players
pref.def7=true;
for(const k of['sv','dr'])if(![0,1,2,3].includes(pref[k]))pref[k]=1;
// first visit: a gentler game (Normal computer players and ball speed, steady speed-up, power-ups on, the extra rules off except sudden death)
if(isNew){Object.assign(pref,{lv:1,sv:1,dr:1,ru:1,op:GOLD|WIDE|FREEZE|SPLIT|BOOST|SHIELD|SUDDEN,defDash:true,defStreak:true,off1:true,def2:true,def3:true,def4:true,def5:true});try{localStorage.setItem('beetle-bounce',JSON.stringify(pref))}catch(e){}}
// the standard match, applied once to saved settings too: free for all, 60 second timer, Normal computer players and ball speed, steady speed-up, Normal extra balls, at most 2 balls
if(!pref.def8){Object.assign(pref,{tm:0,end:0,tl:60,lv:1,sv:1,ru:1,dr:1,mx:2,def8:true});try{localStorage.setItem('beetle-bounce',JSON.stringify(pref))}catch(e){}}
// phones and tablets start on Low graphics (no shadows, normal resolution); it can be switched in Settings
if(pref.gq==null)pref.gq=matchMedia('(pointer:coarse)').matches?1:0;
const half30=v=>cl(Math.round((+v||60)/30)*30,30,180);
pref.tl=half30(pref.tl);pref.pts=cl(Math.round(+pref.pts)||5,1,10);
// 0 time, 1 points, 2 whichever comes first; the older "no limit" choice becomes points
if(![30,45,60].includes(pref.ko))pref.ko=45;
if(![0,1,2,3].includes(pref.end))pref.end=pref.lim===false?1:2;delete pref.lim;
const limit=()=>pref.end==1||pref.end==3?0:pref.tl;
pref.op=(pref.op|0)&4095;if(!pref.defDash){pref.op|=DASH;pref.defDash=true}if(!pref.defStreak){pref.op|=STREAK;pref.defStreak=true}if(!pref.off1){pref.op&=32;pref.off1=true}if(!pref.def4){pref.op|=POWERS;pref.def3=pref.def4=true;try{localStorage.setItem('beetle-bounce',JSON.stringify(pref))}catch(e){}}if(!pref.bmbOn){pref.op|=BOMB|SHRINK;pref.bmbOn=true}if(![1,2,3].includes(pref.mate))pref.mate=2;pref.tm=pref.tm?1:0;pref.mx=cl(pref.mx|0,1,8);
if(!pref.puAll){pref.op|=GOLD|WIDE|FREEZE|SPLIT|BOOST|SHIELD|DASH|BOMB|SHRINK;pref.pf=2;pref.puAll=true;try{localStorage.setItem('beetle-bounce',JSON.stringify(pref))}catch(e){}}
// last man standing is always every robot for itself, with no points target
const rules=len=>({sv:pref.sv,dr:pref.dr,len,op:pref.op,tp:pref.tm&&pref.end!=3?pref.mate:0,mx:pref.mx,goal:pref.end==0||pref.end==3?0:pref.pts,ru:pref.ru,spl:pref.spl,pf:pref.pf,lm:pref.end==3?pref.ko:0,cs:chars(),chp:pref.chp,lv:pref.lvl|0});
// characters picked on this device: one per seat (P1 first), and whether perks are on
if(!Array.isArray(pref.chs)||pref.chs.length!=4)pref.chs=[0,1,2,3];pref.chs=pref.chs.map(c=>cl(c|0,0,3));if(pref.chp==null)pref.chp=true;
const save=()=>{try{localStorage.setItem('beetle-bounce',JSON.stringify(pref))}catch(e){}};
// mode: demo | local | host | client
let mode='demo',S=newGame({len:0,goal:0}),mem=[{},{},{},{}],paused=false,names=[],view=0,lastG=0,lastP=0,lastK=0,endShown=false,lastB=0;
S.ph='play';

