// Places seen in public student campus-tour videos: the tapri and shop row before T-Point, SRIJAN, SBI, the workshop door,
// the basketball court, the food-court shed, hostel gates and the tea stall by Hostel 1.
import{hex,rnd,frame,edges,prism}from'./build.js';
import{portal}from'./doors.js';
const J=(c,j=.05)=>{const k=1+(rnd()-.5)*2*j;return c.map(x=>x*k)},M=v=>v.map(x=>-x);
const RAINBOW=[[.6,.08,.05],[.72,.5,.06],[.08,.22,.5],[.62,.56,.45],[.08,.34,.14],[.45,.1,.35]];
export const TAPRI=[];
export function tour(W,G,S,hy,P){const signs=[],gy=(x,z)=>Math.max(hy(x,z),.35),B=S.buildings,by=n=>B.find(b=>b.n===n);
  const put=(F,u,y,d,w,h,text,o)=>signs.push({text,w,h,p:F.f(u,y,d),ry:Math.atan2(F.N[0],F.N[2]),o});
  const front=(b,dx,dz)=>{let m=null,s=0;const p=b.p;for(let i=0;i<p.length;i+=2){const F=frame(p[i],p[i+1],p[(i+2)%p.length],p[(i+3)%p.length]);if(F.N[0]*dx+F.N[2]*dz>.8&&F.L>s){s=F.L;m=F}}return m};
  const roof=(F,u0,u1,y0,d0,y1,d1,c)=>{const f=F.f;W.quad(f(u0,y0,d0),f(u1,y0,d0),f(u1,y1,d1),f(u0,y1,d1),null,c,4);W.quad(f(u0,y0-.03,d0),f(u1,y0-.03,d0),f(u1,y1-.03,d1),f(u0,y1-.03,d1),[0,-1,0],c.map(v=>v*.55),4)};
  const post=(F,u,d,y0,y1,c,r=.05)=>W.box(F,u-r,u+r,y0,y1,d-r,d+r,c,5);
  const bench=(F,u0,u1,y,d,c)=>{W.box(F,u0,u1,y+.42,y+.47,d-.16,d+.16,c,4);for(const q of[u0+.1,u1-.16])W.box(F,q,q+.06,y-.3,y+.42,d-.12,d+.12,c.map(v=>v*.7),4)};
  const round=(F,u,d,y,r,h,c,n=12)=>{const p=F.f(u,0,d);prism(W,G,p[0],p[2],y,r,n,h,{wall:c,top:c.map(v=>v*.8)})};
  // ---- a tea stall: counter, stove and kettle, glass jars, packets on strings, bench, bulb. Origin at the back left corner, facing F.N
  const tapri=(F,u0,w,dep,y,name,o={})=>{const wood=hex('#6b4a2e'),tin=hex('#7f8486'),tarp=hex(o.tarp||'#1f5fa8'),f=F.f,u1=u0+w;
    W.box(F,u0,u1,y-1,y+2.35,0,.08,J(hex(o.back||'#4f7d6a')),4);for(const[a,b]of[[u0,u0+.07],[u1-.07,u1]])W.box(F,a,b,y-1,y+2.35,0,dep,J(hex(o.back||'#4f7d6a')),4);
    W.box(F,u0,u1,y-1,y+.03,-.05,dep+1.7,[.43,.40,.36],2);W.box(F,u0,u1,y,y+.92,dep-.5,dep,J(wood),4);W.box(F,u0-.05,u1+.05,y+.92,y+.98,dep-.58,dep+.1,hex('#a39a88'));
    for(let i=0;i<w/.18-1;i++)W.box(F,u0+.1+i*.18,u0+.12+i*.18,y+.04,y+.9,dep,dep+.015,wood.map(v=>v*.6),4);
    for(const u of[u0+.06,u1-.06])post(F,u,dep+1.55,y-1,y+2.35,J(hex('#8c6a42')),.045);roof(F,u0-.3,u1+.3,y+2.3,dep+1.85,y+2.95,-.35,tin);
    {const q=u=>y+2.3+.0-.16*Math.sin((u-u0)/w*Math.PI*3)**2;for(let i=0;i<12;i++){const a=u0-.3+(w+.6)*i/12,b=u0-.3+(w+.6)*(i+1)/12;W.quad(f(a,y+2.31,dep+1.87),f(b,y+2.31,dep+1.87),f(b,q(b)-.24,dep+1.9),f(a,q(a)-.24,dep+1.9),F.N,J(tarp,.1));W.quad(f(a,y+2.31,dep+1.86),f(b,y+2.31,dep+1.86),f(b,q(b)-.24,dep+1.89),f(a,q(a)-.24,dep+1.89),M(F.N),tarp.map(v=>v*.6))}}
    W.box(F,u0+.2,u1-.2,y+2.62,y+3.3,dep+1.2,dep+1.26,hex(o.bg||'#8c1d18'),7);put(F,(u0+u1)/2,y+2.96,dep+1.28,w-.5,.6,name,{bg:o.bg||'#8c1d18',fg:o.fg||'#ffe9a8',k:.8,wt:800});
    // stove with a glowing burner, kettle and saucepan
    const s=u0+.65;W.box(F,s-.35,s+.35,y+.98,y+1.16,dep-.45,dep-.02,[.16,.15,.15],5);round(F,s-.02,dep-.24,y+1.17,.13,.02,[1.6,.7,.2]);round(F,s-.02,dep-.24,y+1.2,.15,.2,[.55,.55,.56]);round(F,s-.02,dep-.24,y+1.4,.09,.05,[.4,.4,.42]);W.box(F,s+.12,s+.26,y+1.3,y+1.34,dep-.27,dep-.21,[.55,.55,.56],6);W.box(F,s-.14,s+.1,y+1.5,y+1.53,dep-.26,dep-.22,[.08,.07,.07],5);
    // jars of biscuits and namkeen, stacked clay cups
    for(let i=0;i<5;i++){const u=u0+1.35+i*.3;if(u>u1-.35)break;round(F,u,dep-.2,y+.98,.1,.24,J([[.55,.36,.14],[.62,.45,.2],[.5,.2,.08],[.7,.6,.35],[.35,.22,.1]][i],.1),10);round(F,u,dep-.2,y+1.22,.105,.04,J(RAINBOW[i],.1),10)}
    for(let i=0;i<4;i++)round(F,u1-.22,dep-.35,y+.98+i*.09,.05,.085,J(hex('#a9603c'),.08),8);
    // shelves and hanging packets
    for(const Y of[1.25,1.7,2.1]){W.box(F,u0+.1,u1-.1,y+Y,y+Y+.03,.08,.34,wood,4);for(let u=u0+.18;u<u1-.3;u+=.2)W.box(F,u,u+.14,y+Y+.03,y+Y+.2+rnd()*.12,.12,.3,J(RAINBOW[rnd()*6|0],.2))}
    for(let i=0;i<w/.34-1;i++)for(let j=0;j<4;j++)W.box(F,u0+.2+i*.34,u0+.4+i*.34,y+2.02-j*.2,y+2.18-j*.2,dep+.02,dep+.045,J(RAINBOW[(i+(j>>1))%6],.15));
    round(F,(u0+u1)/2,dep+.75,y+2.18,.05,.1,[1.9,1.5,.9],8);round(F,u1+.3,dep-.2,y,.17,.6,[.55,.07,.05]);round(F,u1+.3,dep-.2,y+.6,.07,.1,[.3,.3,.3],8);round(F,u0-.35,dep+.6,y,.24,.62,hex('#2a5fa0'));
    bench(F,u0+.3,u0+w*.46,y,dep+1.15,hex('#7a5430'));bench(F,u0+w*.56,u1-.2,y,dep+1.15,hex('#7a5430'));for(const u of[u0+.6,u0+1.1,u1-.8])round(F,u,dep+1.12,y+.47,.035,.08,[.6,.35,.16],8);
    const c=F.f((u0+u1)/2,0,dep+2);TAPRI.push([c[0],c[2]])};
  // ---- the row between New Gallery and T-Point, south side of the road
  {const y=Math.max(gy(166,-179),gy(176,-179))+.06,F=frame(164.6,-175.9,190,-175.9);tapri(F,8.6,4.2,2.3,y,['JAMES CORNER','CHAI  ·  SAMOSA  ·  MAGGI']);
    // coffee shop with orange boards on two sides, a red fridge and a painted back wall
    const f=F.f,or=hex('#c07a2a'),u1=7.3;W.box(F,0,u1,y-1,y+2.7,0,.1,J(hex('#cfd8cf')),8);W.box(F,.4,2.3,y+.4,y+2.5,.1,.12,hex('#7fae5a'),8);W.box(F,0,u1,y-1,y+.04,0,4.6,[.45,.42,.38],2);
    W.box(F,2.6,u1-.2,y,y+1.0,2.5,3.0,hex('#7e2a26'),4);W.box(F,2.5,u1-.1,y+1,y+1.06,2.42,3.1,hex('#b4ab98'));W.box(F,0,.08,y,y+2.7,0,3,J(hex('#8a8f8a')),4);W.box(F,u1-.08,u1,y,y+2.7,0,3,J(hex('#8a8f8a')),4);
    for(const Y of[1.2,1.65,2.1]){W.box(F,2.7,u1-.3,y+Y,y+Y+.03,.1,.4,[.4,.35,.3],4);for(let u=2.8;u<u1-.5;u+=.22)W.box(F,u,u+.15,y+Y+.03,y+Y+.22+rnd()*.12,.14,.34,J(RAINBOW[rnd()*6|0],.2))}
    W.box(F,.35,1.25,y,y+1.95,3.1,3.8,hex('#6d1218'),5);G.quad(f(.43,y+.35,3.82),f(1.17,y+.35,3.82),f(1.17,y+1.8,3.82),f(.43,y+1.8,3.82),F.N,[.12,.1,.1]);for(const u of[.05,3.6,u1-.05])post(F,u,4.5,y-1,y+2.6,hex('#5a4634'),.045);
    roof(F,-.3,u1+.3,y+2.62,4.8,y+3.15,-.3,hex('#6f7476'));for(const[a,b]of[[0,3.6],[3.7,u1]]){W.box(F,a,b,y+2.45,y+3.2,4.55,4.62,or,7);put(F,(a+b)/2,y+2.83,4.64,b-a-.1,.7,['COFFEE SHOP','TEA  ·  COFFEE  ·  ROLLS'],{bg:'#c98a35',fg:'#4a1a10',k:.8,wt:800})}
    W.box(F,.2,u1-.4,y+3.25,y+4.0,2.2,2.28,hex('#1c4f94'),7);put(F,u1/2-.1,y+3.63,2.3,6,.66,'CHAI  ·  COLD DRINKS  ·  SNACKS',{bg:'#1c4f94',fg:'#f4f6fa',k:.62,wt:800});round(F,-.55,3.6,y,.28,.85,hex('#a8201c'));bench(F,3,4.6,y,3.9,hex('#8a2a20'));bench(F,5,6.6,y,3.9,hex('#8a2a20'));
    TAPRI.push([168.5,-181.5]);
    // violet snack kiosk and the Indovation Lab board
    const K=frame(183,-177.6,187.4,-177.6),y2=gy(185,-179)+.05,v=hex('#3a2560');W.box(K,0,4.4,y2-1,y2+2.6,0,2.6,v,4);for(let i=0;i<24;i++)W.box(K,.15,4.25,y2+.05+i*.1,y2+.12+i*.1,2.6,2.63,J(hex('#4b3180'),.08),4);W.box(K,-.2,4.6,y2+2.6,y2+3.5,-.1,2.9,hex('#53257a'),7);put(K,2.2,y2+3.05,2.93,4.6,.8,'FOOD HUB',{bg:'#5a2a86',fg:'#f6ecff',k:.75,wt:800});
    const N=frame(189,-181.4,191.6,-181.4),y3=gy(190,-181);for(const u of[.1,2.5])post(N,u,0,y3-.6,y3+1.75,[.3,.3,.3],.035);W.box(N,0,2.6,y3+.9,y3+1.75,-.03,.02,[.07,.2,.14],5);put(N,1.3,y3+1.33,.035,2.5,.78,['INDOVATION','LAB'],{bg:'#1c4d38',fg:'#eef3ea',k:.82})}
  // ---- SRIJAN start-up centre at the west end of the old classrooms: white front, folding grille, black steps, red brick court
  const oc=B.find(b=>b.s==='oldclass');if(oc){const y=oc.y+.35,F=frame(150.2,-172.75,160.5,-172.75),g=gy(155,-177),wh=hex('#dfddd6');W.box(F,0,10.3,y-1,y+3.95,-.6,.12,wh,8);W.box(F,0,10.3,y-1,y+.5,.12,.17,[.12,.12,.125],8);W.box(F,-.3,10.6,y+3.95,y+4.2,-1,1.7,wh,8);portal(W,G,{...F,f:(u,yy,d)=>F.f(u,yy,d+.12)},5,y,5.4,.3,{dw:3.9,grille:1,wall:wh,trim:wh,stone:[.05,.05,.055]},y);
    const yg=Math.min(g,y-.05);for(let i=0;i<Math.min(4,Math.ceil((y-yg)/.17));i++)W.box(F,1.9,8.1,yg-1,y+.02-i*.17,.4,1.2+i*.34,J([.05,.05,.055],.1),2);put(F,5,y+3.55,.15,4.6,.62,'SRIJAN 3.0',{fg:'#1d2a44',k:.85,wt:800});put(F,9.1,y+2.2,.15,1.8,.8,['DST NIDHI TBI','START-UP CENTRE'],{bg:'#dfe6ee',fg:'#1d3f86',k:.7});
    for(let i=0;i<16;i++)for(let j=0;j<8;j++){const u=-1.5+i*.85,d=2.9+j*.85,p=F.f(u+.4,0,d+.4);if(P.near(p[0],p[2],1)?.d<.7)continue;const Y=gy(p[0],p[2]);W.box(F,u,u+.82,Y-.3,Y+.05,d,d+.82,J((i+j)%5?hex('#8a4636'):hex('#a08a74'),.14),2)}
    // State Bank of India branch and shop arcade on the road side
    const K0=frame(226.6,-169.1,240.4,-169.1),K={...K0,f:(u,yy,d)=>K0.f(u,yy,d)},K2={...K0,f:(u,yy,d)=>K0.f(u,yy,d+.25)},L=K.L,bl=hex('#1b3f86');W.box(K,0,L,y-1,y+3,.02,.25,hex('#d8cfc2'),8);W.box(K,-.2,L+.2,y+2.85,y+3.85,.25,1.36,bl,7);put(K,L*.3,y+3.35,1.39,6.6,.86,['SBI','STATE BANK OF INDIA'],{bg:'#1f479a',fg:'#f3f7ff',k:.86,wt:800});put(K,L*.78,y+3.35,1.39,4.6,.8,['NIT SILCHAR BRANCH','ATM'],{bg:'#1f479a',fg:'#f3f7ff',k:.72});portal(W,G,K2,L*.3,y,4.2,.3,{dw:2.2,wall:hex('#c9c3b8'),trim:hex('#dcd8ce'),leaf:hex('#6a7f8e')},gy(231,-172));portal(W,G,K2,L*.78,y,3,.3,{dw:1.4,wall:hex('#5c3a86'),trim:hex('#dcd8ce'),leaf:hex('#6a7f8e')},gy(237,-172));
    const A=frame(189.6,-174.1,201.8,-174.1);const pk=hex('#cf9f86');for(let i=0;i<=4;i++)W.box(A,i*A.L/4-.18,i*A.L/4+.18,y-1,y+3.3,1.5,1.86,J(pk,.05),8);W.box(A,-.3,A.L+.3,y+3.3,y+3.7,0,2.1,J(pk,.05),8);W.box(A,-.2,A.L+.2,y-1,y+.02,0,2,[.45,.42,.39],2);['STATIONERY','XEROX  ·  PRINT','CAFE','STORE'].forEach((t,i)=>{const a=i*A.L/4+.25,b=(i+1)*A.L/4-.25,c=J(hex(['#6e7b83','#7a4a30','#4f6d5c','#6e7b83'][i]),.06);for(let j=0;j<22;j++)W.box(A,a,b,y+j*.112,y+.085+j*.112,.05,.1,c,4);W.box(A,a-.1,b+.1,y-.2,y+2.5,0,.05,c.map(v=>v*.6),4);put(A,(a+b)/2,y+2.86,.14,b-a,.5,t,{bg:['#23408f','#b3201c','#1d6b46','#7a2468'][i],fg:'#fbf6e6',k:.66})})}
  // ---- workshop door: wide folding grille under a board, as in the tour video
  {const b=B.find(b=>b.k==='workshop'),F=b&&front(b,0,1);if(F){const u=F.L*.45,p=F.f(u,0,1.5);portal(W,G,F,u,Math.max(b.y+.35,gy(p[0],p[2])),6.4,.3,{dw:4.8,grille:1,wall:hex('#c3ab88'),trim:hex('#c5ae8b')},gy(p[0],p[2]));put(F,u,b.y+4.75,.36,6.8,1.15,['WORKSHOP','DEPARTMENT OF MECHANICAL ENGINEERING'],{bg:'#dfe1df',fg:'#24416f',k:.72,logo:1})}
    // doors behind canopies that only had a dark opening or none
    const D=(F,u,b,o={})=>{const p=F.f(u,0,1),g=gy(p[0],p[2]);portal(W,G,F,u,Math.max(b.y+.35,g+.02),4,.3,{dw:2.4,wall:hex('#d8d3c8'),trim:hex('#e2ddd2'),...o},g)};
    {const b=by('Department of Mechanical Engineering');if(b){const z=Math.max(...b.p.filter((_,i)=>i%2));D(frame(407.2,z,401.2,z),3,b)}}
    {const b=by('Kendriya Vidyalaya');if(b){const F=frame(87,-517,129,-509.5),m=F.L*.45,g=F.N[2]>0?F:frame(129,-509.5,87,-517);D(g,m,b,{grille:1})}}
    {const b=by('Department of EIE');if(b){const zf=Math.min(...b.p.filter((_,i)=>i%2)),F=frame(119,zf,184,zf);D(F,32.5,b,{dw:3,wall:hex('#a84a56')})}}
    {const b=B.find(b=>b.s==='sports');if(b){const F=frame(-436,20,-436,48);const p=F.f(9,0,1),g=gy(p[0],p[2]);for(const u of[9,19])portal(W,G,F,u,Math.max(b.y+.35,g+.02),4.6,.3,{dw:3.2,wall:hex('#e2e0da'),trim:hex('#e2e0da'),leaf:hex('#5a5f63')},g);put(F,14,b.y+.35+5.2,.1,9,.9,'SPORTS COMPLEX',{bg:'#e9e7e0',fg:'#24416f',k:.8,logo:1})}}}
  // ---- basketball court and the smaller court beside it, west of the stadium road
  {const wh=[.74,.74,.71],slab=(x0,z0,x1,z1,c)=>{let y=-9;for(let i=0;i<=4;i++)for(let j=0;j<=4;j++)y=Math.max(y,gy(x0+(x1-x0)*i/4,z0+(z1-z0)*j/4));y+=.08;const F=frame(x0,z0,x1,z0);const g=(x,z,X,Z,k,e)=>W.box(frame(x,z,X,z),0,X-x,y-e,y+(e<.1?.012:0),z-Z,0,k,2);const nx=Math.round((x1-x0)/3),nz=Math.round((z1-z0)/3);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)g(x0+(x1-x0)*i/nx,z0+(z1-z0)*j/nz,x0+(x1-x0)*(i+1)/nx-.03,z0+(z1-z0)*(j+1)/nz-.03,J(c,.05),1.2);return y};
    const x0=-461,x1=-442,z0=-243,z1=-211.5,y=slab(x0,z0,x1,z1,[.44,.43,.40]),cx=(x0+x1)/2,cz=(z0+z1)/2,ln=(xa,za,xb,zb,w=.06)=>{const F=frame(xa,za,xb,zb);W.quad(F.f(0,y+.012,-w/2),F.f(F.L,y+.012,-w/2),F.f(F.L,y+.012,w/2),F.f(0,y+.012,w/2),[0,1,0],wh,2)},X=7.5,Z=14;
    for(const s of[-1,1]){ln(cx-X,cz+s*Z,cx+X,cz+s*Z);ln(cx+s*X,cz-Z,cx+s*X,cz+Z);for(const t of[-1,1])ln(cx+t*2.45,cz+s*Z,cx+t*2.45,cz+s*(Z-5.8));ln(cx-2.45,cz+s*(Z-5.8),cx+2.45,cz+s*(Z-5.8));const A=(r,zc,a0,a1,n=22)=>{for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n;ln(cx+Math.cos(a)*r,zc+Math.sin(a)*r,cx+Math.cos(b)*r,zc+Math.sin(b)*r)}};A(1.8,cz+s*(Z-5.8),0,6.2832);A(6.6,cz+s*(Z-1.57),s>0?Math.PI:0,s>0?6.2832:Math.PI);if(s>0)A(1.8,cz,0,6.2832);
      // stand, board and ring
      const F=s>0?frame(cx+1,cz+Z+1.1,cx-1,cz+Z+1.1):frame(cx-1,cz-Z-1.1,cx+1,cz-Z-1.1),K={...F,N:M(F.N),f:(u,yy,d)=>F.f(u,yy,-d)};W.box(F,.88,1.12,y-1,y+3.3,-.12,.12,[.32,.34,.37],5);W.box(F,.93,1.07,y+3.1,y+3.3,-2.0,0,[.32,.34,.37],5);W.box(F,.1,1.9,y+2.9,y+3.95,-2.06,-2.0,[.75,.75,.73],7);for(const[a,b,c,d]of[[.1,1.9,2.9,2.96],[.1,1.9,3.89,3.95],[.1,.16,2.9,3.95],[1.84,1.9,2.9,3.95],[.7,1.3,3.05,3.09],[.7,1.3,3.5,3.54],[.7,.74,3.05,3.54],[1.26,1.3,3.05,3.54]])W.box(F,a,b,y+c,y+d,-2.08,-2.055,[.55,.1,.06]);for(let i=0;i<16;i++){const a=i/16*6.283,b=(i+1)/16*6.283,q=(t,r)=>F.f(1+Math.cos(t)*r,y+3.05,-2.36+Math.sin(t)*r);W.quad(q(a,.21),q(b,.21),q(b,.245),q(a,.245),[0,1,0],[.75,.22,.04],5);W.quad(q(a,.21),q(b,.21),q(b,.245),q(a,.245),[0,-1,0],[.75,.22,.04],5);const e=F.f(1+Math.cos(a)*.22,y+3.05,-2.36+Math.sin(a)*.22),h=F.f(1+Math.cos(a+.5)*.13,y+2.62,-2.36+Math.sin(a+.5)*.13),v=.012;W.quad([e[0]-v,e[1],e[2]],[e[0]+v,e[1],e[2]],[h[0]+v,h[1],h[2]],[h[0]-v,h[1],h[2]],F.N,[.7,.7,.68])}}
    for(const[x,z]of[[x0-.6,z0+3],[x1+.6,z1-3]]){const F=frame(x-.06,z,x+.06,z);W.box(F,0,.12,y-1,y+7.6,-.06,.06,[.45,.46,.47],5);W.box(F,-.5,.62,y+7.3,y+7.7,-.12,.12,[.8,.8,.76],5)}
    const yb=slab(-481.5,-241,-468,-217,[.47,.46,.44]);for(const x of[-480,-469.5]){const F=frame(x-.05,-229,x+.05,-229);W.box(F,0,.1,yb,yb+2.45,-.05,.05,[.4,.42,.45],5)}for(let i=0;i<=10;i++){const F=frame(-480,-229,-469.5,-229);W.box(F,0,F.L,yb+1.5+i*.09,yb+1.505+i*.09,-.004,.004,[.7,.7,.7])}}
  // ---- gates where the paths of Hostels 6 and 7 meet the road
  for(const e of P.big){const m=/Boys Hostel (6|7)/.exec(e.b.n||'');if(!m||!e.board||!e.path)continue;const[x0,z0,x1,z1]=e.path,l=Math.hypot(x1-x0,z1-z0);if(l<7)continue;const ux=(x1-x0)/l,uz=(z1-z0)/l,X=x1-ux*2.6,Z=z1-uz*2.6,F=frame(X-uz*2.2,Z+ux*2.2,X+uz*2.2,Z-ux*2.2),K=F.N[0]*ux+F.N[2]*uz>0?F:frame(X+uz*2.2,Z-ux*2.2,X-uz*2.2,Z+ux*2.2),y=gy(X,Z),or=hex('#b5562a');
    for(const u of[-.25,4.4])W.box(K,u-.05,u+.3,y-1,y+2.05,-.17,.17,J(hex('#c08a6a')),8);for(const s of[0,1]){const a=K.f(s?4.35:.05,0,0),q=K.f(s?4.75:-.35,0,-1.9),L=frame(a[0],a[2],q[0],q[2]);for(let i=0;i<=11;i++)W.box(L,i*L.L/11-.018,i*L.L/11+.018,y+.1,y+1.75+.012*i*i*.2,-.018,.018,or,5);for(const Y of[.15,.9,1.6])W.box(L,0,L.L,y+Y,y+Y+.05,-.02,.02,or,5)}
    (S.hgates??=[]).push([X,Z,ux,uz,2.4,m[1]]);const N={...K};for(const u of[5.1,6.9])post(N,u,.1,y-.6,y+1.9,[.3,.3,.3],.035);W.box(N,5,7,y+1.05,y+1.9,.07,.12,[.07,.2,.14],5);put(N,6,y+1.48,.135,1.95,.8,['HOSTEL - '+m[1],'छात्रावास - '+(m[1]==='6'?'६':'७')],{bg:'#1c4d38',fg:'#eef3ea',k:.82})}
  // ---- tea stall on the hostel road, just past Hostel 1 and before the turn to Hostel 9, facing the road
  {const F=frame(-198,-165,-203,-165),y=Math.max(gy(-198,-161),gy(-203,-161),gy(-198,-165),gy(-203,-165))+.06;tapri(F,0,5,2.2,y,['CHAI TAPRI','CHAI  ·  BUN  ·  BISCUIT'],{tarp:'#2c7a4f',back:'#8a5a3a',bg:'#1c4f94',fg:'#ffffff'})}
  return signs}
