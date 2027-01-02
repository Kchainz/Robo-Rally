/* arenas: 0 factory, 1 ice rink, 2 junkyard, 3 conveyor belt. S.L holds the arena's moving parts; only the host's copy picks anything at random */
const FIREAT=4,TFALL=2.6;// the junkyard tires take TFALL seconds to drop in and settle before they bounce balls
// the perfect hit that lights the fireball: the 4th in a row, after a streak of 3
const PBW=1.75,PBV=3,BKMAX=2.6,BKV=4,BKR=.47,TIRECLR=.95+.7+.45,ARENA=['Factory','Ice Rink','Junkyard','Airport'],BELTZ=3.3,BELTW=.9,BELTX=3.2,BPER=4*3.2+2*Math.PI*3.3,CRATE=.6,BUMP=.95;
function lvInit(v){const r=()=>Math.random();
  if(v==1)return{v,fs:-1,ft:0,fn:TN.snapG,nx:r()*4|0,fw:-1,bz:0,bn:TN.blzG/1.4,bw:0,ca:[-1,0,0],cat:0,cnn:TN.canG,sb:null,sid:0};
  if(v==2)return{v,bt:-9,bm:[[-3.2,-2.4],[3.1,2.5]],sn:TN.tireG,sw:0,mg:{x:0,z:0,on:0,n:TN.magG,w:0},ty:null,tn:9};
  if(v==3)return{v,bd:r()<.5?1:-1,or:0,fn:TN.flipG,fw:0,rs:1,cr:[[2,0,1,0],[2+BPER/2,0,1,0]],pn:30,pa:0,pw:0,it:[],iid:0,lb:[],lh:[],ln:Math.round((2+(r()*4|0))*TN.lugGap/5),bo:[0,0,0,0]};return null}
// where a point s along the baggage carousel is, and which way the loop runs there
function loopAt(s){const L=BELTX,r=BELTZ,a0=2*L,a1=a0+Math.PI*r,a2=a1+2*L;s=(s%BPER+BPER)%BPER;
  if(s<a0)return[-L+s,-r,1,0];if(s<a1){const a=(s-a0)/r;return[L+r*Math.sin(a),-r*Math.cos(a),Math.cos(a),Math.sin(a)]}
  if(s<a2)return[L-(s-a1),r,-1,0];const a=(s-a2)/r;return[-L-r*Math.sin(a),r*Math.cos(a),-Math.cos(a),-Math.sin(a)]}
// snowball cannons on the four corner snowbanks: one aims for 1.2 s (half the time at a robot), then fires a big snowball across the arena
// a lob: high over the corner, low for the last stretch before it lands, then it rolls on until it bursts on a wall
const SBARC=7,sbH=q=>{const u=Math.min(1,(q[6]||0)/SBARC);return .9+2.8*4*u*(1-u)},sbLow=q=>(q[6]||0)>SBARC-1;// a short hop over the corner block, then it rolls low across the arena, knocking balls and robots
const SBAIM=.24,/* how far off the corner-to-middle line a snowball may go: any further and it would cross a goal zone before the middle */SWW=2*Math.PI/3,SWP=Math.PI/2*.1,SWF=2*Math.PI/1.2*1.5;// sweep: 10% of a 90 degree field of fire, one and a half swings during the 1.2 s aim
const CANN=[[12.4,12.4],[-12.4,12.4],[-12.4,-12.4],[12.4,-12.4]],SBR=.75;const robotAt=(S,s)=>{const p=S.p[s],o=PL+2.1+(p.bk||0);return s==0?[p.x,o]:s==1?[p.x,-o]:s==2?[-o,p.x]:[o,p.x]};
function lvSpots(tz){for(let k=0;k<60;k++){const a=Math.random()*6.283,q=2.3+Math.random()*2.64,b=a+.75+Math.random()*2.39,u=2.3+Math.random()*2.64,p=[[q*Math.cos(a),q*Math.sin(a)],[u*Math.cos(b),u*Math.sin(b)]];if(Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])>2.6&&(tz==null||p.every(m=>Math.abs(m[1]-tz)>TIRECLR)))return p}return[[-3.2,-2.4],[3.1,2.5]]}
function lvStep(S,dt,auth,ev){const L=S.L,el=S.el;if(!L)return;
  if(L.v==1){if(L.fs>=0&&(L.ft-=dt)<=0)L.fs=-1;
    if(auth&&el>=L.fn){L.fs=L.nx;L.ft=TN.snapT;L.fn=el+TN.snapG;const a=[0,1,2,3].filter(i=>!(S.ko&&S.ko[i]));L.nx=a[Math.random()*a.length|0];ev.push({k:'snap',s:L.fs})}
    if(auth)L.fw=L.fn-el<1.6?L.nx:-1;
    if(L.bz>0)L.bz=Math.max(0,L.bz-dt);if(auth&&el>=L.bn){L.bz=7;L.bn=el+TN.blzG;ev.push({k:'blizzard'})}if(auth)L.bw=L.bn-el<2?1:0;if(auth&&!L.sb&&L.ca[0]<0&&el>=L.cnn){L.cnn=el+TN.canG;if(!(S.len&&S.t<3)){let c=Math.random()*4|0;if(c===L.lc)c=(c+1+(Math.random()*3|0))%4;L.lc=c;const[ox,oz]=CANN[c],a=Math.atan2(-oz,-ox)+(Math.random()*2-1)*SBAIM,D=Math.hypot(ox,oz),t=[ox+Math.cos(a)*D,oz+Math.sin(a)*D],ts=-1;L.ca=[c,t[0],t[1],Math.random()*6.283];L.cs2=ts;L.cat=1.2;ev.push({k:'aim',c})}}
    if(L.ca[0]>=0){L.cat-=dt;if(L.cat<=0&&auth){let[c,tx,tz]=L.ca;const[cx,cz]=CANN[c];{const sw=SWP*Math.sin(el*SWW+c*1.7),mid=Math.atan2(-cz,-cx),off=Math.atan2(tz-cz,tx-cx)+sw-mid,a0=mid+cl(Math.atan2(Math.sin(off),Math.cos(off)),-SBAIM,SBAIM),dd=Math.hypot(tx-cx,tz-cz);tx=cx+Math.cos(a0)*dd;tz=cz+Math.sin(a0)*dd}const d=Math.hypot(tx-cx,tz-cz)||1;L.sid=(L.sid+1)%1000;L.sb=[cx,cz,(tx-cx)/d,(tz-cz)/d,L.sid,d,0,L.cs2];L.cs2=-1;L.ca=[-1,0,0];ev.push({k:'cannon',c,x:cx,z:cz})}}
    if(L.sb){const q=L.sb;q[0]+=q[2]*TN.sbV*dt;q[1]+=q[3]*TN.sbV*dt;q[6]=(q[6]||0)+TN.sbV*dt;const low=sbLow(q);if(auth&&low){L.sh=L.sh||[];for(let s=0;s<4;s++){if(S.ko&&S.ko[s]||L.sh[s]===q[4])continue;const r=robotAt(S,s);if(Math.hypot(r[0]-q[0],r[1]-q[1])<SBR+1.2){L.sh[s]=q[4];S.p[s].fz=Math.max(S.p[s].fz,TN.sbStun);S.p[s].ch=0;ev.push({k:'sbhit',s,x:r[0],z:r[1]})}}}if(q[6]>=SBARC&&auth){const ax=Math.abs(q[0]),az=Math.abs(q[1]);if((ax>G+.1&&az>G+.1)||Math.max(ax,az)>R+5.4){ev.push({k:'sbpop',x:q[0],z:q[1]});L.sb=null}}else if(Math.hypot(q[0],q[1])>26)L.sb=null}}
  else if(L.v==2){const nearEnd=S.len&&S.t<4;if(auth&&el>=L.sn){if(!nearEnd){L.bm=lvSpots(L.ty?L.ty[1]:null);L.bt=el;ev.push({k:'shake'});if(S.cp&&!capFree(S,S.cp.x,S.cp.z)){[S.cp.x,S.cp.z]=capSpot(S)}}L.sn=el+TN.tireG}if(auth)L.sw=L.sn-el<1&&!nearEnd?1:0;
    const m=L.mg;if(auth){if(m.tx==null||Math.hypot(m.tx-m.x,m.tz-m.z)<.5){const a=Math.random()*6.283,r=Math.random()*5;m.tx=r*Math.cos(a);m.tz=r*Math.sin(a);m.sp=1.4+Math.random()*2}const dx=m.tx-m.x,dz=m.tz-m.z,d=Math.hypot(dx,dz)||1,go=m.sp*Math.min(1,d/1.2),e=Math.min(1,dt*2.5);/* it swings up to speed and eases off, with no sharp turns */m.vx=(m.vx||0)+(dx/d*go-(m.vx||0))*e;m.vz=(m.vz||0)+(dz/d*go-(m.vz||0))*e;m.x+=m.vx*dt;m.z+=m.vz*dt}if(auth&&el>=m.n){m.on=TN.magT;m.n=el+TN.magG;ev.push({k:'magnet'})}
    if(m.on>0){m.on-=dt;if(m.on<=0){m.on=0;if(auth)for(const b of S.b)if(b.mh){b.mh=0;const a=Math.random()*6.283,sp=Math.max(pace(S)*1.15,9,b.fi?b.fsp||0:0);/* a flaming ball leaves as fast as it was hit */b.vx=Math.cos(a)*sp;b.vz=Math.sin(a)*sp;b.w=0;b.k=0;ev.push({k:'fling',x:b.x,z:b.z})}}}
    if(auth)m.w=m.n-el<1.2?1:0;
    if(false){// the rolling bonus tire is retired
const d=Math.random()<.5?1:-1;let z=null;for(let k=0;k<30&&z==null;k++){const q=(Math.random()<.5?-1:1)*(2.2+Math.random()*2.6);if(L.bm.every(m=>Math.abs(m[1]-q)>TIRECLR))z=q}if(z==null)L.tn=el+2;else L.ty=[-d*6.6,z,d*3]}
    if(L.ty){L.ty[0]+=L.ty[2]*dt;if(Math.abs(L.ty[0])>6.9&&L.ty[0]*L.ty[2]>0){L.ty=null;L.tn=el+8+Math.random()*6}}}
  else if(L.v==3){if(auth&&el>=L.fn){L.or^=1;if(!L.or)L.bd=-L.bd;L.fn=el+TN.flipG;ev.push({k:'flip'})}
    if(L.pa>0)L.pa=Math.max(0,L.pa-dt);if(auth&&el>=L.pn){L.pa=15;L.pn+=30;ev.push({k:'pbelt'})}if(auth)L.pw=L.pn-el<1.5||(L.pa>0&&L.pa<2)?1:0;if(auth){L.fw=L.fn-el<2?1:0;L.rs=S.len&&S.t<20&&S.t>0?2:1}
    for(const c of L.cr){if(c[2]<=0){c[3]-=dt;if(c[3]<=0&&auth){// a new case drops onto a random spot, clear of the other one
          let q=Math.random()*BPER;for(let k=0;k<30&&L.cr.some(o=>o!==c&&o[2]>0&&Math.min((q-o[0]+BPER)%BPER,(o[0]-q+BPER)%BPER)<7);k++)q=Math.random()*BPER;c[0]=q;c[2]=1}}
      else c[0]=(c[0]+L.bd*1.7*L.rs*dt+BPER)%BPER}if(S.cp)lugRide(L,S.cp,dt);lugStep(S,dt,auth,ev)}}
function lvBall(S,b,dt,auth,ev){const L=S.L;
  if(L.v==1){const q=L.sb;if(q&&auth&&sbLow(q)&&b.sbi!==q[4]&&Math.hypot(b.x-q[0],b.z-q[1])<SBR+BR){b.sbi=q[4];const sp=Math.hypot(b.vx,b.vz)||pace(S),ux=b.vx/sp,uz=b.vz/sp,nx=q[2]*2+ux,nz=q[3]*2+uz,nd=Math.hypot(nx,nz)||1;b.vx=nx/nd*sp;b.vz=nz/nd*sp;b.w=0;ev.push({k:'sbball',x:b.x,z:b.z})}}
  else if(L.v==2){if(S.el-(L.bt??-9)>TFALL)for(const m of L.bm){const dx=b.x-m[0],dz=b.z-m[1],d=Math.hypot(dx,dz);if(d<BR+BUMP&&d>1e-6){const nx=dx/d,nz=dz/d,vn=b.vx*nx+b.vz*nz;b.x+=nx*(BR+BUMP-d);b.z+=nz*(BR+BUMP-d);
      if(vn<0){b.vx-=1.9*vn*nx;b.vz-=1.9*vn*nz;b.w*=.5;if(auth){const t=(Math.random()-.5)*.7,c=Math.cos(t),s=Math.sin(t),rx=b.vx*c-b.vz*s,rz=b.vx*s+b.vz*c;if(rx*nx+rz*nz>0){b.vx=rx;b.vz=rz}}ev.push({k:'tirehit',x:b.x,z:b.z,i:L.bm.indexOf(m)})}}}
    const g=L.mg;if(g.on>0){const dx=g.x-b.x,dz=g.z-b.z,d=Math.hypot(dx,dz);if(b.mh||d<.9){b.mh=1;const e=Math.min(1,dt*14);b.x+=(g.x+(b.i%3-1)*.35-b.x)*e;b.z+=(g.z+((b.i>>1)%3-1)*.35-b.z)*e;b.vx=b.vz=0}else if(d<3.8){const a=90*TN.magF*(1-d/5.4)*dt;b.vx+=dx/d*a;b.vz+=dz/d*a}}
    if(L.ty&&auth&&b.l>=0&&Math.hypot(b.x-L.ty[0],b.z-L.ty[1])<BR+.7){score(S,b.l,1);S.st[b.l][0]++;ev.push({k:'tire',s:b.l,x:L.ty[0],z:L.ty[1]});L.ty=null;L.tn=S.el+9+Math.random()*5;
      const top=tops(S);if(S.goal&&S.sc[top[0]]>=S.goal){S.ph='over';S.win=top}}}
  else if(L.v==3){const al=L.or?-b.z:b.x,ln=L.or?b.x:b.z,ex=Math.abs(al)-BELTX;let off,tx,tz;
    if(ex<=0){off=Math.abs(ln)-BELTZ;tx=ln<0?1:-1;tz=0}else{const rx=Math.sign(al)*ex,d=Math.hypot(rx,ln)||1;off=d-BELTZ;tx=-ln/d;tz=rx/d}
    if(Math.abs(off)<BELTW){const a=L.bd*14*TN.belt*L.rs*dt;b.vx+=a*(L.or?tz:tx);b.vz+=a*(L.or?-tx:tz)}
    for(const c of L.cr){if(c[2]<=0)continue;const[pa,pl]=loopAt(c[0]),cx=L.or?pl:pa,cz=L.or?-pa:pl,dx=b.x-cx,dz=b.z-cz,qx=cl(dx,-CRATE,CRATE),qz=cl(dz,-CRATE,CRATE);let ex=dx-qx,ez=dz-qz,d=Math.hypot(ex,ez);
      if(d<BR){if(d<1e-6){if(Math.abs(dx)>Math.abs(dz)){ex=Math.sign(dx)||1;ez=0}else{ex=0;ez=Math.sign(dz)||1}d=0}const nx=d?ex/d:ex,nz=d?ez/d:ez,vn=b.vx*nx+b.vz*nz;b.x+=nx*(BR-d);b.z+=nz*(BR-d);
        if(vn<0){b.vx-=1.9*vn*nx;b.vz-=1.9*vn*nz;b.w*=.5;if(auth){lugBurst(S,c,ev);ev.push({k:'crate',x:b.x,z:b.z})}}}}lugBall(S,b,dt,ev)}}
