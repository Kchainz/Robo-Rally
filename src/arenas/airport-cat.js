  // the cat: one smooth skin per part, with a ginger tabby coat painted onto the vertices
  function catParts(g,o){const fur=new T.MeshStandardMaterial({vertexColors:true,roughness:.92}),O=C('#d67a24'),D=C('#7c3a0e'),W=C('#f7e9cf'),bk=mat('#140f16'),pk=mat('#e8838f',{roughness:.6}),cr=mat('#f7e9cf',{roughness:.9}),wk=mat('#fffdf6',{roughness:.5}),
      sm=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)},
      paint=(geo,fn)=>{const p=geo.attributes.position,n=geo.attributes.normal,col=new Float32Array(p.count*3),c=new T.Color();for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),[dk,wh]=fn(x,y,z,n.getY(i),n.getX(i)),grain=1+.09*Math.sin(x*97+y*61)*Math.sin(z*83+y*47);c.copy(O).lerp(D,dk).lerp(W,wh).multiplyScalar(grain);col.set([c.r,c.g,c.b],i*3)}geo.setAttribute('color',new T.BufferAttribute(col,3));return geo},
      // pts: [x,y,height radius,width radius] along a path in the x-y plane
      loft=(pts,fn,par,N=44,S=28)=>{const cv=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],p[1],0))),v=[],ix=[],m=pts.length-1;for(let i=0;i<=N;i++){const t=i/N,p=cv.getPoint(t),d=cv.getTangent(t),k=Math.min(m-1,t*m|0),f=t*m-k,r=pts[k][2]+(pts[k+1][2]-pts[k][2])*f,w=pts[k][3]+(pts[k+1][3]-pts[k][3])*f;
          for(let j=0;j<S;j++){const a=j/S*6.2832,c=Math.cos(a)*r;v.push(p.x-d.y*c,p.y+d.x*c,Math.sin(a)*w)}}
        for(let i=0;i<N;i++)for(let j=0;j<S;j++){const a=i*S+j,b=i*S+(j+1)%S;ix.push(a,b,a+S,b,b+S,a+S)}
        for(const[s,flip]of[[0,0],[N,1]]){const c=v.length/3,p=cv.getPoint(s/N);v.push(p.x,p.y,0);for(let j=0;j<S;j++){const a=s*S+j,b=s*S+(j+1)%S;ix.push(c,flip?a:b,flip?b:a)}}
        const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(ix);geo.computeVertexNormals();return mesh(paint(geo,fn),fur,par,0,0,0)};
    const bd=o.bd=new T.Group();g.add(bd);
    // body: rump, haunches, a tucked waist, deep chest and neck
    loft([[-.9,.9,.04,.04],[-.78,.87,.26,.21],[-.54,.85,.36,.29],[-.2,.82,.29,.23],[.12,.81,.31,.26],[.42,.83,.37,.29],[.64,.9,.31,.25],[.82,1.05,.22,.2],[1,1.17,.16,.17]],(x,y,z,ny,nx)=>{
      const wh=Math.max(sm(.35,.75,-ny)*sm(-.6,-.3,x),sm(.45,.8,x)*sm(-.15,.45,nx-ny*.8));
      return[Math.max(sm(.25,.75,Math.sin(x*19+1.7*Math.sin(y*8+z*6)))*sm(-.5,0,ny),sm(.86,.97,ny))*(x>.75?.5:1),wh]},bd,64,36);
    const hd=o.hd=new T.Group();hd.position.set(1.06,1.27,0);bd.add(hd);
    {const geo=new T.SphereGeometry(.29,40,30);geo.scale(1,.9,1.08);mesh(paint(geo,(x,y,z,ny,nx)=>{const az=Math.abs(z),
      brow=y>.1?sm(.3,.8,Math.cos(az*62))*sm(.1,.16,y)*(x>-.05?1:.6):0,cheek=x>0&&az>.17&&y<.06?sm(.5,.85,Math.sin(y*75+az*22))*.8:0,
      muzzle=sm(.08,.18,x)*sm(.0,-.08,y),ring=sm(.045,.02,Math.abs(Math.hypot(y-.045,az-.115)-.085))*sm(.18,.23,x);return[Math.max(brow,cheek),Math.max(muzzle,ring)]}),fur,hd,0,0,0)}
    for(const s of[-1,1]){
      // cheek ruff, muzzle pad, ear, eye with a slit pupil, and whiskers
      mesh(new T.SphereGeometry(.12,16,12),mat('#d67a24',{roughness:.92}),hd,.04,-.09,s*.21).scale.set(.9,.8,.9);
      mesh(new T.SphereGeometry(.085,16,12),cr,hd,.25,-.085,s*.06).scale.set(.9,.8,1);
      const ear=new T.Group();ear.position.set(-.02,.22,s*.17);ear.rotation.set(s*.34,0,0);hd.add(ear);
      {const geo=new T.ConeGeometry(.13,.27,20);geo.scale(.55,1,1);mesh(paint(geo,(x,y)=>[sm(.04,.12,y),0]),fur,ear,0,.1,0)}
      const inr=mesh(new T.ConeGeometry(.08,.19,16),pk,ear,.05,.08,0,0);inr.scale.set(.35,1,1);
      const eye=new T.Group();eye.position.set(.255,.045,s*.115);eye.rotation.set(s*-.16,s*-.38,0);hd.add(eye);
      mesh(new T.SphereGeometry(.059,18,14),lit('#c7d93c',.3),eye,0,0,0,0).scale.set(.5,.82,1.05);
      mesh(new T.SphereGeometry(.044,12,10),bk,eye,.023,0,0,0).scale.set(.35,1.05,.3);
      mesh(new T.SphereGeometry(.012,8,6),lit('#ffffff',1),eye,.038,.019,.014,0);
      for(let i=0;i<3;i++){const h=new T.Group();h.position.set(.29,-.07-i*.025,s*.1);h.rotation.set(0,s*(-1.25+i*.08),.16-i*.2);hd.add(h);const w=mesh(new T.CylinderGeometry(.002,.006,.38,5),wk,h,.19,0,0,0);w.rotation.z=-Math.PI/2}}
    mesh(new T.SphereGeometry(.045,12,10),pk,hd,.325,-.035,0,0).scale.set(.6,.65,1.05);
    mesh(new T.SphereGeometry(.06,12,10),cr,hd,.23,-.15,0).scale.set(1,.7,1.1);
    mesh(new T.BoxGeometry(.012,.055,.01),bk,hd,.335,-.082,0,0);
    // legs: slim forelegs, muscled hind legs with a backward hock, white paws with toes
    o.lg=[[.5,-.19,0],[.5,.19,0],[-.56,-.21,1],[-.56,.21,1]].map(([x,z,hind])=>{const l=new T.Group();l.position.set(x,.72,z);bd.add(l);
      const coat=(px,y)=>[sm(.3,.8,Math.sin(y*34+px*9))*sm(-.52,-.4,y)*sm(.12,-.08,y),sm(-.46,-.54,y)];
      loft(hind?[[-.02,.14,.14,.09],[.06,-.06,.19,.12],[.06,-.25,.1,.08],[-.1,-.42,.065,.062],[-.06,-.56,.055,.06],[-.02,-.64,.05,.06]]:[[0,.13,.13,.09],[0,-.08,.11,.095],[.01,-.28,.075,.072],[.02,-.46,.06,.062],[.05,-.62,.055,.062]],coat,l,32,18);
      const px=hind?.02:.09;mesh(new T.SphereGeometry(.085,16,10),cr,l,px,-.645,0).scale.set(1.35,.75,1.05);for(const t of[-.05,0,.05])mesh(new T.SphereGeometry(.033,8,6),cr,l,px+.095,-.665,t);return l});
    // a long ringed tail held up in a curl
    const tl=o.tl=new T.Group();tl.position.set(-.82,.93,0);bd.add(tl);
    loft([[0,0,.1,.1],[-.28,.03,.095,.095],[-.52,.2,.09,.09],[-.63,.48,.088,.088],[-.6,.76,.082,.082],[-.47,.96,.07,.07],[-.36,1.02,.025,.025]],(x,y)=>{const s=Math.hypot(x,y*1.2);return[Math.max(sm(.25,.7,Math.sin(s*24)),sm(.86,.96,y)),0]},tl,60,16);
    g.scale.setScalar(1.35)}
