// countdown voice: four clips cut from Kyle's countdown sample (three, two, one from 64.13 s, 65.16 s and 66.05 s; go from 91.64 s; five and four from 62.07 s and 63.04 s, added after go for the end-of-match countdown), kept as [start, length] in the short file "voice"
const VOICE=[[0,0.84],[1.14,0.81],[2.25,0.83],[3.38,0.71],[4.6,0.83],[5.7,0.76]];let voiceBuf=null,voiceLoad=0;
// loading bar: the music sits at the end of this file, so how far the page has read is roughly which music block it has reached
{const L=[['endsong',0.386],['leadcheer',0.448],['voice',0.492],['magpull',0.564],['magrel',0.592],['sfxexpl',0.808],['sfxray',0.846],['goldboom',0.867],['heart',0.947],['ann0',0.961],['ann1',0.979]],bar=$('ld');const tick=()=>{if(document.readyState!='loading'){bar.firstChild.style.width='100%';bar.classList.add('done');setTimeout(()=>bar.remove(),700);return}
  let f=.03;for(const[id,x]of L)if(document.getElementById(id))f=Math.max(f,x);bar.firstChild.style.width=(f*100).toFixed(1)+'%';setTimeout(tick,200)};tick()}
function voiceGet(){if(voiceBuf||voiceLoad||!ac||document.readyState=='loading')return;const t=document.getElementById('voice');if(!t)return;voiceLoad=1;
  try{const raw=atob(t.textContent.trim()),u=new Uint8Array(raw.length);for(let j=0;j<raw.length;j++)u[j]=raw.charCodeAt(j);ac.decodeAudioData(u.buffer).then(b=>voiceBuf=b).catch(()=>voiceLoad=0)}catch(e){voiceLoad=0}}
// k: 0 says 3, 1 says 2, 2 says 1, 3 says go, 4 says 5, 5 says 4. Returns false when the voice can't play, so the old beeps play instead
// new points leader: Kyle's cheer clip (normalized to about -18.7 LUFS), at the sound-effects volume
// announcer: "Corner swing!" for a goal off a corner swing, "Big arc!" for a big-curve goal (normalized to -16 LUFS, played at 80% on the effects volume so they sit under the music)
const annBuf=[null,null],annLoad=[0,0];
function annGet(i){if(annBuf[i]||annLoad[i]||!ac||document.readyState=='loading')return;const t=document.getElementById('ann'+i);if(!t)return;annLoad[i]=1;
  try{const raw=atob(t.textContent.trim()),u=new Uint8Array(raw.length);for(let j=0;j<raw.length;j++)u[j]=raw.charCodeAt(j);ac.decodeAudioData(u.buffer).then(b=>annBuf[i]=b).catch(()=>annLoad[i]=0)}catch(e){annLoad[i]=0}}
// one call at a time: a second big arc or corner swing goal while a call is still playing gets no second call
let annUntil=0;
function annPlay(i){annGet(i);if(!annBuf[i]||!ac||!pref.vs||hushed()||ac.currentTime<annUntil)return;annUntil=ac.currentTime+annBuf[i].duration+.4;try{const src=ac.createBufferSource(),g=ac.createGain();g.gain.value=1.7*TN.vAnn;src.buffer=annBuf[i];src.connect(g).connect(sfxG);const[at,off]=cue('ann',.05);src.start(ac.currentTime+at,off)}catch(e){}}
let leadBuf=null,leadLoad=0,lastLead=-1,leadAt=0;
function leadGet(){if(leadBuf||leadLoad||!ac||document.readyState=='loading')return;const t=document.getElementById('leadcheer');if(!t)return;leadLoad=1;
  try{const raw=atob(t.textContent.trim()),u=new Uint8Array(raw.length);for(let j=0;j<raw.length;j++)u[j]=raw.charCodeAt(j);ac.decodeAudioData(u.buffer).then(b=>leadBuf=b).catch(()=>leadLoad=0)}catch(e){leadLoad=0}}
// the cheer fades out over its last half second instead of stopping dead
function leadCheer(){if(!leadBuf||!ac||!pref.vs||hushed())return false;try{const src=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime,d=leadBuf.duration;g.gain.setValueAtTime(.9*TN.vLead,t);if(d>1){g.gain.setValueAtTime(.9*TN.vLead,t+d-.5);g.gain.linearRampToValueAtTime(0,t+d)}src.buffer=leadBuf;src.connect(g).connect(sfxG);src.start(t)}catch(e){return false}return true}
// end of match: Kyle's triumphant jingle (falls back to the old notes if it can't play)
let endBuf=null,endLoad=0;
function endGet(){if(endBuf||endLoad||!ac||document.readyState=='loading')return;const t=document.getElementById('endsong');if(!t)return;endLoad=1;
  try{const raw=atob(t.textContent.trim()),u=new Uint8Array(raw.length);for(let j=0;j<raw.length;j++)u[j]=raw.charCodeAt(j);ac.decodeAudioData(u.buffer).then(b=>endBuf=b).catch(()=>endLoad=0)}catch(e){endLoad=0}}
// the jingle and the countdown voice play at the music volume, matched in loudness to the songs (songs about -15 LUFS at 0.8, jingle -16.4, voice -21.5)
function endJingle(){if(!endBuf||!ac||!pref.vm)return false;try{const src=ac.createBufferSource(),g=ac.createGain();g.gain.value=.94*TN.vJing;src.buffer=endBuf;src.connect(g).connect(musG);src.start()}catch(e){return false}return true}
function sayCount(k,loud=1){if(!voiceBuf||!ac||!pref.vm||hushed())return false;try{const src=ac.createBufferSource(),g=ac.createGain();g.gain.value=2.4*loud*TN.vCount;src.buffer=voiceBuf;src.connect(g).connect(musG);const[at,off]=cue('voice');src.start(ac.currentTime+at,VOICE[k][0]+off,Math.max(.01,VOICE[k][1]-off))}catch(e){return false}return true}
