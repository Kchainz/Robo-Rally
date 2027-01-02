const FIT_LEN=180,SPLICE=[[48.158,90.074],null],LVSONG={1:4,2:3};// ice and junkyard have songs of their own; the other arenas take turns with songs 0 and 1
let songId=-1;
// (wait until the page has fully loaded, or the song text may still be arriving)
const songRaw=[],songWait=[];
function songFetch(i){if(!songRaw[i]&&!(songWait[i]>Date.now())){songRaw[i]=fetch('audio/song'+i+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()});songRaw[i].catch(()=>{songRaw[i]=null;songWait[i]=Date.now()+5000})}return songRaw[i]}
function songGet(i){if(songBuf[i]||songLoad[i]||document.readyState=='loading')return songBuf[i];const t=document.getElementById('song'+i);
  if(!t){const p=songFetch(i);if(p&&ac){songLoad[i]=1;p.then(a=>ac.decodeAudioData(a.slice(0))).then(b=>{songBuf[i]=b;songRaw[i]=null}).catch(()=>{songLoad[i]=0;songWait[i]=Date.now()+5000})}return null}
  if(!ac)return;
  songLoad[i]=1;try{const raw=atob(t.textContent.trim()),u=new Uint8Array(raw.length);for(let j=0;j<raw.length;j++)u[j]=raw.charCodeAt(j);
    ac.decodeAudioData(u.buffer).then(b=>{songBuf[i]=b}).catch(()=>{songLoad[i]=0})}catch(e){songLoad[i]=0}return null}
// the longer version of a song for a 180-second match, made once
function songFitted(i){const b=songBuf[i],sp=SPLICE[i];if(!b)return null;if(!sp)return b;if(songFit[i])return songFit[i];
  const r=b.sampleRate,A=Math.round(sp[0]*r),B=Math.round(sp[1]*r),f=Math.round(.08*r),n=B+(b.length-A),o=ac.createBuffer(b.numberOfChannels,n,r);
  for(let c=0;c<b.numberOfChannels;c++){const x=b.getChannelData(c),y=o.getChannelData(c);y.set(x.subarray(0,B-f));
    for(let k=0;k<f;k++){const t=k/f*Math.PI/2;y[B-f+k]=x[B-f+k]*Math.cos(t)+x[A-f+k]*Math.sin(t)}y.set(x.subarray(A),B)}
  return songFit[i]=o}
addEventListener('DOMContentLoaded',()=>{if(!document.getElementById('song2'))songFetch(2)});
function songStop(){if(songSrc){try{songSrc.stop()}catch(e){}songSrc.disconnect();songSrc=null}}
const songBase=e=>.95+.18*SONGR[S.ru]*(S.len?Math.min(1,e/S.len):Math.min(1,e/90));
setInterval(()=>{const pad=typeof net!='undefined'&&net&&net.pad,lob=typeof net!='undefined'&&net&&net.st=='lobby';
  if(ac){voiceGet();endGet();leadGet();annGet(0);annGet(1);gbGet();hbGet();songGet(2);songGet(0);songGet(1);const own=LVSONG[mode=='demo'?pref.lvl:S.lv];if(own)songGet(own)}// the big level songs are only unpacked when their arena is picked
  // menu music: Brick Breaker at 0.75x, looping, from the top each time the menu opens. It keeps playing in an online or TV lobby (not on phone controllers)
  {const mb=songBuf[2],mon=!!mb&&!!ac&&ac.state=='running'&&pref.vm>0&&(mode=='demo'||lob)&&!pad&&!document.hidden&&!storyOn;
   if(mon&&!menuSrc){if(!songG){songG=ac.createGain();songG.gain.value=.8;songG.connect(musG)}menuSrc=ac.createBufferSource();menuSrc.buffer=mb;menuSrc.loop=true;menuSrc.connect(songG);menuSrc.start(ac.currentTime+.02)}
   else if(!mon&&menuSrc){try{menuSrc.stop()}catch(e){}menuSrc.disconnect();menuSrc=null}
   if(menuSrc&&songG&&Math.abs(songG.gain.value-.8*TN.vMenu)>.01)songG.gain.setTargetAtTime(.8*TN.vMenu,ac.currentTime,.1)}
  if(mode=='demo'||pad||lob){songWasMenu=true}
  // a new match: the next song, from the top
  else if(S.ph!='over'&&(songWasMenu||S.el+.5<songEl)){songWasMenu=false;songStop();pref.song=((pref.song??-1)+1)%2;save();song=pref.song;songPos=0;songCur=null;songSD=false}
  songEl=S.el;
  const id=LVSONG[S.lv]||song;if(id!=songId){songStop();songId=id;songPos=0;songCur=null}
  const fit=S.len==FIT_LEN&&!S.sd;
  // sudden death after the buzzer: the song starts again from the top and loops
  if(S.sd&&!songSD){songSD=true;songStop();songPos=0;songCur=null}
  if(!songCur&&songBuf[id]&&ac)songCur=fit?songFitted(id):songBuf[id];
  const buf=songCur,on=!!buf&&!!ac&&ac.state=='running'&&pref.vm>0&&mode!='demo'&&!pad&&!lob&&(S.ph=='play'||S.ph=='count')&&!paused&&!document.hidden;// the match song starts with the countdown
  const now=ac?ac.currentTime:0;let rate=.95+.18*SONGR[S.ru]*progLin(S);
  // keep count of where in the song we are, so a pause picks up where it left off
  if(songSrc){songPos+=(now-songT)*songSrc.playbackRate.value;songT=now;if(!fit)songPos%=buf.duration}
  if(fit&&buf){// how fast the rest of the song must go to end with the clock: never slower than the normal rise, at most 12% quicker
    const R=SONGR[S.ru],L=S.len,e=Math.min(S.el,L),left=L-e,need=buf.duration-songPos,plan=.95*left+.18*R/(2*L)*(L*L-e*e);
    rate=songBase(e)*(left>1&&plan>0?cl(need/plan,.98,1.12):1)}
  if(on&&!songSrc&&songPos<buf.duration-.05){if(!songG){songG=ac.createGain();songG.gain.value=.8;songG.connect(musG)}
    songSrc=ac.createBufferSource();songSrc.buffer=buf;songSrc.loop=!fit;songSrc.playbackRate.value=rate;songSrc.connect(songG);songSrc.start(now+.02,songPos);songT=now+.02}
  else if(!on&&songSrc)songStop();
  if(songG&&songSrc){const gv=(S.ph=='count'?.45:.8)*TN.vSong;if(Math.abs(songG.gain.value-gv)>.01)songG.gain.setTargetAtTime(gv,now,.15)}
  if(songSrc&&Math.abs(songSrc.playbackRate.value-rate)>.001)songSrc.playbackRate.setTargetAtTime(rate,now,.3)},50);

