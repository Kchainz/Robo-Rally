/* title screen: first click, tap or key (or a controller button) fades it out and brings the menu in. That first press also turns the sound on */
{const T=$('title'),ST=$('story');let gone=false,story=false;
  // the story plays first, line by line; any press skips it. Then the title flies in
  const intro=()=>{if(!story)return;story=false;storyOn=false;ST.classList.add('out');setTimeout(()=>ST.hidden=true,700);T.classList.remove('pre');T.classList.add('intro');
    if(ac&&ac.state=='running'){tone.try=1;tone(900,2.2,'sine',.05,160);tone(1350,2.2,'triangle',.025,240);tone.try=0}
    setTimeout(land,2300)};
  const H=T.querySelector('h2');
  const land=()=>{if(gone||T.hidden)return;if(gfx){gfx.cheer();if(!calm)gfx.shake(.4)}
    if(!calm){const d=document.createElement('div');d.className='dust';for(let i=0;i<14;i++){const p=document.createElement('i'),a=(i/13-.5)*2.6;p.style.setProperty('--dx',Math.sin(a)*(140+Math.random()*120)+'px');p.style.setProperty('--dy',(-10-Math.random()*40)+'px');p.style.animationDelay=Math.random()*.08+'s';d.append(p)}H.append(d);setTimeout(()=>d.remove(),1400)}
    tone.try=1;tone(150,.16,'square',.07,70);tone(80,.3,'sine',.32,38);[0,1,2,3].forEach(i=>blip(i,false,.35+i*.22));tone.try=0;
  };
  const startStory=()=>{story=true;storyOn=true;ST.hidden=false;T.classList.add('pre');const ps=[...ST.querySelectorAll('p')];
    run(ps)};
  const run=ps=>{
    if(calm){ps.forEach(p=>p.classList.add('on'));setTimeout(intro,3500);return}
    ps.forEach((p,i)=>setTimeout(()=>story&&p.classList.add('on'),400+i*1900));setTimeout(intro,400+ps.length*1900+1200)};
  const go=()=>{if(gone)return;if(story){wake();intro();return}gone=true;wake();T.classList.add('out');setTimeout(()=>{T.hidden=true;document.body.classList.remove('titled');$('panel').classList.add('in');gfx&&gfx.place()},450)};
  if(mode!='demo'||/^#join-/.test(location.hash)){gone=true;T.hidden=true;ST.hidden=true;storyOn=false;T.classList.remove('pre');document.body.classList.remove('titled');gfx&&gfx.place()}
  else{startStory();ST.addEventListener('click',go);T.focus({preventScroll:true});T.addEventListener('click',go);addEventListener('keydown',e=>{if(!gone&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();e.stopImmediatePropagation();go()}},true);
    const poll=()=>{if(gone)return;if(allPads().some(g=>g.buttons.some(b=>b.pressed)))go();else requestAnimationFrame(poll)};requestAnimationFrame(poll)}}
