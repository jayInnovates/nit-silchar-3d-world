// Real blades of grass around the camera. Positions repeat on a grid that slides with the camera, so there is no edge.
import * as T from 'three';
export function grass({S,ht,NOISE,wrap,GU,tint,DAY}){
 const[X0,Z0,C,NX,NZ]=S.grid,A=[-760,-560,1000,1210],s=2,c=document.createElement('canvas');c.width=(A[2]-A[0])*s;c.height=(A[3]+-A[1]-500)*s;const Z1=c.height/s+A[1],g=c.getContext('2d',{willReadFrequently:true}),X=x=>(x-A[0])*s,Z=z=>(z-A[1])*s;
 g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);const poly=p=>{g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](X(p[i]),Z(p[i+1]));g.closePath()};
 {const f=S.marks.football;g.fillStyle='#4a4a4a';poly([f[0],f[1],f[2],f[3],f[4],f[5],f[6],f[7]]);g.fill();const k=S.marks.cricket;g.beginPath();g.ellipse(X(k[0]),Z(k[1]),76*s,70*s,0,0,7);g.fill()}
 g.fillStyle=g.strokeStyle='#000';g.lineJoin='round';for(const r of S.roads){if(r.t&&r.w<15)continue;g.lineWidth=(r.w+.7)*s;g.beginPath();for(let i=0;i<r.p.length;i+=2)g[i?'lineTo':'moveTo'](X(r.p[i]),Z(r.p[i+1]));g.stroke()}
 g.lineWidth=2.4*s;for(const b of S.buildings){poly(b.p);g.fill();g.stroke()}g.lineWidth=2*s;for(const w of S.water){poly(w.p);g.fill();g.stroke()}
 g.fillStyle='#000';for(const p of S.paved||[])g.fillRect(X(p[0]),Z(p[1]),(p[2]-p[0])*s,(p[3]-p[1])*s);
 g.lineWidth=3.4*s;for(const p of S.paths||[]){g.beginPath();g.moveTo(X(p[0]),Z(p[1]));g.lineTo(X(p[2]),Z(p[3]));g.stroke()}
 g.lineWidth=2.6*s;g.beginPath();g.moveTo(X(34),Z(-148.8));g.lineTo(X(-201),Z(-148.8));g.stroke();
 const d=g.getImageData(0,0,c.width,c.height).data,o=new Uint8Array(c.width*c.height);for(let i=0;i<o.length;i++)o[i]=d[i*4];const mk=new T.DataTexture(o,c.width,c.height,T.RedFormat,T.UnsignedByteType);mk.minFilter=mk.magFilter=T.LinearFilter;mk.unpackAlignment=1;mk.needsUpdate=true;const c0=c.width;c.width=c.height=1;
 const uC={value:new T.Vector3()},mesh=[];
 for(const[N,sp,near,far,B,wd]of[[210,.19,0,19,5,.011],[230,.52,17,58,6,.030]]){const P=[],K=[],ix=[];let q=0;for(let b=0;b<B;b++){const a=b*2.4+.5,r=.05+.13*((b*.618)%1)*(sp>.3?2.4:1),h=.55+.45*((b*.37+.2)%1),l=.35+.5*((b*.71)%1),cx=Math.cos(a)*r,cz=Math.sin(a)*r,ux=-Math.sin(a+.6),uz=Math.cos(a+.6),dx=Math.cos(a),dz=Math.sin(a);
   for(const[t,w]of[[0,1],[.45,.8],[1,0]])for(const e of w?[-1,1]:[0]){P.push(cx+ux*e*wd*w+dx*l*t*t*.35,h*t,cz+uz*e*wd*w+dz*l*t*t*.35);K.push(t,(b*.29)%1)}ix.push(q,q+1,q+2,q+1,q+3,q+2,q+2,q+3,q+4);q+=5}
  const G=new T.InstancedBufferGeometry();G.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));G.setAttribute('normal',new T.BufferAttribute(new Float32Array(P.length).map((_,i)=>i%3===1?1:0),3));G.setAttribute('gk',new T.BufferAttribute(new Float32Array(K),2));G.setIndex(ix);const I=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=i-N/2,b=j-N/2;if(Math.hypot(a,b)*sp<far+1&&Math.hypot(a,b)*sp>near-1.5)I.push(a,b)}G.setAttribute('gi',new T.InstancedBufferAttribute(new Float32Array(I),2));G.instanceCount=I.length/2;
  const m=new T.MeshLambertMaterial({side:T.DoubleSide});m.onBeforeCompile=q=>{Object.assign(q.uniforms,{uC,tGM:{value:mk},tHt:{value:ht},tT:{value:tint}});
   q.vertexShader=q.vertexShader.replace('#include <common>',`#include <common>
uniform float uDay;
 attribute vec2 gk,gi;varying vec3 vG;uniform vec3 uC;uniform sampler2D tGM,tHt,tVis,tT;uniform float uTime;
 `+NOISE).replace('#include <begin_vertex>',`vec2 ce=floor(uC.xz/${sp})+gi;vec2 jt=vec2(h21(ce),h21(ce+37.7));vec2 wp=(ce+jt)*${sp};vec2 gu=(wp-vec2(${X0}.,${Z0}.))/vec2(${NX*C}.,${NZ*C}.);
 float mk=texture2D(tGM,(wp-vec2(${A[0]}.,${A[1]}.))/vec2(${A[2]-A[0]}.,${Z1-A[1]}.)).r;vec4 vs=texture2D(tVis,gu);float gy=texture2D(tHt,gu).r;float d=distance(wp,uC.xz);
 float n=vn(wp*.35),n2=vn(wp*.09+5.);float hh=mix(.09,.30,n*n)*mix(.75,1.5,smoothstep(.45,.8,n2))*(.75+.5*h21(ce+3.1));if(mk<.6)hh=.055;
 float on=step(.2,mk)*step(vs.a,.35)*step(.62,gy)*step(h21(ce+9.4),mix(1.,.72,smoothstep(.5,.75,vn(wp*.6))))*smoothstep(${far}.,${(far*.72).toFixed(1)},d)*smoothstep(${near-1.5},${near+.5},d+h21(ce+1.7)*1.2);hh*=on;
 float an=h21(ce+5.5)*6.283,ca=cos(an),sa=sin(an);vec3 bl=position;bl.xz*=on;bl.xz=mat2(ca,sa,-sa,ca)*bl.xz*(.6+hh*2.2);
 if(uTime>0.){float g=vn(wp*.12-vec2(uTime*.9,uTime*.4));bl.xz+=vec2(.30,.14)*(g-.35)*hh*gk.x*gk.x+vec2(sin(uTime*4.+an*3.))*.012*gk.x*on;}
 vec3 transformed=vec3(wp.x+bl.x,gy+bl.y*hh-.01-(1.-on)*9.,wp.y+bl.z);
 vec3 tn=texture2D(tT,vec2(gu.x,1.-gu.y)).rgb;float tl=dot(tn,vec3(.3,.6,.1));vec3 hue=clamp(tn/max(tl,.004),.6,1.5);
 vG=mix(vec3(.045,.078,.018),mix(vec3(.15,.23,.045),vec3(.27,.27,.085),smoothstep(.55,.95,h21(ce+gk.y*7.)*.6+n2*.5)),gk.x)*mix(vec3(1.),hue,.35)*(.75+.5*gk.y)*mix(vec3(1.),vec3(1.6,1.7,1.75),uDay);`);
   q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vG;').replace('#include <color_fragment>','diffuseColor.rgb=vG;').replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};
  const key='grass'+sp;wrap(m);m.customProgramCacheKey=()=>key;const M=new T.Mesh(G,m);M.frustumCulled=false;M.receiveShadow=true;M.castShadow=false;mesh.push(M)}
 // keep the blades off a patch for a while: cut(true) clears it, cut(false) puts the grass back
 let was=null;const cut=(on,x0,z0,x1,z1,inside)=>{const w=c0,a=Math.floor(X(x0)),b=Math.floor(Z(z0)),n=Math.ceil(X(x1))-a,m=Math.ceil(Z(z1))-b;if(on&&!was){was=new Uint8Array(n*m);for(let j=0;j<m;j++)for(let i=0;i<n;i++){const k=(b+j)*w+a+i;was[j*n+i]=o[k];if(inside(A[0]+(a+i+.5)/s,A[1]+(b+j+.5)/s))o[k]=0}}else if(!on&&was){for(let j=0;j<m;j++)for(let i=0;i<n;i++)o[(b+j)*w+a+i]=was[j*n+i];was=null}mk.needsUpdate=true};
 return{mesh,cut,set(p,y){uC.value.copy(p);for(const m of mesh)m.visible=y<45}}}
