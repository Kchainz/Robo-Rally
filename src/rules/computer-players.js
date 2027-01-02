const LV=[['Easy',.6,5.1,.35,.06],['Normal',.43,3.7,.47,.2],['Hard',.3,2.6,.59,.35],['Hyper',.15,1.3,.84,.55]];
function cpu(S,s,lv,M,dt){const[,react0,err,spd,sm]=LV[lv],react=react0*TN.cpu,p=S.p[s];M.c=(M.c||0)-dt;let hit=0,best=null,bt=9;
  for(const b of S.b){if(b.d>0||b.out)continue;const vo=velO(s,b);if(vo<=.5)continue;const t=(PL+(p.bk||0)-BR-getO(s,b))/vo;if(t>-.02&&t<bt){bt=t;best=b}}
  // the arenas with things that knock or drag the ball about: the computer looks again at once when its path changes, and more often besides
  const hz=S.lv>0;if(best){const h=Math.atan2(velL(s,best),velO(s,best));if(hz&&M.bi==best.i&&Math.abs(h-M.h0)>.08)M.c=Math.min(M.c,react*.2);M.h0=h;M.bi=best.i}
  const key=best&&best.i+':'+S.n+':'+best.l+(lv>1?':'+(best.pc|0):'');
  if(best&&M.a!=key){M.a=key;const rv=[0,1,2,3].filter(i=>team(S,i)!=team(S,s)&&!(S.ko&&S.ko[i])),mx=Math.max(...rv.map(i=>S.sc[i])),far=s^1,sd=rv.filter(i=>i!=far),ld=sd.filter(i=>S.sc[i]==mx),pick=lv>2&&ld.length&&Math.random()<.5?ld:sd.length?sd:rv,g=rv.includes(far)&&Math.random()<[.34,.33,.41,.45][lv]?far:pick[Math.random()*pick.length|0];
    M.o=(g>>1)==(s>>1)?{l:(Math.random()-.5)*8,o:-10}:{l:(s<2?(g==3?1:-1):(g==0?1:-1))*10,o:Math.random()<[.1,.1,.1,.15][lv]?3+Math.random()*2:-1-Math.random()*4};M.e=(Math.random()-.5)*[1.2,.9,.5,.2][lv];M.z=Math.random()<[.23,.125,.06,.05][lv]?(Math.random()<.5?-1:1)*(half(p)+.8+Math.random()*2):0;M.t=Math.random()<[.045,.05,.045,.02][lv]?(Math.random()<.5?-1:1):0;M.c=0;M.h=!M.t&&S.op&CHARGE&&lv&&bt>.6&&Math.random()<sm*.45}
  if(best&&inMist(S,best)&&bt>.12)M.c=Math.max(M.c,.04);// a ball inside the perfume can't be seen
  let lb=0;if(S.L&&S.L.it&&S.L.it.length)for(const q of S.L.it)if(q.k==LBOMB&&!q.hk&&!(best&&bt<.4)&&velO(s,q)>-2&&getO(s,q)+LBR>PL-1.1&&getO(s,q)<PL+.6&&Math.abs(getL(s,q)-p.x)<half(p)&&Math.random()<dt*[2,4,7,12][lv])lb=1;
  if(M.c<=0){M.c=react*(.7+Math.random()*.6)*(hz?.65:1);
    if(best&&bt<2.2)M.x=cl(getL(s,best)+velL(s,best)*bt-SG[s]*best.w*Math.hypot(best.vx,best.vz)*velO(s,best)*bt*bt*.12*(lv+1),-G,G)+(Math.random()-.5)*(err*(hz?.7:1)*Math.min(1,bt*1.6)+(hz?.9:1.3));
    else M.x=p.x*.4;
    if(best&&bt<2.2&&M.o){const a=Math.atan2(M.o.l-M.x,PL-BR-M.o.o);M.x-=cl(along(a,ANGLE,TOUCH)+M.e,-1,1)*half(p);M.x+=M.z}}
  const c=M.h&&best&&bt>.085?1:0;
  if(M.t&&best&&bt<.16){if(bt<.06&&M.b!=key){M.b=key;hit=1}return{m:M.t,h:hit,c:0,np:0,ai:1}}
  if(best&&bt<.085&&M.b!=key){M.b=key;hit=!M.h&&Math.random()<sm}
  const d=(M.x||0)-p.x;let ds=0;if(p.dh&&lv>=1&&best&&bt<.6&&Math.abs(d)>2.4&&M.dk!=key){M.dk=key;if(Math.random()<[0,.5,.8,.95][lv])ds=Math.sign(d)}
  return{m:Math.abs(d)<.15?0:cl(d*1.6,-1,1)*spd,h:hit||lb,c,np:Math.random()>lv*.17?1:0,d:ds,ai:1}}
