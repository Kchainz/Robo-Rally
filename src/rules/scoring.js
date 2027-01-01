// last man standing: knock out whoever has the fewest points; a tie for last turns into a duel instead
const alive=S=>[0,1,2,3].filter(i=>!S.ko[i]);
function knock(S){const a=alive(S),m=Math.min(...a.map(i=>S.sc[i])),low=a.filter(i=>S.sc[i]==m);if(low.length==1)out(S,low[0]);else S.du=low}
function out(S,s){S.ko[s]=1;S.p[s].dh=0;S.ord.push(s);S.kn++;S.du=null;S.nx=S.el+S.lm;S.p[s].ch=0;S.p[s].st=0;const a=alive(S);if(a.length==1){S.ph='over';S.win=a}}
// ball b ends up in seat s's goal. Returns true when that ends the match
function goal(S,s,b){b.out=1;S.p[s].ps=S.p[s].pc=0;const pts=b.g?2:1;score(S,s,-1);S.st[s][1]++;if(b.l>=0&&team(S,b.l)!=team(S,s)){score(S,b.l,pts);S.st[b.l][0]+=pts;if(b.tr)S.cl={n:S.cl.n+1,k:2+b.tr,s:b.l}}
  S.n++;if(!S.sd)S.sp=Math.max(S.sp,Math.random()<.3?.2:Math.random()*4);S.g={n:S.g.n+1,o:s,l:b.l,x:b.x,z:b.z,v:pts};
  if(S.du&&S.du.includes(s))out(S,s);if(S.ph=='over')return true;
  const top=tops(S);if((S.goal&&S.sc[top[0]]>=S.goal)||(S.sd&&one(S,top))){S.ph='over';S.win=top}return S.ph=='over'}
