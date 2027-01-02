/* airport luggage: a suitcase that is hit bursts, and one surprise comes out. Most hold only clothes, an umbrella or underwear; now and then one touches the play, with at most LUGMAX of those out at once.
   q: k kind, i id, x z where, t seconds left, vx vz speed, a angle, s the robot wearing it, or 1 once the cat is leaving */
const CAT=1,BOWL=2,CLOTHES=3,BROLLY=4,MIST=5,LBOMB=6,DRYER=7,PANTS=8,LUGT=[0,TN.catT+4,14,5,5,TN.mistT,5,TN.dryT,7],LUGMAX=2,MISTR=3.1,BOOMR=5,BWR=.95,LBR=.7,DRYR=6.8;
const lugLive=k=>k==CAT||k==BOWL||k==MIST||k==LBOMB||k==DRYER;
const inMist=(S,b)=>!!(S.L&&S.L.it&&S.L.it.some(q=>q.k==MIST&&q.t<LUGT[MIST]-.4&&Math.hypot(b.x-q.x,b.z-q.z)<MISTR));
const lugSet=a=>a.flatMap(k=>Array(TN['s'+k]).fill(k));
function lugOpen(S,x,z){const L=S.L,busy=L.it.filter(q=>lugLive(q.k)).length>=LUGMAX,R1=()=>Math.random();if(L.it.length>7)return;
  // most cases just poof, others hold clothes, an umbrella or underwear; one that touches the play turns up after every 4 to 6 of those. Each set comes up in full before any repeats
  const live=!busy&&L.ln<=0,pick=(n,a)=>{if(!L[n].length)L[n]=a.map(k=>[R1(),k]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);return L[n].pop()};L.ln=live?TN.lugGap-1+(R1()*3|0):L.ln-1;
  const k=live?pick('lb',lugSet([CAT,BOWL,MIST,LBOMB,DRYER])):pick('lh',lugSet([0,CLOTHES,BROLLY,PANTS]));
  if(!k||k==CLOTHES&&S.el<10)return;// an empty one just poofs and is gone, and no clothes fly in a round's first seconds
  const q={k,i:L.iid=(L.iid%9999)+1,x,z,t:LUGT[k],vx:0,vz:0,a:R1()*6.283,s:-1,hk:0},al=[0,1,2,3].filter(i=>!(S.ko&&S.ko[i]));
  if(k==CAT){q.s=0;q.left=TN.catT-1+R1()*2}
  if(k==BOWL){const s=al[R1()*al.length|0],r=robotAt(S,s),d=Math.hypot(r[0]-x,r[1]-z)||1;q.vx=(r[0]-x)/d*TN.bowlV;q.vz=(r[1]-z)/d*TN.bowlV}
  if(k==PANTS){let bd=1e9;for(const s of al){const r=robotAt(S,s),d=Math.hypot(r[0]-x,r[1]-z)+(L.it.some(o=>o.k==PANTS&&o.s==s)?99:0);if(d<bd){bd=d;q.s=s}}}
  L.it.push(q)}
function lugBurst(S,c,ev,quiet){const L=S.L,[a,l]=loopAt(c[0]),x=L.or?l:a,z=L.or?-a:l;c[2]=0;c[3]=TN.crGap;if(quiet)ev.push({k:'crate',x,z});lugOpen(S,x,z)}
// something round and heavy at q (radius r) shoves o (radius ro) aside; give is how much of the knock q takes itself
function lugKnock(o,ro,q,r,give){const dx=o.x-q.x,dz=o.z-q.z,d=Math.hypot(dx,dz);if(d>=r+ro||d<1e-6)return false;const nx=dx/d,nz=dz/d,vn=(o.vx-q.vx)*nx+(o.vz-q.vz)*nz;o.x+=nx*(r+ro-d);o.z+=nz*(r+ro-d);if(vn>=0)return false;
  o.vx-=(1.95-give)*vn*nx;o.vz-=(1.95-give)*vn*nz;if(give){q.vx+=give*vn*nx;q.vz+=give*vn*nz;const v=Math.hypot(q.vx,q.vz);if(v>17){q.vx*=17/v;q.vz*=17/v}}return true}
// the hair dryer: only what its air stream touches gets blown. The test follows the cone that is drawn: narrow at the nozzle, wide at DRYR
function lugBlow(q,o,dt,cap){if(LUGT[DRYER]-q.t<.35)return;const dx=o.x-q.x,dz=o.z-q.z,d=Math.hypot(dx,dz),al=dx*Math.cos(q.a)+dz*Math.sin(q.a),side=Math.abs(dz*Math.cos(q.a)-dx*Math.sin(q.a));if(al<.9||al>DRYR+.3||side>.56+.42*Math.max(0,al-1.57)+.3)return;const f=520*TN.dryF*(1-d/(DRYR*1.4))*dt;if(f<=0)return;o.vx+=dx/d*f;o.vz+=dz/d*f;const v=Math.hypot(o.vx,o.vz);if(v>cap){o.vx*=cap/v;o.vz*=cap/v}}
// anything resting on the belt rides it at the same pace as the suitcases, unless it is moving fast. loose: carried along without being drawn to the middle
function lugRide(L,q,dt,loose){if(Math.hypot(q.vx,q.vz)>5)return;const al=L.or?-q.z:q.x,ln=L.or?q.x:q.z,ex=Math.abs(al)-BELTX;let off,tx,tz,na,nl;
  if(ex<=0){off=Math.abs(ln)-BELTZ;tx=ln<0?1:-1;tz=0;na=0;nl=ln<0?-1:1}else{const rx=Math.sign(al)*ex,d=Math.hypot(rx,ln)||1;off=d-BELTZ;tx=-ln/d;tz=rx/d;na=rx/d;nl=ln/d}
  if(Math.abs(off)>=BELTW)return;const v=L.bd*1.7*L.rs*dt,c=loose?0:off*Math.min(1,dt*3),a=tx*v-na*c,l=tz*v-nl*c;q.x+=L.or?l:a;q.z+=L.or?-a:l}
function lugStep(S,dt,auth,ev){const L=S.L;if(!L.it.length)return;const gone=new Set,boom=[];
  for(const q of L.it){q.t-=dt;
    if(q.k==CAT){
      const age=LUGT[CAT]-q.t;
      if(age>.45){
        // it wanders the floor for 5 to 7 seconds, now this way and now that, swiping at any ball in reach, then runs off. s counts the swipes, plus 100 once it is leaving
        if(auth&&q.s<100){
          if(age>.45+(q.left||6))q.s+=100;
          else{q.cd=Math.max(0,(q.cd||0)-dt);q.turn=(q.turn||0)-dt;let near=null,bd=7;
            for(const o of S.b){if(o.out||o.d>0||S.el-(o.catT??-9)<1.5)continue;const d=Math.hypot(o.x-q.x,o.z-q.z);if(d<bd){bd=d;near=o}}
            if(near&&bd<1.9&&!q.cd){// a swipe of the paw: off it goes some other way, no slower than before
              const b=near,h=Math.atan2(b.vz,b.vx)+(Math.random()<.5?-1:1)*(1+Math.random()*1.6),v=Math.min(topV(S,b),Math.max(Math.hypot(b.vx,b.vz),pace(S)*1.1));b.vx=Math.cos(h)*v;b.vz=Math.sin(h)*v;b.w=(Math.random()<.5?-1:1)*(.11+Math.random()*.05);/* and it curves away */b.q=null;b.k=0;b.catT=S.el;q.s++;q.cd=.45;q.turn=0}
            if(q.turn<=0){q.turn=.35+Math.random()*.6;q.h=near&&Math.random()<.8?Math.atan2(near.z-q.z,near.x-q.x):Math.random()*6.283}
            if(Math.max(Math.abs(q.x),Math.abs(q.z))>5.8&&Math.cos(q.h)*q.x+Math.sin(q.h)*q.z>0)q.h=Math.atan2(-q.z,-q.x)+(Math.random()-.5)*1.4;
            const e=Math.min(1,dt*8);q.vx+=(Math.cos(q.h)*4.6-q.vx)*e;q.vz+=(Math.sin(q.h)*4.6-q.vz)*e}}
        // leaving: straight out over a corner (and the fans there) or out through a goal line, never into the stands. It leaps as it goes (see lugDraw)
        if(auth&&q.s>=100){q.t=Math.max(q.t,.5);if(q.ex==null){const sx=q.x<0?-1:1,sz=q.z<0?-1:1,lat=v=>cl(v,-3.5,3.5);[q.ex,q.ez]=Math.random()<.5?[sx*32,sz*32]:Math.abs(q.x)>Math.abs(q.z)?[sx*32,lat(q.z)]:[lat(q.x),sz*32]}
          const d=Math.hypot(q.ex-q.x,q.ez-q.z)||1,e=Math.min(1,dt*7);q.vx+=((q.ex-q.x)/d*14-q.vx)*e;q.vz+=((q.ez-q.z)/d*14-q.vz)*e;if(d<1.2||Math.max(Math.abs(q.x),Math.abs(q.z))>28)gone.add(q)}
        q.x+=q.vx*dt;q.z+=q.vz*dt}}
    else if(q.k==BOWL){q.x+=q.vx*dt;q.z+=q.vz*dt;if(Math.max(Math.abs(q.x),Math.abs(q.z))>22.5)gone.add(q);
      // only a ball that really runs into the robot knocks it over and stuns it; move out of the way and it rolls on by
      if(auth)for(let s=0;s<4;s++){if(S.ko&&S.ko[s]||q.hk&1<<s)continue;const r=robotAt(S,s);if(Math.hypot(r[0]-q.x,r[1]-q.z)>BWR+.9)continue;const p=S.p[s];q.hk|=1<<s;p.stn=Math.max(p.stn||0,TN.bowlStun);p.ch=0;p.pc=p.ps=0;p.v=0;ev.push({k:'shove',s})}
      if(auth)for(const c of L.cr){if(c[2]<=0)continue;const[a,l]=loopAt(c[0]);if(Math.hypot(q.x-(L.or?l:a),q.z-(L.or?-a:l))<BWR+CRATE)boom.push(c)}
      for(const o of L.it)if(o.k==LBOMB)lugKnock(o,LBR,q,BWR,0)}
    else if(q.k==DRYER){q.a=(q.a+2.6*dt)%6.2832;for(const o of L.it)if(o.k==LBOMB)lugBlow(q,o,dt,17)}
    else if(q.k==LBOMB){q.hk=Math.max(0,q.hk-dt);const f=Math.exp(-.75*dt);q.vx*=f;q.vz*=f;q.x+=q.vx*dt;q.z+=q.vz*dt;lugRide(L,q,dt);
      // the corner blocks
      const ax=Math.abs(q.x),az=Math.abs(q.z);if(ax>G-LBR&&az>G-LBR){const ux=Math.sign(q.x),uz=Math.sign(q.z);let dx=Math.min(0,ax-G),dz=Math.min(0,az-G),d=Math.hypot(dx,dz);if(!d){if(ax<az){q.x=ux*G;dx=-1}else{q.z=uz*G;dz=-1}}if(d<LBR){const h=d||1,nx=dx/h*ux,nz=dz/h*uz,vn=q.vx*nx+q.vz*nz;q.x+=nx*(LBR-d);q.z+=nz*(LBR-d);if(vn<0){q.vx-=1.7*vn*nx;q.vz-=1.7*vn*nz}}}
      for(let s=0;s<4;s++){const p=S.p[s],o=getO(s,q);if(o<PL-3)continue;const vo=velO(s,q),l=getL(s,q),wall=S.ko&&S.ko[s]?R-.18:p.st>0&&o<R&&Math.abs(l-p.sl)<SHW/2+LBR?SH0:GOALBACK-1;
        if(o+LBR>wall&&vo>0){setO(s,q,wall-LBR);setV(s,q,-vo*.7,velL(s,q))}
        if(S.ko&&S.ko[s])continue;
        // the force field: a block sends it back, a swing sends it flying
        const pl=PL-thrust(p)+(p.bk||0),sm=p.h<(p.pw>0?.3:.24);
        if(!q.hk&&o+LBR>pl&&o-LBR<pl+.35&&Math.abs(l-p.x)<half(p)+LBR&&(vo>0||sm)){const v=sm?15+5*p.pw:Math.max(5,vo*.85),a=cl(cl((l-p.x)/half(p),-1,1)*.95+(p.hd||0)*.15,-1,1);setV(s,q,-v*Math.cos(a),v*Math.sin(a));setO(s,q,pl-LBR);q.hk=.2;if(sm)p.wh=0;ev.push({k:'lbhit',x:q.x,z:q.z,s,sm})}}
      if(auth&&q.t<=0){let who=0;
        for(const b of S.b){if(b.out||b.d>0)continue;const dx=b.x-q.x,dz=b.z-q.z;if(Math.hypot(dx,dz)>BOOMR+BR)continue;const h=Math.atan2(dz,dx)+(Math.random()-.5)*1.2,v=Math.min(topV(S,b),Math.max(Math.hypot(b.vx,b.vz),pace(S)*1.4));b.vx=Math.cos(h)*v;b.vz=Math.sin(h)*v;b.w=0;b.q=null;b.k=0}
        for(let s=0;s<4;s++){if(S.ko&&S.ko[s])continue;const p=S.p[s],r=robotAt(S,s);if(Math.hypot(r[0]-q.x,r[1]-q.z)<BOOMR+.8){p.stn=Math.max(p.stn||0,TN.boomStun);p.ch=0;p.pc=p.ps=0;who|=1<<s}}
        L.bo=[L.bo[0]+1,q.x,q.z,who];gone.add(q);
        for(const c of L.cr){if(c[2]<=0)continue;const[a,l]=loopAt(c[0]);if(Math.hypot(q.x-(L.or?l:a),q.z-(L.or?-a:l))<BOOMR)boom.push(c)}}}
    if(q.k==BOWL||q.k==CAT&&q.s<100)lugRide(L,q,dt,1);else if(q.k==MIST||q.k==DRYER||q.k==BROLLY&&LUGT[BROLLY]-q.t<.75)lugRide(L,q,dt);
    if(q.t<=0&&(auth||q.t<-1))gone.add(q)}
  if(gone.size)L.it=L.it.filter(q=>!gone.has(q));for(const c of boom)if(c[2]>0)lugBurst(S,c,ev,1)}
function lugBall(S,b,dt,ev){for(const q of S.L.it){if(q.k==BOWL){if(lugKnock(b,BR,q,BWR,0)){b.w*=.4;b.q=null;ev.push({k:'bowlhit',x:b.x,z:b.z})}}else if(q.k==LBOMB){if(lugKnock(b,BR,q,LBR,.7)){b.w*=.4;b.q=null;ev.push({k:'lbhit',x:q.x,z:q.z,s:-1})}}else if(q.k==DRYER)lugBlow(q,b,dt,topV(S,b))}}
const lugPack=L=>L.it.map(q=>[q.k,q.i,lvR(q.x),lvR(q.z),lvR(q.t),lvR(q.vx),lvR(q.vz),lvR(q.a),q.s]);
function lugTake(L,a,bo){const n=x=>Number.isFinite(+x)?+x:0,was=L.it;L.it=(Array.isArray(a)?a:[]).slice(0,9).filter(q=>Array.isArray(q)&&Number.isInteger(q[0])&&q[0]>0&&q[0]<9).map(q=>({k:q[0],i:n(q[1])|0,x:cl(n(q[2]),-34,34),z:cl(n(q[3]),-34,34),t:cl(n(q[4]),0,15),vx:cl(n(q[5]),-20,20),vz:cl(n(q[6]),-20,20),a:cl(n(q[7]),0,7),s:Number.isInteger(q[8])&&q[8]>=0&&q[8]<(q[0]==CAT?200:4)?q[8]:-1,hk:0})).filter(q=>q.k!=PANTS||q.s>=0);
  for(const q of L.it){const o=was.find(o=>o.i==q.i);if(o)q.hk=o.hk}
  if(Array.isArray(bo))L.bo=[n(bo[0])|0,cl(n(bo[1]),-16,16),cl(n(bo[2]),-16,16),n(bo[3])&15]}
