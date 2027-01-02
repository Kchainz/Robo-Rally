// entrance sounds on the app side; the count itself is the clock, smoothed for online guests
let introT=null;
function introEnd(){introT=null;$('go').classList.remove('hi');if(gfx)gfx.intro(null)}
function introSound(c,w){/* w: the longer wide-view timings */
  if(c==0){const k=w?1.7:1;tone(90,.5*k,'sawtooth',.07,480);hiss(.5*k,'bandpass',300,1400,1,.25);tone(1750,.55,'sine',.09,1250,w?.7:.4);hiss(.55,'bandpass',2600,1800,3,.3,w?.7:.4)}
  if(c==1){const d=w?.55:.42;tone(1500,d,'sine',.1,400);tone(120,.55,'sine',.34,34,d);hiss(.3,'lowpass',900,120,1,.45,d)}
  if(c==2){const d=w?2:1;hiss(d,'lowpass',420,180,2,.4);for(let i=0;i<d*4;i++)tone(620,.06,'sine',.1,520,.12+i*.22);tone(130,.3,'sine',.2,60,d)}
  if(c==3){const d=w?2.7:.95;for(let i=0;i*.062<d;i++)hiss(.05,'lowpass',900,400,1,.35,i*.062);tone(170,d,'sine',.05,190);tone(110,.25,'sine',.16,55,d)}}
function introTick(dt){
  if(!S.intro&&mode=='client'&&S.ph=='count'&&S.c>3.45)S.intro=S.c>INTRO_LEN[2]+.1?1:2;
  const on=!!gfx&&mode!='demo'&&S.ph=='count'&&S.intro;if(!on){if(introT!=null)introEnd();if(S.ph!='count')S.intro=0;return}
  const st=S.intro,want=Math.max(0,INTRO_LEN[st]-S.c),was=introT;
  introT=was==null||mode!='client'||Math.abs(want-was)>.25?want:was+(paused?0:dt);gfx.intro(introT,st);
  const cs=S.cs||[0,1,2,3],ord=INTRO_ORD(cs);
  ord.forEach((n,i)=>{const a=st==2?INTRO_WIDE[cs[n]]:INTRO_AT[i];if((was==null?a==0&&introT<.3:was<a&&introT>=a)&&!paused)introSound(cs[n],st==2)});
  $('go').classList.toggle('hi',st==1&&introT<5.2)}
