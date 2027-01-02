/* ---------- tuning panel (test build only): sliders for the numbers in TN, changed while you play ----------
   tools/build-test.py puts this file inside the game's main script, so it can use everything there.
   Each row: [TN key, label, smallest, largest, step, unit, button, note]
   units: % of the usual, s seconds, n a count, o a share of the odds, +s a sound's timing, or a plain number with its own unit
   button: 'play' runs a match, 'hear' plays the sound right here, anything else names an entry in TRY */
{
const UI=[
  ['Ball',[
    ['ball','Ball speed',.5,1.6,.05,'%','play','On top of the speed picked in Match setup.'],
    ['smash','Smash speed',.6,1.5,.05,'%','play'],
    ['ramp','Speed-up during a match',0,2,.1,'%','play'],
    ['curve','Curve on shots',0,2,.1,'%','play'],
    ['corner','Bounce off corners',.8,1.5,.05,'%','play','100% keeps the ball’s speed. Higher throws it back faster.'],
    ['swing','Chance of a corner swing',0,1,.05,'%','play'],
    ['rally','Speed gained per close-range hit',0,.3,.01,'%','play'],
    ['react','Least time to react, side goal close by',.15,.6,.01,'s','play','Lower makes shots harder to save.'],
    ['far','Least time to react, long side shot',.2,.8,.02,'s','play'],
    ['fire','Fireball speed',1,1.6,.05,'%','play'],
    ['gold','Time between golden balls',6,60,2,'s','gold']]],
  ['Robots',[
    ['rob','Robot speed',.5,1.6,.05,'%','play'],
    ['width','Force field width',.6,1.5,.05,'%','play'],
    ['perf','Perfect hit window',.02,.16,.01,'s','play','Higher makes perfect hits easier.'],
    ['chg','Time to charge a full smash',.3,2,.1,'s','play'],
    ['cpu','Computer players’ reaction time',.4,2.5,.1,'%','play','Higher makes them slower and easier to beat.']]],
  ['Power-ups',[
    ['capGap','Wait between power-ups',2,20,1,'s','play','On top of the amount picked in the Power-ups menu.'],
    ['capStay','How long one stays out',4,25,1,'s','play'],
    ['#','Odds','0 turns one off. 2 makes it turn up twice as often as a 1.'],
    ['w4','Wide field',0,5,.5,'o'],['w8','Freeze',0,5,.5,'o'],['w16','Split ball',0,5,.5,'o'],['w64','Speed boost',0,5,.5,'o'],['w128','Shield',0,5,.5,'o'],['w256','Dash',0,5,.5,'o'],['w1024','Bomb',0,5,.5,'o'],['w2048','Shrink ray',0,5,.5,'o'],
    ['#','Strength'],
    ['wideT','Wide field lasts',2,20,1,'s','p4'],['boostT','Speed boost lasts',2,20,1,'s','p64'],['boostV','Speed boost speed',1,2,.05,'%','p64'],['shieldT','Shield lasts',2,25,1,'s','p128'],['freezeT','Freeze lasts',.5,6,.5,'s','p8'],['shrinkT','Shrink lasts',2,20,1,'s','p2048'],['bombN','Hits before the bomb is armed',1,15,1,'n','p1024'],['bombStun','Bomb stuns for',1,8,.5,'s','blast']]],
  ['Suitcases',[
    ['lugGap','Ordinary suitcases between surprises',1,12,1,'n','air','Airport only. It varies by one either way.'],
    ['crGap','Wait before a new suitcase drops',1,12,1,'s','air'],
    ['#','Which surprise','How many of each go in the mix. 0 turns one off.'],
    ['s1','Cat',0,5,1,'o','k1'],['s2','Bowling ball',0,5,1,'o','k2'],['s5','Perfume cloud',0,5,1,'o','k5'],['s6','Bomb',0,5,1,'o','k6'],['s7','Hair dryer',0,5,1,'o','k7'],
    ['#','Ordinary suitcases','How many of each go in the mix.'],
    ['s0','Empty',0,15,1,'o'],['s3','Clothes',0,5,1,'o','k3'],['s4','Umbrella',0,5,1,'o','k4'],['s8','Underwear',0,5,1,'o','k8'],
    ['#','Strength'],
    ['catT','Cat stays for',2,10,1,'s','k1'],['mistT','Perfume cloud lasts',2,12,1,'s','k5'],['dryT','Hair dryer lasts',2,14,1,'s','k7'],['dryF','Hair dryer strength',.2,2.5,.1,'%','k7'],['bowlV','Bowling ball speed',2,14,.4,'','k2'],['bowlStun','Bowling ball stuns for',.5,6,.5,'s','k2'],['boomStun','Luggage bomb stuns for',.5,6,.5,'s','k6']]],
  ['Arenas',[
    ['#','Ice Rink'],
    ['grip','Grip on the ice',.3,4,.1,'%','ice','Lower is more slippery.'],['snapG','Time between cold snaps',8,90,2,'s','snap'],['snapT','Cold snap lasts',1,9,.5,'s','snap'],['blzG','Time between blizzards',10,90,5,'s','blz'],['canG','Time between snowballs',3,40,1,'s','can'],['sbV','Snowball speed',6,30,1,'','can'],['sbStun','Snowball stuns for',.2,3,.1,'s','can'],
    ['#','Junkyard'],
    ['tireG','Time between tire moves',6,60,2,'s','tire'],['magG','Time between magnet pulls',8,60,2,'s','mag'],['magT','Magnet stays on',1,5,.5,'s','mag'],['magF','Magnet strength',.2,3,.1,'%','mag'],
    ['#','Airport'],
    ['flipG','Time between belt turns',5,60,1,'s','flip'],['belt','Belt push on the ball',0,3,.1,'%','air']]],
  ['Volume',[
    ['#','Music and voices','100% is how loud each one was at first.'],
    ['vSong','Match songs',0,2,.05,'%','play'],['vMenu','Menu music',0,2,.05,'%','','Change it on the main menu to hear it.'],['vJing','Winning jingle',0,2,.05,'%','hear'],['vCount','Countdown voice',0,2,.05,'%','hear'],['vAnn','Announcer',0,2,.05,'%','hear'],['vLead','New leader cheer',0,2,.05,'%','hear'],['vHeart','Heartbeat',0,2,.05,'%','hear'],['vVox','Robot voices',0,2,.05,'%','hear'],
    ['#','Play'],
    ['vHit','Hit',0,2,.05,'%','hear'],['vSmash','Smash',0,2,.05,'%','hear'],['vPerf','Perfect hit',0,2,.05,'%','hear'],['vBounce','Bounces',0,2,.05,'%','hear'],['vDrop','New ball',0,2,.05,'%','hear'],['vGoal','Goal chimes',0,2,.05,'%','hear'],['v_goldboom','Golden goal explosion',0,2,.05,'%','hear'],['vFire','Fireball',0,2,.05,'%','hear'],['vDash','Dash',0,2,.05,'%','hear'],
    ['#','Power-ups'],
    ['vPow','Power-up chimes',0,2,.05,'%','hear'],['v_sfxexpl','Bomb explosion',0,2,.05,'%','hear'],['v_sfxray','Shrink ray',0,2,.05,'%','hear'],
    ['#','Airport'],
    ['v_sfxmeow','Cat meow',0,2,.05,'%','hear'],['v_sfxswipe','Cat swipe',0,2,.05,'%','hear'],['v_sfxcloth','Clothes',0,2,.05,'%','hear'],['v_sfxbrolly','Umbrella',0,2,.05,'%','hear'],['vPants','Underwear',0,2,.05,'%','hear'],['vMist','Perfume',0,2,.05,'%','hear'],['vBowl','Bowling ball',0,2,.05,'%','hear'],['v_sfxdryer','Hair dryer',0,2,.05,'%','k7'],['v_sfxbeep','Luggage bomb beeps',0,2,.05,'%','k6'],['v_sfxboom','Luggage bomb explosion',0,2,.05,'%','hear'],
    ['#','Ice Rink and Junkyard'],
    ['v_sfxcannon','Snowball cannon',0,2,.05,'%','hear'],['v_sfxblizzard','Blizzard',0,2,.05,'%','blz'],['vMag','Magnet pull',0,2,.05,'%','mag'],['v_magrel','Magnet release',0,2,.05,'%','hear'],['vTire','Tires',0,2,.05,'%','hear']]],
  ['Sound timing',[
    ['#','When each recording plays','Earlier skips the quiet start of a recording. Later makes it wait.'],
    ['t_sfxbrolly','Umbrella snap',-.5,1,.02,'+s','k4'],['t_sfxcloth','Clothes burst',-.5,1,.02,'+s','k3'],['t_sfxmeow','Cat meow',-.5,1,.02,'+s','k1'],['t_sfxswipe','Cat swipe',-.5,1,.02,'+s','k1'],['t_sfxboom','Luggage bomb explosion',-.5,1,.02,'+s','k6'],
    ['t_sfxexpl','Bomb explosion',-.5,1,.02,'+s','blast'],['t_sfxray','Shrink ray',-.5,1,.02,'+s','p2048'],['t_goldboom','Golden goal explosion',-.5,1,.02,'+s','goldgoal'],['t_sfxcannon','Snowball cannon',-.5,1,.02,'+s','can'],['t_magrel','Magnet release',-.5,1,.02,'+s','mag'],['t_voice','Countdown voice',-.5,1,.02,'+s','count'],['t_ann','Announcer',-.5,1,.02,'+s','hear']]]];
const ROWS=UI.flatMap(([tab,rows])=>rows.filter(r=>r[0]!='#').map(r=>({k:r[0],name:r[1],lo:r[2],hi:r[3],st:r[4],u:r[5],go:r[6]||'',note:r[7]||'',tab}))),ROW=Object.fromEntries(ROWS.map(r=>[r.k,r]));
const DEF={...TN},KEY='robo-tune';let mine={},orig=false;
const fit=(r,v)=>+cl(r.lo+Math.round((v-r.lo)/r.st)*r.st,r.lo,r.hi).toFixed(3),same=(a,b)=>Math.abs(a-b)<1e-6;
try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');for(const k in o)if(ROW[k]&&Number.isFinite(o[k])&&!same(o[k],DEF[k]))mine[k]=cl(o[k],ROW[k].lo,ROW[k].hi)}catch(e){}
const val=k=>mine[k]??DEF[k];
function say(r,v){if(r.u=='%')return Math.round(v*100)+'%';if(r.u=='s')return +v.toFixed(2)+' s';if(r.u=='+s')return same(v,0)?'As it is now':Math.abs(v).toFixed(2)+' s '+(v<0?'earlier':'later');return String(+v.toFixed(2))}
// put the numbers into the game. Anything already counting down is brought along, so a change shows at once
function use(k){const was=TN[k],v=orig?DEF[k]:val(k);if(was===v)return;TN[k]=v;const L=S.L;
  const t={catT:CAT,mistT:MIST,dryT:DRYER}[k];if(t){LUGT[t]=k=='catT'?v+4:v;if(L&&L.it)for(const q of L.it)if(q.k==t)q.t=Math.max(.1,q.t+v-was)}
  if(!L||mode=='client')return;
  if(L.v==3){if(/^s\d$/.test(k))L.lb=[],L.lh=[];if(k=='lugGap')L.ln=Math.min(L.ln,v);if(k=='flipG')L.fn=Math.min(L.fn,S.el+v)}
  if(L.v==1){if(k=='snapG')L.fn=Math.min(L.fn,S.el+v);if(k=='blzG')L.bn=Math.min(L.bn,S.el+v);if(k=='canG')L.cnn=Math.min(L.cnn,S.el+v)}
  if(L.v==2){if(k=='tireG')L.sn=Math.min(L.sn,S.el+v);if(k=='magG')L.mg.n=Math.min(L.mg.n,S.el+v)}}
const useAll=()=>ROWS.forEach(r=>use(r.k));useAll();
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(mine))}catch(e){}};
function put(k,v){const r=ROW[k];v=same(v,DEF[k])?DEF[k]:fit(r,v);if(same(v,DEF[k]))delete mine[k];else mine[k]=v;if(orig){orig=false;useAll()}else use(k);keep();paint()}

/* ----- trying things out ----- */
const local=()=>mode=='local'&&!endShown&&S.ph!='over',ready=()=>mode=='local'&&S.ph=='play'&&S.b.some(b=>!b.out&&b.d<=0);
let job=0;
// runs f in a match in arena lv (null: any), starting one without its entrances if needed
function inMatch(lv,f,clips=[]){const id=++job;if(!local()||(lv!=null&&S.lv!=lv)){const was=pref.lvl;if(lv!=null)pref.lvl=lv;startLocal();pref.lvl=was;S.intro=0;introEnd();S.c=.7}
  const t0=performance.now();const go=()=>{if(id!=job||mode!='local')return;const late=performance.now()-t0>6000;if(!late&&(!ready()||clips.some(c=>!mgGet(c)))){setTimeout(go,60);return}if(f&&S.ph=='play'){const ev=[];f(ev);fx(ev)}};go()}
const suit=(k,clips)=>()=>inMatch(3,ev=>{const L=S.L,c=L.cr.find(c=>c[2]>0)||L.cr[0],ln=L.ln,el=S.el,live=lugLive(k);L.it=L.it.filter(q=>!lugLive(q.k)&&q.k!=k);L.lb=[k];L.lh=[k];L.ln=live?0:9;S.el=Math.max(10,el);lugBurst(S,c,ev,true);S.el=el;L.lb=[];L.lh=[];L.ln=ln},clips);
const power=(k,clips)=>()=>inMatch(null,ev=>{const b=S.b.find(b=>!b.out&&b.d<=0);if(!b)return;if(k==SHRINK||k==FREEZE)S.p.forEach(p=>{p.sk=p.skd=p.fz=0});b.l=0;b.bc=null;S.cp={k,x:b.x,z:b.z,t:9};grab(S,b,[])},clips);
const arena=(lv,f,clips)=>()=>inMatch(lv,()=>f(S.L),clips);
const TRY={play:()=>inMatch(null),air:()=>inMatch(3),ice:()=>inMatch(1),
  k1:suit(CAT,['sfxmeow','sfxswipe']),k2:suit(BOWL),k3:suit(CLOTHES,['sfxcloth']),k4:suit(BROLLY,['sfxbrolly']),k5:suit(MIST),k6:suit(LBOMB,['sfxbeep','sfxboom']),k7:suit(DRYER,['sfxdryer']),k8:suit(PANTS),
  p4:power(WIDE),p8:power(FREEZE),p64:power(BOOST),p128:power(SHIELD),p1024:power(BOMB,['sfxexpl']),p2048:power(SHRINK,['sfxray']),
  gold:()=>inMatch(null,ev=>{S.b=[];drop(S,1);ev.push({k:'gold'})}),
  goldgoal:()=>inMatch(null,()=>{gbGet();gfx&&gfx.explode(0,0);boom()}),
  blast:()=>inMatch(null,()=>{const r=robotAt(S,1);S.p[1].stn=TN.bombStun;S.bx={n:(S.bx?S.bx.n:0)+1,s:1,x:r[0],z:r[1]}},['sfxexpl']),
  count:()=>inMatch(null,()=>{S.ph='count';S.c=3.4}),
  snap:arena(1,L=>{L.fn=S.el}),blz:arena(1,L=>{L.bz=0;L.bn=S.el},['sfxblizzard']),can:arena(1,L=>{L.ca=[-1,0,0];L.sb=null;L.cnn=S.el},['sfxcannon']),
  tire:arena(2,L=>{L.sn=S.el}),mag:arena(2,L=>{L.mg.on=0;L.mg.n=S.el},['magpull','magrel']),flip:arena(3,L=>{L.fn=S.el})};
const HEAR={vJing:endJingle,vCount:()=>sayCount(3),vAnn:()=>{annUntil=0;annPlay(1)},vLead:leadCheer,vHeart:()=>heart(3),vVox:()=>blip(0,false),
  vHit:()=>snd.hit(),vSmash:()=>snd.smash(),vPerf:()=>snd.perfect(),vBounce:()=>{snd.post();setTimeout(()=>trying(snd.spring),350)},vDrop:()=>snd.drop(),vGoal:()=>{snd.goal();setTimeout(()=>trying(snd.ouch),600)},v_goldboom:boom,vFire:()=>fireWhoosh(true),vDash:whoosh,vPow:()=>{snd.cap();setTimeout(()=>trying(snd.wide),450)},
  v_sfxray:rayBlast,v_sfxexpl:bombBoom,v_sfxbrolly:()=>lugSay(BROLLY),vPants:()=>lugSay(PANTS),vMist:()=>lugSay(MIST),vBowl:()=>{lugSay(BOWL);setTimeout(()=>trying(()=>lugSay(BOWL,1)),900)},v_sfxcannon:()=>clip('sfxcannon',1.25),v_sfxcloth:()=>lugSay(CLOTHES),v_sfxmeow:()=>lugSay(CAT),v_sfxswipe:()=>lugSay(CAT,1),v_sfxboom:()=>clip('sfxboom',1.2),v_magrel:magRelease,vTire:()=>{tireThud(.8);setTimeout(()=>trying(()=>withV('vTire',()=>{tone(170,.2,'sine',.26,62);tone(95,.14,'triangle',.14,48,.01)})),450)},t_ann:()=>{annUntil=0;annPlay(1)}};
function trying(f){const w=tone.try;tone.try=1;try{f()}finally{tone.try=w}}
function hear(k){wake();const music=k=='vJing'||k=='vCount';if(!(music?pref.vm:pref.vs))return tell('The game’s '+(music?'music':'sound effects')+' volume is at 0. Turn it up under Sound.');
  const id=k.startsWith('v_')&&/^v_(sfx|mag)/.test(k)?k.slice(2):null,t0=performance.now();const go=()=>{if(id&&!mgGet(id)&&performance.now()-t0<4000){setTimeout(go,60);return}trying(HEAR[k])};go()}

/* ----- the panel ----- */
const st=document.createElement('style');st.textContent=`
#tnB{background:#ffc51c;color:#1b1528}
#tn,#tnS{position:fixed;z-index:45;background:var(--paper);color:var(--ink);box-shadow:0 0 30px #000a}
#tn{display:flex;flex-direction:column;left:0;right:0;bottom:0;height:74%;border-radius:18px 18px 0 0;padding-bottom:env(safe-area-inset-bottom,0px)}
#tn .top{display:flex;align-items:center;gap:8px;padding:10px 12px 6px 16px}#tn .top h2{font-size:22px;flex:1}
#tn button,#tnS button{background:#1b152818;padding:6px 12px}
#tn button.on,#tnS .pri,#tn .pri{background:var(--plum);color:#fff}
#tnT{display:flex;gap:6px;overflow-x:auto;padding:4px 12px 8px;flex:none;scrollbar-width:none}#tnT::-webkit-scrollbar{display:none}#tnT button{flex:none}#tnT i{font-style:normal;margin-left:6px;font-size:13px}
#tnL{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:0 16px 12px;min-height:0}
#tnL h3{font-size:17px;font-weight:800;margin:18px 0 0}#tnL p,#tnX p{margin:2px 0 0;font-size:14px;opacity:.8}
.tnr{padding:10px 0;border-bottom:1px solid #1b152822}.tnr .h{display:flex;align-items:center;gap:8px;min-height:32px}.tnr .h b{flex:1}
.tnr .h output{font-variant-numeric:tabular-nums;font-weight:800;text-align:right}.tnr.ch .h output{color:#a90d54}
.tnr .c{display:flex;align-items:center;gap:8px;margin-top:4px}.tnr .c input{flex:1;height:44px;margin:0;accent-color:var(--plum);touch-action:pan-y}
.tnr .c button{flex:none;min-width:44px;font-size:18px;padding:6px 8px}.tnr .c .tgo{font:800 15px "Exo 2",system-ui,sans-serif;min-width:62px}
.tnr .rs{min-height:32px!important;font-size:13px;padding:2px 10px!important}
#tnF{display:flex;gap:8px;padding:8px 12px;border-top:1px solid #1b152833;flex:none}#tnF button{flex:1;padding:6px 4px;font-size:15px}#tnF .pri{flex:1.35}
#tnM{margin:0;padding:6px 16px;font-size:14px;background:var(--ink);color:var(--paper)}
#tnX{position:absolute;inset:0;background:var(--paper);border-radius:inherit;padding:16px;display:flex;flex-direction:column;gap:10px}#tnX textarea{flex:1;min-height:60px;font:600 15px/1.5 "Exo 2",system-ui,sans-serif;border:2px solid var(--ink);border-radius:12px;padding:10px;resize:none;background:#fff;color:var(--ink);user-select:text;-webkit-user-select:text}#tnX div{display:flex;gap:8px}#tnX div button{flex:1}
#tnS{top:max(6px,env(safe-area-inset-top,0px));left:0;right:0;margin:auto;width:min(460px,calc(100vw - 12px));border-radius:16px;padding:4px 12px 8px}#tnS .tnr{border:0;padding:4px 0}#tnS .f{display:flex;gap:8px}#tnS .f button{flex:1}
@media(min-width:700px){#tn{left:auto;top:0;height:auto;width:min(440px,56vw);border-radius:0}}
@media(max-height:500px){#tn .top{padding-block:4px 0}#tnT{padding-block:2px 4px}#tnF{padding-block:4px}#tnS .tnr .h{min-height:26px}}`;document.head.append(st);
const mk=(tag,o={},...kids)=>{const e=Object.assign(document.createElement(tag),o);e.append(...kids);return e},bt=(t,f,c='')=>mk('button',{type:'button',textContent:t,className:c,onclick:f});
const openB=bt('Tune',()=>open(true));openB.id='tnB';$('snd').before(openB);
let tab=0,pin=null,els={};
const box=mk('section',{id:'tn',hidden:true}),strip=mk('section',{id:'tnS',hidden:true});box.setAttribute('aria-label','Tuning panel');strip.setAttribute('aria-label','Trying one setting');
const tabs=mk('div',{id:'tnT'}),list=mk('div',{id:'tnL'}),msg=mk('p',{id:'tnM',hidden:true});msg.setAttribute('role','status');
const cmpB=bt('',()=>{orig=!orig;useAll();paint();tell(orig?'Playing with the original numbers. Yours are kept.':'Playing with your numbers.')}),rstB=bt('Reset all',()=>{if(!rstB.sure){rstB.sure=setTimeout(()=>{rstB.sure=0;paint()},3000);rstB.textContent='Tap again to reset';return}clearTimeout(rstB.sure);rstB.sure=0;mine={};orig=false;useAll();keep();paint();tell('Everything is back to the original numbers.')}),cpyB=bt('',copy,'pri');
box.append(mk('div',{className:'top'},mk('h2',{textContent:'Tuning'}),bt('Close',()=>open(false))),tabs,msg,list,mk('div',{id:'tnF'},cmpB,rstB,cpyB));document.body.append(box,strip);
let mt;function tell(t){clearTimeout(mt);msg.textContent=t;msg.hidden=false;mt=setTimeout(()=>msg.hidden=true,4500)}
function row(r,inStrip){const out=mk('output'),inp=mk('input',{type:'range',min:r.lo,max:r.hi,step:'any'}),rs=bt('Reset',()=>put(r.k,DEF[r.k]),'rs');inp.setAttribute('aria-label',r.name);
  inp.oninput=()=>{const d=DEF[r.k],v=+inp.value;put(r.k,Math.abs(v-d)<(r.hi-r.lo)*.012?d:v)};
  const nudge=n=>()=>{const v=val(r.k),x=(v-r.lo)/r.st,q=n>0?Math.floor(x+1e-6)+1:Math.ceil(x-1e-6)-1,w=cl(r.lo+q*r.st,r.lo,r.hi),d=DEF[r.k];put(r.k,(d-v)*(d-w)<0?d:w)},a=bt('−',nudge(-1)),b=bt('+',nudge(1));a.setAttribute('aria-label',r.name+': less');b.setAttribute('aria-label',r.name+': more');
  const c=mk('div',{className:'c'},a,inp,b);if(r.go&&!inStrip){const hr=r.go=='hear',g=bt(hr?'Hear':r.go=='play'||r.go=='air'||r.go=='ice'?'Play':'Try',()=>hr?hear(r.k):tryIt(r),'tgo');g.setAttribute('aria-label',g.textContent+': '+r.name);c.append(g)}
  const e=mk('div',{className:'tnr'},mk('div',{className:'h'},mk('b',{textContent:r.name}),rs,out),c);if(r.note&&!inStrip)e.append(mk('p',{textContent:r.note}));
  (els[r.k]||(els[r.k]=[])).push({e,out,inp,rs});return e}
function fill(){els={};tabs.replaceChildren(...UI.map(([t],i)=>{const b=bt(t,()=>{tab=i;fill();list.scrollTop=0;tabs.children[i].scrollIntoView({block:'nearest',inline:'center'})},i==tab?'on':'');b.setAttribute('aria-pressed',i==tab);return b}));
  list.replaceChildren(...UI[tab][1].map(r=>r[0]=='#'?mk('div',{},mk('h3',{textContent:r[1]}),...(r[2]?[mk('p',{textContent:r[2]})]:[])):row(ROW[r[0]])));paint()}
function paint(){for(const k in els)for(const{e,out,inp,rs}of els[k]){const r=ROW[k],v=val(k),ch=k in mine;e.classList.toggle('ch',ch);rs.style.visibility=ch?'':'hidden';out.textContent=say(r,v);if(document.activeElement!=inp||Math.abs(+inp.value-v)>r.st)inp.value=v;inp.setAttribute('aria-valuetext',say(r,v))}
  const n=Object.keys(mine).length;openB.textContent=n?'Tune '+n:'Tune';cpyB.textContent=n?'Copy '+n+(n==1?' change':' changes'):'Copy changes';cpyB.disabled=rstB.disabled=cmpB.disabled=!n;for(const b of[cpyB,rstB,cmpB])b.style.opacity=n?'':'.45';cmpB.textContent=orig?'Use mine':'Use original';if(!rstB.sure)rstB.textContent='Reset all';
  [...tabs.children].forEach((b,i)=>{const m=ROWS.filter(r=>r.tab==UI[i][0]&&r.k in mine).length;b.replaceChildren(UI[i][0],...(m?[mk('i',{textContent:m})]:[]))})}
// a match on this screen waits while the panel is open
function hold(on){if(mode=='local'&&!endShown&&S.ph!='over')paused=on||!$('pPause').hidden}
function open(on){job++;pin=null;strip.hidden=true;box.hidden=!on;if(on){wake();hold(true);fill();if(mode=='client')tell('The host’s numbers run this match, so yours won’t change much here.')}else hold(false)}
function tryIt(r){if(net)return tell('Leave the online match first. Trying things works in a match on this screen.');wake();box.hidden=true;if(!$('pPause').hidden)show(null);paused=false;pin=r;els={};
  const again=r.go!='play'&&r.go!='air'&&r.go!='ice';strip.replaceChildren(row(r,true),mk('div',{className:'f'},...(again?[bt('Try again',()=>TRY[r.go](),'pri')]:[]),bt('See all',()=>open(true)),bt('Hide',()=>{job++;pin=null;strip.hidden=true})));strip.hidden=false;paint();TRY[r.go]()}
function report(){const out=['Robo Rally numbers, version '+VERSION];for(const[t]of UI){const a=ROWS.filter(r=>r.tab==t&&r.k in mine);if(a.length)out.push('',t,...a.map(r=>'- '+r.name+': '+say(r,mine[r.k])+(r.u=='+s'?'':' (was '+say(r,DEF[r.k])+')')))}return out.join('\n')}
async function copy(){const ta=mk('textarea',{readOnly:true,value:report()}),p=mk('p',{textContent:' '}),x=mk('div',{id:'tnX'});p.setAttribute('role','status');
  const go=async()=>{let ok=false;try{await navigator.clipboard.writeText(ta.value);ok=true}catch(e){ta.focus();ta.select();ta.setSelectionRange(0,ta.value.length);try{ok=document.execCommand('copy')}catch(e){}}p.textContent=ok?'Copied. Paste it in the chat.':'Your browser blocked copying. Press and hold the text above, then choose Copy.'};
  const d=document.createElement('div');d.append(bt('Copy again',go),bt('Back',()=>x.remove(),'pri'));x.append(ta,p,d);box.append(x);await go()}
// taps and keys on the panel stay out of the game
for(const e of[box,strip])for(const t of['pointerdown','touchstart','touchmove','keydown'])e.addEventListener(t,ev=>{if(t=='pointerdown')wake();if(ev.key!='Escape')ev.stopPropagation()},{passive:true});
addEventListener('keydown',e=>{if(e.key=='Escape'&&!box.hidden)open(false)});
$('ver').textContent='Version '+VERSION+' (test build)';paint();
}
