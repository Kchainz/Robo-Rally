  // a junkyard tire: when its spot changes it shrinks away with a pop, then a new one tumbles out of the sky, lands on its edge, bounces, rolls,
  // tips over and rocks itself flat. The whole drop is one continuous path that ends on the spot, and the tire's lowest edge always sets its height, so nothing snaps
  const TQ=[0,1,2].map(()=>new T.Quaternion()),TX=new T.Vector3(1,0,0),TC=new T.Vector3(),TR=BUMP-.34,TT=.34;
  function tireFall(q,m,i,dt){if(paused)dt=0;if(S.ph=='count'){q.fall=null;q.tx=m[0];q.tz=m[1];q.position.set(m[0],0,m[1]);q.quaternion.identity();q.scale.setScalar(1);return}if(q.tx==null){q.tx=m[0];q.tz=m[1];q.position.set(m[0],0,m[1])}
    if(Math.hypot(m[0]-q.tx,m[1]-q.tz)>.05&&!q.fall){q.ox=q.tx;q.oz=q.tz;q.tx=m[0];q.tz=m[1];
      // come in along a line whose first landing is clear of the walls and of the other tire
      let a=0;for(let k=0;k<30;k++){a=Math.random()*6.283;const x=q.tx-Math.cos(a)*2.6,z=q.tz-Math.sin(a)*2.6;if(Math.max(Math.abs(x),Math.abs(z))<6.2&&L_far(x,z,i))break}
      const b=.7+Math.random()*.12;q.fall={t:0,a,b,b2:b*.45,spin:(Math.random()<.5?-1:1)*(4.5+Math.random()*3),side:Math.random()<.5?1:-1,n:0,popped:0}}
    const f=q.fall;if(!f)return;f.t+=dt;
    if(f.t<.22){q.scale.setScalar(Math.max(.01,1-f.t/.22));return}
    if(!f.popped){f.popped=1;gfx_puff(q.ox,q.oz);tirePop();tireWhistle(i*.08);q.scale.setScalar(1)}
    const t=f.t-.22,g=32,H=14,t1=Math.sqrt(2*H/g),t2=t1+f.b,t3=t2+f.b2,t4=t3+.55,hop=(u,T)=>.5*g*u*(T-u),mix=(a,b,u)=>a+(b-a)*u,E=Math.PI/2;
    let h=0,go=0,th=0;// clearance under the tire, distance left to its spot, tilt (0 flat, a quarter turn is up on its edge)
    if(t<t1){h=H-.5*g*t*t;go=mix(4.6,2.6,t/t1);th=mix(E*.55+f.spin,E*.55,t/t1)}
    else if(t<t2){const u=t-t1;h=hop(u,f.b);go=mix(2.6,1.15,u/f.b);th=mix(E*.55,E*.86,u/f.b)}
    else if(t<t3){const u=t-t2;h=hop(u,f.b2);go=mix(1.15,.5,u/f.b2);th=mix(E*.86,E*.97,u/f.b2)}
    else if(t<t4){const u=(t-t3)/.55;go=.5*(1-u)*(1-u);th=E*.97*(1-u*u*u)}// rolls the last bit on its edge while gravity tips it over, faster and faster
    else{const u=t-t4;th=-.34*Math.exp(-3.4*u)*Math.sin(u*(11+u*7))*Math.min(1,Math.max(0,(1.5-u)/.3))}// slaps down and rocks from side to side, quicker and lower, like a dropped coin
    const roll=-(4.6-go)/BUMP;TQ[0].setFromAxisAngle(V2,-f.a);TQ[1].setFromAxisAngle(TX,th*f.side);TQ[2].setFromAxisAngle(V2,roll*f.side);
    q.quaternion.copy(TQ[0]).multiply(TQ[1]).multiply(TQ[2]);
    const cy=h+TR*Math.abs(Math.sin(th))+TT+.02;TC.set(0,.36,0).applyQuaternion(q.quaternion);
    q.position.set(q.tx-Math.cos(f.a)*go-TC.x,cy-TC.y,q.tz-Math.sin(f.a)*go-TC.z);
    const hits=[[t1,1],[t2,.5],[t3,.22],[t4,.42],[t4+.27,.16],[t4+.5,.08]];// one thud for each time rubber meets the floor
    while(f.n<hits.length&&t>=hits[f.n][0]){const v=hits[f.n++][1];tireThud(v);if(v>.2){for(let k=0;k<4+v*8;k++){const a=Math.random()*6.3,w=1+Math.random()*3*v;spark(q.tx-Math.cos(f.a)*go,.15,q.tz-Math.sin(f.a)*go,8,w*Math.cos(a),.5+Math.random(),w*Math.sin(a),.5+Math.random()*.4,.6+Math.random()*.4,.1,-1)}shake=Math.max(shake,.12*v)}}
    if(t>t4+1.5)q.fall=null}
  const L_far=(x,z,i)=>S.L.bm.every((o,k)=>k==i||Math.hypot(x-o[0],z-o[1])>2.2);
  const gfx_puff=(x,z)=>{for(let k=0;k<14;k++){const a=Math.random()*6.3,w=1+Math.random()*3;spark(x,.5,z,8,w*Math.cos(a),1+Math.random()*2,w*Math.sin(a),.6+Math.random()*.4,.9+Math.random()*.5,.1,-1)}};
