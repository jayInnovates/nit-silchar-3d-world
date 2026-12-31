// Exact map of everything solid at body height, on 25 cm squares, taken from the 3D shapes themselves (walls, pillars,
// fences, gates) plus every building outline. The bicycle, the walker and the cameras all ask this map.
export const CS=.25;const TN=64,TM=CS*TN,OFF=4096;
export function solidMap({S,hy,meshes,lo=.45,hi=2.05}){
  const T=new Map(),tk=(i,j)=>(i+OFF)*8192+(j+OFF);
  const mark=(i,j,v)=>{const a=i>>6,b=j>>6,k=tk(a,b);let t=T.get(k);if(!t)T.set(k,t=new Uint8Array(4096));t[(j&63)*64+(i&63)]|=v};
  const at=(x,z)=>{const i=Math.floor(x/CS),j=Math.floor(z/CS),t=T.get(tk(i>>6,j>>6));return t?t[(j&63)*64+(i&63)]:0};
  const line=(x0,z0,x1,z1,v)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(z1-z0))/(CS*.5)));for(let k=0;k<=n;k++)mark(Math.floor((x0+(x1-x0)*k/n)/CS),Math.floor((z0+(z1-z0)*k/n)/CS),v)};
  // even-odd fill of one or more rings [x,z,x,z,...]
  const fill=(rings,v)=>{let a=1e9,b=-1e9;for(const r of rings)for(let i=1;i<r.length;i+=2){a=Math.min(a,r[i]);b=Math.max(b,r[i])}
    for(let j=Math.floor(a/CS);j<=Math.floor(b/CS);j++){const z=(j+.5)*CS,X=[];for(const r of rings)for(let i=0,n=r.length;i<n;i+=2){const x0=r[i],z0=r[i+1],x1=r[(i+2)%n],z1=r[(i+3)%n];if(z0>z!==z1>z)X.push(x0+(x1-x0)*(z-z0)/(z1-z0))}X.sort((p,q)=>p-q);for(let k=0;k+1<X.length;k+=2)for(let i=Math.floor(X[k]/CS+.5);i<=Math.floor(X[k+1]/CS-.5);i++)mark(i,j,v)}};
  const cut=(P,y,s)=>{const o=[];for(let i=0,n=P.length;i<n;i++){const a=P[i],b=P[(i+1)%n],p=(a[1]-y)*s,q=(b[1]-y)*s;if(p>=0)o.push(a);if(p>=0!==q>=0){const t=p/(p-q);o.push([a[0]+(b[0]-a[0])*t,y,a[2]+(b[2]-a[2])*t])}}return o};
  let used=0;for(const m of meshes){const p=m.geometry.attributes.position.array,ix=m.geometry.index?.array,n=(ix?ix.length:p.length/3);m.updateMatrixWorld();const e=m.matrixWorld.elements,I=e[0]===1&&e[5]===1&&e[10]===1&&!e[12]&&!e[13]&&!e[14];
    const V=i=>{const k=(ix?ix[i]:i)*3,x=p[k],y=p[k+1],z=p[k+2];return I?[x,y,z]:[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]]};
    for(let i=0;i<n;i+=3){const a=V(i),b=V(i+1),c=V(i+2),y0=Math.min(a[1],b[1],c[1]),y1=Math.max(a[1],b[1],c[1]);if(y0>17)continue;const g=Math.max(hy((a[0]+b[0]+c[0])/3,(a[2]+b[2]+c[2])/3),.35);if(y1<g+lo||y0>g+hi)continue;
      let P=[a,b,c];if(y0<g+lo)P=cut(P,g+lo,1);if(y1>g+hi)P=cut(P,g+hi,-1);if(P.length<2)continue;used++;let A=0;for(let k=0;k<P.length;k++){const q=P[(k+1)%P.length];line(P[k][0],P[k][2],q[0],q[2],1);A+=P[k][0]*q[2]-q[0]*P[k][2]}if(Math.abs(A)>CS*CS*2)fill([P.flatMap(q=>[q[0],q[2]])],1)}}
  for(const b of S.buildings)fill([b.p,...b.h],2);for(const p of S.solid||[])fill([p],2);
  const clear=(i,j,v)=>{const t=T.get(tk(i>>6,j>>6));if(t)t[(j&63)*64+(i&63)]&=~v};
  return{at,mark,clear,fill,tiles:T,used}}
