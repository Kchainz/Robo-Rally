// taunt: hold Left and Right together for a moment, or press Y on a controller
const TAUNT=['Too slow.','Come on!','Wheee!','Hehe!'],tauntH=[0,0,0,0],tauntCD=[0,0,0,0];
function tauntPoll(){if(mode=='demo'||paused||S.ph!='play'||endShown||!gfx)return;const now=performance.now(),gp=allPads();
  for(const s of localSeats()){let kb=false,pad=false;for(const k of keySets(s))kb=kb||(down.has(k[0])&&down.has(k[1]));const g=padFor(s,gp);pad=!!(g&&g.buttons[3]&&g.buttons[3].pressed);
    if(kb){if(!tauntH[s])tauntH[s]=now}else tauntH[s]=0;
    const fire=(kb&&now-tauntH[s]>250&&tauntH[s]>0)||(pad&&!tauntPoll[s]);tauntPoll[s]=pad;
    if(fire&&now>tauntCD[s]){tauntCD[s]=now+1500;if(kb)tauntH[s]=-1;gfx.taunt(s);pop(TAUNT[s],s);blip(s,false);for(let o=0;o<4;o++)if(o!=s&&team(S,o)!=team(S,s))gfx.feel(o,'angry',1.6)}}}
