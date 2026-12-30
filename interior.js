// Two rooms seen in public video tours: the badminton hall and the New Gallery lecture hall.
import * as T from 'three';import {Geo,frame,hex} from './build.js';
export function interiors(scene,bm,glm,sign){const out={},em=new T.MeshBasicMaterial({color:new T.Color(5,4.8,4.4)}),wn=new T.MeshBasicMaterial({color:new T.Color(4.2,3.6,2.8)});
  const mk=(n,lum,env)=>{const g=new T.Group();g.visible=false;g.userData={lum,env};scene.add(g);return out[n]=g};const plane=(g,m,x,y,z,w,d,rx,ry=0)=>{const p=new T.Mesh(new T.PlaneGeometry(w,d),m);p.position.set(x,y,z);p.rotation.set(rx,ry,0);g.add(p)};
  const add=(g,geo,cast)=>{for(let i=0;i<geo.k.length;i++)if(geo.k[i]===0||geo.k[i]===5)geo.k[i]=7;const m=geo.mesh(bm);m.castShadow=cast;g.add(m)};
  {// badminton hall, 46 x 30 m
    const g=mk('hall',[2.6,2.6,2.35],.9),X=5000,sh=new Geo(),o=new Geo(),F=frame(X-23,0,X+23,0),gr=hex('#5fae8e'),g2=hex('#3f8a6d'),wd=hex('#b98a55');
    for(let i=0;i<46;i++)for(let j=0;j<15;j++){const k=.82+((i*37+j*61)%17)/17*.3;sh.quad([X-23+i,0,j*2-15],[X-22+i,0,j*2-15],[X-22+i,0,j*2-13],[X-23+i,0,j*2-13],[0,1,0],wd.map(c=>c*k*.8),6.5>7?0:5)}
    sh.box(F,0,46,0,11,-15.4,-15,gr);sh.box(F,0,46,0,11,15,15.4,gr);sh.box(F,-.4,0,0,11,-15,15,gr);sh.box(F,46,46.4,0,11,-15,15,gr);sh.box(F,0,46,0,1.4,-15,-14.95,g2);sh.box(F,46-.05,46,0,1.4,-15,15,g2);
    for(let i=0;i<8;i++){sh.box(F,3+i*5.6,3.7+i*5.6,0,11,-15,-14.6,g2);sh.box(F,3+i*5.6,3.7+i*5.6,0,11,14.6,15,g2)}
    for(let i=0;i<8;i++)for(const[z,ry]of[[14.93,0],[-14.93,Math.PI]])if(z>0||i>3)plane(g,wn,X-20.3+i*5.6,2.6,z*1,2.4,2.6,0,ry?0:Math.PI);
    for(let i=0;i<10;i++){const x=i*5+.5;o.box(F,x-.06,x+.06,10.2,10.35,-15,15,[.2,.21,.22],4);for(let j=0;j<20;j++){const a=-15+j*1.5;o.box(F,x-.04,x+.04,10.3,11.6,a,a+.07,[.22,.23,.24],4)}o.box(F,x-.06,x+.06,11.55,11.7,-15,15,[.2,.21,.22],4)}sh.box(F,0,46,12.2,12.4,-15,15,[.13,.135,.14],7);const cl=new T.PointLight(0xfff1dc,260,60,1.7);cl.position.set(X,8.6,0);g.add(cl);
    for(let i=0;i<6;i++)for(let j=0;j<3;j++)plane(g,em,X-19+i*7.6,10.1,-10+j*10,1.5,.7,Math.PI/2);
    const ln=(a,b,c,d)=>o.box(F,a,b,.012,.02,c,d,[.85,.85,.8],5);for(const q of[7,27]){for(const z of[-3.05,-2.59,0,2.55,3.01])ln(q,q+13.4,z,z+.04);for(const x of[0,.76,4.7,8.66,12.6,13.36])ln(q+x,q+x+.04,-3.05,3.05);
      for(const z of[-3.2,3.2])o.box(F,q+6.65,q+6.75,0,1.55,z-.04,z+.04,[.12,.12,.13],6);for(let k=0;k<9;k++)o.box(F,q+6.69,q+6.71,.78+k*.09,.795+k*.09,-3.2,3.2,[.05,.05,.05]);for(let k=0;k<54;k++)o.box(F,q+6.69,q+6.71,.78,1.52,-3.2+k*.12,-3.19+k*.12,[.05,.05,.05]);o.box(F,q+6.68,q+6.72,1.49,1.55,-3.2,3.2,[.9,.9,.88])}
    for(let s=0;s<7;s++){const c=s<3?hex('#2c5fa8'):hex('#c98a5c');o.box(F,2,38,s*.42,s*.42+.42,-14.6,-9.4-(-s*-.72),c)} // stepped seating
    for(const[x,z]of[[10,8],[17,9],[24,8],[31,9],[38,8]]){const b=hex('#1f4fa3');o.box(F,x,x+2.74,.72,.77,z,z+1.52,b,5);o.box(F,x+1.36,x+1.38,.77,.92,z-.1,z+1.62,[.85,.85,.85]);for(const[a,d]of[[.2,.15],[2.5,.15],[.2,1.35],[2.5,1.35]])o.box(F,x+a,x+a+.05,0,.72,z+d,z+d+.05,[.1,.1,.1])}
    for(const x of[13.7,33.7]){const b=hex('#2a4f86');for(const[a,d]of[[0,4.2],[.7,4.2],[0,5],[.7,5]])o.box(F,x+a-.35,x+a-.3,0,1.6,d,d+.05,b);o.box(F,x-.4,x+.45,1.55,1.62,4.15,5.05,b);o.box(F,x-.4,x+.45,1.62,2.3,5,5.06,b)}
    add(g,sh,false);add(g,o,true)}
  {// lecture hall with curved panelled wall, 26 m across
    const g=mk('lect',[2.2,2.05,1.8],.9),X=6000,sh=new Geo(),o=new Geo(),R=14,wd=hex('#7a3a1f'),n=44;const P=(a,r,y)=>[X+Math.cos(a)*r,y,Math.sin(a)*r];
    for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,m=(a+b)/2,N=[-Math.cos(m),0,-Math.sin(m)],k=.85+((i*7)%5)*.06;sh.quad(P(a,R,-1),P(b,R,-1),P(b,R,5.2),P(a,R,5.2),N,wd.map(c=>c*k),5);sh.quad(P(a,R,5.2),P(b,R,5.2),P(b,R,6.4),P(a,R,6.4),N,hex('#e4ddd0'),5);sh.tri(P(a,R,6.4),P(b,R,6.4),[X,7,0],[0,-1,0],hex('#dfdbd2'),5);o.quad(P(a,R-.05,.0),P(b,R-.05,.0),P(b,R-.05,.12),P(a,R-.05,.12),N,[.1,.05,.03],5);
      if(i%4===1&&Math.sin(m)>-.6){const q=new T.Mesh(new T.PlaneGeometry(1.9,2.7),wn);const p=P(m,R-.12,3);q.position.set(...p);q.lookAt(X,3,0);g.add(q)}}
    for(let s=0;s<8;s++){const r0=4+s*1.25,y=s*.32,a0=.12,a1=Math.PI-.12,m=30;for(let i=0;i<m;i++){const a=a0+(a1-a0)*i/m,b=a0+(a1-a0)*(i+1)/m,c=(a+b)/2;const fl=hex('#9aa29a');sh.quad(P(a,r0,y),P(b,r0,y),P(b,r0+1.26,y),P(a,r0+1.26,y),[0,1,0],fl,5);sh.quad(P(a,r0,y-.32),P(b,r0,y-.32),P(b,r0,y),P(a,r0,y),[-Math.cos(c),0,-Math.sin(c)],fl,5)}
      const k=Math.floor(r0*2.7/2.1);for(let i=0;i<k;i++){if(k>6&&(i===(k>>2)||i===k-1-(k>>2)))continue;const a=a0+.08+(a1-a0-.16)*(i+.5)/k,t=[-Math.sin(a),Math.cos(a)],p=P(a,r0+.35,0),F=frame(p[0]-t[0]*.85,p[2]-t[1]*.85,p[0]+t[0]*.85,p[2]+t[1]*.85),b=hex('#263f9a');const sg=F.N[0]*Math.cos(a)+F.N[2]*Math.sin(a)>0?1:-1,D=(u,v)=>sg>0?[u,v]:[-v,-u];
        o.box(F,0,1.7,y+.72,y+.76,...D(0,.42),hex('#c9c6b8'),5);o.box(F,0,1.7,y+.2,y+.74,...D(-.03,0),b,5);for(const u of[.02,1.64])o.box(F,u,u+.04,y,y+.72,...D(0,.4),[.25,.26,.27],5);const c=(i+s)%4===0?hex('#b3261e'):hex('#c98f4a');o.box(F,.05,1.65,y+.42,y+.46,...D(.55,.9),c,5);o.box(F,.05,1.65,y+.55,y+.92,...D(.88,.92),c,5);for(const u of[.2,1.45])o.box(F,u,u+.04,y,y+.44,...D(.7,.74),[.2,.2,.2],5)}}
    sh.quad([X-14,0,-14],[X+14,0,-14],[X+14,0,5],[X-14,0,5],[0,1,0],hex('#98a098'),5);const B=frame(X+4,-12.6,X-4,-12.6);o.box(B,0,8,1.2,3.9,-.1,0,hex('#e9ebe8'),5);o.box(B,-.08,8.08,1.1,1.2,-.1,.12,[.3,.3,.3]);const D=frame(X+5,-9,X+3.4,-9);o.box(D,0,1.6,0,1.1,-.35,.35,hex('#8c5a2e'),5);
    for(let i=0;i<7;i++){const a=i*2.4,r=2+i*1.3,x=X+Math.cos(a)*r,z=Math.sin(a)*r;const F=frame(x-.04,z,x+.04,z);o.box(F,0,.08,5.3,6.8,-.04,.04,[.8,.8,.78]);for(let b=0;b<3;b++){const t=b*2.094+i,Q=frame(x,z,x+Math.cos(t),z+Math.sin(t));o.box(Q,.1,.72,5.28,5.3,-.07,.07,[.75,.74,.7])}}
    const cl=new T.PointLight(0xffe9cc,55,40,1.5);cl.position.set(X,4.6,0);g.add(cl);for(let i=0;i<5;i++)plane(g,em,X-6+i*3,6.3,i%2*5-1,1.2,.25,Math.PI/2);add(g,sh,false);add(g,o,true)}
  return out}
