const clean=(v,d='Player')=>(typeof v=='string'?v.replace(/[\p{C}]/gu,'').trim().slice(0,12):'')||d;
const nick=()=>clean(pref.nick);const r3=v=>Math.round(v*1000)/1000,num=v=>Number.isFinite(v)?v:0;
$('nick').value=pref.nick;$('nick').oninput=e=>{pref.nick=e.target.value;save()};
const netFail=m=>{$('netOn').hidden=$('tvOn').hidden=true;$('netMsg').textContent=$('tvMsg').textContent=m;for(const t of['tv','net'])$('tabs').querySelector(`[data-t=${t}]`).classList.add('off');if(wanted){wanted='';$('tabs').querySelector('[data-t=tv]').click();flash('Can’t connect here. Try Chrome or Safari',8000)}};
const NOROOM='Can’t connect here. Open the game link in Chrome or Safari, signed in to claude.ai. Friends need the owner to share the game with them.';
// a scanned code opens the page at #join-abcd
let PAGE='https://claude.ai/artifact/Nj6tWEyKjnxMSALtSdzA9z';let wanted='';
const fromHash=()=>{const m=/^#join-([a-z]{4})$/i.exec(location.hash);if(!m||net)return;wanted=m[1].toUpperCase();if(room){const c=wanted;wanted='';join(c)}else flash('Joining match '+wanted+'…',0)};
addEventListener('hashchange',fromHash);
async function initNet(){try{room=window.claude&&window.claude.use?await window.claude.use('room'):null}catch(e){}
  if(!room&&window.Peer&&!window.claude){room=peerRoom();PAGE=location.origin+location.pathname;$('gamesH').hidden=$('games').hidden=true}
  if(!room)return netFail(NOROOM);
  $('netOn').hidden=$('tvOn').hidden=false;$('netMsg').textContent=room.p2p?'Everyone plays on their own screen. One person hosts, and friends scan the QR code or type the four-letter code.':'Everyone plays on their own screen. One person hosts, and friends scan the code or pick the match.';$('tvMsg').textContent='';if(wanted){const c=wanted;wanted='';join(c)}
  room.onPeers(({peers})=>listGames(peers),()=>{room=null;netFail(NOROOM);if(net)dropped('Connection lost')})}
let gamesKey='';
function listGames(peers){const L=$('games'),a=peers.filter(p=>!p.sameTab&&p.presence.open&&/^[A-Z]{4}$/.test(p.presence.open.code)),k=JSON.stringify(a.map(p=>p.presence.open));if(k==gamesKey)return;gamesKey=k;
  const rows=()=>a.map(p=>{const o=p.presence.open,d=document.createElement('div');d.className='row';const t=document.createElement('span');t.textContent=(o.tv?'TV match '+o.code:clean(o.name)+'’s match')+', '+cl(num(o.n)|0,0,4)+' of 4';const b=document.createElement('button');b.className='alt';b.style.width='auto';b.textContent='Join';b.onclick=()=>join(o.code);d.append(t,b);return d});
  $('openTop').hidden=!a.length;$('openTop').lastElementChild.replaceChildren(...rows());
  if(a.length)L.replaceChildren(...rows());else L.textContent='None yet. Host one, and friends on this page will see it here.'}
const busy=v=>{for(const b of $('netOn').querySelectorAll('button'))b.disabled=v};
async function enter(code){busy(true);flash('Connecting to match '+code+'…',0);try{const r=await room.join('bb-'+code.toLowerCase(),m=>flash(m,0));flash('');return r}catch(e){flash(room.p2p&&e&&e.message?e.message:'Could not open that match. Try again.',9000);return null}finally{busy(false)}}
async function hostNet(tv){const A='BCDFGHJKLMNPRSTVWXZ',code=Array.from({length:4},()=>A[Math.random()*A.length|0]).join(''),r=await enter(code);if(!r)return;
  mode='host';view=0;net={tv,r,code,seat:[null,null,null,null],nm:[],hs:{},gs:{},st:'lobby',ver:0,last:0};fresh();S.ph='over';endShown=true;
  r.onPeers(hostPeers,()=>dropped('Connection lost'));hostPeers({peers:r.peers()});lobby();drawQR()}
$('leave').onclick=()=>leave();
$('host').onclick=()=>hostNet(false);$('tvHost').onclick=()=>hostNet(true);
$('fs').onclick=()=>{const e=document.documentElement;try{(document.fullscreenElement?document.exitFullscreen():e.requestFullscreen()).catch(()=>flash('Full screen isn’t available here'))}catch(_){flash('Full screen isn’t available here')}};
function drawQR(){const put=()=>{if(!net||mode!='host')return;const q=qrcode(0,'M');q.addData(PAGE+'#join-'+net.code.toLowerCase());q.make();const n=q.getModuleCount(),w=n+8;let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+4} ${y+4}h1v1h-1z`;
    $('qr').innerHTML=`<svg viewBox="0 0 ${w} ${w}" role="img" aria-label="QR code to join this match" shape-rendering="crispEdges"><path fill="#1b1528" d="${d}"/></svg>`;fitCard()};
  $('qr').replaceChildren();if(window.qrcode)return put();const e=document.createElement('script');e.src='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';e.onload=put;document.head.append(e)}
function hostPeers({peers}){if(!net||mode!='host')return;const ids=new Set(peers.map(p=>p.peer));
  const first=net.tv?0:1;for(let s=first;s<4;s++)if(net.seat[s]&&!ids.has(net.seat[s])){flash((net.nm[s]||'A player')+' left');net.seat[s]=null;if(net.cc)net.cc[s]=null;if(net.rc)net.rc[s]=0}
  for(const p of peers){if(p.sameTab||p.kind!='viewer'||p.presence.pl!==1)continue;let s=net.seat.indexOf(p.peer);
    if(s<0){s=[0,1,2,3].find(i=>i>=first&&!net.seat[i]);if(s==null)continue;net.gs[p.peer]=num(p.presence.go);net.seat[s]=p.peer;net.hs[p.peer]=num((p.presence.i||{}).h);flash(clean(p.presence.name,CN[s])+' joined')}
    net.nm[s]=clean(p.presence.name,net.tv?CN[s]:'Player');net['p'+s]=p;net.cc=net.cc||[];net.rc=net.rc||[];if(!net.tv){const pc=p.presence.ch;net.cc[s]=Number.isInteger(pc)&&pc>=0&&pc<4?pc:null;net.rc[s]=net.st=='chars'&&p.presence.rd===1?1:0}}
  names=[0,1,2,3].map(s=>s<first?nick():net.seat[s]?net.nm[s]:'CPU');
  // the first player in can start the match, or the next one, from their phone
  const lead=net.tv&&net.seat.find(Boolean),lp=lead&&peers.find(p=>p.peer==lead);if(lp){const rl=lp.presence.rl;if(rl&&net.st=='lobby'){const j=JSON.stringify(rl);if(j!=net.rlj){net.rlj=j;rlSet(rl);prefUI();live()}}const lb=num(lp.presence.lb)|0;net.lbs=net.lbs||{};if(lb>(net.lbs[lead]|0)){net.lbs[lead]=lb;if(net.st=='play'&&S.ph=='over'){$('chg').onclick();return}}const g=num(lp.presence.go);if(g!=net.gs[lead]){net.gs[lead]=g;if(net.st=='lobby'){lobby();return netChars()}if(net.st=='play'&&S.ph=='over'){lobby();return startNet()}}}
  lobby();send(true)}
function lobby(){if(!net)return;const n=(net.tv?0:1)+net.seat.filter(Boolean).length;$('card').hidden=mode!='host'||net.st!='lobby';$('cardC').textContent=net.code;$('cardT').textContent=net.tv?'Scan to use your phone as a controller':'Scan to join';$('chip').hidden=!(net.tv&&net.st!='lobby');$('chip').textContent='Join: '+net.code;$('fs').hidden=!net.tv;
  if(mode=='host')room&&room.presence({open:{code:net.code,name:nick(),n,tv:net.tv?1:0}}).catch(()=>{});
  // the host already shows the code big on the join card, so the panel doesn't repeat it
  $('code').textContent=net.code;$('code').hidden=mode=='host';$('roomH').textContent=mode=='host'?(net.tv?'TV match':'Your match'):'Match code';$('hostCtl').hidden=mode!='host';requestAnimationFrame(fitCard);
  $('roomMsg').textContent=net.tv?'The first player to join can start the match from their phone. Computer players fill empty seats, and more phones can join mid-match.':mode=='host'?'Friends can scan the code, pick your match from the list or type this code. Computer players fill empty seats.':'You’re in. The host starts the match.';
  // seats with their robots: the host picks for itself and the computer players, each joined player picks their own
  // seats: who is playing where; robots are picked on the robot select after Start match
  $('seats').replaceChildren(...[0,1,2,3].map(s=>{const d=document.createElement('div');d.className='row crow';const i=document.createElement('i');i.className='dot';i.style.background=COL[s];const t=document.createElement('span');t.className='clab';
    t.textContent=(names[s]||'CPU')+(s==view&&!net.tv?' (you)':'')+(S.tp?team(S,s)?' · Team 2':' · Team 1':'');d.append(i,t);return d}));
  $('startNet').hidden=mode!='host';
  if(net.st=='lobby'&&['pRoom','pPow','pSetup','pSet','pRules','pHow','pChar'].every(id=>$(id).hidden))show('pRoom')}
// the join card shrinks to fit the arena view, so the score bar never covers the QR code
function fitCard(){const c=$('card');if(document.body.classList.toggle('lobbyc',!c.hidden)!=!!fitCard.h){fitCard.h=!c.hidden;gfx&&gfx.place()}if(c.hidden)return;c.style.transform='';const st=$('stage'),k=Math.min(1,st.clientHeight*.92/c.offsetHeight,st.clientWidth*.94/c.offsetWidth);if(k<1)c.style.transform=`scale(${k.toFixed(3)})`}
addEventListener('resize',()=>fitCard());
function startNet(){if(CS3.on)CS3.close();if(LVS.on)LVS.close();net.st='play';net.rc=[];fresh();show(null);lobby();send(true)}
