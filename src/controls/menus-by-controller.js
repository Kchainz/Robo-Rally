// menus with a controller: d-pad or stick moves between buttons, A picks, B goes back
const nav={dir:null,t:0,a:0,b:0};
function navEls(){return[...$('panel').querySelectorAll('button,select,input')].filter(e=>!e.disabled&&e.offsetParent&&e.type!='hidden')}
function navMove(dir){const els=navEls();if(!els.length)return;document.body.classList.add('padnav');const cur=document.activeElement;if(!els.includes(cur)){els[0].focus();return}
  if(cur.type=='range'&&(dir=='l'||dir=='r')){cur.value=+cur.value+(dir=='r'?1:-1)*(+cur.step||1)*5;cur.dispatchEvent(new Event('input',{bubbles:true}));cur.dispatchEvent(new Event('change',{bubbles:true}));return}
  const r=cur.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,vx={l:-1,r:1,u:0,d:0}[dir],vy={u:-1,d:1,l:0,r:0}[dir];let best=null,bs=1e9;
  for(const e of els){if(e==cur)continue;const q=e.getBoundingClientRect(),dx=q.left+q.width/2-cx,dy=q.top+q.height/2-cy,al=dx*vx+dy*vy,sd=Math.abs(dx*vy-dy*vx);if(al<=4)continue;const sc=al+sd*2.5;if(sc<bs){bs=sc;best=e}}
  if(best){best.focus({preventScroll:true});best.scrollIntoView({block:'nearest'})}}
function padMenu(){if(wantKey||$('panel').hidden||document.body.classList.contains('titled')){nav.a=nav.b=1;return}let dir=null,a=0,b=0;
  for(const g of allPads()){const bt=i=>!!(g.buttons[i]&&g.buttons[i].pressed),x=g.axes[0]||0,y=g.axes[1]||0;
    if(bt(12)||y<-.6)dir='u';else if(bt(13)||y>.6)dir='d';else if(bt(14)||x<-.6)dir='l';else if(bt(15)||x>.6)dir='r';a|=bt(0);b|=bt(1)}
  const now=performance.now();if(dir){if(dir!=nav.dir){nav.dir=dir;nav.t=now+400;navMove(dir)}else if(now>nav.t){nav.t=now+140;navMove(dir)}}else nav.dir=null;
  if(a&&!nav.a){const el=document.activeElement;if(el&&navEls().includes(el)){if(el.tagName=='SELECT'){el.selectedIndex=(el.selectedIndex+1)%el.options.length;el.dispatchEvent(new Event('change',{bubbles:true}))}else if(el.type!='range')el.click()}else navMove('d')}
  if(b&&!nav.b){const back=[...$('panel').querySelectorAll('section:not([hidden]) button')].find(x=>x.offsetParent&&/^(Back|Done|Resume)\b/i.test(x.textContent.trim()));back&&back.click()}nav.a=a;nav.b=b}
addEventListener('pointerdown',()=>document.body.classList.remove('padnav'),true);
