// let go of the winner close-up: back to the normal view
function unhold(){$('winfx').hidden=true;$('seeR').hidden=true;if(gfx){gfx.focus(null);gfx.calm()}}
function show(id){$('ver').hidden=id!='pMenu';if(id!='pEnd')unhold();for(const p of['pMenu','pRoom','pEnd','pPause','pPow','pSet','pRules','pHow','pSetup','pChar'])$(p).hidden=p!=id;if(id=='pMenu')$('optHere').append($('opts'));if(id=='pRoom')$('optNet').append($('opts'));$('panel').hidden=!id;document.querySelector('main').classList.toggle('menu',!!id);document.body.classList.toggle('inplay',!id&&mode!='demo');$('pause').hidden=!(mode=='local'&&!id)&&!((mode=='host'||mode=='client')&&!id);$('pause').textContent=mode=='local'?'Pause':'Leave';if(id)$('panel').scrollTop=0;pads();gfx&&gfx.place()}
const SEGS=[];const seg=(id,opts,get,set)=>{const d=$(id);d.innerHTML=opts.map((o,i)=>`<button data-i="${i}">${o}</button>`).join('');const up=()=>[...d.children].forEach((b,i)=>b.setAttribute('aria-pressed',i==get()));d.onclick=e=>{const b=e.target.closest('button');if(b){set(+b.dataset.i);up();save()}};up();SEGS.push(up);return up};
seg('np',[1,2,3,4],()=>pref.np-1,i=>{pref.np=i+1;keys()});keys();
// changing an option updates the preview match at once, and the lobby's friends too
const setupN=()=>{const e=document.getElementById('setupN');if(e)e.textContent=LV[pref.lv][0]+' CPUs · '+SPEED[pref.sv][0]+' balls'};
const live=()=>{save();setupN();if(mode=='demo'||(net&&mode=='host'&&(net.st=='lobby'||net.st=='arena'))){const q=rules(S.len),was=S.tp;for(const k in q)S[k]=q[k];if(mode=='demo')S.len=S.goal=S.lm=S.t=0;if(S.tp!=was)S.sc=[0,0,0,0]}if(net)lobby();send(true)};
seg('lv',LV.map(l=>l[0]),()=>pref.lv,i=>{pref.lv=i;setupN()});setupN();
const LVT=['The classic steel deck.','Slippery slides, snowball cannons, and blizzards.','Tire bumpers that bounce balls at wild angles and move around, and a magnet that grabs balls.','Baggage belts that push balls sideways, and rolling luggage that bursts open. Now and then a cat, a bomb or a bowling ball gets out.'];
const lvlUp=()=>$('lvlT').textContent=LVT[pref.lvl|0];seg('lvl',ARENA,()=>pref.lvl|0,i=>{pref.lvl=i;lvlUp();live()});lvlUp();
seg('sv',SPEED.map(v=>v[0]),()=>pref.sv,i=>{pref.sv=i;live()});seg('ru',RAMP.map(v=>v[0]),()=>pref.ru,i=>{pref.ru=i;live()});seg('dr',DROPS.map(v=>v[0]),()=>pref.dr,i=>{pref.dr=i;live()});
if(pref.mx>5)pref.mx=5;
seg('mx',[1,2,3,4,5],()=>pref.mx-1,i=>{pref.mx=i+1;live()});
const mateUp=()=>$('mateBox').hidden=!pref.tm;
seg('tm',['Free for all','2 vs 2'],()=>pref.tm,i=>{pref.tm=i;mateUp();live()});seg('mate',['Red','Yellow','Green'],()=>pref.mate-1,i=>{pref.mate=i+1;live()});mateUp();
const swUp=()=>{for(const b of document.querySelectorAll('.sw[data-o]'))b.setAttribute('aria-checked',!!(pref.op&b.dataset.o));const n=[1,4,8,16,64,128,256,1024,2048].filter(q=>pref.op&q).length;$('powN').textContent=n?n+' of 9 on':'Off'};
for(const b of document.querySelectorAll('.sw[data-o]'))b.onclick=()=>{pref.op^=+b.dataset.o;swUp();live()};
let pfUp;{const up=pfUp=()=>{$('pf').value=pref.pf;$('pfN').textContent=PF[pref.pf][0];$('pf').style.setProperty('--p',`calc(13px + (100% - 26px) * ${pref.pf/4})`)};$('pf').oninput=()=>{pref.pf=+$('pf').value;up();live()};up()}
// the rules a TV match's first phone can change: each key with its smallest and largest value
const RK={sv:[0,3],dr:[0,DROPS.length-1],op:[0,1023],tm:[0,1],end:[0,3],mate:[1,3],mx:[1,5],pts:[1,10],ru:[0,2],spl:[2,3],pf:[0,4],ko:[30,60],tl:[30,180],lv:[0,3],lvl:[0,3]};
const rlOf=()=>{const o={};for(const k in RK)o[k]=pref[k]|0;return o};
const rlSet=o=>{if(!o||typeof o!='object')return;for(const k in RK){const v=Number(o[k]);if(Number.isInteger(v))pref[k]=cl(v,RK[k][0],RK[k][1])}};
function prefUI(){SEGS.forEach(f=>f());lvlUp();swUp();mateUp();endUp();pfUp();setupN()}
const CAPS=1|4|8|16|64|128|256|1024|2048;$('allOn').onclick=()=>{pref.op|=CAPS;swUp();live()};$('allOff').onclick=()=>{pref.op&=~CAPS;swUp();live()};swUp();
$('powBtn').onclick=()=>show('pPow');$('setBtn').onclick=$('setBtn2').onclick=()=>show('pSet');$('setupBtn').onclick=()=>show('pSetup');$('setDone').onclick=$('rulesDone').onclick=$('howDone').onclick=$('setupDone').onclick=()=>net&&net.pad?cfg(null):show(net?'pRoom':mode=='local'&&paused?'pPause':'pMenu');// in an online or TV lobby only the host changes the rules; everyone else sees the host's choices
$('rulesBtn').onclick=$('rulesBtn2').onclick=$('rulesBtn3').onclick=()=>{const ro=mode=='client';$('rulesP').textContent=ro?'The host picks the rules for this match.':'Turn rules on or off.';for(const b of $('pRules').querySelectorAll('.sw[data-o]')){b.disabled=ro;b.setAttribute('aria-checked',!!((ro?S.op:pref.op)&b.dataset.o))}show('pRules')};$('howBtn').onclick=$('howBtn2').onclick=$('howBtn3').onclick=()=>show('pHow');
// graphics: High has everything; Low drops shadows, renders at normal resolution and hides the factory extras
seg('gq',['High','Low'],()=>pref.gq?1:0,i=>{pref.gq=i;gfx&&gfx.quality(i);gqMsg()});const gqMsg=()=>$('gqMsg').textContent=pref.gq?'Low: no shadows, lower resolution, and no cranes, drones or welder. Best for older laptops and phones.':'High: shadows, full detail and the whole living factory.';gqMsg();gfx&&gfx.quality(pref.gq|0);$('powDone').onclick=()=>net&&net.pad?cfg(null):show(net?'pRoom':'pMenu');
const endUp=()=>{const L=pref.end==3;$('ptsBox').hidden=pref.end==0||L;$('timeBox').hidden=pref.end==1;$('tl').value=L?pref.ko:pref.tl;$('tlab').textContent=L?'Last place knocked out every':'Time limit';$('tl').step=L?15:30;
  $('tLess').setAttribute('aria-label',L?'15 seconds less':'30 seconds less');$('tMore').setAttribute('aria-label',L?'15 seconds more':'30 seconds more');$('pts').value=pref.pts;$('ptsU').textContent=pref.pts==1?'point':'points';$('tLess').disabled=L?pref.ko<=30:pref.tl<=30;$('tMore').disabled=L?pref.ko>=60:pref.tl>=180;$('pLess').disabled=pref.pts<=1;$('pMore').disabled=pref.pts>=10};
seg('endBy',['Time','Points','Either','Last standing'],()=>pref.end,i=>{pref.end=i;endUp();live()});
const setT=v=>{if(pref.end==3)pref.ko=cl(Math.round((+v||45)/15)*15,30,60);else pref.tl=half30(v);endUp();live()},setP=v=>{pref.pts=cl(Math.round(+v)||5,1,10);endUp();live()};
$('tLess').onclick=()=>setT(pref.end==3?pref.ko-15:pref.tl-30);$('tMore').onclick=()=>setT(pref.end==3?pref.ko+15:pref.tl+30);$('pLess').onclick=()=>setP(pref.pts-1);$('pMore').onclick=()=>setP(pref.pts+1);
$('tl').onchange=e=>setT(e.target.value);$('pts').onchange=e=>setP(e.target.value);endUp();
$('tabs').onclick=e=>{const t=e.target.dataset.t;if(!t)return;[...$('tabs').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.t==t));$('tHere').hidden=t!='here';$('tTv').hidden=t!='tv';$('tNet').hidden=t!='net'};
