const SPLT=2;
function doSplit(S,b,born,ev){b.spt=0;ev.push({k:'splitgo',x:b.x,z:b.z,s:b.l});for(const a of[Math.random()<.5?-.5:.5])if(S.b.length+born.length<S.mx)born.push({...b,q:null,tr:0,rs:0,k:0,spt:0,i:++S.id,vx:b.vx*Math.cos(a)-b.vz*Math.sin(a),vz:b.vx*Math.sin(a)+b.vz*Math.cos(a),w:0,g:0,e:1})}
function capFree(S,x,z){const L=S.L;if(!L)return true;if(L.v==2&&L.bm.some(m=>Math.hypot(x-m[0],z-m[1])<BUMP+2))return false;if(L.v==2&&L.mg&&Math.hypot(x-L.mg.x,z-L.mg.z)<1.6)return false;if(L.v==3&&L.cr.some(c=>{const[a,l]=loopAt(c[0]);return c[2]>0&&Math.hypot(x-(L.or?l:a),z-(L.or?-a:l))<CRATE+1.7}))return false;return true}
function capSpot(S){let x=0,z=0;for(let k=0;k<40;k++){const a=Math.random()*6.283,q=2.4+Math.random()*2.4;x=q*Math.cos(a);z=q*Math.sin(a);if(capFree(S,x,z))break}return[x,z]}
const zapT=(S,s)=>[0,1,2,3].filter(i=>team(S,i)!=team(S,s)&&!(S.ko&&S.ko[i])&&!(S.p[i].sk>0||S.p[i].skd>0));
function grab(S,b,born){const c=S.cp,s=b.l;S.cp=null;S.cn=S.el+(TN.capGap*.75+Math.random()*TN.capGap*.5)/pfq(S);let v=-1;
  if(c.k==WIDE)S.p[s].wd=TN.wideT;
  if(c.k==BOOST)S.p[s].sb=TN.boostT;
  if(c.k==DASH)S.p[s].dh=1;
  if(c.k==SHIELD){S.p[s].st=TN.shieldT;S.p[s].sl=(Math.random()*2-1)*(G-SHW/2)}
  if(c.k==FREEZE){const r=[0,1,2,3].filter(i=>team(S,i)!=team(S,s)&&!(S.ko&&S.ko[i])),m=Math.max(...r.map(i=>S.sc[i])),q=r.filter(i=>S.sc[i]==m);v=q[Math.random()*q.length|0];S.p[v].fz=TN.freezeT;S.p[v].ch=0}
  if(c.k==BOMB){b.bc=TN.bombN;b.spt=0}// this ball is now the bomb: it arms after TN.bombN hits
  if(c.k==SHRINK){const r=zapT(S,s),m=Math.max(...r.map(i=>S.sc[i])),q=r.filter(i=>S.sc[i]==m);v=q[Math.random()*q.length|0];S.p[v].skd=.5}
  if(c.k==SPLIT)b.spt=SPLT;// the ball flashes and swells for SPLT seconds, then splits
  S.pk={n:S.pk.n+1,k:c.k,s,v,x:c.x,z:c.z}}
