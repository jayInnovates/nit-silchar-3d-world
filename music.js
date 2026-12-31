// Background music: "Spring At Last" by HoliznaCC0, a calm lo-fi beat given to the public domain (CC0 1.0) on Free Music
// Archive. The file is the song cut into a smooth loop at a smaller size. It loads only after the first click or key press.
export const TUNE='assets/song/spring-at-last-holiznacc0.mp3';
export function music(){
  let au=null,on=true,hot=false,quiet=false,vol=0,timer=0;try{on=localStorage.nitsMusic!=='0'}catch{}
  const VOL=.55,want=()=>on&&!quiet&&!document.hidden?VOL:0;
  // eases the volume, and stops the song completely once it is silent
  function ease(){const w=want();vol+=(w-vol)*(w>vol?.09:.28);if(Math.abs(w-vol)<.012)vol=w;if(au){au.volume=vol;if(!w&&!vol)au.pause()}if(vol===w){clearInterval(timer);timer=0}}
  function go(){if(!au){if(!want())return;au=new Audio();au.preload='auto';au.loop=true;au.src=window.__A?.[TUNE]||TUNE;au.volume=0;au.preservesPitch=true}au.playbackRate=hot?1.12:1;if(want()&&au.paused)au.play().catch(()=>{});if(!timer)timer=setInterval(ease,60)}
  function set(v){on=v;try{localStorage.nitsMusic=v?'1':'0'}catch{}go()}
  // browsers allow sound only after the first click or key press
  const first=()=>{go();setTimeout(()=>{if(!on||au&&!au.paused){removeEventListener('pointerup',first,true);removeEventListener('keydown',first,true)}},400)};addEventListener('pointerup',first,true);addEventListener('keydown',first,true);
  document.addEventListener('visibilitychange',()=>{if(au)go()});
  return{get on(){return on},set,start:go,lively(v){hot=!!v;if(au)au.playbackRate=hot?1.12:1},hush(v){quiet=!!v;if(au||!v)go()},state:()=>au&&{playing:!au.paused,t:+au.currentTime.toFixed(1),vol:+vol.toFixed(2),rate:au.playbackRate,len:au.duration,on}}
}
