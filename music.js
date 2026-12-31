// Background music, composed and played live in the browser: a plucked tune in a five-note scale over soft chords, bass and
// light hand percussion. Nothing is recorded or copied, so there is no file to load.
export function music(){
  let AC=null,out=null,bar=0,next=0,timer=0,on=true,hot=0;try{on=localStorage.nitsMusic!=='0'}catch{}
  const hz=n=>440*Math.pow(2,(n-69)/12),SC=[62,64,66,69,71,74,76,78,81,83],CH=[[50,57,62,66],[47,54,59,62],[43,50,55,59],[45,52,57,61]];
  const rnd=s=>{let a=s*7919+17;return()=>((a=(a*16807)%2147483647)&65535)/65536};
  // a few two-bar phrases, reused so the tune is easy to remember
  const PH=[0,1,2,3].map(k=>{const r=rnd(k+3);let i=4+(k&1)*2;const o=[];for(let s=0;s<16;s++){const p=s%4===0?.95:s%2===0?.62:.22;if(r()<p){i=Math.max(0,Math.min(9,i+[-2,-1,-1,0,1,1,2][r()*7|0]));o.push([s,i,s%4===0?1:.7])}}return o}),FORM=[0,1,0,2,0,1,3,2];
  function graph(c,dest){const m=c.createGain(),lp=c.createBiquadFilter(),dl=c.createDelay(1),fb=c.createGain(),wet=c.createGain(),cp=c.createDynamicsCompressor();lp.type='lowpass';lp.frequency.value=5200;dl.delayTime.value=.36;fb.gain.value=.30;wet.gain.value=.26;m.connect(lp);lp.connect(cp);lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(cp);cp.connect(dest);let nb=c.createBuffer(1,c.sampleRate*.2,c.sampleRate),d=nb.getChannelData(0),r=rnd(99);for(let i=0;i<d.length;i++)d[i]=r()*2-1;return{c,m,nb}}
  const env=(c,t,a,pk,len)=>{const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(pk,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+len);return g};
  const osc=(G,type,f,t,a,pk,len,det=0)=>{const o=G.c.createOscillator(),g=env(G.c,t,a,pk,len);o.type=type;o.frequency.value=f;o.detune.value=det;o.connect(g).connect(G.m);o.start(t);o.stop(t+len+.05);return o};
  const pluck=(G,n,t,v)=>{osc(G,'triangle',hz(n),t,.004,.20*v,1.1);osc(G,'sine',hz(n+12),t,.003,.07*v,.5,4);osc(G,'triangle',hz(n),t+.012,.004,.07*v,.9,-9)};
  const drum=(G,t,f0,f1,v,len)=>{const o=osc(G,'sine',f0,t,.002,v,len);o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+len*.6)};
  const tick=(G,t,v)=>{const s=G.c.createBufferSource(),h=G.c.createBiquadFilter(),g=env(G.c,t,.001,v,.05);s.buffer=G.nb;h.type='highpass';h.frequency.value=6500;s.connect(h).connect(g).connect(G.m);s.start(t);s.stop(t+.08)};
  // one bar of four beats, eighth and sixteenth notes
  function play(G,n,t,bpm,lively){const b=60/bpm,ch=CH[(n>>1)%4],s8=b/2;for(const[k,m]of ch.entries()){if(n%2===0){osc(G,'sine',hz(m+12),t,.7,.040,b*8.2,k*3-4);osc(G,'triangle',hz(m+12),t,.9,.013,b*8.2,-5)}}
    osc(G,'sine',hz(ch[0]-0),t,.01,.22,b*1.7);osc(G,'sine',hz(ch[0]+(n%2?7:0)),t+b*2.5,.01,.16,b*1.2);
    const ph=PH[FORM[(n>>1)%8]],h=n%2;for(const[s,i,v]of ph)if((s>>3)===h)pluck(G,SC[i],t+(s%8)*s8+(s%2?.018:0),v*(n%16<2&&n>15?.5:1));
    drum(G,t,150,62,.34,.32);drum(G,t+b*1.5,240,170,.13,.16);drum(G,t+b*2.5,150,64,.24,.28);drum(G,t+b*3,250,180,.15,.16);if(n%4===3)drum(G,t+b*3.5,300,210,.12,.14);for(let i=0;i<8;i++)tick(G,t+i*s8+(i%2?.018:0),i%2?.040:.018);if(lively)for(let i=0;i<4;i++){drum(G,t+i*b,120,48,.30,.18);tick(G,t+i*b+b/2,.07)}}
  let G=null,quiet=false;const VOL=.8;
  function pump(){if(!AC||AC.state!=='running')return;while(next<AC.currentTime+.6){if(next<AC.currentTime)next=AC.currentTime+.06;const bpm=hot?112:92;play(G,bar,next,bpm,hot);next+=240/bpm;bar++}}
  function start(){if(!on)return;try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();out=AC.createGain();out.gain.value=0;out.connect(AC.destination);G=graph(AC,out);next=AC.currentTime+.1}AC.resume();out.gain.cancelScheduledValues(AC.currentTime);out.gain.setTargetAtTime(quiet?0:VOL,AC.currentTime,.8);clearInterval(timer);timer=setInterval(pump,150);pump()}catch{}}
  function set(v){on=v;try{localStorage.nitsMusic=v?'1':'0'}catch{}if(v)start();else if(AC){out.gain.cancelScheduledValues(AC.currentTime);out.gain.setTargetAtTime(0,AC.currentTime,.12);clearInterval(timer);setTimeout(()=>{if(!on)AC.suspend()},700)}}
  const first=()=>{start();setTimeout(()=>{if(!on||AC&&AC.state==='running'){removeEventListener('pointerup',first,true);removeEventListener('keydown',first,true)}},400)};addEventListener('pointerup',first,true);addEventListener('keydown',first,true);
  document.addEventListener('visibilitychange',()=>{if(!AC||!on)return;document.hidden?AC.suspend():(AC.resume(),next=Math.max(next,AC.currentTime+.05))});
  return{get on(){return on},set,start,lively(v){hot=v},hush(v){quiet=v;if(AC&&on){out.gain.cancelScheduledValues(AC.currentTime);out.gain.setTargetAtTime(v?0:VOL,AC.currentTime,v?.25:1.2)}},state:()=>AC&&{s:AC.state,bar,on},
    async test(bars=8,lively=0){const c=new OfflineAudioContext(1,44100*bars*240/92,44100),g=c.createGain();g.gain.value=VOL;g.connect(c.destination);const q=graph(c,g);for(let i=0;i<bars;i++)play(q,i,i*240/92+.01,92,lively);const d=(await c.startRendering()).getChannelData(0);let p=0,e=0;for(const v of d){p=Math.max(p,Math.abs(v));e+=v*v}return{peak:+p.toFixed(3),rms:+Math.sqrt(e/d.length).toFixed(3),sec:+(d.length/44100).toFixed(1)}}}}
