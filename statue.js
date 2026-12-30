// Dr. A.P.J. Abdul Kalam in front of the library: sculpted as a smooth volume (long parted hair, closed-neck suit,
// hands clasped in front) and turned into one fine mesh. Proportions follow public footage of the real statue.
// Units are metres for a figure 1.74 m tall that looks along +z.
const {abs,min,max,sqrt,sin,exp,hypot}=Math,cl=(x,a,b)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const sm=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25},sx=(a,b,k)=>-sm(-a,-b,k);
const ga=t=>exp(-t*t),ell=(x,y,z,a,b,c)=>{const p=x/a,q=y/b,r=z/c,k0=sqrt(p*p+q*q+r*r),k1=sqrt(p*p/a/a+q*q/b/b+r*r/c/c);return k1<1e-6?-min(a,b,c):k0*(k0-1)/k1};
const cone=(x,y,z,A,B,ra,rb)=>{const ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],px=x-A[0],py=y-A[1],pz=z-A[2],t=cl((px*ux+py*uy+pz*uz)/(ux*ux+uy*uy+uz*uz),0,1);return sqrt((px-ux*t)**2+(py-uy*t)**2+(pz-uz*t)**2)-(ra+(rb-ra)*t)};
// irregular cloth creases: warped, patchy and never evenly spaced
const fold=(x,y,z,q)=>{const m=ss(-.25,.85,sin(y*19+x*23+q*2.1)+.7*sin(z*31-y*11+q)),a=sin(y*41+2.6*sin(x*29+q*1.3)+2.1*sin(y*13+q*2)+1.7*sin(z*25+y*7)),b=sin(y*83-x*37+1.9*sin(z*41+q)+1.4*sin(y*29));return m*(a>0?a*a*(3-2*a):-a*a*.6)+.28*b*(1-m*.5)};
const lerpT=(T,y)=>{let i=0;while(i<T.length-2&&y>T[i+1][0])i++;const a=T[i],b=T[i+1],u=cl((y-a[0])/(b[0]-a[0]),0,1),v=u*u*(3-2*u)*.5+u*.5;return a.map((q,k)=>q+(b[k]-q)*v)};
const JK=[[.74,.212,.158,.004],[.85,.202,.152,.008],[.98,.194,.150,.012],[1.10,.190,.141,.010],[1.22,.198,.133,.004],[1.32,.203,.121,-.005],[1.40,.168,.098,-.012],[1.46,.088,.072,-.012],[1.52,.06,.06,-.01]];
function body(x,y,z){let d=1e9;const X=abs(x),s=x<0?-1:1,f=s>0?.045:0;
  if(y<.98){const kn=[.114,.49,.018+f],an=[.120,.075,-.004+f];let l=min(cone(X,y,z,[.094,.90,-.008],kn,.099,.079),cone(X,y,z,kn,an,.079,.071));
    // cloth: soft creases behind the knee and where the trousers settle on the shoes, plus a pressed front line
    const w=ss(.27,.08,y)*1.0+ga((y-.50)/.085)*.55+ga((y-.82)/.06)*.25+.10;l-=.0056*w*fold(x,y,z,s*1.7);l-=.0022*sin(X*55+z*38+y*3)*ss(.62,.30,y);l-=.004*ga((X-.114)/.012)*ss(.01,.05,z-f);
    l=sx(l,.052-y,.012);d=l;
    const a=s>0?.36:.20,c=Math.cos(a),n=sin(a),qx=(X-.120)*c-(z-f-.02)*n,qz=(X-.120)*n+(z-f-.02)*c;let sh=sm(ell(qx,y-.040,qz-.055,.047,.044,.125),ell(qx,y-.055,qz+.03,.043,.052,.058),.03);sh=min(sh,max(ell(qx,y-.012,qz-.045,.053,.05,.137),y-.020));sh=max(sh,-y);d=min(d,sh)}
  if(y>.70){const[,a,b,cz]=lerpT(JK,y),p=x/a,q=(z-cz)/b;let j=((p**4+q**4+1.35*p*p*q*q)**.25*.45+sqrt(p*p+q*q)*.55-1)*min(a,b)*.93;
    const fr=z>0?1:0;j-=.0042*fold(X*.7,y*.8,z,s*.6)*ss(.05,.15,X)*(.35+.65*ga((y-1.04)/.13))+.0016*sin(X*52+y*26+1.2*sin(y*31))*ga((y-1.30)/.07);
    j+=.007*ga((x-.006)/.0055)*fr*ss(1.47,1.43,y);j-=.0035*ss(.006,.014,x)*ss(.05,.02,x)*fr;
    // chest pocket with flap, and side pockets
    if(fr){const u=x-.098,v=y-1.235;if(abs(u)<.05&&v<.03&&v>-.12){j-=.0045*ss(.043,.036,abs(u))*ss(-.030,-.022,v)*ss(.012,.006,v);j-=.0022*ss(.043,.037,abs(u))*ss(-.105,-.095,v)*ss(.0,-.02,v)}const v2=y-.905;if(abs(X-.115)<.06)j-=.0045*ss(.052,.045,abs(X-.115))*ss(-.028,-.020,v2)*ss(.012,.006,v2)}
    j=sx(j,.742-y,.012);
    for(const Y of[1.385,1.28,1.175,1.07,.86])j=sm(j,hypot(x-.018,y-Y,z-(lerpT(JK,Y)[2]+lerpT(JK,Y)[3]-.001))-.0105,.004);
    const el=[.272,1.085,-.042],wr=[.086,.968,.158];let m=min(cone(X,y,z,[.186,1.352,-.012],el,.070,.059),cone(X,y,z,el,wr,.059,.047));
    m-=.0062*fold(X*1.1,y*1.05,z*1.2,s*2.3)*(ga((y-1.10)/.085)+.22);j=sm(j,m,.028);
    // raised collar, open at the throat
    const r=hypot(x,(z+.004)*1.04),col=max(abs(r-.068-(1.46-y)*.10)-.0065,abs(y-1.462)-.026,z>0?.009-X:-1);j=sm(j,col,.006);d=sm(d,j,.004)}
  return d}
function hands(x,y,z){let d=1e9;const k=.012,add=(a,b,r,q)=>{d=d>1e8?cone(x,y,z,a,b,r,q):sm(d,cone(x,y,z,a,b,r,q),k*.55)};
  add([.108,.985,.128],[.066,.962,.176],.030,.031);d=sm(d,ell(x-.034,y-.955,z-.194,.046,.036,.021),k);
  for(let i=0;i<4;i++){const Y=.979-i*.0168;add([.004,Y,.207],[-.032,Y-.004,.210],.0112,.0104);add([-.032,Y-.004,.210],[-.060,Y-.009,.193],.0104,.0090)}
  add([.058,.982,.190],[.016,.996,.206],.0125,.0105);let e=d;d=1e9;
  add([-.108,.985,.128],[-.070,.958,.170],.030,.031);d=sm(d,ell(x+.036,y-.946,z-.180,.046,.036,.020),k);
  for(let i=0;i<4;i++){const Y=.955-i*.0155;add([-.004,Y-.006,.187],[.036,Y-.012,.196],.0106,.0098);add([.036,Y-.012,.196],[.058,Y-.013,.180],.0098,.0086)}
  add([-.060,.978,.182],[-.020,.990,.203],.0125,.0105);return min(e,d)}
const OP=[[1.44,.050],[1.50,.054],[1.56,.0595],[1.615,.059],[1.655,.048],[1.685,.026],[1.703,.004],[1.72,-.02]];
function head(x,y,z){const X=abs(x);
  let d=sm(ell(x,y-1.637,z+.010,.077,.092,.096),ell(x,y-1.574,z-.018,.061,.093,.073),.03);d=sm(d,ell(x,y-1.516,z-.036,.041,.031,.042),.03);d=sm(d,ell(X-.036,y-1.566,z-.060,.024,.021,.024),.022);d=sm(d,cone(x,y,z,[0,1.40,-.012],[0,1.54,-.006],.060,.054),.018);
  d=sx(d,-ell(X-.031,y-1.596,z-.098,.021,.0135,.019),.014);d=sm(d,cone(X,y,z,[.012,1.6135,.0885],[.047,1.6125,.069],.0078,.0058),.012);
  d=min(d,hypot(X-.0305,y-1.5945,z-.0705)-.0158);d=min(d,max(hypot(X-.0305,y-1.5955,z-.0700)-.0182,1.5985-y-.05*(z-.08)));d=min(d,max(hypot(X-.0305,y-1.5935,z-.0700)-.0176,y-1.5885));
  d=sm(d,cone(x,y,z,[0,1.606,.086],[0,1.566,.107],.0075,.0125),.012);d=sm(d,ell(x,y-1.5595,z-.1055,.0165,.0115,.0145),.008);d=sm(d,ell(X-.0155,y-1.5575,z-.0955,.0095,.0085,.0105),.006);d=sx(d,-ell(X-.0085,y-1.5495,z-.103,.0045,.004,.007),.004);
  d=sx(d,-cone(X,y,z,[.0235,1.556,.0955],[.0385,1.527,.0760],.0022,.0026),.011);
  // the familiar gentle smile
  const c=X*X*7.5;d=sm(d,ell(x,y-1.5345-c,z-.0845+X*X*11,.0285,.0058,.0095),.006);d=sm(d,ell(x,y-1.5215-c*.9,z-.0830+X*X*11,.0215,.0068,.0100),.006);d=sx(d,-max(ell(x,y-1.5285-c,z-.0940+X*X*11,.0275,.0021,.0110),X-.029),.004);
  d=sm(d,ell(x,y-1.4985,z-.0685,.021,.0155,.0165),.014);d+=.0011*sin(y*430+cl(X*40,0,3))*ss(1.625,1.64,y)*ss(1.69,1.67,y)*ss(.05,.03,X);
  // hair: parted in the middle, falling over the ears to the jaw and turning in at the ends
  if(y>1.44){const t=z>.02?ss(.030,.070,z):0,w=lerpT(OP,y)[1],o=X-w,u=o*t+(z+.25*(y-1.6))*(1-t);
    let h=sm(ell(x,y-1.633,z+.016,.1035,.112,.110),ell(X-.066,y-1.563,z+.004,.043,.086,.074),.03);h=sm(h,ell(x,y-1.555,z+.060,.084,.088,.058),.03);
    h+=.0040*sin(y*42+u*75+(x<0?1.3:0))+.0021*sin(u*470+2.2*sin(y*21)+(x<0?2:0))+.0015*sin(u*760+1.6*sin(y*33)+y*14)+.0045*ga((x-.002)/.004)*ss(1.67,1.70,y)*ss(-.08,-.03,z);
    h=sx(h,1.482+.006*sin(u*210)+.02*t-y,.012);h=sx(h,-max(o,.022-z),.010);d=min(d,h)}
  return d}
function net(f,lo,hi,s,out){const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/s)+1),[A,B,C]=n,V=new Float32Array(A*B*C),q=6;
  for(let k=0;k<C;k+=q)for(let j=0;j<B;j+=q)for(let i=0;i<A;i+=q){const m=f(lo[0]+(i+2.5)*s,lo[1]+(j+2.5)*s,lo[2]+(k+2.5)*s),skip=abs(m)>s*q*1.35+.012;for(let c=k;c<min(C,k+q);c++)for(let b=j;b<min(B,j+q);b++)for(let a=i;a<min(A,i+q);a++)V[a+A*(b+B*c)]=skip?m:f(lo[0]+a*s,lo[1]+b*s,lo[2]+c*s)}
  const id=new Int32Array(A*B*C).fill(-1),{P,N,K,I}=out;const e=s*.5;
  for(let k=0;k<C-1;k++)for(let j=0;j<B-1;j++)for(let i=0;i<A-1;i++){const o=i+A*(j+B*k);let c=0,x=0,y=0,z=0,neg=0;const v=[];for(let m=0;m<8;m++){const g=V[o+(m&1)+A*((m>>1&1)+B*(m>>2))];v.push(g);if(g<0)neg++}if(!neg||neg===8)continue;
    for(let a=0;a<8;a++)for(const b of[1,2,4])if(!(a&b)&&(v[a]<0)!==(v[a|b]<0)){const t=v[a]/(v[a]-v[a|b]);x+=(a&1)+(b===1?t:0);y+=(a>>1&1)+(b===2?t:0);z+=(a>>2)+(b===4?t:0);c++}
    x=lo[0]+(i+x/c)*s;y=lo[1]+(j+y/c)*s;z=lo[2]+(k+z/c)*s;let gx=f(x+e,y,z)-f(x-e,y,z),gy=f(x,y+e,z)-f(x,y-e,z),gz=f(x,y,z+e)-f(x,y,z-e);const l=hypot(gx,gy,gz)||1;gx/=l;gy/=l;gz/=l;id[o]=P.length/3;P.push(x,y,z);N.push(gx,gy,gz);
    // hollows stay dark, raised edges are rubbed bright, dust settles on what faces the sky
    const h=s<.005?.010:.022,ao=cl(f(x+gx*h,y+gy*h,z+gz*h)/h,0,1),in_=cl(-f(x-gx*h*.7,y-gy*h*.7,z-gz*h*.7)/(h*.7),0,1),b=(.30+.70*ao)*(1.22-.22*in_)*(.93+.07*sin(x*31+y*17)*sin(y*23+z*29)),du=max(0,gy)*.35+(y>.74?.18:0);K.push((.60*(1-du)+.60*du)*b,(.335*(1-du)+.45*du)*b,(.170*(1-du)+.32*du)*b)}
  const Q=(a,b,c,d,fl)=>{if(min(a,b,c,d)<0)return;fl?I.push(a,c,b,a,d,c):I.push(a,b,c,a,c,d)};
  for(let k=1;k<C-1;k++)for(let j=1;j<B-1;j++)for(let i=1;i<A-1;i++){const o=i+A*(j+B*k),g=V[o]<0;if(g!==V[o+1]<0)Q(id[o],id[o-A],id[o-A-A*B],id[o-A*B],!g);if(g!==V[o+A]<0)Q(id[o],id[o-A*B],id[o-1-A*B],id[o-1],!g);if(g!==V[o+A*B]<0)Q(id[o],id[o-1],id[o-1-A],id[o-A],!g)}}
export function statue(T){const o={P:[],N:[],K:[],I:[]};net(body,[-.36,-.02,-.22],[.36,1.52,.26],.0085,o);net(hands,[-.15,.86,.08],[.15,1.03,.24],.0042,o);net(head,[-.135,1.41,-.155],[.135,1.765,.135],.0036,o);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(o.P),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(o.N),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(o.K),3));g.setIndex(o.I);return g}
