// fireball hit: a deep roaring whoosh (bigger the moment the ball first catches fire)
// noise swept from f0 to f1, for sprays, whooshes, rustles and rumbles
function hiss(d,type,f0,f1,q,v,at=0,up=.01){if(!pref.vs||hushed()||!ac)return;v*=TV;try{const t=ac.currentTime+at,n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=noise();n.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+up);g.gain.setValueAtTime(v,t+Math.max(up,d*.45));g.gain.linearRampToValueAtTime(0,t+d);n.connect(f).connect(g).connect(sfxG);n.start(t,Math.random()*1.5);n.stop(t+d+.02)}catch(e){}}
// every suitcase pops its latches, then each thing inside has a sound of its own. n: a second moment (the cat's swipe, the underwear landing, the bowling ball hitting a robot)
const lugSay=(k,n)=>withV({[BOWL]:'vBowl',[MIST]:'vMist',[PANTS]:'vPants'}[k],()=>lugSayIn(k,n));
function lugSayIn(k,n){const T=tone;if(!n&&k!=CAT&&k!=LBOMB&&k!=CLOTHES&&k!=BROLLY&&k!=DRYER){T(1900,.03,'square',.07,1200);T(2300,.03,'square',.07,1500,.05)}
  if(k==CAT){if(n)clip('sfxswipe',1.1);else clip('sfxmeow',1,.08)}// recordings: a meow, and a swipe when it catches a ball
  else if(k==BOWL){if(n){for(let i=0;i<9;i++){const a=i*.022+Math.random()*.05,f=900+Math.random()*1300;T(f,.07,'triangle',.36,f*.8,a);hiss(.05,'bandpass',f*1.6,f*1.4,3,.6,a,.002)}T(110,.24,'sine',.7,55)}else{T(120,.36,'sine',.85,42,.06);T(240,.2,'triangle',.3,80,.06);hiss(.16,'lowpass',900,160,.7,1.2,.06,.003)}}// a heavy thud; a strike when it bowls into a robot
  else if(k==CLOTHES)clip('sfxcloth',1.2);// a recording of the case bursting
  else if(k==PANTS){if(n){T(170,.3,'triangle',.3,430);T(430,.22,'triangle',.18,190,.14)}else{T(1500,.6,'sine',.15,330);T(3000,.6,'sine',.03,660)}}// a slide whistle, and a boing as it lands
  else if(k==BROLLY)clip('sfxbrolly',1.2,0,.36);// a recording of it snapping open, skipping its lead-in so the snap lands as the canopy opens
  else if(k==MIST){for(const a of[.05,.3,.5])hiss(.2,'highpass',5200,7600,.8,.3,a,.015);[1568,2093,2637].forEach((f,i)=>T(f,.5,'sine',.05,f,.65+i*.09))}// psst, psst, psst and a sparkle
  else if(k==LBOMB){flash('Bomb in the luggage! Hit it away before it blows',2000)}// its beeping is bombBeep, timed to the fuse
  }// the hair dryer's recording is dryRun, which lasts as long as the dryer does
function fireWhoosh(big){if(!ac||!pref.vs||hushed())return;try{const t=ac.currentTime,n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=noise();f.type='lowpass';f.Q.value=.8;f.frequency.setValueAtTime(big?2600:1800,t);f.frequency.exponentialRampToValueAtTime(260,t+(big?.6:.4));
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime((big?.5:.32)*TN.vFire,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+(big?.65:.45));n.connect(f).connect(g).connect(sfxG);n.start(t,Math.random());n.stop(t+.7);tone(big?110:140,big?.45:.25,'sine',(big?.28:.18)*TN.vFire,55)}catch(e){}}
// dash: a quick airy whoosh
function whoosh(){if(!ac||!pref.vs||hushed())return;try{const t=ac.currentTime,n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=noise();f.type='bandpass';f.Q.value=1.6;f.frequency.setValueAtTime(700,t);f.frequency.exponentialRampToValueAtTime(3200,t+.16);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.22*TN.vDash,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+.2);n.connect(f).connect(g).connect(sfxG);n.start(t,Math.random());n.stop(t+.22)}catch(e){}}
// the longest rally in play, from 4 hits up (full at about 18), so the goal cheer is louder after a long rally
let tensK=0;
function tension(){const r=S.ph=='play'&&mode!='demo'&&!paused?Math.max(0,...S.b.map(b=>b.rc|0)):0;tensK=r<4?0:Math.min(1,(r-3)/15)}
// a goal: no crowd cheer (Kyle found the synthetic cheer buzzy); the chime and the scorer's voice carry it
function goalCheer(){tensK=0}
// golden goal: Kyle's explosion clip (tail trimmed to 5.5 s with a 2 s fade, normalized to -16 LUFS, played at 80%); the built-in synth boom plays only if the clip isn't ready yet
let gbBuf=null,gbLoad=0;
function gbGet(){if(gbBuf||gbLoad||!ac||document.readyState=='loading')return;const t=document.getElementById('goldboom');if(!t)return;gbLoad=1;
  try{const raw=atob(t.textContent.trim()),u=new Uint8Array(raw.length);for(let j=0;j<raw.length;j++)u[j]=raw.charCodeAt(j);ac.decodeAudioData(u.buffer).then(b=>gbBuf=b).catch(()=>gbLoad=0)}catch(e){gbLoad=0}}
// heartbeat: one lub-dub from Kyle's clip on each of the last 5 seconds, starting with the countdown voice and getting a little louder each beat (110% to 150%)
let hbBuf=null,hbLoad=0;
function hbGet(){if(hbBuf||hbLoad||!ac||document.readyState=='loading')return;const t=document.getElementById('heart');if(!t)return;hbLoad=1;
  try{const raw=atob(t.textContent.trim()),u=new Uint8Array(raw.length);for(let j=0;j<raw.length;j++)u[j]=raw.charCodeAt(j);ac.decodeAudioData(u.buffer).then(b=>hbBuf=b).catch(()=>hbLoad=0)}catch(e){hbLoad=0}}
function heart(e){hbGet();if(!hbBuf||!ac||!pref.vs||hushed())return;try{const src=ac.createBufferSource(),g=ac.createGain();g.gain.value=(1.1+.1*(5-e))*TN.vHeart;src.buffer=hbBuf;src.connect(g).connect(sfxG);src.start(ac.currentTime)}catch(x){}}
const mgBuf={},mgLoad={};let mgSrc=null,mgG=null;
function mgGet(id){if(mgBuf[id]||mgLoad[id]||!ac||document.readyState=='loading')return mgBuf[id];const t=document.getElementById(id);if(!t)return;mgLoad[id]=1;
  try{const raw=atob(t.textContent.trim()),u=new Uint8Array(raw.length);for(let j=0;j<raw.length;j++)u[j]=raw.charCodeAt(j);ac.decodeAudioData(u.buffer).then(b=>mgBuf[id]=b).catch(()=>mgLoad[id]=0)}catch(e){mgLoad[id]=0}}
/* left: seconds the magnet still has, 0 to stop. The loop is also given its own end, so it can't run on if the screen stops drawing */
function magPull(left){if(!ac)return;const t=ac.currentTime;
  if(left>0&&pref.vs){const b=mgGet('magpull');mgGet('magrel');if(!b)return;
    if(!mgSrc){mgSrc=ac.createBufferSource();mgG=ac.createGain();mgSrc.buffer=b;mgSrc.loop=true;mgSrc.loopStart=.15;mgSrc.loopEnd=.15+b.duration-.4;mgG.gain.setValueAtTime(0,t);mgG.gain.linearRampToValueAtTime(1.035*TN.vMag,t+.12);mgSrc.connect(mgG).connect(sfxG);mgSrc.start(t,.15)}
    mgSrc.stop(t+left+.25)}
  else if(mgSrc){const s=mgSrc;mgG.gain.cancelScheduledValues(t);mgG.gain.setValueAtTime(mgG.gain.value,t);mgG.gain.linearRampToValueAtTime(0,t+.07);s.stop(t+.08);mgSrc=null}}
function magRelease(){const b=mgGet('magrel');if(!b||!pref.vs)return;const src=ac.createBufferSource(),g=ac.createGain();g.gain.value=1.5*TN.v_magrel;src.buffer=b;src.connect(g).connect(sfxG);const[at,skip]=cue('magrel');src.start(ac.currentTime+at,skip)}
/* Kyle's clips for the bomb going off and the shrink ray firing; a stand-in tone plays if one isn't ready yet */
function clip(id,v,at=0,off=0){const b=mgGet(id);if(!b||!ac||!pref.vs||hushed())return false;const src=ac.createBufferSource(),g=ac.createGain();g.gain.value=v*(TN['v_'+id]??1);src.buffer=b;src.connect(g).connect(sfxG);[at,off]=cue(id,at,off);src.start(ac.currentTime+at,off);return true}
function bombBeep(at){const b=mgGet('sfxbeep');if(!b||!ac||!pref.vs||at>=b.duration)return null;const src=ac.createBufferSource(),g=ac.createGain();g.gain.value=.9*TN.v_sfxbeep;src.buffer=b;src.connect(g).connect(sfxG);src.start(0,Math.max(0,at));return src}
// loops the steady middle of the recording for as long as the dryer is out: its volume follows the dryer's own time left each frame,
// so the two always end together (the stop set here is only a backstop, in case the screen stops drawing)
function dryRun(left){const b=mgGet('sfxdryer');if(!b||!ac||!pref.vs||left<=.05)return null;const t=ac.currentTime,src=ac.createBufferSource(),g=ac.createGain();src.buffer=b;src.loop=true;src.loopStart=1.030;src.loopEnd=4.630;g.gain.value=0;src.connect(g).connect(sfxG);src.start(t);src.stop(t+left+4);src.vol=g.gain;return src}
function bombHush(o){if(o.beep){try{o.beep.stop()}catch(e){}o.beep=null}}
let blzSrc=null;
function blzSound(at){if(at<0){if(blzSrc){try{blzSrc.stop()}catch(e){}blzSrc=null}return}if(blzSrc)return;const b=mgGet('sfxblizzard');if(!b||!ac||!pref.vs||at>=b.duration)return;const src=ac.createBufferSource(),g=ac.createGain();g.gain.value=TN.v_sfxblizzard;src.buffer=b;src.connect(g).connect(sfxG);src.start(0,Math.max(0,at));blzSrc=src}
function bombBoom(){if(!clip('sfxexpl',1.15))snd.boom()}
function rayBlast(){if(!clip('sfxray',1.3,.47))snd.raygun()}
function boom(){if(!ac||!pref.vs)return;gbGet();if(gbBuf){try{const src=ac.createBufferSource(),g=ac.createGain();g.gain.value=.8*TN.v_goldboom;src.buffer=gbBuf;src.connect(g).connect(sfxG);const[at,off]=cue('goldboom');src.start(ac.currentTime+at,off)}catch(e){}return}try{const t=ac.currentTime;
  if(!noiseB){noiseB=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=noiseB;f.type='lowpass';f.frequency.setValueAtTime(4000,t);f.frequency.exponentialRampToValueAtTime(90,t+1.8);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.55,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+1.9);n.connect(f).connect(g).connect(sfxG);n.start(t);n.stop(t+2);
  const o=ac.createOscillator(),h=ac.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(28,t+.9);h.gain.setValueAtTime(.55,t);h.gain.exponentialRampToValueAtTime(.0008,t+1.1);o.connect(h).connect(sfxG);o.start(t);o.stop(t+1.15);
  [1047,1319,1568,2093].forEach((q,i)=>tone(q,.5,'triangle',.06,q,.12+i*.07))}catch(e){}}
