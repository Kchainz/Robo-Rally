// junkyard tires: a rubbery thud when one lands (louder for a harder landing), a pop when an old one vanishes, a falling whistle as a new one drops
function tireThud(v){if(!pref.vs||!ac||mode=='demo')return;v*=TN.vTire;tone(92+Math.random()*22,.24,'sine',.32*v,40);tone(170+Math.random()*30,.08,'triangle',.09*v,85);
  try{const t=ac.currentTime,src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();src.buffer=noise();f.type='lowpass';f.frequency.value=380+700*v;g.gain.setValueAtTime(.22*v,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);src.connect(f).connect(g).connect(sfxG);src.start(t,Math.random());src.stop(t+.2)}catch(e){}}
function tirePop(){if(!pref.vs||!ac||mode=='demo')return;tone(420,.09,'square',.035,1300);tone(900,.05,'triangle',.04,300,.03)}
function tireWhistle(at=0){if(!pref.vs||!ac||mode=='demo')return;tone(1500,.85,'sine',.022,380,.25+at)}
