// Counts visits with GoatCounter (goatcounter.com), without cookies. One small request is sent for the visit, and one the
// first time something is tried (bicycle, speedboat and so on). Room codes, nicknames, chat and places are never sent.
// Open the site once with ?nocount to leave this browser out of the count, and with ?count to put it back.
const SITE='https://nits3d.goatcounter.com/count',HOST='jayinnovates.github.io',Q=new URLSearchParams(location.search),KEY='nits_nocount';
let off=false;try{if(Q.has('nocount'))localStorage.setItem(KEY,'1');if(Q.has('count'))localStorage.removeItem(KEY);off=localStorage.getItem(KEY)==='1'}catch{}
const live=location.hostname===HOST&&!off&&!Q.has('film')&&parent===window,log=[],sent=new Set();
function send(path,title,event){if(sent.has(path))return;sent.add(path);const d=new URLSearchParams({p:path,t:title,s:screen.width,rnd:Math.random().toString(36).slice(2,7)});if(event)d.set('e','true');else{if(document.referrer)d.set('r',document.referrer);if(Q.get('ref'))d.set('q','?ref='+encodeURIComponent(Q.get('ref').slice(0,30)))}if(navigator.webdriver)d.set('b','153');
  const u=SITE+'?'+d;log.push(u);if(!live)return;try{if(!navigator.sendBeacon?.(u))new Image().src=u}catch{}}
send(location.pathname,'NIT Silchar 3D World',false);
const W=()=>window.W3,P=()=>W().X.play,SEE=[['walk','Walked on foot',()=>W().s.walk],['bicycle','Rode the bicycle',()=>W().bk.b.on&&!P().C.on],['speedboat','Drove the speedboat',()=>W().bo.b.on],['hornbill','Flew the hornbill',()=>W().bi.b.on],
  ['level','Started a cycling level',()=>!!P().run()&&!P().C.on],['night-mission','Started a night mission',()=>P().C.on],['multiplayer','Joined a room',()=>P().FN.net.on],['two-or-more','Met another player',()=>P().FN.net.on&&P().FN.peers.size>0],['chhath-puja','Opened Chhath Puja',()=>P().CP.on]];
// the game is looked at every two seconds; nothing in the game itself is changed
setInterval(()=>{if(!W()?.X?.play)return;send('game-loaded','The campus finished loading',true);for(const[k,t,f]of SEE)if(!sent.has(k))try{if(f())send(k,t,true)}catch{}},2000);
window.VISITS={live,log};
