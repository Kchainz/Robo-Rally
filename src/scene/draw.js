  function draw(dt){tm+=dt;
    if(bt>=0){bt+=dt;const a=bt;
      wave.forEach((m,i)=>{const u=Math.max(0,a-i*.15)/1.4;m.visible=u<1;m.scale.setScalar(1+u*(i?17:24));m.material.opacity=(1-u)*(1-u)*.95});
      const u=Math.min(1,a/1.2);ball.visible=u<1;ball.scale.set(1+u*5.5,(1+u*5.5)*(1-.45*u),1+u*5.5);ball.material.opacity=(1-u)**1.5*.85;
      const v=Math.min(1,a/1.4);pillar.visible=v<1;pillar.scale.set(1+v*1.2,1+v*22,1+v*1.2);pillar.position.y=.5+v*11;pillar.material.opacity=(1-v)**2*.6;
      boomL.intensity=a<.08?a/.08*12:12*Math.exp(-(a-.08)*2.6)*(1+.25*Math.sin(a*60)*Math.exp(-a*3));
      {const c=Math.min(1,a/.28);core.visible=c<1;core.scale.setScalar(.6+c*3.4);core.material.opacity=(1-c)**2}
      {const u=Math.max(0,a-.32)/1.1;wave3.visible=a>.32&&u<1;wave3.scale.setScalar(1+u*30);wave3.material.opacity=(1-u)*.9}
      rays.forEach((q,i)=>{const u=Math.min(1,a/.7);q.r.visible=u<1;q.r.scale.set(2+u*(9+(i%3)*3),1,.12+.5*(1-u));q.m.opacity=(1-u)**1.6*.85});
      for(const q of shards){if(!q.m.visible)continue;const m=q.m.position;q.v[1]-=22*dt;m.x+=q.v[0]*dt;m.y+=q.v[1]*dt;m.z+=q.v[2]*dt;q.m.rotation.x+=q.w[0]*dt;q.m.rotation.y+=q.w[1]*dt;q.m.rotation.z+=q.w[2]*dt;
        if(m.y<.2&&q.v[1]<0){m.y=.2;q.v[1]*=-.42;q.v[0]*=.6;q.v[2]*=.6;if(Math.abs(q.v[1])>2.5)spark(m.x,.3,m.z,9,q.v[0]*.3,3,q.v[2]*.3,.35,.5)}
        if(a>2.4)q.m.scale.setScalar(Math.max(0,1-(a-2.4)/.6));if(a>3)q.m.visible=false}
      shardM.emissiveIntensity=.4+1.4*Math.exp(-a*1.2);
      for(const q of puffs){const t=a-q.d;if(t<0)continue;q.m.visible=t<2.6;const m=q.m.position;m.x+=q.v[0]*dt;m.y+=q.v[1]*dt;m.z+=q.v[2]*dt;q.v[0]*=.985;q.v[2]*=.985;q.m.scale.setScalar(.7+t*1.1);q.m.material.opacity=Math.min(1,t*5)*.45*Math.max(0,1-t/2.6)}
      {scorch.visible=a<4.5;scorch.material.opacity=Math.min(1,a*4)*.6*Math.min(1,(4.5-a)/1.5);glowR.visible=a<2.2;glowR.material.opacity=.8*Math.max(0,1-a/2.2)*(.85+.15*Math.sin(a*25))}
      if(crackle&&a>.42){crackle=false;for(let i=0;i<45;i++){const g=Math.random()*6.3,r=1.5+Math.random()*4,v=2+Math.random()*5;spark(boomX+r*Math.cos(g),.6+Math.random()*2.5,boomZ+r*Math.sin(g),i%3?9:-1,v*Math.cos(g),3+Math.random()*7,v*Math.sin(g),.4+Math.random()*.5,.8+Math.random()*.7)}}
      if(a>4.5){bt=-1;boomL.intensity=0}}for(const g of backs){g.k=Math.max(0,g.k-dt*1.2);g.m.emissiveIntensity=.5+g.k*5}
    seats.forEach((q,s)=>{const p=S.p[s],x=SG[s]*(p.x+(mode=='client'||S.ph=='over'?0:p.v*acc));if(mode=='client')q.x+=(x-q.x)*(1-Math.exp(-dt*(s==view?40:24)));else q.x=x;q.k.position.x=q.x;const t=thrust(p);
      q.kb=Math.max(0,(q.kb||0)-dt*7);const kb=q.kb*q.kb*.32;const bk=p.bk||0;q.bar.position.z=q.rim.position.z=PL+.15-t+kb+bk;q.b.position.z=PL+2.1-t*.8+bk;q.b.rotation.z=-SG[s]*p.v*.014;q.b.rotation.y=-SG[s]*p.v*.02+q.sad*Math.sin(tm*40)*.3;
      q.b.position.y=.12+.06*Math.sin(tm*4+s)+Math.abs(Math.sin(tm*11))*q.joy*1.1;q.wheel.rotation.x-=SG[s]*p.v*dt*1.6;{const cz=(S.cs||[0,1,2,3])[s];for(let i=0;i<4;i++)q.gd[i].visible=i==cz}if(q.prop)q.prop.rotation.y+=dt*(6+Math.abs(p.v)*1.5);q.bulb.emissiveIntensity=.8+.5*Math.sin(tm*5+s*1.6)+q.joy;
      q.fl=Math.max(0,q.fl-dt*4);{const fo=S.ph=='over'&&seats.some(o=>o.cel>=0)?0:1;q.bf=q.bf??1;q.bf+=(fo-q.bf)*Math.min(1,dt*(fo?6:2.5));if(!q.rmM){q.rmM=[];q.rim.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.transparent=true;q.rmM.push([o.material,o.material.opacity])}})}if(Math.abs(q.bf-(q.bfL??1))>.002||q.bf<.999){q.bfL=q.bf;for(const[m,o]of q.rmM)m.opacity=o*q.bf;q.rim.visible=q.bf>.02}}// the force field and its posts fade out for the winner screen
      q.joy=Math.max(0,q.joy-dt*.9);q.sad=Math.max(0,q.sad-dt*1.6);q.pm.emissiveIntensity=.75+q.fl*1.4;q.pm.opacity=(.5+.05*Math.sin(tm*9+s)+q.fl*.45)*q.bf;q.wd+=(half(p)/PH-q.wd)*Math.min(1,dt*12);q.bar.scale.x=q.rim.scale.x=q.wd;
      q.orb.visible=p.ch>0&&S.ph=='play';q.orb.scale.setScalar(.4+p.ch+.45*Math.max(0,1-p.ch*7)+(p.ch>=1?.12*Math.sin(tm*30):0));q.orb.position.set(0,2,PL-.1-thrust(p)+(p.bk||0));if(p.ch>0)q.orbM.color.copy(p.ch>=1?CW:CC[s]);
      {const m=G-half(p)+.35,at=Math.abs(p.x)>=m-.03,sp=Math.abs(x-(q.gx??x))/Math.max(dt,1e-3);
        if(at&&mode!='demo'&&S.ph!='over'&&!paused&&(q.gt>0||p.gr||(!q.ga&&sp>4))){q.gs=(q.gs||0)-dt;if(!q.ga||(p.gr&&q.gs<=0)){if(!q.ga)q.gt=.35;q.gs=.22;if(ac&&pref.vs&&localSeats().includes(s)){tone(2400,.1,'sawtooth',q.ga?.018:.03,700);tone(160,.08,'square',q.ga?.02:.04,90)}}
          const e=Math.sign(p.x)*SG[s],lx=q.x+e*(PH*q.wd-.25),v=V.set(lx,1.5,PL+.1).applyAxisAngle(V2,rot[s]),big=q.gt>.2,n=big?10:3;
          for(let i=0;i<n;i++){const u=V3.set(-e*(2+Math.random()*8),1.5+Math.random()*6,-(.5+Math.random()*4)).applyAxisAngle(V2,rot[s]);streak(v.x,v.y-.3+Math.random()*1.4,v.z,u.x,u.y,u.z,.35+Math.random()*.4)}
          for(let i=0;i<(big?3:1);i++){const a=Math.random()*6.3,w=1+Math.random()*3;spark(v.x,v.y+Math.random()*1.2,v.z,i%2?9:-1,w*Math.cos(a),1+Math.random()*3,w*Math.sin(a),.4+Math.random()*.4,.35+Math.random()*.3)}
          if(Math.random()<dt*6)spark(v.x,v.y+.8,v.z,8,(Math.random()-.5)*.6,.6+Math.random()*.6,(Math.random()-.5)*.6,1+Math.random()*.6,.7+Math.random()*.5,.1,-1);
          q.fx.position.copy(v);q.fx.position.y+=.5;q.fxT=.08}
        q.gt=Math.max(0,(q.gt||0)-dt);q.ga=at;q.gx=x;q.fxT=Math.max(0,(q.fxT||0)-dt);q.fx.visible=q.fxT>0;if(q.fx.visible){q.fx.quaternion.copy(cam.quaternion);q.fx.scale.setScalar(1.4+Math.random()*1.6);q.fx.material.opacity=.6+Math.random()*.4}}
      // life: blinks, looks, cheers, title cameo, dizzy after a goal, victory dances and taunts
      {const b=q.b;q.blT-=dt;if(q.blT<=0){q.blT=1.8+Math.random()*4;q.bl=.13}q.bl=Math.max(0,q.bl-dt);q.dz=Math.max(0,q.dz-dt);q.tn=Math.max(0,q.tn-dt);q.dn=Math.max(0,q.dn-dt);q.ch=Math.max(0,q.ch-dt);
        let ey=1,rx=0,ar=[0,0],az=[0,0];
        if(mode!='demo'&&S.b.some(o=>!o.out&&!(o.d>0)&&velO(s,o)>13&&getO(s,o)>PL-8))ey=1.45;else if(p.ch>.25)ey=.45;
        if(mode=='demo'&&q.cm<0&&!q.ch)b.rotation.y+=.5*Math.sin(tm*.6+s*1.7)*Math.max(0,Math.sin(tm*.27+s*2.3));
        if(q.ch>0){const c=Math.min(1,q.ch/.4,(2.4-q.ch)/.3);rx=.35*c;b.position.y+=Math.abs(Math.sin(tm*9+s))*.9*c;ar=[2.5*c,2.5*c];az=[.5*Math.sin(tm*14)*c,-.5*Math.sin(tm*14+1)*c];ey=.5}
        if(q.cm>=0){q.cm+=dt;const t=q.cm,e=x=>x*x*(3-2*x),off=t<1.1?e(t/1.1):t<1.8?1:t<2.9?1-e((t-1.8)/1.1):0;b.position.z-=off*6.5;q.wheel.rotation.x+=dt*(t<1.1?8:t>1.8&&t<2.9?-8:0);
          if(t>1.05&&t<1.85){const u=(t-1.05)/.8;rx=.45*Math.sin(u*Math.PI);b.position.y+=Math.max(0,Math.sin((t-1.15)/.3*Math.PI))*1.1*(t<1.45);ar[1]=2.8*Math.sin(u*Math.PI)}
          if(t>1.3&&q.cmF){const f=q.cmF;q.cmF=null;f()}if(t>2.9)q.cm=-1}
        if(q.dz>0){b.rotation.z+=Math.sin(tm*9)*.18*q.dz;b.rotation.y+=Math.sin(tm*6)*.2*q.dz}
        if(q.tn>0){const c=Math.min(1,q.tn/.25);b.rotation.y+=Math.sin(tm*26)*.4*c;b.position.y+=Math.abs(Math.sin(tm*13))*.4*c;ar=[1.6*c+.6*Math.sin(tm*22),1.6*c-.6*Math.sin(tm*22)];ey=.4}
        if(q.dn>0){const c=Math.min(1,q.dn/.4,(4.6-q.dn)/.4),cz=(S.cs||[0,1,2,3])[s];ey=.45;
          if(cz==0){b.rotation.y+=(tm*5)%6.2832*c;ar=[1.3*c,1.3*c];az=[.9*c,-.9*c];b.position.y+=.25*Math.sin(tm*5)*c}
          if(cz==1){ar=[(1.9+.8*Math.sin(tm*9))*c,(1.9-.8*Math.sin(tm*9))*c];b.position.y+=Math.abs(Math.sin(tm*9))*.5*c;b.rotation.z+=Math.sin(tm*4.5)*.15*c;rx=-.15*c}
          if(cz==2){b.position.y+=Math.abs(Math.sin(tm*10))*1.2*c;b.rotation.y+=Math.sin(tm*5)*1.4*c;ar=[(1.5+1.2*Math.sin(tm*17))*c,(1.5+1.2*Math.sin(tm*19+2))*c]}
          if(cz==3){b.rotation.z+=Math.sin(tm*7)*.35*c;ar=[(2+.6*Math.sin(tm*9))*c,(2-.6*Math.sin(tm*9))*c];if(q.prop)q.prop.rotation.y+=dt*30*c}}
        // winner celebration: one of four moves (backflip, twirl, blown kiss, peace sign), about 5 seconds
        let cm='',sq=0,ay=[0,0],wk=[1,1],fg=0,zc=null;const hand=(i,y=0)=>q.arms[i].children[2].localToWorld(V.set(0,y,0));
        persona(q,s,p,b,dt,{get ey(){return ey},set ey(v){ey=v},get rx(){return rx},set rx(v){rx=v},get cm(){return cm},set cm(v){cm=v},ar,ay,az,wk});
        if(q.cel>=0){q.cel+=dt;const t=q.cel,k=q.ck;cm='smile';ey=.5;
          if(k==0){// backflip twice, with a crouch before and a squash on landing, then arms up: ta-da
            let air=0;for(const a of[.6,2.6]){const u=(t-a)/.8;
              if(u>-.3&&u<0)sq=Math.max(sq,.25*Math.sin((u+.3)/.3*Math.PI/2));
              else if(u>=0&&u<=1){const e=u*u*(3-2*u),f=6.2832*e;air=1;rx+=f;b.position.y+=2.6*Math.sin(Math.PI*u)+1.69*(1-Math.cos(f));b.position.z-=1.69*Math.sin(f);ar=[2.7,2.7];cm='oh'}
              else if(u>1&&u<1.35)sq=Math.max(sq,.28*Math.sin((u-1)/.35*Math.PI))}
            const n=(t>1.4)+(t>3.4);if(n>(q.cl|0)){q.cl=n;const v=V.set(q.x,.3,PL+2.1).applyAxisAngle(V2,rot[s]);for(let i=0;i<18;i++){const a=i/18*6.28,w=4+Math.random()*3;spark(v.x,v.y,v.z,i%2?9:s,w*Math.cos(a),1+Math.random()*2,w*Math.sin(a),.45,.9)}shake=Math.max(shake,.25)}
            if(!air&&t>1.35){ar=[2.35,2.35];ay=[.55,-.55];ey=.4}}
          if(k==1){// a twirl that speeds up and slows down, arms over the head, sparkles flying off the hands, then a hop and a wink
            const u=cl((t-.3)/3,0,1),e=u*u*(3-2*u);b.rotation.y+=e*6.2832*4;
            if(t<3.35){ar=[2.8,2.8];ay=[.25,-.25];b.position.y+=Math.abs(Math.sin(t*7))*.3*Math.min(1,t/.4);
              if(u>.05&&u<.95&&Math.random()<dt*30)for(let i=0;i<2;i++){const v=hand(i);spark(v.x,v.y,v.z,i?9:s,(Math.random()-.5)*3,1+Math.random()*2,(Math.random()-.5)*3,.6,.6,.1,5)}}
            else{const h=cl((t-3.35)/.4,0,1);b.position.y+=Math.sin(h*Math.PI)*1.1;ar=[2.6,.3];ay=[.2,-.9];wk[1]=.08;b.rotation.z+=.12*h}}
          if(k==2){// blow a kiss with one hand, then the other: hand to the lips with eyes shut, then the arm swings out and hearts float to the camera
            for(const[a,i]of[[.35,1],[2.35,0]]){const u=t-a,sg=i?1:-1;if(u<0||u>=1.85)continue;
              if(u<.7){const h=Math.min(1,u/.3);ar[i]=.65*h;ay[i]=.6*sg*h;cm='oh';ey=.1;b.rotation.z+=.1*sg*h}
              else{const h=Math.min(1,(u-.7)/.14);ar[i]=.65+.85*h;ay[i]=.6*sg*(1-h)-.75*sg*h;ey=.45;b.rotation.z-=.08*sg*h;
                if(!(q.hb&(1<<i))){q.hb|=1<<i;const m=b.localToWorld(V.set(0,1.45,-1.25)),d=Math.hypot(m.x,m.z)||1,fx=-m.x/d,fz=-m.z/d;
                  for(let j=0;j<3;j++){const sd=(j-1)*1.6;heart(m.x,m.y+j*.15,m.z,fx*(7+j)-fz*sd,1.6+j*.5,fz*(7+j)+fx*sd,j==1?.8:.55)}
                  for(let j=0;j<10;j++)spark(m.x,m.y,m.z,6,fx*3+(Math.random()-.5)*4,1+Math.random()*3,fz*3+(Math.random()-.5)*4,.5,.5)}}}
            if(t>4.2){ar=[1.5,1.5];ay=[.6,-.6]}}
          if(k==3){// peace sign by the face with a wink and a head tilt, then a bouncing double peace sign
            if(t<2.4){const h=Math.min(1,t/.22);ar=[0,1.4*h];ay=[0,.3*h];fg=2;wk[1]=.08;b.rotation.z-=.2*h;b.position.y+=Math.sin(Math.min(1,t/.3)*Math.PI)*.5+.06*Math.sin(t*5)}
            else{const h=Math.min(1,(t-2.4)/.2),w=Math.sin((t-2.4)*8);ar=[1.4*h,1.4*h];ay=[-.25*h,.25*h];fg=3;ey=.35;b.position.y+=Math.abs(w)*.4;b.rotation.z+=w*.12}}
          if(k==4){// the dab: head ducks into one arm while the other points up and out, snapped in on a beat, then mirrored, then a hop
            const seg=t<2.45?0:1,u=t-(seg?2.45:.35),side=seg?-1:1,h=u<0?0:Math.min(1,u/.12),bob=u>.12?.05*Math.sin(u*9):0;
            if(u>=0&&u<1.9){const a=side>0?0:1,o=1-a;ar[a]=1.5*h;ay[a]=(a?1:-1)*1.35*h;az[a]=.2*h;ar[o]=2.1*h;ay[o]=(o?-1:1)*.75*h;
              b.rotation.z+=side*.38*h;rx-=.32*h;b.rotation.y+=side*.25*h;b.position.y+=bob;ey=.1;cm='smile';if(u<.12)b.position.y+=.25*Math.sin(u/.12*Math.PI)}
            else if(t>4.35){const v=cl((t-4.35)/.4,0,1);b.position.y+=Math.sin(v*Math.PI)*.9;ar=[2.4,2.4];ay=[.5,-.5]}}
          if(t>5.2){if(q.hold){q.ck=(q.ck+1)%5;q.cel=0;q.cl=0;q.hb=0}else q.cel=-1}}
        // the losers short circuit: a jolt, sparks and twitching, flickering eyes, then they slump and switch off in a puff of smoke, and reboot later
        if(q.zp>=0){q.zp+=dt;const t=q.zp,j=t<3?1:t<3.8?1-(t-3)/.8:0,off=t<3?0:t<3.8?(t-3)/.8:t<7?1:Math.max(0,1-(t-7)/.4);
          if(t<.3){b.position.y+=Math.sin(t/.3*Math.PI)*.8;ar=[2.4,2.4]}
          if(!q.zb){q.zb=1;const v=b.localToWorld(V.set(0,2,0));for(let i=0;i<34;i++){const a=Math.random()*6.3,w=3+Math.random()*8;spark(v.x,v.y,v.z,i%3==0?9:i%3==1?7:-1,w*Math.cos(a),3+Math.random()*8,w*Math.sin(a),.4+Math.random()*.4,.6+Math.random()*.4)}}
          if(j>0){b.rotation.z+=(Math.random()-.5)*.3*j;b.rotation.y+=(Math.random()-.5)*.4*j;b.position.y+=Math.random()*.12*j;
            q.zt=(q.zt||0)-dt;if(q.zt<=0||!q.za){q.zt=.05+Math.random()*.1;q.za=[Math.random()*2.3,Math.random()*2.3];q.ze=Math.random()<.35?.1:.5+Math.random()*1.2;q.zm=Math.random()<.5?'flat':'oh';q.zc=Math.random()}
            if(t>=.3)ar=q.za.map(v=>v*j);ey=q.ze;cm=q.zm;zc=q.zc<.33?[1,1,1]:q.zc<.66?[.55,.95,1]:[.15,.2,.25];
            if(Math.random()<dt*24*j){const v=b.localToWorld(V.set((Math.random()-.5)*1.6,1.5+Math.random()*1.2,(Math.random()-.5)*1.4));for(let i=0;i<4;i++){const a=Math.random()*6.3,w=2+Math.random()*5;spark(v.x,v.y,v.z,i%3==0?9:i%3==1?7:-1,w*Math.cos(a),2+Math.random()*5,w*Math.sin(a),.25+Math.random()*.3,.45+Math.random()*.3)}}}
          if(off>0&&q.kz){const f=off*off*(3-2*off);ar=[1.1*f,.9*f];rx+=1.45*f;b.position.z+=1.5*f;b.position.y+=.15*Math.sin(f*Math.PI)}
          else if(off>0)
          {ar=[-.4*off,-.4*off];rx-=.55*off;b.position.y-=.2*off;}if(off>0){ey=Math.max(.1,1-off);cm='flat';zc=[.15+.34*(1-off),.2+.75*(1-off),.25+.75*(1-off)];
            if(t>3.8&&t<7&&Math.random()<dt*.9){q.tw=.18;const v=b.localToWorld(V.set((Math.random()-.5)*1.2,2+Math.random()*.6,0));for(let i=0;i<5;i++){const a=Math.random()*6.3;spark(v.x,v.y,v.z,i%2?7:9,3*Math.cos(a),2+Math.random()*3,3*Math.sin(a),.3,.5)}}
            q.tw=Math.max(0,(q.tw||0)-dt);if(q.tw>0){b.rotation.z+=(Math.random()-.5)*.25;ar=[Math.random(),Math.random()];zc=[1,1,1];ey=.6}}
          if(Math.random()<dt*(j>0?7:off>0&&t<7?4:0)){const v=b.localToWorld(V.set((Math.random()-.5)*.8,2.2,(Math.random()-.5)*.8));spark(v.x,v.y,v.z,8,(Math.random()-.5)*.8,.6+Math.random()*.8,(Math.random()-.5)*.8,1.6+Math.random()*.8,1.1+Math.random()*.8,.1,-1.2)}
          q.bulb.emissiveIntensity*=j>0?Math.random()*1.5:1-off*.95;if(t>7.4)q.zp=-1}
        b.scale.set(1.3*(1+sq*.5),1.3*(1-sq),1.3*(1+sq*.5));q.fing.forEach((v,i)=>v.visible=!!(fg&(1<<i)));
        // mood: a timed emotion from events, overridden by what's happening right now
        q.emoT=Math.max(0,q.emoT-dt);let mood=q.emoT>0?q.emo:'';
        if(q.dn>0||q.tn>0||q.ch>0||q.cel>=0)mood='happy';else if(q.zp>=0)mood='';else if(q.dz>0&&mood!='angry')mood='sad';
        let mouth=mood=='happy'?'smile':mood=='sad'||mood=='angry'?'frown':'smile',bw=0,by=0,ms=mood?1:.55;
        if(ey>1.3&&!mood){mouth='oh';by=.08}else if(p.ch>.25&&!mood){mouth='flat';bw=.25}if(cm){mouth=cm;ms=1}if(q.zp>=0){bw=.2*Math.sin(tm*33);by=-.02}
        if(mood=='angry'){bw=.45;by=-.04;ey=Math.min(ey,.6);b.rotation.z+=Math.sin(tm*40)*.03}if(mood=='sad'){bw=-.35;by=.02;ey=Math.min(ey,.8);rx-=.12}if(mood=='happy'){by=.06;bw=-.1;ey=Math.min(ey,.6)}
        q.smile.visible=mouth=='smile';q.frown.visible=mouth=='frown';q.oh.visible=mouth=='oh';q.flat.visible=mouth=='flat';q.smile.scale.set(1,ms,1);
        q.bw+=(bw-q.bw)*Math.min(1,dt*12);q.by+=(by-q.by)*Math.min(1,dt*12);q.brows.forEach((g,i)=>{g.rotation.z=(i?1:-1)*q.bw;g.position.y=1.84+q.by});
        q.em.color.setRGB(...(zc||(mood=='angry'?[1,.35,.25]:mood=='sad'?[.45,.6,1]:[.49,.95,1])));
        if(q.bl>0)ey=.12;
        b.rotation.x=rx;q.arms.forEach((a,i)=>{a.rotation.x+=(ar[i]-a.rotation.x)*Math.min(1,dt*14);a.rotation.y+=(ay[i]-a.rotation.y)*Math.min(1,dt*14);a.rotation.z+=(az[i]*(i?1:-1)-a.rotation.z)*Math.min(1,dt*14)});
        q.eyes.forEach((e,i)=>{const d=q.dz>0?.1*Math.min(1,q.dz):0,a=tm*15+(i?Math.PI:0);e.scale.y+=(1.35*ey*wk[i]-e.scale.y)*Math.min(1,dt*(q.bl>0||q.zp>=0?40:16));e.scale.x=ey>1?1.2:1;e.position.x=(i?.32:-.32)+d*Math.cos(a);e.position.y=1.6+d*Math.sin(a)})}
      {const ko=!!(S.ko&&S.ko[s]);q.wk+=((ko?1:0)-q.wk)*Math.min(1,dt*6);q.wall.visible=q.wk>.02;q.wall.scale.y=q.wk;if(ko)q.wall.lamps.forEach((l,i)=>l.material.emissiveIntensity=Math.sin(tm*6+i*1.6)>0?2.2:.25);q.bar.visible=q.rim.visible=q.wk<.5&&(q.bf??1)>.02;
        if(ko){if(!q.kz){q.kz=1;q.zp=0;q.za=null;q.zb=0;q.cel=-1}if(q.zp>5)q.zp=5}else q.kz=0}
      q.dot.visible=!!p.dh&&!(S.ko&&S.ko[s]);if(q.dot.visible){q.dot.position.y=.55+.12*Math.sin(tm*5);q.dot.scale.setScalar(1+.12*Math.sin(tm*9))}
      {const small=p.sk>0&&S.ph=='play';if(small&&q.zapBy!=null&&!paused&&Math.random()<dt*12){const v=V.set(SG[s]*p.x+(Math.random()<.5?-1:1)*half(p),1.5,PL).applyAxisAngle(V2,rot[s]);spark(v.x,v.y,v.z,q.zapBy,(Math.random()-.5),1.5,(Math.random()-.5),.45,.9,.1,4)}if(q.small&&!small&&S.ph=='play'&&mode!='demo')snd.regrow();q.small=small}q.ice.visible=p.fz>0&&S.ph!='over';if(q.blast>0){/* blown off its wheel: up, round twice and back down */q.blast=Math.max(0,q.blast-dt);const u=1-q.blast/1.4;q.b.position.y+=Math.sin(Math.PI*u)*3.6;q.b.rotation.x-=u*12.566;q.b.rotation.z+=Math.sin(u*9)*.5;if(Math.random()<dt*40){const v=q.b.getWorldPosition(V);spark(v.x,v.y,v.z,Math.random()<.5?8:4,(Math.random()-.5)*2,1,(Math.random()-.5)*2,.6,1.8,.1,-1)}}{const on=p.stn>0&&S.ph!='over';q.stars.visible=on;if(on){q.stars.rotation.y=tm*4;if(!paused&&Math.random()<dt*14){const v=V.set(SG[s]*p.x+(Math.random()-.5),2,PL+(Math.random()-.5)).applyAxisAngle(V2,rot[s]);spark(v.x,v.y,v.z,8,0,1.6,0,.7,2,.1,-1)}}}q.shd.visible=p.st>0&&S.ph!='over';if(p.st>0){q.shd.position.x=SG[s]*p.sl;q.shd.material.forEach(m=>m.opacity=p.st<2&&Math.sin(tm*20)>0?.35:1)}q.boost.visible=p.sb>0;q.ring.visible=!!S.tp;q.ring.material=tmat[team(S,s)]||tmat[0];
      });
    if(xp.g.visible){xp.t+=dt;const u=xp.t/1,e=1-Math.pow(1-Math.min(1,u),3);if(u>=1)xp.g.visible=false;else{xp.core.scale.setScalar(.6+2.6*e);xp.core.material.opacity=Math.max(0,1-u*1.8);xp.fire.scale.setScalar(1+4.2*e);xp.fire.material.opacity=.92*(1-u*u);xp.ring.scale.setScalar(1+8.5*e);xp.ring.material.opacity=1-u}}
    zapDraw(dt);
    lvDraw(dt);cap.visible=!!S.cp&&ballF>.03;if(S.cp){cap.scale.setScalar(ballF);cap.position.set(S.cp.x,.15*Math.sin(tm*3),S.cp.z);const c=C(capC[S.cp.k]);bub.color.copy(c);capR.color.copy(c);for(const k in icons){icons[k].visible=k==S.cp.k;icons[k].rotation.y=rot[view]+Math.sin(tm*2)*.5}}
    const used=new Set;ballF+=((S.ph=='over'&&seats.some(o=>o.cel>=0)?0:1)-ballF)*Math.min(1,dt*3);// balls shrink away for the winner screen
    for(const b of S.b){if(b.out)continue;let q=pool.find(o=>o.id==b.i)||pool.find(o=>!S.b.some(c=>c.i==o.id)&&!used.has(o));if(!q)continue;used.add(q);
      if(q.id!=b.i){q.id=b.i;q.q.position.set(b.x,0,b.z)}
      const f=Math.min(1,dt*(mode=='client'?28:200));q.q.position.x+=(b.x-q.q.position.x)*f;q.q.position.z+=(b.z-q.q.position.z)*f;
      const up=cl(1-(b.d||0)/.6,0,1);q.q.scale.setScalar((.25+.75*up)*ballF);q.m.position.y=BR+.1+Math.sin(up*Math.PI)*1.6;const c=b.l<0?CW:CC[b.l];q.star.visible=!!b.g;q.shell.visible=q.arc.visible=!b.g;if(b.g){q.star.scale.setScalar(1.15+.06*Math.sin(tm*8));q.star.position.y=q.m.position.y;q.star.rotation.y=tm*3}const sp=b.spt>0?b.spt/SPLT:0,fc=sp?(Math.sin(tm*(10+40*(1-sp)))>0?CSPL:CSPL2):b.fi?(Math.sin(tm*30+b.i)>0?CFIRE:CFIRE2):c;q.rm.color.copy(fc);q.hm.color.copy(fc);q.sm.color.copy(fc);q.shell.scale.setScalar(sp?1.25+.45*(1-sp)+.12*Math.sin(tm*40):1+.09*Math.sin(tm*17+b.i*2));if(sp){q.q.position.x+=Math.sin(tm*55)*.05*(1-sp);q.q.position.z+=Math.cos(tm*47)*.05*(1-sp)}q.arc.rotation.set(tm*5+b.i,tm*3.3,0);q.shell.position.y=q.arc.position.y=q.m.position.y;
      q.lobes.visible=!!sp;q.m.visible=!sp;if(sp){const n=2,d=BR*(.66+(sp<.12?(.12-sp)*5:0)),k=1.32;q.lobes.position.y=q.m.position.y;q.lobes.rotation.y=tm*2.2;q.lbm.color.copy(fc);q.shell.visible=q.arc.visible=false;q.lobes.children.forEach((o,i)=>{o.visible=i<n;const an=i/n*6.2832;o.position.set(d*Math.cos(an),0,d*Math.sin(an));o.scale.setScalar(k*(n==2?1:.9))})}
      q.bomb.visible=b.bc!=null;if(q.bomb.visible){const hot=!b.bc,on=Math.sin(tm*(hot?18:4+2*(5-b.bc*8/TN.bombN)))>0;q.m.visible=q.shell.visible=q.arc.visible=false;q.bomb.position.y=q.m.position.y;q.brm.color.copy(c);q.bbm.emissive.copy(C(hot&&on?'#c81e10':'#000000'));const gr=1+.64*(1-b.bc/TN.bombN);q.bomb.scale.setScalar(gr);q.bomb.position.y+=BR*1.15*(gr-1);q.num.material.map=bombNums[b.bc];q.num.position.y=BR*(1.15+2.1/gr);q.num.scale.setScalar(BR*(hot?3.8+.5*Math.sin(tm*14):3.4)/gr);q.fuse.scale.setScalar(1+.5*Math.sin(tm*25+b.i))}
      // fireball: flame puffs that rise and swell, and hot sparks streaming off behind it
      if(b.fi&&!paused){const px=q.q.position.x,pz=q.q.position.z,y=q.m.position.y;spark(px,y,pz,4,0,0,0,.07,2.1,y,0);for(let i=0;i<5;i++)spark(px+(Math.random()-.5)*.9,y+(Math.random()-.2)*.7,pz+(Math.random()-.5)*.9,Math.random()<.6?5:4,-b.vx*.05+(Math.random()-.5)*1.6,2+Math.random()*3,-b.vz*.05+(Math.random()-.5)*1.6,.32+Math.random()*.28,.8+Math.random()*.7,.1,-3);for(let i=0;i<2;i++)spark(px,y,pz,4,-b.vx*.12+(Math.random()-.5)*5,2+Math.random()*4,-b.vz*.12+(Math.random()-.5)*5,.4,.25)}
      if((b.f||Math.abs(b.w)>.022)&&!paused)spark(q.q.position.x,.6,q.q.position.z,b.l,0,0,0,b.f?.34:.24,b.f>1?3.1:b.f?2.2:1.4)}
    for(const q of pool){q.q.visible=used.has(q);if(!used.has(q)&&!S.b.some(b=>b.i==q.id))q.id=0}
    for(const h of hearts)if(h.t>0){h.t-=dt;if(h.t<=0){h.m.visible=false;continue}const u=1-h.t/h.L;h.v[0]*=1-dt*.9;h.v[2]*=1-dt*.9;h.m.position.x+=h.v[0]*dt;h.m.position.y+=(h.v[1]+.6*Math.sin(tm*5+h.ph))*dt;h.m.position.z+=h.v[2]*dt;
      h.m.quaternion.copy(cam.quaternion);h.m.rotateZ(.25*Math.sin(tm*4+h.ph));h.m.scale.setScalar(h.k*Math.min(1,u*5)*(1+.12*Math.sin(tm*14+h.ph))*(1+u*.6));h.m.material.opacity=Math.min(1,h.t/.5)}
    for(const c of conf)if(c.t>0){c.t-=dt;if(c.t<=0){c.m.visible=false;continue}const p=c.m.position;if(p.y>.06){c.v.y=Math.max(-2.4,c.v.y-11*dt);c.v.x*=1-1.4*dt;c.v.z*=1-1.4*dt;p.addScaledVector(c.v,dt);p.x+=Math.sin(tm*4+c.ph)*.9*dt;
        c.m.rotation.x+=c.r.x*dt;c.m.rotation.y+=c.r.y*dt;c.m.rotation.z+=c.r.z*dt}else{p.y=.05;c.m.rotation.x=-Math.PI/2}c.m.material.opacity=Math.min(1,c.t/.6)}
    for(const k of streaks)if(k.t>0){k.t-=dt;if(k.t<=0){k.m.visible=false;continue}k.v.y-=18*dt;k.m.position.addScaledVector(k.v,dt);if(k.m.position.y<.05&&k.v.y<0&&!k.b){k.b=1;k.m.position.y=.05;k.v.y*=-.35;k.v.x*=.55;k.v.z*=.55}
      const u=k.t/k.L,sp=k.v.length();k.m.quaternion.setFromUnitVectors(UP,V3.copy(k.v).divideScalar(sp||1));k.m.scale.set(1,.15+sp*.045,1);k.m.material.color.setRGB(1,u>.6?1:.35+u,u>.75?.85:u*.3);k.m.material.opacity=Math.min(1,u*2)}
    for(const s of sparks)if(s.t>0){s.t-=dt;if(s.t<=0){s.m.visible=false;continue}if(s.v[1]||s.v[0]){s.v[1]-=s.g*dt;s.m.position.x+=s.v[0]*dt;s.m.position.y=Math.max(s.fy,s.m.position.y+s.v[1]*dt);s.m.position.z+=s.v[2]*dt}const k=s.t/s.L;s.m.scale.setScalar(s.g<0?s.k*(1.6-.9*k):s.k*k);s.m.material.opacity=s.g<0?k*.55:k}
    for(const p of posts){p.k=Math.max(0,p.k-dt*2.4);p.a.emissiveIntensity=p.b.emissiveIntensity=.12+p.k*.7;p.trim.emissiveIntensity=.15+p.k*1.2;const bo=Math.sin(p.k*14)*p.k;p.q.position.set(Math.sign(p.x)*bo*.22,0,Math.sign(p.z)*bo*.22)}
    for(const c of crates){c.t=(c.t+dt*2.6/64)%1;const v=c.t*64-32;c.r=='x'?c.m.position.x=v:c.m.position.z=v*c.r}for(const c of cogs)c.m.rotation.y+=dt*c.w;
    {const want=0;heat+=(want-heat)*Math.min(1,dt*.8);const h=heat*.85,pulse=heat>.6?.06*heat*Math.sin(tm*3):0;
      sun.color.copy(LC.sun0).lerp(LC.sun1,h);sun.intensity=1.05+.25*heat+pulse;hemi.color.copy(LC.sky0).lerp(LC.sky1,h*.7);hemi.groundColor.copy(LC.gr0).lerp(LC.gr1,h);sc.background.copy(LC.bg0).lerp(LC.bg1,h);sc.fog.color.copy(sc.background)}
    airDay(dt);iceSky(dt);
    for(const c of cranes){c.cr.getWorldPosition(c.cp);const dc=Math.min(cam.position.distanceTo(c.cp),cam.position.distanceTo(c.top),Math.hypot(cam.position.x-c.top.x,cam.position.z-c.top.z)+2),o=cl((dc-7)/9,0,1);for(const m of c.mats){m.opacity=o;m.depthWrite=o>.98}const u=Math.sin(tm*.22+c.ph);c.arm.rotation.y=c.a0+.55*u;c.hang.rotation.z=.18*Math.cos(tm*.22+c.ph)+.04*Math.sin(tm*1.9);c.hang.rotation.x=.06*Math.sin(tm*1.3+c.ph)}
    if(!lowQ){const w=welder,t=tm*.5;w.tw.rotation.y=-.9+.35*Math.sin(t);w.s1.rotation.z=-.55+.15*Math.sin(t*1.3);w.s2.rotation.z=-1.6+.2*Math.sin(t*1.7);
      w.on=Math.sin(tm*1.1)>-.3?1:0;w.gm.visible=!!w.on;if(w.on){w.glow.opacity=.5+.5*Math.random();w.gm.scale.setScalar(.7+Math.random()*.8);w.tip.getWorldPosition(w.v);
        if(Math.random()<dt*40)for(let i=0;i<3;i++){const a=Math.random()*6.3,v=2+Math.random()*6;spark(w.v.x,w.v.y-.6,w.v.z,i?9:-1,v*Math.cos(a),1+Math.random()*5,v*Math.sin(a),.5+Math.random()*.6,.9+Math.random()*.6,-6.9)}}}
    if(!lowQ)for(const d of drones){const a=tm*d.sp+d.ph,x=d.cx+d.rx*Math.cos(a),z=d.cz+d.rz*Math.sin(a),dx=-d.rx*Math.sin(a),dz=d.rz*Math.cos(a);d.q.position.set(x,-6.95,z);d.q.rotation.y=Math.atan2(-dx,-dz);d.br.rotation.y+=dt*20;d.lm.color.setScalar(Math.sin(tm*6+d.ph)>0?1:.25)}
    for(const l of leds){const k=l.scr?.55+.45*Math.sin(tm*l.sp+l.ph)*Math.sin(tm*7.3+l.ph):(Math.sin(tm*l.sp+l.ph)>.2?1:.18);l.m.color.copy(l.c).multiplyScalar(k)}
    for(const b of beacons){b.beam.rotation.y=tm*2.4+b.ph;b.m.emissiveIntensity=.8+.6*Math.max(0,Math.sin(tm*4.8+b.ph*2))}
    veilK+=((mode=='demo'?0:1)-veilK)*Math.min(1,dt*1.5);veilM.opacity=(lvOn==1&&mode!='demo'?snowVeil:.34)*veilK;veil.visible=veilK>.01;
    rimL.forEach((m,i)=>{const w=((i/64*4-tm*.35)%4+4)%4,k=.5+.5*Math.sin(i*.9-tm*9),g=Math.min(1,rallyK*.55+glowK*.6);m.color.copy(DIM).lerp(CC[w|0],Math.min(1,(.25+.75*k*k)*(1-.35*veilK)+g)).lerp(CW,g*.35)});
    {const r=mode!='demo'&&S.ph=='play'?Math.max(0,...S.b.map(b=>b.rc|0)):0,tk=r<5?0:Math.min(1,(r-4)/14),tp=r<8?0:Math.min(1,(r-7)/12);
     rallyK+=(tk-rallyK)*Math.min(1,dt*(tk>rallyK?.8:2.5));glowK=Math.max(0,glowK-dt*1.6);push+=(tp-push)*Math.min(1,dt*(snapT>0?9:tp>push?.35:1.5));snapT=Math.max(0,snapT-dt);
     hemi.intensity=.8*(1-.28*rallyK);sun.intensity=1.05*(1-.22*rallyK);for(const g of backs)g.m.emissiveIntensity+=rallyK*1.5+glowK*1.2}
    shake=Math.max(0,shake-dt*2.2);if(cam.home){fz=foc?Math.min(1,fz+dt/1.4):Math.max(0,fz-dt/.6);const e=fz*fz*(3-2*fz);
      // winner moment: the camera glides in front of the winning robot, far enough back to see its whole celebration
      if(foc&&focS>=0&&!calm){cineT+=dt;cine(cineT)}else if(e>0&&focS>=0){const q=seats[focS],r=rot[focS],lz=PL+2.1,wx=Math.cos(r)*q.x+Math.sin(r)*lz,wz=-Math.sin(r)*q.x+Math.cos(r)*lz;
        T1.set(wx*ZB,ZH,wz*ZB);cam.position.copy(cam.home).lerp(T1,e);T2.set(wx*e,ZL*e,wz*e).addScaledVector(cam.aim,1-e);cam.lookAt(T2);const fv=34-ZF*e;if(cam.fov!=fv){cam.fov=fv;cam.updateProjectionMatrix()}}else{
        // title and menu showcase: the camera drifts round the arena, rising and dipping, now and then facing the window wall
        const on=mode=='demo'&&!calm&&!cam.still;mz+=((on?1:0)-mz)*Math.min(1,dt*(cam.still?3:.6));
        if(mz>.001){const t=(mt+=dt),a=t*.11,r=39+5*Math.sin(t*.19),h=13+5*Math.sin(t*.15+1.2),k=mz*mz*(3-2*mz);
          T1.set(Math.sin(a)*r,h,Math.cos(a)*r);cam.position.copy(cam.home).lerp(T1,k);T2.set(2.5*Math.sin(t*.13)*k,0,2.5*Math.cos(t*.09)*k).addScaledVector(cam.aim,1-k);cam.lookAt(T2)}
        else{mt=0;cam.position.copy(cam.home).multiplyScalar(1-Math.min(cam.pmax==null?.16:cam.pmax,.16*push));cam.lookAt(cam.aim)}
        if(cam.fov!=34){cam.fov=34;cam.updateProjectionMatrix()}}
      if(!calm&&shake>0&&!foc&&fz<=0)cam.position.x+=Math.sin(tm*70)*shake*.35}
    entrances();rn.render(sc,cam)}
