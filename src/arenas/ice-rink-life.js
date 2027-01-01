  // the ice rink's live scenery: a running ski lift with fans riding it, an abominable snowman out for a walk, and cracks that heal and open elsewhere
  let iv=null;
  function iceBuild(){if(iv){lvG.add(iv.g);return}const g=new T.Group();lvG.add(g);iv={g,t:0,ch:[],cr:[]};
    const lm=mat('#8d8a99',{roughness:.5,metalness:.5}),dk=mat('#2a2633',{roughness:.6}),vis=mat('#1b1528',{roughness:.3}),eye=lit('#7df3ff',1),red=mat('#d23b2f'),blu=mat('#2b6cd6'),yel=mat('#f5b81c'),
      tint=['#ffd23a','#3a8bff','#ff4b3e','#2fd067','#b98cff','#ff9a2e'].map(h=>mat(h,{roughness:.35}));
    const G=(p,x=0,y=0,z=0)=>{const q=new T.Group();q.position.set(x,y,z);p.add(q);return q},B=(q,w,h,d,m,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),m,q,x,y,z),Cy=(q,r,h,m,x,y,z,n=8)=>mesh(new T.CylinderGeometry(r,r,h,n),m,q,x,y,z),Sp=(q,r,m,x,y,z)=>mesh(new T.SphereGeometry(r,12,9),m,q,x,y,z);
    // the lift runs up one side of the arena: two cables, five towers and a big wheel at each end
    const lift=G(g);iv.lift=lift;const st=G(lift),X=23.6,Z0=-30,Z1=18,H=.6;
    for(let k=0;k<4;k++){const z=Z0+6+k*12;Cy(st,.3,H+7,lm,-X,(H-7)/2,z);B(st,3.4,.3,.3,lm,-X,H+.1,z)}
    for(const sd of[-1.5,1.5])B(st,.09,.09,Z1-Z0,dk,-X+sd,H,(Z0+Z1)/2);
    for(const z of[Z0,Z1]){const w=mesh(new T.TorusGeometry(1.5,.12,8,28),red,st,-X,H,z);w.rotation.x=Math.PI/2;Cy(st,.4,H+7,lm,-X,(H-7)/2,z);B(st,3,.25,.25,lm,-X,H,z)}bake(st);
    iv.L={X,Z0,Z1,H,len:2*(Z1-Z0)};
    for(let i=0;i<11;i++){const ch=G(lift),sw=G(ch),col=[red,blu,yel][i%3];Cy(sw,.06,2,dk,0,-1,0,5);B(sw,1.9,.18,.9,col,0,-2.05,0);B(sw,1.9,.9,.16,col,0,-1.65,-.42);B(sw,1.9,.08,.08,dk,0,-1.55,.45);
      // most chairs carry fans
      if(i%4!=3)for(const sx of(i%3==1?[0]:[-.47,.47])){const m=tint[(i*5+(sx>0?2:0))%6];Sp(sw,.46,m,sx,-1.52,0);B(sw,.62,.3,.14,vis,sx,-1.45,.38);B(sw,.4,.08,.04,eye,sx,-1.42,.47);Sp(sw,.09,yel,sx,-.98,0)}
      bake(sw);iv.ch.push({ch,sw,o:i/11})}
    // the abominable snowman
    const ye=G(g);iv.yeti=ye;const fur=mat('#ffffff',{roughness:1,flatShading:true}),skin=mat('#4d74ad',{roughness:.8}),horn=mat('#8a6a4a',{roughness:.7});
    const bd=G(ye);const lump=(q,r,x,y,z,sx=1,sy=1,sz=1,m=fur)=>{const o=mesh(new T.IcosahedronGeometry(r,1),m,q,x,y,z);o.scale.set(sx,sy,sz);return o};
    const torso=G(bd,0,2.5,0);lump(torso,1.35,0,0,0,.95,1.1,.95);lump(torso,1.05,.05,.75,0,1,.8,1.25);lump(torso,.6,.55,-.2,0,.6,1,1,skin);bake(torso);
    const head=G(bd,.45,4.25,0);lump(head,.82,0,0,0);lump(head,.55,.48,-.08,0,.55,.85,1,skin);for(const z of[-.22,.22]){Sp(head,.1,dk,.78,.08,z)}B(head,.1,.12,.5,dk,.78,-.3,0);for(const z of[-.14,.14]){const f=mesh(new T.ConeGeometry(.06,.16,5),fur,head,.82,-.34,z);f.rotation.x=Math.PI}
    for(const z of[-.6,.6]){const h=mesh(new T.ConeGeometry(.17,.62,7),horn,head,0,.68,z*.85);h.rotation.x=z*1.1}bake(head);
    const limb=(p,x,y,z,len,r,foot)=>{const q=G(p,x,y,z),n=G(q);lump(n,r,0,-len*.28,0,1,len*.42/r,1);lump(n,r*.92,.04,-len*.72,0,1,len*.4/r,1);if(foot)lump(n,r,.25,-len,0,1.5,.55,1.15,skin);else lump(n,r*.85,.05,-len,0,1,1,1,skin);bake(n);return q};
    iv.arm=[-1,1].map(sd=>limb(bd,.1,3.6,sd*1.4,2.4,.48,false));iv.leg=[-1,1].map(sd=>limb(ye,0,1.7,sd*.65,1.55,.55,true));iv.bd=bd;iv.head=head;ye.scale.setScalar(1.5);iv.yz=-.3;iv.yd=1;iv.stop=0;iv.nstop=6;iv.walk=0;
    // a reindeer grazing: it wanders a few steps, then drops its head to nose at the snow
    {const rd=G(g),br=mat('#8a5a36',{roughness:.9,flatShading:true}),wt=mat('#f1e6d6',{roughness:.95}),hf=mat('#2b2018',{roughness:.7}),an=mat('#d8c29a',{roughness:.8});iv.deer=rd;
      const E=(q,r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=mesh(new T.IcosahedronGeometry(r,1),m,q,x,y,z);o.scale.set(sx,sy,sz);return o},bd=G(rd);E(bd,.9,br,0,2,0,1.5,.85,.8);E(bd,.55,wt,.95,1.95,0,.9,1,.95);E(bd,.45,wt,-1.3,2.15,0,.8,1,.9);E(bd,.18,wt,-1.62,2.45,0);bake(bd);
      const nk=G(rd,1.05,2.3,0),nn=G(nk);const c=mesh(new T.CylinderGeometry(.24,.38,1.3,8),br,nn,.3,.5,0);c.rotation.z=-.55;E(nn,.4,br,.72,1.12,0,1.15,.95,.85);E(nn,.24,wt,1.13,.99,0,1.2,.85,.85);E(nn,.1,hf,1.4,1.02,0);
      for(const z of[-.24,.24]){E(nn,.07,hf,.98,1.25,z*1.15);const ear=mesh(new T.ConeGeometry(.1,.36,6),br,nn,.5,1.48,z*1.5);ear.rotation.x=z*3.2;
        const beam=(x,y,zz,l,rz,rx)=>{const o=mesh(new T.CylinderGeometry(.04,.06,l,5),an,nn,x,y,zz);o.rotation.set(rx,0,rz)};beam(.55,1.85,z*1.7,.95,.35,z*2);beam(.3,2.45,z*2.7,.75,.75,z*2.4);beam(.75,2.3,z*2.4,.55,-.6,z*1.5);beam(.2,2.75,z*3.2,.45,-.15,z*3);beam(.95,1.6,z*1.3,.5,-1.1,z)}bake(nn);
      iv.neck=nk;iv.dleg=[[.8,.42],[.8,-.42],[-.85,.42],[-.85,-.42]].map(([x,z])=>{const q=G(rd,x,1.8,z),n=G(q);const u=mesh(new T.CylinderGeometry(.17,.11,1,7),br,n,0,-.45,0),l=mesh(new T.CylinderGeometry(.1,.08,.8,7),br,n,0,-1.3,0);mesh(new T.CylinderGeometry(.11,.14,.2,7),hf,n,0,-1.72,0);bake(n);return q});
      rd.scale.setScalar(1.35);iv.dz=-5;iv.dd=1;iv.gz=0;iv.dw=0}
    // cracks in the ice: a few decal shapes, each one fading in somewhere, lasting a while, then healing
    // each shape is a list of strokes: [width, x, y, x, y, ...]
    const SH=[
      [[5,20,150,52,138,70,152,104,128,132,134,160,108,188,116,236,92]],// one crooked line
      [[5,128,132,112,104,118,78,96,52,100,22],[5,128,132,156,144,170,172,200,182,214,214],[5,128,132,104,150,70,152,52,176,24,180]],// a three-way fork
      [[4.5,24,74,62,96,100,104,138,128,168,158,196,170,232,204],[2,62,96,70,66],[2,100,104,88,138,94,158],[2,138,128,166,112,176,88],[2,168,158,150,188],[2,196,170,226,156]],// a long split with twigs
      [[6,58,30,132,92,92,118,176,166,144,184,204,232],[2.5,92,118,44,142,34,168]],// a lightning zigzag
      [[4.5,44,186,48,146,68,108,98,80,136,68,174,76,208,100],[2,98,80,92,54,104,38],[2,174,76,196,52]]];// a curved split
    const tex=SH.map(sh=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.lineCap=x.lineJoin='round';
      for(const[col,add,off]of[['rgba(62,128,178,.75)',2.6,2],['rgba(255,255,255,1)',0,0]]){x.strokeStyle=col;for(const[w,...p]of sh){x.lineWidth=w+add;x.beginPath();x.moveTo(p[0]+off,p[1]+off);for(let k=2;k<p.length;k+=2)x.lineTo(p[k]+off,p[k+1]+off);x.stroke()}}
      const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t});
    iv.tex=tex;for(let i=0;i<4;i++){const q=mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex[i],transparent:true,opacity:0,depthWrite:false}),g,0,.028,0,0);q.rotation.x=-Math.PI/2;const c={q,t:-i*.5,dur:0,k:i};iv.cr.push(c);crackMove(c,i)}}
  // a new spot for a crack, clear of the other cracks
  function crackMove(c,i){let x=0,z=0;for(let k=0;k<20;k++){x=rnd(-6,6);z=rnd(-6,6);if(iv.cr.every(o=>o===c||Math.hypot(o.q.position.x-x,o.q.position.z-z)>3.2))break}c.q.position.set(x,.028+i*.0004,z);c.q.rotation.z=rnd(0,6.28);const sc2=rnd(3.2,4.8);c.q.scale.set(sc2,sc2,1);const free=iv.tex.map((_,k)=>k).filter(k=>iv.cr.every(o=>o.k!==k));c.k=free[Math.random()*free.length|0];c.q.material.map=iv.tex[c.k];c.dur=rnd(6,11)}
  function iceDraw(dt){if(!iv||paused)return;const v=iv,rv=rot[view]||0;v.t+=dt;const t=v.t;
    v.cr.forEach((c,i)=>{c.t+=dt;if(c.t>c.dur){c.t=-rnd(.3,1.5);crackMove(c,i)}const u=c.t;c.q.material.opacity=u<0?0:Math.min(1,u/.35,(c.dur-u)/1.4)*.85;c.q.visible=c.q.material.opacity>.01});
    // the lift and the snowman sit to the side of whichever way this screen looks
    v.lift.rotation.y=rv;{const{X,Z0,Z1,H}=v.L,half=Z1-Z0,W=1.5,arc=Math.PI*W,len=2*(half+arc);v.ch.forEach((c,i)=>{let d=(c.o*len+t*2.4)%len,x,z,h;/* up one cable, round the far wheel, back down the other and round the near one, always facing the way it goes */if(d<half){x=-X-W;z=Z1-d;h=Math.PI}else if((d-=half)<arc){const a=d/W;x=-X-W*Math.cos(a);z=Z0-W*Math.sin(a);h=Math.atan2(Math.sin(a),-Math.cos(a))}else if((d-=arc)<half){x=-X+W;z=Z0+d;h=0}else{const a=(d-half)/W;x=-X+W*Math.cos(a);z=Z1+W*Math.sin(a);h=Math.atan2(-Math.sin(a),Math.cos(a))}c.ch.position.set(x,H,z);c.ch.rotation.y=h;c.sw.rotation.z=.07*Math.sin(t*1.7+i*2);c.sw.rotation.x=.05*Math.sin(t*1.3+i)})}
    {v.nstop-=dt;if(v.nstop<=0&&v.stop<=0){v.stop=3;v.nstop=rnd(9,15)}const stop=v.stop>0;if(stop)v.stop-=dt;else{v.walk+=dt;v.yz+=v.yd*.062*dt;if(v.yz>.45)v.yd=-1;if(v.yz<-.75)v.yd=1}
      // it paces an open arc between the arena and the tree line
      const a=v.yz,p=V.set(24*Math.cos(a),-7,24*Math.sin(a)).applyAxisAngle(V2,rv);v.yeti.position.copy(p);
      // it turns to face the rink while it stops, and faces where it walks otherwise
      const face=rv+(stop?Math.atan2(Math.sin(a),-Math.cos(a)):Math.atan2(-Math.cos(a)*v.yd,-Math.sin(a)*v.yd));let d=face-v.yeti.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));v.yeti.rotation.y+=d*Math.min(1,dt*4);
      const w=v.walk*3.4,sw=stop?0:1;v.leg.forEach((l,i)=>{l.rotation.z=sw*.55*Math.sin(w+i*Math.PI);l.position.y=1.7+sw*.22*Math.max(0,Math.cos(w+i*Math.PI))});
      v.bd.position.y=sw*.16*Math.abs(Math.cos(w));v.bd.rotation.x=sw*.09*Math.sin(w);
      // while stopped it beats its chest, then throws both arms up and roars
      const u=3-v.stop,beat=stop&&u>.3&&u<1.5,roar=stop&&u>1.7&&u<2.8?Math.sin((u-1.7)/1.1*Math.PI):0;
      v.arm.forEach((a,i)=>{const sd=i?1:-1;a.rotation.z=beat?.95+.35*Math.sin(u*22+i*Math.PI):stop?roar*2.7:-.6*Math.sin(w+i*Math.PI);a.rotation.x=beat?sd*.35:-sd*(.12+.35*roar)});
      v.head.rotation.z=roar*.45;
      {if(v.gz>0)v.gz-=dt;else{v.dw+=dt;v.dz+=v.dd*.9*dt;if(v.dz>6)v.dd=-1;if(v.dz<-9)v.dd=1;if(Math.random()<dt*.22)v.gz=rnd(3,5)}
        const graze=v.gz>.5,rd=v.deer;rd.position.set(31,-7,v.dz).applyAxisAngle(V2,rv);rd.rotation.y=rv+(v.dd>0?-Math.PI/2:Math.PI/2);v.neck.rotation.z+=((graze?-1.75+.07*Math.sin(t*7):.05*Math.sin(t*1.3))-v.neck.rotation.z)*Math.min(1,dt*4);
        const m=v.gz>0?0:1;v.dleg.forEach((l,i)=>l.rotation.z=m*.4*Math.sin(v.dw*4+[0,Math.PI,Math.PI,0][i]))}
      if(!stop&&Math.abs(Math.cos(w))>.97&&Math.random()<.35)spark(p.x+rnd(-.5,.5),-6.8,p.z+rnd(-.5,.5),-1,rnd(-1,1),rnd(.6,1.6),rnd(-1,1),.6,.7,-6.9,6)}}
