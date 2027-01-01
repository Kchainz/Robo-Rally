/* ---------- controls ---------- */
const KEYS=[['ArrowLeft','ArrowRight','Space','ShiftRight'],['KeyA','KeyD','KeyW','KeyS'],['KeyT','KeyG','KeyH','KeyF'],['KeyI','KeyK','KeyL','KeyJ']];
// controller buttons (standard layout): 0 A, 1 B, 2 X, 3 Y, 4 LB, 5 RB, 6 LT, 7 RT, 8 Back, 9 Start, 10/11 sticks, 12-15 d-pad up, down, left, right
const BN=['A','B','X','Y','LB','RB','LT','RT','Back','Start','L stick','R stick','D-pad ↑','D-pad ↓','D-pad ←','D-pad →','Home'];
const padDef=s=>s>1?{pad:-1,n:[12],p:[13],h:[0,1,2,7]}:{pad:-1,n:[14],p:[15],h:[0,1,2,7]};
// saved controls: kb[s] = [minus, plus, hit, dash] key codes, gp[s] = which controller and its buttons
{const okK=a=>Array.isArray(a)&&a.length==4&&a.every(c=>typeof c=='string'&&c.length<30),okB=a=>Array.isArray(a)&&a.length&&a.every(b=>Number.isInteger(b)&&b>=0&&b<32);
 // older saves had no Dash key: add the default one unless another player already uses it
 if(pref.kbv==2&&Array.isArray(pref.kb)&&pref.kb.length==4&&pref.kb.every(k=>Array.isArray(k)&&k.length==3)){const all=pref.kb.flat();pref.kb.forEach((k,s)=>k.push(all.includes(KEYS[s][3])?'':KEYS[s][3]));pref.kbv=3}
 if(pref.kbv!=3||!Array.isArray(pref.kb)||pref.kb.length!=4||!pref.kb.every(okK))pref.kb=KEYS.map(k=>[...k]);pref.kbv=3;
 if(!Array.isArray(pref.gp)||pref.gp.length!=4)pref.gp=[0,1,2,3].map(padDef);
 pref.gp=pref.gp.map((g,s)=>g&&Number.isInteger(g.pad)&&g.pad>=-2&&g.pad<4&&okB(g.n)&&okB(g.p)&&okB(g.h)?g:padDef(s))}
const KN={ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Space:'Space',Enter:'Enter',Backspace:'Bksp',Tab:'Tab',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',Backslash:'\\',BracketLeft:'[',BracketRight:']',Minus:'-',Equal:'=',Backquote:'`',CapsLock:'Caps',ContextMenu:'Menu'};
const keyName=c=>!c?'—':KN[c]||c.replace(/^Key|^Digit/,'').replace(/^Numpad/,'Num ').replace(/^(Shift|Control|Alt|Meta)(Left|Right)$/,(_,a,b)=>(b=='Left'?'L ':'R ')+({Control:'Ctrl',Meta:'Cmd'}[a]||a));
const btnName=a=>a.map(b=>BN[b]||'Button '+b).join(' ');
const down=new Set,press=new Set,touch=[0,1,2,3].map(()=>({n:0,p:0,h:0,c:0,m:0}));let padHeld={},padStart={};
const localSeats=()=>mode=='local'?[0,1,2,3].slice(0,pref.np):mode=='host'?(net&&net.tv?[0,1,2,3].filter(s=>net.seat[s]):[0]):mode=='client'?[view]:[];
const typing=e=>/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||'');
// keys in use by the players on this screen
const active=()=>{const n=mode=='local'?pref.np:1;return pref.kb.slice(0,n)};
const keySets=s=>[localSeats().length<=1?pref.kb[0]:pref.kb[s]];
const bound=c=>active().some(k=>k.includes(c));
let wantKey=null; // the control waiting for a new key or button
addEventListener('keydown',e=>{if(wantKey){e.preventDefault();e.stopImmediatePropagation();if(e.code=='Escape')endGrab();else if(wantKey.t=='k'&&!e.repeat)setKey(wantKey.s,wantKey.a,e.code);return}
  if(typing(e))return;const playing=mode!='demo'&&!endShown&&S.ph!='over'&&$('pRoom').hidden&&!paused;
  if((e.code=='Escape'||(e.code=='KeyP'&&!(playing&&bound('KeyP'))))&&mode=='local'&&!endShown){setPause(!paused);e.preventDefault();return}
  if(!playing||(e.ctrlKey||e.metaKey)&&!bound(e.code))return;if(!e.repeat)press.add(e.code);down.add(e.code);if(bound(e.code)||/Arrow|Space/.test(e.code))e.preventDefault()},true);
addEventListener('keyup',e=>down.delete(e.code));
// key test on the controls screen: a key lights up while it is held
const keyTest=(e,on)=>{if($('pSet').hidden||wantKey)return;for(const b of $('keys').querySelectorAll('button[data-t="k"]'))if(pref.kb[b.dataset.s][b.dataset.a]==e.code)b.classList.toggle('held',on)};
addEventListener('keydown',e=>keyTest(e,true));addEventListener('keyup',e=>keyTest(e,false));addEventListener('blur',()=>{for(const b of document.querySelectorAll('#keys .held'))b.classList.remove('held')});
addEventListener('blur',()=>{down.clear();touch.forEach(t=>t.n=t.p=t.c=t.m=0);if(mode=='local'&&S.ph!='over')setPause(true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode=='local'&&S.ph!='over')setPause(true)});
const allPads=()=>{try{return[...navigator.getGamepads()].filter(g=>g&&g.connected).sort((a,b)=>a.index-b.index)}catch(e){return[]}};
// which controller drives seat s: a chosen one, or the next free one when set to automatic
// controllers are matched by their slot number, and on automatic a player keeps the controller they had while it stays plugged in,
// so plugging in or pulling out another controller never moves anyone's
const padOf=[null,null,null,null];
function padFor(s,gp){const me=localSeats(),solo=me.length<=1,c=pref.gp[solo?0:s].pad,at=i=>gp.find(g=>g.index===i)||null;
  if(c==-2)return null;if(c>=0)return at(c);
  const kept=at(padOf[s]);if(kept)return kept;
  const taken=new Set(me.filter(i=>i!=s).map(i=>pref.gp[solo?0:i].pad>=0?pref.gp[i].pad:padOf[i]).filter(p=>p!=null&&at(p)));
  const f=gp.find(g=>!taken.has(g.index))||null;padOf[s]=f?f.index:null;return f}
// returns {m,h} in seat coordinates (minus = screen left / up on a shared screen)
const lastDir=[1,1,1,1];
function read(s){const me=localSeats(),flip=mode=='client'?SG[s]:1;let n=0,p=0,h=0,c=0,d=0,dk=0;
  for(const k of keySets(s)){n|=down.has(k[0]);p|=down.has(k[1]);h|=press.has(k[2]);c|=down.has(k[2]);dk|=!!k[3]&&press.has(k[3])}
  const t=touch[s];n|=t.n;p|=t.p;h|=t.h;t.h=0;c|=t.c;let m=t.m?t.m:p-n;if(t.dz){d=t.dz;t.dz=0}
  const g=padFor(s,allPads());
  if(g){const solo=me.length<=1,side=!solo&&s>1,cfg=pref.gp[solo?0:s],a=side?g.axes[1]:g.axes[0],b=x=>g.buttons[x]&&g.buttons[x].pressed,any=l=>l.some(b);
    // stick: a small dead zone, then a gentle curve from a crawl up to full speed
    const A=Math.abs(a||0);let v=A>.15?Math.sign(a)*((A-.15)/.85)**1.25:0;if(any(cfg.n))v=-1;if(any(cfg.p))v=1;if(v)m=v;
    const id=g.index+':'+s,hb=any(cfg.h);if(hb&&!padHeld[id])h=1;if(hb)c=1;padHeld[id]=hb;
    const lb=b(4),rb=b(5);if(lb&&!padHeld[id+'L'])d=-1;if(rb&&!padHeld[id+'R'])d=1;padHeld[id+'L']=lb;padHeld[id+'R']=rb}
  if(m)lastDir[s]=Math.sign(m);if(dk&&!d)d=Math.sign(m)||lastDir[s];
  return{m:m*flip,h,c,d:d*flip}}
// Start on any controller pauses a same-screen match
function padPause(){let st=false;for(const g of allPads())st=st||!!(g.buttons[9]&&g.buttons[9].pressed);if(st&&!padStart.on&&mode=='local'&&!endShown&&!wantKey)setPause(!paused);padStart.on=st}
// change a key; if another player had it, they get this one's old key so nothing is left doubled up
function setKey(s,a,code){const old=pref.kb[s][a];for(const k of pref.kb)for(let i=0;i<4;i++)if(k[i]==code)k[i]=old;pref.kb[s][a]=code;save();endGrab()}
function setBtn(s,a,b){const g=pref.gp[s],old=g[a];for(const o of['n','p','h'])if(o!=a&&g[o].includes(b))g[o]=g[o].filter(x=>x!=b).concat(g[o].length==1?old:[]);g[a]=[b];save();endGrab()}
function endGrab(){if(wantKey&&wantKey.raf)cancelAnimationFrame(wantKey.raf);const g=wantKey;wantKey=null;keys();if(g){const el=$('keys').querySelector(`[data-s="${g.s}"][data-a="${g.a}"][data-t="${g.t}"]`);el&&el.focus()}}
function startGrab(s,a,t){endGrab();wantKey={s,a,t};
  if(t=='g'){const g0=pref.gp[s].pad>=0?allPads().find(g=>g.index==pref.gp[s].pad)||null:null,base=new Map(allPads().map(g=>[g.index,g.buttons.map(b=>b.pressed)])),until=performance.now()+8000;
    const poll=()=>{if(!wantKey)return;for(const g of allPads()){if(g0&&g!=g0)continue;const was=base.get(g.index)||[];const i=g.buttons.findIndex((b,j)=>b.pressed&&!was[j]&&![3,4,5,9].includes(j));if(i>=0)return setBtn(s,a,i);base.set(g.index,g.buttons.map(b=>b.pressed))}
      if(performance.now()>until)return endGrab();wantKey.raf=requestAnimationFrame(poll)};wantKey.raf=requestAnimationFrame(poll)}
  keys()}
const DIRS=s=>s>1?['Up','Down']:['Left','Right'];
function keys(){const n=pref.np,gp=allPads(),w=(s,a,t)=>wantKey&&wantKey.s==s&&wantKey.a==a&&wantKey.t==t;
  const opt=(v,l,cur)=>`<option value="${v}"${cur==v?' selected':''}>${l}</option>`;
  $('keys').innerHTML=Array.from({length:n},(_,s)=>{const d=n==1?['Left','Right']:DIRS(s),g=pref.gp[s],ga=['n','p','h'],kl=[d[0],d[1],'Hit','Dash'];
    const kb=[0,2,1,3].map(a=>`<button class="bd${w(s,a,'k')?' wait':''}" data-s="${s}" data-a="${a}" data-t="k" aria-label="Player ${s+1} ${kl[a]} key: ${keyName(pref.kb[s][a])}. Click to change">${w(s,a,'k')?'Press a key':keyName(pref.kb[s][a])}</button>`).join('');
    const pb=['n','h','p'].map(a=>`<button class="bd pad${w(s,a,'g')?' wait':''}" data-s="${s}" data-a="${a}" data-t="g" aria-label="Player ${s+1} ${kl[ga.indexOf(a)]} controller button: ${btnName(g[a])}. Click to change"${g.pad==-2?' disabled':''}>${w(s,a,'g')?'Press button':btnName(g[a])}</button>`).join('');
    const sel=`<select data-s="${s}" aria-label="Player ${s+1} controller">${opt(-1,'Controller: automatic',g.pad)}${opt(-2,'No controller',g.pad)}${[0,1,2,3].map(i=>opt(i,'Controller '+(i+1)+(gp.some(q=>q.index==i)?'':' (not connected)'),g.pad)).join('')}</select>`;
    const extra='';
    return`<div class="row"><i class="dot" style="background:${COL[s]}"></i><div class="kb"><b style="grid-column:1/-1">Player ${s+1}${extra}</b><span></span>${[0,2,1,3].map(a=>`<small>${kl[a]}</small>`).join('')}<span class="lbl">Keys</span>${kb}<span class="lbl">Pad</span>${pb}<span class="fix">LB / RB</span><span></span>${sel}</div></div>`}).join('');
  const c=gp.length,tip=' Key test: press keys here and each lights up green while held. If one stays dark while other players hold theirs, your keyboard can’t read that mix, so pick another key.';$('padMsg').textContent=(c?`${c} controller${c>1?'s':''} connected. Stick or d-pad moves, LB and RB dash left and right, Y taunts, Start pauses. In menus the d-pad moves, A picks and B goes back.`:'Plug in a controller and press any button to use it.')+tip}
$('keys').addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(!b)return;const s=+b.dataset.s,t=b.dataset.t,a=t=='k'?+b.dataset.a:b.dataset.a;if(wantKey&&wantKey.s==s&&wantKey.a==a&&wantKey.t==t)return endGrab();startGrab(s,a,t)});
$('keys').addEventListener('change',e=>{const q=e.target.closest('select');if(!q)return;const s=+q.dataset.s,v=+q.value;if(v>=0)for(const g of pref.gp)if(g.pad==v)g.pad=-1;pref.gp[s].pad=v;save();keys()});
$('kReset').onclick=()=>{endGrab();pref.kb=KEYS.map(k=>[...k]);pref.gp=[0,1,2,3].map(padDef);save();keys()};
addEventListener('gamepadconnected',()=>keys());
// a controller pulled out mid-match pauses the game
addEventListener('gamepaddisconnected',e=>{keys();for(let s=0;s<4;s++)if(padOf[s]===e.gamepad.index)padOf[s]=null;if(mode=='local'&&S.ph!='over'&&!paused&&!endShown)setPause(true)});
// rumble on the controller a player is using
function rumble(s,str,ms){try{const g=padFor(s,allPads()),v=g&&g.vibrationActuator;if(v&&v.playEffect)v.playEffect('dual-rumble',{duration:ms,strongMagnitude:str,weakMagnitude:Math.min(1,str*1.4)}).catch(()=>{})}catch(e){}}
