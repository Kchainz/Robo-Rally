// short words that rise over a robot
// what to call a seat: the player's name, or the robot's own name for a computer player
// a seat's robot name; a second copy of the same robot gets a number (Volt, Volt 2)
const rob=s=>ROB[(S.cs||[0,1,2,3])[s]]||ROB[s];
function rname(s){const cs=S.cs||[0,1,2,3],c=cs[s],n=cs.filter(x=>x==c).length,k=cs.slice(0,s).filter(x=>x==c).length;return ROB[c].name+(n>1&&k?' '+(k+1):'')}
const who=s=>names[s]&&names[s]!='CPU'?names[s]:rname(s);
// words that pop up for a robot appear behind it, over its goal zone, and drift away from the field so they never cover the play
let seenCannon=0;
function pop(t,s,c=''){if(mode=='demo'||!gfx||s<0)return;const d=document.createElement('div');d.className='pop num '+c;d.textContent=t;const q=gfx.at(s,true),o=gfx.at(s),dx=q[0]-o[0],dy=q[1]-o[1],m=Math.hypot(dx,dy)||1;
  d.style.left=cl(q[0],12,88)+'%';d.style.top=cl(q[1],14,90)+'%';d.style.setProperty('--dx',(dx/m*34).toFixed(1)+'px');d.style.setProperty('--dy',(dy/m*34).toFixed(1)+'px');$('stage').append(d);{const W=$('stage').clientWidth,h=d.offsetWidth/2+6,ex=dx/m*34,x=cl(q[0]/100*W,h+Math.max(0,-ex),W-h-Math.max(0,ex));d.style.left=x+'px'}setTimeout(()=>d.remove(),1200)}
