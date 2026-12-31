// Friends enjoying themselves at T-Point: a guitarist and singers around the tall light in the middle of the
// junction, a dancing group on the T-Point paving and two on the bench with chai. Made-up students, light copies of the two playable ones in other colours.
// Nobody blocks the road: they step aside when you ride or walk up.
export function crowd({X,bk,b,s,P,gnd,cupG,hint,quiet,night}){
  const{T,scene}=X,R=bk.riders,{joint,TH,SHN,UA,FA}=R,V=(x,y,z)=>new T.Vector3(x,y,z),C=c=>new T.Color(c),clamp=(v,a,c)=>Math.min(c,Math.max(a,v)),wrap=a=>((a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,ez=u=>u*u*(3-2*u),UP=V(0,1,0),{sin,cos,abs,max,min,hypot,atan2}=Math;
  // ---- fewer triangles: join corners of one colour that sit in the same small cube; keep(z) leaves the front of the face as it is
  function light(g,cell,keep){const p=g.attributes.position.array,n=g.attributes.normal.array,c=g.attributes.color.array,N=p.length/3,id=new Int32Array(N),M=new Map(),A=[];
    for(let i=0;i<N;i++){const j=i*3;if(keep&&keep(p[j],p[j+1],p[j+2])){id[i]=-1;continue}const k=Math.round(p[j]/cell)+','+Math.round(p[j+1]/cell)+','+Math.round(p[j+2]/cell)+','+((n[j]>0)*4+(n[j+1]>0)*2+(n[j+2]>0))+','+Math.round(c[j]*14)+','+Math.round(c[j+1]*14)+','+Math.round(c[j+2]*14);let q=M.get(k);if(q===undefined){q=A.length;M.set(k,q);A.push([0,0,0,0,0,0,0,0,0,0])}const a=A[q];for(let e=0;e<3;e++){a[e]+=p[j+e];a[3+e]+=n[j+e];a[6+e]+=c[j+e]}a[9]++;id[i]=q}
    const op=[],on=[],oc=[],put=i=>{const j=i*3,a=id[i]<0?null:A[id[i]];if(!a){op.push(p[j],p[j+1],p[j+2]);on.push(n[j],n[j+1],n[j+2]);oc.push(c[j],c[j+1],c[j+2]);return}const w=a[9],l=hypot(a[3],a[4],a[5])||1;op.push(a[0]/w,a[1]/w,a[2]/w);on.push(a[3]/l,a[4]/l,a[5]/l);oc.push(a[6]/w,a[7]/w,a[8]/w)};
    for(let i=0;i<N;i+=3){const[x,y,z]=[id[i],id[i+1],id[i+2]];if(x>=0&&(x===y||y===z||x===z))continue;if(y>=0&&y===z)continue;put(i);put(i+1);put(i+2)}
    const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(op,3));o.setAttribute('normal',new T.Float32BufferAttribute(on,3));o.setAttribute('color',new T.Float32BufferAttribute(oc,3));o.computeBoundingSphere();return o}
  const base={},baseOf=w=>base[w]??=(()=>{const G=R.parts(w),o={o:G.o,TIE:G.TIE};for(const k of['thigh','shin','upA','foA'])o[k]=light(G[k],.015);o.trunk=light(G.trunk,.0125);o.shoe=light(G.shoe,.014);o.hair=light(G.hair,.006);o.tail=light(G.tail,.006);o.face=light(G.face,.018,(x,y,z)=>z<-.070&&y>-.135&&abs(x)<.135);o.open=G.open.map(g=>light(g,.0095));o.fist=G.fist.map(g=>light(g,.0095));return o})();
  // the same shapes in someone else's colours: each colour is matched to the one it came from, darker shades included
  function dress(g,kind,o,q){if(kind!=='trunk')q={...q,tee:null};if(kind==='shoe')q.trim=null;const a=g.attributes.color,n=a.clone(),A=n.array,L=['top','leg','tee','trim','shoe','lace','scarf'].filter(k=>q[k]).map(k=>[C(o[k]),C(q[k])]),sk=C(o.skin),s2=C(q.skin),h0=C(o.hair),h1=C(o.hair2),q0=C(q.hair),q1=C(q.hair2),hd=[h1.r-h0.r,h1.g-h0.g,h1.b-h0.b],hl=hd[0]**2+hd[1]**2+hd[2]**2;
    for(let i=0;i<A.length;i+=3){const r=A[i],G=A[i+1],B=A[i+2],lum=r+G+B;if(kind==='hair'||kind==='mane'){const t=((r-h0.r)*hd[0]+(G-h0.g)*hd[1]+(B-h0.b)*hd[2])/hl;if(lum<.022)continue;const u=clamp(t,0,1);A[i]=q0.r+(q1.r-q0.r)*u;A[i+1]=q0.g+(q1.g-q0.g)*u;A[i+2]=q0.b+(q1.b-q0.b)*u;continue}
      if(lum<.03)continue;if(kind==='face'&&q.brown&&B>r*1.2&&B>G*1.02){const l=lum/3;A[i]=min(1,l*1.75);A[i+1]=l*.92;A[i+2]=l*.45;continue}
      let hit=null,be=.075;for(const[f,t]of L){const m=(r*f.r+G*f.g+B*f.b)/(f.r**2+f.g**2+f.b**2),e=(abs(r-f.r*m)+abs(G-f.g*m)+abs(B-f.b*m))/lum;if(m>.4&&m<1.15&&e<be){be=e;hit=[t,m]}}
      if(hit&&kind!=='face'&&kind!=='hand'){A[i]=hit[0].r*hit[1];A[i+1]=hit[0].g*hit[1];A[i+2]=hit[0].b*hit[1]}else if(r>G&&G>B&&r<sk.r*1.05&&B>sk.b*.3&&r-B<.75){A[i]=min(1,r*s2.r/sk.r);A[i+1]=min(1,G*s2.g/sk.g);A[i+2]=min(1,B*s2.b/sk.b)}}
    const e=new T.BufferGeometry();e.setAttribute('position',g.attributes.position);e.setAttribute('normal',g.attributes.normal);e.setAttribute('color',n);e.boundingSphere=g.boundingSphere;return e}
  // ---- things in their hands
  const part=()=>new bk.Part(bk.soft),guitarG=(()=>{const p=part(),w='#c98a3c',d='#6b3c1a';p.ball(V(.13,0,0),.165,w,1,.98,.27).ball(V(-.075,0,0),.128,w,1.05,.98,.33).ball(V(.13,0,.006),.170,d,1,.98,.235).ball(V(-.075,0,.006),.133,d,1.05,.98,.285);p.ball(V(.005,0,-.043),.045,'#1c120c',1,1,.10).box(V(.165,0,-.047),.020,.115,.012,d).box(V(-.40,0,-.036),.44,.046,.026,'#3a2214').box(V(-.665,0,-.030),.115,.066,.020,d);for(let i=0;i<6;i++)p.rod(V(.165,-.017+i*.0068,-.056),V(-.62,-.014+i*.0056,-.052),.0011,'#e8e4da',.0011,4);for(let i=0;i<3;i++)for(const e of[-1,1])p.ball(V(-.630-i*.032,e*.042,-.030),.0085,'#d8d8d8');for(let i=0;i<8;i++)p.box(V(-.24-i*.047,0,-.0505),.003,.046,.003,'#c9c4b4');return p.mesh().geometry})(),
    phoneG=(()=>{const p=part();p.box(V(0,0,0),.074,.152,.009,'#1b1d22').box(V(0,0,.0052),.066,.140,.001,'#86b7d8').ball(V(.020,.052,-.006),.008,'#3a3f48');return p.mesh().geometry})();
  // ---- who is there: b boy or g girl, clothes, what they do and where
  const S1='#d9a47e',S2='#c58d66',S3='#e9bd9a',K0='#15131a',K1='#453d50',B0='#1f1310',B1='#6b4030',TP=X.S.tp,MX=TP.x,MZ=TP.z,JX=28.75,JZ=-191.4,ang=Math.PI*1.06,mast=(a,r)=>[MX+cos(ang+a)*r,MZ+sin(ang+a)*r],ring=(a,r)=>[JX+cos(a)*r,JZ+sin(a)*r];
  const WHO=[
    {w:'m',at:mast(0,1.10),to:mast(0,6),do:'guitar',h:1,skin:S1,hair:K0,hair2:K1,top:'#5a3b2a',tee:'#efe6d4',trim:'#d8b98a',leg:'#2d3b57',scarf:'#5a3b2a'},
    {w:'f',at:mast(.78,1.12),to:mast(.35,6),do:'sing',h:1,skin:S3,hair:K0,hair2:'#4d4256',top:'#2f8f83',tee:'#fdf3e0',trim:'#dff5ef',leg:'#33415f',shoe:'#5a4030'},
    {w:'m',at:mast(-.72,2.02),to:mast(.05,1.3),do:'chai',h:.97,skin:S2,hair:B0,hair2:B1,top:'#c96a22',tee:'#f6f1e6',trim:'#ffe2bd',leg:'#3a3a40',scarf:'#c96a22'},
    {w:'f',at:mast(1.62,2.02),to:mast(.5,1.5),do:'clap',h:.96,skin:S1,hair:B0,hair2:B1,top:'#7a4fb0',tee:'#fff6fb',trim:'#eadcff',leg:'#23262f',shoe:'#2c2430'},
    {w:'m',at:mast(-1.35,2.0),to:mast(-.45,1.7),do:'chai',h:1.04,skin:S3,hair:K0,hair2:K1,top:'#2f6b45',tee:'#e9ede8',trim:'#d6ecd9',leg:'#2a3040',scarf:'#2f6b45'},
    {w:'m',at:ring(.3,.98),to:[JX,JZ],do:'dance',h:1.01,skin:S2,hair:K0,hair2:K1,top:'#b3263a',tee:'#fff4e8',trim:'#ffd36a',leg:'#26304a',scarf:'#b3263a'},
    {w:'f',at:ring(2.0,1.0),to:[JX,JZ],do:'dance',h:.98,skin:S1,hair:K0,hair2:'#4a3a48',top:'#e08a1e',tee:'#fffaf0',trim:'#fff0c9',leg:'#3b2f55',shoe:'#6b3a24'},
    {w:'f',at:ring(3.6,1.05),to:[JX,JZ],do:'clap',h:1,skin:S3,hair:B0,hair2:B1,top:'#2d6fb5',tee:'#ffffff',trim:'#d9ecff',leg:'#2b2f3a',shoe:'#3a2028'},
    {w:'m',at:ring(5.15,1.5),to:[JX,JZ],do:'phone',h:1.02,skin:S1,hair:B0,hair2:'#5a4032',top:'#4a4f5a',tee:'#f1c84b',trim:'#c9ced8',leg:'#3a4a68',scarf:'#4a4f5a'},
    {w:'f',at:[26.27,0],bench:-.55,do:'bench',h:.97,skin:S1,hair:K0,hair2:K1,top:'#c2486f',tee:'#fff7f2',trim:'#ffe0ea',leg:'#2a3350',shoe:'#3a2028'},
    {w:'m',at:[26.27,0],bench:.45,do:'bench',h:1,skin:S2,hair:K0,hair2:K1,top:'#28527a',tee:'#eef2f5',trim:'#cfe3f5',leg:'#33343a',scarf:'#28527a'}];
  const all=new T.Group();all.visible=false;X.folk.add(all);const F=[];
  function build(q,i){const B=baseOf(q.w),o=B.o,f=q.w==='f',L={brown:i%3!==1,...q},gd=new Map(),G=(k,kind,g=B[k])=>{if(!gd.has(g))gd.set(g,dress(g,kind,o,L));return gd.get(g)},g=new T.Group(),mk=(ge,to=g,sh=true)=>{const m=new T.Mesh(ge,bk.soft);m.castShadow=sh;m.receiveShadow=true;to.add(m);return m},r={g,i,f,...q,thigh:[],shin:[],upA:[],foA:[],shoe:[],hand:[]};
    const fist=[q.do==='bench'&&f||q.do==='guitar',['chai','bench','guitar','phone'].includes(q.do)];for(const e of[0,1]){r.thigh.push(mk(G('thigh','body')));r.shin.push(mk(G('shin','body')));r.shoe.push(mk(G('shoe','shoe'),g,false));r.upA.push(mk(G('upA','body')));r.foA.push(mk(G('foA','body')));r.hand.push(mk(G(0,'hand',(fist[e]&&!(q.do==='bench'&&!e)?B.fist:B.open)[e]),g,false))}
    r.body=new T.Group();r.body.rotation.order='YXZ';g.add(r.body);mk(G('trunk','trunk'),r.body);r.head=new T.Group();r.head.rotation.order='YXZ';r.head.scale.setScalar(o.k);g.add(r.head);mk(G('face','face'),r.head,false);mk(G('hair','hair'),r.head);if(f){r.tail=mk(G('tail','mane'),r.head);r.tail.position.copy(B.TIE)}
    if(q.do==='chai'||q.do==='bench'){r.cup=mk(cupG,g,false);r.cup.scale.setScalar(.42)}if(q.do==='guitar')r.box=mk(guitarG);if(q.do==='phone')r.box=mk(phoneG,g,false);
    g.rotation.order='YXZ';g.scale.setScalar((f?.93:.985)*q.h);
    let[x,z]=q.at,y;if(q.do==='bench'){z=BZ+q.bench;y=gnd(24,-189)+.17;r.yaw=atan2(-1,.0)+(q.bench<0?.35:-.35)+0;r.yaw=-Math.PI/2-(q.bench<0?.30:-.30)}else{y=q.do==='guitar'||q.do==='sing'?TP.y:0;r.yaw=atan2(x-q.to[0],z-q.to[1])}
    Object.assign(r,{x,z,y,ox:0,oz:0,vx:0,vz:0,wk:0,ph:i*1.7,sip:0,at_:2+i*1.7,wave:0,look:0,sit:q.do==='guitar'||q.do==='sing'?.57:q.do==='bench'?.52:0});r.hs=g.scale.x;all.add(g);F.push(r)}
  const BZ=-188.0;
  // ---- posing, in the person's own space: feet at 0, looking along -z, right hand on +x
  const M4=new T.Matrix4(),Q=new T.Quaternion(),bone=(m,a,c)=>{m.position.copy(a);m.quaternion.setFromUnitVectors(UP,c.clone().sub(a).normalize())};
  function hold(m,w,d,pal){d.normalize();const z=pal.clone().addScaledVector(d,-pal.dot(d)).normalize().negate(),y=d.clone().negate(),x=y.clone().cross(z);M4.makeBasis(x,y,z);m.position.copy(w);m.quaternion.setFromRotationMatrix(M4)}
  function pose(r,t){const f=r.f,k=r.ph,beat=t*5.6,bob=abs(sin(beat/2+(r.do==='dance'?0:.3))),br=sin(t*1.8+k),sw=sin(t*.7+k),dn=r.do==='dance',sit=r.sit>0,mv=clamp(hypot(r.vx,r.vz)/1.2,0,1)*(sit?0:1),wv=ez(r.wave);
    // hips and trunk
    const hy=sit?r.sit/r.hs+.075:.962-(dn?.030+.050*(1-bob):.004+.010*abs(sw))-mv*.02,hx=(dn?sin(beat/2)*.045:sw*.022),hz=0,B=r.body;B.position.set(hx,hy,hz);B.rotation.set(r.do==='guitar'?-.10:sit?-.05:dn?-.05:br*.008,dn?sin(beat/2)*.16:sw*.05,dn?sin(beat/2)*.055:-sw*.018);B.updateMatrix();const at=(x,y,z)=>V(x,y,z).applyMatrix4(B.matrix);
    // legs
    for(const i of[0,1]){const q=i?1:-1,h=at(q*(f?.074:.082),-.020,.002);let a,kp,ry=-q*.24,rx=0;
      if(sit){a=V(q*(r.do==='guitar'?.13:.095),.09,-.46+(i?0:.05));if(r.do==='guitar'&&i)a.y+=max(0,sin(beat))*.022;kp=V(q*(r.do==='guitar'?.30:.10),1,-.5);ry=-q*.12}
      else{const l=dn?max(0,sin(beat/2+(i?0:Math.PI))):0,wa=t*9+(i?0:Math.PI);a=V(q*(dn?.125:.092),.09+l*.15,(i?-.02:.03)-l*.10);if(mv>.02){a.z+=(sin(wa)*.15*r.fw-a.z)*mv;a.x+=sin(wa)*.12*r.sd*mv;a.y=.09+max(0,cos(wa))*.09*mv}rx=l*.35;kp=V(q*.20,0,-1)}
      const n=joint(h,a,TH,SHN,kp);bone(r.thigh[i],h,n);bone(r.shin[i],n,a);r.shoe[i].position.copy(a);r.shoe[i].rotation.set(-rx,ry,0,'YXZ')}
    // arms
    const e=ez(r.sip),cl=.5+.5*cos(beat),chai=r.do==='chai'||r.do==='bench',Y0=hy-.962;
    if(r.do==='guitar'){r.box.position.set(.11+hx,hy+.205,-.235);r.box.rotation.set(-.10,.10,-.30);r.box.updateMatrix()}
    for(const i of[0,1]){const q=i?1:-1,S=at(q*((f?.150:.176)-.006),.472,0);let w=V(q*(f?.215:.245),S.y-.525,-.050),pl=V(q*.6,0,1),d=null,pal=V(-q,0,0);
      if(chai&&i){w=V(.165-e*.085,1.115+Y0+e*.425+br*.004,-.265+e*.075);pl=V(.75,-1,.35);d=V(-.40,.30+e*.45,-.80+e*.35);pal=V(-1,0,-.1)}
      else if(chai&&!i){const g=r.talk||0;w.lerp(V(-.27+sin(t*3+k)*.05,1.16+Y0+sin(t*4.3+k)*.06,-.27),g);if(sit)w.lerp(V(-.12,hy+.075,-.30),1-g);pl=V(-.8,-.5,.5);if(sit||g>.1)d=V(.2,-.15+g*.5,-.9);pal=sit&&g<.5?V(0,-1,0):V(.6,.8,0)}
      else if(r.do==='clap'||r.do==='sing'&&!wv){const o=.030+.105*cl;w=V(q*o+hx,(sit?hy+.30:1.235)+cl*.015,-.285);pl=V(q,-.55,.35);d=V(-q*.05,.80,-.55);pal=V(-q,0,0)}
      else if(dn){const u=sin(beat/2+(i?0:.5));w=V(q*(.27+.05*u)+hx,1.735+.055*bob+.03*u,-.10);pl=V(q,.1,.35);d=V(-q*(.35+.35*u),1,-.05);pal=V(-q*.3,0,-1)}
      else if(r.do==='phone'){if(i){w=V(.075+sw*.03,1.420,-.350);pl=V(.7,-1,.1);d=V(-.10,.92,-.30);pal=V(0,-.2,1)}else{w=V(-.060+sw*.03,1.395,-.330);pl=V(-.8,-1,.1);d=V(.45,.70,-.30);pal=V(.2,0,1)}}
      else if(r.do==='guitar'){const st=sin(beat*1);if(i){w=V(.255,.035+st*.040,-.075).applyMatrix4(r.box.matrix);pl=V(1,-.15,.5);d=V(-.80,-.42,.02);pal=V(0,0,1)}else{const c=Math.floor(t/1.9+.001)%3;r.fret=(r.fret??0)+(c-(r.fret??0))*.12;w=V(-.40-r.fret*.045,-.095,.005).applyMatrix4(r.box.matrix);pl=V(-.7,-1,.25);d=V(-.05,.86,-.42);pal=V(.25,.1,1)}}
      if(wv>0&&(i&&r.do!=='guitar'&&!r.cup&&!r.box||!i&&r.cup)){w=w.lerp(V(q*.33,sit?hy+.80:1.74+Y0,-.13),wv);d=V(q*(.10+sin(t*9)*.42),1,-.05);pal=V(0,0,-1);pl=V(q,-.6,.2)}
      const lim=S.distanceTo(w);if(lim>UA+FA-.004)w.sub(S).multiplyScalar((UA+FA-.004)/lim).add(S);const n=joint(S,w,UA,FA,pl);bone(r.upA[i],S,n);bone(r.foA[i],n,w);const fd=w.clone().sub(n).normalize();hold(r.hand[i],w,d?d.normalize().lerp(fd,.25):fd,pal);
      if(chai&&i){r.cup.position.copy(V(0,-.070,-.032).applyQuaternion(r.hand[1].quaternion).add(w));r.cup.position.y-=.048;r.cup.rotation.set(e*.75,0,0)}
      if(r.do==='phone'&&i){r.box.position.set(.008+sw*.03,1.520,-.375);r.box.rotation.set(-.10,0,0)}}
    // head: a nod on the beat, looking at you when you come close
    const H=at(0,f?.738:.750,-.016);r.head.position.copy(H);const mus=['guitar','sing','clap','dance'].includes(r.do);r.head.rotation.set((mus?-.05*bob:.02*sin(t*1.1+k))+(r.do==='guitar'?-.16*(1-r.near):0)+e*.12,r.look+sin(t*.6+k)*.07,(r.do==='sing'?sin(beat/4)*.10:sw*.035)+(dn?sin(beat/2)*.06:0));if(r.tail)r.tail.rotation.set(-.05-.09*bob*(dn?1.6:.3),0,sin(beat/2)*(dn?.14:.03))}
  let made=0,seen=0;
  function tick(dt,now){const dc=hypot(39-P.x,-189-P.z,gnd(39,-189)+1-P.y),show=dc<180&&!night();all.visible=show&&made===WHO.length;if(!show)return false;
    // one new person per drawn picture, so the game never stops to build them all
    if(made<WHO.length){build(WHO[made],made);made++;if(made===WHO.length)for(const r of F)step(r,0,0,true);return true}
    if(dc>120)return false;const t=now*.001;let near=false;for(const r of F)near=step(r,dt,t)||near;
    if(near&&!seen){seen=1;if(!quiet())hint('Friends at T-Point are singing and dancing. Stop for a chai!')}else if(dc>45)seen=0;return true}
  function step(r,dt,t,first){const on=b.on||s.walk,px=b.on?b.x:P.x,pz=b.on?b.z:P.z,E=k=>1-Math.exp(-dt*k);let x=r.x+r.ox,z=r.z+r.oz;const d=hypot(x-px,z-pz),near=on&&d<9;
    if(!r.sit&&dt){// keep clear of where you are and where you will be in a moment
      let tx=0,tz=0;if(on){const v=b.on?b.v:0,ux=-sin(b.yaw)*v*1.25,uz=-cos(b.yaw)*v*1.25,l=ux*ux+uz*uz,u=l?clamp(((r.x-px)*ux+(r.z-pz)*uz)/l,0,1):0;let ax=r.x-px-ux*u,az=r.z-pz-uz*u,m=hypot(ax,az);const G=b.on?1.35:.95;if(m<G){if(m<.12){const n=Math.sqrt(l)||1;ax=-uz/n*(r.i%2?1:-1);az=ux/n*(r.i%2?1:-1);m=hypot(ax,az)||1;tx=ax/m*G;tz=az/m*G}else{tx=ax/m*(G-m);tz=az/m*(G-m)}}}
      const lx=r.ox,lz=r.oz,away=hypot(tx,tz)>hypot(r.ox,r.oz),k=E(away?7:1.8);r.ox+=(tx-r.ox)*k;r.oz+=(tz-r.oz)*k;
      if(on){const qx=r.x+r.ox-px,qz=r.z+r.oz-pz,m=hypot(qx,qz);if(m<.72&&m>1e-3){r.ox+=qx/m*(.72-m);r.oz+=qz/m*(.72-m)}}
      r.vx+=((r.ox-lx)/dt-r.vx)*E(12);r.vz+=((r.oz-lz)/dt-r.vz)*E(12);const sp=hypot(r.vx,r.vz)||1;r.fw=-(r.vx*-sin(r.yaw)+r.vz*-cos(r.yaw))/sp;r.sd=(r.vx*cos(r.yaw)-r.vz*sin(r.yaw))/sp;x=r.x+r.ox;z=r.z+r.oz}else{r.fw??=0;r.sd??=0}
    r.at_-=dt;if(r.at_<-1.6)r.at_=4+Math.random()*7;r.sip=clamp(r.sip+(r.at_<0?dt:-dt)*1.5,0,1);r.talk=clamp((r.talk||0)+((sin(t*.55+r.ph)>.25&&!r.sip)?dt:-dt)*1.6,0,1);r.near=clamp((r.near||0)+(near?dt:-dt)*2,0,1);r.wave=clamp(r.wave+(near&&d>2.2&&(r.i===4||r.i===7||r.i===9||r.i===1)?dt:-dt)*2,0,1);
    const a=near?clamp(wrap(atan2(x-px,z-pz)-r.yaw),-1,1):0;r.look+=(a-r.look)*(first?1:E(4));
    const y=r.sit?r.y:max(gnd(x,z),bk.under(x,z)[0],hypot(x-MX,z-MZ)<TP.R?TP.y:x>23.5&&x<31.1&&z>-195.1&&z<-183.9?TP.py:-9);r.gy=first||r.gy===undefined?y:r.gy+(y-r.gy)*E(14);r.g.position.set(x,r.gy+(r.sit?0:.004),z);r.g.rotation.y=r.yaw;pose(r,t+(first?3:0));return near}
  return{tick,F,all,get made(){return made},WHO}}
