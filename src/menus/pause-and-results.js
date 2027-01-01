function setPause(v){if(mode!='local'||endShown||S.ph=='over')return;paused=v;show(v?'pPause':null)}
$('resume').onclick=()=>setPause(false);$('restart').onclick=()=>startLocal();$('psnd').onclick=()=>$('snd').click();$('pctl').onclick=()=>show('pSet');
$('pause').onclick=()=>mode=='local'?setPause(true):leave();
function menu(){mode='demo';view=0;fresh();S.len=S.goal=S.lm=S.t=0;S.ph='play';names=[];$('go').textContent='';show('pMenu')}
$('quit2').onclick=menu;$('quit').onclick=()=>net?leave():menu();
// results names: the robot's name in its own color, then who played it: P1, P2… on a shared screen or TV, the nickname online, or CPU
function endTag(s){if(!names[s]||names[s]=='CPU')return'CPU';if(net&&!net.tv)return names[s];const h=[0,1,2,3].filter(i=>names[i]&&names[i]!='CPU');return'P'+(h.indexOf(s)+1)}
function endName(el,s){const b=document.createElement('b');b.className='rn';b.textContent=rname(s);b.style.color=COL[s];el.replaceChildren(b,' ('+endTag(s)+')')}
// an award shows on the results only for an extraordinary number: past what the best computer players reach in simulated matches.
// Each needs both a rate per minute and a minimum count, and only the single wildest one is shown
function awards(){const mn=Math.max(.5,S.el/60),A=[['Brick Wall',s=>S.st[s][2],80,60,'saves'],['Perfectionist',s=>S.st[s][3],24,20,'perfect hits'],['Fireball Fiend',s=>AW.fi[s],6,6,'fireball hits'],['Corner Artist',s=>S.st[s][5],4,5,'corner swings'],
    ['Snowball Magnet',s=>AW.sb[s],2.5,5,'snowball hits'],['Ice Cube',s=>AW.fz[s],2.5,5,'times frozen'],['Speed Demon',s=>AW.ds[s]|0,8,8,'dashes'],['Butterfingers',s=>S.st[s][1],12,12,'goals let in']];
  const got=[];for(const[n,f,rate,least,u]of A){const min=Math.max(least,rate*mn),v=[0,1,2,3].map(f),m=Math.max(...v);if(m<min||v.filter(x=>x==m).length>1)continue;got.push({n,s:v.indexOf(m),m,u,r:m/min})}
  got.sort((a,b)=>b.r-a.r);const pick=got.slice(0,1);
  if(!pick.length)return null;const d=document.createElement('div');d.className='aw';
  for(const g of pick){const e=document.createElement('span');const b=document.createElement('b');b.textContent=g.n;const r=document.createElement('i');r.textContent=rname(g.s);r.style.color=COL[g.s];e.append(b,r,' '+g.m+' '+g.u);d.append(e)}return d}
function ended(){endShown=true;const w=S.win,cn=who;$('endT').textContent=S.tp&&one(S,w)?w.map(cn).join(' and ')+' win!':w.length>1?'It’s a draw':who(w[0])=='You'?'You win!':who(w[0])+' wins!';
  const place=s=>S.lm?(S.win.includes(s)?9:S.ord.indexOf(s)):S.sc[s];$('rank').replaceChildren(...[0,1,2,3].sort((a,b)=>place(b)-place(a)).map(s=>{const d=document.createElement('div');d.className='row';const i=document.createElement('i');i.className='dot';i.style.background=COL[s];const a=document.createElement('span');endName(a,s);const n=document.createElement('span');n.className='num';n.style.fontSize='28px';n.textContent=S.sc[s];d.append(i,a,n);return d}));
  {const cols=[['Goals',0],['Saves',2],['Let in',1],['Perfect',3]],val=s=>S.st[s][0]*3+S.st[s][2]+S.st[s][3]*2+S.st[s][4]*2+S.st[s][5]*2-S.st[s][1]*2,mvp=[0,1,2,3].reduce((a,b)=>val(b)>val(a)?b:a);
   const t=document.createElement('table'),h=t.insertRow();for(const c of['',...cols.map(c=>c[0])]){const e=document.createElement('th');e.textContent=c;h.append(e)}
   for(const s of[0,1,2,3]){const w=t.insertRow();const a=w.insertCell(),i=document.createElement('i');i.style.background=COL[s];a.append(i,rname(s)+' ('+endTag(s)+')'+(s==mvp?' ★':''));if(s==mvp)w.className='mvp';for(const[,j]of cols)w.insertCell().textContent=S.st[s][j]}
   const cap=document.createElement('p');cap.textContent='★ Player of the match: '+rname(mvp)+' ('+endTag(mvp)+')';const aw=awards();$('stats').replaceChildren(t,cap,...(aw?[aw]:[]))}
  $('again').hidden=mode=='client';$('chg').hidden=!(net&&mode=='host');if(gfx)w.forEach(s=>gfx.seats[s].joy=3);snd.win(!(w.length>1&&!(S.tp&&one(S,w))));winMoment(w,()=>{if(!endShown)return;if(net&&!net.tv&&!$('winfx').hidden){const b=$('seeR');b.hidden=false;b.focus({preventScroll:true});return}results()})}
function results(){$('seeR').hidden=true;show('pEnd');if(net&&!net.tv)$('winfx').hidden=true;if(mode=='client')flash('Waiting for the host to start the next match',0)}
$('seeR').onclick=results;
$('chg').onclick=()=>{if(!net||mode!='host')return;net.st='lobby';net.rc=[];show('pRoom');lobby();send(true)};
$('again').onclick=()=>mode=='host'?startNet():startLocal();
let nt;function flash(t,ms=3500){clearTimeout(nt);$('note').textContent=t;$('note').hidden=!t;if(ms)nt=setTimeout(()=>$('note').hidden=true,ms)}

