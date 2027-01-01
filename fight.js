// A friendly match between two players on foot: punch, kick and block, with an energy bar each. It starts only when both
// have agreed. Each player's own game decides whether a hit reached them, so both screens always show the same score.
export const DUR=60,HP=100;
const PUNCH={ms:380,at:130,reach:1.12,hit:7,chip:1,push:1.5,gap:400},KICK={ms:600,at:240,reach:1.44,hit:12,chip:3,push:4.4,gap:820},MOVE=[null,PUNCH,KICK],WORD=[['Dhishoom!','Pow!','Bam!'],['Dhoom!','Thwack!','Wham!'],['Blocked']];
const clamp=(v,a,c)=>Math.min(c,Math.max(a,v)),ease=(k,dt)=>1-Math.exp(-dt*k),num=(v,a,c,d=0)=>{v=+v;return isFinite(v)?clamp(v,a,c):d};
// what a player tells the room: c,who,when (an invitation) or m,who,start,x,z,angle,energy,hits taken,how hard,attacks,which,blocking
export const read=t=>{const a=String(t||'').split(',');if(a[0]==='c'&&a.length===3)return{st:'c',id:a[1],t:num(a[2],0,1e14)};if(a[0]!=='m'||a.length!==12)return null;return{st:'m',id:a[1],t:num(a[2],0,1e14),x:num(a[3],-1420,1420),z:num(a[4],-1220,1220),a:num(a[5],-7,7),hp:num(a[6],0,HP),h:num(a[7],0,999)|0,hk:num(a[8],0,3)|0,s:num(a[9],0,9999)|0,k:num(a[10],0,2)|0,b:a[11]==='1'}};
// how the body stands at this moment; the same for me and for everybody I watch. j: times of the last moves
export function stance(j,now){const m=MOVE[j.k]||PUNCH,u=(now-j.at)/m.ms,p=u>=0&&u<1?(u<.36?1-Math.pow(1-u/.36,3):1-Math.pow((u-.36)/.64,1.6)):0,h=(now-j.ht)/420;j.bl+=((j.b?1:0)-j.bl)*.35;const d=j.ko?clamp((now-j.ko)/520,0,1):0,up=j.up?clamp((now-j.up)/900,0,1):0;
  return{g:1,pu:j.k===1?p:0,ki:j.k===2?p:0,hand:j.s%2,bl:j.bl,hu:h>=0&&h<1?(1-h)*(1-h)*(j.hk===3?.25:j.hk===2?1:.6):0,dn:d*d*(1-up)}}
export const fresh=()=>({k:0,at:-1e9,ht:-1e9,hk:0,s:0,b:false,bl:0,ko:0,up:0});
export function fight({net,peers,hidden,H,P,s,bk,el,hint,wake,wall,y0,who,COL,colour,name,ask,free,label,tint,dyn,chime,share,hud}){
const $=q=>document.querySelector(q);let D=null,out=null,no=new Map(),last='',win=0,loss=0;
document.body.insertAdjacentHTML('beforeend','<div id="duel"><div class="fb"><b></b><i></i></div><span id="dT"></span><div class="fb r"><b></b><i></i></div></div><div id="dM" role="status"></div><div id="dE"><button class="go" id="dR">Rematch</button><button class="go alt" id="dQ">Done</button></div><div id="dK"><kbd>W A S D</kbd> move <kbd>J</kbd> punch <kbd>K</kbd> kick <kbd>L</kbd> hold to block <kbd>Esc</kbd> leave</div>');
const[L_,R_]=document.querySelectorAll('#duel .fb'),msg=(t,c='')=>{const e=$('#dM');if(e.textContent!==t)e.textContent=t;e.className=c};
const tell=()=>{const t=D?['m',D.q,Math.round(D.t),D.x0.toFixed(2),D.z0.toFixed(2),D.a.toFixed(3),Math.round(D.hp),D.h,D.hk,D.j.s,D.j.k,D.j.b?1:0].join(','):out?`c,${out.id},${Math.round(out.t)}`:'';if(t!==last){last=t;net.patch({d:t})}};
const near=q=>Math.hypot(q.x-P.x,q.z-P.z);
// an open spot wide enough for both, as close as possible to where the two stand
function ring(x,z){const ok=(a,b)=>{for(let r=0;r<=3.2;r+=.8)for(let i=0;i<10;i++)if(wall(a+Math.cos(i*.628)*r,b+Math.sin(i*.628)*r))return false;for(const q of peers.values())if(q.F?.st==='m'&&Math.hypot(q.F.x-a,q.F.z-b)<8)return false;return Math.abs(y0(a+2,b)-y0(a-2,b))<.7&&Math.abs(y0(a,b+2)-y0(a,b-2))<.7};
  for(let d=0;d<40;d+=1.5)for(let i=0,n=Math.max(1,Math.ceil(d*3));i<n;i++){const a=i/n*6.2832,X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d;if(ok(X,Z))return[X,Z]}return null}
// ---------- agreeing ----------
function invite(q){if(!net.on||D&&!D.end)return;if(!q||!free()||q.k!=='w'){hint(q&&free()?`${q.n} has to be on foot for a friendly match`:'Walk up to a friend on foot first, then press 0 for a friendly match');return}if(near(q)>14&&!D){hint(`Go closer to ${q.n} first`);return}if(q.F?.st==='m'&&q.F.id!==net.id){hint(`${q.n} is already in a match`);return}
  const n=net.now();if(q.F?.st==='c'&&q.F.id===net.id&&n-q.F.t<12000){accept(q);return}if(out&&n-out.t<4000)return;if(D)leave(true);out={id:q.id,t:n};tell();hint(`You asked ${q.n} for a friendly match`);wake()}
function accept(q){if(!free()||D&&!D.end||!peers.has(q.id)||q.F?.st!=='c'||q.F.id!==net.id)return;if(q.k!=='w'){hint(`${q.n} is not on foot any more`);return}if(D)leave(true);const m=ring((q.x+P.x)/2,(q.z+P.z)/2);if(!m){hint('There is not enough open space here for a match');return}begin(q,Math.round(net.now())+4200,m[0],m[1],Math.atan2(q.x-P.x,q.z-P.z)+Math.PI,false)}
function hear(q,d){const o=q.F,f=q.F=read(d),now=performance.now();q.j??=fresh();
  if(f?.st==='c'&&f.id===net.id&&!hidden.has(q.id)&&Math.abs(net.now()-f.t)<12000&&!(D&&!D.end)&&(no.get(q.id)||0)<now){if(out?.id===q.id){if(net.id<q.id)accept(q)}else if(free())ask(`${q.n} wants a friendly match with you`,'Accept',()=>accept(q),11000,()=>no.set(q.id,now+60000))}
  if(f?.st==='m'){const nw=o?.st!=='m'||o.t!==f.t;if(nw)Object.assign(q.j,fresh(),{s:f.s});else{if(f.s!==o.s){Object.assign(q.j,{s:f.s,k:f.k,at:now});if(D&&D.q===q.id&&!D.end&&!D.ko&&f.k)D.due.push([now+MOVE[f.k].at,f.k]);if(near(q)<30)bk.sound?.(f.k===2?150:210,.09,.05,'triangle')}
      if(f.h!==o.h){Object.assign(q.j,{ht:now,hk:f.hk});star(q,f.hk,q.x,q.z);if(D&&D.q===q.id&&f.hk<3){D.cb=now-D.ct<1500?D.cb+1:1;D.ct=now;if(D.cb>1)hint(D.cb+' hits in a row!')}}if(f.hp<=0&&o.hp>0)q.j.ko=now}q.j.b=f.b;
    if(f.id===net.id&&out?.id===q.id&&nw&&f.t-net.now()>800&&net.now()-out.t<16000&&free()&&!(D&&!D.end)){if(D)leave(true);begin(q,f.t,f.x,f.z,f.a+Math.PI,true)}}
  else if(o?.st==='m'&&q.j.ko&&!q.j.up)q.j.up=now;
  wake()}
// ---------- the match ----------
function begin(q,t,x0,z0,a,first){out=null;$('#inv').classList.remove('on');D={q:q.id,n:q.n,c:q.c,t,x0,z0,a:first?a-Math.PI:a,x:x0+Math.sin(a)*1.5,z:z0+Math.cos(a)*1.5,w:a,hp:HP,h:0,hk:0,kx:0,kz:0,stun:0,nx:0,j:fresh(),due:[],ko:0,end:0,ph:0,wa:0,cb:0,ct:-1e9,cam:null,made:performance.now(),seen:first};
  H.K.clear();document.body.classList.add('duel');const g=D.g=bk.figure(who());g.rotation.order='YXZ';g.traverse(m=>{if(m.isMesh)m.geometry=tint(m.geometry,colour())});dyn.add(g);
  for(const[e,n,c]of[[L_,'You',colour()],[R_,q.n,q.c]]){e.firstChild.textContent=n;e.style.setProperty('--c',COL[c])}$('#dE').classList.remove('on');hint('');tell();share(true);chime(4);wake()}
function leave(quiet){if(!D)return;const d=D;D=null;dyn.remove(d.g);document.body.classList.remove('duel');msg('');$('#dE').classList.remove('on');KS.clear();P.x=d.x;P.z=d.z;P.y=y0(d.x,d.z)+1.65;s.yaw=d.w;s.pitch=-.05;if(!out)tell();share(true);if(!quiet)hint('');wake()}
function over(t,c){D.end=performance.now();D.due=[];msg(t,c);D.win=c==='w';D.j.b=false;$('#dE').classList.add('on');tell();if(c==='w'){chime(7);setTimeout(()=>chime(12),200)}}
function attack(k){const n=performance.now(),t=net.now()-D.t;if(t<0||t>DUR*1000||D.end||D.ko||D.j.b||n<D.stun||n<D.nx)return;D.nx=n+MOVE[k].gap;Object.assign(D.j,{k,at:n,s:D.j.s+1});bk.sound?.(k===2?150:210,.09,.06,'triangle');tell();wake()}
function struck(k,q){const m=MOVE[k],dx=D.x-q.x,dz=D.z-q.z,d=Math.hypot(dx,dz)||1,n=performance.now();if(d>m.reach)return;const bl=D.j.b;D.hp=Math.max(0,D.hp-(bl?m.chip:m.hit));D.h++;D.hk=bl?3:k;const ko=D.hp<=0,v=bl?m.push*.35:ko?5.4:m.push;D.kx=dx/d*v;D.kz=dz/d*v;if(!bl)D.stun=n+(k===2?300:160);Object.assign(D.j,{ht:n,hk:D.hk});if(ko)D.j.ko=n;star(D,D.hk,D.x,D.z);tell()}
// ---------- the words that pop up at a hit ----------
const ST=[];function star(o,k,x,z){if(Math.hypot(x-P.x,z-P.z)>60)return;const W=WORD[k===3?2:k===2?1:0],e=el('div','lb pow'+(k===3?' bk':''),W[Math.random()*W.length|0]);$('#lbs').append(e);ST.push({e,x,z,y:y0(x,z)+1.5,t:performance.now(),r:Math.random()*16-8});while(ST.length>6)ST.shift().e.remove();bk.sound?.(k===3?320:k===2?74:105,k===3?.07:.14,k===3?.10:.24,'triangle')}
// ---------- keys: taken only during a match ----------
const KS=new Set(),MV=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight'];
addEventListener('keydown',e=>{if(!D||e.metaKey||e.ctrlKey||['INPUT','SELECT'].includes(e.target.tagName)||$('#panel').classList.contains('on'))return;const c=e.code;if(['Enter','KeyZ','Comma','Tab'].includes(c)&&!(c==='Enter'&&D.end))return;if(['Space','Enter'].includes(c)&&e.target.tagName==='BUTTON')return;e.stopImmediatePropagation();e.preventDefault();if(c==='Escape'){leave();return}if(MV.includes(c))KS.add(c);if(e.repeat)return;if(c==='KeyJ')attack(1);else if(c==='KeyK')attack(2);else if(c==='KeyL'||c==='Space'){if(!D.end&&!D.ko){D.j.b=true;tell()}}wake()},true);
addEventListener('keyup',e=>{KS.delete(e.code);if(D&&(e.code==='KeyL'||e.code==='Space')&&D.j.b){D.j.b=false;tell()}},true);addEventListener('blur',()=>{KS.clear();if(D?.j.b){D.j.b=false;tell()}});
H.cv.addEventListener('pointerdown',e=>{if(!D)return;e.stopImmediatePropagation();e.preventDefault();attack(e.button===2?2:1)},true);addEventListener('wheel',e=>{if(D){e.stopImmediatePropagation();e.preventDefault()}},{capture:true,passive:false});
$('#dR').addEventListener('click',e=>{e.currentTarget.blur();const q=D&&peers.get(D.q);if(q)invite(q)});$('#dQ').addEventListener('click',e=>{e.currentTarget.blur();leave()});
// ---------- every frame ----------
function tick(dt){const now=performance.now(),T_=net.now();for(let i=ST.length-1;i>=0;i--){const o=ST[i],u=(now-o.t)/700;if(u>=1){o.e.remove();ST.splice(i,1);continue}label(o.e,o.x,o.y+u*.5,o.z,`rotate(${o.r.toFixed(1)}deg) scale(${(u<.15?.4+u*5:1.15-u*.15).toFixed(2)})`,u>.7?(1-u)/.3:1)}
  if(out&&T_-out.t>12500){const q=peers.get(out.id);out=null;if(q)hint(`${q.n} did not answer`);tell()}
  if(!D)return ST.length>0;const q=peers.get(D.q),f=q?.F,mine=f?.st==='m'&&f.id===net.id&&f.t===D.t;if(mine)D.seen=true;
  if(!net.on||!s.walk){leave();return true}
  if(!D.end&&(!q||hidden.has(D.q)||q.k!=='w'||(D.seen&&!mine)||!D.seen&&now-D.made>3600)){const n=D.n,st=T_-D.t>0;leave();hint(st?`${n} left the match`:`${n} did not come to the match`);return true}
  if(D.end&&now-D.end>14000){leave();return true}
  const t=(T_-D.t)/1000,go=t>=0&&!D.end&&!D.ko,o=q||{x:D.x0,z:D.z0};
  while(D.due.length&&D.due[0][0]<=now){const[,k]=D.due.shift();if(go&&q&&!D.j.ko&&t<DUR+.3)struck(k,q)}
  // who won: both wait a moment after the last hit, so a double knockout is a draw on both screens
  if(!D.end){if(!D.ko&&(D.hp<=0||mine&&f.hp<=0)){D.ko=now;msg('Knockout!','k')}if(D.ko&&now-D.ko>1100||t>DUR+.6){const a=D.hp,b=f?f.hp:0;if(a===b)over('It’s a draw!','d');else if(a>b){win++;over('You win!','w')}else{loss++;over(`${D.n} wins`,'l')}}else if(!D.ko)msg(t<0?t>-3?String(Math.ceil(-t)):'Get ready':t<.8?'Fight!':t>DUR?'Time!':'',t<0?'n':'')}
  // moving: always facing the other player
  const dx=o.x-D.x,dz=o.z-D.z,d=Math.hypot(dx,dz)||1,ux=dx/d,uz=dz/d;let mv=0;const has=(...k)=>k.some(c=>KS.has(c))?1:0;
  const canM=(go||t<0&&t>-3)&&D.hp>0&&now>D.stun&&!(now-D.j.at<MOVE[D.j.k||1].ms*.7),step=(ax,az)=>{const r=.34,x=D.x+ax,z=D.z+az;if(Math.hypot(x-D.x0,z-D.z0)>5.2&&Math.hypot(x-D.x0,z-D.z0)>Math.hypot(D.x-D.x0,D.z-D.z0))return false;if(wall(x,z)||wall(x+r,z)||wall(x-r,z)||wall(x,z+r)||wall(x,z-r))return false;D.x=x;D.z=z;return true};
  if(canM&&t>=0){const F=has('KeyW','ArrowUp')-has('KeyS','ArrowDown'),R=has('KeyD','ArrowRight')-has('KeyA','ArrowLeft'),n=Math.hypot(F,R)||1,v=(F<0?2.3:2.8)*(D.j.b?.35:1)*dt/n;let ff=F;if(F>0&&d<.86)ff=0;const ax=(ux*ff-uz*R)*v,az=(uz*ff+ux*R)*v;if(ax||az){if(step(ax,az)||step(ax,0)||step(0,az))mv=Math.hypot(ax,az)*(F<0?-1:1)}}
  if(Math.abs(D.kx)+Math.abs(D.kz)>.05){step(D.kx*dt,D.kz*dt);const e=Math.exp(-dt*7);D.kx*=e;D.kz*=e}
  if(q&&d<.78)step(-ux*(.80-d)*.5,-uz*(.80-d)*.5);
  const w=Math.atan2(-ux,-uz);D.w+=Math.atan2(Math.sin(w-D.w),Math.cos(w-D.w))*ease(12,dt);D.wa+=((mv?1:0)-D.wa)*ease(10,dt);D.ph+=mv*2.5;const y=y0(D.x,D.z);if(D.end&&D.j.ko&&!D.j.up&&now-D.end>2600)D.j.up=now;
  const X=D.win&&D.end?null:stance(D.j,now);bk.riders.gait(D.g,D.ph,D.wa,X?0:5,now/1000,X);D.g.position.set(D.x,y+(X?.dn||0)*.16,D.z);D.g.rotation.set((X?.dn||0)*1.50,D.w,0);
  // the camera stays behind my shoulder and keeps both in view
  const k=D.cam?ease(6,dt):1,B=2.9+clamp(d-1.5,0,4)*.35;let r=1;const C=b=>[D.x-ux*B*b-uz*1.35*b,D.z-uz*B*b+ux*1.35*b];while(r>.35&&wall(...C(r)))r-=.1;const[cx,cz]=C(r),cy=Math.max(y,y0(cx,cz))+1.95;D.cam??=[cx,cy,cz,0,0,0];const tx=D.x+dx*.55,tz=D.z+dz*.55,ty=(y+y0(tx,tz))/2+1.12,A=D.cam;[cx,cy,cz,tx,ty,tz].forEach((v,i)=>{A[i]=k===1?v:A[i]+(v-A[i])*k});
  P.set(A[0],A[1],A[2]);const lx=A[3]-A[0],ly=A[4]-A[1],lz=A[5]-A[2];s.yaw=Math.atan2(-lx,-lz);s.pitch=Math.atan2(ly,Math.hypot(lx,lz));s.vel.set(0,0,0);s.yv=s.pv=0;s.wv=0;s.anim=null;
  L_.style.setProperty('--v',D.hp/HP);R_.style.setProperty('--v',(mine?f.hp:HP)/HP);const ts=t<0?DUR:Math.max(0,Math.ceil(DUR-t));if(D.ts!==ts&&!D.end){D.ts=ts;$('#dT').textContent=ts}
  return true}
return{invite,accept,hear,tick,leave,attack,get on(){return!!D},get me(){return D},get out(){return out},stop(){if(D)leave(true);out=null;last='';for(const o of ST.splice(0))o.e.remove()},keys:KS,block(v){if(D){D.j.b=v;tell()}}}}
