  // the working scrapyard: two grabber cranes shifting crushed cars, a car crusher, a bulldozer, a barrel fire, chimney smoke and tumbleweeds.
  // Each moving part is folded into one mesh per material, so all of it costs few draw calls
  let jm=null;
  function bake(g){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),by=new Map;g.traverse(o=>{if(o.isMesh){if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push(o)}});
    const out=[];for(const[m,l]of by){const ps=[],ns=[];for(const o of l){const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(o.matrixWorld.clone().premultiply(inv));ps.push(q.attributes.position.array);ns.push(q.attributes.normal.array)}
      const join=a=>{const r=new Float32Array(a.reduce((n,x)=>n+x.length,0));let k=0;for(const x of a){r.set(x,k);k+=x.length}return r},b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(join(ps),3));b.setAttribute('normal',new T.BufferAttribute(join(ns),3));out.push(new T.Mesh(b,m))}
    while(g.children.length)g.remove(g.children[0]);for(const o of out){o.castShadow=o.receiveShadow=true;g.add(o)}return g}
  function junkBuild(){if(jm){lvG.add(jm.g);return}const g=new T.Group();lvG.add(g);jm={g,cr:[],t:0,tw:-1,twN:5};
    const yel=mat('#e0a21c',{roughness:.5}),red=mat('#b8452c',{roughness:.55}),dk=mat('#24212b',{roughness:.6}),gry=mat('#5d5a63',{roughness:.6,metalness:.5}),gls=mat('#2b3440',{roughness:.3}),rst=mat('#7a4f33',{roughness:.95,flatShading:true}),dirt=mat('#5a4030',{roughness:1,flatShading:true}),pa=['#8b2f2a','#2f5f8b','#3f7a3a'].map(h=>mat(h,{roughness:.75,metalness:.3}));
    const G=(p,x=0,y=0,z=0)=>{const q=new T.Group();q.position.set(x,y,z);p.add(q);return q},B=(q,w,h,d,m,x,y,z,rz=0,rx=0)=>{const o=mesh(new T.BoxGeometry(w,h,d),m,q,x,y,z);o.rotation.set(rx,0,rz);return o},Cy=(q,r,h,m,x,y,z,rx=0,n=12)=>{const o=mesh(new T.CylinderGeometry(r,r,h,n),m,q,x,y,z);o.rotation.x=rx;return o};
    // a crushed car: a dented slab with bits of glass showing
    const slab=(p,m)=>{const q=G(p);junker(q,m,.4).scale.setScalar(.82);return bake(q)};
    [[-31,-20,0,yel],[31,20,Math.PI,red]].forEach(([x,z,ry,m],i)=>{const o=G(g,x,-7,z);o.rotation.y=ry;o.scale.setScalar(1.45);const st=G(o);for(const s of[-1.3,1.3]){B(st,4.4,1,.9,dk,0,.5,s);for(const e of[-1.7,-.6,.6,1.7])Cy(st,.36,.95,gry,e,.45,s,Math.PI/2)}Cy(st,1.1,.5,gry,0,1.2,0);
      const AN=[-2.3,-.2];for(const a of AN){const h=mesh(new T.SphereGeometry(2.6,9,5,0,6.2832,0,Math.PI/2),rst,st,7.5*Math.cos(a),-.4,-7.5*Math.sin(a));h.scale.y=.42}bake(st);
      const top=G(o,0,1.4,0);B(top,3.6,1.3,2.5,m,-.5,.75,0);B(top,1,1.5,2.5,dk,-2.3,.85,0);B(top,1.4,1.7,1.1,m,.9,1.9,.7);B(top,1.2,.9,1.14,gls,1.05,2.05,.7);Cy(top,.13,1,gry,-1.6,1.8,-.7);
      const bl=Math.hypot(6.5,5.2),ba=Math.atan2(5.2,6.5);B(top,bl,.5,.55,m,4.25,4.0,0,ba);B(top,3.4,.22,.22,gry,2.4,2.0,0,ba*.8);Cy(top,.3,.7,gry,7.5,6.6,0,Math.PI/2);bake(top);
      const pv=G(top,7.5,6.6,0),cb=mesh(new T.CylinderGeometry(.05,.05,1,5),gry,pv,0,-.5,0),gp=G(pv);const hd=G(gp);Cy(hd,.45,.5,gry,0,.95,0);bake(hd);const cl4=[0,1,2,3].map(k=>{const c=G(gp,0,.8,0);c.rotation.y=k*Math.PI/2;const f=G(c);B(f,.16,.8,.3,dk,.75,-.25,0,.35);B(f,.75,.16,.3,dk,.4,.08,0);bake(f);return f});
      const ld=slab(g,pa[i]);ld.scale.setScalar(1.45);jm.cr.push({o,top,pv,cb,gp,cl4,ld,AN,t:i*7,at:0,sw:0,sv:0,pa:AN[0],pw:0})});
    {const wall=G(g),paint=['#9c322c','#2f6293','#41803f','#cf9220','#c9c2b4','#64508a','#2f857f','#35353d','#b0582a'].map(h=>mat(h,{roughness:.62,metalness:.35,flatShading:true})),jit=a=>(Math.random()-.5)*a;
      // columns of wrecks piled up just outside each goal line, each one a different size and shape
      for(let e=0;e<4;e++){const side=G(wall);side.rotation.y=e*Math.PI/2;for(let x=-7.4;x<7;){const k=.76+Math.random()*.36,len=4*k;let y=-5.4+Math.random()*.5;
          while(y<-.75){const c=junker(side,paint[Math.random()*paint.length|0],.25+Math.random()*(y>-2.4?.65:.4));c.scale.setScalar(k*(.93+Math.random()*.14));const h=c.userData.h*k;if(y+h>.35){c.scale.y*=Math.max(.45,(.3-y)/h)}
            c.position.set(x+len/2+jit(.5),y,16.6+jit(.45));c.rotation.set(jit(.07),jit(.2)+(Math.random()<.5?Math.PI:0),jit(.12));y+=Math.max(.42,h*.86)}x+=len*.94}}
      bake(wall)}
    {const fg=G(g),tyre=mat('#1d1b22',{roughness:.9}),wht=mat('#cfcac0',{roughness:.6}),org=mat('#a4552a',{roughness:.85,flatShading:true});jm.fg=fg;
      const at=(x,z,ry=0)=>{const q=G(fg,x,-7,z);q.rotation.y=ry;return q},ring=(q,x,y,z,flat=1)=>{const t=mesh(new T.TorusGeometry(1,.42,8,16),tyre,q,x,y,z);if(flat)t.rotation.x=Math.PI/2;return t},
        drum=(q,x,z,m,lie)=>{Cy(q,.8,2.3,m,x,lie?.8:1.15,z,lie?Math.PI/2:0);if(!lie)for(const y of[.7,1.65])Cy(q,.84,.14,gry,x,y,z)},
        heap=(q,r,n)=>{const h=mesh(new T.SphereGeometry(r,9,5,0,6.2832,0,Math.PI/2),rst,q,0,0,0);h.scale.y=.45;for(let i=0;i<n;i++){const a=i*2.4,d=r*(.15+.6*(i%5)/5),m=[gry,org,rst,pa[i%3]][i%4],y=r*.45*(1-d/r*.6);if(i%3==0){const t=mesh(new T.TorusGeometry(.55,.16,6,12),gry,q,Math.cos(a)*d,y,Math.sin(a)*d);t.rotation.set(a,a*2,0)}else if(i%3==1)B(q,2.2,.22,.3,m,Math.cos(a)*d,y,Math.sin(a)*d,a,.5);else B(q,.9,.6,.8,m,Math.cos(a)*d,y,Math.sin(a)*d,a*.3)}};
      const wreck=(x,z,ry,m,tilt)=>{const q=at(x,z,ry);q.rotation.z=tilt;const c=junker(q,m,.55+Math.random()*.4);c.scale.setScalar(1.05);return q};
      // left
      {const q=at(-20.5,10);for(let k=0;k<4;k++)ring(q,(k%2)*.18,.45+k*.78,0);const t=ring(q,1.9,1,.6,0);t.rotation.y=.7;ring(q,-1.8,.45,1.4)}
      wreck(-22.4,3,1.25,pa[1],.04);
      {const q=at(-20,-1);drum(q,0,0,pa[0]);drum(q,1.5,1.2,rst);drum(q,-.4,2.6,pa[2],1)}
      heap(at(-19.5,13.2),2.3,12);
      // right
      wreck(20.8,9,-.8,pa[0],-.05);
      heap(at(21.6,2),2.6,16);
      {const q=at(20,3.5,.4);for(let i=0;i<3;i++)B(q,1.5,2.4,1.3,wht,i*.3,.7+i*.15,i*1.5-1.5,1.35+i*.1)}
      {const q=at(21,13.5,1);for(let k=0;k<3;k++)ring(q,0,.45+k*.78,0);drum(q,2.2,.4,pa[1]);drum(q,1.4,-1.7,rst)}
      {const q=at(19.5,-4,.3);for(let i=0;i<6;i++)Cy(q,.3,5,[gry,org,rst][i%3],(i%3)*.66-.66,.3+(i>2?.55:0),0,Math.PI/2)}
      // a tin shed: ribbed walls, an open front full of spares and a sloping roof
      {const q=at(32,-3.5,Math.PI);const tin=mat('#8b8f96',{roughness:.55,metalness:.55,flatShading:true}),tin2=mat('#9a5a3a',{roughness:.8,metalness:.3,flatShading:true}),wd=mat('#6e4a30',{roughness:.9});
        B(q,.3,4.4,7,tin,-2.6,2.2,0);for(const z of[-3.5,3.5])B(q,5.4,4,.3,tin,0,2,z);for(let i=0;i<10;i++){B(q,.18,4.4,.3,tin2,-2.75,2.2,-3.1+i*.69);if(i<8)for(const z of[-3.67,3.67])B(q,.25,4,.14,tin2,-2.3+i*.66,2,z)}
        B(q,6.6,.25,8,tin2,.2,4.75,0,-.14);for(let i=0;i<11;i++)B(q,6.6,.16,.22,tin,.2,4.92,-3.7+i*.74,-.14);for(const z of[-3.4,3.4])B(q,.3,5.1,.3,wd,2.8,2.55,z);
        B(q,1,.2,4.6,wd,-1.9,1.5,0);B(q,1,.2,4.6,wd,-1.9,2.8,0);for(let i=0;i<7;i++)B(q,.6,.5,.4,[gry,org,pa[1],wht][i%4],-1.9,i<4?1.85:3.15,-1.8+(i%4)*1.2);for(let k=0;k<3;k++)ring(q,1,.45+k*.72,-2);drum(q,.9,2.2,pa[0])}
      bake(fg)}
    // the crusher: a new wreck slides in, the press comes down on it, and the flattened slab drops into the bin
    {const q=G(g,28,-7,-21);q.rotation.y=1.9;const st=G(q);B(st,9,1.2,4,gry,0,.6,0);B(st,8,.8,2.4,dk,8.4,.8,0);for(const s of[-2,2])for(const x of[-2.7,2.7])B(st,.7,6.2,.5,yel,x,3.1,s);for(const s of[-2,2])B(st,6.4,.8,.6,yel,0,6.5,s);for(const x of[-1.5,1.5]){B(st,.8,.6,4.6,yel,x,6.5,0);Cy(st,.45,1,gry,x,7.1,0)}
      B(st,3.6,2,.25,rst,-6.6,1,-1.6);B(st,3.6,2,.25,rst,-6.6,1,1.6);B(st,.25,2,3.2,rst,-8.4,1,0);B(st,.25,1.1,3.2,rst,-4.9,.55,0);B(st,3.4,.3,3,dk,-6.6,.3,0);bake(st);
      const pr=G(q);B(pr,5,.6,3.4,yel,0,.3,0);for(const x of[-1.5,1.5])Cy(pr,.28,3.4,gry,x,2.2,0);bake(pr);
      const car=G(q);B(car,4.2,1,2,pa[1],0,.6,0);B(car,2.2,.75,1.8,pa[1],-.2,1.4,0);B(car,2.24,.45,1.84,gls,-.2,1.4,0);for(const x of[-1.4,1.4])for(const z of[-1,1])Cy(car,.4,.3,dk,x,.4,z,Math.PI/2);bake(car);jm.crush={pr,car,q}}
    // the bulldozer, shoving dirt up to a heap and backing off again
    {const q=G(g,0,-7,28),b=G(q);q.scale.setScalar(1.3);for(const s of[-1.15,1.15])B(b,3.6,1.05,.7,dk,0,.55,s);B(b,3,1,1.6,yel,.1,1.35,0);B(b,1.4,1.4,1.5,yel,-.7,2.3,0);B(b,1.44,.8,1.54,gls,-.7,2.4,0);B(b,1.7,.14,1.8,yel,-.7,3.05,0);Cy(b,.12,1.1,gry,.9,2.3,.45);for(const s of[-1.2,1.2])B(b,1.6,.2,.2,gry,1.9,.7,s);bake(b);
      const bd=G(q);B(bd,.25,1.5,3.6,gry,2.7,.8,0,-.12);bake(bd);const lo=mesh(new T.SphereGeometry(1.5,8,5,0,6.2832,0,Math.PI/2),dirt,q,3.6,0,0);const hp=mesh(new T.SphereGeometry(2.6,9,5,0,6.2832,0,Math.PI/2),dirt,g,13.4,-7,28);hp.visible=false;jm.dz={q,b,bd,lo,px:-12}}
    // a burning oil drum
    {const q=G(g,-22.5,-7,7);const d=G(q);Cy(d,.75,1.9,rst,0,.95,0);Cy(d,.78,.12,gry,0,1.3,0);Cy(d,.78,.12,gry,0,.6,0);bake(d);jm.fl=[0,1,2].map(k=>mesh(new T.ConeGeometry(.42-.1*k,1.5-.35*k,7),new T.MeshBasicMaterial({color:C(['#ff6a1a','#ffa02a','#ffe27a'][k]),transparent:true,opacity:.85}),q,0,2.3,0,0));jm.fire=q}
    const tw=G(g);for(let k=0;k<2;k++){const o=mesh(new T.IcosahedronGeometry(.75-.15*k,1),new T.MeshBasicMaterial({color:C(k?'#6b4d28':'#9a7440'),wireframe:true}),tw,0,0,0,0);o.rotation.set(k,k*2,0)}tw.visible=false;jm.tum=tw}
  function junkDraw(dt){if(!jm||paused)return;jm.fg.rotation.y=rot[view]||0;const j=jm,ss=u=>{u=cl(u,0,1);return u*u*(3-2*u)};j.t+=dt;
    for(const c of j.cr){c.t+=dt;if(c.t>=14){c.t-=14;c.at=1-c.at}const t=c.t,a0=c.AN[c.at],a1=c.AN[1-c.at];
      // lower, grab, lift, swing across, lower, let go, lift, rest
      const low=t<1.6?ss(t/1.6):t<2.2?1:t<4?1-ss((t-2.2)/1.8):t<7.4?0:t<9.2?ss((t-7.4)/1.8):t<9.8?1:1-ss((t-9.8)/1.8),an=a0+(a1-a0)*ss((t-4)/3.4),hold=t>1.95&&t<9.45,open=t<1.6?1:t<1.95?1-(t-1.6)/.35:t<9.45?0:Math.min(1,(t-9.45)/.35);
      const w=dt>0?(an-c.pa)/dt:0;c.sv+=((w-c.pw)*-1.1)-(c.sw*7+c.sv*.7)*dt;c.sw=cl(c.sw+c.sv*dt,-.4,.4)*(low>.98?.9:1);c.pa=an;c.pw=w;c.top.rotation.y=an;c.pv.rotation.x=c.sw;
      const len=2.2+low*4.15;c.cb.scale.y=len-1.1;c.cb.position.y=-(len-1.1)/2;c.gp.position.y=-len;for(const f of c.cl4)f.rotation.z=.5*open;
      if(hold){c.gp.updateWorldMatrix(true,false);c.ld.position.set(0,-.95,0).applyMatrix4(c.gp.matrixWorld);c.ld.rotation.set(0,an+c.o.rotation.y,0);c.lp=1}
      else{const a=t<=1.95?a0:a1,r=c.o.rotation.y,x=10.9*Math.cos(a),z=-10.9*Math.sin(a);c.ld.position.set(c.o.position.x+x*Math.cos(r)+z*Math.sin(r),-7+.7,c.o.position.z-x*Math.sin(r)+z*Math.cos(r));c.ld.rotation.set(0,a+r,0)}}
    {const{pr,car}=j.crush,t=j.t%11,dn=t<2.4?0:t<4.6?ss((t-2.4)/2.2):t<5.2?1:1-ss((t-5.2)/1.5),top=4.6-dn*2.75;pr.position.y=top;const sq=t<4.6?Math.min(1,(top-1.2)/1.8):.36;
      car.scale.set(1+(1-sq)*.12,sq,1+(1-sq)*.15);let x=t<2.2?14*(1-ss(t/2.2)):t<7?0:-6.6*ss((t-7)/1.6),y=1.2;if(t>8.6)y=1.2-Math.min(1.1,(t-8.6)*(t-8.6)*9);car.position.set(x,y,0);car.visible=t<10.9;
      if(t>3.6&&t<4.6&&Math.random()<dt*14){const v=car.localToWorld(V.set((Math.random()-.5)*4,1,1));spark(v.x,v.y,v.z,Math.random()<.5?9:8,(Math.random()-.5)*4,1+Math.random()*3,(Math.random()-.5)*4,.4,.7,-6.9)}}
    // the bulldozer drives laps of the yard, pushing a load of dirt
    {const d=j.dz,rv=rot[view]||0,a=j.t*.085+2.6,x=26*Math.cos(a),z=22*Math.sin(a),dx=-26*Math.sin(a),dz=22*Math.cos(a);d.q.position.set(x,0,z).applyAxisAngle(V2,rv);d.q.position.y=-7;d.q.rotation.y=rv+Math.atan2(-dz,dx);
      d.b.position.y=.04*Math.sin(j.t*31);d.bd.position.y=.06*Math.sin(j.t*5);d.lo.visible=true;d.lo.scale.set(.8+.08*Math.sin(j.t*3),.55,.95);
      if(Math.random()<dt*7){const v=d.q.localToWorld(V.set(.9,3.3,.45));spark(v.x,v.y,v.z,8,(Math.random()-.5)*.4,1+Math.random(),(Math.random()-.5)*.4,1.3,.7,-6.9,-.6)}
      if(Math.random()<dt*9){const v=d.q.localToWorld(V.set(-2,.3,(Math.random()-.5)*2.4));spark(v.x,v.y,v.z,8,(Math.random()-.5),.5,(Math.random()-.5),.9,.8,-6.9,-.3)}}
    {const f=j.fire.position;j.fl.forEach((m,k)=>{m.scale.set(.85+.2*Math.sin(j.t*13+k*2),.8+.25*Math.sin(j.t*17+k*3)+.12*Math.sin(j.t*29),.85+.2*Math.cos(j.t*11+k));m.position.x=.12*Math.sin(j.t*9+k*2);m.rotation.y=j.t*2+k});
      if(Math.random()<dt*4)spark(f.x+(Math.random()-.5)*.6,-4.2,f.z+(Math.random()-.5)*.6,8,.6+Math.random()*.5,1.4,(Math.random()-.5)*.4,1.8,1.1,-6.9,-.5);if(Math.random()<dt*3)spark(f.x,-4.6,f.z,4,(Math.random()-.5)*1.5,2+Math.random()*2,(Math.random()-.5)*1.5,.8,.35,-6.9,1)
      if(Math.random()<dt*2.5)spark(-39,-.6,-2.7,8,.6+Math.random()*.4,1.1,(Math.random()-.5)*.3,2.2,1.2,-6.9,-.3)}// smoke from the office chimney
    if(j.tw<0){if(j.twN<=0){j.tw=0;j.tr=rot[view]||0;j.ts=Math.random()<.5?-1:1;j.td=Math.random()<.5?-1:1}}
    else{j.tw+=dt/6.5;const u=j.tw,p=V.set(j.ts*(20.6+.4*Math.sin(u*9)),0,j.td*(u-.5)*44-8).applyAxisAngle(V2,j.tr),h=Math.abs(Math.sin(u*21))*(.5+.5*Math.sin(u*37)**2);j.tum.visible=u<1;j.tum.position.set(p.x,-6.25+h*1.3,p.z);j.tum.rotation.set(0,j.tr,0);j.tum.children.forEach(o=>o.rotateOnWorldAxis(LKC.set(1,0,0).applyAxisAngle(V2,j.tr),j.td*dt*9));if(u>=1){j.tw=-1;j.twN=9+Math.random()*12}}}
