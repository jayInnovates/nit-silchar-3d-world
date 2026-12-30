// Works out, for every spot on campus, how much open sky it can see (soft shade under trees and beside walls),
// and how tall the solid things are (so the free-roam camera does not fly through them). Runs once at start.
import * as T from 'three';
export function bake({R,S,HT,world,chunks,CR,pass,run,readback}){
 const[X0,Z0,C,NX,NZ]=S.grid,SX=NX*C,SZ=NZ*C,w=2048,h=Math.round(2048*SZ/SX);const ht=new T.DataTexture(HT,NX,NZ,T.RedFormat,T.FloatType);ht.minFilter=ht.magFilter=T.LinearFilter;ht.needsUpdate=true;
 const mk=(t=T.FloatType,d=true)=>new T.WebGLRenderTarget(w,h,{type:t,depthBuffer:d,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 const mat=low=>new T.ShaderMaterial({side:T.DoubleSide,blending:T.NoBlending,uniforms:{tH:{value:ht}},vertexShader:`varying float y;varying vec2 q;void main(){vec3 p=(modelMatrix*vec4(position,1.)).xyz;y=p.y;q=(p.xz-vec2(${X0}.,${Z0}.))/vec2(${SX}.,${SZ}.);gl_Position=vec4(q*2.-1.,-p.y/1000.,1.);}`,
  fragmentShader:`uniform sampler2D tH;varying float y;varying vec2 q;void main(){float g=texture2D(tH,q).r;${low?'if(y>g+2.3||y<g+.75)discard;':''}gl_FragColor=vec4(y,g,1.,1.);}`});
 const draw=(meshes,m,t)=>{const s=new T.Scene();for(const q of meshes){const k=new T.Mesh(q.geometry,m);k.matrixAutoUpdate=false;k.matrix.copy(q.matrixWorld);k.frustumCulled=false;s.add(k)}R.setRenderTarget(t);const c=R.getClearColor(new T.Color()),a=R.getClearAlpha();R.setClearColor(new T.Color(0,0,0),0);R.clear();R.render(s,new T.Camera());R.setClearColor(c,a)};
 world.updateMatrixWorld(true);const sol=world.children.filter(m=>!m.userData.thin&&m.geometry.boundingSphere!==0),A=mk(),L=mk(),B=mk(),V=mk(T.HalfFloatType,false);draw(sol,mat(0),A);draw(sol,mat(1),L);
 const P=[];for(const c of chunks.values())for(let t=0;t<8;t++){if(!CR[t])continue;const M=c.M[t];for(let i=0;i<M.length;i+=16){const x=M[i+12],y=M[i+13],z=M[i+14],H=Math.hypot(M[i+4],M[i+5],M[i+6]),r=CR[t]*.86*Math.hypot(M[i],M[i+1],M[i+2]);for(let k=0;k<7;k++){const a=k/7*6.2832,b=(k+1)/7*6.2832;P.push(x,y+H*.94,z,x+Math.cos(a)*r,y+H*.6,z+Math.sin(a)*r,x+Math.cos(b)*r,y+H*.6,z+Math.sin(b)*r)}}}
 const tg=new T.BufferGeometry();tg.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));draw([{geometry:tg,matrixWorld:new T.Matrix4()}],mat(0),B);
 const m=pass(`uniform sampler2D a,b,l,tH;void main(){float g=texture2D(tH,v).r;vec4 s=texture2D(a,v),t=texture2D(b,v);float sol=s.a>.5&&s.r>g+1.5?1.:0.,y=sol>.5?s.r:g+.3,o=0.;vec2 px=1./vec2(${SX}.,${SZ}.);
  for(int i=0;i<16;i++){float an=(float(i)+.5)*.3926991;vec2 d=vec2(cos(an),sin(an))*px;float hs=0.,ht=0.,r=1.6;for(int j=0;j<10;j++){vec2 q=v+d*r;vec4 p=texture2D(a,q),k=texture2D(b,q);if(p.a>.5)hs=max(hs,(p.r-y)/r);if(k.a>.5)ht=max(ht,(k.r-y)/r);r=r*1.42+.7;}
   float cs=1./(1.+hs*hs),ct=1./(1.+ht*ht);o+=cs*mix(1.,min(1.,ct/cs),.62);}o/=16.;float over=t.a>.5&&t.r>y+2.?1.:0.;o*=mix(1.,.50,over);
  float top=0.;for(int i=0;i<9;i++){vec2 q=v+vec2(float(i%3)-1.,float(i/3)-1.)*3.*px;vec4 p=texture2D(a,q),k=texture2D(b,q);if(p.a>.5)top=max(top,p.r-g);if(k.a>.5)top=max(top,(k.r-g)*.8);}
  gl_FragColor=vec4(o,top,g,texture2D(l,v).a>.5||sol>.5?1.:0.);}`,{a:{value:A.texture},b:{value:B.texture},l:{value:L.texture},tH:{value:ht}});m.blending=T.NoBlending;run(m,V);
 let top=null,low=null;if(readback){const f=new Float32Array(w*h*4);R.readRenderTargetPixels(A,0,0,w,h,f);top=new Float32Array(w*h);for(let i=0;i<w*h;i++)top[i]=f[i*4+3]>.5?f[i*4]:-99;R.readRenderTargetPixels(L,0,0,w,h,f);low=new Uint8Array(w*h);for(let i=0;i<w*h;i++)low[i]=f[i*4+3]>.5?1:0}
 for(const t of[A,L,B])t.dispose();tg.dispose();R.setRenderTarget(null);return{tex:V.texture,ht,top,low,w,h}}
