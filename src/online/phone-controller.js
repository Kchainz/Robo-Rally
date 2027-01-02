/* the phone as a controller: no arena here, just three big keys and what's going on */
const held=new Map;
function ctl(d){const s=view,side=s>1,lead=d.seat.find(Boolean)==d.seat[s],over=S.ph=='over',idle=net.st=='lobby'||(over&&net.st=='play');
  if(!net.ui){net.ui=1;net.go=0;net.hits=0;held.clear();document.body.classList.add('ctl');show(null);$('note').hidden=true;$('pname').value=pref.nick;try{navigator.wakeLock&&navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}}
  const k=$('keysP');if(k.dataset.s!=s){k.dataset.s=s;k.className=(side?'side ':'')+(s==2?'y':'');for(const b of k.children){if(b.dataset.k=='d'){}else if(b.dataset.k=='j'){b.firstChild.style.background=COL[s];b.classList.toggle('v',side);b.setAttribute('aria-label',side?'Move up and down':'Move left and right')}else b.style.background=COL[s]}}
  k.querySelector('.dsh').classList.toggle('off',!(net.st=='chars'||net.st=='arena'&&lead||S.p[s]&&S.p[s].dh));
  const w=S.win.map(i=>names[i]=='CPU'?rname(i):names[i]);
  $('ctlT').textContent='You’re '+CN[s]+(S.tp?', with '+CN[[0,1,2,3].find(i=>i!=s&&team(S,i)==team(S,s))]:'');
  $('ctlS').textContent=net.st=='arena'?(lead?'Pick the arena on the TV: Hit to pick, Hit again to start, Dash to go back.':'The first player is picking the arena.'):net.st=='chars'?'Pick your robot on the TV: move to browse, Hit to lock in, Dash to change your mind.':net.st=='lobby'?(lead?'Start when everyone has joined.':'Waiting for the first player to start.'):over?(w.length>1&&!(S.tp&&one(S,S.win))?'It’s a draw':w.join(' and ')+(w.length>1?' win!':' wins!')):S.p[s].stn>0?'Blown up!':S.p[s].fz>0?'Frozen!':S.ph=='count'?'Get ready. Watch the TV!':S.sd?'Sudden death!':S.op&CHARGE?'Hold Hit to charge a bigger smash.':'Watch the TV and hit as the ball arrives.';
  $('ctlName').hidden=!idle;$('ctlCh').hidden=true;{const c=(S.cs||[0,1,2,3])[s];$('ctlCh').textContent='Robot: '+ROB[c].name+(S.chp?' · '+PERKT[c]:'')+'  ▶'}$('ctlGo').hidden=!(lead&&idle);$('ctlLb').hidden=!(lead&&over&&net.st=='play');$('ctlCfg').hidden=!(lead&&net.st=='lobby');$('ctlGo').textContent=over&&net.st!='lobby'?'Play again':'Start match'}
{let nt2=0;const pn=e=>{pref.nick=e.target.value;$('nick').value=pref.nick;save();if(net)net.r.presence({name:pref.nick}).catch(()=>{})};$('pname').onchange=pn;$('pname').oninput=e=>{clearTimeout(nt2);nt2=setTimeout(()=>pn(e),400)};$('pname').onkeydown=e=>{if(e.key=='Enter')e.target.blur()}}// the TV shows the name as you type
$('ctlCh').onclick=()=>{if(!net)return;const c=(((S.cs||[0,1,2,3])[view]|0)+1)%4;pref.myc=c;save();S.cs[view]=c;net.r.presence({ch:c}).catch(()=>{});$('ctlCh').textContent='Robot: '+ROB[c].name+(S.chp?' · '+PERKT[c]:'')+'  ▶'};
$('ctlGo').onclick=()=>{if(net)net.r.presence({go:++net.go}).catch(()=>{})};
// the first phone in a TV match can change the rules: it opens the same pages as the big screen, and sends each change to it
function cfg(id){const on=!!id;if(!on&&document.body.classList.contains('cfg'))rlPush();document.body.classList.toggle('cfg',on);if(on){if(net.hrl&&!(performance.now()-(net.rlt||-1e9)<3000)){rlSet(net.hrl);prefUI()}$('rulesP').textContent='Turn rules on or off.';for(const b of $('pRules').querySelectorAll('.sw[data-o]'))b.disabled=false;swUp()}
  for(const p of['pMenu','pRoom','pEnd','pPause','pPow','pSet','pRules','pHow','pSetup','pChar'])$(p).hidden=p!=id;$('panel').hidden=!on;if(on)$('panel').scrollTop=0}
$('ctlCfg').onclick=e=>{const b=e.target.closest('button');if(b&&net&&net.pad)cfg(b.dataset.p)};
const rlPush=()=>{if(!net||!net.pad)return;const o=rlOf(),j=JSON.stringify(o);if(j!=net.rls){net.rls=j;net.rlt=performance.now();net.r.presence({rl:o}).catch(()=>{})}};
setInterval(()=>{if(document.body.classList.contains('cfg'))rlPush()},250);
$('ctlLb').onclick=()=>{if(net)net.r.presence({lb:net.lb=(net.lb|0)+1}).catch(()=>{})};
// the phone as a controller: a joystick on the left (up and down for the side players) and Hit on the right.
// How far the knob is dragged sets how fast the player slides; let go and it springs back to the middle
{const k=$('keysP');let joy=null,jm=0;
  const push=()=>{if(!net||!net.pad)return;k.querySelector('[data-k="h"]').classList.toggle('on',held.size>0);
    const i={m:jm,h:net.hits,he:net.he||0,c:held.size?1:0,ds:net.dsn|0},key=i.m+'|'+i.h+'|'+i.c+'|'+i.ds;if(key!=net.k){net.k=key;net.r.presence({i}).catch(()=>{})}};
  const move=(e,first)=>{const st=k.querySelector('.stk'),kn=st.firstChild,r=st.getBoundingClientRect(),v=st.classList.contains('v'),half=Math.max(20,(v?r.height:r.width)/2-kn.offsetWidth/2),
    p=v?e.clientY:e.clientX,mid=v?r.top+r.height/2:r.left+r.width/2;if(first)st._o={c:p};const{d,m}=thumb(st._o,p);kn.style.transform=`translate(-50%,-50%) ${v?'translateY':'translateX'}(${cl(st._o.c-mid+d,-half,half)}px)`;
    jm=Math.round(m*10)/10;push()};
  const stop=()=>{const st=k.querySelector('.stk');joy=null;jm=0;st.classList.remove('on');st.firstChild.style.transform='';push()};
  k.addEventListener('pointerdown',e=>{e.preventDefault();const q=e.target.closest('#keysP>div');if(!q)return;
    if(q.dataset.k=='j'){if(joy!=null)return;joy=e.pointerId;try{q.setPointerCapture(e.pointerId)}catch(_){}q.classList.add('on');move(e,true)}
    else if(q.dataset.k=='d'){if(net&&(net.st=='chars'||net.st=='arena'||S.p[view]&&S.p[view].dh)){net.dsn=(net.dsn|0)+1;try{navigator.vibrate&&navigator.vibrate(20)}catch(_){}}push()}
    else{held.set(e.pointerId,'h');if(net){net.hits++;net.he=r3(S.el);try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}}push()}});
  addEventListener('pointermove',e=>{if(e.pointerId===joy)move(e)});
  for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{if(e.pointerId===joy)stop();if(held.delete(e.pointerId))push()});
  addEventListener('blur',()=>{held.clear();if(joy!=null)stop();else push()});k.addEventListener('contextmenu',e=>e.preventDefault())}
