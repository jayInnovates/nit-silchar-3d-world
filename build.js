// Building geometry: every facade is real geometry (recessed windows, slabs, shades), merged into two meshes.
import * as T from 'three';
export const rnd=(s=>()=>((s=Math.imul(s^s>>>15,1|s))^(s+=Math.imul(s^s>>>7,61|s)),((s^s>>>14)>>>0)/4294967296))(91);
export const hex=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]};
const J=(c,j=.05)=>{const k=1+(rnd()-.5)*2*j;return[c[0]*k,c[1]*k,c[2]*k]};
export class Geo{
  constructor(){this.p=[];this.n=[];this.c=[];this.k=[]}
  tri(a,b,c,n,col,k){const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
    const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=Math.hypot(x,y,z)||1;if(l<1e-7)return;const g=!n&&(k===1||k===2||k===4)&&y<0?-1:1;let N=n||[x/l*g,y/l*g,z/l*g];
    if(x*N[0]+y*N[1]+z*N[2]<0){const t=b;b=c;c=t}
    this.p.push(...a,...b,...c);for(let i=0;i<3;i++){this.n.push(...N);this.c.push(...col);this.k.push(k)}}
  quad(a,b,c,d,n,col,k=0){this.tri(a,b,c,n,col,k);this.tri(a,c,d,n,col,k)}
  // box in a local frame: f(u,y,d)->xyz with axes U,N
  box(F,u0,u1,y0,y1,d0,d1,col,k=0){const{f,U,N}=F,m=v=>v.map(x=>-x);
    this.quad(f(u0,y0,d1),f(u1,y0,d1),f(u1,y1,d1),f(u0,y1,d1),N,col,k);this.quad(f(u0,y0,d0),f(u1,y0,d0),f(u1,y1,d0),f(u0,y1,d0),m(N),col,k);
    this.quad(f(u0,y0,d0),f(u0,y0,d1),f(u0,y1,d1),f(u0,y1,d0),m(U),col,k);this.quad(f(u1,y0,d0),f(u1,y0,d1),f(u1,y1,d1),f(u1,y1,d0),U,col,k);
    this.quad(f(u0,y1,d0),f(u1,y1,d0),f(u1,y1,d1),f(u0,y1,d1),[0,1,0],col,k);this.quad(f(u0,y0,d0),f(u1,y0,d0),f(u1,y0,d1),f(u0,y0,d1),[0,-1,0],col,k)}
  mesh(mat){const g=new T.BufferGeometry();for(const[n,a,s]of[['position',this.p,3],['normal',this.n,3],['color',this.c,3],['aK',this.k,1]])g.setAttribute(n,new T.BufferAttribute(new Float32Array(a),s));
    const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=true;return m}
}
export const frame=(ax,az,bx,bz)=>{const L=Math.hypot(bx-ax,bz-az),ux=(bx-ax)/L,uz=(bz-az)/L,N=[uz,0,-ux];return{L,U:[ux,0,uz],N,f:(u,y,d)=>[ax+ux*u+N[0]*d,y,az+uz*u+N[2]*d]}};
const pts=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o};
export function cap(W,ring,holes,y,col,k,up=1){const R=ring.map(p=>new T.Vector2(...p)),H=(holes||[]).map(h=>h.map(p=>new T.Vector2(...p)));const all=[...R,...H.flat()];
  for(const t of T.ShapeUtils.triangulateShape(R,H)){const[a,b,c]=t.map(i=>[all[i].x,y,all[i].y]);W.tri(a,b,c,[0,up,0],col,k)}}
const GL=()=>{const r=rnd();return r<.07?[1.5,.95,.42]:r<.3?[.10,.13,.14]:[.035+r*.03,.055+r*.035,.065+r*.04]};
// one facade, split into bays and floors
export function facade(W,G,F,y0,fl,o){const{L}=F,fh=o.fh||3.3,H=fl*fh,n=Math.max(1,Math.round(L/(o.bay||3.2))),bw=L/n,blank=L<(o.min||2.2);
  if(blank){W.quad(F.f(0,y0,0),F.f(L,y0,0),F.f(L,y0+H,0),F.f(0,y0+H,0),F.N,o.end||o.wall,0)}
  else for(let j=0;j<fl;j++){const Y=y0+j*fh,wc=(o.floors&&o.floors[j])||((o.endL&&L<o.endL)?o.end:o.wall);
    for(let i=0;i<n;i++){const u=i*bw,col=J(o.alt&&(i%o.altN===o.altN-1)&&L>(o.endL||0)?o.alt:wc,.025);
      const small=o.endL&&L<o.endL,ww=Math.min(small?.9:(o.ww||1.6),bw*.86),wh=small?1.1:(o.wh||1.4),a=u+(bw-ww)/2,b=a+ww,s=Y+(o.sill??1),t=Math.min(Y+fh-.25,s+wh),dp=-(o.dep||.28),f=F.f,N=F.N;
      if(small&&i%2){W.quad(f(u,Y,0),f(u+bw,Y,0),f(u+bw,Y+fh,0),f(u,Y+fh,0),N,col);continue}
      W.quad(f(u,Y,0),f(a,Y,0),f(a,Y+fh,0),f(u,Y+fh,0),N,col);W.quad(f(b,Y,0),f(u+bw,Y,0),f(u+bw,Y+fh,0),f(b,Y+fh,0),N,col);
      W.quad(f(a,Y,0),f(b,Y,0),f(b,s,0),f(a,s,0),N,o.span||col);W.quad(f(a,t,0),f(b,t,0),f(b,Y+fh,0),f(a,Y+fh,0),N,col);
      const U=F.U,m=U.map(x=>-x),rc=o.rev||col;W.quad(f(a,s,0),f(a,s,dp),f(a,t,dp),f(a,t,0),U,rc);W.quad(f(b,s,0),f(b,s,dp),f(b,t,dp),f(b,t,0),m,rc);
      W.quad(f(a,s,0),f(b,s,0),f(b,s,dp),f(a,s,dp),[0,1,0],rc);W.quad(f(a,t,0),f(b,t,0),f(b,t,dp),f(a,t,dp),[0,-1,0],rc);
      G.quad(f(a,s,dp),f(b,s,dp),f(b,t,dp),f(a,t,dp),N,GL());
      const fr=o.frame||[.75,.74,.7];for(const q of[a+ww/3,a+ww*2/3])W.box(F,q-.025,q+.025,s,t,dp,dp+.05,fr);W.box(F,a,b,s+(t-s)*.68-.02,s+(t-s)*.68+.02,dp,dp+.05,fr);
      if(o.shade)W.box(F,a-.2,b+.2,t+.06,t+.14,0,o.shade,o.trim||col);
      if(o.balc&&i%o.balc===1&&!small){W.box(F,u+.1,u+bw-.1,Y-.06,Y+.08,0,1.25,o.trim||col);W.box(F,u+.1,u+bw-.1,Y+.08,Y+.95,1.17,1.25,o.trim||col);for(const q of[u+.1,u+bw-.18])W.box(F,q,q+.08,Y+.08,Y+.95,0,1.25,o.trim||col)}
      if(!small&&!o.balc&&rnd()<(o.ac??.06))W.box(F,b-.8,b-.05,s-.7,s-.15,.02,.38,[.62,.62,.6]);
    }
    if(o.slab)W.box(F,-.02,L+.02,Y+fh-.16,Y+fh+.02,0,o.slab,o.trim||wc);
  }
  if(o.fin&&L>(o.endL||0))for(let i=0;i<=n;i++)W.box(F,Math.max(0,i*bw-o.finW/2),Math.min(L,i*bw+o.finW/2),y0,y0+H+.1,0,o.fin,o.finC||o.trim);
  if(!o.np)W.box(F,-.05,L+.05,y0-3,y0+.45,0,.08,o.plinth||[.27,.26,.25]);
}
export function edges(r,cb){for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],F=frame(a[0],a[1],b[0],b[1]);if(F.L>.05)cb(F,i)}}
export function parapet(W,ring,y,h,col,w=.22,kc){edges(ring,F=>W.box(F,-w*.5,F.L+w*.5,y,y+h,-w,.04,col,kc||0))}
const CR=hex('#d8c9a4'),WH=hex('#d9d6cd'),RT=hex('#8a4030'),GR=hex('#7b7a76');
export const ST={
  hall:{wall:hex('#d6c69f'),trim:hex('#e4d9bd'),bay:3,ww:1.9,wh:1.3,sill:1.5,shade:.5,slab:.7,fh:4.3,min:1.6,ac:0,top:hex('#77726a'),low:1},
  h67:{wall:hex('#d6c69f'),trim:hex('#e4d9bd'),span:hex('#c9b68c'),bay:3,ww:1.9,wh:1.45,shade:.6,slab:.22,fin:.18,finW:.32,rev:hex('#b9aa84'),top:hex('#6e6b66')},
  h5:{wall:hex('#ccc0a2'),trim:hex('#ddd3b9'),bay:3,ww:1.6,shade:.55,slab:.2,top:hex('#66645f')},
  h8:{wall:hex('#dcc4b6'),trim:hex('#eee6da'),alt:hex('#c98a7c'),altN:3,bay:3.1,ww:1.5,wh:1.4,shade:.55,slab:.16,balc:3,end:hex('#e4dccf'),endL:9},
  link:{wall:hex('#e2d8cb'),trim:hex('#b9665a'),bay:3,ww:1.7,slab:.3,top:hex('#8a8580')},
  h9:{wall:hex('#c0552c'),trim:hex('#e9e6df'),span:hex('#c0552c'),alt:hex('#9c2a33'),altN:9,bay:3.3,ww:2.6,wh:1.3,sill:1.15,slab:.3,fin:.42,finW:.34,finC:hex('#ece9e2'),end:hex('#e6e3dc'),endL:15,shade:.35,top:hex('#a5a29a'),ac:.02,fh:3.25,low:1},
  cross:{wall:hex('#dedad0'),trim:hex('#e9e6de'),bay:3.2,ww:2.1,wh:1.9,sill:.55,dep:1.1,rev:hex('#8d8a84'),slab:.35,eave:hex('#a94a2f'),top:hex('#6f6b64')},
  acad_red:{wall:hex('#d8b9a0'),trim:hex('#ead9c8'),span:hex('#b8604c'),bay:3.4,ww:1.8,wh:1.6,shade:.5,slab:.25},
  acad_cse:{wall:hex('#dedbd2'),trim:hex('#c08a62'),bay:3.4,ww:1.8,wh:1.5,shade:.45,slab:.35,roof:hex('#a8605a'),rev:hex('#cfcbc0')},acad_eie:{wall:hex('#dcc69a'),trim:hex('#a84a56'),bay:3.4,ww:1.9,wh:1.6,shade:.6,slab:.34,fin:.16,finW:.28,finC:hex('#c98f7e'),roof:hex('#9d4033')},
  oldclass:{wall:hex('#d9b996'),trim:hex('#e6d2b4'),bay:3.4,ww:2.1,wh:1.6,shade:.8,slab:.2,fh:4.3,roof:hex('#7a4032')},cdac:{wall:hex('#d3c08c'),trim:hex('#e2d4ac'),bay:4,ww:2.4,wh:1.9,sill:.8,shade:.7,slab:.3,fin:.7,finW:.5,top:hex('#8b8983')},
  reve:{wall:hex('#d7aab0'),trim:hex('#ecdfe0'),bay:3.2,ww:1.6,wh:1.4,shade:.6,slab:.3,balc:3,roof:hex('#b3352c')},kalpana:{wall:hex('#c9804f'),trim:hex('#e6d9c4'),bay:3.2,ww:1.7,wh:1.4,shade:.6,slab:.3,roof:hex('#a8402f')},kv:{wall:hex('#dad8d0'),trim:hex('#cbbfd2'),bay:3.4,ww:2.2,wh:1.5,shade:.5,slab:.3,top:hex('#8f8d88')},
  deig:{wall:hex('#cf9a78'),trim:hex('#e6d3bd'),bay:3.2,ww:1.6,wh:1.4,shade:.6,slab:.3,roof:hex('#8f4a3c')},health:{wall:hex('#dccbb0'),trim:hex('#b98577'),bay:3.4,ww:2.2,wh:1.5,shade:.6,slab:.3,fin:.2,finW:.3,finC:hex('#b98577'),roof:hex('#a8503f')},tih:{wall:hex('#dfddd7'),trim:hex('#eceae5'),bay:3.4,ww:2.2,wh:1.5,shade:.6,slab:.3,plinth:[.09,.09,.095],top:hex('#5a5d60'),fh:3.5,ac:0},
  acad_brown:{wall:hex('#c9b391'),trim:hex('#dccaae'),bay:3.4,ww:2,shade:.7,slab:.3},
  acad_old:{wall:hex('#d6c3b2'),trim:hex('#ded2c4'),bay:3.2,ww:2.2,wh:1.5,shade:.7,slab:.3,fin:.3,finW:.2,top:hex('#77736d')},
  acad_hip:{wall:hex('#d6c3b2'),trim:hex('#ded2c4'),bay:3.2,ww:2.2,wh:1.5,shade:.7,slab:.3,fin:.3,finW:.2,top:hex('#77736d'),low:1},
  white4:{wall:hex('#dcdad3'),trim:hex('#eeece6'),bay:3.4,ww:1.7,shade:.6,slab:.2,fin:.35,finW:.3,top:hex('#8b8983')},
  oldred:{wall:hex('#d2b48c'),trim:hex('#e3d3b6'),bay:3.2,ww:1.5,shade:.5},old:{wall:hex('#cbbb98'),trim:hex('#ddd1b5'),bay:3.1,ww:1.7,shade:.6,slab:.2,top:hex('#6c6963')},
  cream:{wall:hex('#d8ceb8'),trim:hex('#e8e1d1'),bay:3.2,ww:1.6,shade:.5,slab:.18,balc:4,top:hex('#7e7b75')},girls:{wall:hex('#e4e0d7'),trim:hex('#ece8df'),span:hex('#d4512b'),bay:3.2,ww:2.7,wh:1.75,sill:1.05,dep:1.15,rev:hex('#c9c3b6'),slab:.12,end:hex('#e4e0d7'),endL:9,ac:0},
  tower:{wall:hex('#8fb0c8'),trim:hex('#d6d3cb'),floors:{0:hex('#b2544d')},bay:3,ww:1.4,wh:1.3,shade:.5,slab:.25,balc:3,fin:.12,finW:.35,top:hex('#a19c94'),fh:3.15},
  tri:{wall:hex('#dcc3a4'),trim:hex('#ece0cd'),bay:3,ww:1.4,shade:.45,slab:.15,balc:3},workshop:{wall:hex('#d3bd9b'),trim:hex('#c5ae8b'),bay:4,ww:2.8,wh:1.1,sill:3.6,fh:6.5},
  sports:{wall:hex('#dedcd6'),trim:hex('#cfccc4'),bay:5,ww:2.2,wh:1.2,sill:6.4,fh:10.5,slab:.3},guest:{wall:hex('#e6e0d6'),trim:hex('#f0ece4'),floors:{0:hex('#b8685a')},bay:3.2,ww:1.8,wh:1.6,shade:.5,slab:.4},
};
export function buildAll(S,roofs,hy){const W=new Geo(),G=new Geo();let dropped=0;
  const RP=[];for(const r of S.roads){if(r.t)continue;for(let i=0;i<r.p.length-2;i+=2){const n=Math.ceil(Math.hypot(r.p[i+2]-r.p[i],r.p[i+3]-r.p[i+1])/2)||1;for(let k=0;k<n;k++)RP.push([r.p[i]+(r.p[i+2]-r.p[i])*k/n,r.p[i+1]+(r.p[i+3]-r.p[i+1])*k/n,r.w/2+1])}}
  const grid=new Map();for(const q of RP){const k=(q[0]>>4)+'_'+(q[1]>>4);(grid.get(k)||grid.set(k,[]).get(k)).push(q)}
  const onRoad=R=>{const cx=R.reduce((a,p)=>a+p[0],0)/R.length,cz=R.reduce((a,p)=>a+p[1],0)/R.length,E=[[cx,cz]];R.forEach((p,i)=>{const q=R[(i+1)%R.length];for(let k=0;k<3;k++)E.push([p[0]+(q[0]-p[0])*k/3,p[1]+(q[1]-p[1])*k/3])});for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const q of grid.get(((cx>>4)+a)+'_'+((cz>>4)+b))||[])for(const e of E)if(Math.hypot(q[0]-e[0],q[1]-e[1])<q[2])return true;return false};
  S.buildings.forEach((b,i)=>{const R=pts(b.p),H=(b.h||[]).map(pts),s=b.s,y0=b.y+.35;
    if(s==='hut'||s==='house'){if(onRoad(R)){dropped++;b.gone=1;window.dropped=dropped;return}hut(W,G,R,y0-.2,s,b.f,b.r);return}
    if(s==='h8mid'||s==='library'||s==='admin'||s==='gallery'||s==='arya'||s==='own'||s.startsWith('bh'))return;
    const o=ST[s]||ST.cream,fh=o.fh||3.3,fl=['workshop','sports'].includes(s)?1:b.f,top=y0+fl*fh;
    for(const r of[R,...H])edges(r,F=>facade(W,G,F,y0,fl,o));
    const rf=roofs[i];
    if(rf){const[k,t]=rf,c=o.roof?o.roof:s==='acad_brown'?hex('#6b3a30'):s==='workshop'?hex('#7a4334'):s==='sports'?hex('#6f7374'):hex('#a8533a');
      for(let q=0;q<t.length;q+=9)W.tri([t[q],top+.12+t[q+1],t[q+2]],[t[q+3],top+.12+t[q+4],t[q+5]],[t[q+6],top+.12+t[q+7],t[q+8]],null,J(c,.02),k);
      if(b.e){cap(W,pts(b.e),H,top+.02,o.trim,0,-1);edges(pts(b.e),F=>W.box(F,0,F.L,top-.12,top+.14,-.12,.38,o.trim))}
    }else{cap(W,R,H,top,o.top||GR,2);if(o.low)parapet(W,R,top-.1,.35,o.trim);else parapet(W,R,top-.1,1.05,o.trim);H.forEach(h=>parapet(W,h,top-.1,1.05,o.trim));
      if(o.eave){edges(R,F=>{const f=F.f;W.quad(f(-.9,top-.5,.95),f(F.L+.9,top-.5,.95),f(F.L,top+.75,.05),f(0,top+.75,.05),[F.N[0]*.8,.6,F.N[2]*.8],o.eave,1);W.quad(f(-.9,top-.5,.95),f(F.L+.9,top-.5,.95),f(F.L,top-.5,0),f(0,top-.5,0),[0,-1,0],o.trim)})}
      // stair heads, tanks, solar panels
      const cx=R.reduce((a,p)=>a+p[0],0)/R.length,cz=R.reduce((a,p)=>a+p[1],0)/R.length;let L=null;edges(R,F=>{if(!L||F.L>L.L)L=F});const wi=o.low?0:H.length?9:Math.min(12,Math.abs((cx-L.f(0,0,0)[0])*L.N[0]+(cz-L.f(0,0,0)[2])*L.N[2])*1.5);
      if(wi>4){const a=L.L*.18;W.box(L,a,a+4,top,top+2.8,-wi+1,-1.2,o.trim);W.box(L,a-.3,a+4.3,top+2.8,top+3,-wi+.7,-.9,o.eave||o.trim,o.eave?1:2);
        for(let q=0;q<3;q++){const u=L.L*.42+q*2.1;tank(W,L.f(u,top,-2.2),.85)}
        if(s!=='h9')for(let q=0;q<Math.min(5,L.L/14);q++){const u=L.L*.55+q*3.9;if(u<L.L-4){const f=L.f;G.quad(f(u,top+.5,-1.4),f(u+3.4,top+.5,-1.4),f(u+3.4,top+1.6,-3.6),f(u,top+1.6,-3.6),null,[.02,.035,.09])}}}
    }
    if(s==='guest')guestBand(W,R,y0);
    
  });
  const by=n=>S.buildings.find(b=>b.s===n);library(W,G,by('library').y+.35,hy);admin(W,G,pts(by('admin').p),by('admin').y+.35);gallery(W,G,by('gallery').y+.35);
  stands(W,S,hy);gate(W,S,hy);sportsPorch(W,by('sports'));
  return{W,G}}
function tank(W,p,r){const n=12;for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,c=[.035,.035,.04],P=(t,y,k=1)=>[p[0]+Math.cos(t)*r*k,p[1]+y,p[2]+Math.sin(t)*r*k];const m=(a+b)/2;
  W.quad(P(a,.2),P(b,.2),P(b,1.5),P(a,1.5),[Math.cos(m),0,Math.sin(m)],c);W.quad(P(a,1.5),P(b,1.5),P(b,1.85,.35),P(a,1.85,.35),null,c)}}
const HC=['#8d9296','#a4a6a5','#7a4a38','#93625a','#b3b2ad','#5d6f78','#6c7f72','#b9b7b0'].map(hex),HW=['#cfc6b2','#b9ab91','#c9a78a','#d8d4ca','#a8b5b0'].map(hex);
function hut(W,G,R,y,s,f,hp){if(R.length<4)return;R=R.slice(0,4);const e=(i,j)=>Math.hypot(R[i][0]-R[j][0],R[i][1]-R[j][1]);if(e(0,1)<e(1,2))R=[R[1],R[2],R[3],R[0]];
  const h=(s==='house'?3.1:2.6)*f,wc=hp?J(hex('#d9d3c4'),.05):HW[rnd()*5|0],rc=hp?hex('#a8533a'):s==='house'&&rnd()<.6?RT:HC[rnd()*8|0],k=rc===RT?1:4;edges(R,F=>{W.quad(F.f(0,y-2,0),F.f(F.L,y-2,0),F.f(F.L,y+h,0),F.f(0,y+h,0),F.N,wc);
    if(F.L>4)for(let j=0;j<f;j++)for(let u=1.2;u<F.L-1.8;u+=3.2)G.quad(F.f(u,y+j*3+1,.03),F.f(u+1.1,y+j*3+1,.03),F.f(u+1.1,y+j*3+2.1,.03),F.f(u,y+j*3+2.1,.03),F.N,GL())});
  const o=.6,m=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],w=e(1,2),L=e(0,1),rh=w*.24,F=frame(...R[0],...R[1]),g=F.f,Y=y+h-.12;
  const in_=-w;if(hp){const a=g(w*.42,Y+rh*1.25,in_/2),b=g(L-w*.42,Y+rh*1.25,in_/2),A=g(-o,Y,o),B=g(L+o,Y,o),C=g(L+o,Y,in_-o),D=g(-o,Y,in_-o);W.quad(A,B,b,a,null,rc,k);W.quad(C,D,a,b,null,rc,k);W.tri(D,A,a,null,rc,k);W.tri(B,C,b,null,rc,k);W.quad(D,C,B,A,[0,-1,0],[.5,.48,.44]);return}
  W.quad(g(-o,Y,o),g(L+o,Y,o),g(L+o,Y+rh+.15,in_/2),g(-o,Y+rh+.15,in_/2),null,rc,k);W.quad(g(-o,Y,in_-o),g(L+o,Y,in_-o),g(L+o,Y+rh+.15,in_/2),g(-o,Y+rh+.15,in_/2),[F.N[0]*-.4,.9,F.N[2]*-.4],rc,k);
  for(const u of[0,L])W.tri(g(u,Y,0),g(u,Y,in_),g(u,Y+rh,in_/2),F.U.map(q=>q*(u?1:-1)),wc,0)}
function guestBand(W,R,y){const w=hex('#e8e3da'),r=hex('#8d1f22');edges(R,F=>{if(F.L<3.5)return;for(const Y of[y+.35,y+2.75])W.box(F,.1,F.L-.1,Y,Y+.4,.02,.07,r);
  for(let u=.6;u<F.L-.6;u+=.9)for(const Y of[y+.55,y+2.95]){const f=F.f;W.quad(f(u-.36,Y,.09),f(u,Y-.18,.09),f(u+.36,Y,.09),f(u,Y+.18,.09),F.N,w)}})}
function mess(W,G,b,R,H,y){ // oval dining hall in the middle of the plus-shaped hostels
  const h=H.map(r=>r.reduce((a,p)=>[a[0]+p[0]/r.length,a[1]+p[1]/r.length],[0,0])),cx=h.reduce((a,p)=>a+p[0]/h.length,0),cz=h.reduce((a,p)=>a+p[1]/h.length,0);
  prism(W,G,cx,cz,y,14,24,4.6,{wall:hex('#c9b68c'),top:hex('#5e5b57'),win:1});prism(W,G,cx,cz,y+4.6,9,24,1.5,{wall:hex('#d6c69f'),top:hex('#6a6763')});prism(W,G,cx,cz,y+6.1,4.5,18,1.2,{wall:hex('#d6c69f'),top:hex('#76736e')})}
export function prism(W,G,cx,cz,y,r,n,h,o){const P=(i,q=r)=>{const a=(i+(o.rot||0))/n*6.28318;return[cx+Math.cos(a)*q,cz+Math.sin(a)*q]};const R=[...Array(n)].map((_,i)=>P(i));
  edges(R,F=>{if(o.win&&F.L>2){facade(W,G,F,y,Math.max(1,Math.round(h/3.8)),{wall:o.wall,trim:o.trim||o.wall,bay:o.bay||3.4,ww:o.ww||1.8,wh:1.6,fh:h/Math.max(1,Math.round(h/3.8)),shade:.4,min:1,sill:o.sill,np:o.np})}else W.quad(F.f(0,y,0),F.f(F.L,y,0),F.f(F.L,y+h,0),F.f(0,y+h,0),F.N,o.wall)});
  cap(W,R,[],y+h,o.top,2);return R}
function library(W,G,y,hy){
  const tan=hex('#a58d74'),wht=hex('#c9ccce'),pan=hex('#a9b0b4'),brk=hex('#b5673c'),blk=[.05,.05,.055],tl=()=>{const k=.8+rnd()*.5;return[.02*k,.085*k,.1*k]};
  const x0=84,x1=141,z0=-137,F=frame(x0,z0,x1,z0),L=F.L,f=F.f,h=12.4;
  // glazed atrium behind the colonnade
  const g0=30,g1=53;const curt=(F,u0,u1,Y0,Y1,d,nx,ny,dark)=>{const du=(u1-u0)/nx,dy=(Y1-Y0)/ny;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)G.quad(F.f(u0+i*du,Y0+j*dy,d),F.f(u0+i*du+du,Y0+j*dy,d),F.f(u0+i*du+du,Y0+j*dy+dy,d),F.f(u0+i*du,Y0+j*dy+dy,d),F.N,tl());
    for(let i=0;i<=nx;i++)W.box(F,u0+i*du-.04,u0+i*du+.04,Y0,Y1,d,d+.1,dark||blk);for(let j=0;j<=ny;j++)W.box(F,u0,u1,Y0+j*dy-.04,Y0+j*dy+.04,d,d+.1,dark||blk)};
  W.box(F,0,g0,y-3,y+h,-14,0,tan);W.box(F,g1,L,y-3,y+h,-14,0,tan);W.box(F,g0,g1,y+9.4,y+h,-14,.25,tan);curt(F,g0,g1,y,y+9.4,-5,12,6);
  W.box(F,g0,g1,y-3,y+.05,-6,1.5,[.5,.48,.45],2);W.box(F,g0,g1,y+4.5,y+4.9,-5,-1,wht);
  for(const u of[g0+.5,g0+8.3,g0+16,g1-.5])W.box(F,u-.42,u+.42,y-1,y+9.5,-1.1,-.25,wht);
  for(const[a,b]of[[g0-7.5,g0-1.5],[g1+.6,g1+3.6]])for(const q of[1.2,5.6]){curt(F,a,b,y+q,y+q+2.9,.05,4,2)}
  W.box(F,-7,5,y+4.2,y+4.7,-2,1.8,tan);W.box(F,-7,5,y+8.1,y+8.6,-2,1.8,tan);
  // upper glass box
  const B=frame(x0+g0-1,z0+6,x0+L-1,z0+6);W.box(B,0,B.L,y+h,y+h+6,-11,-.3,wht);curt(B,.5,B.L-.5,y+h+.3,y+h+5.4,0,16,4);W.box(B,-.4,B.L+.4,y+h+5.4,y+h+6.1,-11,.5,wht);
  W.box(F,g0-7.5,g0-2.5,y+h,y+h+9,-14,-8,tan);W.box(F,g0-8,g0-2,y+h+9,y+h+9.4,-14.5,-7.5,wht);
  for(let i=0;i<3;i++)W.box(F,8+i*2.2,9.7+i*2.2,y+h,y+h+1.5+i*.4,-7,-2.5,[.68,.7,.71],4);
  // rear annexe
  const A=frame(62,-104,138,-104);edges([[62,-104],[120,-104],[120,-82],[62,-82]],E=>{facade(W,G,E,y,4,{wall:brk,trim:wht,bay:3.6,ww:1.7,wh:1.7,fh:3.6,slab:.18,dep:.35,rev:wht});W.box(E,0,E.L,y+14.4,y+15.2,-.3,.12,wht)});cap(W,[[62,-104],[120,-104],[120,-82],[62,-82]],[],y+14.4,GR,2);{const E=frame(120,-82,62,-82);W.box(E,1,8,y-1,y+15.8,-.2,1.3,wht);curt(E,1.5,7.5,y+.6,y+15,1.35,4,9);W.box(E,40,50,y+14.4,y+17.6,-9,-3,brk);const D=frame(62,-82,62,-104);W.box(D,8.5,13.5,y-.5,y+3.3,.02,.12,wht);W.box(D,9.2,12.8,y,y+2.8,.12,.18,[.07,.07,.075]);W.box(D,8,14,y+3.3,y+3.6,0,1.8,wht)}
  // drum: five silver bands, four dark glass strips. It stands west of the front block, right of it when seen from the garden.
  const cx=147.5-61,cz=-114.5,r=21.5,n=72,H=20.2,dx=-6.6;const P=(a,q,Y)=>[cx+dx+Math.cos(a)*q,Y,cz+Math.sin(a)*q];
  for(let i=0;i<n;i++){const a=i/n*6.28318,b=(i+1)/n*6.28318,m=(a+b)/2,N=[Math.cos(m),0,Math.sin(m)];let Y=y-2;const seq=[[3,pan,0],[1.5,0,.35],[2.9,pan,0],[1.5,0,.35],[2.9,pan,0],[1.5,0,.35],[2.9,pan,0],[1.5,0,.35],[2.6,pan,-.25]];
    seq.forEach(([d,c,q],j)=>{if(j===0)d+=2;const rr=r+(Y-y)*.05-q;if(c)W.quad(P(a,rr,Y),P(b,rr,Y),P(b,rr+d*.05,Y+d),P(a,rr+d*.05,Y+d),N,J(c,.035),5);else{G.quad(P(a,rr,Y),P(b,rr,Y),P(b,rr,Y+d),P(a,rr,Y+d),N,tl());W.quad(P(a,rr,Y),P(b,rr,Y),P(b,rr+.45,Y),P(a,rr+.45,Y),[0,1,0],pan);W.quad(P(a,rr,Y+d),P(b,rr,Y+d),P(b,rr+.45,Y+d),P(a,rr+.45,Y+d),[0,-1,0],pan);
        if(i%2)W.quad(P(a-.004,rr+.08,Y),P(a+.004,rr+.08,Y),P(a+.004,rr+.08,Y+d),P(a-.004,rr+.08,Y+d),N,[.5,.52,.53])}Y+=d});
    const Rr=[[r+1.05,H],[17,H-.6],[16.6,H+1],[10,H+2.2],[9.7,H+3],[4,H+3.8],[0,H+4]];for(let j=0;j<6;j++)W.quad(P(a,Rr[j][0],y+Rr[j][1]),P(b,Rr[j][0],y+Rr[j][1]),P(b,Rr[j+1][0],y+Rr[j+1][1]),P(a,Rr[j+1][0],y+Rr[j+1][1]),null,J([.6,.61,.61],.02),j===0?2:4)}
  LIB.y=y;LIB.sign={x:(x0+g0+x0+g1)/2,y:y+10.95,z:z0-.3,w:27,h:1.5};
  // garden, statue, gate
  // the real forecourt: pale concrete, steps, a round grass bed with a chequered rim, a black granite plinth with a chamfered top
  const st=[x0+41.5,z0-14],py=y-.85,con=hex('#a39c8e'),gr=[.028,.029,.032],ring=(r,n,q=0)=>[...Array(n)].map((_,i)=>{const a=(i+q)/n*6.28318;return[st[0]+Math.cos(a)*r,st[1]+Math.sin(a)*r]});
  {const p=[];for(let i=0;i<=20;i++){const a=Math.PI+i/20*Math.PI;p.push([st[0]+Math.cos(a)*11.6,st[1]+Math.sin(a)*11.2])}p.push([x0+53.1,z0-1.4],[x0+29.9,z0-1.4]);cap(W,p,[],py,con,2)}
  for(let i=0;i<5;i++)W.box(F,g0-.2,g1+.2,py-1,y+.05-.18*(i+1)+.02,1.4,1.5+.36*(i+1),J([.50,.47,.43],.04),2);
  const wallR=2.95,rimY=py+.72;{const n=48,c=hex('#8d8d8a');for(let i=0;i<n;i++){const a=i/n*6.28318,e=(i+1)/n*6.28318,m=(a+e)/2,P=(t,r,Y)=>[st[0]+Math.cos(t)*r,Y,st[1]+Math.sin(t)*r],N=[Math.cos(m),0,Math.sin(m)],k=i%2?[.62,.62,.60]:[.075,.077,.08];
      W.quad(P(a,wallR,py-1),P(e,wallR,py-1),P(e,wallR,rimY),P(a,wallR,rimY),N,J(c,.05),2);W.quad(P(a,wallR+.05,rimY),P(e,wallR+.05,rimY),P(e,wallR+.05,rimY+.06),P(a,wallR+.05,rimY+.06),N,k,5);W.quad(P(a,wallR+.05,rimY+.06),P(e,wallR+.05,rimY+.06),P(e,wallR-.34,rimY+.06),P(a,wallR-.34,rimY+.06),[0,1,0],k,5);
      for(let r=0;r<4;r++){const q=(wallR-.34)*(1-r/4),v=(wallR-.34)*(1-(r+1)/4),hh=t=>rimY+.02+.24*(1-(t/wallR)**2);W.quad(P(a,q,hh(q)),P(e,q,hh(q)),P(e,v,hh(v)),P(a,v,hh(v)),[N[0]*.2,.97,N[2]*.2],J([.085,.15,.03],.35),9)}}
    for(let i=0;i<5200;i++){const r=Math.sqrt(rnd())*(wallR-.4),a=rnd()*6.2832,X=st[0]+Math.cos(a)*r,Z=st[1]+Math.sin(a)*r;if(Math.abs(X-st[0])<1.19&&Math.abs(Z-st[1])<.84)continue;const Y=rimY+.24*(1-(r/wallR)**2),h_=.07+rnd()*.12,b_=rnd()*6.2832,ux=Math.cos(b_)*.011,uz=Math.sin(b_)*.011,lx=(rnd()-.5)*.13,lz=(rnd()-.5)*.13,k=.7+rnd()*.7;W.quad([X-ux,Y,Z-uz],[X+ux,Y,Z+uz],[X+lx+ux*.2,Y+h_,Z+lz+uz*.2],[X+lx-ux*.2,Y+h_,Z+lz-uz*.2],[(rnd()-.5)*.5,.86,(rnd()-.5)*.5],[.115*k,.20*k,.035*k],9)}}
  const S=(w,d)=>[frame(st[0]-w/2,st[1]-d/2,st[0]+w/2,st[1]-d/2),frame(st[0]+w/2,st[1]-d/2,st[0]+w/2,st[1]+d/2),frame(st[0]+w/2,st[1]+d/2,st[0]-w/2,st[1]+d/2),frame(st[0]-w/2,st[1]+d/2,st[0]-w/2,st[1]-d/2)],blkBox=(w,d,Y0,Y1)=>{for(const E of S(w,d))W.quad(E.f(0,Y0,0),E.f(E.L,Y0,0),E.f(E.L,Y1,0),E.f(0,Y1,0),E.N,gr,6);for(const Y of[Y0,Y1]){const c=(u,v)=>[st[0]+u*w/2,Y,st[1]+v*d/2];W.quad(c(-1,-1),c(1,-1),c(1,1),c(-1,1),[0,Y===Y1?1:-1,0],gr,6)}};
  const p0=rimY,p1=p0+1.02,p2=p1+.30,p3=p2+.56;blkBox(2.35,1.65,p0-.3,p1);blkBox(2.85,2.1,p1,p2);
  {const a=S(1.85,1.45),b=S(1.25,.98);for(let i=0;i<4;i++)W.quad(a[i].f(0,p2,0),a[i].f(a[i].L,p2,0),b[i].f(b[i].L,p3,0),b[i].f(0,p3,0),[a[i].N[0]*.87,.48,a[i].N[2]*.87],gr,6);const c=(u,v)=>[st[0]+u*.625,p3,st[1]+v*.49];W.quad(c(-1,-1),c(1,-1),c(1,1),c(-1,1),[0,1,0],gr,6)}
  LIB.statue=[st[0],p3,st[1]];LIB.plaque=[st[0],(p0+.16+p1)/2,st[1]-.835];
  // lawn lamps at the edge of the forecourt
  for(const[x,z]of[[-10.6,-5.5],[10.6,-5.5],[-11,8],[11,8]]){const X=st[0]+x,Z=st[1]+z;for(const E of[frame(X-.045,Z-.045,X+.045,Z-.045),frame(X+.045,Z+.045,X-.045,Z+.045)])W.box(E,0,.09,py-1,py+3.12,-.09,0,[.7,.7,.68],5);prism(W,G,X,Z,py+3.1,.17,10,.34,{wall:[.85,.83,.76],top:[.1,.1,.1]});prism(W,G,X,Z,py+3.44,.2,10,.05,{wall:[.08,.08,.08],top:[.08,.08,.08]})}
  LIB.logo=[x1-1.9,y+10.95,z0-.34];
  // white A-shaped crown and mast on the stair tower
  {const T0=F,u0=g0-7.4,Y=y+h+9.4,ex=(p,d0,d1)=>{const q=(i,d)=>T0.f(u0+p[i][0],Y+p[i][1],d),n=p.length;for(let i=0;i<n;i++){const k=(i+1)%n,dx=p[k][0]-p[i][0],dy=p[k][1]-p[i][1],l=Math.hypot(dx,dy);W.quad(q(i,d1),q(i,d0),q(k,d0),q(k,d1),[T0.U[0]*dy/l,-dx/l,T0.U[2]*dy/l],wht)}for(let i=1;i<n-1;i++){W.quad(q(0,d1),q(i,d1),q(i+1,d1),q(i+1,d1),T0.N,wht);W.quad(q(0,d0),q(i,d0),q(i+1,d0),q(i+1,d0),T0.N.map(v=>-v),wht)}};
    ex([[0,0],[1.35,0],[2.35,2.3],[2.35,3.9],[1.5,3.2],[0,3.0]],-12.6,-9.6);ex([[4.7,0],[4.7,3.0],[3.6,3.2],[2.35,4.4],[2.35,2.3],[3.4,0]],-12.6,-9.6);W.box(T0,u0+2.3,u0+2.42,Y+3.8,Y+7.6,-11.2,-11.08,[.4,.4,.42],5)}
  // garden gate on the road: cream portal with a dark coping, brick-red piers, black slatted leaves standing open
  {const zg=-180.7,gy=hy(st[0],zg),cr=hex('#d8bf97'),rd=hex('#a4502f'),dk=[.045,.045,.048],gt=frame(st[0]-4.6,zg,st[0]+4.6,zg);
    for(const[a,b]of[[0,.55],[8.65,9.2]]){W.box(gt,a,b,gy-1,gy+4.15,-.27,.27,cr,8);W.box(gt,a-.28,b+.28,gy-1,gy+1.55,-.55,.55,rd,8);W.box(gt,a-.36,b+.36,gy+1.55,gy+1.68,-.62,.62,J(rd,.1),8)}
    W.box(gt,-.5,9.7,gy+4.15,gy+4.68,-.42,.42,cr,8);W.box(gt,-.75,9.95,gy+4.68,gy+4.86,-.66,.66,hex('#4c2723'),4);W.box(gt,4.25,4.95,gy+4.86,gy+5.35,-.3,.3,cr,8);
    for(const s of[-1,1]){const X=st[0]+s*3.72,L_=frame(X,zg+.2,X+s*.35,zg+3.5);W.box(L_,0,.07,gy+.1,gy+1.95,-.035,.035,dk,5);W.box(L_,L_.L-.07,L_.L,gy+.1,gy+1.95,-.035,.035,dk,5);W.box(L_,L_.L/2-.03,L_.L/2+.03,gy+.1,gy+1.95,-.03,.03,dk,5);for(let i=0;i<14;i++)W.box(L_,0,L_.L,gy+.14+i*.135,gy+.21+i*.135,-.018,.018,dk,5)}}
}
export const LIB={};
function admin(W,G,R,y){ // white four-floor wing, dark glass, grey entrance frame with a round maroon plaque
  const wh=hex('#cfcec9'),gy=hex('#3f4246'),tl=()=>{const k=.7+rnd()*.6;return[.03*k,.045*k,.055*k]};let c=[0,0];R.forEach(p=>{c[0]+=p[0]/R.length;c[1]+=p[1]/R.length});
  const r=R.length>4?R.filter((_,i)=>1):R,Q=r.slice().sort((a,b)=>Math.atan2(a[1]-c[1],a[0]-c[0])-Math.atan2(b[1]-c[1],b[0]-c[0]));
  // reduce to four main corners
  const X=[...Q].sort((a,b)=>b[0]-a[0])[0],N_=[...Q].sort((a,b)=>a[1]-b[1])[0],Wt=[...Q].sort((a,b)=>a[0]-b[0])[0],S_=[...Q].sort((a,b)=>b[1]-a[1])[0];const sq=[N_,X,S_,Wt];
  const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],inn=sq.map(p=>lerp(p,c,.44));
  const wing=(a,b,ia,ib,fl,o)=>{const P=[a,b,ib,ia];edges(P,F=>facade(W,G,F,y,fl,o));cap(W,P,[],y+fl*(o.fh||3.6),hex('#8f8d88'),2);parapet(W,P,y+fl*(o.fh||3.6)-.1,1.1,o.trim)};
  const o={wall:wh,trim:wh,bay:4,ww:2.9,wh:1.9,sill:.9,fh:3.7,slab:.15,dep:.35,frame:[.12,.12,.13]};
  wing(sq[2],sq[3],inn[2],inn[3],4,o);wing(sq[1],sq[2],inn[1],inn[2],3,o);wing(sq[3],sq[0],inn[3],inn[0],3,o);
  // north-east front faces the roundabout
  const F=frame(...sq[0],...sq[1]),L=F.L;W.box(F,0,L*.34,y-3,y+11.5,-13,0,gy,5);W.box(F,L*.34,L,y+9.2,y+11.5,-13,3,gy,5);W.box(F,L-1.6,L,y-1,y+9.2,-13,3,gy,5);
  for(let i=1;i<6;i++)W.box(F,L*.34+i*(L*.6/6)-.4,L*.34+i*(L*.6/6)+.4,y-1,y+9.2,.8,1.6,wh);const nx=14,u0=L*.35,du=(L-1.7-u0)/nx;for(let i=0;i<nx;i++)for(let j=0;j<4;j++)G.quad(F.f(u0+i*du,y+j*2.3,-6),F.f(u0+i*du+du,y+j*2.3,-6),F.f(u0+i*du+du,y+j*2.3+2.3,-6),F.f(u0+i*du,y+j*2.3+2.3,-6),F.N,tl());
  for(let i=0;i<=nx;i++)W.box(F,u0+i*du-.06,u0+i*du+.06,y,y+9.2,-6,-5.85,[.08,.08,.09]);
  // glass entrance doors in the middle of the glazed front, with a lit lobby behind and a small canopy
  {const m=L*.59,al=hex('#c9ccd0'),fl=y-.02;W.box(F,m-2.1,m+2.1,fl,fl+.06,-5.8,-2.6,hex('#8f8d88'),2);for(const u of[-1.75,1.67])W.box(F,m+u,m+u+.08,fl,fl+2.75,-5.86,-5.6,al,5);W.box(F,m-1.75,m+1.75,fl+2.67,fl+2.8,-5.86,-5.6,al,5);W.box(F,m-2.3,m+2.3,fl+2.95,fl+3.1,-5.85,-3.9,al,5);W.box(F,m-1.67,m+1.67,fl+.06,fl+2.67,-5.84,-5.8,hex('#6d6350'),5);
  for(const[u0_,u1_,d]of[[-1.67,-.05,-5.7],[.05,1.67,-5.7]]){W.box(F,m+u0_,m+u0_+.09,fl+.06,fl+2.67,d,d+.06,al,5);W.box(F,m+u1_-.09,m+u1_,fl+.06,fl+2.67,d,d+.06,al,5);for(const q of[.06,1.05,2.57])W.box(F,m+u0_,m+u1_,fl+q,fl+q+.1,d,d+.06,al,5)}for(const u of[-.3,.22])W.box(F,m+u,m+u+.08,fl+.75,fl+1.75,-5.62,-5.54,hex('#e8e6df'),5)}
  // plaque
  const pu=L*.17,py=y+6.2,mr=hex('#6e1c22'),wp=hex('#e4e1da');W.box(F,pu-4,pu+4,y+1.6,y+10.7,.02,.14,wp);const D=(r0,r1,d,col,a0=0,a1=6.2832,n=40)=>{for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n,P=(t,q)=>F.f(pu+Math.cos(t)*q,py+Math.sin(t)*q,d);W.quad(P(a,r0),P(b,r0),P(b,r1),P(a,r1),F.N,col)}};
  D(0,3.3,.2,mr);
  // paved forecourt and lawn sign plinth
  W.box(F,L*.3,L*.98,y-.32,y-.2,1,24,hex('#8c3b30'),3);for(const q of[5,11,17])W.box(F,L*.3,L*.98,y-.2,y-.17,q,q+1.6,[.24,.24,.25],3);
  ADM.F=F;ADM.y=y}
export const ADM={};
function gallery(W,G,y){const c=[229,-228],cr=hex('#ddc9a3'),tr=hex('#ead9b9'),rd=hex('#93422f'),tp=hex('#74716b');
  for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2,x=c[0]+Math.cos(a)*18.5,z=c[1]+Math.sin(a)*18.5;prism(W,G,x,z,y,12.2,8,9.4,{wall:cr,trim:tr,top:tp,win:1,rot:.5,bay:4.6,ww:1.7,sill:2.35});edges([...Array(8)].map((_,k)=>{const t=(k+.5)/8*6.28318;return[x+Math.cos(t)*12.2,z+Math.sin(t)*12.2]}),E=>W.box(E,0,E.L,y-1,y+.42,0,.06,[.07,.065,.065],2));
    const n=8;for(let j=0;j<n;j++){const A=(j+.5)/n*6.2832,B=(j+1.5)/n*6.2832,P=(t,r,Y)=>[x+Math.cos(t)*r,Y,z+Math.sin(t)*r];W.quad(P(A,13.4,y+8.1),P(B,13.4,y+8.1),P(B,11.9,y+10.3),P(A,11.9,y+10.3),null,rd,1);W.quad(P(A,13.4,y+8.1),P(B,13.4,y+8.1),P(B,12,y+8.1),P(A,12,y+8.1),[0,-1,0],tr);W.quad(P(A,11.9,y+10.3),P(B,11.9,y+10.3),P(B,11.9,y+9.3),P(A,11.9,y+9.3),[-Math.cos(A),0,-Math.sin(A)],tr);
      const w=[(j+1)/n*6.2832];const Q=frame(...[P(A,12.25,0),P(B,12.25,0)].flatMap(p=>[p[0],p[2]]));}}
  for(const i of[0,2,3]){const a=i*Math.PI/2,ux=Math.cos(a),uz=Math.sin(a),px=-uz,pz=ux,P=(d,s,Y)=>[c[0]+ux*d+px*s,Y,c[1]+uz*d+pz*s];const Rg=[[14,-7],[28,-7],[28,7],[14,7]].map(([d,s])=>{const p=P(d,s,0);return[p[0],p[2]]});edges(Rg,F=>facade(W,G,F,y,2,{wall:cr,trim:tr,bay:3.6,ww:1.4,fh:3.9,shade:.4}));
    W.quad(P(12,-8,y+7.7),P(29.2,-8,y+7.7),P(26,0,y+10.6),P(12,0,y+10.6),null,rd,1);W.quad(P(12,8,y+7.7),P(29.2,8,y+7.7),P(26,0,y+10.6),P(12,0,y+10.6),null,rd,1);W.tri(P(29.2,-8,y+7.7),P(29.2,8,y+7.7),P(26,0,y+10.6),null,rd,1);W.quad(P(12,-8,y+7.7),P(12,8,y+7.7),P(29.2,8,y+7.7),P(29.2,-8,y+7.7),[0,-1,0],tr)}
  prism(W,G,c[0],c[1],y,13,8,11.5,{wall:cr,top:hex('#3b5a5e'),rot:.5});
  // south front: recessed centre between the two halls, a tiled porch on round white pillars, steps, glazed doors
  const F=frame(c[0]+5.2,c[1]+21,c[0]-5.2,c[1]+21),f=F.f,L=F.L,m=L/2,wh=[.80,.79,.75],pk=hex('#d8a88a'),q=(a,b,Y,Z,d,k=cr)=>W.quad(f(a,Y,d),f(b,Y,d),f(b,Z,d),f(a,Z,d),F.N,k);
  q(0,m-3.2,y-1,y+3.15,0);q(m+3.2,L,y-1,y+3.15,0);q(0,m-1.3,y+3.15,y+9.6,0);q(m+1.3,L,y+3.15,y+9.6,0);q(m-1.3,m+1.3,y+3.15,y+6,0);q(m-1.3,m+1.3,y+7.5,y+9.6,0);
  G.quad(f(m-1.3,y+6,-.2),f(m+1.3,y+6,-.2),f(m+1.3,y+7.5,-.2),f(m-1.3,y+7.5,-.2),F.N,[.05,.08,.1]);for(const u of[-1.3,-.45,.4,1.22])W.box(F,m+u,m+u+.08,y+6,y+7.5,-.2,-.1,wh);W.box(F,m-1.3,m+1.3,y+6.9,y+6.98,-.2,-.1,wh);
  for(const u of[m-2.7,m+2.1])W.box(F,u,u+.6,y+3.2,y+10.2,0,.35,pk,8);W.box(F,m-3.2,m+3.2,y+8.5,y+8.8,-.1,1.0,tr,8);W.box(F,m-3.6,m+3.6,y+9.6,y+11,-6,.2,cr,8);W.box(F,m-4,m+4,y+11,y+11.35,-6.4,1.1,tr,8);
  // four glazed leaves in white frames, dark hall behind, light above
  W.quad(f(m-3.2,y,-.35),f(m+3.2,y,-.35),f(m+3.2,y+3.15,-.35),f(m-3.2,y+3.15,-.35),F.N,[.035,.03,.028]);for(const[a,b]of[[m-3.2,m-2.9],[m+2.9,m+3.2]])W.box(F,a,b,y,y+3.15,-.35,.12,wh);W.box(F,m-3.2,m+3.2,y+2.95,y+3.2,-.35,.12,wh);W.box(F,m-2.9,m+2.9,y+2.28,y+2.38,-.12,.04,wh);
  for(let i=0;i<8;i++){const a=m-2.9+i*.725,b=a+.725;G.quad(f(a,y+.05,-.06),f(b,y+.05,-.06),f(b,y+2.95,-.06),f(a,y+2.95,-.06),F.N,[.05,.075,.085]);W.box(F,a,a+.07,y,y+2.95,-.1,.03,wh);W.box(F,b-.07,b,y,y+2.95,-.1,.03,wh);W.box(F,a,b,y,y+.42,-.08,.02,hex('#8c7a63'));W.box(F,a,b,y+1.2,y+1.27,-.1,.03,wh);if(i%2===0&&i<8)W.box(F,b-.16,b-.11,y+.95,y+1.3,.03,.09,[.55,.5,.4],6)}
  // porch: floor and steps, six pillars, ceiling, pyramid of dark red tiles
  const D=9.4;W.box(F,m-4.3,m+4.3,y-1.4,y+.02,-.4,D,[.46,.42,.37],2);for(let i=1;i<4;i++)W.box(F,m-4.3-.0,m+4.3,y-1.4,y+.02-i*.105,D,D+i*.36,J([.42,.41,.39],.05),2);
  for(const d of[D-.5,D-3.6,.9])for(const u of[m-3.9,m+3.9]){const p=f(u,0,d);prism(W,G,p[0],p[2],y,.27,14,3.35,{wall:wh,top:wh});prism(W,G,p[0],p[2],y,.36,14,.22,{wall:[.6,.59,.56],top:wh})}
  W.box(F,m-4.2,m+4.2,y+3.35,y+3.75,-.1,D-.1,wh,8);{const e=.75,Y=y+3.75,A=f(m-4.2-e,Y,D+e),B=f(m+4.2+e,Y,D+e),C=f(m+4.2+e,Y,D-8.2),E=f(m-4.2-e,Y,D-8.2),t=f(m,y+6.1,D-3.7);for(const[a,b]of[[A,B],[B,C],[C,E],[E,A]])W.tri(a,b,t,null,rd,1);W.quad(A,B,C,E,[0,-1,0],wh)}}
// Both stands follow curves traced from satellite imagery: [front x,z, back x,z] every few metres. Rows climb from the front;
// the gallery under the last rows is open towards the road.
const STANDS=[[[-438,-174.5,-425.5,-180],[-433.5,-162,-422.8,-165],[-430,-149,-420.6,-151],[-428,-134,-418.3,-136],[-427,-111.5,-417.2,-111.5]],[[-428,-102,-418,-102],[-429,-88,-419.8,-88],[-431.8,-73,-422.8,-71],[-436.5,-57,-427.3,-54],[-443.5,-41,-435.2,-36.5]],
  [[-353.8,-181.5,-359,-188.8],[-365.5,-168,-373.5,-174],[-375,-153.5,-385,-157.5],[-381.8,-139,-392,-141.5],[-385.4,-123,-396.4,-124]],[[-386.2,-109,-397.4,-109],[-384.6,-94,-395.6,-92],[-379.5,-78,-390.5,-74],[-372,-63.5,-382.5,-57.5],[-361.5,-50,-370,-40.5]]];
function stands(W,S,hy){const[cx,cz]=S.marks.cricket,wh=hex('#d9d6ce'),rd=hex('#a83428'),gn=hex('#2c6b45'),br=hex('#a8604e');let seg=0;
  for(const Q of STANDS){const P=[],cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);for(let i=0;i<Q.length-1;i++){const n=Math.round(Math.hypot(Q[i+1][2]-Q[i][2],Q[i+1][3]-Q[i][3])/2.6);for(let k=0;k<n+(i===Q.length-2);k++)P.push([0,1,2,3].map(j=>cr(Q[Math.max(0,i-1)][j],Q[i][j],Q[i+1][j],Q[Math.min(Q.length-1,i+2)][j],k/n)))}
    const y=Math.max(.8,...P.map(p=>hy(p[0],p[1])),...P.map(p=>hy(p[2],p[3]))),at=(i,t,Y)=>[P[i][0]+(P[i][2]-P[i][0])*t,Y,P[i][1]+(P[i][3]-P[i][1])*t],top=y+.5+8*.48;
    for(let i=0;i<P.length-1;i++,seg++){const a=at(i,0,0),b=at(i+1,0,0),A=at(i,1,0),B=at(i+1,1,0),l=Math.hypot(A[0]-a[0],A[2]-a[2])||1,N=[(A[0]-a[0])/l,0,(A[2]-a[2])/l],I=N.map(q=>-q),c=J([wh,wh,rd,rd,wh,gn][(seg/3|0)%6],.05);
      for(let s=0;s<9;s++){const t0=s/9,t1=(s+1)/9,Y=y+.5+s*.48;W.quad(at(i,t0,s?Y-.48:y-1.2),at(i+1,t0,s?Y-.48:y-1.2),at(i+1,t0,Y),at(i,t0,Y),I,c,2);W.quad(at(i,t0,Y),at(i+1,t0,Y),at(i+1,t1,Y),at(i,t1,Y),[0,1,0],c,2)}
      const g=.74;W.quad(at(i,1,y+3.1),at(i+1,1,y+3.1),at(i+1,1,top+.9),at(i,1,top+.9),N,wh,8);W.quad(at(i,1,top),at(i+1,1,top),at(i+1,1,top+.9),at(i,1,top+.9),I,wh,8);W.quad(at(i,g,y-1.2),at(i+1,g,y-1.2),at(i+1,g,y+3.2),at(i,g,y+3.2),N,J(br,.06),3);W.quad(at(i,g,y+3.1),at(i+1,g,y+3.1),at(i+1,1,y+3.1),at(i,1,y+3.1),[0,-1,0],[.5,.49,.46]);W.quad(at(i,g,y+.04),at(i+1,g,y+.04),at(i+1,1,y+.04),at(i,1,y+.04),[0,1,0],[.5,.48,.44],2);W.quad(at(i,1,y-1.2),at(i+1,1,y-1.2),at(i+1,1,y+.04),at(i,1,y+.04),N,[.42,.4,.37],2);
      const F=frame(A[0],A[2],B[0],B[2]);W.box(F,0,.4,y-1.2,y+3.2,-.42,-.02,wh,8);W.box(F,F.L/2-.25,F.L/2+.25,top+.62,top+.94,-.06,.06,hex('#b9542c'))}
    for(const i of[0,P.length-1]){const s=i?-1:1,k=i?i-1:1,D=[P[i][0]-P[k][0],0,P[i][1]-P[k][1]];const dl=Math.hypot(D[0],D[2]),e=D.map(v=>v/dl),X=(t,Y,o)=>{const p=at(i,t,Y);return[p[0]+e[0]*o,Y,p[2]+e[2]*o]};
      for(let q=0;q<9;q++){const t0=q/9,t1=(q+1)/9,h=y+.5+q*.48+.1;W.quad(X(t0,y-1.2,.16),X(t1,y-1.2,.16),X(t1,h,.16),X(t0,h,.16),D,wh,8);W.quad(X(t0,y-1.2,-.06),X(t1,y-1.2,-.06),X(t1,h,-.06),X(t0,h,-.06),e.map(v=>-v),wh,8);W.quad(X(t0,h,-.06),X(t1,h,-.06),X(t1,h,.16),X(t0,h,.16),[0,1,0],wh,8);const l=q?h-.48:y-1.2;W.quad(X(t0,l,-.06),X(t0,l,.16),X(t0,h,.16),X(t0,h,-.06),[P[i][0]-P[i][2],0,P[i][1]-P[i][3]],wh,8)}
      W.quad(X(8/9,top-.4,.16),X(1.02,top-.4,.16),X(1.02,top+.9,.16),X(8/9,top+.55,.16),D,wh,8);W.quad(X(8/9,top-.4,-.06),X(1.02,top-.4,-.06),X(1.02,top+.9,-.06),X(8/9,top+.55,-.06),e.map(v=>-v),wh,8);W.quad(X(8/9,top+.55,-.06),X(1.02,top+.9,-.06),X(1.02,top+.9,.16),X(8/9,top+.55,.16),[0,1,0],wh,8);W.quad(X(8/9,top,-.06),X(8/9,top,.16),X(8/9,top+.55,.16),X(8/9,top+.55,-.06),[P[i][0]-P[i][2],0,P[i][1]-P[i][3]],wh,8);
      W.quad(X(1.02,y-1.2,-.06),X(1.02,y-1.2,.16),X(1.02,top+.9,.16),X(1.02,top+.9,-.06),[P[i][2]-P[i][0],0,P[i][3]-P[i][1]],wh,8);W.quad(X(.98,y-1.2,.16),X(1.02,y-1.2,.16),X(1.02,top+.9,.16),X(.98,top+.9,.16),D,wh,8)}}
  for(const[x,z]of[[-60,-84],[-60,84],[70,-78],[70,78],[-215,-95],[-215,95]]){const F=frame(cx+x,cz+z,cx+x+.4,cz+z),y=hy(cx+x,cz+z);W.box(F,0,.35,y-1,y+24,-.2,.2,[.5,.5,.5]);W.box(F,-1.6,2,y+23,y+25,-.2,.2,[.75,.75,.72])}}
function gate(W,S,hy){const[x,z]=S.marks.gate,y=hy(x,z)}
function sportsPorch(W,b){const y=b.y+.35,wh=hex('#e2e0da');const F=frame(-436,20,-436,48);W.box(F,0,F.L,y+7.5,y+9.5,0,9,wh);for(const u of[0,F.L/3,F.L*2/3,F.L-1])W.box(F,u,u+1,y-1,y+7.5,7.4,8.4,wh)}
