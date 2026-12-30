// Corrections made from public campus vlogs and drone clips: Hostel 8 front pavilions, dining halls, stair-tower roofs,
// guest-house garden, girls' hostel wall, brick shoulders on the stadium road.
import{hex,rnd,frame,cap,edges,facade,prism,ST}from'./build.js';
const J=(c,j=.05)=>{const k=1+(rnd()-.5)*2*j;return c.map(x=>x*k)};
const RED=hex('#a8533a');
const sides=(x0,z0,x1,z1)=>[frame(x0,z0,x1,z0),frame(x1,z0,x1,z1),frame(x1,z1,x0,z1),frame(x0,z1,x0,z0)];
// hipped roof on any rectangle; the ridge follows the long side
export function hip4(W,r,t,h,ov,c=RED,k=1){const[x0,z0,x1,z1]=[r[0]-ov,r[1]-ov,r[2]+ov,r[3]+ov],w=x1-x0,l=z1-z0,m=Math.min(w,l)/2,Y=t+h;
  const A=w>=l?[x0+m,Y,(z0+z1)/2]:[(x0+x1)/2,Y,z0+m],B=w>=l?[x1-m,Y,(z0+z1)/2]:[(x0+x1)/2,Y,z1-m],P=[[x0,t,z0],[x1,t,z0],[x1,t,z1],[x0,t,z1]];
  if(w>=l){W.quad(P[3],P[2],B,A,null,c,k);W.quad(P[1],P[0],A,B,null,c,k);W.tri(P[0],P[3],A,null,c,k);W.tri(P[2],P[1],B,null,c,k)}
  else{W.quad(P[2],P[1],A,B,null,c,k);W.quad(P[0],P[3],B,A,null,c,k);W.tri(P[1],P[0],A,null,c,k);W.tri(P[3],P[2],B,null,c,k)}
  for(const F of sides(x0,z0,x1,z1))W.box(F,0,F.L,t-.22,t+.03,-.1,.04,[.5,.45,.42]);cap(W,[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],[],t-.05,[.55,.52,.47],0,-1)}
// plain two-sided sheet roof, ridge along the long side
function gable(W,[x0,z0,x1,z1],t,h,c){const w=x1-x0>=z1-z0,A=w?[x0,t+h,(z0+z1)/2]:[(x0+x1)/2,t+h,z0],B=w?[x1,t+h,(z0+z1)/2]:[(x0+x1)/2,t+h,z1],P=[[x0,t,z0],[x1,t,z0],[x1,t,z1],[x0,t,z1]];
  if(w){W.quad(P[3],P[2],B,A,null,c,4);W.quad(P[1],P[0],A,B,null,c,4);W.tri(P[0],P[3],A,null,c,0);W.tri(P[2],P[1],B,null,c,0)}else{W.quad(P[2],P[1],A,B,null,c,4);W.quad(P[0],P[3],B,A,null,c,4);W.tri(P[1],P[0],A,null,c,0);W.tri(P[3],P[2],B,null,c,0)}}
const room=(W,G,r,y,fl,o)=>{for(const F of sides(...r))facade(W,G,F,y,fl,o)};
const FONT={N:'1000111001110011010110011100011000110001',I:'01110001000010000100001000010001110',T:'11111001000010000100001000010000100',S:'01111100001000001110000010000111110',L:'10000100001000010000100001000011111',C:'01110100011000010000100001000101110',H:'10001100011000111111100011000110001',A:'01110100011000111111100011000110001',R:'11110100011000111110101001001010001',W:'10001100011000110101101011101110001',E:'11111100001000011110100001000011111',O:'01110100011000110001100011000101110',M:'10001110111010110101100011000110001'};
FONT.N='10001110011010110011100011000110001';
export function vlogFixes(W,G,S,hy){
  const RS=[];for(const r of S.roads)for(let i=0;i<r.p.length-2;i+=2)RS.push([r.p[i],r.p[i+1],r.p[i+2],r.p[i+3],(r.w||5)/2]);
  const road=(x,z)=>{let m=1e9;for(const[a,b,c,d,w]of RS){if(Math.min(a,c)-20>x||Math.max(a,c)+20<x||Math.min(b,d)-20>z||Math.max(b,d)+20<z)continue;const l=(c-a)**2+(d-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/l));m=Math.min(m,Math.hypot(a+(c-a)*t-x,b+(d-b)*t-z)-w)}return m};
  // ---- Hostel 8: middle block, then pavilions stepping down to the canopy
  {const b=S.buildings.find(b=>b.s==='h8mid'),y=b.y+.35,o=ST.h8,p=b.p;hip4(W,[p[0],p[1],p[2],p[5]],y+4*3.3,5,1.1);room(W,G,[p[0],p[1],p[2],p[5]],y,4,o);
    const lo={...o,balc:0,altN:2};room(W,G,[-18.5,-326,-1.5,-301],y,3,lo);hip4(W,[-18.5,-326,-1.5,-301],y+9.9,4.2,1.2);
    room(W,G,[-1.5,-322,8.5,-305],y,2,lo);hip4(W,[-1.5,-322,8.5,-305],y+6.6,3.4,1.1);
    for(const Y of[3.3])for(const F of sides(-1.5,-324,11.5,-303)){const f=F.f;W.quad(f(-.7,y+Y-.3,1),f(F.L+.7,y+Y-.3,1),f(F.L,y+Y+.7,-.6),f(0,y+Y+.7,-.6),null,RED,1);W.quad(f(-.7,y+Y-.32,1),f(F.L+.7,y+Y-.32,1),f(F.L,y+Y-.32,-1),f(0,y+Y-.32,-1),[0,-1,0],o.trim)}
    for(const x of[13,17.7])for(const z of[-317.5,-309.5]){const F=frame(x-.3,z,x+.3,z);W.box(F,0,.6,y-1,y+3.5,-.3,.3,o.trim)}hip4(W,[12.7,-318,18.1,-309],y+3.5,1.9,1);
    // sloping red covered walks on both sides, guard house by the gate, where the satellite picture shows its red roof
    for(const[z0,z1]of[[-299.9,-296.9],[-331.6,-328.6]]){for(let x=-14.5;x<10.5;x+=4)for(const z of[z0+.2,z1-.2])W.box(frame(x,z,x+.18,z),0,.18,y-1,y+2.7,-.09,.09,[.45,.44,.42]);hip4(W,[-15.5,z0,10.5,z1],y+2.7,.9,.35)}
    {const g=[17.2,-338.2,22.6,-332.9];room(W,G,g,y,1,{wall:o.wall,trim:o.trim,bay:2.2,ww:1.1,fh:2.9});hip4(W,g,y+2.9,1.7,.8)}}
  // ---- Hostel 9: white sheet roofs over every block
  for(const[a,b,c,d]of[[-205,-423,-177,-409],[-208,-409,-196,-353],[-195,-355,-152,-343.5],[-164,-343.5,-152,-330.5],[-208,-316.5,-153,-304.5],[-217,-316.5,-205,-296],[-165,-304.5,-153,-292.6],[-165.5,-386,-119,-370.8],[-141,-347,-123,-312],[-142,-292,-127,-220],[-212.5,-282,-157.5,-269.5],[-213,-267.5,-199.5,-220],[-178,-234,-134.5,-220]]){const q=S.buildings.find(q=>q.s==='h9'&&q.f===4&&(()=>{let n=false;const p=q.p,x=(a+c)/2,z=(b+d)/2;for(let i=0,l=p.length,j=l-2;i<l;j=i,i+=2)if(p[i+1]>z!==p[j+1]>z&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])n=!n;return n})());if(q)gable(W,[a+.5,b+.5,c-.5,d-.5],q.y+.35+4*3.25+.32,1.5,hex('#dcd9d0'))}
  // ---- dining halls of Hostels 6 and 7: raised strip on the round roof
  for(const b of S.buildings){if(b.s!=='hall')continue;const[x,z,r]=b.c0,y=b.y+.35+4.3;prism(W,G,x,z,y,r*.56,26,1.25,{wall:hex('#d3c4a0'),top:hex('#7b766d')})}
  // ---- Aryabhatta and Hostel 8 style stair heads: cream boxes with pyramid tiles
  {const y=hy(-50,-110)+.35+4*3.1;for(const[x,z]of[[-72,-117],[-46,-113],[-30,-134],[-16,-134],[-29,-103],[-16,-74],[-52,-91]]){const r=[x-2.2,z-2.2,x+2.2,z+2.2];room(W,G,r,y,1,{wall:hex('#dcd9d0'),trim:hex('#cfcbc2'),bay:4.4,ww:.9,wh:.8,sill:1.2,fh:2.7});hip4(W,r,y+2.7,1.6,.75)}}
  // ---- guest house: gazebo and hedge letters on the bank facing the pond
  {const a=[669,-101],b=[590,-177],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[u[1],-u[0]];if(n[0]*-1+n[1]<0){n[0]*=-1;n[1]*=-1}
    const word=(s,t0,d0,c,col)=>{[...s].forEach((ch,k)=>{const g=FONT[ch];if(!g)return;for(let r=0;r<7;r++)for(let q=0;q<5;q++){if(g[r*5+q]!=='1')continue;const t=t0+(k*6+q)*c,d=d0+(6-r)*c,x=a[0]+u[0]*t+n[0]*d,z=a[1]+u[1]*t+n[1]*d;if(road(x,z)<.5)continue;const y=hy(x,z);for(let e=0;e<5;e++){const X=x+(rnd()-.5)*c*.6,Z=z+(rnd()-.5)*c*.6,h=.38+rnd()*.3,w=c*.36;const F=frame(X-w*u[0],Z-w*u[1],X+w*u[0],Z+w*u[1]);W.box(F,0,F.L,y-.2,y+h,-w,w,J(col,.35),2)}}})};
    word('NIT SILCHAR',8,2.6,.74,[.17,.045,.06]);word('WELCOME',63,2.6,.6,[.20,.24,.04]);
    const t=84,d=13,gx=a[0]+u[0]*t+n[0]*d,gz=a[1]+u[1]*t+n[1]*d,y=hy(gx,gz),P=(i,r,Y)=>[gx+Math.cos(i/8*6.2832)*r,y+Y,gz+Math.sin(i/8*6.2832)*r];prism(W,G,gx,gz,y-.6,3.4,8,.95,{wall:[.55,.52,.47],top:[.5,.47,.43]});
    for(let i=0;i<8;i++){const p=P(i,2.9,0);W.box(frame(p[0]-.09,p[2],p[0]+.09,p[2]),0,.18,y+.3,y+3,-.09,.09,[.75,.74,.7]);const q=hex('#2f7d63');W.quad(P(i+1,3.7,2.85),P(i,3.7,2.85),P(i,1.1,4.3),P(i+1,1.1,4.3),null,q,1);W.quad(P(i+1,1.35,4.4),P(i,1.35,4.4),P(i,.05,5.3),P(i+1,.05,5.3),null,q,1);W.quad(P(i+1,2.95,1),P(i,2.95,1),P(i,2.95,1.1),P(i+1,2.95,1.1),null,[.8,.8,.76])}}
  // ---- girls' hostel boundary: cream panels, maroon posts and coping, wire on angled brackets
  {const cr=hex('#d8cfae'),mr=hex('#5e2424'),run=(x0,z0,x1,z1)=>{const F=frame(x0,z0,x1,z1),n=Math.ceil(F.L/3);for(let i=0;i<n;i++){const a=F.L*i/n,b=F.L*(i+1)/n,p=F.f((a+b)/2,0,0);if(road(p[0],p[2])<1.4||(S.paths||[]).some(q=>{const l=(q[2]-q[0])**2+(q[3]-q[1])**2||1,t=Math.max(-.2,Math.min(1.1,((p[0]-q[0])*(q[2]-q[0])+(p[2]-q[1])*(q[3]-q[1]))/l));return Math.hypot(q[0]+(q[2]-q[0])*t-p[0],q[1]+(q[3]-q[1])*t-p[2])<2.9}))continue;const y=hy(p[0],p[2]);W.box(F,a,b,y-1,y+2.05,-.09,.09,J(cr,.05),8);W.box(F,a,b,y+2.05,y+2.25,-.16,.16,mr);W.box(F,a,b,y-1,y+.3,-.13,.13,mr);W.box(F,a-.2,a+.2,y-1,y+2.35,-.2,.2,mr);W.box(F,a-.025,a+.025,y+2.3,y+2.95,.0,.05,[.06,.06,.06]);for(const q of[2.55,2.75,2.92])W.box(F,a,b,y+q,y+q+.015,0,.015,[.12,.12,.12])}};
    run(77,112,170,112);run(170,112,170,158);run(77,156,77,112);run(62,34.6,184,34.6);run(184,34.6,183,112);run(183,112,170,112);}
  // ---- red and ochre brick shoulders, white edge lines on the road between the two grounds
  for(const r of S.roads){const p=r.p;for(let i=0;i<p.length-2;i+=2){const mx=(p[i]+p[i+2])/2,mz=(p[i+1]+p[i+3])/2;if(mx<-440||mx>-370||mz<-262||mz>14)continue;const L=Math.hypot(p[i+2]-p[i],p[i+3]-p[i+1]);if(L<.3)continue;const F=frame(p[i],p[i+1],p[i+2],p[i+3]),w=(r.w||5)/2,n=Math.max(1,Math.round(L/.24));
    for(const s of[-1,1])for(let k=0;k<n;k++){const u0=L*k/n,u1=L*(k+1)/n;for(let j=0;j<5;j++){const d0=s*(w+.15+j*.3),d1=s*(w+.15+(j+1)*.3),sh=0,q=F.f((u0+u1)/2,0,d0),y=hy(q[0],q[2])+.10,c=J((k+(j<3?j:4-j)*2)%8<3?hex('#8d7038'):hex('#7a4536'),.16);W.quad(F.f(u0+sh*0,y,d0),F.f(u1+sh*0,y,d0),F.f(u1,y,d1),F.f(u0,y,d1),[0,1,0],c,2)}}}}
}
