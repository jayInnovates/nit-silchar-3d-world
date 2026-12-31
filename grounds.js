// Walls, gates and gardens placed from a student's own corrections on screenshots: the way in to the NITS Cafe, the marigold
// garden behind a low wall, the workshop yard with two-wheeler parking, the Old Gallery boundary with its gate on the main
// road, the C-shaped gates of the CSE and ECE lane and of Hostel 8, and the Hostel 8 boundary.
import{hex,rnd,frame,cap}from'./build.js';
import{portal}from'./doors.js';
import{bike}from'./older.js';
const J=(c,j=.05)=>{const k=1+(rnd()-.5)*2*j;return c.map(x=>x*k)},M=v=>v.map(x=>-x),PI=Math.PI;
const CREAM=hex('#d9cdb4'),COPE=hex('#9c4a35'),BUFF=hex('#cfb994'),PINK=hex('#dcc4b6'),RED=hex('#a8533a'),IRON=[.055,.055,.06],SOIL=[.105,.066,.038],PAVE=[.33,.31,.28];
const inP=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>z!==p[j][1]>z&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};
const dseg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(a[0]+u*t-x,a[1]+v*t-z)};
// C-shaped recess: straight wall, a half ring that swings in to two posts, gate between them. (x,z) lies on the wall line, (ox,oz) points to the road
const cee=(x,z,ox,oz,w,R,D)=>{const T=[-oz,ox],P=(t,d)=>[x+T[0]*t+ox*d,z+T[1]*t+oz*d],e=w+.3;const arm=s=>[...Array(11)].map((_,i)=>{const a=i/10*PI/2;return P(s*(e+R*Math.sin(a)),-D*Math.cos(a))});return{P,w,R,D,e,half:e+R,arms:[arm(-1),arm(1)],ox,oz,x,z}};
export function planGrounds(S){
  const R18=[...S.roads[18].p,...(S.tp?.north?.p||[])],ew=[],ns=[];for(let i=0;i<R18.length;i+=2){const x=R18[i],z=R18[i+1];if(x>200&&x<500)ew.push([x,z]);if(z<-245&&z>-345&&x>20&&x<40)ns.push([x,z])}ew.sort((a,b)=>a[0]-b[0]);ns.sort((a,b)=>a[1]-b[1]);
  const lin=(L,k)=>q=>{const o=1-k;for(let i=0;i<L.length-1;i++)if(q<=L[i+1][k])return L[i][o]+(L[i+1][o]-L[i][o])*(q-L[i][k])/(L[i+1][k]-L[i][k]);return L[L.length-1][o]};
  const rz=lin(ew,0),rx=lin(ns,1),gz=x=>rz(x)+4.4,yz=x=>rz(x)-4.3,hx=z=>rx(z)-4.4,line=(a,b,f,st=3)=>{const n=Math.max(1,Math.round((b-a)/st));return[...Array(n+1)].map((_,i)=>{const q=a+(b-a)*i/n;return f(q)})};
  const G={rz,gz,yz,hx};
  G.gate=[307.5,gz(307.5)];                                    // Old Gallery gate, in line with its north door
  G.cse=cee(273.6,-110.75,1,0,3.1,4.2,4.4);G.h8=cee(hx(-300.6),-300.6,1,0,2.6,3.6,3.6);
  G.h4=cee(22.7,-251.95,1,0,3.1,4.2,4.4);                       // lane between Hostel 8 and Hostel 4
  G.h9=cee(-211.8,-184.7,-.565,.825,2.9,3,3);                   // turn to Hostel 9
  G.ar=cee(-57,-147.5,0,-1,1.95,.01,.01);                       // Aryabhatta: straight gate on the edge of the footpath
  const g8=G.h8,h8=z=>[hx(z),z],pv=(a,b)=>line(a,b,h8);
  // walls: k = kind, p = line, g = openings [x,z,half width]
  G.walls=[
    {k:'low',p:[[288.4,-157.6],[283.5,-157.6],[283.5,gz(283.5)],...line(286,464,x=>[x,gz(x)]),[465.9,gz(465.9)],[466.6,-182],[467.4,-170.5]],g:[[...G.gate,2.4]]},
    {k:'yard',p:[[274.9,-205],[273.6,yz(273.6)],...line(276,380,x=>[x,yz(x)]),[380,-213.9],[375.2,-213.7]],g:[[314.5,yz(314.5),2.9]]},
    {k:'cee',p:G.cse.arms[0]},{k:'cee',p:G.cse.arms[1]},{k:'cee',p:line(-110.75-G.cse.half-6,-110.75-G.cse.half,z=>[273.6,z])},{k:'cee',p:line(-110.75+G.cse.half,-110.75+G.cse.half+6,z=>[273.6,z])},
    {k:'host',p:[...pv(-323.6,-300.6-g8.half)]},{k:'host',p:[...line(-300.6+g8.half,-262,h8),[22.7,-251.95-G.h4.half]]},{k:'host',p:[[22.7,-251.95+G.h4.half],[hx(-241.5),-239.5]]},...[0,1].map(i=>({k:'host',p:G.h4.arms[i]})),...[0,1].map(i=>({k:'hall',p:G.h9.arms[i]})),{k:'hall',p:[G.h9.P(-G.h9.half,0),G.h9.P(-G.h9.half-5,0),[-199.6,-172.2],[-196.05,-163.5]]},{k:'host',p:g8.arms[0]},{k:'host',p:g8.arms[1]}];
  // Hostel 8 is closed towards the lane (Jay's drawing): the wall starts at the left post of the Hostel 4 gate, keeps along the lane,
  // steps back behind the Hostel 4 parking, follows the bend and ends at the north-west corner of the hostel
  {const r=S.roads[54].p,o=[],L=i=>{const x=r[i*2+2]-r[i*2-2],z=r[i*2+3]-r[i*2-1],l=Math.hypot(x,z);return[r[i*2]-z/l*3.3,r[i*2+1]+x/l*3.3]},at=x=>{for(let i=2;i<30;i++){const a=L(i),b=L(i+1);if(x<=a[0]&&x>=b[0])return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}};
    if(Math.hypot(r[0]-27.1,r[1]+251.3)<1){const x0=-41,x1=-54.6,D=6.9;G.bay={a:[x1,at(x1)],b:[x0,at(x0)],D};o.push(G.h4.P(-G.h4.e-.05,-G.h4.D));for(let i=3;i<=36;i++){const p=L(i);if(p[0]>x0)o.push(p);else if(p[0]<x1){if(!G.bay.on){G.bay.on=1;o.push(G.bay.b,[x0,G.bay.b[1]-D],[x1,G.bay.a[1]-D],G.bay.a)}o.push(p)}}o.push([-97.5,-293]);G.walls.push({k:'host',p:o,shut:1});G.h8wall=o}
    const i=(S.paths||[]).findIndex(p=>Math.hypot(p[0]+101.6,p[1]+284.9)<1);if(i>=0)S.paths.splice(i,1)[0].off=1}
  // any existing path from a door to the road keeps its way through
  for(const w of G.walls){w.g??=[];if(!w.shut)for(const[x0,z0,x1,z1]of S.paths||[])for(let i=0;i<w.p.length-1;i++){const[a,b]=[w.p[i],w.p[i+1]],dx=x1-x0,dz=z1-z0,ex=b[0]-a[0],ez=b[1]-a[1],q=dx*ez-dz*ex;if(Math.abs(q)<1e-6)continue;const t=((a[0]-x0)*ez-(a[1]-z0)*ex)/q,u=((a[0]-x0)*dz-(a[1]-z0)*dx)/q;if(t>=0&&t<=1.04&&u>=0&&u<=1){w.g.push([x0+dx*t,z0+dz*t,1.9]);(G.cuts??=[]).push([w.k,x0+dx*t,z0+dz*t])}}}
  // cafe: from the middle of the wall that looks at the road, straight out to the road
  const c=S.buildings.find(b=>b.n==='NITS Cafe').p,F=frame(c[2],c[3],c[4],c[5]),t=(()=>{let d=0;for(;d<60;d+=.1){const p=F.f(F.L/2,0,d);if(p[2]>rz(p[0])-2.9)break}return d})();
  // the path meets the road at an angle, so the gate goes back until both posts and the beam are well clear of the road edge
  let gd=t-1.7;const off=d=>[-3.6,-1.8,0,1.8,3.6].every(a=>{const p=F.f(F.L/2+a,0,d+.4);return p[2]<rz(p[0])-2.9-1.5});while(gd>9&&!off(gd))gd-=.1;G.cafe={F,u:F.L/2,L:t,gd};
  // hostel drive: from the gate, bending north to the open hall
  {const a=g8.P(0,-g8.D),A=[a[0]+.4,a[1]],C=[14.9,-300.9],B=[15.3,-309.2];G.drive=[...Array(15)].map((_,i)=>{const t=i/14,u=1-t;return[u*u*A[0]+2*u*t*C[0]+t*t*B[0],u*u*A[1]+2*u*t*C[1]+t*t*B[1]]})}
  // flower garden limits: how far south the beds may go
  G.back=x=>x<343?-174.6:x<389?-165.4:x<417?-161:-169.2;
  // ---- places where no tree, shrub or lamp may stand
  const Z=G.clear=[[282,-193,344,-172,0],[342,-196,470,-164.5,0],[386,-166,418,-160,0],[271.5,-216,381.5,-194.5,0],[262,-121.5,276,-100.5,0],[11,-311,27,-290.5,0],[13,-262,26,-241,0],[-223.5,-194,-201,-173.5,0],[-224,-190,-182,-143,0],[-93,-150,35,-145.5,0],[-70,-147,-49,-117,0]];
  for(const w of G.walls)for(let i=0;i<w.p.length-1;i++){const F=frame(...w.p[i],...w.p[i+1]);for(let u=0;u<=F.L;u+=1.5){const p=F.f(u,0,0);Z.push([p[0]-1.2,p[2]-1.2,p[0]+1.2,p[2]+1.2,0])}}
  for(let d=0;d<t;d+=2){const p=F.f(F.L/2,0,d),r=d<9?8:5.4;Z.push([p[0]-r,p[2]-r,p[0]+r,p[2]+r,0])}
  if(G.bay)Z.push([G.bay.a[0]-1,G.bay.b[1]-G.bay.D-1.5,G.bay.b[0]+1,G.bay.b[1]+1,0]);
  G.noLamp=(x,z)=>G.h8wall?.some((p,i,L)=>i&&dseg(x,z,L[i-1],p)<.7)||G.bay&&x>G.bay.a[0]-.6&&x<G.bay.b[0]+.6&&z<G.bay.b[1]+1&&z>G.bay.b[1]-9||Math.hypot(x-G.gate[0],z-G.gate[1])<3.6||Math.hypot(x-g8.x,z-g8.z)<g8.half||[G.cse,G.h4,G.h9,G.ar].some(c=>Math.hypot(x-c.x,z-c.z)<c.half+.6)||Math.abs(x+57)<3.4&&Math.abs(z+151)<4||x>-205&&x<-196&&z>-162&&z<-157;
  // beds as [x0,x1,v0,v1,mix]: v is the distance from the garden wall
  G.beds=[];const cut=[[285.2,304.6],[310.4,326],[327.8,342.6],[344.4,360],[361.8,377.4],[379.2,395],[396.8,412.6],[414.4,430],[431.8,447],[448.8,464.2]];cut.forEach(([a,b],i)=>{for(let j=0,v=1.1;;j++,v+=2.95){const e=v+2.05;if(Math.max(gz(a),gz(b))+e>Math.min(G.back(a),G.back(b),G.back((a+b)/2)))break;G.beds.push([a,b,v,e,j%5===4?3:(i+j)%5===2?2:j%2])}});
  return G}

export function drawGrounds(W,G_,S,hy,Q){const P=S.grounds,signs=[],gy=(x,z)=>Math.max(hy(x,z),.35),put=(F,u,y,d,w,h,text,o)=>signs.push({text,w,h,p:F.f(u,y,d),ry:Math.atan2(F.N[0],F.N[2]),o});
  // a length of wall whose top and foot follow the ground
  const run=(F,u0,u1,h0,h1,d0,d1,c,k)=>{const f=F.f,g=u=>{const p=f(u,0,0);return gy(p[0],p[2])},A=g(u0),B=g(u1),a=(u,h,d)=>f(u,(u===u0?A:B)+h,d),N=F.N;W.quad(a(u0,h0,d1),a(u1,h0,d1),a(u1,h1,d1),a(u0,h1,d1),N,c,k);W.quad(a(u0,h0,d0),a(u1,h0,d0),a(u1,h1,d0),a(u0,h1,d0),M(N),c,k);W.quad(a(u0,h1,d0),a(u1,h1,d0),a(u1,h1,d1),a(u0,h1,d1),[0,1,0],c,k);if(h0>0)W.quad(a(u0,h0,d0),a(u1,h0,d0),a(u1,h0,d1),a(u0,h0,d1),[0,-1,0],c,k);for(const[u,s]of[[u0,-1],[u1,1]])W.quad(a(u,h0,d0),a(u,h0,d1),a(u,h1,d1),a(u,h1,d0),F.U.map(v=>v*s),c,k)};
  const K={low:{h:1.24,t:.12,c:CREAM,cope:COPE,pil:3.6,ph:1.72},yard:{h:1.05,t:.12,c:BUFF,cope:hex('#8c7a5e'),pil:3.4,ph:1.95,rail:1.85},cee:{h:1.75,t:.13,c:hex('#e2dccb'),cope:hex('#a86a4a'),pil:99,ph:1.95},host:{h:1.7,t:.13,c:PINK,cope:COPE,pil:3.8,ph:1.95},hall:{h:1.7,t:.13,c:hex('#e6e1d6'),cope:hex('#a8432f'),pil:3.8,ph:1.95}};
  const pillar=(x,z,h,r,c,cp,F)=>{const y=gy(x,z),E=frame(x-F.U[0]*r,z-F.U[2]*r,x+F.U[0]*r,z+F.U[2]*r);W.box(E,0,2*r,y-1,y+h,-r,r,J(c,.04),8);W.box(E,-.05,2*r+.05,y+h,y+h+.08,-r-.05,r+.05,cp,2)};
  for(const w of P.walls){const k=K[w.k];let acc=0;const open=(x,z)=>w.g.some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]);
    for(let i=0;i<w.p.length-1;i++){const F=frame(...w.p[i],...w.p[i+1]),n=Math.max(1,Math.round(F.L/.6));let s=null;const flush=e=>{if(s===null)return;const m=Math.max(1,Math.round((e-s)/2.4));for(let q=0;q<m;q++){const a=s+(e-s)*q/m,b=s+(e-s)*(q+1)/m;run(F,a,b,-1,k.h,-k.t,k.t,J(k.c,.03),8);run(F,a,b,k.h,k.h+.08,-k.t-.05,k.t+.05,k.cope,2);if(k.rail){for(const H of[k.h+.18,k.rail-.06])run(F,a,b,H,H+.045,-.02,.02,IRON,5);for(let u=a+.1;u<b;u+=.17)run(F,u,u+.022,k.h+.08,k.rail,-.011,.011,IRON,5)}}s=null};
      for(let j=0;j<n;j++){const u=F.L*(j+.5)/n,p=F.f(u,0,0);if(open(p[0],p[2]))flush(F.L*j/n);else if(s===null)s=F.L*j/n}flush(F.L);
      for(let u=(k.pil-acc)%k.pil;u<F.L;u+=k.pil){const p=F.f(u,0,0);if(!w.g.some(q=>Math.hypot(q[0]-p[0],q[1]-p[2])<q[2]+.7))pillar(p[0],p[2],k.ph,.17,k.c,k.cope,F)}acc=(acc+F.L)%k.pil;
      for(const q of w.g){if(dseg(q[0],q[1],w.p[i],w.p[i+1])>.2)continue;const u=(q[0]-w.p[i][0])*F.U[0]+(q[1]-w.p[i][1])*F.U[2];if(u<0||u>F.L)continue;if(q[2]<2)for(const s of[-1,1]){const p=F.f(u+s*(q[2]+.1),0,0);pillar(p[0],p[2],k.ph+.12,.2,k.c,k.cope,F)}}}}
  // paving that follows the ground, on a grid along a frame, only where ok(x,z)
  const pave=(F,u0,u1,d0,d1,c,s=.95,ok,lift=.055)=>{for(let a=u0;a<u1-.05;a+=s)for(let d=d0;d<d1-.05;d+=s){const b=Math.min(u1,a+s),e=Math.min(d1,d+s),m=F.f((a+b)/2,0,(d+e)/2);if(ok&&!ok(m[0],m[2]))continue;const h=(u,v)=>{const p=F.f(u,0,v);return[p[0],gy(p[0],p[2])+lift,p[2]]};W.quad(h(a,e),h(b,e),h(b,d),h(a,d),[0,1,0],J(c,.09),2);(S.paved??=[]).push([m[0]-s*.62,m[2]-s*.62,m[0]+s*.62,m[2]+s*.62])}};
  // iron leaf, hinged at a, swung open to b (points on the ground)
  const leaf=(a,b,h,c=IRON)=>{const F=frame(...a,...b),y=Math.max(gy(...a),gy(...b))+.06;for(const Y of[.08,h*.5,h-.05])W.box(F,0,F.L,y+Y,y+Y+.05,-.025,.025,c,5);for(const u of[0,F.L-.05])W.box(F,u,u+.05,y+.03,y+h,-.025,.025,c,5);for(let u=.14;u<F.L-.06;u+=.14)W.box(F,u,u+.022,y+.1,y+h-.02,-.011,.011,c,5);W.box(F,.05,F.L-.05,y+.1,y+h*.42,-.008,.008,c.map(v=>v*1.3),5)};

  // ---------- C-shaped gates: posts, beam with the name, two open leaves, paved court in front ----------
  const gateC=(C,k,H,name,o)=>{const T=[-C.oz,C.ox],a=C.P(-C.e-.05,-C.D),b=C.P(C.e+.05,-C.D);let F=frame(...a,...b);if(F.N[0]*C.ox+F.N[2]*C.oz<0)F=frame(...b,...a);const L=F.L,y=Math.max(gy(...a),gy(...b),gy(...C.P(0,-C.D)));
    for(const u of[0,L]){W.box(F,u-.32,u+.32,y-1.2,y+H,-.32,.32,J(k.c,.02),8);W.box(F,u-.38,u+.38,y-1,y+.5,-.38,.38,[.26,.25,.24],2);W.box(F,u-.4,u+.4,y+H,y+H+.12,-.4,.4,k.cope,2);W.box(F,u-.34,u+.34,y+1.9,y+2.0,-.34,.34,k.cope,2)}
    W.box(F,.3,L-.3,y+H-1.0,y+H-.05,-.2,.2,J(k.c,.02),8);W.box(F,-.5,L+.5,y+H+.12,y+H+.26,-.5,.5,k.cope,2);put(F,L/2,y+H-.53,.225,Math.min(L-1,o.w||6),.78,name,o.s);
    const h=C.w*.96;for(const s of[-1,1]){const p=C.P(s*(C.w-.02),-C.D-.1),q=o.fold?C.P(s*(C.w+.35+h),-C.D-.62):C.P(s*(C.w+.12),-C.D-.1-h);leaf(o.fold?C.P(s*(C.w+.35),-C.D-.45):p,q,1.75)}
    const E=frame(C.P(-C.half,0)[0],C.P(-C.half,0)[1],C.P(C.half,0)[0],C.P(C.half,0)[1]),in_=(x,z)=>{const t=(x-C.x)*T[0]+(z-C.z)*T[1],d=(x-C.x)*C.ox+(z-C.z)*C.oz;if(d>0)return Math.abs(t)<C.half-.2&&!Q.near(x,z,1)?.d<0?false:Math.abs(t)<C.half-.2&&(Q.near(x,z,1)?.d??9)>.02;const q=Math.max(0,Math.abs(t)-C.e)/C.R,r=-d/C.D;return q*q+r*r<.97&&(Q.near(x,z,1)?.d??9)>.02};const s=E.N[0]*C.ox+E.N[2]*C.oz>0?1:-1;pave(E,0,E.L,s>0?-C.D-.2:-2.2,s>0?2.2:C.D+.2,o.pave||PAVE,.9,in_)};
  gateC(P.cse,K.cee,4.9,'DEPARTMENT OF CSE AND ECE',{w:5.6,s:{bg:'#24324a',fg:'#eef0f2',k:.72}});
  gateC(P.h8,K.host,4.7,['HOSTEL - 8','M. VISVESVARAYA'],{w:4.6,fold:1,s:{bg:'#e6e2d4',fg:'#24416f',k:.8}});
  gateC(P.h4,K.host,4.9,['HOSTEL - 4','LACHIT BORPHUKAN'],{w:5.4,s:{bg:'#e6e2d4',fg:'#24416f',k:.8}});
  gateC(P.h9,K.hall,4.8,['HOSTEL - 9','NATIONAL INSTITUTE OF TECHNOLOGY SILCHAR'],{w:5.4,s:{bg:'#7c2a22',fg:'#f6efe2',k:.8}});
  gateC(P.ar,{c:hex('#dbdad2'),cope:hex('#9c4a32')},4.5,'ARYABHATTA HOSTEL',{w:4.8,s:{bg:'#e9e4c8',fg:'#27357c',k:.8}});
  // Aryabhatta court: a straight walk in from the gate, then a cross path that joins the doors of the two wings, all with a low kerb
  {const c=hex('#a79d8c'),A=frame(-59.15,-136.1,-54.85,-136.1),B=frame(-69.75,-131.9,-49.55,-131.9),k=(a,b)=>{const F=frame(...a,...b),n=Math.ceil(F.L/1.2);for(let q=0;q<n;q++)run(F,F.L*q/n,F.L*(q+1)/n,-.3,.13,-.08,.08,J([.52,.5,.46],.05),2)};
   pave(A,0,4.3,0,11.4,c,.86);pave(A,0,4.3,11.4,17,c,.86,(x,z)=>(Q.near(x,z,1)?.d??9)>.05);pave(B,0,20.2,0,4.2,c,.84);
   for(const[a,b]of[[[-59.23,-147.1],[-59.23,-136.18]],[[-54.77,-147.1],[-54.77,-136.18]],[[-59.23,-136.18],[-66.6,-136.18]],[[-54.77,-136.18],[-52.7,-136.18]],[[-66.6,-131.82],[-52.7,-131.82]]])k(a,b)}
  // paved link from the west door of CSE and ECE to the lane beside it
  pave(frame(173,-75.6,177.4,-75.6),0,4.4,-6,0,PAVE,1,(x,z)=>(Q.near(x,z,1)?.d??9)>.03);
  {const D=P.drive;for(let i=0;i<D.length-1;i++){const a=D[i],b=D[i+1],A=D[Math.max(0,i-1)],B=D[Math.min(D.length-1,i+2)],n=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return[(q[1]-p[1])/l,-(q[0]-p[0])/l]},n0=n(A,b),n1=n(a,B);for(let j=0;j<4;j++){const h=(p,m,t)=>{const x=p[0]+m[0]*t,z=p[1]+m[1]*t;return[x,gy(x,z)+.055,z]},t0=-2.4+j*1.2,t1=t0+1.2;W.quad(h(a,n0,t1),h(b,n1,t1),h(b,n1,t0),h(a,n0,t0),[0,1,0],J(PAVE,.08),2);const m=h(a,n0,(t0+t1)/2);(S.paved??=[]).push([m[0]-.95,m[2]-.95,m[0]+.95,m[2]+.95])}for(const s of[-1,1]){const p=[a[0]+n0[0]*s*2.5,a[1]+n0[1]*s*2.5],q=[b[0]+n1[0]*s*2.5,b[1]+n1[1]*s*2.5];run(frame(...p,...q),0,Math.hypot(q[0]-p[0],q[1]-p[1]),-.4,.16,-.07,.07,i%2?[.62,.6,.55]:[.05,.05,.055],2)}}}

  // ---------- Old Gallery gate and path ----------
  {const[x,z]=P.gate,F=frame(x+2.4,z,x-2.4,z),E=F.N[2]<0?F:frame(x-2.4,z,x+2.4,z),y=gy(x,z),c=hex('#dcc8a6');for(const u of[0,E.L]){W.box(E,u-.26,u+.26,y-1,y+2.15,-.26,.26,J(c,.03),8);W.box(E,u-.33,u+.33,y+2.15,y+2.27,-.33,.33,COPE,2);W.box(E,u-.12,u+.12,y+2.27,y+2.5,-.12,.12,[.85,.82,.7],5)}
    leaf([x-2.1,z+.1],[x-2.2,z+2.1],1.45);leaf([x+2.1,z+.1],[x+2.2,z+2.1],1.45);const B=frame(x+3.1,z-.02,x+6.5,z-.02),A=B.N[2]<0?B:frame(x+6.5,z-.02,x+3.1,z-.02);for(const u of[.1,3.3])W.box(A,u-.04,u+.04,y-.5,y+1.85,-.04,.04,[.3,.3,.3],5);W.box(A,0,3.4,y+1.1,y+1.85,-.03,.03,[.25,.25,.26],5);put(A,1.7,y+1.48,.05,3.3,.68,'OLD GALLERY',{bg:'#e9e4c8',fg:'#24416f',k:.78});
    pave(frame(x-1.6,z-1.6,x+1.6,z-1.6),0,3.2,-(-172-z+1.7),0,hex('#8a5444'),.8,(X,Z)=>(Q.near(X,Z,1)?.d??9)>.05)}

  // ---------- workshop yard: paved court, green-roofed two-wheeler shed, rows of cycles and motorbikes ----------
  {const b=S.buildings.find(b=>b.k==='workshop').p,F0=frame(b[8],b[9],b[10],b[11]),F=F0.N[2]>0?F0:frame(b[10],b[11],b[8],b[9]),yard=[[274.2,-204.9],[274.2,P.yz(274.2)-.2],[327,P.yz(327)-.2],[379.6,P.yz(379.6)-.2],[379.6,-213.7]],ok=(x,z)=>inP(yard,x,z)&&(x-b[10])*F.N[0]+(z-b[11])*F.N[2]>.1||Math.abs(x-314.5)<2.7&&z>P.yz(x)-.3&&(Q.near(x,z,1)?.d??9)>.03;
    pave(frame(274,-192,380,-192),0,106,0,22.5,PAVE,1.25,ok);
    const x=314.5,z=P.yz(x),y=gy(x,z);for(const s of[-1,1]){const E=frame(x+s*3-.28,z,x+s*3+.28,z);W.box(E,0,.56,y-1,y+4.1,-.28,.28,J(BUFF,.03),8);W.box(E,-.07,.63,y+4.1,y+4.22,-.35,.35,hex('#8c7a5e'),2);leaf([x+s*2.65,z-.1],[x+s*2.8,z-2.6],1.8)}
    {const E=frame(x+3,z,x-3,z),A=E.N[2]>0?E:frame(x-3,z,x+3,z);W.box(A,.2,5.8,y+3.2,y+4.05,-.1,.1,hex('#1d5b3c'),7);put(A,3,y+3.62,.125,5.3,.72,['BICYCLE AND BIKE PARKING','MECHANICAL WORKSHOP'],{bg:'#1c5a3b',fg:'#f3f6ee',k:.78})}
    // shed: open to the yard on the north and east, its back to the road wall
    const g=hex('#3f8f5a'),A=frame(284,P.yz(284)-.75,307,P.yz(307)-.75),n=A.N[2]>0?-1:1,f=(u,Y,d)=>A.f(u,Y,d*n);let Y=0;for(let u=0;u<=23;u+=4)for(const d of[0,5]){const p=f(u,0,d);Y=Math.max(Y,gy(p[0],p[2]))}
    for(let u=.2;u<=A.L;u+=(A.L-.4)/5)for(const d of[.1,4.9]){const p=f(u,0,d),E=frame(p[0]-.05,p[2],p[0]+.05,p[2]);W.box(E,0,.1,Y-1,Y+(d<1?2.35:2.95),-.05,.05,[.35,.36,.37],5)}
    for(const[d,h]of[[.1,2.35],[4.9,2.95]]){const p=f(0,0,d),q=f(A.L,0,d);W.box(frame(p[0],p[2],q[0],q[2]),0,A.L,Y+h-.02,Y+h+.08,-.04,.04,[.35,.36,.37],5)}
    W.quad(f(-.4,Y+2.4,-.45),f(A.L+.4,Y+2.4,-.45),f(A.L+.4,Y+3.12,5.5),f(-.4,Y+3.12,5.5),null,g,4);W.quad(f(-.4,Y+2.36,-.45),f(A.L+.4,Y+2.36,-.45),f(A.L+.4,Y+3.08,5.5),f(-.4,Y+3.08,5.5),[0,-1,0],g.map(v=>v*.5),4);
    // motorbike: nose along +d of its frame
    const moto=(F,u,d)=>{const p0=F.f(u,0,d),y=gy(p0[0],p0[2])+.06,c=J(hex(['#7d1512','#16181c','#1c3f7a','#26282b','#8a8d90'][rnd()*5|0]),.1),blk=[.022,.022,.024];for(const q of[-.66,.66])for(let i=0;i<12;i++){const a=i/12*6.2832,b=(i+1)/12*6.2832,R=(t,r,s)=>F.f(u+s,y+.31+Math.sin(t)*r,d+q+Math.cos(t)*r);for(const s of[-.05,.05])W.quad(R(a,.31,s),R(b,.31,s),R(b,.19,s),R(a,.19,s),F.U.map(v=>v*Math.sign(s)),blk,5);const m=(a+b)/2;W.quad(R(a,.31,-.05),R(b,.31,-.05),R(b,.31,.05),R(a,.31,.05),[F.N[0]*Math.cos(m),Math.sin(m),F.N[2]*Math.cos(m)],blk,5)}
      W.box(F,u-.13,u+.13,y+.24,y+.56,d-.24,d+.24,[.2,.2,.21],6);W.box(F,u-.15,u+.15,y+.66,y+.93,d+.02,d+.46,c,5);W.box(F,u-.13,u+.13,y+.68,y+.82,d-.72,d+.04,blk,5);W.box(F,u-.1,u+.1,y+.55,y+.7,d-.85,d-.3,c,5);W.box(F,u-.05,u+.05,y+.35,y+1.02,d+.5,d+.6,[.3,.3,.31],6);W.box(F,u-.34,u+.34,y+1.02,y+1.06,d+.4,d+.45,blk,5);W.box(F,u-.09,u+.09,y+.82,y+1.0,d+.58,d+.68,[.6,.6,.56],6);W.box(F,u+.13,u+.2,y+.24,y+.32,d-.85,d+.1,[.4,.4,.41],6)};
    P.moto=moto;const p=f(0,0,2.3),q=f(A.L,0,2.3),R0=frame(p[0],p[2],q[0],q[2]);for(let u=.8;u<A.L-.5;u+=.92)if(rnd()<.86)moto(R0,u,0);
    const Fb=F;for(let u=30;u<Fb.L-3;u+=1.05){const m=Fb.f(u,0,2.2);if(m[0]<329||m[0]>371||rnd()<.18)continue;if(m[0]<350)bike(W,Fb,u,gy(m[0],m[2])+.06,2.2);else moto(Fb,u,2.2)}}

  // ---------- NITS Cafe: way in from the main road, paved front, canopy, tables ----------
  {const{F,u,L,gd}=P.cafe,b=S.buildings.find(b=>b.n==='NITS Cafe'),y=Math.max(b.y+.17,gy(F.f(u,0,1)[0],F.f(u,0,1)[2])+.1),g=(U,d)=>{const p=F.f(U,0,d);return gy(p[0],p[2])},ok=(x,z)=>(Q.near(x,z,1)?.d??9)>.03&&z<P.rz(x);
    pave(F,u-7,u+7,0,7,hex('#a08c78'),1,ok);pave(F,u-2.6,u+2.6,7,L-11,PAVE,1.04,ok);pave(F,u-2.6,u+2.6,L-11,L+7,PAVE,.4,ok);
    for(const s of[-1,1]){for(let d=7;d<L+7;d+=1.2){const p=F.f(u+s*2.75,0,d),q=F.f(u+s*2.75,0,d+1.2);if(q[2]>P.rz(q[0])-2.9-.35)break;const E=frame(p[0],p[2],q[0],q[2]);run(E,0,E.L,-.4,.17,-.07,.07,(d/1.2|0)%2?[.62,.6,.55]:COPE,2)}
      const e=F.f(u+s*3.1,0,gd);const E=frame(e[0],e[2],e[0]+F.U[0]*.5,e[2]+F.U[2]*.5),Y=gy(e[0],e[2]);W.box(E,-.25,.25,Y-1,Y+2.9,-.25,.25,J(CREAM,.03),8);W.box(E,-.32,.32,Y+2.9,Y+3.02,-.32,.32,COPE,2)}
    {const e=F.f(u-3.1,0,gd),Y=gy(e[0],e[2]);W.box(F,u-3,u+3,Y+2.95,Y+3.75,gd-.08,gd+.08,hex('#6b1c24'),7);put(F,u,Y+3.35,gd+.11,5.6,.68,'NITS CAFE',{bg:'#7a1f28',fg:'#fff2d2',k:.8})}
    portal(W,G_,F,u,y,6,2.6,{dw:2.6,wall:CREAM,trim:hex('#e6dcc6'),leaf:hex('#5a3522'),hip:0},g(u,3.6));put(F,u,y+3.6,2.5,5,.8,'NITS CAFE',{bg:'#7a1f28',fg:'#fff2d2',k:.8});W.box(F,u-2.55,u+2.55,y+3.1,y+4.03,2.36,2.46,[.25,.25,.26],5);
    for(const[U,d]of[[u-5.2,2.6],[u-5.4,5.4],[u+5.2,2.6],[u+5.4,5.4]]){const Y=g(U,d)+.06;W.box(F,U-.05,U+.05,Y,Y+.72,d-.05,d+.05,IRON,5);W.box(F,U-.45,U+.45,Y+.72,Y+.76,d-.45,d+.45,hex('#8a2a24'),4);for(const[a,c]of[[-.8,0],[.8,0],[0,-.8],[0,.8]]){const X=U+a,D=d+c;W.box(F,X-.2,X+.2,Y+.42,Y+.46,D-.2,D+.2,hex('#a8322a'),4);for(const i of[-.17,.13])for(const j of[-.17,.13])W.box(F,X+i,X+i+.04,Y,Y+.42,D+j,D+j+.04,IRON,5);const bx=a?Math.sign(a)*.18:0,bd=c?Math.sign(c)*.18:0;W.box(F,X+(a?bx-.02:-.2),X+(a?bx+.02:.2),Y+.46,Y+.88,D+(c?bd-.02:-.2),D+(c?bd+.02:.2),hex('#a8322a'),4)}}}

  // ---------- beds of the marigold garden: soil edged with tilted bricks ----------
  const wz=P.gz;for(const[a,b,v0,v1]of P.beds){const n=Math.ceil((b-a)/1.6);for(let i=0;i<n;i++){const x0=a+(b-a)*i/n,x1=a+(b-a)*(i+1)/n,h=(x,v,l)=>{const z=wz(x)+v;return[x,gy(x,z)+l,z]};if(!bedOK(P,S,(x0+x1)/2,wz((x0+x1)/2)+(v0+v1)/2))continue;W.quad(h(x0,v1,.07),h(x1,v1,.07),h(x1,v0,.07),h(x0,v0,.07),[0,1,0],J(SOIL,.12),0);(S.paved??=[]).push([x0,wz(x0)+v0,x1,wz(x1)+v1]);
      for(const v of[v0,v1]){const A=h(x0,v,0),B=h(x1,v,0),E=frame(A[0],A[2],B[0],B[2]);run(E,0,E.L,-.15,.15,-.05,.05,J(hex('#97503c'),.12),2)}}}
  // ---------- Hostel 4 parking: a paved bay in the Hostel 8 wall, open to the lane, under a tin roof ----------
  if(P.bay){const{a,b,D}=P.bay,F0=frame(...a,...b),F=F0.N[2]>0?F0:frame(...b,...a),L=F.L,f=F.f,st=[.33,.34,.35],tin=[.36,.38,.40];pave(F,.1,L-.1,-D+.2,1.0,hex('#8f8a80'),.95,(x,z)=>(Q.near(x,z,1)?.d??9)>.02);
    let Y=0;for(let u=0;u<=L;u+=2)for(const d of[-D,-.8]){const p=f(u,0,d);Y=Math.max(Y,gy(p[0],p[2]))}
    for(let i=0;i<=4;i++)for(const[d,h]of[[-D+.45,2.25],[-1.3,2.75]]){const u=.35+(L-.7)*i/4;W.box(F,u-.05,u+.05,Y-1.5,Y+h,d-.05,d+.05,st,5)}
    for(const[d,h]of[[-D+.45,2.25],[-1.3,2.75]])W.box(F,.1,L-.1,Y+h-.02,Y+h+.07,d-.04,d+.04,st,5);
    const R=(u,d,k=0)=>f(u,Y+2.32+(d+D-.45)/(D-1.75)*.5-k,d);W.quad(R(0,-D+.2),R(L,-D+.2),R(L,-.85),R(0,-.85),null,tin,4);W.quad(R(0,-.85,.04),R(L,-.85,.04),R(L,-D+.2,.04),R(0,-D+.2,.04),[0,-1,0],tin.map(v=>v*.6),4);
    W.box(F,L/2-2.6,L/2+2.6,Y+2.86,Y+3.5,-1.0,-.92,hex('#1f3f6f'),7);put(F,L/2,Y+3.18,-.895,5.1,.58,'HOSTEL 4 PARKING',{bg:'#1f3f6f',fg:'#f3f6f8',k:.78});
    const g=(u,d)=>{const p=f(u,0,d);return gy(p[0],p[2])+.06};for(let u=.95;u<L*.46;u+=.66)if(rnd()<.88)bike(W,F,u,g(u,-4.4),-4.4);for(let u=L*.52;u<L-.8;u+=.98)if(rnd()<.9)P.moto(F,u,-4.3)}
  return signs}
const bedOK=(P,S,x,z)=>{for(const[x0,z0,x1,z1]of S.paths||[])if(dseg(x,z,[x0,z0],[x1,z1])<2.2)return false;for(const b of S.buildings){const p=b.p;if(Math.abs(p[0]-x)>90||Math.abs(p[1]-z)>60)continue;for(let i=0;i<p.length;i+=2)if(dseg(x,z,[p[i],p[i+1]],[p[(i+2)%p.length],p[(i+3)%p.length]])<1.6)return false}return true};

// Marigolds and a few other winter flowers as instanced plants, each a crossed pair of leafy cards with a bloom-covered top
export function flowers({T,S,hy,wrap,DAY}){const P=S.grounds,KIND=[['#ee7a0c','#f28a16','#e2690a'],['#f0b012','#f6c22a','#eba50c'],['#b8400f','#dd6a12','#a5330e'],['#d9d2d8','#c23f70','#a8244a']],out=[];let sd=77;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const tex=c=>{const N=256,k=document.createElement('canvas');k.width=N*2;k.height=N;const g=k.getContext('2d');
    const leafs=(ox,n,y0,y1)=>{for(let i=0;i<n;i++){const t=r(),y=y0+(y1-y0)*r(),x=ox+N*(.12+.76*r()),a=r()*6.28,l=9+r()*13;g.fillStyle=['#4f8a30','#5f9a38','#417526','#74ad44'][r()*4|0];g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.ellipse(0,0,l,l*.3,0,0,7);g.fill();g.restore()}},
      shade=(h,k)=>{const v=[1,3,5].map(i=>Math.max(0,Math.min(255,parseInt(h.slice(i,i+2),16)*k))|0);return`rgb(${v})`},
      // a pompom head: rings of small ruffled petals, darker underneath, lighter towards the light
      bloom=(x,y,R)=>{const m=c[r()*c.length|0],sq=.78+r()*.2;g.save();g.translate(x,y);g.rotate(r()*6.28);g.scale(1,sq);g.fillStyle=shade(m,.52);g.beginPath();g.arc(0,R*.12,R*.98,0,7);g.fill();for(let j=0;j<5;j++){const q=R*(.84-j*.2),n=Math.max(3,15-j*3);for(let i=0;i<n;i++){const t=i/n*6.283+j*.5+r()*.3,px=Math.cos(t)*q,pz=Math.sin(t)*q,l=R*(.25-j*.018);g.fillStyle=shade(m,.62);g.beginPath();g.ellipse(px,pz+R*.05,l*1.1,l*.78,t,0,7);g.fill();g.fillStyle=shade(m,.84+j*.045+r()*.2);g.beginPath();g.ellipse(px,pz,l,l*.64,t,0,7);g.fill()}}g.restore()};
    leafs(0,230,78,250);for(let i=0;i<30;i++)bloom(N*(.1+.8*r()),16+Math.pow(r(),1.4)*120,10+r()*5);
    g.save();g.beginPath();g.arc(N*1.5,N/2,N*.48,0,7);g.clip();leafs(N,300,4,252);for(let i=0;i<46;i++){const a=i*2.4,q=N*.44*Math.sqrt((i+.5)/46)+r()*5;bloom(N*1.5+Math.cos(a)*q,N/2+Math.sin(a)*q,10+r()*5.5)}g.restore();
    const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
  // geometry: three upright cards and one cap
  const p=[],n=[],u=[],ix=[];for(let i=0;i<3;i++){const a=i*Math.PI/3,c=Math.cos(a)*.5,s=Math.sin(a)*.5,b=p.length/3;p.push(-c,0,-s,c,0,s,c,1,s,-c,1,-s);for(const y of[0,0,1,1])n.push(0,1,0);u.push(0,0,.5,0,.5,1,0,1);ix.push(b,b+1,b+2,b,b+2,b+3)}{const b=p.length/3,q=[[-.56,.58,-.56,.5,0],[.56,.58,-.56,1,0],[.56,.58,.56,1,1],[-.56,.58,.56,.5,1],[0,.98,0,.75,.5]];for(const[x,y,z,U,V]of q){p.push(x,y,z);const l=Math.hypot(x*.7,1,z*.7);n.push(x*.7/l,1/l,z*.7/l);u.push(U,V)}ix.push(b,b+4,b+1,b+1,b+4,b+2,b+2,b+4,b+3,b+3,b+4,b)}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('normal',new T.Float32BufferAttribute(n,3));geo.setAttribute('uv',new T.Float32BufferAttribute(u,2));geo.setIndex(ix);
  const L=new Map();for(const[a,b,v0,v1,k]of P.beds)for(let x=a+.25;x<b-.15;x+=.47)for(let v=v0+.26;v<v1-.1;v+=.5){const X=x+(r()-.5)*.2,Z=P.gz(X)+v+(r()-.5)*.2;if(!L.ok)L.ok=new Map();const q=(X/1.5|0)+'_'+(Z/1.5|0);let o=L.ok.get(q);if(o===undefined)L.ok.set(q,o=bedOK(P,S,X,Z));if(!o||r()<.04)continue;const y=hy(X,Z);if(y<.35)continue;const kk=k*10+Math.min(3,Math.floor((x-283)/46));(L.get(kk)||L.set(kk,[]).get(kk)).push([X,y,Z])}
  L.delete('ok');const mats=KIND.map(c=>{const m=new T.MeshLambertMaterial({map:tex(c),alphaTest:.35,side:T.DoubleSide});m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;/*flowers*/')};wrap(m);return m}),m4=new T.Matrix4(),qt=new T.Quaternion(),up=new T.Vector3(0,1,0),c3=new T.Color();let total=0;
  for(const[kk,a]of L){if(!Array.isArray(a))continue;const m=new T.InstancedMesh(geo,mats[Math.floor(kk/10)],a.length);a.forEach(([x,y,z],i)=>{const h=.42+r()*.24,w=.56+r()*.2;qt.setFromAxisAngle(up,r()*6.283);m4.compose(new T.Vector3(x,y+.03,z),qt,new T.Vector3(w,h,w));m.setMatrixAt(i,m4);const g=.82+r()*.36;m.setColorAt(i,c3.setRGB(g,g*(.92+r()*.12),g))});m.computeBoundingSphere();m.receiveShadow=true;m.castShadow=false;out.push(m);total+=a.length}
  out.total=total;return out}
