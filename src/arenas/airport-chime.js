  function paChime(){if(mode=='demo')return;[[784,0],[659,.4],[523,.8]].forEach(([f,at])=>{tone(f,1.3,'sine',.13,f,at);tone(f*2,.7,'sine',.035,f*2,at)})}
