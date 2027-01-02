// the big goal moment: flash, GOAL! in the scorer's color, confetti, a bump on their score card, a split second of slow motion
let slowT=0,noiseB=null;
const noise=()=>{if(!noiseB){noiseB=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return noiseB};
// a crowd made from filtered noise: several bands of murmur that wobble like many voices, plus whoops when it roars
// every crowd sound still playing, so the winner moment can silence them
const crowds=new Set;function hush(){if(!ac)return;const t=ac.currentTime;for(const m of crowds){try{m.gain.cancelScheduledValues(t);m.gain.setTargetAtTime(0,t,.08)}catch(e){}}crowds.clear()}
