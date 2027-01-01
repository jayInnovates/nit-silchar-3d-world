// Playing together: rooms of players who send each other their place on the campus.
// Nothing is kept: a player's entry, with their last chat line in it, disappears when they leave.
// CONF is the public address of the game's own Firebase project (Realtime Database, free plan). It is not a password: the
// database rules decide what anybody may read or write. While it is null, playing together works only between windows of one browser.
export const CONF={apiKey:'AIzaSyB9EjCDzI_zvyAQeszSjWOIoNE-QzLLZ18',databaseURL:'https://campus-3d-game-default-rtdb.asia-southeast1.firebasedatabase.app',projectId:'campus-3d-game',appId:'1:411585256931:web:aaba6fcead345280d314d6'};
const V='https://www.gstatic.com/firebasejs/12.8.0/firebase-',AL='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const CAP={room:8,open:12},OPENS=8;
export const newCode=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(v=>AL[v%AL.length]).join('');
export const tidy=c=>{const t=String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');return t.length===6&&[...t].every(q=>AL.includes(q))?t:''};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),within=(p,ms,e)=>Promise.race([p,wait(ms).then(()=>{throw new Error(e)})]);
const tabId=()=>Math.random().toString(36).slice(2,8);

// ---------- between windows of the same browser ----------
export function local(){let c=null,me=null,id=tabId()+tabId(),ear=null,seen=new Map(),hb=0,bye=null;const post=o=>c?.postMessage({id,...o});
  const count=room=>new Promise(r=>{const q=new BroadcastChannel('nits-'+room),s=new Set();q.onmessage=({data:m})=>{if(m?.p)s.add(m.id)};q.postMessage({id:'?',ask:1});setTimeout(()=>{q.close();r(s.size)},260)});
  return{kind:'local',get id(){return id},now:()=>Date.now(),count,
    async open(room,p,h){me={...p,t:Date.now()};c=new BroadcastChannel('nits-'+room);c.onmessage=({data:m})=>{if(!m||m.id===id)return;if(m.ask){post({p:me});return}if(m.to){if(m.to===id)ear?.(m.id,m.o);return}if(m.bye){seen.delete(m.id);h.gone(m.id);return}if(m.p){const f=!seen.has(m.id);seen.set(m.id,Date.now());h.hear(m.id,m.p);if(f)post({p:me})}};post({ask:1});post({p:me});hb=setInterval(()=>{post({p:me});for(const[k,t]of seen)if(Date.now()-t>70000){seen.delete(k);h.gone(k)}},2500);bye=()=>post({bye:1});addEventListener('pagehide',bye);await wait(300);return me.t},
    patch(o){if(!me)return;Object.assign(me,o);post({p:me})},
    send(to,o){post({to,o})},ears(on,f){ear=on?f:null},
    async close(){clearInterval(hb);post({bye:1});if(bye)removeEventListener('pagehide',bye);await wait(0);c?.close();c=me=ear=null;seen.clear()}}}

// ---------- over the internet, with Firebase; the library is fetched only when somebody joins a room ----------
export async function fire(conf,sdk){const[A,U,D]=sdk||await Promise.all(['app','auth','database'].map(n=>import(V+n+'.js')));
  const app=A.initializeApp(conf),au=U.getAuth(app),db=D.getDatabase(app);let off=0,live=false,me=null,spot=null,stop=[],up=[],uid='',rm='',ear=null;const tab=tabId();
  D.onValue(D.ref(db,'.info/serverTimeOffset'),s=>{off=+s.val()||0});
  // every time the line comes back, put the entry back too: the server removed it when the line dropped
  D.onValue(D.ref(db,'.info/connected'),async s=>{live=!!s.val();if(live){for(const f of up.splice(0))f();if(spot&&me)try{await D.onDisconnect(spot).remove();await D.set(spot,me)}catch{}}});
  const ready=()=>live?Promise.resolve():new Promise(r=>up.push(r)),at=r=>D.ref(db,`rooms/${r}/p`),id=()=>uid+'_'+tab;
  const begin=async()=>{D.goOnline(db);if(!uid)uid=(await within(U.signInAnonymously(au),15000,'net')).user.uid;await within(ready(),15000,'net')};
  return{kind:'fire',get id(){return id()},now:()=>Date.now()+off,
    async count(room){await begin();const s=await within(D.get(at(room)),12000,'net');return s.size},
    async open(room,p,h){await begin();const s=D.ref(db,`rooms/${room}/p/${id()}`),t=D.serverTimestamp();await D.onDisconnect(s).remove();me={...p,t};spot=s;rm=room;
      await within(D.set(s,me),12000,'net');const q=(await D.get(s)).val();me.t=q.t;const f=c=>{if(c.key!==id())h.hear(c.key,c.val())};
      stop=[D.onChildAdded(at(room),f),D.onChildChanged(at(room),f),D.onChildRemoved(at(room),c=>{if(c.key!==id())h.gone(c.key)})];return me.t},
    patch(o){if(!me)return;Object.assign(me,o);if(live)D.update(spot,o).catch(()=>{})},
    // a note for one player, for starting a voice call: read once and removed, or removed after 20 seconds
    async send(to,o){if(!rm)return;const r=D.ref(db,`rooms/${rm}/s/${to}/${id()}~${tabId()}`);try{await D.onDisconnect(r).remove();await D.set(r,JSON.stringify(o));setTimeout(()=>{D.remove(r).catch(()=>{});D.onDisconnect(r).cancel().catch(()=>{})},20000)}catch{}},
    ears(on,f){ear?.();ear=null;if(!on||!rm)return;ear=D.onChildAdded(D.ref(db,`rooms/${rm}/s/${id()}`),c=>{const v=c.val();D.remove(c.ref).catch(()=>{});let o=null;try{o=JSON.parse(v)}catch{}if(o)f(c.key.split('~')[0],o)},()=>{})},
    // the free plan allows 100 lines at once, so the line is given back as soon as somebody leaves
    async close(){stop.forEach(f=>f());stop=[];ear?.();ear=null;rm='';const s=spot;me=spot=null;if(s)try{await within(D.remove(s),3000,'net')}catch{}D.goOffline(db)}}}

// ---------- joining, leaving and the number of places ----------
export function link(h,make){let N=null,S=null,room='',open=false,list=new Map();
  const avail=!!CONF||!!make||/^(local|127\.)/.test(location.hostname);
  const enter=async(r,cap,p)=>{list.clear();const t=await S.open(r,p,{hear(id,d){if(!d||typeof d!=='object')return;list.set(id,{t:+d.t||0,d});if(N)h.hear(id,d)},gone(id){list.delete(id);if(N)h.gone(id)}});
    // if two people take the last place together, the later one steps back
    await wait(S.kind==='local'?60:350);const k=[...list].filter(([i,{t:q}])=>q<t||q===t&&i<S.id).length;if(k>=cap){await S.close();throw new Error('full')}return t};
  return{avail,get on(){return!!N},get room(){return room},get open(){return open},get id(){return S?.id||''},get t(){return N?.t||0},now:()=>S?S.now():Date.now(),
    async join(r,p){if(N)await this.leave();S??=make?await make():CONF&&!/[?&]film/.test(location.search)?await within(fire(CONF),20000,'net'):local();
      const go=async(c,cap)=>{const t=await enter(c,cap,p);N={t};room=c;open=!r;for(const[i,q]of list)h.hear(i,q.d)};
      try{if(r){if(await S.count(r)>=CAP.room)throw new Error('full');await go(r,CAP.room)}
        else{// the open campus is a row of rooms; take the fullest one that still has places, so people meet
          const n=[await S.count('OPEN1')];if(!(n[0]>0&&n[0]<CAP.open))n.push(...await Promise.all([...Array(OPENS-1)].map((_,i)=>S.count('OPEN'+(i+2)))));
          const o=n.map((v,i)=>[v,i+1]).filter(q=>q[0]<CAP.open).sort((a,b)=>b[0]-a[0]||a[1]-b[1]);let ok=false;for(const[,i]of o){try{await go('OPEN'+i,CAP.open);ok=true;break}catch(e){if(e.message!=='full')throw e}}if(!ok)throw new Error('full')}}
      catch(e){try{await S.close()}catch{}throw e}
      return list.size},
    patch(o){if(N)S.patch(o)},send(to,o){if(N&&!open)S.send(to,o)},ears(on,f){S?.ears(on,(i,o)=>{if(list.has(i))f(i,o)})},
    async leave(){if(!N)return;N=null;room='';open=false;list.clear();await S.close()}}}
