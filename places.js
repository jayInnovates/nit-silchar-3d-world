// Places corrected from labelled campus photos, walk-through videos and map outlines:
// T-Point, the Fair Price Shop, Old Gallery, Old Administrative Building, SAC, and the department entrances.
import{hex,rnd,frame,cap,edges,facade,prism}from'./build.js';
import{hip4}from'./vlog.js';
import{bike}from'./older.js';
const J=(c,j=.05)=>{const k=1+(rnd()-.5)*2*j;return c.map(x=>x*k)},M=v=>v.map(x=>-x);
const sides=(x0,z0,x1,z1)=>({n:frame(x0,z0,x1,z0),e:frame(x1,z0,x1,z1),s:frame(x1,z1,x0,z1),w:frame(x0,z1,x0,z0)});
const BLUE={bg:'#1d3f9a',fg:'#f3f5fa',k:.74},DARK=[.05,.05,.052];
export function places(W,G,S,hy){
  const signs=[],B=S.buildings,by=n=>B.filter(b=>b.n===n),gy=(x,z)=>Math.max(hy(x,z),.4);
  const put=(F,u,y,d,w,h,text,o=BLUE)=>signs.push({text,w,h,p:F.f(u,y,d),ry:Math.atan2(F.N[0],F.N[2]),o});
  // the longest wall of a building that looks towards (dx,dz)
  const front=(b,dx,dz)=>{let m=null,s=0;const p=b.p;for(let i=0;i<p.length;i+=2){const F=frame(p[i],p[i+1],p[(i+2)%p.length],p[(i+3)%p.length]);let N=F.N;const q=(F.N[0]*dx+F.N[2]*dz);if(q>.8&&F.L>s){s=F.L;m=F}}return m};
  const post=(x,z,ry,w,h,text,o,H=1.1)=>{const y=gy(x,z),c=Math.cos(ry),s=Math.sin(ry),F=frame(x+c*w/2,z-s*w/2,x-c*w/2,z+s*w/2);const G_=F.N[0]*s+F.N[2]*c>0?F:frame(x-c*w/2,z+s*w/2,x+c*w/2,z-s*w/2);for(const u of[.05,w-.05])W.box(G_,u-.04,u+.04,y-.6,y+H+h+.05,-.04,.04,[.32,.32,.33],5);W.box(G_,0,w,y+H,y+H+h,-.03,.02,[.2,.2,.21],5);put(G_,w/2,y+H+h/2,.035,w-.06,h-.06,text,o)};
  const canopy=(F,u0,u1,d,y,h,o)=>{const col=o.col||hex('#dfdcd2'),sl=o.slab||hex('#d3cfc4');for(const u of[u0+.35,u1-.35])W.box(F,u-.24,u+.24,y-1,y+h,d-.6,d-.12,col,8);W.box(F,u0,u1,y+h,y+h+.75,-.1,d,sl,8);W.box(F,u0,u1,y-.6,y+.12,0,d,[.5,.48,.45],2)};

  // ---------- T-Point: kiosk with a tin roof, tiled plaza, bench, tall mast on a round base ----------
  {const x0=18.6,x1=23.4,z0=-193.5,z1=-185.5,y=gy(24,-189)+.17,Q=sides(x0,z0,x1,z1),F=Q.e,wood=hex('#6d2f22'),tin=hex('#7d7f7e');
    for(const k of['n','s','w'])W.box(Q[k],0,Q[k].L,y-1,y+2.7,-.12,0,wood,4);
    // shutter half and open counter half
    W.box(F,.1,4.1,y-1,y+2.7,-.12,.02,hex('#5b2a20'),4);for(let i=0;i<26;i++)W.box(F,.15,4.05,y+.05+i*.1,y+.12+i*.1,.02,.05,J(hex('#6b3527'),.06),4);
    W.box(F,4.1,4.3,y-1,y+2.7,-.12,.06,hex('#8d3a26'),4);W.box(F,4.3,7.9,y-1,y+.95,-.3,.1,hex('#8a3322'),4);W.box(F,4.2,8,y+.95,y+1.02,-.5,.25,hex('#b9b2a2'));W.box(F,4.3,7.9,y+2.3,y+2.7,-.12,.1,hex('#a5281f'));W.quad(F.f(4.3,y+.95,-2.2),F.f(7.9,y+.95,-2.2),F.f(7.9,y+2.5,-2.2),F.f(4.3,y+2.5,-2.2),F.N,[.10,.07,.05]);
    for(let i=0;i<16;i++)for(const Y of[1.15,1.6,2.02])W.box(F,4.5+i*.21,4.64+i*.21,y+Y,y+Y+.16+rnd()*.12,-2.1,-1.95,J([[.6,.1,.06],[.7,.5,.08],[.1,.25,.5],[.6,.55,.45],[.1,.35,.15]][rnd()*5|0],.2));
    W.quad(F.f(-.7,y+2.72,2.3),F.f(8.7,y+2.72,2.3),F.f(8.7,y+3.35,-5.2),F.f(-.7,y+3.35,-5.2),null,tin,4);W.quad(F.f(-.7,y+2.69,2.3),F.f(8.7,y+2.69,2.3),F.f(8.7,y+3.32,-5.2),F.f(-.7,y+3.32,-5.2),[0,-1,0],[.30,.27,.24],4);
    for(const u of[-.4,4.1,8.4])W.box(F,u-.05,u+.05,y-.5,y+2.75,2.0,2.1,hex('#7a2c20'),5);W.box(F,-.6,6.6,y+2.95,y+4.0,1.7,1.8,hex('#20409a'),7);put(F,3,y+3.48,1.82,7.1,.98,['T-POINT','COFFEE  ·  TEA  ·  SNACKS'],{bg:'#1f47ad',fg:'#ffffff',k:.72,wt:800});
    // plaza of red and pale pavers, kerb, bench, bins, crates
    for(let i=0;i<12;i++)for(let j=0;j<9;j++)W.box(F,-1.6+j*1.24,-1.6+j*1.24+1.22,y-.7,y-.02+rnd()*.012,.1+i*.62,.1+i*.62+.60,J((i+(j>>1))%3?hex('#8f8a80'):hex('#8c4a3c'),.12),2);
    W.box(F,-1.8,9.7,y-.7,y+.05,7.5,7.72,hex('#a8a59c'),2);for(const s of[4.6,7.6])W.box(F,s,s+.08,y,y+.42,2.7,3.05,hex('#a02a1c'),5);W.box(F,4.4,7.9,y+.42,y+.48,2.62,3.12,hex('#b23321'),4);
    prism(W,G,F.f(8.9,0,1.7)[0],F.f(8.9,0,1.7)[2],y,.3,14,.9,{wall:hex('#21448c'),top:[.05,.08,.16]});for(let i=0;i<3;i++)W.box(F,-1.1,-.55,y+i*.3,y+.27+i*.3,.6+i*.03,1.0,J([.5,.08,.06],.1),4);
    const mx=43.6,mz=-193.4,my=gy(mx,mz);prism(W,G,mx,mz,my-.6,1.35,20,1.15,{wall:hex('#a9a69d'),top:hex('#8c8a82')});for(let i=0;i<10;i++){const a=i/10*6.283,b=(i+1)/10*6.283,m=(a+b)/2,P=(t,r,Y)=>[mx+Math.cos(t)*r,Y,mz+Math.sin(t)*r];W.quad(P(a,.17,my),P(b,.17,my),P(b,.085,my+20),P(a,.085,my+20),[Math.cos(m),0,Math.sin(m)],[.55,.56,.57],5)}
    for(let i=0;i<8;i++){const a=i/8*6.283,X=mx+Math.cos(a)*.8,Z=mz+Math.sin(a)*.8,K=frame(X-Math.sin(a)*.28,Z+Math.cos(a)*.28,X+Math.sin(a)*.28,Z-Math.cos(a)*.28);W.box(K,0,.56,my+19.6,my+20.05,-.12,.12,[.35,.36,.37],5)}(S.posts??=[]).push([mx,mz,1.35]);
    post(31.4,-180.6,Math.PI/2,1.5,.5,'T-POINT',{bg:'#1d6b46',fg:'#f4f6f2',k:.8},1.6)}

  // ---------- Fair Price Shop (FPS): shops behind an arcade, offices above, long red hipped roof ----------
  const peach=hex('#d9b08e'),cream=hex('#dcc8a6'),tr=hex('#e2d2b6'),roofR=hex('#a5433a');
  {const r=[289,-171,340.5,-158.2],y=gy(312,-165)+.35,fh=3.7,Q=sides(...r),I=[r[0]+5.2,r[1]+3.1,r[2]-1,r[3]-3.1],K=sides(...I);
    cap(W,[[r[0]-.4,r[1]-.4],[r[2]+.2,r[1]-.4],[r[2]+.2,r[3]+.4],[r[0]-.4,r[3]+.4]],[],y+.02,hex('#7c756b'),2);for(const k in Q){W.box(Q[k],-.4,Q[k].L+.4,y-2.5,y+.02,-.5,.4,hex('#8c8377'),2);W.box(Q[k],0,Q[k].L,y+3.0,y+fh+.1,-.45,.02,J(peach,.02),8);const n=Math.round(Q[k].L/3.9);for(let i=0;i<=n;i++){const u=Math.min(Q[k].L-.25,Math.max(.25,i*Q[k].L/n));W.box(Q[k],u-.25,u+.25,y-1,y+3.05,-.48,.03,J(peach,.05),8)}}
    cap(W,[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]],[],y+3.4,hex('#9b8d78'),0,-1);
    const T=['FAIR PRICE SHOP','STATIONERY','GROCERY','','JUICE AND SNACKS','','XEROX  ·  PRINT','','MOBILE RECHARGE','CLOTHES','','FAST FOOD'],BC=['#b3201c','#23408f','#c8931d','#1d6b46','#7a2468'];let q=0;
    for(const k of['n','s','w']){const F=K[k],n=Math.max(1,Math.round(F.L/3.9)),b=F.L/n;for(let i=0;i<n;i++){const u=i*b,op=rnd()<.45;W.box(F,u,u+.35,y,y+3.4,-.2,.04,J(cream,.04),8);W.box(F,u+.35,u+b,y+2.45,y+3.4,-.2,.04,J(cream,.04),8);if(op){W.quad(F.f(u+.35,y,-1.6),F.f(u+b,y,-1.6),F.f(u+b,y+2.45,-1.6),F.f(u+.35,y+2.45,-1.6),F.N,[.16,.12,.08]);W.box(F,u+.5,u+b-1.1,y,y+.95,-.5,-.05,J(hex('#c9c4b8'),.1));for(let j=0;j<14;j++)for(const Y of[.98,1.45,1.9])W.box(F,u+.5+j*.2,u+.64+j*.2,y+Y,y+Y+.2+rnd()*.14,-1.55,-1.4,J([[.6,.1,.06],[.7,.5,.08],[.1,.25,.5],[.6,.55,.45],[.1,.35,.15]][rnd()*5|0],.2))}
          else{const c=J(hex(rnd()<.6?'#8a5a34':'#7d8386'),.08);for(let j=0;j<20;j++)W.box(F,u+.4,u+b-.05,y+j*.122,y+.09+j*.122,-.1,-.05,c,4)}
          const t=T[q++%T.length];if(t)put(F,u+b/2+.15,y+2.86,.07,b-.7,.62,t,{bg:BC[q%5],fg:'#fbf6e6',k:.62})}}
    W.box(K.e,0,K.e.L,y,y+3.4,-.2,0,cream,8);
    for(const k in Q)facade(W,G,Q[k],y+fh,1,{wall:cream,trim:tr,bay:3.9,ww:1.9,wh:1.4,fh:3.5,shade:.5,slab:.25,min:1,np:1});hip4(W,r,y+fh+3.5,3.9,1.2,roofR,1);
    const F=Q.w;put(F,F.L/2,y+3.4,.06,8,.72,'FAIR PRICE SHOP  (FPS)',{bg:'#e9e4c8',fg:'#7e1c20',k:.78});for(let i=0;i<9;i++)bike(W,F,2+i*1.05,y-.32,2.6)}

  // ---------- Old Gallery: two eight-sided halls joined together ----------
  {const y=gy(310,-147)+.35;for(const x of[301.2,319.6]){prism(W,G,x,-148,y,10.2,8,7.8,{wall:cream,trim:tr,top:roofR,win:1,rot:.5,bay:3.9,ww:1.7});for(let i=0;i<8;i++){const a=(i+.5)/8*6.2832,b=(i+1.5)/8*6.2832,P=(t,r,Y)=>[x+Math.cos(t)*r,Y,-148+Math.sin(t)*r];W.tri(P(a,11.3,y+7.6),P(b,11.3,y+7.6),[x,y+10.9,-148],null,J(roofR,.05),1);W.quad(P(a,11.3,y+7.6),P(b,11.3,y+7.6),P(b,10,y+7.6),P(a,10,y+7.6),[0,-1,0],tr)}}
    W.box(frame(306,-158.4,315,-158.4),0,9,y-1,y+7,-10,0,cream,8);const F=frame(315,-137.2,306,-137.2);W.box(F,0,F.L,y-1,y+7.4,-6,-.2,peach,8);W.box(F,3,6,y,y+3,-.25,-.15,DARK);W.box(F,1.6,7.4,y+3.2,y+3.6,-.3,2.2,tr,8);for(const u of[1.9,7.1])W.box(F,u-.2,u+.2,y-1,y+3.2,1.6,2,tr,8);put(F,4.5,y+4.6,-.14,6,.7,'OLD GALLERY',{bg:'#e6e2d4',fg:'#24416f',k:.8})}

  // ---------- Old Administrative Building: a two-storey ring round a planted court ----------
  {const c=[514,-252],n=28,R=20,r=11.6,y=gy(...c)+.35,wall=hex('#cbb9a6'),P=(i,q)=>{const a=i/n*6.28318;return[c[0]+Math.cos(a)*q,c[1]+Math.sin(a)*q]},o={wall,trim:hex('#ddd2c4'),bay:4.4,ww:2.6,wh:1.5,fh:3.5,shade:.6,slab:.3,min:1};
    const A=[...Array(n)].map((_,i)=>P(i,R)),I=[...Array(n)].map((_,i)=>P(n-i,r));edges(A,F=>facade(W,G,F,y,2,o));edges(I,F=>facade(W,G,F,y,2,{...o,wall:hex('#c4b5a2')}));cap(W,A,[I],y+7,hex('#83878a'),2);for(const[g,s]of[[A,1],[I,1]])edges(g,F=>W.box(F,-.1,F.L+.1,y+6.9,y+7.6,-.2,.1,o.trim,8));
    for(let i=0;i<7;i++){const a=3.5+i*.27,F=frame(...[-.105,.105].flatMap(d=>[c[0]+Math.cos(a+d)*18.6,c[1]+Math.sin(a+d)*18.6])),f=F.f,s=F.N[0]*Math.cos(a)+F.N[2]*Math.sin(a)>0?-1:1;G.quad(f(0,y+7.35,0),f(F.L,y+7.35,0),f(F.L,y+8.1,s*4.6),f(0,y+8.1,s*4.6),null,[.02,.04,.11],1)}
    const F=frame(c[0]+4.5,c[1]+R-.4,c[0]-4.5,c[1]+R-.4);canopy(F,0,9,6.5,y,3.3,{col:hex('#b7aa9a'),slab:hex('#c9bdae')});W.box(F,2.8,6.2,y,y+2.8,.35,.5,DARK);put(F,4.5,y+3.7,6.53,8,.5,'OLD ADMINISTRATIVE BUILDING',{bg:'#e6e2d4',fg:'#24416f',k:.8})}

  // ---------- Students' Activity Centre: stepped round front with a dark porch ----------
  {const b=by("Students' Activity Centre (SAC)")[0],y=b.y+.35,c=hex('#d9c08f'),t=hex('#e6d3a8'),x=91,z=-60;prism(W,G,x,z,y-.5,9.4,20,8.2,{wall:c,trim:t,top:hex('#8b8375'),win:1,bay:3,ww:1.5});cap(W,prism(W,G,x,z,y+7.7,9.9,20,.7,{wall:t,top:hex('#8b8375')}),[],y+7.7,t,0,-1);prism(W,G,x,z,y+8.4,6.4,18,2.7,{wall:c,trim:t,top:hex('#8b8375')});cap(W,prism(W,G,x,z,y+11.1,6.9,18,.5,{wall:t,top:hex('#7d7669')}),[],y+11.1,t,0,-1);
    const F=frame(x-6,z-8.6,x+6,z-8.6);canopy(F,0,12,3.8,y,3.2,{col:c,slab:t});W.box(F,1.6,10.4,y,y+2.9,-.2,.3,DARK);for(const u of[1.6,4.4,7.4,10.2])W.box(F,u-.2,u+.2,y,y+3,.2,.5,c,8);W.box(F,.4,11.6,y+3.95,y+4.9,2.2,2.4,c,8);put(F,6,y+3.58,3.83,9.5,.55,"STUDENTS' ACTIVITY CENTRE",{bg:'#e9e4c8',fg:'#27357c',k:.8})}

  // ---------- Department of EIE: long tiled cycle porch on red posts; CSE and ECE next door ----------
  {const b=by('Department of EIE')[0],y=b.y+.35,x0=119,x1=184,zf=Math.min(...b.p.filter((_,i)=>i%2)),F=frame(x0,zf,x1,zf),red=hex('#a84a56'),L=F.L;for(let u=.4;u<=L;u+=(L-.8)/14)W.box(F,u-.17,u+.17,y-1,y+2.8,4.6,4.95,red,8);W.box(F,0,L,y+2.65,y+2.95,4.5,5.05,red,8);
    const tl=hex('#6f3a30');W.quad(F.f(-.5,y+2.75,5.6),F.f(L+.5,y+2.75,5.6),F.f(L+.5,y+3.95,.1),F.f(-.5,y+3.95,.1),null,tl,1);W.quad(F.f(-.5,y+2.72,5.6),F.f(L+.5,y+2.72,5.6),F.f(L+.5,y+3.9,.1),F.f(-.5,y+3.9,.1),[0,-1,0],[.28,.2,.17]);for(let i=0;i<38;i++)if(rnd()<.8)bike(W,F,2+i*1.6,y-.32,2.9);
    // arched blue windows and raised stair bays
    for(const u of[13,L-13]){W.box(F,u-3.4,u+3.4,y+3.9,y+15.2,0,.7,hex('#dcc69a'),8);W.box(F,u-3.7,u+3.7,y+15.2,y+15.6,-.3,1.0,red,8);for(let j=0;j<3;j++)G.quad(F.f(u-1.3,y+5+j*3.3,.72),F.f(u+1.3,y+5+j*3.3,.72),F.f(u+1.3,y+7+j*3.3,.72),F.f(u-1.3,y+7+j*3.3,.72),F.N,[.05,.10,.20])}
    put(F,L*.5,y+4.6,.32,13,1.0,'DEPARTMENT OF ELECTRONICS AND INSTRUMENTATION ENGINEERING');post(178.2,-52.4,-Math.PI/2,2.6,1.3,['DEPARTMENT OF ELECTRONICS AND','INSTRUMENTATION ENGINEERING','→']);
    const c=by('Department of CSE and ECE')[0],C=front(c,-1,0),m=C.L/2;canopy(C,m-4,m+4,4.6,c.y+.35,3.3,{col:hex('#e4d9a8'),slab:hex('#dedbd2')});W.box(C,m-1.6,m+1.6,c.y+.35,c.y+3,.3,.36,DARK);put(C,m,c.y+4.03,4.63,7.6,.66,['DEPARTMENT OF CSE AND ECE','NITS SUPERCOMPUTING CENTRE'],{bg:'#24324a',fg:'#eef0f2',k:.78})}

  // ---------- Mechanical, CDAC, Electrical, Civil and Mathematics ----------
  {const b=by('Department of Mechanical Engineering')[0],F=front(b,0,1),z=Math.max(...b.p.filter((_,i)=>i%2)),K=frame(407.2,z-.3,401.2,z-.3),y=b.y+.35;canopy(K,0,6,2.2,y,3.4,{});put(K,3,y+3.78,2.23,5.8,.5,'DEPARTMENT OF MECHANICAL ENGINEERING')}
  {const b=by('Production / CDAC Building')[0],F=front(b,0,1),y=b.y+.35,m=F.L/2,c=hex('#d3c08c');W.box(F,m-7,m-3,y-1,y+11.2,-.2,1.6,c,8);W.box(F,m+3,m+7,y-1,y+11.2,-.2,1.6,c,8);W.box(F,m-7,m+7,y+9.6,y+11.6,-.2,1.9,c,8);W.quad(F.f(m-3,y,.3),F.f(m+3,y,.3),F.f(m+3,y+9.6,.3),F.f(m-3,y+9.6,.3),F.N,[.07,.065,.06]);put(F,m,y+10.6,1.95,11,1.0,'PRODUCTION  ·  CDAC BUILDING',{bg:'#e6e2d4',fg:'#24416f',k:.7});
    // light well over the inner court
    const cx=295,cz=-291,R=[cx-13,cz-8,cx+13,cz+8],Y=y+9.9;for(const k of Object.values(sides(...R)))W.box(k,0,k.L,Y,Y+1.5,-.2,0,hex('#c9bb93'),8);for(let i=0;i<6;i++){const a=R[0]+i*26/6;G.quad([a,Y+1.5,R[1]],[a+26/12,Y+2.9,R[1]],[a+26/12,Y+2.9,R[3]],[a,Y+1.5,R[3]],null,[.10,.14,.15],1);G.quad([a+26/12,Y+2.9,R[1]],[a+26/6,Y+1.5,R[1]],[a+26/6,Y+1.5,R[3]],[a+26/12,Y+2.9,R[3]],null,[.12,.16,.17],1)}}
  {const b=by('Department of Electrical Engineering')[0],y=b.y+.35;hip4(W,[417.2,-97,467,-80.8],y+13.2,3.2,.9,hex('#b5553a'),1);post(469.6,-103.5,Math.PI/2,2.4,1.1,['विद्युत अभियांत्रिकी विभाग','ELECTRICAL ENGINEERING','DEPARTMENT  ←'],{bg:'#ecebe5',fg:'#b3201c',k:.72});const F=front(b,1,0);put(F,F.L/2,y+8.7,.35,9,.9,'ELECTRICAL ENGINEERING')}
  {const b=by('Departments of Civil Engineering and Mathematics')[0],y=b.y+.35,F=front(b,1,0),m=F.L/2;canopy(F,m-3.5,m+3.5,3.6,y,3.2,{col:hex('#cdb7a4')});W.box(F,m-1.5,m+1.5,y,y+2.8,.3,.4,DARK);put(F,m,y+8.3,.36,5.6,1.05,['DEPARTMENT OF','MATHEMATICS']);put(F,m,y+3.58,3.63,6.6,.6,'DEPARTMENT OF CIVIL ENGINEERING')}
  {const b=by('Science Building (Physics and Chemistry)')[0],y=b.y+.35+9.9;hip4(W,[407.9,-130,430,-113.5],y,3.2,.9,roofR,1);const o=by('Old Library')[0];hip4(W,[337.3,-127.7,363.9,-109.4],o.y+.35+6.6,3.6,1,hex('#6b2f2c'),1)}

  // ---------- hostel and school name boards ----------
  {const y=B.find(b=>b.k==='h8').y+.35,F=frame(19.1,-318,19.1,-309);put(F,4.5,y+3.75,.05,6.6,.62,'M. VISVESVARAYA HOSTEL',{bg:'#e6e2d4',fg:'#24416f',k:.8})}
  {const b=by('Girls Hostel 2 (Reve Maison)')[0],F=front(b,0,1);if(F)put(F,F.L/2,b.y+4.1,.6,Math.min(9,F.L*.6),1,'REVE MAISON',{bg:'#e8dfae',fg:'#7b1a22',k:.85})}
  {const b=by('Girls Hostel 1 (Deigratia)')[0],F=front(b,0,-1);if(F)put(F,F.L/2,b.y+4.1,.6,Math.min(9,F.L*.6),1,'DEIGRATIA',{bg:'#e2d25a',fg:'#2b4a2b',k:.85})}
  {const b=B.find(b=>b.k==='kalpana'),F=front(b,1,0)||front(b,0,-1);if(F)put(F,F.L/2,b.y+4.1,.4,Math.min(8,F.L*.7),.8,'KALPANA CHAWLA HALL',{bg:'#f0f0ec',fg:'#24416f',k:.8})}
  // Kendriya Vidyalaya: green-topped stair towers and roof panels where the satellite picture shows them
  {const b=by('Kendriya Vidyalaya')[0],y=b.y+.35,li=hex('#b9a9c2');for(const[x,z]of[[91.2,-561.6],[139.4,-555.4],[132.8,-514.8],[84.6,-522.4]])prism(W,G,x,z,y-1,3.5,8,13,{wall:li,trim:hex('#d9d2de'),top:hex('#9cc0ae'),rot:.5});
    const pan=(x0,z0,x1,z1)=>G.quad([x0,y+10.35,z1],[x1,y+10.35,z1],[x1,y+11.7,z0],[x0,y+11.7,z0],null,[.02,.035,.09]);for(const[x0,z0,n,w,d]of[[80,-545,1,7,7],[80,-536,1,7,7],[91,-545,1,6,7],[91,-536,1,6,7],[113,-558,3,7,5],[125,-539.5,2,8,8],[125,-527,2,8,7],[92,-520,1,8,4],[104,-518.5,2,8,4]])for(let i=0;i<n;i++)pan(x0+i*(w+.5),z0,x0+i*(w+.5)+w,z0+d);
    const F=frame(87,-517,129,-509.5),m=F.L*.45,g=F.N[2]>0?F:frame(129,-509.5,87,-517);canopy(g,m-5,m+5,3,y,3.4,{});put(g,m,y+3.77,3.03,10,.66,'KENDRIYA VIDYALAYA',{bg:'#6b1c24',fg:'#f2ead8',k:.8})}
  return signs}
