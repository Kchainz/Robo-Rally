/* ---------- rules and physics (no drawing, plain JSON state) ---------- */
const R=9.765,G=7.62,AMAX=1.22,BR=.66,PL=8.82,PH=2.94,PV=25.14,SG=[1,-1,1,-1];
const cl=(v,a,b)=>v<a?a:v>b?b:v;
// every number worth setting by feel, in one place. The test build's tuning panel (tools/tune-panel.js) changes these while you play; the released game just uses them as they are.
// w + a power-up's bit: how often it turns up against the others. s + a suitcase surprise's number: how many of it go in each shuffled set (s0 is an empty case). v_ and t_: a recording's volume and timing
const TN={ball:1,smash:1,ramp:1.1,curve:1,corner:1.1,swing:.32,rally:.15,react:.35,far:.44,fire:1.2,gold:22,
  rob:1.05,width:1,perf:.07,chg:.8,cpu:.9,
  capGap:9,capStay:13,w4:1,w8:1,w16:1,w64:1,w128:1,w256:1,w1024:1,w2048:1,wideT:9,boostT:9,boostV:1.3,shieldT:10,freezeT:2,shrinkT:9,bombN:10,bombStun:4,
  lugGap:5,crGap:5,s1:1,s2:1,s5:1,s6:1,s7:1,s0:7,s3:1,s4:1,s8:1,catT:6,mistT:6,dryT:7,dryF:1.1,bowlV:5.2,bowlStun:2,boomStun:3.5,
  grip:1,snapG:40,snapT:4,blzG:35,canG:10,sbV:14.95,sbStun:1,tireG:20,magG:20,magT:4,magF:1.1,flipG:15,belt:1.2,
  vSong:1,vMenu:1,vJing:1,vCount:1,vAnn:.75,vLead:1,vHeart:1,vHit:1,vSmash:1,vPerf:1,vBounce:1.05,vDrop:1,vGoal:1.05,vVox:1.2,vFire:1,vDash:1,vPow:1,v_goldboom:.9,v_sfxexpl:.85,v_sfxray:.95,
  v_sfxmeow:.95,v_sfxswipe:1,v_sfxcloth:1,v_sfxbrolly:1,v_sfxbeep:1,v_sfxboom:1,v_sfxdryer:1,vBowl:1,vMist:1,vPants:1,v_sfxcannon:1,v_sfxblizzard:1,vMag:1,v_magrel:1,vTire:1.1,
  t_voice:0,t_ann:0,t_goldboom:0,t_sfxexpl:0,t_sfxray:0,t_sfxbrolly:0,t_sfxcloth:0,t_sfxmeow:0,t_sfxswipe:0,t_sfxboom:0,t_sfxcannon:0,t_magrel:0};
const wpick=a=>{let t=0;for(const k of a)t+=TN['w'+k];let q=Math.random()*t;for(const k of a)if((q-=TN['w'+k])<0)return k;return a[a.length-1]};
