// character select: shown after Start match, one row per seat. P1 to P4 pick their own robot; computer players can be changed too
const PERKT=['Wider field, but slower','Much harder smashes, a bit slower','Fastest slider, softer smashes','Big curve, softer smashes'];
function charRow(s,label,cur,edit,pick){const d=document.createElement('div');d.className='row crow';const i=document.createElement('i');i.className='dot';i.style.background=COL[s];
  const t=document.createElement('span');t.className='clab';t.textContent=label;const box=document.createElement('span');box.className='cpick';
  const nm=document.createElement('span');nm.className='cnm';const b=document.createElement('b');b.textContent=ROB[cur].name;const k=document.createElement('small');k.textContent=(net&&mode=='client'?S.chp:pref.chp)?PERKT[cur]:'No perk';nm.append(b,k);
  if(edit){const a=(d2,tx,lab)=>{const q=document.createElement('button');q.className='carr';q.textContent=tx;q.setAttribute('aria-label',lab+' for '+label);q.onclick=()=>pick((cur+d2+4)%4);return q};box.append(a(-1,'◀','Previous robot'),nm,a(1,'▶','Next robot'))}else box.append(nm);
  d.append(i,t,box);return d}
function charsUp(){const np=pref.np;$('chars').replaceChildren(...[0,1,2,3].map(s=>charRow(s,s<np?(np==1?'You':'P'+(s+1)):'CPU',pref.chs[s],true,c=>{pref.chs[s]=c;save();charsUp()})));for(const b of document.querySelectorAll('.chpSw'))b.setAttribute('aria-checked',!!pref.chp)}
for(const b of document.querySelectorAll('.chpSw'))b.onclick=()=>{pref.chp=!pref.chp;save();charsUp();if(net)lobby(),send(true)};
function chars(){if(net&&mode=='host')return[0,1,2,3].map(s=>net.seat[s]&&net.cc&&net.cc[s]!=null?net.cc[s]:pref.chs[s]);return pref.chs.slice()}
$('start').onclick=()=>CS3.open();
$('charGo').onclick=startLocal;$('charBack').onclick=()=>show('pMenu');
addEventListener('keydown',e=>{if($('pChar').hidden||typing(e)||e.repeat)return;for(let s=0;s<pref.np;s++){const k=pref.kb[s];if(e.code==k[0]||e.code==k[1]){pref.chs[s]=(pref.chs[s]+(e.code==k[0]?3:1))%4;save();charsUp();e.preventDefault();return}}});
