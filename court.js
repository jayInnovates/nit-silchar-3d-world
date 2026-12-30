// Food Court beside the stadium road, rebuilt from labelled campus photos and the satellite outline: a curved two-storey
// block whose road end is an open stage under a steel-framed roof, a porch with a balcony, a green-roofed verandah block
// and a single-storey round end. Students use the stage for Chhath Puja and for dance and singing practice.
import{hex,rnd,frame,cap,edges,facade,prism}from'./build.js';
const J=(c,j=.05)=>{const k=1+(rnd()-.5)*2*j;return c.map(x=>x*k)},mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
export function court(W,G,S,hy,put){
  const b=S.buildings.find(b=>b.n==='Food Court');if(!b)return;const gy=(x,z)=>Math.max(hy(x,z),.4),SO=S.solid??=[];
  const wh=hex('#e2e0d9'),tr=hex('#e9e7e0'),blk=[.045,.047,.055],steel=[.10,.10,.105],dark=hex('#4b4c4f'),con=hex('#a19c90'),strip=[.62,.62,.6];
  let g0=0;for(const[x,z]of[[-383,-245],[-379,-236],[-386,-243],[-376.5,-232.5]])g0=Math.max(g0,gy(x,z));const Y=Math.max(b.y+.35,g0+1.02),FH=3.2,TOP=2*FH;
  const O={wall:wh,trim:tr,bay:3.4,ww:2.1,wh:1.5,shade:.55,slab:.25,fh:FH,ac:0,np:1,min:2};
  // white wall down to the soil with a black band that follows the ground
  const base=F=>{const n=Math.max(1,Math.round(F.L/2)),h=u=>{const p=F.f(u,0,.3);return gy(p[0],p[2])};W.quad(F.f(0,Y-3,0),F.f(F.L,Y-3,0),F.f(F.L,Y+.02,0),F.f(0,Y+.02,0),F.N,wh);for(let i=0;i<n;i++){const a=F.L*i/n,c=F.L*(i+1)/n,t=u=>Math.min(Y+.75,h(u)+.55);W.quad(F.f(a,Y-3,.05),F.f(c,Y-3,.05),F.f(c,t(c),.05),F.f(a,t(a),.05),F.N,blk);W.quad(F.f(a,t(a),0),F.f(c,t(c),0),F.f(c,t(c),.05),F.f(a,t(a),.05),[0,1,0],blk)}};
  // stations across the curved block: outer edge, inner edge
  const A=[[-383,-245],[-378,-250],[-373,-249.9],[-368,-249.8],[-360,-244.5],[-355,-236.5],[-352,-229],[-349.6,-226.3]],B=[[-376.5,-232.5],[-372.6,-232.7],[-370,-232.8],[-367,-232.2],[-364,-231.5],[-359,-226.5],[-355,-219],[-353,-216.4]];
  const R=A.map((a,i)=>mix(a,B[i],.7)),H=t=>t<=.7?TOP+.15+t/.7*1.15:TOP+1.3-(t-.7)/.3*.75,at=(i,t)=>mix(A[i],B[i],t),v=(p,y)=>[p[0],y,p[1]];
  const bar=(p,q,r=.05,c=steel)=>{const d=q.map((x,i)=>x-p[i]),l=Math.hypot(...d)||1,u=d.map(x=>x/l),s=Math.abs(u[1])>.9?[1,0,0]:[-u[2],0,u[0]],m=Math.hypot(...s)||1,e=s.map(x=>x/m*r),w=[(u[1]*e[2]-u[2]*e[1]),(u[2]*e[0]-u[0]*e[2]),(u[0]*e[1]-u[1]*e[0])],k=(P,a,z)=>P.map((x,i)=>x+e[i]*a+w[i]*z);
    for(const[a,z,a2,z2,n]of[[1,1,1,-1,e],[-1,-1,-1,1,e.map(x=>-x)],[-1,1,1,1,w],[1,-1,-1,-1,w.map(x=>-x)]])W.quad(k(p,a,z),k(q,a,z),k(q,a2,z2),k(p,a2,z2),n.map(x=>x/r),c,5)};
  const win=(F,u,y,w,h)=>{W.box(F,u-w/2-.07,u+w/2+.07,y-.07,y+h+.07,0,.05,tr);G.quad(F.f(u-w/2,y,.06),F.f(u+w/2,y,.06),F.f(u+w/2,y+h,.06),F.f(u-w/2,y+h,.06),F.N,[.05,.07,.08]);for(const q of[-w/6,w/6])W.box(F,u+q-.025,u+q+.025,y,y+h,.06,.09,[.3,.3,.3]);W.box(F,u-w/2-.2,u+w/2+.2,y+h+.1,y+h+.18,0,.5,tr)};
  const door=(F,u,y,w,c=hex('#5a3522'))=>{W.box(F,u-w/2-.1,u+w/2+.1,y,y+2.3,0,.05,tr);W.box(F,u-w/2,u+w/2,y+.02,y+2.2,.05,.09,J(c));W.box(F,u-.015,u+.015,y+.02,y+2.2,.09,.095,c.map(x=>x*.5));W.box(F,u+.06,u+.1,y+1,y+1.2,.09,.13,[.6,.52,.3],6)};
  const rail=(p,q,y)=>{const n=Math.max(1,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/.42));for(let i=0;i<=n;i++){const m=mix(p,q,i/n);bar(v(m,y),v(m,y+.95),i%4?.012:.022)}for(const h of[.12,.95])bar(v(p,y+h),v(q,y+h),.025)};

  // ---- closed part of the two-storey block, wall tops cut to the slope of the roof
  const C0=R[0],D=R[1],Q1=at(2,.4),Q2=at(3,.33),E=[[C0,.7],[D,.7],[Q1,.4],[Q2,.33],[A[3],0],[A[4],0],[A[5],0],[A[6],0],[A[7],0],[R[7],.7],[B[7],1],[B[6],1],[B[5],1],[B[4],1],[B[3],1],[B[2],1],[B[0],1]];
  E.forEach(([p,t],i)=>{const[q,s]=E[(i+1)%E.length],F=frame(...p,...q),L=F.L,plain=i<4||i===16;
    if(plain){W.quad(F.f(0,Y-2.6,0),F.f(L,Y-2.6,0),F.f(L,Y+TOP,0),F.f(0,Y+TOP,0),F.N,wh,0);W.box(F,0,L,Y,Y+.18,0,.04,blk)}else {base(F);facade(W,G,F,Y,2,O)}
    W.quad(F.f(0,Y+TOP-.02,0),F.f(L,Y+TOP-.02,0),F.f(L,Y+H(s)-.02,0),F.f(0,Y+H(t)-.02,0),F.N,wh,0);
    if(i===1){door(F,L*.3,Y,1.5,hex('#6a6d70'));win(F,L*.72,Y+1.5,1,.75)}if(i===2){win(F,L/2,Y+1.1,1.5,1.3);win(F,L/2,Y+FH+1,1.5,1.3)}if(i===1)win(F,L/2,Y+FH+1,1.6,1.3)});

  // ---- dark corrugated roof with pale flashing lines, carried on over the stage
  const ov=(p,q,d)=>{const l=Math.hypot(p[0]-q[0],p[1]-q[1]);return[p[0]+(p[0]-q[0])/l*d,p[1]+(p[1]-q[1])/l*d]},OA=A.map((a,i)=>ov(a,B[i],.75)),OB=B.map((q,i)=>ov(q,A[i],.6)),W0=[-.887*.7,.461*.7];for(const P of[OA,OB])P[0]=[P[0][0]+W0[0],P[0][1]+W0[1]];const RR=R.map((r,i)=>i?r:[r[0]+W0[0],r[1]+W0[1]]);
  const yo=Y+H(0)-.06,yr=Y+H(.7),yi=Y+H(1)-.08;for(let i=0;i<7;i++)for(const[P,y]of[[OA,yo],[OB,yi]]){const k=5;for(let j=0;j<k;j++){const a=j/k,c=(j+1)/k,q=[v(mix(P[i],P[i+1],a),y),v(mix(P[i],P[i+1],c),y),v(mix(RR[i],RR[i+1],c),yr),v(mix(RR[i],RR[i+1],a),yr)];W.quad(...q,null,J(dark,.09),4);W.quad(...q.map(p=>[p[0],p[1]-.05,p[2]]),[0,-1,0],[.17,.165,.16],4)}W.quad(v(P[i],y-.12),v(P[i+1],y-.12),v(P[i+1],y+.03),v(P[i],y+.03),null,steel);bar(v(P[i],y-.05),v(P[i+1],y-.05),.07,[.2,.2,.2])}
  for(let i=0;i<7;i++)bar(v(RR[i],yr+.03),v(RR[i+1],yr+.03),.14,strip);for(const i of[1,3,4,6])bar(v(OA[i],yo+.05),v(RR[i],yr+.04),.1,i===1?hex('#8a4038'):strip);
  // steel trusses over the stage
  for(const[p,q,y0,y1]of[[A[0],R[0],yo,yr],[A[1],R[1],yo,yr],[A[2],Q1,yo,Y+H(.4)]]){const l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.round(l/1.5),T=i=>v(mix(p,q,i/n),y0+(y1-y0)*i/n-.12),L_=i=>v(mix(p,q,i/n),yo-.75);bar(L_(0),L_(n),.06);bar(T(0),T(n),.06);for(let i=0;i<=n;i++){bar(L_(i),T(i),.03);if(i<n)bar(i%2?L_(i):T(i),i%2?T(i+1):L_(i+1),.03)}}
  for(const t of[.03,.25,.47,.66])for(const[i,j]of[[0,1],[1,2]])bar(v(at(i,t),Y+H(t)-.16),v(at(j,Math.min(t,j===2?.38:1)),Y+H(Math.min(t,j===2?.38:1))-.16),.05);for(let i=0;i<3;i++)bar(v(A[i],yo-.12),v(A[i+1],yo-.12),.09);
  const col=(x,z)=>{const y=gy(x,z)-.6;prism(W,G,x,z,y,.43,18,yo-.7-y,{wall:J(hex('#c9c5b9'),.03),top:con});prism(W,G,x,z,y,.52,18,gy(x,z)+.25-y,{wall:blk,top:blk})};
  col(...mix(A[0],[-376,-241],.09));col(...at(0,.64));col(...mix(A[1],[-374,-241],.08));col(...mix(A[2],Q1,.08));

  // ---- the stage: raised polished floor, black steps along the front, lower landing, low wall and railing round the curve
  const F0=[-380.33,-247.67],F1=[-375.26,-237.9],fl=[F0,A[1],A[3],Q2,Q1,D,F1];cap(W,fl,[],Y+.02,hex('#8d8b85'),2);cap(W,[A[0],F0,F1,C0],[],Y-.98,blk,2);
  for(const[p,q]of[[F0,A[1]],[A[1],A[3]]]){const F=frame(...p,...q);W.quad(F.f(0,Y-3,0),F.f(F.L,Y-3,0),F.f(F.L,Y+.02,0),F.f(0,Y+.02,0),F.N,hex('#cfccc3'),0);W.box(F,0,F.L,Y-.16,Y+.03,-.1,.06,blk);rail(mix(p,q,.03),mix(p,q,.97),Y+.02)}
  {const F=frame(...F1,...F0);for(let i=0;i<6;i++){const d=(i+1)*.34;W.box(F,0,F.L-.316*d,Y-2.5,Y+.02-i*.166,i?i*.34:-.12,d,J(blk,.12),2);W.box(F,0,F.L-.316*d,Y-.005-i*.166,Y+.022-i*.166,d-.035,d+.004,[.16,.16,.17])}rail([-377.2,-236.9],F1,Y-.4);
    const K=frame(...C0,...A[0]);W.box(K,0,K.L,Y-3,Y-.97,-.3,.02,blk,2)}
  // practice things on the stage: a red cotton rug, two speakers, a microphone stand
  {const F=frame(-373.6,-240.6,-379,-246.2),q=(a,d,y)=>F.f(a,Y+y,d),c=[-376.6,-244.6],U=[.461,.887],N=[-.887,.461],p=(u,d,y)=>[c[0]+U[0]*u+N[0]*d,Y+y,c[1]+U[1]*u+N[1]*d];W.quad(p(-2.4,-1.5,.035),p(2.4,-1.5,.035),p(2.4,1,.035),p(-2.4,1,.035),[0,1,0],hex('#8e2a22'),4);for(const e of[-2.2,2.2])W.quad(p(e-.12,-1.5,.04),p(e+.12,-1.5,.04),p(e+.12,1,.04),p(e-.12,1,.04),[0,1,0],hex('#d9a441'),4);
    for(const u of[-3.2,3.2]){const K=frame(c[0]+U[0]*(u+.3),c[1]+U[1]*(u+.3),c[0]+U[0]*(u-.3),c[1]+U[1]*(u-.3));W.box(K,0,.6,Y,Y+1.05,-.55,-.1,[.03,.03,.032],4);for(const h of[.3,.75])W.box(K,.12,.48,Y+h-.16,Y+h+.16,-.1,-.085,[.10,.10,.105],5)}bar(p(0,.3,.02),p(0,.3,1.35),.016);bar(p(0,.3,1.35),p(0,.12,1.5),.03,[.03,.03,.03]);for(const[a,z]of[[.25,.3],[-.2,.5],[-.2,.1]])bar(p(0,.3,.05),p(a,z,.03),.012)}

  // ---- porch with a balcony at the inner corner
  {const F=frame(...B[0],...C0),L=F.L,u0=-.7,u1=L-.25,d=3.9;W.box(F,u0,u1,Y-3,Y,0,d,blk,2);const g=gy(...[F.f(1.5,0,d+1)[0],F.f(1.5,0,d+1)[2]]);for(let i=1;i<=5&&Y-i*.18>g;i++)W.box(F,u0,u1,Y-3,Y-i*.18,d,d+i*.32,J(blk,.12),2);
    for(const u of[u0+.17,u1-.17])W.box(F,u-.17,u+.17,Y-1,Y+FH-.05,d-.36,d-.02,wh,0);W.box(F,u0,u0+.14,Y,Y+FH-.05,0,d-.3,wh,0);W.box(F,u0-.12,u1+.12,Y+FH-.05,Y+FH+.2,0,d+.12,tr,8);
    const o=F.f(u0,0,d),e=F.f(u1,0,d),i0=F.f(u0,0,.1),i1=F.f(u1,0,.1),P=q=>[q[0],q[2]];for(const[p,q]of[[o,e],[i0,o],[i1,e]])rail(P(p),P(q),Y+FH+.2);
    door(F,L*.3,Y,1.3,hex('#4a4d50'));win(F,L*.72,Y+1.2,.9,1);door(F,L*.5,Y+FH+.2,1.1,hex('#3f4a50'));SO.push([[u0,0],[u1,0],[u1,d],[u0,d]].flatMap(([u,q])=>P(F.f(u,0,q))))}

  // ---- stair and tank tower on the inner side
  {const F=frame(...B[6],...B[5]),m=F.L/2,K={...F,f:(u,y,d)=>F.f(u+m-2.1,y,d+1.9)};W.box(F,m-2.1,m+2.1,Y-3,Y+TOP+1.5,-1.6,1.9,wh,0);W.box(F,m-2.25,m+2.25,Y+TOP+1.5,Y+TOP+1.65,-1.75,2.05,tr);W.box(F,m-2.1,m+2.1,Y-3,Y+.35,1.9,1.96,blk);win(K,2.1,Y+1.2,1.3,1.2);win(K,2.1,Y+FH+1.4,1.3,1.1);for(const s of[-1,1]){const p=F.f(m+s*.95,0,.1);prism(W,G,p[0],p[2],Y+TOP+1.65,.78,14,1.25,{wall:[.035,.036,.04],top:[.05,.05,.055]});prism(W,G,p[0],p[2],Y+TOP+2.9,.3,12,.18,{wall:[.03,.03,.03],top:[.04,.04,.04]})}SO.push([[m-2.1,0],[m+2.1,0],[m+2.1,1.9],[m-2.1,1.9]].flatMap(([u,d])=>{const p=F.f(u,0,d);return[p[0],p[2]]}))}

  // ---- single-storey round end: terrace with a parapet, lower dark roof set back on it
  {const fh=3.4,o={...O,fh},ring=[A[7],[-348,-224.5],[-342,-222.8],[-335,-224.5],[-331,-229],[-328.5,-222],[-330,-215],[-335,-210.5],[-343,-209.8],[-350,-212.5],B[7]],n=ring.length,flr=hex('#6a5a52');edges(ring,(F,i)=>{if(i<2||i===n-1)return;base(F);facade(W,G,F,Y,1,o)});cap(W,ring,[],Y+fh,flr,2);
    for(let i=4;i<n-1;i++){const F=frame(...ring[i],...ring[i+1]);W.box(F,-.1,F.L+.1,Y+fh,Y+fh+.85,-.2,.04,wh,0);W.box(F,-.12,F.L+.12,Y+fh+.85,Y+fh+.93,-.25,.1,tr)}
    const T=[[-352,-229],[-346.5,-229.6],[-339.5,-229.2],[-337.6,-223.8],[-342,-222.8],[-348,-224.5]];edges(T,(F,i)=>{if(i>2)return;base(F);facade(W,G,F,Y,1,o);W.box(F,-.1,F.L+.1,Y+fh,Y+fh+.85,-.2,.04,wh,0);W.box(F,-.12,F.L+.12,Y+fh+.85,Y+fh+.93,-.25,.1,tr)});cap(W,T,[],Y+fh+.01,flr,2);SO.push(T.flat());
    const a=[[-349.6,-226.3],[-348,-224.5],[-342,-222.8],[-335,-224.5],[-331,-229]],c=[[-351.6,-219.8],[-348.4,-216.6],[-342.4,-214.4],[-336.3,-216],[-329.9,-221.2]],h0=Y+fh+.95,h1=Y+fh+1.9,m=a.map((p,i)=>mix(p,c[i],.5));edges([...a,...[...c].reverse()],F=>W.quad(F.f(0,Y+fh,0),F.f(F.L,Y+fh,0),F.f(F.L,h0,0),F.f(0,h0,0),F.N,wh,0));
    const oa=a.map((p,i)=>ov(p,c[i],.6)),oc=c.map((p,i)=>ov(p,a[i],.6));for(let i=0;i<4;i++){for(const P of[oa,oc]){for(let j=0;j<4;j++)W.quad(v(mix(P[i],P[i+1],j/4),h0),v(mix(P[i],P[i+1],(j+1)/4),h0),v(mix(m[i],m[i+1],(j+1)/4),h1),v(mix(m[i],m[i+1],j/4),h1),null,J(dark,.09),4);bar(v(P[i],h0-.04),v(P[i+1],h0-.04),.07,[.2,.2,.2])}bar(v(m[i],h1+.02),v(m[i+1],h1+.02),.12,strip);if(i)bar(v(oa[i],h0+.05),v(m[i],h1+.03),.08,strip)}W.tri(v(a[4],h0),v(c[4],h0),v(m[4],h1),null,wh,0)}

  // ---- verandah block with the green roof: five bays, brown doors, steps in the middle
  let yv=0;
  {const P=[[-381,-227],[-360.5,-220],[-363,-212.5],[-383.5,-219]],F=frame(...P[2],...P[3]),L=F.L,dp=7.9,gn=hex('#58a868');for(const p of P)yv=Math.max(yv,gy(...p));const y=yv+.5,e=3;yv=y;SO.push(P.flat());
    W.box(F,0,L,y-2.5,y,-dp,0,blk,2);W.box(F,.1,L-.1,y,y+.02,-2.7,-.1,hex('#8b8982'),2);W.box(F,0,L,y,y+e,-dp,-2.7,wh,0);const V={...F,f:(u,Y_,d)=>F.f(u,Y_,d-2.7)};for(let i=0;i<4;i++){const u=L*(i+.5)/4;door(V,u-1,y,1);win(V,u+1.1,y+1.1,1.3,.95)}
    const Bk=frame(...P[0],...P[1]);for(let i=0;i<5;i++)win(Bk,L*(i+.5)/5,y+1.2,1.3,1);for(let i=0;i<=5;i++){const u=.16+i*(L-.32)/5;W.box(F,u-.16,u+.16,y-1,y+e-.3,-.36,-.04,wh,0)}W.box(F,0,L,y+e-.32,y+e,-.38,0,wh,0);cap(W,P,[],y+e-.02,wh,0,-1);
    for(let i=1;i<=3;i++)W.box(F,L/2-2,L/2+2,y-2,y-i*.15,0,i*.32,J(blk,.1),2);
    const a=F.f(-.8,y+e,.8),q=F.f(L+.8,y+e,.8),c=F.f(L+.8,y+e,-dp-.8),d=F.f(-.8,y+e,-dp-.8),r=F.f(3.9,y+e+1.65,-dp/2),s=F.f(L-3.9,y+e+1.65,-dp/2),lt=gn.map(x=>x*1.12);W.quad(a,q,s,r,null,gn,4);W.quad(c,d,r,s,null,gn,4);W.tri(d,a,r,null,lt,4);W.tri(q,c,s,null,lt,4);W.quad(a,q,c,d,[0,-1,0],[.5,.5,.48]);bar([r[0],r[1]+.02,r[2]],[s[0],s[1]+.02,s[2]],.1,lt);for(const[p,k]of[[a,r],[d,r],[q,s],[c,s]])bar(p,k,.07,lt);
    put(F,L/2,y+e+.02,.86,4.6,.62,'FOOD COURT',{bg:'#e9e7e0',fg:'#1d6b46',k:.8,wt:800})}

  // ---- worn concrete in front of the stage and the verandah block, and out to the road
  const pave=(p,q,w0,w1,s0=1.2)=>{const F=frame(...p,...q),n=Math.max(1,Math.round(F.L/s0));for(let i=0;i<n;i++){const u0=F.L*i/n,u1=F.L*(i+1)/n,m=Math.max(1,Math.round((w0+(w1-w0)*i/n)/s0));for(let j=0;j<m;j++){const h=(u,t)=>{const w=w0+(w1-w0)*u/F.L,k=F.f(u,0,w*(t-.5));return[k[0],gy(k[0],k[2])+.05,k[2]]},a=h(u0,j/m),c=h(u1,(j+1)/m);W.quad(a,h(u1,j/m),c,h(u0,(j+1)/m),[0,1,0],J([.33,.315,.285],.09),2);const x=(a[0]+c[0])/2,z=(a[2]+c[2])/2;(S.paved??=[]).push([x-.65,z-.65,x+.65,z+.65])}}};
  for(const l of S.courtPave)pave(...l);
  // name board on the front edge of the stage roof
  {const F=frame(...C0,...A[0]);W.box(F,2.2,8.2,yo-.98,yo-.02,.32,.42,[.2,.2,.21],5);put(F,5.2,yo-.5,.44,5.9,.86,'FOOD COURT',{bg:'#ece9df',fg:'#20406f',k:.78})}
}
