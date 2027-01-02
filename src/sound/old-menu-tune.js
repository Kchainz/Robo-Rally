/* ---------- music: an original two-part stomp, played by the page note by note ---------- */
// eighth notes, eight to a bar; 0 rests, 1 holds the note before
const TUNE=[[79,1,0,76,79,0,84,0],[81,1,0,76,81,0,72,74],[77,0,81,77,0,72,77,79],[74,1,1,0,71,74,79,0],[79,1,0,76,79,0,84,0],[83,1,0,80,76,0,80,83],[84,0,81,0,77,81,79,77],[79,0,74,0,72,1,0,0],
 [81,81,0,77,81,1,84,0],[80,80,0,77,80,1,84,0],[79,0,76,79,0,88,0,84],[85,1,0,81,79,0,76,0],[77,0,74,77,81,0,77,0],[79,0,74,79,83,0,86,0],[84,1,0,79,76,0,79,0],[83,0,79,0,74,76,77,78]];
const CH={C:[48,64,67,72],a:[45,64,69,72],F:[41,65,69,72],G:[43,62,67,71],E:[40,62,68,71],f:[41,65,68,72],A:[45,61,67,69],d:[50,62,65,69]},HARM='CaFGCEFGFfCAdGCG';
const FORM=[0,1,2,3,4,5,6,7,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
function band(ac){const out=ac.createGain(),cp=ac.createDynamicsCompressor();out.connect(cp).connect(musG);
  const nb=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  const hz=m=>440*2**((m-69)/12);
  const note=(m,t,d,type,v,lp)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=hz(m);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(v*.45,t+d*.6);g.gain.exponentialRampToValueAtTime(.0008,t+d);
    if(lp){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;o.connect(f).connect(g)}else o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)};
  const hiss=(t,d,v,type,fq)=>{const o=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();o.buffer=nb;f.type=type;f.frequency.value=fq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(f).connect(g).connect(out);o.start(t);o.stop(t+d)};
  const kick=t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(45,t+.11);g.gain.setValueAtTime(.42,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g).connect(out);o.start(t);o.stop(t+.16)};
  return{out,step(n,t,e){const bar=FORM[(n>>3)%FORM.length],i=n&7,rep=((n>>3)%FORM.length)>7&&bar<8,c=CH[bar==7&&i>3?'C':HARM[bar]],m=TUNE[bar][i];
    if(m>1){let len=1;while(i+len<8&&TUNE[bar][i+len]==1)len++;note(m,t,e*(len-.12),'square',.085,3400);if(rep||bar>7)note(m-12,t,e*(len-.2),'sawtooth',.04,1800)}
    if(i%4==0)note(c[0]-(i?5:0)+(i&&c[0]<45?12:0),t,e*1.5,'triangle',.34);
    if(i%4==2)for(let k=1;k<4;k++)note(c[k],t,e*.55,'square',.026,2200);
    if(rep&&i%2)note(c[1+(n>>1)%3]+12,t,e*.6,'triangle',.06);
    if(i%4==0)kick(t);if(i%4==2)hiss(t,.11,.16,'bandpass',1900);hiss(t,i%2?.03:.045,i%2?.05:.08,'highpass',7500);
    if(i==6&&bar%2){note(96,t,.1,'triangle',.05);note(103,t,.07,'sine',.04)}}}}
let bd=null,beat=0,due=0,playing=false;
setInterval(()=>{if(!ac||ac.state!='running')return;const on=false; // the menu now plays Brick Breaker (slowed) instead; this note-by-note tune is kept but switched off
  if(on&&!playing){if(!bd)bd=band(ac);beat=0;due=ac.currentTime+.05;bd.out.gain.cancelScheduledValues(0);bd.out.gain.setTargetAtTime(.62,ac.currentTime,.02)}
  if(!on&&playing)bd.out.gain.setTargetAtTime(0,ac.currentTime,.06);playing=on;if(!on)return;
  if(due<ac.currentTime)due=ac.currentTime+.03;
  // menu music, at a steady pace
  while(due<ac.currentTime+.2){const e=60/152/2;bd.step(beat,due+(beat&1?e*.14:0),e);due+=e;beat++}},50);

