function goalMoment(o,l,x,z,v,real){if(mode=='demo')return;
  const gold=v>1;
    if(gfx){gfx.flashGoal(o);if(gold){gfx.explode(x,z);boom()}if(real){gfx.confetti(x,z);gfx.burst(x,z,-1,16,9)}gfx.shake(gold?1.4:real?.45:.3)}
  if(!real&&!gold)return;
  const c=gold?'#ffc83a':COL[l],f=$('flashfx');f.style.setProperty('--gc',c);f.classList.toggle('big',gold);f.classList.remove('on');void f.offsetWidth;f.classList.add('on');
  if(!real)return;
  const k=$('k'+l);if(k){k.classList.remove('bump');void k.offsetWidth;k.classList.add('bump')}
  blip(l,false,.28);
  if(localSeats().some(m=>team(S,m)==team(S,l)))try{navigator.vibrate&&navigator.vibrate(25)}catch(e){}}
// the winner moment: the camera glides to the winning robot, which says its name and a line, then the results appear
function winMoment(w,done){const teamWin=S.tp&&one(S,w),draw=w.length>1&&!teamWin;hush();
  if(draw||!gfx){done();return}
  const s=w[0],box=$('winfx'),nm=w.map(rname).join(' & '),who=w.map(i=>names[i]).filter(n=>n&&n!='CPU');
  box.style.setProperty('--gc',COL[s]);box.children[0].textContent=nm+(w.length>1?' win!':' wins!');
  box.children[1].textContent=rob(s).lines[Math.random()*rob(s).lines.length|0];box.children[2].textContent=who.length?who.join(' & '):'Computer player';box.children[2].hidden=false;
  box.hidden=false;$('goalfx').hidden=true;
  // the losers short circuit at once; the camera moves in half a second later, while the winner celebrates.
  // The move comes from the match's goals and scores, so every screen in an online match shows the same one
  let fin=false;const pick=(S.g.n*7+S.sc.reduce((a,b)=>a+b,0)*3+s)%5;
  const SIG=[3,0,1,2];// each robot's own victory move: Volt the peace sign, Rivet the backflip, Sparky the twirl, Gizmo the blown kiss
  w.forEach((i,k)=>gfx.celebrate(i,SIG[(S.cs||[0,1,2,3])[i]]??(pick+k*2)%5));{const lo=[0,1,2,3].filter(i=>!w.includes(i)&&!(S.ko&&S.ko[i])).sort((a,b)=>S.sc[b]-S.sc[a]);lo.forEach((i,k)=>k==0&&lo.length>1?gfx.lose(i,0):k==lo.length-1?gfx.lose(i,1):gfx.zap(i))}gfx.crowdGo(true);gfx.focus(s);setTimeout(()=>{if(!$('winfx').hidden){w.forEach(i=>gfx.splash(i));tone(1700,.06,'square',.06,500);tone(2300,.05,'square',.05,700,.05)}},1100);gfx.confetti(0,0,60);w.forEach((i,k)=>blip(i,true,.9+k*.15));
  // the winner stays on screen, still celebrating, after the results appear, until a button on the results is pressed
  const end=()=>{if(fin)return;fin=true;done()};
  setTimeout(end,5200)}

