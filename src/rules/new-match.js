const newGame=({sv=1,dr=1,len=60,op=0,tp=0,mx=4,goal=5,ru=1,spl=3,pf=2,lm=0,cs=[0,1,2,3],chp=0,lv=0}={})=>perks({lv:cl(lv|0,0,3),L:lvInit(cl(lv|0,0,3)),cs:cs.map(c=>cl(c|0,0,3)),chp:chp?1:0,pf,spl,sv,dr,len,op,tp,mx,goal,ru,lm,ko:[0,0,0,0],du:null,nx:lm,kn:0,ord:[],el:0,t:len||lm,sd:0,ph:'count',c:3.4,sc:[0,0,0,0],p:[0,1,2,3].map(()=>({x:0,v:0,h:9,cd:0,ch:0,pw:0,wd:0,fz:0,sb:0,st:0,sl:0})),st:[0,1,2,3].map(()=>[0,0,0,0,0,0]),cl:{n:0,k:0,s:-1},b:[],sp:0,id:0,n:0,bag:[],bx:{n:0,s:-1,x:0,z:0},
  gn:len?len*.45:25,cp:null,cn:7/(PF[pf]||PF[2])[1],pk:{n:0,k:0,s:-1,v:-1,x:0,z:0},g:{n:0,o:-1,l:-1,x:0,z:0,v:1},win:[]});
const pace=S=>fast(S)*(S.sd?Math.min(24,12+S.sd*.4):Math.min([8.5,20,25][S.ru],(8*(1+ramp(S))+.5)*(1-.08*(1-progLin(S)))));
function drop(S,gold){if(!S.bag.length)S.bag=[0,1,2,3].sort(()=>Math.random()-.5);
  const b={i:++S.id,x:0,z:0,vx:0,vz:0,l:-1,w:0,d:.6,k:0,f:0,g:gold,e:0,tt:S.el},a=(Math.random()-.5)*.8,v=pace(S)*.4125;
  setV(S.bag.pop(),b,v*Math.cos(a),v*Math.sin(a));S.b.push(b)}
