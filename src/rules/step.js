/* every match opens with each robot making its own entrance: the count lasts INTRO seconds, and the last INTRO_LOCK of them are in the normal view with everyone free to move */
const INTRO_LEN=[0,6.8,4.4],INTRO_LOCK=[0,1.4,1.7],INTRO_WIDE=[0,.45,.25,0],INTRO_ORD=cs=>[0,1,2,3].sort((a,b)=>cs[a]-cs[b]||a-b),INTRO_AT=[0,1.35,2.7,4.05],GRIP1=[1,1,1],GRIPI=[.5,.045,.26],GRIPC=[.3,.025,.15],lvGrip=(S,s)=>S.lv==1?(S.L&&S.L.fs==s?GRIPC:GRIPI).map(v=>Math.min(1,v*TN.grip)):GRIP1;
function step(S,dt,inp,auth,ev){
  if(S.ph=='over')return;
  if(S.lv&&(!S.L||S.L.v!=S.lv))S.L=lvInit(S.lv);else if(!S.lv)S.L=null;
  for(let s=0;s<4;s++){const p=S.p[s],i=S.intro&&S.ph=='count'&&S.c>INTRO_LOCK[S.intro]?{}:inp[s]||{},ice=p.fz>0||p.stn>0;if(S.ko&&S.ko[s]){p.v=0;p.ch=0;continue}
    p.sh=S.sd?cl(1.05-S.sd*.025,.35,1):1;p.fz=Math.max(0,p.fz-dt);p.wd=Math.max(0,p.wd-dt);p.stn=Math.max(0,(p.stn||0)-dt);p.sk=Math.max(0,(p.sk||0)-dt);if(p.skd>0&&(p.skd-=dt)<=0){p.skd=0;p.sk=TN.shrinkT}p.sb=Math.max(0,(p.sb||0)-dt);p.st=Math.max(0,(p.st||0)-dt);const go=PV*mv(S)*(p.kv||1)*(p.sb>0?TN.boostV:1);p.h=Math.min(9,p.h+dt);p.cd=Math.max(0,p.cd-dt);p.dc=Math.max(0,(p.dc||0)-dt);
    if(ice){p.v=0;p.ch=0}
    else if(i.abs!=null){p.x+=cl(i.abs-p.x,-go*1.4*dt,go*1.4*dt);p.v=i.v||0}
    else{if(i.d&&p.dh&&p.dc<=0&&S.ph!='over'){p.dh=0;p.ds=DASHT;p.dd=Math.sign(i.d);p.dc=DASHCD;ev.push({k:'dash',s})}
      if(p.ds>0){p.ds-=dt;p.v=p.dd*go*DASHV;p.x+=p.v*dt}
      else{const tv=cl(i.m||0,-1,1)*go*(p.ch>.05?.55:1);// players get quick, snappy starts and stops (full speed in about 0.17 s from a standstill, quick stops, and a full-speed turnaround in about 0.25 s); computer players keep the old, gentler pickup
        const gq=lvGrip(S,s).map(v=>i.ai?v+(1-v)*.88:v),// computer players get a firmer grip on ice, or they slide past nearly every ball
        ac=(tv*p.v<0?(i.ai?187:360)*gq[2]:Math.abs(tv)<Math.abs(p.v)?(i.ai?187:320)*gq[1]:(i.ai?110:170)*gq[0])*dt;p.v+=cl(tv-p.v,-ac,ac);p.x+=p.v*dt}}
    p.hd=i.abs!=null?cl((i.v||0)/go,-1,1):cl(i.m||0,-1,1);
    {const onB=S.L&&S.L.v==3&&S.L.pa>0&&Math.abs(p.x)<PBW;p.bk=onB?Math.min(BKMAX,(p.bk||0)+BKV*dt):Math.max(0,(p.bk||0)-BKR*dt)}
    const m=G-half(p)-.24;/* the end posts stop just short of the corner walls */p.gr=0;if(Math.abs(p.x)>m){p.gr=(i.m||0)*Math.sign(p.x)>.3?1:0;p.x=cl(p.x,-m,m);if(i.abs==null)p.v=0}
    if(ice)continue;
    // a press during the cooldown is kept for a moment and swings as soon as it can
    if(i.h){p.hb=.12;p.bdp=i.bd||0}p.rc=Math.max(0,(p.rc||0)-dt);
    // a swing that touched nothing: once its smash window closes, a longer cooldown and a short spell of weaker blocks
    if(p.wh&&p.h>=(p.pw>0?.3:.24)){p.wh=0;p.cd=Math.max(p.cd,.45);p.rc=.3;ev.push({k:'whiff',s})}
    // a tap hits at once; keeping the button down after that stores a charged shot, let go to fire it
    if(p.hb>0&&p.cd<=0){p.hb=0;p.h=Math.min(.15,p.bdp||0);p.sw=S.el-p.h;p.pw=0;p.ch=0;p.cd=.36;p.wh=1;p.np=i.np||0;ev.push({k:'swing',s})}
    else if(S.op&CHARGE&&S.ph=='play'&&i.c&&p.h>.32){const a=p.ch;p.ch=Math.min(1,a+dt/TN.chg);if(!a)ev.push({k:'charge',s});if(a<1&&p.ch>=1)ev.push({k:'full',s})}
    else if(!i.c&&p.ch>0){if(p.ch>.3){p.h=0;p.np=i.np||0;p.pw=.2+.8*p.ch;p.cd=.36;p.wh=1;ev.push({k:'swing',s})}p.ch=0}
    p.hb=Math.max(0,(p.hb||0)-dt)}
  if(S.ph=='count'){if(auth){S.c-=dt;if(S.c<=0)S.ph='play'}return}
  S.el+=dt;S.t=S.len?Math.max(0,S.len-S.el):S.lm&&!S.du?Math.max(0,S.nx-S.el):0;if(S.sd)S.sd+=dt;if(S.L)lvStep(S,dt,auth,ev);
  if(auth&&S.lm&&!S.du&&S.el>=S.nx){knock(S);if(S.ph=='over')return}
  if(auth){S.sp-=dt;if(!S.b.length&&!(S.sd&&S.sd<1.7))S.sp=Math.min(S.sp,.25); // never leave the field empty
    const k=S.len?Math.min(1,S.len/60):1,[,first,gap]=DROPS[S.dr],e=S.el/k-first;
    const want=S.sd?1:Math.min(S.mx,e<0?1:2+Math.floor(e/gap));
    if(S.sp<=0&&S.b.length<want){const gold=!S.sd&&S.op&GOLD&&S.el>=S.gn&&!S.b.some(b=>b.g)?1:0;if(gold)S.gn=S.el+Math.max(TN.gold/2.2,TN.gold*k);
      S.sp=S.dr>2?.5:.9;drop(S,gold);ev.push({k:gold?'gold':'drop'})}
    const kinds=[WIDE,FREEZE,SPLIT,BOOST,SHIELD,DASH,BOMB,SHRINK].filter(q=>S.op&q&&TN['w'+q]>0&&(q!=SPLIT||S.mx>1&&S.b.length<S.mx)&&(q!=BOMB||!S.b.some(b=>b.bc!=null)));
    if(S.cp&&(S.cp.t-=dt)<=0){S.cp=null;S.cn=S.el+3/pfq(S)}
    if(!S.cp&&!S.sd&&kinds.length&&S.el>=S.cn){const[x,z]=capSpot(S);S.cp={k:wpick(kinds),x,z,t:TN.capStay};ev.push({k:'cap'})}}
  const base=pace(S),born=[];
  for(const b of S.b){
    if(b.d>0){b.d-=dt;continue}
    if(b.out)continue;
    b.k=Math.max(0,b.k-dt);
    if(b.spt>0&&auth){b.spt-=dt;if(b.spt<=0)doSplit(S,b,born,ev)}
    if(auth&&S.lm&&S.el-(b.tt??S.el)>5){const a=alive(S),t=a[Math.random()*a.length|0],q={x:0,z:0};setO(t,q,R);const dx=q.x-b.x,dz=q.z-b.z,d=Math.hypot(dx,dz)||1,sp=Math.max(Math.hypot(b.vx,b.vz),pace(S)*.7);b.vx=dx/d*sp;b.vz=dz/d*sp;b.w=0;b.tt=S.el}
    const v=Math.hypot(b.vx,b.vz)||1,nv=b.l<0&&!b.e?v:Math.min(topV(S,b),v+(base-v)*dt*(v>base?(S.lv==1?.12:.6):2)),a=b.w*nv*dt,c=Math.cos(a)*nv/v,q=Math.sin(a)*nv/v;
    [b.vx,b.vz]=[b.vx*c-b.vz*q,b.vx*q+b.vz*c];b.w*=Math.exp(-nv*dt/(S.lv==1?46:32));if(nv<base+2.5)b.f=0;
    b.x+=b.vx*dt;b.z+=b.vz*dt;if(S.L)lvBall(S,b,dt,auth,ev);
    if(auth&&S.cp&&b.l>=0&&(S.cp.k!=SPLIT||S.b.length<S.mx&&b.bc==null)&&(S.cp.k!=BOMB||b.bc==null&&!b.g&&!(b.spt>0))&&(S.cp.k!=SHRINK||zapT(S,b.l).length)&&Math.hypot(b.x-S.cp.x,b.z-S.cp.z)<1.6)grab(S,b,born);
    // corner wedges: solid where both |x| and |z| pass G, so each has a square point aimed at the center
    const ax=Math.abs(b.x),az=Math.abs(b.z);if(ax>G-BR&&az>G-BR){const ux=Math.sign(b.x),uz=Math.sign(b.z);let dx=Math.min(0,ax-G),dz=Math.min(0,az-G),d=Math.hypot(dx,dz);
      if(!d){if(ax<az)dx=-1;else dz=-1;d=1;if(ax<az)b.x=ux*G;else b.z=uz*G;d=1e-6;dx*=d;dz*=d}
      if(d<BR){const nx=dx/d*ux,nz=dz/d*uz,vn=b.vx*nx+b.vz*nz;b.x+=nx*(BR-d);b.z+=nz*(BR-d);
        if(vn<0){// a plain wall: mirror bounce, a little energy lost, spin mostly gone. A curving ball sometimes swings back round the rival instead
          const ix=b.vx,iz=b.vz,iv=Math.hypot(ix,iz),c=auth&&Math.abs(b.w)>CURVED&&Math.random()<TN.swing?around(S,b,ix,iz,ux,uz):null;
          b.vx-=1.9*vn*nx;b.vz-=1.9*vn*nz;b.w*=.4;b.pc=(b.pc|0)+1;
          // corners don't always send the ball straight back out: turn it up to about 20 degrees either way, keeping it moving away from the wedge
          if(auth&&!c){const t=(Math.random()-.5)*.7,cs=Math.cos(t),sn=Math.sin(t),rx=b.vx*cs-b.vz*sn,rz=b.vx*sn+b.vz*cs;if((rx*nx+rz*nz)>.35*Math.hypot(rx,rz)){b.vx=rx;b.vz=rz}}if(c){const ov=Math.hypot(b.vx,b.vz);b.vx=Math.cos(c.h)*ov;b.vz=Math.sin(c.h)*ov;b.w=c.w}b.vx*=TN.corner;b.vz*=TN.corner;if(c){b.vx*=.9;b.vz*=.9}if(c&&b.l>=0){S.st[b.l][5]++;b.tr=2}if(Math.max(ax,az)<PL+BR)ev.push({k:'post',x:b.x,z:b.z,px:ux*R,pz:uz*R})}}}
    for(let s=0;s<4;s++){const p=S.p[s],o=getO(s,b);if(o<PL-3)continue;
      if(S.ko&&S.ko[s]){const vo=velO(s,b);if(o+BR>R-.18&&vo>0){setO(s,b,R-.18-BR);let vl=velL(s,b),vb=-vo;
        // two walls facing each other: never bounce straight back, or the ball would shuttle between them for ever
        if(S.ko[s^1]){const sp=Math.hypot(vo,vl),m=sp*.55;if(Math.abs(vl)<m){vl=(Math.sign(vl)||(Math.random()<.5?-1:1))*m;vb=-Math.sqrt(Math.max(0,sp*sp-vl*vl))}}
        setV(s,b,vb,vl);b.w*=.5;ev.push({k:'post',x:b.x,z:b.z})}continue}
      const pl=PL-thrust(p)+(p.bk||0),l=getL(s,b),sm=p.h<(p.pw>0?.3:.24),vo=velO(s,b),ph=half(p),perf=sm&&p.h<TN.perf&&!p.np;
      if(p.st>0&&o+BR>SH0&&o-BR<SH1&&Math.abs(l-p.sl)<SHW/2+BR){const dl=l-cl(l,p.sl-SHW/2,p.sl+SHW/2),dO=o-cl(o,SH0,SH1),d=Math.hypot(dl,dO);
        if(d<BR&&d>1e-6){const nl=dl/d,no=dO/d,vl=velL(s,b),vn=vo*no+vl*nl;if(vn<0){setV(s,b,vo-1.9*vn*no,vl-1.9*vn*nl);b.w*=.4;b.sh=s;p.st=0;ev.push({k:'shield',s,x:b.x,z:b.z})}}
        else if(!d){setV(s,b,-Math.abs(vo),velL(s,b));b.sh=s;p.st=0}}
      // a ball coming back off the shield passes through its owner's field from behind and back into play
      if(b.sh===s){if(o<pl-BR-.5)b.sh=null;continue}
      // pressed hit a moment late: the block turns into the smash it was meant to be
      if(b.q&&b.l==s&&p.h<.03+(p.bdp||0)&&p.sw-b.bt>.005&&p.sw-b.bt<.12){const q=shot(S,s,...b.q,p.v,true,false,p.pw,p.kh||1,p.hd||0,1);q.w*=p.kc||1;p.ps=0;p.pc=0;p.wh=0;b.q=null;b.fi=0;b.w=q.w;setV(s,b,-q.sp*Math.cos(q.a),q.sp*Math.sin(q.a));b.k=.15;b.f=p.pw>0?2:1;b.rc=(b.rc|0)+1;ev.push({k:'hit',s,sm:true,perf:false,pw:p.pw,x:b.x,z:b.z,rc:b.rc,i:b.i});continue}
      if(o+BR>pl&&o-BR<pl+.35&&Math.abs(l-p.x)<ph+BR+.15&&!(b.k>0&&b.l==s)&&(vo>0||sm)){
        if(b.bc===0){// an armed bomb: whoever touches it is blown up
          b.out=1;if(auth){p.stn=TN.bombStun;p.ch=0;p.pc=p.ps=0;const n=(S.bx?S.bx.n:0)+1;S.bx={n,s,x:b.x,z:b.z}}break}
        if(b.bc>0){b.bc--;if(!b.bc&&auth)ev.push({k:'armed',x:b.x,z:b.z})}
        const hitAt=[l,cl((l-p.x)/ph,-1,1),velL(s,b),Math.hypot(b.vx,b.vz)];
        // two neighbors trading shots off the ends nearest each other: each exchange is a bit faster
        {const n=b.l,nb=n>=0&&n!=s&&(n>>1)!=(s>>1),sg=s<2?(n==2?-1:1):(n==0?1:-1);b.rs=nb&&l*sg>G*.35?(b.rs||0)+1:0}
        if(perf&&S.op&STREAK){p.ps=Math.min(4,(p.ps||0)+1);p.pc=(p.pc||0)+1}else if(sm||!(S.op&STREAK))p.ps=p.pc=0;
        // fireball: after 3 perfect hits in a row, each further perfect hit sets the ball on fire (TN.fire times the speed, 15% more curve) until a perfect is missed
        const fire=perf&&p.pc>=FIREAT;
        // a whiffed swing leaves a short recovery where blocks come off weaker
        const mul=(1+TN.rally*Math.min(b.rs||0,7))*(perf?1+.05*((p.ps||1)-1):1)*(!sm&&p.rc>0?.88:1)*(sm?p.kh||1:1)*(fire?TN.fire:1);
        const q=shot(S,s,...hitAt,p.v,sm,perf,p.pw,mul,p.hd||0,sm?1-cl(p.h/.24,0,1):.5);q.w*=(p.kc||1)*(fire?1.15:1);b.q=sm?null:hitAt;b.bt=S.el;if(sm)p.wh=0;
        const ptr=b.tr|0;if(vo>0)S.st[s][2]++;if(perf)S.st[s][3]++;b.tr=0;if(q.wide)S.st[s][4]++;if(q.wide||Math.abs(q.w)>.7)b.tr=1;// a big arc, or any strongly curving shot
        b.f=sm?p.pw>0||perf?2:1:0;b.cg=sm&&p.pw>0;b.fi=fire?1:0;const qs=Math.min(q.sp,topV(S,b));if(fire)b.fsp=qs;b.w=q.w;setV(s,b,-qs*Math.cos(q.a),qs*Math.sin(q.a));setO(s,b,pl-BR);b.l=s;b.k=.15;b.tt=S.el;b.rc=(b.rc|0)+1;
        // in: how fast the ball was coming at this robot's goal, so a fast one stopped counts as a big save
        ev.push({k:'hit',s,sm,perf,ps:p.ps|0,fi:fire?p.pc:0,pw:p.pw,x:b.x,z:b.z,rc:b.rc,i:b.i,in:vo>0?hitAt[3]:0,top:topV(S),tr:vo>0?ptr:0})}}
    if(S.ph=='over')break
    if(b.out)continue
    // a goal counts once the ball reaches the back end of the colored goal zone. A ball that has got fully past a robot
    // (no shield up) is a goal even if it glances off the goal zone's side and starts back out: it explodes where it turns
    for(let s=0;s<4;s++){const o=getO(s,b),l=getL(s,b);if(o>PL+(S.p[s].bk||0)+BR+.45&&Math.abs(l)<G+.6&&!(S.ko&&S.ko[s])&&!(S.p[s].st>0)&&b.sh!==s)b.past=s+1;
      if((o>GOALBACK-BR&&Math.abs(l)<G+1)||(b.past===s+1&&(velO(s,b)<=0||Math.abs(l)>=G+1))){if(auth)goal(S,s,b);else b.out=1;break}}
    if(S.ph=='over')break}
  S.b.push(...born);
  if(auth){S.b=S.b.filter(b=>!b.out);
    if(S.len&&S.t<=0&&!S.sd&&S.ph!='over'){const top=tops(S);
      if(S.op&SUDDEN&&!one(S,top)){S.sd=.001;S.b=[];S.cp=null;S.sp=1.7;for(const p of S.p)p.ch=0}
      else{S.ph='over';S.win=top}}}
}
