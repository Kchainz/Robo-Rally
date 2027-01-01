  // personality: each robot's own idle fidget, its own sulk after being scored on, a look at whoever scored,
  // sweat when far behind, and on the winner screen a podium, claps and flops
  const LKV=new T.Vector3(),LKC=new T.Vector3();
  function persona(q,s,p,b,dt,o){const cz=(S.cs||[0,1,2,3])[s],live=mode!='demo'&&S.ph=='play'&&!paused,busy=q.cel>=0||q.zp>=0||q.dn>0||q.ch>0||q.tn>0||q.cm>=0||q.ls>=0;
    // idle fidget, now and then, when nothing is coming
    q.fdT-=dt;if(q.fdT<=0){q.fdT=6+Math.random()*7;if(live&&!busy&&o.ey<1.3&&p.ch<.05&&q.sk<=0){q.fd=1.4;chirp(s,'hmm')}}
    if(q.fd>0){q.fd=Math.max(0,q.fd-dt);const u=1-q.fd/1.4,e=Math.sin(u*Math.PI);
      if(cz==0){b.rotation.y+=Math.sin(u*6.2832)*.75*e;o.ey=Math.min(o.ey,.75);o.ar[0]=.5*e;o.ay[0]=-.3*e}// Volt: a cool look left and right
      if(cz==1){b.position.y+=Math.abs(Math.sin(u*9.42))*.38*e;o.ar[0]=o.ar[1]=1.1*e;o.az[0]=o.az[1]=.35*e;o.rx-=.12*e;if(Math.random()<dt*10){const v=b.localToWorld(V.set((Math.random()-.5)*1.2,.1,0));spark(v.x,.15,v.z,8,(Math.random()-.5)*2,.6,(Math.random()-.5)*2,.4,.5)}}// Rivet: stomp stomp, fists up
      if(cz==2){b.rotation.z+=(Math.random()-.5)*.22*e;b.position.y+=Math.random()*.08*e;o.cm='oh';if(Math.random()<dt*24){const v=b.localToWorld(V.set((Math.random()-.5)*.6,2.5,0));spark(v.x,v.y,v.z,7,(Math.random()-.5)*3,1+Math.random()*2,(Math.random()-.5)*3,.25,.4)}}// Sparky: a fizzy buzz
      if(cz==3){o.ar[1]=2.7*e;o.ay[1]=-.55*Math.sin(u*28)*e;o.wk[0]=e>.5?.1:1;b.rotation.z-=.12*e;o.cm='smile'}}// Gizmo: a friendly wave and a wink
    leadEmote(q,s,cz,b,dt,o);
    // its own sulk after being scored on
    if(q.sk>0){q.sk=Math.max(0,q.sk-dt);const e=Math.min(1,q.sk/.3,(1.8-q.sk)/.25);
      if(cz==0){o.ar[0]=1.25*e;o.ay[0]=.75*e;o.rx-=.22*e;o.ey=Math.min(o.ey,.35)}// Volt: a face-palm
      if(cz==1){b.position.y+=Math.abs(Math.sin(q.sk*16))*.3*e;b.rotation.z+=Math.sin(q.sk*32)*.08*e;o.ar[0]=o.ar[1]=-.35*e;o.az[0]=o.az[1]=.5*e}// Rivet: an angry stamp
      if(cz==2){b.rotation.y+=Math.sin(q.sk*30)*.25*e;if(Math.random()<dt*14){const v=b.localToWorld(V.set(0,2.4,0));spark(v.x,v.y,v.z,8,(Math.random()-.5),.8+Math.random(),(Math.random()-.5),1,.8,.1,-1)}}// Sparky: a sputter of smoke
      if(cz==3){o.rx-=.4*e;b.position.y-=.12*e;o.ar[0]=o.ar[1]=-.45*e;o.cm='frown'}}// Gizmo: a big droop
    // a look at whoever just scored on it
    if(q.lkT>0&&q.lk>=0&&seats[q.lk]){q.lkT=Math.max(0,q.lkT-dt);seats[q.lk].b.getWorldPosition(LKV);q.k.worldToLocal(LKV);LKC.set(0,0,0);q.k.worldToLocal(LKC);
      const a=Math.atan2(-(LKV.x-b.position.x),-(LKV.z-b.position.z)),a0=Math.atan2(-(LKC.x-b.position.x),-(LKC.z-b.position.z));let d=a-a0;d=Math.atan2(Math.sin(d),Math.cos(d));
      b.rotation.y+=cl(d,-1.3,1.3)*Math.min(1,q.lkT/.3,(1.6-q.lkT)/.2)}
    // sweat when three or more behind
    {if(live&&!S.lm&&Math.max(...S.sc)-S.sc[s]>=3&&Math.random()<dt*2.2){const side=Math.random()<.5?-1:1,v=b.localToWorld(V.set(side*.75,2.05,-.35));spark(v.x,v.y,v.z,7,side*.6*(Math.random()+.5),1.2,(Math.random()-.5)*.4,.7,.45)}}
    // winner screen: a podium under the winner; claps from the runner-up, a flop from last place
    {const want=q.cel>=0&&S.ph=='over'?1:0;q.pdv+=(want-q.pdv)*Math.min(1,dt*(want?2.6:6));q.pod.visible=q.pdv>.01;if(q.pod.visible){q.pod.scale.set(1,q.pdv*.9,1);q.pod.position.z=PL+2.1+(p.bk||0);b.position.y+=q.pdv*.9}}
    if(q.ls>=0){q.ls+=dt;const t=q.ls;
      if(q.lsk==0){const c=.25+.65*(.5+.5*Math.sin(t*15));o.ar[0]=o.ar[1]=1.25;o.ay[0]=-c;o.ay[1]=c;o.cm='smile';o.ey=Math.min(o.ey,.6);b.position.y+=Math.abs(Math.sin(t*7.5))*.12}
      else{const u=Math.min(1,Math.max(0,(t-.35)/.45)),e=u*u;if(t<.35)b.rotation.z+=Math.sin(t*40)*.12;o.rx+=1.35*e;b.position.y-=.25*e;b.position.z+=.6*e;o.ar[0]=o.ar[1]=2.2*e;o.az[0]=o.az[1]=.8*e;o.ey=u>.6?.12:1.4;o.cm=u>.6?'flat':'oh';
        if(t>1.2&&Math.sin(t*2.3)>.97){b.rotation.z+=(Math.random()-.5)*.1;o.az[0]=1.3}}}}
