// A front door for every building. Known entrances are placed where videos or imagery show them; the others go on the wall
// that faces the nearest road, with steps, a canopy where there is room for one, and a paved path to the road.
import{hex,rnd,frame,ST}from'./build.js';
import{bike}from'./older.js';
const J=(c,j=.05)=>{const k=1+(rnd()-.5)*2*j;return c.map(x=>x*k)};
const pts=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o};
// already modelled by hand elsewhere (older.js, places.js, vlog.js, build.js, tour.js)
const DONE=new Set(['library','admin','gallery','bh1','bh2','bh3','bh4','h8mid','own','link','sports','kv','cdac','acad_cse','acad_eie','oldclass','workshop']);
const DONE_N=new Set(['Department of Mechanical Engineering','Departments of Civil Engineering and Mathematics',"Students' Activity Centre (SAC)"]);
const GRN=hex('#6d8a63');
const HALLS=[[-185,-267.5,'SRINIVASA RAMANUJAN HALL'],[-142,-276.8,'JAGADISH CHANDRA BOSE HALL'],[-179.5,-343.5,'C. V. RAMAN HALL'],[-196,-388,'VIKRAM SARABHAI HALL']];
const NIT='NATIONAL INSTITUTE OF TECHNOLOGY SILCHAR';
const BOARD={'Estate Branch':['ESTATE BRANCH'],'Guest House':['GUEST HOUSE',NIT],'Girls Hostel 4 (formerly Boys Hostel 5)':['GIRLS HOSTEL - 4',NIT],'Science Building (Physics and Chemistry)':['PHYSICS  ·  CHEMISTRY',NIT],'Old Library':['OLD LIBRARY'],
  'Health Centre':['HEALTH CENTRE','स्वास्थ्य केन्द्र'],'New Girls Hostel':['GIRLS HOSTEL',NIT],'Boys Hostel 6 (Rollicksome)':['BOYS HOSTEL - 6',NIT],'Boys Hostel 7':['BOYS HOSTEL - 7',NIT],'Lecture block':['LECTURE BLOCK'],
  'Department of Electrical Engineering':['ELECTRICAL ENGINEERING',NIT],'Aryabhatta / PG Hostel':['ARYABHATTA HOSTEL',NIT],'Girls Hostel 1 (Deigratia)':['GIRLS HOSTEL - 1',NIT],'Girls Hostel 2 (Reve Maison)':['GIRLS HOSTEL - 2',NIT],'Girls Hostel 3 (Kalpana Chawla Hall)':['GIRLS HOSTEL - 3',NIT]};
export function planDoors(S,hy){
  const C=32,RG=new Map(),BG=new Map(),add=(m,k,v)=>{(m.get(k)||m.set(k,[]).get(k)).push(v)},SG=[];
  for(const r of S.roads)for(let i=0;i<r.p.length-2;i+=2){const s=[r.p[i],r.p[i+1],r.p[i+2],r.p[i+3],(r.w||4)/2];SG.push(s);for(let X=Math.floor(Math.min(s[0],s[2])/C);X<=Math.floor(Math.max(s[0],s[2])/C);X++)for(let Z=Math.floor(Math.min(s[1],s[3])/C);Z<=Math.floor(Math.max(s[1],s[3])/C);Z++)add(RG,X+'_'+Z,s)}
  const near=(x,z,R=3)=>{let m=null;const cx=Math.floor(x/C),cz=Math.floor(z/C);for(let r=0;r<=R;r++){for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;for(const[a,b,c,d,w]of RG.get((cx+i)+'_'+(cz+j))||[]){const l=(c-a)**2+(d-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/l)),X=a+(c-a)*t,Z=b+(d-b)*t,q=Math.hypot(X-x,Z-z)-w;if(!m||q<m.d)m={d:q,X,Z,w}}}if(m&&m.d<r*C)break}return m};
  S.buildings.forEach((b,i)=>{const xs=b.p.filter((_,k)=>!(k%2)),zs=b.p.filter((_,k)=>k%2),q={i,p:b.p,h:b.h||[],b:[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]};for(let X=Math.floor(q.b[0]/C);X<=Math.floor(q.b[2]/C);X++)for(let Z=Math.floor(q.b[1]/C);Z<=Math.floor(q.b[3]/C);Z++)add(BG,X+'_'+Z,q)});
  const inP=(p,x,z)=>{let n=false;for(let i=0,l=p.length,j=l-2;i<l;j=i,i+=2)if(p[i+1]>z!==p[j+1]>z&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])n=!n;return n};
  const inside=(x,z)=>(BG.get(Math.floor(x/C)+'_'+Math.floor(z/C))||[]).some(q=>x>q.b[0]&&x<q.b[2]&&z>q.b[1]&&z<q.b[3]&&inP(q.p,x,z)&&!q.h.some(h=>inP(h,x,z)));
  const free=(F,u,w,D)=>{for(let a=-w/2-.4;a<=w/2+.41;a+=(w+.8)/4)for(let d=.45;d<=D+1.01;d+=.6){const p=F.f(u+a,0,d);if(inside(p[0],p[2])||hy(p[0],p[2])<.25)return false;const n=near(p[0],p[2],1);if(n&&n.d<.7)return false}return true};
  const big=[],small=[];S.paths=[];const clear=[];
  S.buildings.forEach((b,bi)=>{const s=b.s;
    if(s==='hut'||s==='house'){let R=pts(b.p);if(R.length<4)return;R=R.slice(0,4);const e=(i,j)=>Math.hypot(R[i][0]-R[j][0],R[i][1]-R[j][1]);if(e(0,1)<e(1,2))R=[R[1],R[2],R[3],R[0]];let m=null;
      for(let i=0;i<4;i++){const F=frame(...R[i],...R[(i+1)%4]);if(F.L<1.6)continue;const u=F.L>4?Math.min(3.4,F.L-.62):F.L/2,p=F.f(u,0,1.1);if(inside(p[0],p[2]))continue;const n=near(p[0],p[2]),k=(n?n.d:200)-(F.L>3?1.5:0);if(!m||k<m.k)m={k,F,u}}
      if(m)small.push({b,...m});return}
    if(DONE.has(s)||DONE_N.has(b.n))return;
    const o=ST[s]||ST.cream,R=pts(b.p),halls=s==='h9'?HALLS.filter(h=>{const c=[h[0],h[1]];return R.some((p,i)=>{const q=R[(i+1)%R.length],F=frame(...p,...q),t=(c[0]-p[0])*F.U[0]+(c[1]-p[1])*F.U[2],d=Math.abs((c[0]-p[0])*F.N[0]+(c[1]-p[1])*F.N[2]);return d<1&&t>2&&t<F.L-2})}):[];let m=null;
    R.forEach((p,i)=>{const F=frame(...p,...R[(i+1)%R.length]);if(F.L<3)return;const bay=o.bay||3.2,n=Math.max(1,Math.round(F.L/bay)),bw=F.L/n;for(let k=0;k<n;k++){const u=(k+.5)*bw,c=F.f(u,0,0);
      for(const D of[3,1.5,.3]){const w=Math.min(D>2?5.4:D>1?4.2:3.2,2*Math.min(u,F.L-u)+.3);if(w<2.5||(D>2&&w<4.4))continue;if(!free(F,u,w,D))continue;const q=F.f(u,0,D+1),r=near(q[0],q[2],4);let sc=(r?Math.max(0,r.d):150)+(r&&(r.X-q[0])*F.N[0]+(r.Z-q[2])*F.N[2]<.3*Math.hypot(r.X-q[0],r.Z-q[2])?25:0)+Math.abs(u/F.L-.5)*7+(D>2?0:D>1?5:14)+(F.L<8?7:0);
        if(s==='arya'){const ct=q[0]>-69.9&&q[0]<-49&&q[2]>-141&&q[2]<-117;if(F.N[2]<-.8&&!ct||!ct&&q[2]<-117)continue;if(ct){if(Math.abs(F.N[2])>.5)continue;sc+=Math.abs(q[2]+134)*6-500}} // the two wings open on the ends of the cross path
        if(halls.length)sc=Math.hypot(c[0]-halls[0][0],c[2]-halls[0][1])*20+(D>2?0:30);if(!m||sc<m.sc)m={sc,F,u,w,D,r,q};break}}});
    if(m&&s==='arya'&&m.sc<-200)m.r=null;
    if(m)big.push({b,bi,o,...m,hall:halls[0]?.[2]});else(S.nodoor??=[]).push([b.n||s,b.p[0],b.p[1]])});
  // one name board for each place, over its best-placed door
  const best={};for(const e of big){const n=e.b.n;if(BOARD[n]&&(!best[n]||e.sc<best[n].sc))best[n]=e}for(const n in best)best[n].board=BOARD[n];for(const e of big)if(e.hall)e.board=[e.hall,/BOSE/.test(e.hall)?'BOYS HOSTEL - 9A':'BOYS HOSTEL - 9'];
  {const b=S.buildings.find(b=>b.n==='Lecture block'),z=Math.min(b.p[1],b.p[3],b.p[5],b.p[7]),F=frame(418.4,z,452.9,z),K=F.N[2]<0?F:frame(452.9,z,418.4,z),n=Math.round(K.L/3.2),bw=K.L/n,u=(Math.floor(Math.abs(442.6-K.f(0,0,0)[0])/bw)+.5)*bw,q=K.f(u,0,4);big.push({b,bi:S.buildings.indexOf(b),o:ST[b.s],F:K,u,w:5.4,D:3,q,r:near(q[0],q[2],4),sc:0,board:BOARD['Lecture block']})}
  for(const e of big){const{F,u,w,D,r,q}=e;for(let a=-w/2-1;a<=w/2+1;a+=2)for(let d=0;d<=D+3;d+=2){const p=F.f(u+a,0,d);clear.push([p[0]-1.4,p[2]-1.4,p[0]+1.4,p[2]+1.4,0])}
    if(!r||r.d>42||r.d<1.2)continue;const L=Math.hypot(r.X-q[0],r.Z-q[2])-r.w+.25,ux=(r.X-q[0]),uz=(r.Z-q[2]),l=Math.hypot(ux,uz)||1;let ok=true;for(let t=0;t<L;t+=1){const x=q[0]+ux/l*t,z=q[2]+uz/l*t;if(inside(x,z)||hy(x,z)<.35){ok=false;break}}if(!ok)continue;
    e.path=[q[0],q[2],q[0]+ux/l*L,q[2]+uz/l*L];S.paths.push(e.path);for(let t=0;t<L;t+=1.4){const x=q[0]+ux/l*t,z=q[2]+uz/l*t;clear.push([x-1.7,z-1.7,x+1.7,z+1.7,0])}}
  return{big,small,clear,near,inside}}
// door set into a projecting frame; D is how far the canopy reaches
export function portal(W,G,F,u,y,w,D,o,g){const dw=Math.min(o.dw||2.4,w-1.1),a=u-dw/2,b=u+dw/2,jm=o.wall,tr=o.trim,f=F.f,dk=[.035,.032,.03],H=2.75;
  W.box(F,a-.5,a,y-1,y+3.02,0,.4,jm,8);W.box(F,b,b+.5,y-1,y+3.02,0,.4,jm,8);W.box(F,a,b,y+H,y+3.02,0,.4,jm,8);W.quad(f(a,y,.05),f(b,y,.05),f(b,y+H,.05),f(a,y+H,.05),F.N,dk);
  const wd=o.leaf||J(hex(['#5a3522','#6a4a30','#3b4a52','#4c2f22'][rnd()*4|0]),.08);
  if(o.grille){for(let i=0;i<=dw/.16;i++)if(Math.abs(a+i*.16-u)>.45)W.box(F,a+i*.16-.014,a+i*.16+.014,y,y+H,.2,.23,[.10,.09,.09],5);for(const q of[.05,1.35,2.65])for(const[p,r]of[[a,u-.45],[u+.45,b]])W.box(F,p,r,y+q,y+q+.05,.19,.24,[.10,.09,.09],5)}
  else{const n=dw>1.9?2:1,lw=dw/n;for(let i=0;i<n;i++){const p=a+i*lw+.04,r=p+lw-.08;if(n===2&&i===1&&o.open!==0){W.box(F,b-.07,b,y+.02,y+2.12,.08,.4+lw*.55,wd);continue}
      W.box(F,p,r,y+.02,y+2.12,.1,.16,wd);W.box(F,p+.14,r-.14,y+1.15,y+1.95,.16,.175,J(wd,.2).map(v=>v*.55));W.box(F,p+.14,r-.14,y+.2,y+1.0,.16,.18,wd.map(v=>v*1.25));W.box(F,r-.12,r-.07,y+.98,y+1.16,.18,.23,[.6,.52,.3],6)}
    W.box(F,a,b,y+2.12,y+2.2,.08,.2,tr);G.quad(f(a,y+2.2,.1),f(b,y+2.2,.1),f(b,y+H,.1),f(a,y+H,.1),F.N,[.05,.07,.08]);for(let i=1;i<4;i++)W.box(F,a+dw*i/4-.02,a+dw*i/4+.02,y+2.2,y+H,.1,.15,tr)}
  const st=o.stone||[.47,.45,.42];if(D<1){W.box(F,a-.7,b+.7,y+3.02,y+3.16,0,.95,tr,8);W.box(F,a-.4,b+.4,Math.min(g,y)-1,y+.02,0,.75,st,2)}
  else{W.box(F,u-w/2,u+w/2,Math.min(g,y)-1.2,y+.02,0,D,st,2);const c0=y+3.02;if(D>2)for(const q of[u-w/2+.28,u+w/2-.28])W.box(F,q-.2,q+.2,y,c0,D-.55,D-.15,o.post||tr,8);
    W.box(F,u-w/2-.15,u+w/2+.15,c0,c0+.3,0,D+.12,o.slabC||tr,8);
    if(o.hip){const Y=c0+.3,A=f(u-w/2-.45,Y,D+.45),B=f(u+w/2+.45,Y,D+.45),C=f(u+w/2+.45,Y,0),E=f(u-w/2-.45,Y,0),r1=f(u-w/2+1.6,Y+1.1,D*.38),r2=f(u+w/2-1.6,Y+1.1,D*.38),r3=f(u-w/2+1.6,Y+1.1,0),r4=f(u+w/2-1.6,Y+1.1,0),rf=o.hip;W.quad(A,B,r2,r1,null,rf,1);W.tri(B,C,r2,null,rf,1);W.tri(C,r4,r2,null,rf,1);W.tri(E,A,r1,null,rf,1);W.tri(E,r1,r3,null,rf,1);W.quad(r1,r2,r4,r3,null,rf,1);W.quad(A,B,C,E,[0,-1,0],[.55,.53,.49])}}
  // steps down to the ground, and one ramp-like last tread
  const D0=D<1?.75:D,n=Math.min(9,Math.max(0,Math.ceil((y-g)/.17)-1)),sw=D<1?dw+.8:w;for(let i=1;i<=n;i++)W.box(F,u-sw/2,u+sw/2,Math.min(g,y)-1.2,y+.02-i*.17,D0,D0+i*.3,J(st,.05),2)}
export function drawDoors(W,G,S,hy,P){const signs=[],gy=(x,z)=>Math.max(hy(x,z),.35);let nb=0,ns=0;
  const put=(F,u,y,d,w,h,text,o)=>signs.push({text,w,h,p:F.f(u,y,d),ry:Math.atan2(F.N[0],F.N[2]),o});
  for(const e of P.big){const{b,F,u,w,D,o}=e,c=F.f(u,0,D+1),g=gy(c[0],c[2]);let y=b.s==='arya'?gy(-50,-110)+.02:b.y+.35;y=Math.max(y,g+.04);const k={...o,wall:o.trim};
    if(b.s==='h9')Object.assign(k,{trim:hex('#e9e6df'),wall:hex('#e9e6df'),hip:e.hall?GRN:0,stone:e.hall?[.09,.09,.095]:0,leaf:hex('#8a8d8e'),grille:!!e.hall});
    else if(b.s==='health')Object.assign(k,{post:hex('#a56a5e'),wall:hex('#a56a5e'),stone:hex('#8c4a3c')});else if(b.s==='guest')Object.assign(k,{post:hex('#a4492e'),wall:hex('#a4492e')});
    else if(b.s==='arya')Object.assign(k,{wall:hex('#dbdad2'),trim:hex('#cfcec6'),hip:D>2?hex('#9c4a32'):0});else if(['tri','cream','oldred','reve','kalpana','deig'].includes(b.s)&&D>2)k.hip=o.roof||hex('#a8533a');
    if(/Hostel/.test(b.n||''))k.grille=1;
    portal(W,G,F,u,y,w,D,k,g);nb++;
    if(e.board){const bw=Math.min(w+.1,5.4),two=e.board.length>1,med=b.s==='health';if(D>1)put(F,u,y+3.02+(two?.52:.42),D+.5+(k.hip?.0:-.34),bw,two?.92:.66,e.board,med?{bg:'#e8eaee',fg:'#20369a',k:.8,logo:1}:{bg:'#ece9df',fg:'#20406f',k:.78,logo:1});else put(F,u,y+3.62,.42,Math.min(3.8,bw+.8),.72,e.board,{bg:'#ece9df',fg:'#20406f',k:.78,logo:1});
      if(D>1)W.box(F,u-bw/2,u+bw/2,y+3.0,y+3.06+(two?.92:.66),D+.38+(k.hip?0:-.34),D+.49+(k.hip?0:-.34),[.25,.25,.26],5)}
    if(k.grille&&D>2&&e.board)for(let i=0;i<4;i++){const q=u+w/2+1.1+i*.75,p=F.f(q,0,1.6);if(q>F.L-.6||P.inside(p[0],p[2]))break;const n=P.near(p[0],p[2],1);if(n&&n.d<2)break;bike(W,F,q,gy(p[0],p[2])+.02,1.4)}
    if(e.path&&!e.path.off){const[x0,z0,x1,z1]=e.path,Q=frame(x0,z0,x1,z1),pw=Math.min(1.5,w/3),st=b.s==='h9'?[.36,.34,.32]:[.46,.42,.37];const n=Math.max(1,Math.ceil(Q.L/.8));for(let i=0;i<n;i++){const a=Q.L*i/n,z=Q.L*(i+1)/n,yy=q=>{const m=Q.f(q,0,0);return gy(m[0],m[2])+.055},A=yy(a),B=yy(z),c=J(st,.09),f=Q.f;W.quad(f(a,A,-pw),f(z,B,-pw),f(z,B,pw),f(a,A,pw),null,c,2);for(const s of[-1,1]){W.quad(f(a,A,s*pw),f(z,B,s*pw),f(z,B-.4,s*pw),f(a,A-.4,s*pw),Q.N.map(v=>v*s),c,2)}}}}
  const LC=['#5b3a24','#3f5a4a','#2f4f6b','#6d2b22','#7a5a38','#4a3a30'].map(hex),TN_=['#8a8f92','#7a4a38','#5f7c74','#9a9c9a'].map(hex);
  for(const{b,F,u}of P.small){if(b.gone)continue;const h=(b.s==='house'?3.1:2.6)*b.f,p=F.f(u,0,.5),g=gy(p[0],p[2]);let y=Math.max(b.y+.15,g+.05);y=Math.min(y,b.y+.15+h-2.25);const c=J(LC[rnd()*6|0],.12),f=F.f,hs=b.s==='house';ns++;
    W.box(F,u-.56,u+.56,y,y+2.13,0,.05,hs?[.66,.62,.54]:c.map(v=>v*.6));W.box(F,u-.45,u+.45,y,y+2.03,.05,.085,c);W.box(F,u+.29,u+.35,y+.95,y+1.1,.085,.12,[.6,.52,.3],6);if(y+2.62<b.y+.15+h){const t=TN_[rnd()*4|0];W.quad(f(u-.85,y+2.25,.85),f(u+.85,y+2.25,.85),f(u+.85,y+2.52,.02),f(u-.85,y+2.52,.02),null,t,4);W.quad(f(u-.85,y+2.24,.85),f(u+.85,y+2.24,.85),f(u+.85,y+2.51,.02),f(u-.85,y+2.51,.02),F.N.map((v,i)=>i===1?-1:-v*.2),t.map(v=>v*.5),4)}
    W.box(F,u-.62,u+.62,Math.min(g,y)-.5,y,0,.42,[.45,.43,.4],2)}
  S.doorCount={big:nb,small:ns};S.doors=P.big.map(e=>{const p=e.F.f(e.u,0,0);return{n:e.b.n,s:e.b.s,x:p[0],z:p[2],nx:e.F.N[0],nz:e.F.N[2],D:e.D,bd:!!e.board}});return signs}
