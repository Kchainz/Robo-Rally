/* ---------- loop ---------- */
const pend=[0,0,0,0];// dash: a direction pressed, let go and pressed again within a quarter second
// (only short taps count, so small nudges to line up a shot don't use up the dash)
const dq=[0,0,0,0],taps=[0,1,2,3].map(()=>({cur:0,dir:0,rel:-1e9,at:0,len:1e9}));
function tap(s,m,now){const t=taps[s],d=m>.6?1:m<-.6?-1:0;let r=0;if(d&&d!=t.cur){if(d==t.dir&&now-t.rel<180&&t.len<150)r=d;t.dir=d;t.at=now}if(!d&&t.cur){t.rel=now;t.len=now-t.at}t.cur=d;return r}
const tags=[null,null,null,null];let gear=0,last=performance.now(),acc=0,lastC=9,lastE=0,quietAt=0,lastKn=0,lastDu='';const DT=1/120;
function tick(now){requestAnimationFrame(tick);frame(now,true)}
// browsers stop drawing hidden tabs, so a worker clock keeps a hosted match going for everyone else
try{const w=new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),33)'],{type:'text/javascript'})));w.onmessage=()=>{const n=performance.now();if(mode=='host'&&n-last>(document.hidden?20:80))frame(n,false)}}catch(e){}
function frame(now,see){let dt=Math.min(.1,(now-last)/1000);last=now;if(dt<=0)return;if(see){padPause();padMenu()}
  if(net&&net.pad){hud();const q=now-net.seen;if(q>2500)$('ctlS').textContent='Waiting for the TV…';return}
  if(!paused){const me=net&&net.tv?[]:localSeats(),live={},ev=[];for(const s of me){live[s]=read(s);if(live[s].h)pend[s]=1;live[s].h=pend[s]}press.clear();
    if(mode=='host'&&net)for(let s=net.tv?0:1;s<4;s++){const p=net.seat[s]&&net['p'+s];if(p){const i=p.presence.i||{},h=num(i.h),id=net.seat[s];let bd=0,dz=0;if(h!=net.hs[id]){pend[s]=1;if(i.he!=null)bd=cl(S.el-num(i.he),0,.15)}net.hs[id]=h;{const D=net.ds||(net.ds={}),ds=num(i.ds);if(id in D&&ds!=D[id]){if(net.tv)dz=Math.sign(num(i.m))||1;else S.p[s].dh=0}D[id]=ds}live[s]=net.tv?{m:cl(num(i.m),-1,1),h:pend[s],c:!!i.c,d:dz,bd}:{abs:cl(num(i.x),-6,6),v:cl(num(i.v),-PV,PV),h:pend[s],c:!!i.c,bd}}}
    for(const s in live){const L=live[s];if(L.m==null)continue;const d=tap(+s,L.m,now)||L.d||0;if(d)dq[s]=d;L.d=dq[s]}
    if(mode=='client'&&net&&acc+dt>=DT&&live[view]&&live[view].h&&S.ph!='over'){net.hits++;net.he=r3(S.el)}
    tauntPoll();acc+=dt*(slowT>0?.3:1);slowT=Math.max(0,slowT-dt);if(acc>=DT)pend.fill(0);while(acc>=DT){acc-=DT;const inp=[0,1,2,3].map(s=>live[s]||(mode=='client'?{abs:S.p[s].x,v:S.p[s].v}:cpu(S,s,mode=='demo'?2:pref.lv,mem[s],DT)));
      if(mode=='client')for(const s of[0,1,2,3])if(s!=view){const p=S.p[s];inp[s]={abs:p.x+p.v*DT,v:p.v,c:p.ch>0}}
      step(S,DT,inp,mode!='client',ev);for(const s in live){live[s].h=0;live[s].d=0;live[s].bd=0}dq.fill(0)}
    fx(ev);
    if(mode=='host')send();
    if(mode=='client'&&net){const p=S.p[view],i={x:r3(p.x),v:r3(p.v),h:net.hits,he:net.he||0,c:live[view]&&live[view].c?1:0,ds:net.dsn|0},k=i.x+'|'+i.v+'|'+i.h+'|'+i.c+'|'+i.ds,u=i.h+'|'+i.c+'|'+i.ds;
      // position updates go out at most 30 times a second; a hit, charge or dash goes at once
      if(k!=net.k&&(u!=net.u||now-(net.sent||0)>=33)){net.k=k;net.u=u;net.sent=now;net.r.presence({i}).catch(()=>{})}
      const q=now-net.seen;if(!net.hostId&&now-net.joined>9000)dropped('No match found with that code');else if(q>2500&&net.hostId&&now>quietAt){quietAt=now+3000;flash('Waiting for the host…',3000)}}
  }
  if(mode=='demo'&&S.ph=='over'){S=newGame({...rules(0),goal:0,lm:0});S.ph='play';lastG=lastP=0}
  // call out each third of the match as it shifts up
  const gr=S.ph=='play'&&!S.sd&&S.ru&&mode!='demo'?Math.round(prog(S)*3):0;if(gr>gear){flash(gr==3?'Top speed!':'Speeding up!',1500);snd.faster()}gear=gr;
  const c=mode!='demo'&&S.ph=='count'?Math.ceil(S.c-.4):S.ph=='play'&&S.el<.7&&mode!='demo'?0:S.sd&&S.sd<1.6&&S.ph=='play'&&mode!='demo'?10:9;
  if(c!=lastC&&gfx){lastC=c;$('go').style.fontSize=c==10?'clamp(44px,11vmin,110px)':'';$('go').textContent=c==10?'Sudden death':c>3?'':c>0?c:'Go!';{const g=$('go');g.classList.remove('tick');if(c>=0&&c<=3){void g.offsetWidth;g.classList.add('tick')}}if(c>0&&c<4&&!sayCount(3-c))snd.tick();if(c==0&&!sayCount(3))snd.go();if(c==10)snd.sudden()}
  // during the countdown, a tag over each robot played on this screen: just P1, P2 and so on
  {const on=!!gfx&&mode!='demo'&&S.ph=='count'&&!paused&&!(introT!=null&&introT<(S.intro==2?2.7:5.4)),me=on?localSeats():[];
   for(let s=0;s<4;s++){let t=tags[s];if(!me.includes(s)){if(t){t.remove();tags[s]=null}continue}
     if(!t){t=tags[s]=document.createElement('div');t.className='tag'+(s==2?' y':'');t.style.setProperty('--c',COL[s]);const b=document.createElement('b');b.textContent='P'+(me.indexOf(s)+1);t.append(b);$('stage').append(t)}
     const q=gfx.at(s);t.style.left=cl(q[0],8,92)+'%';t.style.top=q[1]+'%'}}
  // the last five seconds of a timed match (and before each knockout in Last man standing): the voice counts five, four, three, two, one, a big see-through number pulses and the clock pops
  {const e=S.ph=='play'&&(S.len||S.lm&&!S.du)&&!S.sd&&mode!='demo'&&S.t>0&&S.t<=5?Math.ceil(S.t):0;
   if(e!=lastE){lastE=e;if(e&&!paused){heart(e);if(!sayCount([0,2,1,0,5,4][e],2.2))snd.tick();const n=$('endc'),k=$('clock');n.dataset.n=e;n.classList.remove('on');k.classList.remove('beat');void n.offsetWidth;n.classList.add('on');k.classList.add('beat')}}}
  tension();
  if(S.ph=='over'&&!endShown&&mode!='demo'){$('go').textContent='';ended()}
  introTick(dt);hud();if(see&&gfx)gfx.draw(dt);
  for(const b of document.querySelectorAll('#pads .dashb')){const h=!S.p[b.dataset.s].dh;if(b.classList.contains('off')!=h){b.classList.toggle('off',h);b.setAttribute('aria-hidden',h)}}}
function boot(d){if(d&&d.S&&d.S.pk&&d.S.goal!=null&&d.S.ru!=null&&d.S.ph!='over'){pref.np=d.np;pref.lv=d.lv;startLocal();S=d.S;if(!S.st)S.st=[0,1,2,3].map(()=>[0,0,0,0,0,0]);if(!S.cl)S.cl={n:0,k:0,s:-1};lastG=S.g.n;lastP=S.pk.n;lastK=S.cl.n;setPause(true)}else menu();requestAnimationFrame(tick);fromHash();initNet()}
const hot=window.claude&&window.claude.hot;
hot&&hot.snapshot&&hot.snapshot(()=>mode=='local'?{S,np:pref.np,lv:pref.lv}:{});
hot&&hot.ready?hot.ready(boot):boot(hot&&hot.data||{});
