// The sky, the clock and the weather: morning, evening and night run on without reloading the page, and it can rain.
// The day and evening skies are photographs (Poly Haven); the night sky, the rain clouds and the rain are drawn by the code below.
import * as T from 'three';
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,D2=Math.PI/180;
const dir=(az,el)=>new T.Vector3(Math.cos(az*D2)*Math.cos(el*D2),Math.sin(el*D2),Math.sin(az*D2)*Math.cos(el*D2));
const V=(x,y,z)=>new T.Vector3(x,y,z);
export const SUNS={day:[38.48,47.9],eve:[203.5,9.5],dawn:[23.5,9.5],moon:[62,38]};
// numbers for each time of day; day and evening are the looks the page always had
const ST={
 day:{c:[1,.93,.82],I:5.6,amb:1.80,ex:.60,bl:.03,sat:.97,fog:.00030,glow:[.10,.09,.07],day:1,body:[2.5,2.15,1.7],alg:1,foam:1,rain:1,sr:.008},
 eve:{c:[1,.72,.45],I:6.8,amb:1.12,ex:.70,bl:.05,sat:1.03,fog:.00052,glow:[.55,.27,.09],day:0,body:[1,1,1],alg:1,foam:.42,rain:.62,sr:.013},
 night:{c:[.46,.62,1],I:1.25,amb:2.0,ex:1.12,bl:.06,sat:1.0,fog:.00046,glow:[.012,.016,.03],day:0,body:[.10,.12,.17],alg:.07,foam:.10,rain:.050,sr:.010}};
const NHZ=[.052,.066,.104],NLO=[.030,.043,.078],RHZ=[.42,.455,.49],RLO=[.40,.43,.47];
// shared by every material, so all of them follow the same clock
export function skyUniforms(DAY){const s=DAY?ST.day:ST.eve,p=DAY?SUNS.day:SUNS.eve;return{uSun:{value:dir(...p)},uHZ:{value:Array.from({length:16},()=>V(0,0,0))},uGlow:{value:V(...s.glow)},uFogK:{value:s.fog},uDay:{value:s.day},uNight:{value:0},uWet:{value:0},uRain:{value:0},uBody:{value:V(...s.body)},uAlg:{value:1},uFoam:{value:s.foam},uAmb:{value:V(.2,.2,.2)},tLamp:{value:null},uHead:{value:new T.Vector4(0,0,0,-1)},uHeadI:{value:0}}}
export const FOG=`
uniform vec3 uSun,uHZ[16],uGlow;uniform float uFogK;
vec3 airlight(vec3 col,vec3 vp){float d=length(vp);vec3 dv=vp/max(d,.001);float s=max(dot(dv,normalize((viewMatrix*vec4(uSun,0.)).xyz)),0.);
 float up=dot(dv,normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz));float f=1.-exp(-pow(d*uFogK,1.25));f*=mix(1.,.55,smoothstep(.0,.35,-up));
 vec3 wd=dv*mat3(viewMatrix);float az=(atan(wd.z,wd.x)/6.28318+.5)*16.-.5;int i0=int(mod(floor(az)+16.,16.));vec3 a=mix(uHZ[i0],uHZ[int(mod(float(i0)+1.,16.))],smoothstep(0.,1.,fract(az)));a+=uGlow*pow(s,6.);return mix(col,a*.86,f)+a*pow(s,14.)*.05*(1.-exp(-d*.004));}
`;
// lamps, headlight and wet ground, added to every surface
export const LIT=`uniform float uDay,uNight,uWet,uHeadI;uniform vec4 uHead;uniform vec3 uAmb;uniform sampler2D tLamp;
float wh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float wv(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wh(i),wh(i+vec2(1,0)),f.x),mix(wh(i+vec2(0,1)),wh(i+vec2(1,1)),f.x),f.y);}
vec3 lampE(vec3 p,vec3 n,float g){float h=p.y-g;vec3 E=vec3(1.,.64,.31)*texture2D(tLamp,(p.xz+900.)/1800.).r*6.4*smoothstep(10.,4.6,h)*(.62+.38*n.y);
 if(uHeadI>0.){vec2 d=p.xz-uHead.xy;float a=dot(d,uHead.zw),l=max(length(d),.01);E+=vec3(1.,.93,.80)*uHeadI*smoothstep(.80,.985,a/l)*smoothstep(.3,2.,a)*smoothstep(46.,14.,l)/(1.+l*l*.006)*smoothstep(4.5,.8,h);}return E*uNight;}
`;
const SKYF=N=>`uniform sampler2D tA,tB;uniform vec4 w;uniform vec2 gk;uniform float rB,cT,fl,RL,mo;uniform vec3 sd,sc,md;${N}
vec3 eq(sampler2D t,vec3 d,float r){return textureLod(t,vec2(atan(d.z,d.x)/6.2831853+.5+r,asin(clamp(d.y,-1.,1.))/3.14159265+.5),0.).rgb;}
vec3 night(vec3 d){float h=max(d.y,0.);vec3 c=mix(vec3(.050,.078,.140),vec3(.0085,.0185,.060),pow(h,.50))+vec3(.045,.028,.012)*exp(-h*8.);
 float m=max(dot(d,md),0.);float k=smoothstep(.50,.82,fb(d.xz/(h+.20)*1.9+cT*.004+3.))*smoothstep(.02,.22,h);return mix(c,vec3(.050,.063,.094)*(.55+2.4*pow(m,14.)),k*.62);}
vec3 clouds(vec3 d){float h=max(d.y,0.);vec2 q=d.xz/(h+.14)*.8+vec2(cT*.010,cT*.004);float n=fb(q+fb(q*1.7)*.6);vec3 c=mix(vec3(.47,.505,.54),vec3(.33,.36,.40),pow(h,.45))*(.62+.80*n);return(c+fl*vec3(.75,.85,1.15)*(.35+1.3*n))*RL;}
vec3 sky(vec3 d,float e){vec3 c=vec3(0.);if(w.x>0.)c+=eq(tA,d,0.)*w.x*mix(1.,gk.x,e);if(w.y>0.)c+=eq(tB,d,rB)*w.y*mix(1.,gk.y,e);if(w.z>0.)c+=night(d)*w.z;if(w.w>0.)c=mix(c,clouds(d),w.w*.97);return c;}`;
// a photograph of the sky: colour it, find its light, and take the photographed sun out (the sun is drawn separately, so it can move)
export function photo(hdr,DAY,moving){const[azd,eld]=DAY?SUNS.day:SUNS.eve,AZ=azd>180?(azd-360)*D2:azd*D2,hz=Array.from({length:16},()=>[0,0,0,0]),w=hdr.image.width,h=hdr.image.height,d=hdr.image.data,n=d.length/(w*h);let mi=0,mv=0;for(let i=0;i<w*h;i++){const L=d[i*n]+d[i*n+1]+d[i*n+2];if(L>mv){mv=L;mi=i}}
  const sEl=(.5-((mi/w|0)+.5)/h)*Math.PI,want=Math.round(((AZ/(2*Math.PI))+.5)*w),sh=want-mi%w,o=new Float32Array(w*h*4),lo=new Float32Array(32*16*3),ln=new Float32Array(32*16);
  for(let y=0;y<h;y++){const el=(.5-(y+.5)/h)*Math.PI,e=Math.max(el,0)*57.3,bl=1-Math.exp(-e/26),ex=Math.exp(-e/11),dk=DAY&&el>-.05?Math.exp(-e/6.5)*.85:0,ce=Math.cos(el),nearY=Math.abs(el-sEl)<.24;for(let x=0;x<w;x++){const s=(y*w+((x-sh)%w+w)%w)*n,az=((x+.5)/w-.5)*2*Math.PI;let r=d[s],g=d[s+1],b=d[s+2];const L=(r+g+b)/3;r+=(L-r)*-.25*bl;b+=(L-b)*-.25*bl;
      const wm=DAY?0:ex*(.42+.58*(Math.cos(az-AZ)*.5+.5));r*=1+wm*.42-bl*.22;g*=1-wm*.10-bl*.06;b*=1-wm*.58+bl*.04;let c=9;if(moving&&nearY){let da=Math.abs(az-AZ);if(da>Math.PI)da=2*Math.PI-da;const a=Math.hypot(da*ce,el-sEl)*57.3;if(a<11)c=mix(DAY?1.25:1.7,9,ss(5,11,a))}const m=Math.max(r,g,b);if(m>c){r*=c/m;g*=c/m;b*=c/m}if(el<0){const k=Math.max(0,1+el*7);r=r*k+.10*(1-k);g=g*k+.115*(1-k);b=b*k+.07*(1-k)}
      if(dk){r+=(.70-r)*dk;g+=(.76-g)*dk;b+=(.86-b)*dk}const q=(y*w+x)*4;o[q]=r;o[q+1]=g;o[q+2]=b;o[q+3]=1;if(el>.012&&el<.075){const z=hz[x/w*16|0];z[0]+=r;z[1]+=g;z[2]+=b;z[3]++}if(y<h/2){const j=(y/(h/2)*16|0)*32+(x/w*32|0);lo[j*3]+=r;lo[j*3+1]+=g;lo[j*3+2]+=b;ln[j]++}}}
  for(let i=0;i<512;i++)for(let c=0;c<3;c++)lo[i*3+c]/=ln[i];
  const t=new T.DataTexture(o,w,h,T.RGBAFormat,T.FloatType);t.flipY=true;t.wrapS=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return{t,lo,hz:hz.map(z=>z.slice(0,3).map(v=>Math.min(3.2,v/z[3]*(DAY?1.75:1))))}}
// how much lamp light falls on each spot of the campus: road lamps, and a light over every entrance and shop
export function lampMap(S,list){const N=1800,a=new Float32Array(N*N);for(const[x,z,k,R]of list){const x0=Math.max(0,Math.floor(x+900-R)),x1=Math.min(N-1,Math.ceil(x+900+R)),z0=Math.max(0,Math.floor(z+900-R)),z1=Math.min(N-1,Math.ceil(z+900+R)),c=R*.27;for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){const d=Math.hypot(i+.5-900-x,j+.5-900-z);if(d<R)a[j*N+i]+=k*Math.pow(1+(d/c)**2,-1.5)*(1-ss(R*.6,R,d))}}
  const o=new Uint8Array(N*N);for(let i=0;i<o.length;i++)o[i]=255*(1-Math.exp(-a[i]*1.05));const t=new T.DataTexture(o,N,N,T.RedFormat,T.UnsignedByteType);t.minFilter=t.magFilter=T.LinearFilter;t.unpackAlignment=1;t.needsUpdate=true;return t}

export function liveSky(X,{hint,topY,gnd,fin,redraw,near,wide,P}){
 const{R,scene,sun,sun2,GU:U,SUN,SKY,NOISE,BKD,S}=X,$=q=>document.querySelector(q),A=X.photos.day,B=X.photos.eve;
 // ---------- the sky itself ----------
 const u={tA:{value:A.t},tB:{value:B.t},w:{value:new T.Vector4(1,0,0,0)},gk:{value:new T.Vector2(1.55,.80)},rB:{value:0},cT:{value:0},fl:{value:0},RL:{value:1},mo:{value:0},sd:{value:SUN},sc:{value:V(1,1,1)},md:{value:dir(...SUNS.moon)},env:{value:0}};
 const dome=new T.Mesh(new T.BoxGeometry(2,2,2),new T.ShaderMaterial({uniforms:u,side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position*50.,1.);gl_Position=p.xyww;}',
  fragmentShader:`varying vec3 d;${SKYF(NOISE)}float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
  void main(){vec3 v=normalize(d),c=sky(v,1.);float cl=1.-w.w;
   if(w.z>0.&&v.y>0.){vec3 q=v*96.,i=floor(q);float h=h31(i);if(h>.955){vec3 f=q-i-.5-(vec3(h31(i+7.),h31(i+13.),h31(i+29.))-.5)*.55;float b=pow(h31(i+3.),5.);c+=mix(vec3(1.,.86,.70),vec3(.78,.88,1.),h31(i+5.))*smoothstep(.17+.10*b,.03,length(f))*(.20+2.6*b)*smoothstep(.02,.30,v.y)*w.z*cl*(1.-smoothstep(.030,.075,c.g));}
    float m=dot(v,md);if(mo>0.){float r=acos(min(m,1.))/.0175;if(r<1.2){vec3 e1=normalize(cross(md,vec3(0.,1.,0.))),e2=cross(e1,md);vec2 s=vec2(dot(v,e1),dot(v,e2))/.0175;c=mix(c,vec3(1.75,1.70,1.55)*(.62+.50*fb(s*2.2+4.)),smoothstep(1.03,.95,r)*mo*cl);}c+=vec3(.32,.38,.50)*(pow(max(m,0.),1400.)*.55+pow(max(m,0.),90.)*.10)*mo*cl;}}
   float s=dot(v,sd);if(s>.9&&v.y>-.02)c+=sc*(smoothstep(.999915,.999952,s)*7.+pow(max(s,0.),2600.)*1.6+pow(max(s,0.),260.)*.22)*cl;
   gl_FragColor=vec4(c,1.);}`}));dome.frustumCulled=false;dome.renderOrder=8.5;scene.add(dome);scene.background=null;X.skyDome=dome;
 // the same sky as light: a small picture that the reflections and the soft light are made from
 const eqM=X.pass(`uniform float env;${SKYF(NOISE)}void main(){float a=(v.x-.5)*6.2831853,b=(v.y-.5)*3.14159265;gl_FragColor=vec4(min(sky(vec3(cos(a)*cos(b),sin(b),sin(a)*cos(b)),0.),vec3(9.)),1.);}`,u);eqM.blending=T.NoBlending;
 const eqT=new T.WebGLRenderTarget(1024,512,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping});eqT.texture.mapping=T.EquirectangularReflectionMapping;const pm=new T.PMREMGenerator(R);let pt=null;
 const env=()=>{const t=R.getRenderTarget();X.run(eqM,eqT);pt=pm.fromEquirectangular(eqT.texture,pt);scene.environment=pt.texture;R.setRenderTarget(t)};
 // ---------- glowing lamp heads ----------
 {const L=X.lamps,g=new T.BufferGeometry(),p=new Float32Array(L.length*3);L.forEach((q,i)=>p.set([q[0],q[4],q[1]],i*3));g.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uNight:U.uNight,h:{value:800}},vertexShader:'uniform float h,uNight;varying float f;void main(){vec4 m=viewMatrix*modelMatrix*vec4(position,1.);float s=1.9*h*projectionMatrix[1][1]*.5/-m.z;m.xyz*=1.-min(.45,.7/length(m.xyz));gl_Position=projectionMatrix*m;gl_PointSize=uNight>.01?clamp(s,2.4,260.):0.;f=clamp(s/2.2,.12,1.);}',fragmentShader:'uniform float uNight;varying float f;void main(){float r=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(vec3(1.,.70,.36)*(smoothstep(.12,.05,r)*5.+pow(max(1.-r,0.),3.)*.42)*uNight*f,1.);}'});const q=new T.Points(g,m);q.frustumCulled=false;q.renderOrder=11;scene.add(q);X.lampDots=q}
 // ---------- rain ----------
 const NR=7000,rg=new T.InstancedBufferGeometry();rg.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3));rg.setIndex([0,1,2,0,2,3]);{const a=new Float32Array(NR*4);for(let i=0;i<a.length;i++)a[i]=Math.random();rg.setAttribute('s',new T.InstancedBufferAttribute(a,4))}rg.instanceCount=0;
 const hN=new Uint16Array(BKD.w*BKD.h);for(let i=0;i<hN.length;i++)hN[i]=T.DataUtils.toHalfFloat(BKD.top[i]);const tTop=new T.DataTexture(hN,BKD.w,BKD.h,T.RedFormat,T.HalfFloatType);tTop.needsUpdate=true;const[X0,Z0,C,NX,NZ]=S.grid;
 const rm=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{time:{value:0},tTop:{value:tTop},L:{value:1},op:{value:0},tLamp:U.tLamp,uNight:U.uNight},vertexShader:`attribute vec4 s;uniform float time;uniform sampler2D tTop,tLamp;uniform float uNight;varying float a;varying vec2 q;varying vec3 l;void main(){q=position.xy;vec3 B=vec3(36.,24.,36.),v=vec3(1.9,-(15.+s.w*5.),.8),c=cameraPosition;vec3 p=mod(s.xyz*B+v*time-c+B*.5,B)-B*.5+c;
   float h=texture2D(tTop,(p.xz-vec2(${X0}.,${Z0}.))/vec2(${NX*C}.,${NZ*C}.)).r;float d=distance(p,c);vec3 e=normalize(v),k=normalize(cross(e,p-c));float on=step(h,p.y)*step(.9,d);p+=e*(position.y-.5)*(.34+.30*s.w)*on+k*position.x*(.0022+d*.00055)*on;a=smoothstep(19.,9.,d)*smoothstep(.9,2.2,d);
   l=vec3(1.,.70,.40)*texture2D(tLamp,(p.xz+900.)/1800.).r*uNight*smoothstep(11.,5.,p.y-c.y+1.7);gl_Position=on>.5?projectionMatrix*viewMatrix*vec4(p,1.):vec4(2.,2.,2.,1.);}`,
  fragmentShader:'uniform float op,L;varying float a;varying vec2 q;varying vec3 l;void main(){gl_FragColor=vec4(vec3(.72,.78,.84)*L+l*1.2,a*op*(1.-abs(q.x))*smoothstep(0.,.25,q.y)*smoothstep(1.,.6,q.y));}'});
 const rain=new T.Mesh(rg,rm);rain.frustumCulled=false;rain.renderOrder=13;rain.visible=false;scene.add(rain);X.rainMesh=rain;
 // small splashes where drops land near you
 const NS=420,sp=new Float32Array(NS*3),sa=new Float32Array(NS),sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(sp,3));sg.setAttribute('a',new T.BufferAttribute(sa,1));const sm=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{h:{value:800},L:rm.uniforms.L,op:rm.uniforms.op},vertexShader:'attribute float a;uniform float h;varying float k;void main(){k=a;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=(a<1.?.05+.10*a:0.)*h*projectionMatrix[1][1]/-m.z;}',fragmentShader:'uniform float L,op;varying float k;void main(){vec2 q=gl_PointCoord*2.-1.;q.y*=2.1;float r=length(q),g=smoothstep(.22,.05,abs(r-.70));vec2 c=gl_PointCoord*2.-1.;float t=smoothstep(.30,.0,abs(c.x))*smoothstep(.0,-.75,c.y)*step(c.y,0.)*.6;gl_FragColor=vec4(vec3(.78,.84,.88)*L,(g+t)*(1.-k)*op*2.4);}'}),spl=new T.Points(sg,sm);spl.frustumCulled=false;spl.renderOrder=12;spl.visible=false;scene.add(spl);X.splash=spl;
 // ---------- sound: rain and thunder, following the music switch ----------
 let AC=null;const loud=()=>X.play?.MU.on!==false;function audio(){if(AC||!navigator.userActivation?.hasBeenActive)return;try{const c=new(window.AudioContext||window.webkitAudioContext)(),nb=c.createBuffer(1,c.sampleRate*3,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const n=c.createBufferSource(),hp=c.createBiquadFilter(),lp=c.createBiquadFilter(),g=c.createGain();n.buffer=nb;n.loop=true;hp.type='highpass';hp.frequency.value=420;lp.type='lowpass';lp.frequency.value=5200;g.gain.value=0;n.connect(hp).connect(lp).connect(g).connect(c.destination);n.start();AC={c,nb,lp,g}}catch{}}
 function thunder(k){if(!AC||!loud())return;const c=AC.c,t=c.currentTime+.35+Math.random()*1.6,n=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();n.buffer=AC.nb;n.loop=true;f.type='lowpass';f.frequency.setValueAtTime(260,t);f.frequency.exponentialRampToValueAtTime(55,t+3.2);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.55*k,t+.09);g.gain.exponentialRampToValueAtTime(.16*k,t+.7);g.gain.exponentialRampToValueAtTime(.30*k,t+1.1);g.gain.exponentialRampToValueAtTime(.0001,t+4);n.connect(f).connect(g).connect(c.destination);n.start(t,Math.random()*2);n.stop(t+4.1)}
 // ---------- the clock: 0 morning, 1 evening, 2 night, back to 0 ----------
 const HOLD=[100,75,80],MOVE=[26,22,24],NAME=['Morning','Evening','Night'],K={t:0,hold:0,auto:true,goal:null,rain:0,want:0,manual:false,n:0,fl:0,next:9,changed:true,c:0,last:-1};
 const lerp3=(a,b,c,x)=>a.map((_,i)=>a[i]*x[0]+b[i]*x[1]+c[i]*x[2]);
 function state(t){const k=Math.floor(t)%3,v=t-Math.floor(t);let x,s,f=1,rot=0,moon=0;
  if(k===0){const e=ss(.40,.98,v),m=v*v*(3-2*v);x=[1-e,e,0];s=[mix(SUNS.day[0],SUNS.eve[0],m),mix(SUNS.day[1],SUNS.eve[1],m)+Math.sin(Math.PI*m)*26]}
  else if(k===1){const n=ss(.12,.70,v);x=[0,1-n,n];if(v<.56){const q=v/.56;s=[SUNS.eve[0]+q*7,mix(9.5,-5,q)];f=ss(-1.5,6,s[1])}else{s=SUNS.moon;f=ss(.60,1,v)}moon=ss(.45,.85,v)}
  else{const n=ss(.18,.62,v),e=ss(.62,1,v);x=[e,n*(1-e),(1-n)*(1-e)];const l=x[0]+x[1]+x[2];x=x.map(q=>q/l);if(v<.26){s=SUNS.moon;f=1-ss(0,.22,v)}else{const q=(v-.26)/.74;s=[mix(18,SUNS.day[0],q),mix(-5,SUNS.day[1],q*q*(3-2*q))];f=ss(-1.5,7,s[1])}rot=8;moon=1-ss(.05,.40,v)}
  const D=ST.day,E=ST.eve,N=ST.night,g=q=>D[q]*x[0]+E[q]*x[1]+N[q]*x[2],o={x,s,f,rot,moon};for(const q of['amb','ex','bl','sat','fog','day','alg','foam','rain','sr'])o[q]=g(q);
  const night=s===SUNS.moon,lo=night?0:1-ss(8,30,s[1]);o.c=night?N.c:D.c.map((q,i)=>mix(q,E.c[i],lo));o.I=(night?N.I:mix(D.I,E.I,lo))*f;o.glow=lerp3(D.glow,E.glow,N.glow,x);o.body=lerp3(D.body,E.body,N.body,x);o.night=night;return o}
 const lo=new Float32Array(512*3);
 function apply(full){const o=state(K.t),r=K.rain,RL=o.rain;K.o=o;SUN.copy(dir(...o.s));if(SUN.y<.035){SUN.y=.035;SUN.normalize()}U.uSun.value.copy(dir(...o.s));
  u.w.value.set(o.x[0],o.x[1],o.x[2],r);u.rB.value=o.rot/16;u.RL.value=RL;u.mo.value=o.moon;u.sc.value.set(...(o.night?[0,0,0]:o.c.map((q,i)=>q*q*(o.s[1]>-4?1:0)*ss(-4,1,o.s[1]))));
  const roll=o.rot;for(let i=0;i<16;i++){const a=A.hz[i],b=B.hz[(i+roll)%16],z=U.uHZ.value[i];z.set(...[0,1,2].map(c=>mix(a[c]*o.x[0]+b[c]*o.x[1]+NHZ[c]*o.x[2],RHZ[c]*RL,r*.97)))}
  U.uFogK.value=mix(o.fog,.00185,r);U.uGlow.value.set(...o.glow.map(q=>q*(1-r)));U.uDay.value=o.day;U.uNight.value=o.x[2];U.uRain.value=r;U.uBody.value.set(...o.body.map(q=>q*(1-.35*r)));U.uAlg.value=o.alg*(1-.4*r);U.uFoam.value=o.foam*(1-.2*r);
  for(let y=0;y<16;y++)for(let x=0;x<32;x++){const j=(y*32+x)*3,k=(y*32+(x+roll*2)%32)*3;for(let c=0;c<3;c++)lo[j+c]=mix(A.lo[j+c]*o.x[0]+B.lo[k+c]*o.x[1]+NLO[c]*o.x[2],RLO[c]*RL,r*.97)}SKY.lo=lo;{let r_=[0,0,0],n=0;for(let y=0;y<16;y++){const e=Math.sin((15.5-y)/32*Math.PI),wt=e*Math.cos((15.5-y)/32*Math.PI);for(let x=0;x<32;x++){const j=(y*32+x)*3;for(let c=0;c<3;c++)r_[c]+=lo[j+c]*wt;n+=wt}}K.aL=(r_[0]*.21+r_[1]*.72+r_[2]*.07)/n;const a=.62*o.amb*mix(1,1.05,r)/n;U.uAmb.value.set(...r_.map(v=>v*a))}
  const amb=o.amb*mix(1,1.05,r);SKY.amb=amb;SKY.sr=o.sr;SKY.sunI=o.I*(1-.955*r);sun.color.setRGB(...o.c);sun2.color.copy(sun.color);sun.intensity=SKY.sunI;SKY.envI=.62*amb;if(full||K.c%5===0){env();K.eL=K.aL}else if(K.eL)SKY.envI*=clamp(K.aL/K.eL,.4,2.5);scene.environmentIntensity=SKY.envI*(1+K.fl*2.2);
  fin.ex.value=mix(o.ex,o.ex*1.12,r);fin.bl.value=o.bl;fin.sat.value=mix(o.sat,.90,r);rm.uniforms.L.value=RL;rm.uniforms.op.value=.42*r;rain.visible=r>.02;rg.instanceCount=Math.round(NR*r);spl.visible=r>.3;
  if(full){near.e=wide.e=0}else if(!o.night||o.f<.99){if(K.c%3===0)near.e=0;if(K.c%16===0)wide.e=0}K.c++}
 const save=()=>{try{sessionStorage.sky=K.auto?'auto':['day','evening','night'][now3()];sessionStorage.rain=K.manual?+K.want:''}catch{}};
 const DW=2.55,now3=()=>K.goal??(K.dawn&&K.t===DW?0:Math.floor(K.t)%3);
 function ui(){document.querySelectorAll('#skyP [data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t==='auto'?K.auto:!K.auto&&+b.dataset.t===now3()));$('#skyR').setAttribute('aria-pressed',K.want>0);$('#skyR').textContent=K.want?'Stop the rain':'Start the rain'}
 function go(i){K.auto=false;K.goal=i;K.hold=0;K.manual||(K.want=0);hint(NAME[i]+' it is');save();ui();redraw()}
 function auto(){K.auto=true;K.goal=null;K.manual=false;K.hold=0;hint('The day now runs by itself: morning, evening, night');save();ui();redraw()}
 function wet(on){K.manual=true;K.want=on?1:0;audio();hint(on?'Here comes the rain':'The rain is stopping');save();ui();redraw()}
 function tick(dt){let ch=K.changed;K.changed=false;const at=Math.abs(K.t-Math.round(K.t))<1e-6,rest=!!K.dawn&&K.t===DW,t0=K.t; // during Chhath Puja the morning waits at sunrise
  if(K.goal!==null){if(rest&&K.goal===0){K.goal=null;ui()}else if(at&&Math.round(K.t)%3===K.goal){K.t=K.goal;K.goal=null;ui()}else{const a=Math.floor(K.t+1e-9),n=Math.min(a+1,K.t+dt/4.2);K.t=n>=2.999999?0:n;ch=true}}
  else if(K.auto){if(at||rest){K.hold+=dt;const i=Math.round(K.t)%3;if(at)K.t=i;if(!K.manual)K.want=!K.dawn&&K.n%2===1&&i===0&&K.hold>14&&K.hold<HOLD[0]-16?1:0;if(K.hold>HOLD[i]){K.hold=0;K.t+=1e-4;ch=true}}else{const a=Math.floor(K.t),n=Math.min(a+1,K.t+dt/MOVE[a%3]);K.t=n;if(n>=2.999999){K.t=0;K.n++}ch=true;if(Math.abs(K.t-Math.round(K.t))<1e-6)ui()}}
  else if(!at&&!rest){const a=Math.floor(K.t);K.t=Math.min(a+1,K.t+dt/4.2);if(K.t>=2.999999)K.t=0;ch=true}
  if(K.dawn&&t0>2-1e-6&&t0<DW&&(K.t>DW||K.t<1)){K.t=DW;ch=true;ui()}
  if(K.rain!==K.want){K.rain=K.want>K.rain?Math.min(K.want,K.rain+dt/5):Math.max(K.want,K.rain-dt/6);ch=true;ui()}
  const w=U.uWet.value;U.uWet.value=clamp(w+(K.rain>.35?dt/7:-dt/16),0,1);const drying=U.uWet.value!==w;let act=ch||drying;
  if(K.rain>.02){act=true;const t=performance.now()*.001;rm.uniforms.time.value=t%900;u.cT.value=t;sm.uniforms.h.value=X.px?.()||800;K.next-=dt;if(K.next<0&&K.rain>.7){K.next=20+Math.random()*25;K.f0=t;K.fk=.5+Math.random()*.5;thunder(K.fk)}const q=t-(K.f0??-9);const f=q<1.3?K.fk*.34*ss(0,.16,q)*(1-ss(.16,1.3,q)):0;if(f!==K.fl){K.fl=f;u.fl.value=f;scene.environmentIntensity=SKY.envI*(1+f*2.2)}
   if(spl.visible){const m=dt*3.6;for(let i=0;i<NS;i++){sa[i]+=m*(.8+(i%7)*.07);if(sa[i]>1){if(Math.random()>K.rain)continue;const a=Math.random()*6.2832,d=1.2+Math.pow(Math.random(),.7)*13,x=P.x+Math.cos(a)*d,z=P.z+Math.sin(a)*d,y=X.hy(x,z)<.2?.02:topY(x,z);sp[i*3]=x;sp[i*3+1]=y+.035;sp[i*3+2]=z;sa[i]=y<P.y+.5?Math.random()*.3:2}}sg.attributes.position.needsUpdate=sg.attributes.a.needsUpdate=true}}
  else if(K.fl){K.fl=u.fl.value=0}
  if(K.rain>.02||AC){audio();if(AC){const c=AC.c,under=topY(P.x,P.z)>P.y+.3;AC.g.gain.setTargetAtTime(loud()&&!document.hidden?.085*K.rain*(under?.7:1):0,c.currentTime,.35);AC.lp.frequency.setTargetAtTime(under?1300:5200,c.currentTime,.25);if(c.state==='suspended'&&!document.hidden)c.resume()}}
  if(ch){const end=(Math.abs(K.t-Math.round(K.t))<1e-6||K.dawn&&K.t===DW)&&K.rain===K.want;apply(end)}return act}
 document.addEventListener('visibilitychange',()=>{if(AC&&document.hidden)AC.g.gain.value=0});
 // ---------- buttons ----------
 $('#sky').addEventListener('click',e=>{const p=$('#skyP');p.classList.toggle('on');$('#sky').setAttribute('aria-expanded',p.classList.contains('on'));e.currentTarget.blur()});document.querySelectorAll('#skyP [data-t]').forEach(b=>b.addEventListener('click',()=>{b.dataset.t==='auto'?auto():go(+b.dataset.t);b.blur()}));$('#skyR').addEventListener('click',e=>{wet(!K.want);e.currentTarget.blur()});X.cv.addEventListener('pointerdown',()=>{$('#skyP').classList.remove('on');$('#sky').setAttribute('aria-expanded',false)});
 {let k='auto',r='';try{k=window.SKY0||sessionStorage.sky||'auto';r=sessionStorage.rain||''}catch{}const i=['day','evening','night'].indexOf(k);if(i>=0){K.auto=false;K.t=i}if(r!==''){K.manual=true;K.want=K.rain=+r;U.uWet.value=+r}}
 apply(true);ui();
 // friends in one room share the day: the same moment of it is worked out from the shared clock
 function sync(ms){if(!K.auto||K.goal!==null||K.dawn)return;const L=[HOLD[0],MOVE[0],HOLD[1],MOVE[1],HOLD[2],MOVE[2]],A=L.reduce((a,c)=>a+c),n=Math.floor(ms/1000/A);let x=ms/1000-n*A,i=0;while(x>=L[i])x-=L[i++];const t=(i>>1)+(i%2?x/L[i]:0),h=i%2?0:x;if(n%2===K.n%2&&Math.abs(t-K.t)<.06&&(i%2||Math.abs(h-K.hold)<2))return;K.n=n;K.t=i%2?Math.max(t,(i>>1)+1e-4):t;K.hold=h;ui();apply(true);redraw()}
 return{K,U,u,ui,tick,sync,go,auto,wet,apply,next:()=>go(((K.goal??Math.floor(K.t+.5))+1)%3),state,set(t,r=0){K.auto=false;K.manual=true;K.goal=null;K.t=t;K.rain=K.want=r;U.uWet.value=r;apply(true)}}}
