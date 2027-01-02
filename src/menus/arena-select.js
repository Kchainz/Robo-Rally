// Start match in an online or TV lobby opens the 3D robot select for everyone; the match starts once all the players are locked in
/* arena select: comes after robot select in every mode. On the same screen anyone picks; online the host picks and everyone
   else watches; on TV + phones the first phone picks with its stick and Hit (or the TV's own mouse and keyboard) */
const LVS=(()=>{let on=false,NETM=false,sel=0,raf=0,pk={id:null,m:0,h:0,ds:0},gp={},ready=0;
  const DESC=['The classic steel deck.','Slippery robots, skating balls, snowball cannons.','Tire bumpers and a ball magnet.','Belts push balls sideways and flip.'];
  const art=(()=>{
const OCT='33,6 87,6 114,33 114,87 87,114 33,114 6,87 6,33',B='#2f7bf0',R='#e8413a',Y='#ffc51c',Gn='#1fa35c';
const tri=(a,c)=>`<polygon points="${a}" fill="${c}" stroke="#fff" stroke-width=".8"/>`;
/* goal zones and two-color corners, as they sit in the real arena: red far, blue near, yellow left, green right */
const frame=()=>`<rect x="33" y="6" width="54" height="19" fill="${R}" opacity=".85"/><rect x="33" y="95" width="54" height="19" fill="${B}" opacity=".85"/><rect x="6" y="33" width="19" height="54" fill="${Y}" opacity=".85"/><rect x="95" y="33" width="19" height="54" fill="${Gn}" opacity=".85"/>`
 +tri('33,6 33,33 19.5,19.5',R)+tri('6,33 33,33 19.5,19.5',Y)+tri('87,6 87,33 100.5,19.5',R)+tri('114,33 87,33 100.5,19.5',Gn)+tri('33,114 33,87 19.5,100.5',B)+tri('6,87 33,87 19.5,100.5',Y)+tri('87,114 87,87 100.5,100.5',B)+tri('114,87 87,87 100.5,100.5',Gn);
const svg=(inner,outer='')=>`<svg viewBox="0 0 120 120">${outer}${inner}<polygon points="${OCT}" fill="none" stroke="#0d0a14" stroke-width="3"/></svg>`;
let plates='';const C=['#7a5440','#6b4838','#84604a','#745040'];for(let r=0;r<6;r++)for(let c=-1;c<5;c++){const x=25+c*17.5+(r%2?8.75:0),y=25+r*11.67;plates+=`<rect x="${x}" y="${y}" width="17.5" height="11.67" fill="${C[(r*3+c+5)%4]}" stroke="#3a2418" stroke-width=".9"/><circle cx="${x+2}" cy="${y+2}" r=".6" fill="#2a1a10"/>`}
const tire=(x,y)=>`<circle cx="${x}" cy="${y}" r="6.2" fill="#1d1b22" stroke="#4a4752" stroke-width="1.4" stroke-dasharray="2.4 1.6"/><circle cx="${x}" cy="${y}" r="2.4" fill="#8d8a92"/>`;
const junk=svg(`<polygon points="${OCT}" fill="#6b4838"/><clipPath id="lvkJ"><rect x="25" y="25" width="70" height="70"/></clipPath><g clip-path="url(#lvkJ)">${plates}</g>`+frame()+tire(48,51.5)+tire(72,68.5)+`<path d="M60 8V56" stroke="#141020" stroke-width="1.6"/><circle cx="60" cy="60" r="6" fill="#e0342c" stroke="#141020" stroke-width="1.6"/>`);
let tiles='';for(let i=1;i<8;i++){const p=25+i*8.75;tiles+=`<path d="M${p} 25V95M25 ${p}H95" stroke="#5d6678" stroke-width=".7"/>`}
const oval='M48.6 48.3H71.4A11.7 11.7 0 0 1 71.4 71.7H48.6A11.7 11.7 0 0 1 48.6 48.3Z';
const bag=(x,y,c,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-5.5" y="-4" width="11" height="8" rx="1.4" fill="${c}" stroke="#141020" stroke-width="1"/><rect x="-2" y="-5.6" width="4" height="2" fill="#141020"/><path d="M-2.2 -4V4M2.2 -4V4" stroke="#141020" stroke-width=".8"/></g>`;
const air=svg(`<polygon points="${OCT}" fill="#7b8497"/>${tiles}`+frame()+`<path d="${oval}" fill="none" stroke="#a9aebd" stroke-width="10"/><path d="${oval}" fill="none" stroke="#2a2633" stroke-width="7.6"/><path d="${oval}" fill="none" stroke="#ffd84a" stroke-width="4" stroke-dasharray="1.8 4.4"/>`+bag(56,48.3,'#1f8f8a')+bag(66,71.7,'#e8682c'));
const grid=(c,dot)=>{let g='';for(let i=1;i<8;i++){const p=25+i*8.75;g+=`<path d="M${p} 25V95M25 ${p}H95" stroke="${c}" stroke-width=".7"/>`}for(let i=1;i<8;i++)for(let j=1;j<8;j++)g+=`<circle cx="${25+i*8.75+1.6}" cy="${25+j*8.75+1.6}" r=".55" fill="${dot}"/>`;return g};
const ring=(hole)=>`<path d="M60 41V79M41 60H79" stroke="#58e6f5" stroke-width="1.6"/><circle cx="60" cy="60" r="10" fill="${hole}" stroke="#58e6f5" stroke-width="2.6"/><circle cx="60" cy="60" r="6.6" fill="${hole}" stroke="#bdf6fc" stroke-width=".8"/>`;
const factoryI=svg(`<polygon points="${OCT}" fill="#777083"/>${grid('#625b6e','#a59fb0')}`+frame());
const cannon=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><circle cx="-3" cy="-4" r="2.6" fill="#7a4a28" stroke="#141020" stroke-width=".8"/><circle cx="-3" cy="4" r="2.6" fill="#7a4a28" stroke="#141020" stroke-width=".8"/><rect x="-6" y="-3.6" width="13" height="7.2" rx="2" fill="#24212b" stroke="#141020" stroke-width=".8"/><rect x="5.4" y="-4" width="2.6" height="8" rx="1" fill="#e8413a"/></g>`;
const crack=d=>`<path d="${d}" fill="none" stroke="#6f9ab8" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>`;
const ice=svg(`<polygon points="${OCT}" fill="#c6e4f6"/>${grid('#a6cce4','#ffffff')}<path d="M34 31L60 64M64 36L88 68M30 62L48 86" stroke="#fff" stroke-width="2.6" opacity=".75"/>`+frame()+crack('M37 49l5-3 3 2 6-5M45 48l1 5')+crack('M72 36l3 6-2 4 5 6M73 46l-4 2')+crack('M44 81l4-5 2 5 5-4 3 1')
 +`<clipPath id="lvkI"><polygon points="${OCT}"/></clipPath><polygon points="${OCT}" fill="none" stroke="#fff" stroke-width="9" clip-path="url(#lvkI)"/>`).replace('</svg>',cannon(22,22,45)+cannon(98,22,135)+cannon(98,98,225)+cannon(22,98,315)+'</svg>');
return v=>[factoryI,ice,junk,air][v]})();
  $('lvsCards').innerHTML=ARENA.map((n,i)=>`<button class="lvc" data-i="${i}">${art(i)}<b>${n}</b><span>${DESC[i]}</span></button>`).join('');
  let picked=false;
  const can=()=>!NETM||mode=='host';
  function draw(){[...$('lvsCards').children].forEach((b,i)=>{b.classList.toggle('on',i==sel);b.setAttribute('aria-pressed',i==sel)});
    const tv=NETM&&net&&net.tv;$('lvsGo').hidden=!can()||!picked;$('lvsBack').textContent=NETM&&mode=='client'?'Leave match':'Back';
    $('lvsSub').textContent=NETM&&mode=='client'?'The host is choosing the arena.':tv?'The first player picks with their phone: Hit to pick an arena, then Hit again to start.':'Pick where the match is played.';
    $('lvsHint').textContent=coarse&&!tv?(can()?(picked?'':'Tap an arena to see it'):'The host is choosing the arena.'):can()?(tv?'Or click an arena here.':picked?'Hit or Enter to start, Esc to go back':'← → to browse, Hit or Enter to pick, Esc to go back'):''}
  function pick(i){if(!can())return;sel=(i+4)%4;picked=true;if(pref.lvl!==sel){pref.lvl=sel;save();typeof prefUI=='function'&&prefUI();live()}draw();if(NETM&&net)send(true)}
  function go(){if(!can()||!on||performance.now()<ready)return;close();if(NETM)startNet();else startLocal()}
  function hit(){if(!can()||!on||performance.now()<ready)return;if(picked)go();else pick(sel)}
  function back(){if(!on)return;close();if(NETM){if(mode=='host')netChars();else leave()}else CS3.open(false)}
  function open(netMode){NETM=!!netMode;sel=pref.lvl|0;picked=false;on=true;ready=performance.now()+400;pk.id=null;show(null);$('lvs').hidden=false;document.body.classList.add('lvsOn');gfx&&gfx.place();draw();if(can())live();clearInterval(raf);raf=setInterval(loop,40)}
  function close(){on=false;clearInterval(raf);$('lvs').hidden=true;document.body.classList.remove('lvsOn');gfx&&gfx.place()}
  // from the host: which arena is picked
  function host(i){if(!on||can())return;const v=cl(i|0,0,3);if(v!=sel){sel=v;draw()}}
  function loop(){if(!on)return;
    if(can())for(const g of allPads()){const w=gp[g.index]||(gp[g.index]={x:0,a:1,b:1}),ax=g.axes[0]||0,x=ax>.5||(g.buttons[15]&&g.buttons[15].pressed)?1:ax<-.5||(g.buttons[14]&&g.buttons[14].pressed)?-1:0,a=!!(g.buttons[0]&&g.buttons[0].pressed),b=!!(g.buttons[1]&&g.buttons[1].pressed);
      if(x&&x!=w.x)pick(sel+x);if(a&&!w.a)hit();if(b&&!w.b)back();w.x=x;w.a=a;w.b=b}
    if(NETM&&mode=='host'&&net&&net.tv){const s=net.seat.findIndex(Boolean),p=s>=0&&net['p'+s];if(p){const i=p.presence.i||{},m=num(i.m),h=num(i.h),ds=num(i.ds),side=s>1;
      if(pk.id!=net.seat[s]){Object.assign(pk,{id:net.seat[s],m:0,h,ds})}else{const d=m>.5?1:m<-.5?-1:0;if(d&&d!=pk.m)pick(sel+(side?-d:d));pk.m=d;if(h!=pk.h)hit();pk.h=h;if(ds!=pk.ds)back();pk.ds=ds}}}}
  $('lvsCards').onclick=e=>{const b=e.target.closest('.lvc');if(!b||!can())return;const i=+b.dataset.i;if(i==sel&&e.detail>1)go();else pick(i)};
  $('lvsGo').onclick=go;$('lvsBack').onclick=back;
  addEventListener('keydown',e=>{if(!on||typing(e)||e.repeat)return;if(e.code=='Escape'){back();return}if(!can())return;
    const kb=pref.kb||[];let d=0,h=e.code=='Enter'||e.code=='Space';if(e.code=='ArrowLeft')d=-1;if(e.code=='ArrowRight')d=1;for(const k of kb){if(!k)continue;if(e.code==k[0])d=-1;if(e.code==k[1])d=1;if(e.code==k[2])h=true;if(e.code==k[3]){back();return}}
    if(d){e.preventDefault();pick(sel+d)}else if(h){e.preventDefault();hit()}});
  return{open,close,host,get on(){return on}}})();
