// rally counter: counts every hit on a ball until it goes in. It appears at 5 hits, ticks higher in pitch on every hit and flashes at every 10 (no cheer)
const RALLYSHOW=5,SAVEFAST=.68;let rallyT=0;
function rallyHit(e){if(mode=='demo'||!e.rc)return;const n=e.rc,el=$('rally');if(n<RALLYSHOW)return;
  const best=Math.max(n,...S.b.map(b=>b.rc|0));if(n<best)return;
  el.hidden=false;el.classList.remove('fade','hit','mile');void el.offsetWidth;const mile=n%10==0;el.classList.add(mile?'mile':'hit');el.children[1].textContent=n;
  el.style.setProperty('--rc',n>=30?'#ff3b3b':n>=20?'#ff8a2a':n>=10?'#ffd23a':'#fff');
  const k=Math.min(n-RALLYSHOW,30);tone(520*2**(k/14),.07,'square',.045,560*2**(k/14));
  if(mile){gfx&&gfx.shake(.3)}
  rallyT=2.5}
function rallyTick(dt){if(rallyT<=0)return;const el=$('rally'),best=Math.max(0,...S.b.map(b=>b.rc|0));
  if(best<RALLYSHOW||S.ph!='play'){rallyT-=dt;if(!el.classList.contains('fade'))el.classList.add('fade');if(rallyT<=0)el.hidden=true}}
// a big save: a fast ball heading at a robot's goal knocked away
function bigSave(e){if(mode=='demo')return;const s=e.s;gfx&&gfx.feel(s,'happy',1.8);if(e.tr)pop('SAVE!',s,'save');
  if(gfx){gfx.burst(e.x,e.z,-1,24,12);gfx.burst(e.x,e.z,s,20,9);gfx.seats[s].joy=1;gfx.shake(.55)}
  if(ac&&pref.vs){tone(1900,.18,'square',.06,1700);tone(2850,.22,'triangle',.07,2600,.01);tone(95,.18,'sine',.3,45)}
  blip(s,false,.2)}
