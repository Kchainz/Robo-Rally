function leave(){const n=net;net=null;document.body.classList.remove('ctl');$('card').hidden=$('chip').hidden=true;fitCard();if(/^#join-/.test(location.hash))try{history.replaceState(null,'',location.pathname+location.search)}catch(e){location.hash=''}if(n){n.r.leave().catch(()=>{});if(room)room.presence({open:null}).catch(()=>{})}menu()}

