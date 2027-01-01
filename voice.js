// Talking to friends in a private room. Sound goes straight from browser to browser, never through the game's server;
// the server only passes on the two short notes with which two browsers find each other. It is off until a player turns
// it on, and only players who have it on are connected. net: send(to,o) and ears(on,cb) from net.js.
const ICE=[{urls:'stun:stun.l.google.com:19302'}];
export function voice({net,changed,mic=()=>navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}){
let on=false,muted=false,gen=0,mine=null,ac=null,meter=null;const all=new Map(),want=new Map();
const loud=s=>{try{ac??=new AudioContext();ac.resume();const n=ac.createAnalyser();n.fftSize=512;ac.createMediaStreamSource(s).connect(n);const d=new Uint8Array(512);return()=>{n.getByteTimeDomainData(d);let m=0;for(const v of d)m=Math.max(m,Math.abs(v-128));return m}}catch{return()=>0}};
const shut=(id,keep)=>{const q=all.get(id);if(!q)return;clearTimeout(q.tm);q.pc.onconnectionstatechange=q.pc.ontrack=null;q.pc.close();q.au?.remove();if(q.au)q.au.srcObject=null;all.delete(id);if(!keep)changed()};
// all the addresses are collected first, so one note each way is enough
const gathered=pc=>new Promise(r=>{if(pc.iceGatheringState==='complete')return r();const t=setTimeout(r,2500);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r()}})});
function make(id,sid,tries){shut(id,true);const pc=new RTCPeerConnection({iceServers:ICE}),q={pc,sid,st:'wait',tries,lv:()=>0,au:null};all.set(id,q);for(const t of mine.getTracks())pc.addTrack(t,mine);
  pc.ontrack=e=>{const a=q.au=new Audio();a.autoplay=true;a.srcObject=e.streams[0]||new MediaStream([e.track]);a.muted=!!q.hush;a.play?.().catch(()=>{});q.lv=loud(a.srcObject)};
  const bad=()=>{if(all.get(id)!==q)return;q.st='bad';changed();if(net.id<id&&tries<2&&want.has(id))setTimeout(()=>{if(all.get(id)===q&&on)offer(id,tries+1)},1500)};
  pc.onconnectionstatechange=()=>{const s=pc.connectionState;if(s==='connected'){q.st='ok';clearTimeout(q.tm);changed()}else if(s==='failed')bad()};q.tm=setTimeout(()=>{if(q.st==='wait')bad()},15000);changed();return q}
async function offer(id,tries=0){if(!on||!mine)return;const q=make(id,Math.random().toString(36).slice(2,8),tries);try{await q.pc.setLocalDescription(await q.pc.createOffer());await gathered(q.pc);if(all.get(id)===q)net.send(id,{s:q.sid,o:q.pc.localDescription.sdp})}catch{q.st='bad';changed()}}
async function heard(id,m){if(!on||!mine||!m||typeof m.s!=='string')return;const q=all.get(id);
  if(typeof m.o==='string'&&id<net.id){const q=make(id,m.s,0);try{await q.pc.setRemoteDescription({type:'offer',sdp:m.o});await q.pc.setLocalDescription(await q.pc.createAnswer());await gathered(q.pc);if(all.get(id)===q)net.send(id,{s:m.s,a:q.pc.localDescription.sdp})}catch{q.st='bad';changed()}}
  else if(typeof m.a==='string'&&q&&q.sid===m.s&&q.pc.signalingState==='have-local-offer')try{await q.pc.setRemoteDescription({type:'answer',sdp:m.a})}catch{q.st='bad';changed()}}
return{get on(){return on},get muted(){return muted},
  // what the others are told: a number that changes with every start, and whether the microphone is muted
  get tag(){return on?gen+(muted?'m':''):''},
  async start(){if(on)return;mine=await mic();on=true;muted=false;gen=Math.random()*9000+1000|0;meter=loud(mine);mine.getAudioTracks()[0].onended=()=>this.stop();net.ears(true,heard);changed();for(const id of want.keys())if(net.id<id)offer(id)},
  stop(){if(!on)return;on=false;for(const id of[...all.keys()])shut(id,true);mine?.getTracks().forEach(t=>t.stop());mine=null;net.ears(false);ac?.suspend();changed()},
  mute(v=!muted){muted=v;mine?.getAudioTracks().forEach(t=>t.enabled=!v);changed()},
  // somebody's voice was turned on, off or restarted
  peer(id,tag){const g=parseInt(tag)||0;if(!g){want.delete(id);shut(id);return}if(want.get(id)===g)return;want.set(id,g);if(on&&net.id<id)offer(id)},
  gone(id){want.delete(id);shut(id)},hush(id,v){const q=all.get(id);if(q){q.hush=v;if(q.au)q.au.muted=v}},
  state:id=>all.get(id)?.st||'',talks:id=>{const q=all.get(id);return !!q&&q.st==='ok'&&!q.hush&&q.lv()>9},loud:()=>on&&!muted&&!!meter&&meter()>9}}
