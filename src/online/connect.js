/* ---------- online: the host's page runs the match, others send their barrier ---------- */
// bump on every update, so each copy shows which build it is
const VERSION='1.111';$('ver').textContent='Version '+VERSION;
let room=null,net=null;
// away from claude.ai (GitHub Pages or any other web host) there's no shared room service, so matches connect browser to browser
// with PeerJS. The first page to open a match code becomes its hub. Everyone else connects to it, and the hub passes each
// player's presence on to the others, so the rest of the game sees the same kind of room it gets on claude.ai.
// There is no public list of open matches this way: friends join with the code or the QR code.
const PJ='robo-rally-kc-';
// direct links are found with public STUN servers; when a network blocks direct links, the game relays through Kyle's Metered TURN account (20 GB free a month)
const TURN=[{urls:'stun:stun.relay.metered.ca:80'},{urls:['turn:global.relay.metered.ca:80','turn:global.relay.metered.ca:80?transport=tcp','turn:global.relay.metered.ca:443','turns:global.relay.metered.ca:443?transport=tcp'],username:'71393463260b6f3ff29351e8',credential:'Co0Ip8iohjgPmHc5'}];
function peerRoom(){const opts=window.__peerOpts||{debug:0,config:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},{urls:'stun:stun.cloudflare.com:3478'},...TURN]}};
  const join=(name,stage=()=>{})=>new Promise((res,rej)=>{const map=new Map,cbs=[],fails=[],conns=new Map;let me=null,hub=false,toHub=null,dead=false,mine={},peer,done=false;
    const ok=v=>{if(!done){done=true;res(v)}},no=e=>{if(!done){done=true;dead=true;try{peer&&peer.destroy()}catch(x){}rej(e)}};
    const view=()=>[...map.entries()].map(([id,p])=>({peer:id,sameTab:id==me,kind:'viewer',presence:p}));
    const fire=(left=[])=>{const ps=view();for(const f of cbs)try{f({peers:ps,left})}catch(e){console.error(e)}};
    const fail=()=>{if(dead)return;dead=true;for(const f of fails)try{f()}catch(e){}};
    const merge=(o,p)=>{const q={...(p||{})};for(const k in o){if(o[k]===null)delete q[k];else q[k]=o[k]}return q};
    const bcast=(m,skip)=>{for(const[id,c]of conns)if(id!=skip&&c.open)try{c.send(m)}catch(e){}};
    const api={presence:o=>{mine=merge(o,mine);if(me)map.set(me,mine);if(hub)bcast({t:'p',id:me,p:mine});else if(toHub&&toHub.open)try{toHub.send({t:'set',o})}catch(e){}return Promise.resolve()},
      onPeers:(f,g)=>{cbs.push(f);if(g)fails.push(g)},peers:view,leave:()=>{dead=true;try{peer.destroy()}catch(e){}return Promise.resolve()}};
    const asHub=()=>{peer=new Peer(PJ+name,opts);
      peer.on('open',id=>{me=id;hub=true;map.set(me,mine);ok(api)});
      peer.on('connection',c=>{c.on('open',()=>{conns.set(c.peer,c);if(!map.has(c.peer))map.set(c.peer,{});try{c.send({t:'all',peers:[...map.entries()]})}catch(e){}bcast({t:'p',id:c.peer,p:map.get(c.peer)},c.peer);fire()});
        c.on('data',m=>{if(m&&m.t=='set'&&conns.has(c.peer)){const p=merge(m.o||{},map.get(c.peer));map.set(c.peer,p);bcast({t:'p',id:c.peer,p});fire()}});
        const gone=()=>{if(!conns.has(c.peer))return;conns.delete(c.peer);const p=map.get(c.peer);map.delete(c.peer);bcast({t:'bye',id:c.peer});fire([{peer:c.peer,presence:p}])};
        c.on('close',gone);c.on('error',gone)});
      peer.on('error',e=>{if(!me&&e.type=='unavailable-id'){try{peer.destroy()}catch(x){}asClient()}else if(!me)no(new Error('Couldn’t reach the match server. Check your internet connection and try again.'))});
      peer.on('disconnected',()=>{if(!dead)try{peer.reconnect()}catch(e){}})};
    const asClient=()=>{peer=new Peer(opts);
      peer.on('open',id=>{me=id;map.set(me,mine);stage('Found the match. Linking to the host…');toHub=peer.connect(PJ+name,{reliable:true});
        toHub.on('open',()=>{try{toHub.send({t:'set',o:mine})}catch(e){}ok(api)});
        toHub.on('data',m=>{if(!m)return;if(m.t=='all'){map.clear();for(const[id,p]of m.peers)map.set(id,p);map.set(me,mine);fire()}else if(m.t=='p'){if(m.id!=me)map.set(m.id,m.p);fire()}else if(m.t=='bye'){const p=map.get(m.id);map.delete(m.id);fire([{peer:m.id,presence:p}])}});
        toHub.on('close',fail);toHub.on('error',fail);setTimeout(()=>no(new Error('Found the match, but couldn’t link to the host. Some Wi-Fi networks block devices from connecting to each other.')),15000)});
      peer.on('error',e=>{if(!done)no(new Error(e.type=='peer-unavailable'?'No match found with that code.':'Couldn’t reach the match server. Check your internet connection and try again.'))})};
    asHub()});
  return{presence:()=>Promise.resolve(),onPeers:()=>{},peers:()=>[],join,p2p:true}}
