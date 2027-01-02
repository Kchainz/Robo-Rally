// phones and tablets are told to tap, not click
function tapWords(){sideUp();if(!coarse)return;$('skipT').textContent='Tap to skip';$('goT').textContent='Tap to start';$('goT2').hidden=true;$('title').setAttribute('aria-label','Robo Rally. Tap to start')}
// phones: a button to go full screen and lock the game sideways (where the browser allows a lock; iPhones don't, so they're asked to turn the phone)
function sideUp(){const b=$('sideBtn'),on=!!(document.fullscreenElement||document.webkitFullscreenElement);b.hidden=!coarse;b.children[0].textContent=on?'Leave full screen':'Play sideways';b.children[1].textContent=on?'Back to normal':'Full screen, landscape'}
$('sideBtn').onclick=async()=>{const d=document;if(d.fullscreenElement||d.webkitFullscreenElement){try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(e){}(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}
  const el=d.documentElement,req=el.requestFullscreen||el.webkitRequestFullscreen;let full=false,locked=false;
  try{if(req){await req.call(el,{navigationUI:'hide'});full=true}}catch(e){}
  try{if(full&&screen.orientation&&screen.orientation.lock){await screen.orientation.lock('landscape');locked=true}}catch(e){}
  if(!locked&&matchMedia('(orientation:portrait)').matches)flash(full?'Turn your phone sideways to play in landscape':'Full screen isn’t allowed here. Turn your phone sideways to play in landscape',4500);sideUp()};
document.addEventListener('fullscreenchange',sideUp);document.addEventListener('webkitfullscreenchange',sideUp);
const ARW={l:'M20 4 7 15l13 11z',r:'M10 4l13 11-13 11z',u:'M4 20 15 7l11 13z',d:'M4 10l11 13 11-13z'};
let coarse=matchMedia('(pointer:coarse)').matches;
addEventListener('touchstart',()=>{if(!coarse){coarse=true;pads();tapWords()}},{passive:true});tapWords();
// no pinch or double-tap zoom while playing (Safari ignores touch-action for pinches)
for(const t of['gesturestart','gesturechange'])document.addEventListener(t,e=>{if(!document.querySelector('main').classList.contains('menu'))e.preventDefault()});
function pads(){const box=$('pads'),me=localSeats(),on=coarse&&me.length&&!(net&&(net.tv||net.pad))&&!document.querySelector('main').classList.contains('menu');box.hidden=!on;if(!on)return;
  box.innerHTML=me.map(s=>{const side=me.length>1&&s>1,bt=(k,c,l)=>`<button data-s="${s}" data-k="${k}" class="${s==2?'y':''}" style="background:${COL[s]}" aria-label="${CN[s]} ${l}">${c}</button>`,ic=d=>`<svg viewBox="0 0 30 30"><path d="${ARW[d]}"/></svg>`;
    return`<div class="pad"><div class="stick${side?' v':''}" data-s="${s}" role="slider" aria-label="${CN[s]} move ${side?'up and down':'left and right'}"><i class="knob" style="background:${COL[s]}"></i></div><button data-s="${s}" data-k="d" class="dashb off" aria-hidden="true" aria-label="${CN[s]} dash">Dash</button><button data-s="${s}" data-k="h" class="hitb${s==2?' y':''}" style="background:${COL[s]}" aria-label="${CN[s]} hit">Hit</button></div>`}).join('')}
// joystick: it centres wherever the thumb lands, and a short slide from there sets the speed: 4 px of dead zone, full speed by 22 px.
// Sliding further drags the centre along, so turning round never needs a long swipe back
const thumb=(o,p)=>{let d=p-o.c;if(Math.abs(d)>22){o.c=p-Math.sign(d)*22;d=p-o.c}return{d,m:Math.abs(d)<4?0:Math.sign(d)*Math.min(1,(Math.abs(d)-4)/18)}};
{const held=new Map;
  const at=(st,e,first)=>{const r=st.getBoundingClientRect(),v=st.classList.contains('v'),half=Math.max(20,(v?r.height:r.width)/2-31),p=v?e.clientY:e.clientX,mid=v?r.top+r.height/2:r.left+r.width/2;
    if(first)st._o={c:p};const{d,m}=thumb(st._o,p),kd=cl(st._o.c-mid+d,-half,half);
    st.querySelector('.knob').style.transform=v?`translateY(${kd}px)`:`translateX(${kd}px)`;touch[st.dataset.s].m=m;if(m)touch[st.dataset.s].ld=Math.sign(m)};
  const end=id=>{const st=held.get(id);if(!st)return;held.delete(id);st.classList.remove('on');st.querySelector('.knob').style.transform='';touch[st.dataset.s].m=0};
  $('pads').addEventListener('pointerdown',e=>{const st=e.target.closest('.stick');if(!st)return;e.preventDefault();try{st.setPointerCapture(e.pointerId)}catch(_){}held.set(e.pointerId,st);st.classList.add('on');at(st,e,true)});
  $('pads').addEventListener('pointermove',e=>{const st=held.get(e.pointerId);if(st)at(st,e)});
  for(const t of['pointerup','pointercancel','lostpointercapture'])$('pads').addEventListener(t,e=>end(e.pointerId));
  addEventListener('blur',()=>{for(const id of[...held.keys()])end(id)})}
$('pads').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();if(b.dataset.k=='d'){const t=touch[b.dataset.s];t.dz=Math.sign(t.m)||t.ld||1;return}try{b.setPointerCapture(e.pointerId)}catch(_){}touch[b.dataset.s][b.dataset.k]=1;if(b.dataset.k=='h')touch[b.dataset.s].c=1});
for(const t of['pointerup','pointercancel','lostpointercapture'])$('pads').addEventListener(t,e=>{const b=e.target.closest('button');if(b)touch[b.dataset.s][b.dataset.k=='h'?'c':b.dataset.k]=0});
$('pads').addEventListener('contextmenu',e=>e.preventDefault());

