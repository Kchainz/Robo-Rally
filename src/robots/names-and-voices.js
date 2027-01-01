/* ---------- the four robots: names, voices and what they say when they win ---------- */
const ROB=[
  {name:'Volt',  lines:['Calm hands. Clean sweep.','Another night, another trophy.','Stay cool. Score more.'],
   vox:{w:'sine',f:520,v:.13,score:[[1,.09,1.5],[1.5,.07,1.2],[1.2,.16,.8]]}},
  {name:'Rivet', lines:['Too easy! Who\'s next?','Spikes up, goals in!','Did anyone even see that ball?'],
   vox:{w:'sawtooth',f:170,v:.07,score:[[1,.13,.75],[.9,.1,1.7],[1.5,.18,.65]]}},
  {name:'Sparky',lines:['Bzzt! I calculated that. Probably.','Whee! Again! Again!','My circuits are fizzing with joy!'],
   vox:{w:'triangle',f:1150,v:.12,score:[[1,.045,1.25],[1.3,.045,1.5],[1,.045,1.25],[1.6,.1,2.3]]}},
  {name:'Gizmo', lines:['Wait… I won? I WON!','Beginner\'s luck is still luck!','Mom, I\'m on the big screen!'],
   vox:{w:'square',f:600,v:.06,score:[[.8,.15,1.6],[1.6,.08,.9],[1.1,.13,1.45]]}}];
// a robot's little blips, boops and beeps: its score phrase, or for a win the phrase twice then a rising flourish
function blip(s,win,at=0){const x=rob(s).vox;if(!x)return;let t=at;const say=(k)=>{for(const[a,d,b]of x.score){tone(x.f*a*k,d,x.w,x.v*VOXG*TN.vVox,x.f*b*k,t);t+=d+.035}};
  say(1);if(win){t+=.08;say(1.25);t+=.05;tone(x.f*1.5,.38,x.w,x.v*VOXG*TN.vVox,x.f*3,t)}}
// a robot's own little noises: 'ouch' when scored on (a falling whine), 'brr' when frozen or snowballed (a shiver)
// little counts for the end-of-match awards, kept on each screen from what it sees happen
let AW;const awReset=()=>AW={sb:[0,0,0,0],fz:[0,0,0,0],fi:[0,0,0,0],ds:[0,0,0,0]};awReset();
