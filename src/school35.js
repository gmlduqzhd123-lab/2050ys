import {T} from './art.js'
import {court43} from './court43.js'
import {gymInside43} from './hall43.js'
import {heart43,shade43,braces43,entryTrim43,canopy44,patina44,seesaw44} from './yard43.js'
import {Pen35} from './pen35.js'
import {at35,where35,right35,field35,campus35,ground35,level35,yard35,school35,halls35,wing35,pitch35,door35,place35,gatePath35,gate35,props35,goals35,places35,RISE,rise35,inFrame35 as inFrame} from './street35.js'
// 여수한려초등학교의 겉모습. 건물 윤곽과 운동장, 통로의 자리와 크기는 공개
// 지도를 따랐고 벽돌과 흰 띠, 처마, 지붕, 기둥의 모습은 실제 사진을 보고
// 그렸다. 뒷면과 창의 상태, 임시 구호소는 지어냈다. 충돌은 street35.js가 정한다.
const up=[0,1,0],white=0xe9e6da,steel=0x6c7678,ink=0x252b2d,green=0x3f7a5c
const noise=(a,b=0)=>{const n=Math.sin(a*127.1+b*311.7)*43758.5453;return n-Math.floor(n)}
const {gate}=places35,Y=level35,B=Y+RISE,FLOOR=3.3,TOP=FLOOR*4
const slots={},slotOf=name=>{if(slots[name]===undefined){const p=new Pen35(8);p.panel(0,0,0,0,1,1,name);slots[name]=p.tile[0]}return slots[name]}
export const from35=Math.floor((gate-36)/48)*48
const row=at35(from35).yaw,across=[Math.cos(row),Math.sin(row)]

// 땅. 운동장 안은 걷는 높이 그대로, 담장 밖은 조금 낮게 깐다.
const cols=[0,.6,1.4,2.4,3.4,4.6,6,8];while(cols.at(-1)<150)cols.push(cols.at(-1)+3);cols.push(162,180,205)
// 땅의 종류마다 색과 무늬가 다르다. 풀밭과 담장 밖은 흙 무늬를 함께 쓴다.
const front=gatePath35.road.at(gate35)
const soil=(name,f,c)=>{const v=c.map(n=>n*f);v.kind=name;return v}
function tone(x,z,earth,n=campus35(x,z)){
 const f=.88+.18*(noise(Math.floor(x/5),Math.floor(z/5))*.4+noise(Math.floor(x/1.7),Math.floor(z/1.7))*.6)
 if(n<-.05)return earth(x,z,0,3,gate)
 const [a,b]=inFrame(wing35,x,z),[u,v]=inFrame(pitch35,x,z)
 // 본관 뒤와 주차장, 통로 둘레는 포장이고 본관 앞은 뜰이다.
 if(b<-.5&&a>-50||a<-62&&v<-24)return n<1.6?[.44*f,.56*f,.3*f]:soil('wall',f,[.27,.275,.285])
 if(a>-36.6&&a<46&&b>1&&v<-28.2&&Math.abs(a-door35)>1.6)return [.36*f,.58*f,.25*f]
 if(Math.hypot(x-front.x,z-front.z)<7)return soil('wall',f,[.27,.275,.285])
 if(n<2.2)return [.44*f,.56*f,.3*f]
 if(u<-36.2||v<-28)return soil('wall',f,[.27,.275,.285])
 return soil('sand',f,[.92,.82,.64])
}
// 비탈은 걷는 높이와 어긋나지 않게 더 잘게 나눈다. 0이면 나누지 않는다.
const corners=(rows,i,k)=>[rows[i-1][k-1],rows[i-1][k],rows[i][k],rows[i][k-1]]
function steep(rows,i,k){
 const v=corners(rows,i,k),n=v.map(p=>p[3]);if(Math.max(...n)<-1)return 0
 const r=v.map(p=>p[4]),d=Math.max(...r)-Math.min(...r);return Math.min(...n)<4.1||d>.26?4:d>.012?2:0
}
const paint=(pen,slot,x,y,z,nx,ny,nz,t)=>{const v=pen.vertex(x,y,z,nx,ny,nz,x/5,z/5,t,1,slot);return [v,t.kind||'',t.kind?pen.vertex(x,y,z,nx,ny,nz,x/2.4,z/2.4,t,1,slotOf(t.kind)):v]}
const join=(pen,a,b,c)=>{const k=a[1]===b[1]&&b[1]===c[1]?2:0;pen.triangle(a[k],b[k],c[k])}
// 빛 방향은 네 모서리에서 이어받아 이웃 칸과 이음매가 없다.
// E는 네 변의 이웃 칸이 나뉜 수다. 이웃이 더 성기면 그 변은 이웃의 곧은 선을 따라 틈을 막는다.
const finer=(pen,slot,earth,low)=>(a,b,c,d,N,f,E)=>{
 const index=[],mix=(p,q,t)=>p+(q-p)*t,spot=(r,g)=>[mix(mix(a[0],b[0],g),mix(d[0],c[0],g),r),mix(mix(a[2],b[2],g),mix(d[2],c[2],g),r)]
 const seam=(i,k,y)=>{
  const row=i===0||i===N,m=Math.max(1,row?E[i?1:0]:k===0?E[2]:k===N?E[3]:N);if(m>=N)return y()
  const t=(row?k:i)/N,u=Math.min(m-1,Math.floor(t*m))/m,h=v=>{const [x,z]=row?spot(i/N,v):spot(v,k/N);return low(x,z,campus35(x,z))};return mix(h(u),h(u+1/m),(t-u)*m)
 }
 for(let i=0;i<=N;i++)for(let k=0;k<=N;k++){
  const [x,z]=spot(i/N,k/N),n=campus35(x,z),v=[0,1,2].map(j=>mix(mix(f[0][j],f[1][j],k/N),mix(f[3][j],f[2][j],k/N),i/N)),l=Math.hypot(...v)||1
  index.push(paint(pen,slot,x,seam(i,k,()=>low(x,z,n)),z,v[0]/l,v[1]/l,v[2]/l,tone(x,z,earth,n)))
 }
 for(let i=1;i<=N;i++)for(let k=1;k<=N;k++){const p=(i-1)*(N+1)+k-1,o=i*(N+1)+k;join(pen,index[p],index[p+1],index[o]);join(pen,index[p],index[o],index[o-1])}
}
// head와 tail은 이웃 조각과 빛 방향을 맞추려고 재기만 하고 그리지 않는 줄이다.
function* carpet(pen,rows,slot,earth,mesh,head=0,tail=0){
 const n=rows[0].length,index=[],face=[];let fine=0
 for(let i=0;i<rows.length;i++){
  for(let k=0;k<n;k++){
   const [x,y,z,c]=rows[i][k],p=rows[i][Math.max(0,k-1)],q=rows[i][Math.min(n-1,k+1)],m=rows[Math.max(0,i-1)][k],o=rows[Math.min(rows.length-1,i+1)][k]
   const ax=q[0]-p[0],ay=q[1]-p[1],az=q[2]-p[2],bx=o[0]-m[0],by=o[1]-m[1],bz=o[2]-m[2]
   let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;if(ny<0){nx=-nx;ny=-ny;nz=-nz}
   const l=Math.hypot(nx,ny,nz)||1;face.push([nx/l,ny/l,nz/l])
   index.push(paint(pen,slot,x,y,z,nx/l,ny/l,nz/l,tone(x,z,earth,c)))
  }
  if(i%2)yield
 }
 for(let i=1+head;i<rows.length-tail;i++){if(i%5===0)yield;for(let k=1;k<n;k++){
  const p=(i-1)*n+k-1,o=i*n+k,N=mesh?steep(rows,i,k):0
  if(N){const E=[[i-1,k],[i+1,k],[i,k-1],[i,k+1]].map(([a,b])=>a>0&&a<rows.length&&b>0&&b<n?Math.min(N,steep(rows,a,b)):N);mesh(...corners(rows,i,k),N,[face[p],face[p+1],face[o],face[o-1]],E);fine+=N*N;if(fine>32){fine=0;yield}continue}
  join(pen,index[p],index[p+1],index[o]);join(pen,index[p],index[o],index[o-1])
 }}
 yield
}
// 길과 운동장을 덧그리는 자리는 밑바닥을 살짝 낮춰 흙이 비치지 않게 한다.
const off=(l,x,z)=>{let n=99;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],[c,d]=l[i],ex=c-a,ez=d-b,t=Math.max(0,Math.min(1,((x-a)*ex+(z-b)*ez)/(ex*ex+ez*ez||1)));n=Math.min(n,Math.hypot(x-a-t*ex,z-b-t*ez))}return n}
const hidden=(x,z)=>{const [a,b]=inFrame(pitch35,x,z);return Math.abs(a)<pitch35.w-3&&Math.abs(b)<pitch35.h-3||off(school35.path,x,z)<2.4||school35.drives.some((l,i)=>off(l,x,z)<(i===2?1.3:1.7))}
const LANDS=4
function* land(pen,{earth,slot},part){
 const rows=[],low=(x,z,s,n=campus35(x,z))=>{const y=ground35(x,z);return n>-.05?y-(hidden(x,z)?.04:0):n>-3?y-.03-(s<from35?.12:0):y-(field35(x,z)>-.3?.42:.1)-(s<from35?.12:0)}
 const total=Math.ceil((gate+150-from35+10.5)/2.5)-1,r0=Math.round(total*part/LANDS),r1=Math.round(total*(part+1)/LANDS),head=part?1:0,tail=part<LANDS-1?1:0
 for(let i=r0-head;i<=r1+tail;i++){
  const s=from35-10.5+i*2.5
  const o=at35(s,(s<gate-32?7.9:s<gate+48?right35(s):8)-.15);rows.push(cols.map(u=>{const x=o.x+across[0]*u,z=o.z+across[1]*u;return [x,low(x,z,s),z,campus35(x,z),rise35(x,z)]}));yield
 }
 yield* carpet(pen,rows,slot,earth,finer(pen,slot,earth,(x,z,n)=>low(x,z,gate,n)),head,tail)
 if(part<LANDS-1)return
 // 막힌 길 끝 너머. 실제 길은 학교를 끼고 북쪽으로 이어진다.
 const beyond=[]
 for(let s=gate+43.1;s<gate+150;s+=7)beyond.push([-110,-80,-55,-38,-26,-18,-12,-7,-2,3,8.2].map(u=>{const p=at35(s,u);return [p.x,ground35(p.x,p.z)-.07,p.z,-9,0]}))
 yield* carpet(pen,beyond,slot,earth)
}
// 이어진 선을 따라 폭이 있는 길을 깐다. 꺾이는 자리는 양쪽을 맞물린다.
function* lane(pen,points,half,lift,color,name='',scale=3,asphalt=false,ends=half){
 const n=points.length,side=points.map((p,i)=>{
  const a=points[Math.max(0,i-1)],b=points[Math.min(n-1,i+1)],m=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=(b[0]-a[0])/m,z=(b[1]-a[1])/m
  const e=points[i-1]||a,k=Math.hypot(p[0]-e[0],p[1]-e[1]),t=k?Math.max(.55,((p[0]-e[0])*x+(p[1]-e[1])*z)/k):1,w=(i===n-1?ends:half)/t
  return [[p[0]+z*w,p[1]-x*w],[p[0]-z*w,p[1]+x*w]]
 })
 const Q=([x,z])=>[x,ground35(x,z)+lift,z];let along=0
 for(let i=1;i<n;i++){
  const [a,b]=side[i-1],[c,d]=side[i],l=Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]),mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
  // 담장 안쪽 비탈에서는 잘게 나눠 땅과 같은 모양으로 굽힌다.
  const cuts=[0];for(let g=0;g<l-.01;){const t=(g+1)/l,n=campus35(points[i-1][0]+(points[i][0]-points[i-1][0])*t,points[i-1][1]+(points[i][1]-points[i-1][1])*t),e=rise35(points[i-1][0]+(points[i][0]-points[i-1][0])*t,points[i-1][1]+(points[i][1]-points[i-1][1])*t,n);g=Math.min(l,g+(n>-2&&n<7||e>.004&&e<RISE-.004?1:4));if(l-g<.3)g=l;cuts.push(g/l)}
  for(let j=1;j<cuts.length;j++){
   const r=cuts[j-1],w=cuts[j],e=[mix(a,c,r),mix(b,d,r),mix(b,d,w),mix(a,c,w)],g=along+l*r,h=along+l*w,K=l*(w-r)<1.4&&campus35(...points[i])>-9?4:1
   for(let k=0;k<K;k++){
    const v=[mix(e[0],e[1],k/K),mix(e[0],e[1],(k+1)/K),mix(e[3],e[2],(k+1)/K),mix(e[3],e[2],k/K)].map(Q),x=(k/K*2-1)*half,y=((k+1)/K*2-1)*half
    pen.face(v,color,name,scale,null,asphalt?[[g/7,x/3],[g/7,y/3],[h/7,y/3],[h/7,x/3]]:[[(x+half)/scale,g/scale],[(y+half)/scale,g/scale],[(y+half)/scale,h/scale],[(x+half)/scale,h/scale]],up)
   }
  }
  along+=l;yield
 }
 // 꺾이는 자리와 갈라지는 자리는 둥글게 메운다.
 if(asphalt&&half<3)for(const [i,p] of points.entries()){
  if(campus35(...p)<half)continue // 정문 밖으로 넘치지 않게 한다.
  const o=points[i-1],q=points[i+1];if(o&&q){const a=Math.atan2(p[1]-o[1],p[0]-o[0])-Math.atan2(q[1]-p[1],q[0]-p[0]);if(Math.cos(a)>.985)continue}
  for(let k=0;k<10;k++){const e=t=>{const a=t*Math.PI/5;return [p[0]+Math.cos(a)*half,p[1]+Math.sin(a)*half]},v=[[...p],e(k+1),e(k),e(k)].map(([x,z])=>[x,ground35(x,z)+lift-.003,z]);pen.face(v,color,name,scale,null,v.map(([x,,z])=>[x/7,z/7]),up)}
 }
}
// 틀 o의 (a,b)에서 (c,d)까지 반듯한 바닥 조각.
function patch(pen,o,x0,z0,x1,z1,lift,color,name='',scale=3){
 const v=[[x0,z1],[x1,z1],[x1,z0],[x0,z0]].map(([a,b])=>{const p=place35(o,a,b);return [p.x,ground35(p.x,p.z)+lift,p.z]})
 pen.face(v,color,name,scale,null,[[x0/scale,-z1/scale],[x1/scale,-z1/scale],[x1/scale,-z0/scale],[x0/scale,-z0/scale]],up)
}
const lengthen=(points,a,b)=>{
 const q=points.map(p=>[...p]),grow=(p,o,k)=>{const n=Math.hypot(p[0]-o[0],p[1]-o[1])||1;return [p[0]+(p[0]-o[0])/n*k,p[1]+(p[1]-o[1])/n*k]}
 q[0]=grow(q[0],q[1],a);q[q.length-1]=grow(q.at(-1),q.at(-2),b);return q
}
// 둘레를 안쪽(양수)이나 바깥쪽(음수)으로 고르게 옮긴다.
function inset(ring,d){
 let area=0;ring.forEach(([a,b],i)=>{const [c,e]=ring[(i+1)%ring.length];area+=a*e-c*b});const k=area>0?1:-1
 return ring.map((p,i)=>{
  const o=ring[(i-1+ring.length)%ring.length],q=ring[(i+1)%ring.length],m=Math.hypot(p[0]-o[0],p[1]-o[1])||1,n=Math.hypot(q[0]-p[0],q[1]-p[1])||1
  const a=[-(p[1]-o[1])/m*k,(p[0]-o[0])/m*k],b=[-(q[1]-p[1])/n*k,(q[0]-p[0])/n*k],f=1+a[0]*b[0]+a[1]*b[1],t=f<.2?0:1/f
  return [p[0]+(a[0]+b[0])*d*t,p[1]+(a[1]+b[1])*d*t]
 })
}
function lawn(pen,ring,y,color,name,scale){
 for(const t of T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,-z)),[])){
  const v=t.map(i=>[ring[i][0],y,ring[i][1]]),n=(v[1][2]-v[0][2])*(v[2][0]-v[0][0])-(v[1][0]-v[0][0])*(v[2][2]-v[0][2]),[a,b,c]=n>0?v:[v[0],v[2],v[1]]
  pen.face([a,b,c,c],color,name,scale,null,[a,b,c,c].map(p=>[p[0]/scale,p[2]/scale]),up)
 }
}
const asphalt=[.185,.19,.2],crimson=[.36,.115,.09],turf=[.5,.72,.27]
// 비탈을 따라 굽는 네모 포장.
function* pave(pen,o,x0,z0,x1,z1,lift,color){
 const n=Math.ceil((x1-x0)/3),m=Math.ceil((z1-z0)/3)
 for(let i=0;i<n;i++){for(let j=0;j<m;j++){
  const a=x0+(x1-x0)*i/n,c=x0+(x1-x0)*(i+1)/n,b=z0+(z1-z0)*j/m,d=z0+(z1-z0)*(j+1)/m,v=[[a,d],[c,d],[c,b],[a,b]].map(([a,b])=>{const p=place35(o,a,b);return [p.x,ground35(p.x,p.z)+lift,p.z]})
  pen.face(v,color,'wall',3,null,v.map(p=>[p[0]/7,p[2]/7]),up)
 }if(i%4===3)yield}
}
function* paving({solid}){
 const P=pitch35,M=wing35,ring=school35.pitch.slice(0,-1),line=(a,b,c,d,w=.05,color=white)=>{const l=Math.hypot(c-a,d-b),yaw=Math.atan2(d-b,c-a),o={...place35(P,(a+c)/2,(b+d)/2),yaw:P.yaw+yaw};patch(solid,o,-l/2,-w,l/2,w,.03,color)}
 // 잔디 운동장과 그 둘레의 붉은 트랙.
 const inner=inset(ring,2.7);lawn(solid,inner,Y+.014,turf,'sand',1.7);yield
 for(const [i,p] of ring.entries()){const j=(i+1)%ring.length,v=[p,ring[j],inner[j],inner[i]].map(([x,z])=>[x,Y+.014,z]),n=(v[1][2]-v[0][2])*(v[2][0]-v[0][0])-(v[1][0]-v[0][0])*(v[2][2]-v[0][2]),q=n>0?v:[v[1],v[0],v[3],v[2]];solid.face(q,crimson,'wall',3,null,q.map(p=>[p[0]/3,p[2]/3]),up)}
 for(const d of [.12,1.4,2.62]){const l=inset(ring,d).map(([x,z])=>inFrame(P,x,z));for(const [i,p] of l.entries()){const q=l[(i+1)%l.length];line(...p,...q,.035)}yield}
 const [[x0],[x1]]=goals35,w0=x0+.0,w1=x1,h=13;line(w0,-h,w1,-h);line(w0,h,w1,h);line(w0,-h,w0,h);line(w1,-h,w1,h);line((w0+w1)/2,-h,(w0+w1)/2,h)
 for(let i=0;i<24;i++){const a=i*Math.PI/12,b=(i+1)*Math.PI/12,c=(w0+w1)/2;line(c+Math.cos(a)*4.5,Math.sin(a)*4.5,c+Math.cos(b)*4.5,Math.sin(b)*4.5)}
 // 놀이 기구 아래는 잔디가 닳아 흙이 드러났다.
 for(const [x,z,a,b] of [[22.9,-6.25,1.5,1.7],[28,2,1.6,3.4],[23.9,6.4,1.5,1.4],[28,11.4,3.6,1.1],[32.1,1,1.4,3.2],[24.3,11.6,2.3,2.4]]){const v=[...Array(10).keys()].map(i=>{const t=i*Math.PI/5,k=.82+.3*noise(i,x),p=place35(P,x+Math.cos(t)*a*k,z+Math.sin(t)*b*k);return [p.x,p.z]});lawn(solid,v,Y+.022,[.86,.74,.56],'sand',1.7)}
 yield
 // 스탠드 앞 직선 주로. 실제 지도에 있는 자리다.
 const [a,b]=school35.track.map(([x,z])=>inFrame(P,x,z)),z=(a[1]+b[1])/2
 for(let x=a[0];x<b[0]-.1;x+=9.2)patch(solid,P,x,z-2.1,Math.min(b[0],x+9.2),z+2.1,.02,crimson,'wall',3)
 for(let j=0;j<=4;j++)line(a[0],z-2+j,b[0],z-2+j,.035)
 for(const x of [a[0]+1.2,b[0]-1.2])line(x,z-2,x,z+2,.06)
 yield
 // 정문 앞 붉은 포장, 안쪽은 아스팔트다.
 const O=gatePath35.road,half=gatePath35.half,head=[]
 for(let t=5.9;t<gate35;t+=.7)head.push(t);head.push(gate35)
 for(let i=1;i<head.length;i++){const v=[[head[i-1],-half-.1],[head[i-1],half+.1],[head[i],half+.1],[head[i],-half-.1]].map(([t,u])=>{const p=O.at(t,u);return [p.x,ground35(p.x,p.z)-.012,p.z]});solid.face(v,[.5,.16,.1],'wall',2.4,null,v.map(p=>[p[0]/2.4,p[2]/2.4]),up)}
 const start=O.at(gate35);yield* lane(solid,lengthen([[start.x,start.z],...school35.path.filter(([x,z])=>O.probe35(x,z)>gate35+1&&campus35(x,z)>1)],0,1.6),2.7,.016,asphalt,'wall',3,true)
 yield* pave(solid,P,-79,-13.2,-54.2,-4.2,.011,asphalt);yield* pave(solid,P,-54.2,-13.2,-38.9,18.6,.012,asphalt)
 for(const [i,l] of school35.drives.entries())yield* lane(solid,lengthen(l,i===2?1.5:0,i===2?2.5:0),i===2?1.6:2.1,.018+i*.002,asphalt,'wall',3,true)
 // 주차선, 현관에서 내려오는 디딤돌.
 for(const x of [-43.6,-46.9])for(let i=0;i<=9;i++)line(x,-4.4+i*2.4,x+(x>-45?4.5:-4.4),-4.4+i*2.4)
 yield
 const mark=(o,a,b,c,d)=>{const p=place35(o,(a+c)/2,(b+d)/2);patch(solid,{...p,yaw:o.yaw},-(c-a)/2,-(d-b)/2,(c-a)/2,(d-b)/2,.03,white)}
 for(let i=0;i<=5;i++)mark(M,-42.6+i*2.5-.05,12.8,-42.6+i*2.5+.05,17.8);for(let i=0;i<=12;i++)for(let j=0;j<8;j++)mark(M,.95+i*2.6,-15.4+j*.6,1.05+i*2.6,-14.8+j*.6)
 patch(solid,M,door35-3.4,0,door35+3.4,2.9,.02,[1.25,1.35,1.5],'stone',2)
 // 현관의 보도블록과 그늘막 쪽의 마당. 바닥 굴곡에 맞춰 나눈다.
 for(let k=0;k<17;k++){
  const z=2.91+k*1.02
  patch(solid,M,door35-1.62,z,door35+1.62,z+1.02,.031,[2.55,1.62,1.02],'brick',2.04)
  for(const side of [-1,1])patch(solid,M,door35+side*1.69-.064,z,door35+side*1.69+.064,z+1.02,.032,[1.12,1.2,1.25],'stone',1.4)
 }
 for(let k=0;k<6;k++)patch(solid,M,-31.34,3.36+k*1.02,door35-1.75,4.38+k*1.02,.031,[2.47,1.62,1.11],'brick',2.04)
 patch(solid,P,a[0],z-2.98,b[0],z-2.13,.024,[.18,.57,.86],'wall',2.8)
 for(let k=0;k<5;k++)patch(solid,{...O.at(gate35-1.3),yaw:O.at(1).yaw},-2.9+k*1.3,-.35,-2.2+k*1.3,.35,.004,0xe0b64a)
 yield
}
// 담장. 길 쪽은 크림색 낮은 담 위에 흰 물결 창살, 옆은 초록 창살, 뒤쪽은 시멘트 담이다.
function* fences(pens){
 const {solid}=pens,O=gatePath35.road,mid=O.at(gate35),wide=gatePath35.half+1,[bx,bz]=school35.back
 for(const [i,[a,b]] of yard35.entries()){
  const [c,d]=yard35[(i+1)%yard35.length],n=Math.hypot(c-a,d-b),tx=(c-a)/n,tz=(d-b)/n,yaw=Math.atan2(tz,tx),w=where35((a+c)/2,(b+d)/2)
  // 정문과 뒷문 자리는 비운다.
  const gap=[[mid.x,mid.z,wide],[bx,bz,2.7]].map(([x,z,r])=>{const t=(x-a)*tx+(z-b)*tz,o=Math.abs((x-a)*tz-(z-b)*tx);return o<1.2&&t>-r&&t<n+r?[t-r,t+r]:null}).filter(Boolean)
  const back=w.u>24&&w.s>gate+30&&w.u<128,cuts=[0,n,...gap.flat().filter(t=>t>0&&t<n)].sort((p,q)=>p-q)
  for(let k=1;k<cuts.length;k++){
   const t0=cuts[k-1],t1=cuts[k];if(t1-t0<.05||gap.some(([p,q])=>(t0+t1)/2>p&&(t0+t1)/2<q))continue
   const m=Math.max(1,Math.round((t1-t0)/2.4)),l=(t1-t0)/m
   for(let j=0;j<m;j++){
    const t=t0+(j+.5)*l,x=a+tx*t,z=b+tz*t,y=ground35(x,z),lean=0,fancy=w.u<16&&w.s>gate
    solid.at(x,y,z,yaw,lean)
    if(back){solid.box(j%5===2?0xc3beaf:0xb9b5a7,0,.55,0,l+.02,2.3,.2,'wall',2.6,false,.75);solid.box(0x9d9a8f,0,1.74,0,l+.02,.1,.3)}
    else if(fancy){
     solid.box(0xf3dfa8,0,.0,0,l+.02,1.3,.3);solid.box(0xf7f1dc,0,.67,0,l+.02,.06,.36);solid.box(0x2f8a4f,-l/2,1.25,0,.09,1.2,.09);solid.tube(0x2f8a4f,-l/2,1.9,0,.07,.02,.12,6)
     for(const h of [.78,1.68])solid.box(0xf2f3ee,0,h,0,l,.05,.04)
     // 물결 모양 흰 판.
     const F=(a,b,d)=>solid.point(a,b,d),wave=t=>1.22+.26*Math.sin(t*Math.PI*2);for(let q=0;q<10;q++)for(const e of [0,-.3,.3])for(const d of [-.012,.012]){const u=(q/10-.5)*l,m=((q+1)/10-.5)*l,y0=wave(q/10)+e*.8,y1=wave((q+1)/10)+e*.8,v=[F(u,y0-.03,d),F(m,y1-.03,d),F(m,y1+.03,d),F(u,y0+.03,d)];solid.face(d>0?v:[v[1],v[0],v[3],v[2]],0xf2f3ee)}
     for(let q=1;q<8;q++)solid.box(0xf2f3ee,(q/8-.5)*l,1.23,0,.025,.9,.02)
    }else{
     solid.box(0xf3dfa8,0,-.02,0,l+.02,1.1,.24);solid.box(0xc3c0b4,0,.56,0,l+.02,.07,.32)
     for(const h of [.72,1.62])solid.box(green,0,h,0,l,.05,.04);solid.box(green,-l/2,1.12,0,.08,1.16,.08)
     const bars=Math.round(l/.3);for(let q=1;q<bars;q++){const u=(q/bars-.5)*l,F=(p,g,e)=>solid.point(p,g,e);for(const e of [-.018,.018]){const v=[F(u-.022,.6,e),F(u+.022,.6,e),F(u+.022,1.74,e),F(u-.022,1.74,e)];solid.face(e>0?v:[v[1],v[0],v[3],v[2]],green)}}
    }
    if(j%8===7)yield
   }
  }
 }
 // 문수1길 쪽 뒷문은 닫혀 있다.
 const near=yard35.map(([a,b],i)=>{const [c,d]=yard35[(i+1)%yard35.length],n=Math.hypot(c-a,d-b);return {o:Math.abs((bx-a)*(d-b)/n-(bz-b)*(c-a)/n)+(((bx-a)*(c-a)+(bz-b)*(d-b))/n<-.5||((bx-a)*(c-a)+(bz-b)*(d-b))/n>n?99:0),yaw:Math.atan2(d-b,c-a)}}).reduce((m,q)=>q.o<m.o?q:m)
 solid.at(bx,ground35(bx,bz),bz,near.yaw)
 for(const d of [-1,1]){solid.box(0xb9b5a7,d*2.75,.9,0,.4,2.3,.4,'wall');for(let q=0;q<=8;q++)solid.box(green,d*(.08+q*.3),.95,0,.05,1.7,.05);for(const h of [.15,.95,1.78])solid.box(green,d*1.28,h,0,2.45,.07,.06)}
 solid.box(0xc4c6c0,0,1,.05,.3,.16,.12,'metal');yield
}

// 건물 한 변을 바깥에서 보는 자리로 옮긴다. 오른쪽이 x+, 바깥이 z+다.
const edges=ring=>{
 let area=0;ring.forEach(([a,b],i)=>{const [c,d]=ring[(i+1)%ring.length];area+=a*d-c*b})
 return ring.map((p,i)=>{const q=ring[(i+1)%ring.length],[a,b]=area>0?[q,p]:[p,q],n=Math.hypot(b[0]-a[0],b[1]-a[1]);return {a,b,n,x:(a[0]+b[0])/2,z:(a[1]+b[1])/2,yaw:Math.atan2(b[1]-a[1],b[0]-a[0])}})
}
function lid(pen,ring,y,color,name='stone',scale=4){lawn(pen,ring,y,color,name,scale)}
const cream=0xf1ecdd,glassy=[0x9cc3d2,0xb4d3dc,0x8bb4c6,0xa8ccd8],red=[1.5,.26,.24],brick=[2.08,1.15,.85]
// 창 한 칸. 흰 틀에 위쪽 작은 창과 아래 미닫이창이 있다.
function casement(pen,glass,pane,x,y,w,h,i,bars=4){
 pen.panel(white,x,y,.03,w+.16,h+.16);pane(glass,x,y,.05,w,h,i)
 for(let k=1;k<bars;k++)pen.panel(white,x-w/2+w*k/bars,y,.06,.06,h)
 pen.panel(white,x,y+h*.24,.06,w,.07)
 // 창턱 아래 짙은 띠와 윗면을 분리해 멀리서도 층을 읽을 수 있게 한다.
 pen.panel(0x8e8780,x,y-h*.5-.115,.048,w+.18,.075)
 pen.panel(0xe0dace,x,y-h*.5-.057,.082,w+.22,.048)
}
// 유리벽 한 줄. 하늘빛 유리를 흰 살이 나눈다.
function curtain(pen,x,y0,y1,w,cols=4){
 const n=Math.round((y1-y0)/1.1),h=(y1-y0)/n
 for(let j=0;j<n;j++)for(let k=0;k<cols;k++){
  const u=x-w/2+w*k/cols,v=y0+h*j,l=.51+.54*j/n+.09*noise(j,k),r=u+w/cols
  pen.face([pen.point(u,v,.1),pen.point(r,v,.1),pen.point(r,v+h,.1),pen.point(u,v+h,.1)],glassy[Math.floor(noise(j*7+x,k)*4)],'',1,[l*.88,l*.95,l*1.24,l*1.11])
  if(j===1||j===3)pen.panel(0x8aa0a7,(u+r)/2,v+.194,.108,w/cols,.04)
 }
 for(let k=0;k<=cols;k++)pen.box(0xdfe5e4,x-w/2+w*k/cols,(y0+y1)/2,.12,.07,y1-y0,.07);for(let j=0;j<=n;j++)pen.box(0xdfe5e4,x,y0+h*j,.12,w,.06,.07)
}
function* mainHall(kit){
 const {pens:{solid:pen,glass,sign},pane,board,plain}=kit,ring=halls35.main.ring,door=gatePath35.road.at(gate35),face=edges(ring).filter(e=>e.n>10).reduce((m,e)=>Math.hypot(e.x-door.x,e.z-door.z)<Math.hypot(m.x-door.x,m.z-door.z)?e:m)
 // 전기가 들어오면 밖에서도 교실 창에 불빛이 보인다. 불빛은 따로 모아 두었다가 발전기를 켠 뒤에만 그린다.
 const lit=kit.pens.lit
 for(const [i,e] of edges(ring).entries()){
  for(const o of [pen,glass,sign])o.at(e.x,B,e.z,e.yaw)
  lit?.at(e.x,B,e.z,e.yaw)
  const {n}=e,P=(a,b,c=0)=>pen.point(a,b,c),long=n>88,end=e.x===face.x&&e.z===face.z,skin=(x0,x1,y0,y1,color,name,scale=3.2)=>pen.face([P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)],color,name,scale,y0<0?[.7,.7,1,1]:null,[[x0/scale,y0/scale],[x1/scale,y0/scale],[x1/scale,y1/scale],[x0/scale,y1/scale]])
  // 긴 벽은 나눠 칠해 빛이 고르게 닿게 한다. 본관 동쪽 외벽은 빨갛게 칠했다.
  const D=door35,cuts=Math.max(1,Math.round(n/11.2)),painted=x=>long&&x>11||n>9.4&&n<10.6&&inFrame(wing35,e.x,e.z)[0]>40
  for(let j=0;j<cuts;j++){const a=-n/2+n*j/cuts,b=a+n/cuts;skin(a,b,-3,0,brick,'brick',2.4);if(long&&a<D-1.85&&b>D+1.85){
   // 중앙 현관은 뚫려 있어 안으로 들어갈 수 있다.
   skin(a,D-1.85,0,TOP,brick,'brick',2.4);skin(D+1.85,b,0,TOP,brick,'brick',2.4);skin(D-1.85,D+1.85,2.7,TOP,brick,'brick',2.4)
  }else painted((a+b)/2)?skin(a,b,0,TOP,red,'wall',3.4):skin(a,b,0,TOP,brick,'brick',2.4)}
  if(end){yield* nameWall(kit,n);continue}
  // 현관과, 안에서 내다보는 계단참 유리벽 앞은 가로 띠를 끊는다.
  for(const f of [0,1,2,3])if(long&&f<2)for(const [a,b] of f?[[-n/2,18.05],[21.98,n/2]]:[[-n/2,D-1.85],[D+1.85,n/2]])pen.box(cream,(a+b)/2,-.12,.06,b-a,.44,.16);else pen.box(cream,0,f*FLOOR-.12,.06,n,.44,.16)
  if(n<2.2){yield;continue}
  for(const d of [-1,1])pen.box(cream,d*(n/2-.21),TOP/2-.2,.07,.42,TOP+.3,.2)
  if(n<5.4){for(let f=0;f<4;f++)casement(pen,glass,pane,0,f*FLOOR+1.95,Math.min(1.3,n-1.4),1,(i+f)%4,2);yield;continue}
  if(n>6&&n<9.4){
   // 계단실은 유리벽, 화장실은 작은 창이다.
   if(i%2===0){curtain(pen,0,.4,TOP-.5,2.8,3);pen.box(0x4c5654,-n/2+1.2,-.35,.03,1.1,2,.08,'metal')}
   else for(let f=0;f<4;f++)for(const x of [-n*.26,n*.26])casement(pen,glass,pane,x,f*FLOOR+2.05,1.6,.9,(f+i)%4,2)
   yield;continue
  }
  // 교실 창. 칸마다 흰 기둥이 서고 창 위로 얇은 차양이 나온다.
  const m=Math.max(1,Math.round((n-1)/4.45)),w=(n-1)/m,front=long||inFrame(wing35,e.x,e.z)[0]>-50&&inFrame(wing35,e.x,e.z)[1]>5
  const tower=j=>long?j===5||j===14:front&&n>25&&j===2,pale=j=>long&&(j===2||j===10||j===18)
  for(let f=0;f<4;f++){
   const y=f*FLOOR
   for(let j=0;j<m;j++){
    const x=(j-(m-1)/2)*w
    if(tower(j))continue
    if(pale(j))pen.panel(cream,x,y+1.6,.02,w-.4,FLOOR-.2)
    casement(pen,glass,pane,x,y+1.82,w-1,1.84,Math.floor(noise(i+f*3,j*5)*3.6)%4)
    if(long&&f<2&&!pale(j))patina44(pen,x,y,w-1,j)
     if(lit&&noise(i*3+f,j+50)>(f<2?.25:.6))lit.panel(noise(i+f,j+60)>.5?[1,.86,.55]:[1,.93,.74],x,y+1.82,.058,w-1,1.84)
    pen.box(cream,x,y+.84,.1,w-.8,.08,.22)
    if(front){pen.box(0xdcdad0,x,y+2.92,.42,w-.36,.1,.84,'',3,true);for(const h of [1.05,1.3,1.55])pen.box(0x39444a,x,y+h,.2,w-1,.03,.03);for(const d of [-1,1])pen.box(0x39444a,x+d*(w-1)/2,y+1.24,.15,.03,.7,.14)}
    else pen.box(cream,x,y+2.82,.12,w-.8,.08,.26)
    if(long&&[2,10,18].includes(j))braces43(pen,x,y,w)
    if(long&&f>0&&(j===3||j===4||j===6||j===7)){
     for(let z=0;z<4;z++)pen.box(0x874734,x,y+.06+z*.124,.32,w-.026,.09,.22,'',2,true,.71)
    }
    // 깨지거나 널빤지로 막은 창이 군데군데 있다.
    if(noise(i*9+j,f+3)>.93){pen.box(0x8a6f4d,x,y+1.95,.1,w-.7,.24,.05,'wood',1.4);pen.box(0x7a6042,x-.2,y+1.5,.12,w-.9,.22,.05,'wood',1.4)}
   }
   yield
  }
  for(let j=1;j<m;j++){const x=(j-m/2)*w;pen.box(cream,x,TOP/2-.2,.1,.4,TOP+.3,.3);if(j%4===2&&!front)pen.tube(0xb9bdb8,x+.34,TOP/2,.16,.05,.05,TOP,5,'',false)}
  for(let j=0;j<m;j++)if(tower(j)){const x=(j-(m-1)/2)*w;curtain(pen,x,long&&j===5?3.6:.4,TOP-.4,w-.5);yield}
  if(long)yield* frontDoor(kit,e)
  yield
 }
 yield* eaves(pen,ring);yield* roofTop(kit)
}
// 정문에서 바로 보이는 서쪽 동의 끝 벽. 창 없이 벽돌과 흰 띠만 있고
// 파란 글씨 교명과 검은 전광판이 붙어 있다.
function* nameWall({pens:{solid:pen,sign},board,plain},n){
 for(const f of [0,1,2])pen.box(cream,0,f*FLOOR-.05,.05,n,.72,.14)
 pen.box(cream,0,3*FLOOR+.12,.05,n,1.3,.14);for(const d of [-1,1])pen.box(cream,d*(n/2-.42),TOP/2-.75,.06,.84,TOP+1.5,.16)
 board(sign,plain.wall,0,3*FLOOR+.12,.135,Math.min(9.4,n-1.9),1.2)
 pen.box(0x14171a,.3,3*FLOOR-1.05,.2,n-.8,1,.24);for(let i=0;i<9;i++)pen.panel(0x5f3a22,(i-4)*.32,3*FLOOR-1.05,.325,.1,.1)
 pen.box(0x3f78b5,-n/2+.6,3*FLOOR-1,.24,1.3,1.34,.34);const ring=(r,z,c)=>{for(let k=0;k<12;k++){const a=k*Math.PI/6,b=a+Math.PI/6,p=(t,q)=>pen.point(-n/2+.6+Math.cos(t)*q,3*FLOOR-1+Math.sin(t)*q,z);pen.face([p(0,0),p(a,r),p(b,r),p(b,r)],c)}};ring(.5,.415,0xf4f6f2);ring(.36,.42,0x3f78b5);ring(.28,.425,0xf4f6f2)
 // 지하 창고 문.
 pen.box(0x9aa4aa,n/2-3,-.82,.05,1.9,1.5,.1);pen.panel(0x5d676d,n/2-3,-.82,.105,.04,1.5);pen.box(0xd8d4c6,n/2-3,-.02,.1,2.7,.1,.2)
 pen.tube(0xb9bdb8,n/2-1.05,TOP/2-1,.2,.06,.06,TOP+1,6,'',false)
 yield
}
// 바깥으로 기운 흰 처마.
function* eaves(pen,ring){
 const low=inset(ring,-.62),high=inset(ring,-.14),back=inset(ring,.16),y0=B+TOP-.12,y1=B+TOP+1,n=ring.length
 for(let i=0;i<n;i++){
  const j=(i+1)%n,F=(a,ya,b,yb,c,shade)=>{const v=[[a[i][0],ya,a[i][1]],[a[j][0],ya,a[j][1]],[b[j][0],yb,b[j][1]],[b[i][0],yb,b[i][1]]];pen.face(v,c,'',3,shade);pen.face([v[1],v[0],v[3],v[2]],c,'',3,shade)}
  F(low,y0,high,y1,0xf3f1e8,[.86,.86,1,1]);F(high,y1,back,y1,0xe2dfd2);F(ring,y0,low,y0,0xb9b7ab);F(back,B+TOP,back,y1,0xb9b7ab)
  // 처마의 이음매.
  const l=Math.hypot(low[j][0]-low[i][0],low[j][1]-low[i][1]),m=Math.floor(l/1.8),mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
  for(let k=1;k<m;k++){const o=(p,y,t)=>{const v=mix(p[i],p[j],t),c=mix(ring[i],ring[j],t),d=Math.hypot(v[0]-c[0],v[1]-c[1])||1;return [v[0]+(v[0]-c[0])/d*.012,y,v[1]+(v[1]-c[1])/d*.012]},a=k/m-.012/l,b=k/m+.012/l,v=[o(low,y0,a),o(low,y0,b),o(high,y1,b),o(high,y1,a)];pen.face(v,0xc4c2b6);pen.face([v[1],v[0],v[3],v[2]],0xc4c2b6)}
  if(i%6===5)yield
 }
 lid(pen,ring,B+TOP+.02,0x9db78d,'');yield
}
// 중앙 현관: 유리 계단실 아래의 흰 지붕과 유리문.
function* frontDoor({pens:{solid:pen,glass,sign},pane,board,plain},e){
 const at=place35(wing35,door35,0);for(const o of [pen,glass,sign])o.at(at.x,B,at.z,e.yaw)
 // 열어 둔 문 둘레의 흰 틀. 문짝은 안쪽으로 접혀 있다.
 for(const d of [-1,1])pen.box(cream,d*1.965,1.7,.03,.26,3.4,.14);pen.box(cream,0,3.04,.03,3.7,.72,.14,'',3,true);board(sign,plain.relief,0,2.83,.11,1.5,.22)
 for(const x of [-2.7,2.7])pen.tube(0xe6e8e4,x,1.5,2.4,.144,.144,3,18)
 pen.box(0xf1efe6,0,3.29,1.4,6.86,.73,2.8,'',3,true)
 pen.box(0xc6cece,0,3.684,1.4,6.9,.07,2.88,'',3,true)
 board(sign,plain.motto43,0,3.29,2.816,6.73,.69)
 entryTrim43(pen);canopy44(pen)
 yield
}
function* roofTop({pens:{solid:pen}}){
 const M=wing35,at=(a,b)=>{const p=place35(M,a,b);pen.at(p.x,B+TOP,p.z,M.yaw)}
 // 옥탑과 물탱크, 환기구.
 for(const [a,b,w,d] of [[4.2,-14.8,7.4,8.2],[-49.6,-12,9,9],[-53,40,7,7]]){at(a,b);pen.box(0xf0ede2,0,1.5,0,w,3,d,'wall',3.2);pen.box(0xd9d6ca,0,3.06,0,w+.4,.2,d+.4);pen.box(0x4c5654,0,1.05,d/2+.02,1,2.1,.04,'metal')}
 at(-12,-15.4);pen.box(0x6d8f9c,0,1.35,0,3.4,2.2,2.6);for(const x of [-1.4,1.4])pen.box(steel,x,.12,0,.2,.3,2.6)
 for(let i=0;i<8;i++){at(-38+i*10.6,-5);pen.box(0xc9ccc6,0,.4,0,.8,.8,.8);pen.box(0x8d938f,0,.86,0,1,.12,1)}
 yield
}
// 한려관. 살구색 벽에 붉은 기둥과 가는 세로창, 회색 처마 위로 파란 둥근
// 지붕이 솟는다. 정문 길 쪽에는 벽돌로 지은 낮은 별채와 흰 현관이 붙어 있다.
function* gym({pens:{solid:pen,glass,sign},pane,board,plain}){
 const {ring,box}=halls35.hall,HIGH=6.3,LOW=4.2,peach=0xe3a274,rib=0x8a4432,dark=[.86,.54,.46],trim=0xf1efe6
 const local=edges(ring);let left=99,right=-99,wide=0
 for(const e of local){const [a,b]=inFrame(box,e.a[0],e.a[1]);left=Math.min(left,a);right=Math.max(right,a);if(Math.abs(a)>14.5)wide=Math.max(wide,Math.abs(b))}
 const slit=(x,y,h)=>{pen.panel(0x4a2f27,x,y,.03,.62,h+.2);pen.panel(0x1f262b,x,y,.05,.42,h);for(let k=1;k<4;k++)pen.panel(0x6b7276,x,y-h/2+h*k/4,.06,.42,.05)}
 for(const [i,e] of local.entries()){
  for(const o of [pen,glass])o.at(e.x,Y,e.z,e.yaw)
  const {n}=e,P=(a,b,c=0)=>pen.point(a,b,c),[a,b]=inFrame(box,e.x,e.z),main=Math.abs(a)>14.5||Math.abs(b)<9.2&&n>3
  const face=(y0,y1,c,t,s)=>pen.face([P(-n/2,y0),P(n/2,y0),P(n/2,y1),P(-n/2,y1)],c,t,s,y0<0?[.7,.7,1,1]:null)
  if(main){
   face(-1.8,.5,rib,'wall',3);face(.5,LOW,peach)
   const m=Math.max(1,Math.round(n/3.4)),up=Math.abs(a)>14.5?HIGH:LOW;for(let j=0;j<=m;j++)pen.box(rib,(j/m-.5)*(n-.4),up/2,.05,.42,up,.16);if(n>4)for(let j=0;j<m;j++)slit(((j+.5)/m-.5)*(n-.4),2.55,3.1)
  }else{
   if(b>10&&n>11){
    const x=court43.door-a,r=court43.half+.024,opening=(u,v,y)=>pen.face([P(u,y),P(v,y),P(v,LOW),P(u,LOW)],dark,'brick',2.2)
    opening(-n/2,x-r,-1.8);opening(x+r,n/2,-1.8);opening(x-r,x+r,2.98)
   }else face(-1.8,LOW,dark,'brick',2.2)
   pen.box(trim,0,LOW+.06,.02,n+(n<1?.02:.24),.42,.36)
   if(n>9&&b<0)for(let j=0;j<4;j++)casement(pen,glass,pane,(j-1.5)*3.6,2.5,2.2,1.2,(i+j)%4)
  }
  yield
 }
 lid(pen,ring,Y+LOW,0x9aa09a,'')
 const half=wide,len=(right-left)/2,cx=(left+right)/2,turned=(a,b,yaw)=>{const p=place35(box,cx+a,b);for(const o of [pen,glass,sign])o.at(p.x,Y,p.z,box.yaw+yaw)}
 // 별채 지붕 위로 드러나는 몸통과 회색 처마.
 for(const [yaw,l,d] of [[0,len,half],[Math.PI,len,half],[Math.PI/2,half,len],[-Math.PI/2,half,len]]){
  const s=Math.sin(yaw),c=Math.cos(yaw);turned(-s*d,c*d,yaw);const P=(a,b,z=0)=>pen.point(a,b,z),long=l>half
  pen.face([P(-l,LOW),P(l,LOW),P(l,HIGH),P(-l,HIGH)],peach)
  if(long){pen.panel(0x2a3238,0,5.35,.03,l*2-1,1.2);for(let j=0;j<=12;j++)pen.panel(0xc9ccc6,(j/12-.5)*(l*2-1),5.35,.05,.08,1.2)}
  const g=.62,F=[P(-l-g,HIGH-.1,g),P(l+g,HIGH-.1,g),P(l+g-.18,HIGH+1.05,g-.18),P(-l-g+.18,HIGH+1.05,g-.18)];pen.face(F,0xd3d1c8,'',3,[.86,.86,1,1])
  pen.face([P(-l,HIGH-.1,0),P(l,HIGH-.1,0),P(l+g,HIGH-.1,g),P(-l-g,HIGH-.1,g)],0x8f918b);pen.face([F[3],F[2],P(l-.2,HIGH+1.05,-.4),P(-l+.2,HIGH+1.05,-.4)],0xb3b3aa)
  for(let j=1;j<Math.round(l*2/1.9);j++)pen.face([P(-l+j*1.9-.015,HIGH-.08,g+.004),P(-l+j*1.9+.015,HIGH-.08,g+.004),P(-l+j*1.9+.015,HIGH+1.03,g-.176),P(-l+j*1.9-.015,HIGH+1.03,g-.176)],0x8a8c85)
  yield
 }
 yield* gymInside43(pen,sign,box,Y,board,plain)
 // 둥근 지붕. 양 끝은 살구색 반달벽이다.
 const N=14,rise=3.7,edge=half-.1,sky=0x4f9ccc,arc=t=>{const a=t*2-1;return [edge*a,HIGH+.7+rise*(1-a*a)]},Q=(x,y,z)=>{const p=place35(box,cx+x,z);return [p.x,Y+y,p.z]},L=len+.1
 for(let k=0;k<N;k++){
  const [z0,y0]=arc(k/N),[z1,y1]=arc((k+1)/N)
  pen.face([Q(L,y1,z1),Q(L,y0,z0),Q(-L,y0,z0),Q(-L,y1,z1)],sky)
  for(let j=0;j<=10;j++){const x=-L+j*L/5,w=.05,t=1/Math.hypot(z1-z0,y1-y0),nz=-(y1-y0)*t*.02,ny=(z1-z0)*t*.02;pen.face([Q(Math.min(L,x+w),y1+ny,z1+nz),Q(Math.min(L,x+w),y0+ny,z0+nz),Q(Math.max(-L,x-w),y0+ny,z0+nz),Q(Math.max(-L,x-w),y1+ny,z1+nz)],0x8cc4e4)}
  for(const d of [-1,1]){const q=[Q(d*(L-.35),HIGH+.6,z0),Q(d*(L-.35),HIGH+.6,z1),Q(d*(L-.35),y1-.1,z1),Q(d*(L-.35),y0-.1,z0)];pen.face(d<0?q:[q[1],q[0],q[3],q[2]],peach);const w=[Q(d*L,y0-.3,z0),Q(d*L,y1-.3,z1),Q(d*L,y1,z1),Q(d*L,y0,z0)];pen.face(d<0?w:[w[1],w[0],w[3],w[2]],0xd9dcd6);const u=[Q(d*L,y0-.3,z0),Q(d*(L-.4),y0-.3,z0),Q(d*(L-.4),y1-.3,z1),Q(d*L,y1-.3,z1)];pen.face(u,0xb9bdb8);pen.face([u[1],u[0],u[3],u[2]],0xb9bdb8)}
 }
 yield
 // 반달벽의 노란 장식.
 for(const d of [-1,1]){turned(d*(L-.33),0,-d*Math.PI/2);pen.box(0xf0b91c,0,9.1,.04,.62,2,.08);pen.box(0xf0b91c,0,9,.04,1.7,.62,.08);pen.box(0xf0b91c,0,8.35,.04,2.6,.6,.08)}
 // 흰 현관과 양옆 돌계단. 가운데 두 짝을 열어 둔다.
 const p=place35(box,court43.door,court43.edge);for(const o of [pen,glass,sign])o.at(p.x,Y,p.z,box.yaw)
 for(const d of [-1,1]){
  pen.box(0xa9aca4,d*1.98,1.533,.049,1.52,2.982,.06)
  pane(glass,d*1.98,1.544,.096,1.38,2.734,d+1)
  pen.panel(0x7fb23a,d*1.98,1.45,.108,1.441,.07)
  pen.box(0xdfe3df,d*1.423,1.174,.148,.052,.646,.066)
 }
 pen.box(trim,0,3.65,1.1,6.4,1.29,2.2,'',3,true)
 board(sign,plain.hall,0,3.785,2.215,4.6,.82)
 board(sign,plain.gym43,0,3.178,2.219,2.287,.338)
 pen.panel(trim,-5.1,2.05,.03,1.7,1.5);pane(glass,-5.1,2.05,.05,1.3,1.1,1)
 yield
}

const cloth=[0xd9d2bd,0x5f7f63,0x4d7391]
function prop(pens,kit,q){
 const {solid:pen,leaf,sign,glass}=pens,{board,plain,tree,bush,pane,stack}=kit,y=ground35(q.x,q.z),{look,w,h}=q
 for(const o of [pen,sign,glass])o.at(q.x,y,q.z,q.yaw)
 const P=(a,b,c)=>pen.point(a,b,c),low=q=>pen.at(q.x,Y,q.z,q.yaw)
 if(look==='heart43'){heart43(pen);return}
 if(look==='shade43'){shade43(pen);return}
 if(look==='tree'){tree(pen,leaf,q.x,y-.05,q.z,5+2.2*noise(q.seed,1),q.seed+5200,q.seed%7===3?1:0);return}
 if(look==='pillar'){
  // 거칠게 다듬은 분홍 화강석을 쌓고 둥근 돌을 얹었다.
  const pink=[1.95,1.42,1.24];pen.box([1.35,1.0,.88],0,.05,0,w*2+.12,.5,h*2+.12,'rock',2)
  for(let k=0;k<5;k++){pen.box(pink,0,.5+k*.4,0,w*2+.06*(k%2),.34,h*2+.06*(k%2),'rock',1.6);pen.box([1.3,.95,.83],0,.7+k*.4,0,w*2-.05,.07,h*2-.05,'rock',1.6)}
  pen.box(pink,0,2.42,0,w*2+.16,.16,h*2+.16,'rock',1.6,true);pen.box(pink,0,2.55,0,w*1.5,.1,h*1.5,'rock',1.6);for(let k=0;k<4;k++){const a=Math.asin(-1+k*.5),b=Math.asin(-1+(k+1)*.5),m=2.78+.21*(Math.sin(a)+Math.sin(b))/2;pen.tube(0xd9cfc2,0,m,0,Math.max(.02,Math.cos(a)*.21),Math.max(.02,Math.cos(b)*.21),.21*(Math.sin(b)-Math.sin(a)),12,'',k===3)}
  if(q.part===1)stack(sign,0,1.45,h+.05,.24,1.2)
  if(q.part===2){for(let k=0;k<12;k++){const a=k*Math.PI/6,b=a+Math.PI/6,p=(t,r,z)=>P(Math.cos(t)*r,1.95+Math.sin(t)*r,h+z);pen.face([p(0,0,.05),p(a,.25,.05),p(b,.25,.05),p(b,.25,.05)],0x2f3566)}for(const [x,b,l,t] of [[-.08,0,.09,.022],[-.08,.07,.09,.022],[-.08,-.07,.09,.022],[-.115,0,.022,.16],[-.045,0,.022,.16],[.08,.07,.09,.022],[.08,-.07,.09,.022],[.045,0,.022,.16],[.115,0,.022,.16]])pen.panel(0xf4f6f2,x,1.94+b,h+.056,l,t);pen.panel(0xe5b32c,0,1.2,h+.05,.5,.36);pen.panel(0x3a3420,0,1.2,h+.055,.3,.05)}
 }else if(look==='folded'){
  // 접어 둔 스테인리스 교문과 바닥 레일.
  for(let j=0;j<7;j++){const x=-.52+j*.173;pen.box(0xc7ccc8,x,.78,0,.05,1.45,.34);if(j<6){const v=[P(x,.2,.18),P(x+.17,.2,.18),P(x+.17,1.4,.18),P(x,1.4,.18)];pen.face(v,j%2?0xaeb4b0:0xdadfda);pen.face([v[1],v[0],v[3],v[2]].map(([a,b,c])=>[a,b,c]),0x9aa09c)}}
  pen.box(0xe0b64a,.02,1.5,0,1.12,.1,.36);pen.box(0x3b4341,2,.012,0,4.6,.02,.08)
 }else if(look==='bollard'){pen.tube(0xe07b2d,0,.47,0,.1,.09,.95,9);pen.tube(white,0,.72,0,.102,.1,.16,9,'',false)}
 else if(look==='barricade'){
  // 검정과 흰색 줄무늬 울에 노란 안내막을 걸었다.
  for(const b of [.32,1.05])for(let k=0;k<7;k++)pen.box(k%2?0xf0efe6:0x1c1f20,(k-3)*w*2/7,b,0,w*2/7,.1,.08);for(const x of [-w+.05,w-.05])for(const d of [-1,1]){const v=[P(x-.03,0,d*h),P(x+.03,0,d*h),P(x+.03,1.12,0),P(x-.03,1.12,0)];pen.face(v,0x1c1f20);pen.face([v[1],v[0],v[3],v[2]],0x1c1f20)}
  for(const d of [0,Math.PI]){for(const o of [sign])o.at(q.x,y,q.z,q.yaw+d);board(sign,plain.foot,0,.7,.06,1.2,.42)}
 }
 else if(look==='porch'){
  // 돌계단 네 단과 난간.
  for(let k=0;k<4;k++)pen.box([.5,.5,.49],0,.075+k*.15-.2,-.3*k/2-.0+(k?0:0),w*2,.55,h*2-.3*k,'wall',2)
  for(const x of [-w+.1,w-.1]){for(const [z,b] of [[-.7,.6],[.1,.55],[.9,.15]])pen.tube(0xc7ccc8,x,(b+1.45)/2,z,.025,.025,1.45-b,6);pen.box(0xc7ccc8,x,1.45,.1,.05,.05,1.7)}pen.panel(0xe0b64a,0,.38,h-.59,1.2,.1)
 }else if(look==='boulder'){
  const v=[...Array(9).keys()].map(k=>{const a=k*Math.PI*2/9;return [Math.cos(a)*w*(.9+.2*noise(k,3)),Math.sin(a)*h*(.9+.2*noise(k,5))]});for(const [y0,y1,r0,r1] of [[-.1,.7,1,1.04],[.7,1.35,1.04,.8],[1.35,1.7,.8,.35]])for(let k=0;k<9;k++){const a=v[k],b=v[(k+1)%9];pen.face([P(b[0]*r0,y0,b[1]*r0),P(a[0]*r0,y0,a[1]*r0),P(a[0]*r1,y1,a[1]*r1),P(b[0]*r1,y1,b[1]*r1)],[1.1,1.15,1.2],'rock',1.6)}
  for(let k=1;k<8;k++)pen.face([P(v[0][0]*.35,1.7,v[0][1]*.35),P(v[k+1][0]*.35,1.7,v[k+1][1]*.35),P(v[k][0]*.35,1.7,v[k][1]*.35),P(v[k][0]*.35,1.7,v[k][1]*.35)],[1.2,1.25,1.3],'rock',1.6)
 }else if(look==='bed'){
  pen.box([1.02,.78,.62],0,.12,0,w*2,.5,h*2,'brick',2);pen.box([.5,.38,.28],0,.375,0,w*2-.2,.02,h*2-.2,'dirt',2)
  const n=Math.max(w,h),long=w>h;for(let t=-n+.6;t<n-.3;t+=.95){const p=place35(q,long?t:0,long?0:t);bush(leaf,p.x,y+.36,p.z,.42+.2*noise(t,q.x),t+q.z)
   if(noise(t,q.z)>.45){const r=.42+.2*noise(t,q.x);pen.at(p.x,y+.36,p.z,noise(t+q.z)*6);for(let k=0;k<3;k++)pen.box([0xd8564a,0xe6b93e,0xe9dcef][Math.floor(noise(t,k)*3)],(k-1)*r*.6,r*(.75+.35*noise(k,t)),.04,.09,.09,.09)}}
 }else if(look==='stage'){
  // 구령대: 스탠드 가운데의 낮은 단. 마당 높이와 나란하다.
  low(q);pen.box([.5,.5,.49],0,.6,0,w*2,1.6,h*2,'wall',2.6,false,.8);pen.box(0xd8d4c6,0,1.42,0,w*2+.1,.06,h*2+.1)
  pen.box(0x7a5a3c,0,2,.9,1,1.1,.55,'wood',1.2);for(const x of [-w+.1,w-.1]){pen.box(0xe0b64a,x,2.3,0,.05,.05,h*2);for(const z of [-1.9,0,1.9])pen.tube(0xe0b64a,x,1.9,z,.025,.025,.95,6)}
  // 마당 쪽 뒤끝에도 난간을 둘러 막힌 자리임을 보인다.
  for(const b of [1.85,2.3])pen.box(0xe0b64a,0,b,-h+.05,w*2,.05,.05);for(const x of [-2,0,2])pen.tube(0xe0b64a,x,1.9,-h+.05,.025,.025,.95,6)
 }else if(look==='stairs'){for(let k=0;k<11;k++){const z=2.3-(k+.5)*.42,p=place35(q,0,z),h=ground35(p.x,p.z);pen.at(p.x,h,p.z,q.yaw);pen.box([.5,.5,.49],0,-.28,0,1.9,.56,.44,'wall',2)}
  for(const x of [-.95,.95])for(let k=0;k<4;k++){const z=2-k*1.33,p=place35(q,x,z),h=ground35(p.x,p.z);pen.at(p.x,h,p.z,q.yaw);pen.tube(0xe0b64a,0,.45,0,.025,.025,.9,6)}}
 else if(look==='flag'){
  const tall=q.tall?8.6:7.6;pen.box(0xc3c0b4,0,.12,0,.7,.4,.7,'wall');pen.tube(0xd5d9d6,0,tall/2,0,.06,.035,tall,7,'',false);pen.tube(0xe0b64a,0,tall+.06,0,.07,.02,.14,6)
  // 깃발은 내려서 줄에 묶어 두었다.
  pen.box(q.tall?0xe9e6da:[0x5b9dbd,0x7fae62][Math.round(q.x)%2&1],.1,2.1,.02,.16,1.1,.1)
 }else if(look==='bleacher'){
  // 네 단짜리 관람석. 파란 의자 위로 얇은 지붕이 덮는다.
  low(q)
  for(let k=0;k<4;k++){const z0=h-k*1.05;pen.box([.5,.5,.49],0,.35*(k+1)/2-.2,(z0-h)/2,w*2,.35*(k+1)+.4,z0+h,'wall',2.6,false,.8);const n=Math.round(w*2/3.2);for(let j=0;j<n;j++)pen.box([0x2f6fb3,0x3a86c8,0x2f6fb3,0xe0b43a][(j+k)%7===3?3:(j+k)%3],(j+.5)/n*w*2-w,.35*(k+1)+.06,z0-.62,w*2/n-.25,.08,.5)}
  for(let j=0,n=Math.round(w*2/4);j<=n;j++){const x=-w+.2+(w*2-.4)*j/n;pen.tube(0xe9e6da,x,2.7,-h+.15,.06,.06,2.6,7);const v=[[-h+.15,3.9],[-h+1.6,4.25],[h-.5,3.95]];for(let i=1;i<3;i++){const [a,b]=v[i-1],[c,d]=v[i];for(const e of [-.03,.03]){const u=[P(x+e,b-.1,a),P(x+e,d-.1,c),P(x+e,d,c),P(x+e,b,a)];pen.face(e<0?u:[u[1],u[0],u[3],u[2]],0xe9e6da)}}}
  const v=[...Array(6).keys()].map(i=>{const t=i/5;return [-h-.35+(h*2+.1)*t,3.92+.42*Math.sin(Math.PI*(.12+.76*t))]}),n=Math.round(w*2/2);for(let j=0;j<n;j++)for(let i=1;i<6;i++){const [a,b]=v[i-1],[c,d]=v[i],x0=-w-.2+(w*2+.4)*j/n,x1=-w-.2+(w*2+.4)*(j+1)/n,u=[P(x0,d,c),P(x1,d,c),P(x1,b,a),P(x0,b,a)];pen.face(u,j%2?0xece4c4:0xd8c98f);pen.face([u[1],u[0],u[3],u[2]],0xcfc7a8)}
  for(const i of [0,5])pen.box(0xe0b43a,0,v[i][1],v[i][0],w*2+.4,.12,.06);for(const h2 of [1.9,2.35])pen.box(0xd9dcd6,0,h2,-h+.08,w*2,.04,.04)
 }else if(look==='goal'){
  const c=0xf2f1ea;for(const x of [-2.5,2.5]){pen.tube(c,x,1.05,-.0,.055,.055,2.1,8,'',false);pen.box(c,x,.06,-.55,.06,.06,1.1);const a=P(x,2.05,0),b=P(x,1.95,-1.05);void a;void b;pen.box(c,x,1,-1.08,.05,2,.05);pen.box(c,x,2.02,-.55,.05,.05,1.1)}
  pen.box(c,0,2.1,0,5.1,.11,.11);pen.box(c,0,2,-1.08,5,.05,.05)
  const net=(a,b,n,f)=>{for(let i=0;i<=n;i++)f(a+(b-a)*i/n)};net(-2.5,2.5,16,x=>pen.box(0xb9bdb6,x,1,-1.08,.014,2,.014));net(.1,1.9,6,h=>{pen.box(0xb9bdb6,0,h,-1.08,5,.014,.014);for(const x of [-2.5,2.5])pen.box(0xb9bdb6,x,h,-.55,.014,.014,1.06)})
  for(const x of [-2.5,2.5])net(-.9,-.2,3,z=>pen.box(0xb9bdb6,x,1,z,.014,2,.014))
 }else if(look==='tower'){
  // 스테인리스 미끄럼틀이 붙은 단과 사다리.
  const s=0xb9c0bf;for(const x of [-w+.08,w-.08])for(const z of [-h+.08,h-.08])pen.tube(s,x,1.45,z,.05,.05,2.9,8);pen.box(0x9aa3a3,0,1.95,0,w*2,.08,h*2,'',1,true)
  for(const b of [2.4,2.85]){for(const z of [-h+.08,h-.08])pen.box(s,0,b,z,w*2,.04,.04);pen.box(s,w-.08,b,0,.04,.04,h*2)}for(let k=0;k<8;k++)pen.tube(s,w-.08,2.4,-h+.1+k*(h*2-.2)/7,.018,.018,.9,5)
  for(let k=0;k<6;k++)pen.box(s,w-.02+(5-k)*.06,.25+k*.3,0,.05,.05,.7);for(const z of [-.36,.36]){const v=[P(w+.32,0,z),P(w+.38,0,z),P(w+.04,2,z),P(w-.02,2,z)];pen.face(v,s);pen.face([v[1],v[0],v[3],v[2]],s)}
 }else if(look==='slide'){
  const c=[[-h,1.98],[-h+.35,1.9],[h-.75,.42],[h-.25,.28],[h,.28]],s=0x9aa3a3
  for(let i=1;i<5;i++){const [a,b]=c[i-1],[e,d]=c[i],v=[P(-.36,d,e),P(.36,d,e),P(.36,b,a),P(-.36,b,a)];pen.face(v,0xaab3b2);pen.face([v[1],v[0],v[3],v[2]],0x8b9493);for(const x of [-.39,.39]){const u=[P(x,d-.05,e),P(x,b-.05,a),P(x,b+.26,a),P(x,d+.26,e)];pen.face(u,s);pen.face([u[1],u[0],u[3],u[2]],s)}for(const x of [-.39,.39])pen.face([P(x-.04,d+.26,e),P(x+.04,d+.26,e),P(x+.04,b+.26,a),P(x-.04,b+.26,a)],0xc3cac9)}
  pen.tube(s,0,.5,-.1,.04,.04,1.1,6)
 }else if(look==='ladder'){
  const s=0xaab2b1;for(const x of [-.55,.55]){for(const z of [-2.4,0,2.4])pen.tube(s,x,1.1,z,.045,.045,2.2,7);pen.box(s,x,2.18,0,.06,.06,4.9)}for(let k=0;k<11;k++)pen.box(s,0,2.18,-2.3+k*.46,1.1,.045,.045)
 }else if(look==='climb'){
  const s=0x8d9593,v=[P(-w,.08,h),P(w,.08,h),P(w,1.65,-h+.2),P(-w,1.65,-h+.2)];pen.face(v,0x7b8481);pen.face([v[1],v[0],v[3],v[2]],0x5c6462);for(let k=0;k<7;k++){const t=(k+.5)/7;pen.box(s,0,.12+1.57*t,h-(h*2-.2)*t,w*2,.06,.08)}for(const x of [-w+.05,w-.05])pen.tube(s,x,.85,-h+.12,.05,.05,1.7,7)
 }
else if(look==='bars'){for(let j=0;j<4;j++)pen.tube(0xaab2b1,(-3+j*2)*.85,1.05,0,.05,.05,2.1,7);for(let j=0;j<3;j++)pen.box(0xd7dbd6,(-2+j*2)*.85,1.2+j*.35,0,1.7,.045,.045)}
 else if(look==='swing'){
  for(const x of [-2.6,0,2.6])for(const d of [-1,1])pen.face([P(x-.05,0,d*.72),P(x+.05,0,d*.72),P(x+.05,2.4,0),P(x-.05,2.4,0)],0x9fa8a6),pen.face([P(x+.05,0,d*.72),P(x-.05,0,d*.72),P(x-.05,2.4,0),P(x+.05,2.4,0)],0x9fa8a6)
  pen.box(0x9fa8a6,0,2.4,0,5.4,.1,.1);for(const x of [-1.75,-.85,.85,1.75]){for(const d of [-.22,.22])pen.box(0x8d938f,x+d,1.45,0,.02,1.86,.02);pen.box(0x37474d,x,.52,0,.5,.05,.2)}
 }else if(look==='seesaw'){seesaw44(pen)}
 else if(look==='awning'){
  // 주차장과 운동장 사이 통로를 덮는 파란 줄무늬 차양.
  const L=q.long,n=Math.round(L*2),R=k=>{const t=k/6*2-1;return [t*1.5,2.2+.55*(1-t*t)]};for(let j=0;j<n;j++)for(let k=1;k<=6;k++){const [a,b]=R(k-1),[c,d]=R(k),z0=-L+L*2*j/n,z1=-L+L*2*(j+1)/n,v=[P(a,b,z1),P(c,d,z1),P(c,d,z0),P(a,b,z0)];pen.face(v,[0x2f7fd0,0xf2f5f4,0x4cc0dc,0x2f7fd0,0x2f7fd0,0xf2f5f4,0x4cc0dc][j%7]);pen.face([v[1],v[0],v[3],v[2]],[0x3f6f9f,0xc9ccca,0x5f9fae][j%3])}
  const m=Math.round(L/2);for(let k=0;k<=m;k++){const z=-L+.2+(L*2-.4)*k/m;for(const x of [-1.05,1.05])pen.box(0x25292b,x,1.15,z,.08,2.3,.08);pen.box(0x25292b,0,2.3,z,2.5,.06,.06)}for(const [x,b] of [[-1.05,2.28],[1.05,2.28],[1.05,.5],[1.05,.95]])pen.box(0x25292b,x,b,0,.05,.05,L*2-.4)
 }else if(look==='arch'){
  const n=9,R=k=>{const a=Math.PI*(.12+.76*k/8);return [Math.cos(a)*2.15,2.05+Math.sin(a)*1.35]};for(let k=1;k<=8;k++){const [a,b]=R(k-1),[c,d]=R(k),v=[P(-4,d,c),P(-4,b,a),P(4,b,a),P(4,d,c)];pen.face(v,0x6f8a98);pen.face([v[1],v[0],v[3],v[2]],0x8fa7b2);for(let j=0;j<n;j++){const x=-4+j;const u=[P(x-.03,d+.02,c),P(x-.03,b+.02,a),P(x+.03,b+.02,a),P(x+.03,d+.02,c)];pen.face(u,0x25292b);pen.face([u[1],u[0],u[3],u[2]].map(([x,y,z])=>[x,y-.04,z]),0x25292b)}}
  for(const x of [-3.6,0,3.6])for(const z of [-1.6,1.6])pen.box(0x25292b,x,1.3,z,.1,2.6,.1);for(const z of [-1.6,1.6])pen.box(0x25292b,0,2.6,z,8,.08,.08)
 }else if(look==='lamp'){
  pen.tube(0x3a4144,0,2.4,0,.07,.05,4.8,7);pen.box(0x3a4144,.5,4.5,0,1.1,.07,.07);pen.box(0xe6e8df,.95,4.44,0,.5,.06,.24);const v=[P(-.7,4.7,.45),P(.7,4.7,.45),P(.7,5.2,-.45),P(-.7,5.2,-.45)];pen.face(v,0x22344a);pen.face([v[1],v[0],v[3],v[2]],0x9aa3a6)
 }
 else if(look==='tent'){
  // 지붕이 뾰족한 구호 천막. 앞자락은 걷혀 있지 않다.
  const c=cloth[q.tone],W=w,L=h
  for(const d of [-1,1]){const v=[P(W*d,1.35,-L*d),P(W*d,1.35,L*d),P(0,2.45,L*d),P(0,2.45,-L*d)];pen.face([v[1],v[0],v[3],v[2]],c,'',1.6);const u=[P(W*d,0,L*d),P(W*d,0,-L*d),P(W*d,1.4,-L*d),P(W*d,1.4,L*d)];pen.face(u,c,'',1.6,[.7,.7,1,1]);const o=[P(-W*d,0,L*d),P(W*d,0,L*d),P(W*d,1.38,L*d),P(-W*d,1.38,L*d)];pen.face(o,c,'',1.6,[.7,.7,1,1]);const g=P(0,2.42,L*d);pen.face([o[3],o[2],g,g],c,'',1.6);pen.at(q.x,y,q.z,q.yaw+(d>0?0:Math.PI));pen.panel(0x4a4a40,0,.85,L+.012,.07,1.7);pen.at(q.x,y,q.z,q.yaw)}
  for(const k of [sign])k.at(q.x,y,q.z,q.yaw);board(sign,plain.relief,0,1.62,L+.03,2,.38)
 }else if(look==='canopy'){
  for(const x of [-2.4,2.4])for(const z of [-2.4,2.4])pen.tube(0xd7dbd6,x,1.2,z,.045,.045,2.4,6)
  for(let k=0;k<4;k++){const a=k*Math.PI/2,c=Math.cos(a),s=Math.sin(a),R=(p,b,o)=>P(p*c-o*s,b,p*s+o*c),v=[R(-2.7,2.35,2.7),R(2.7,2.35,2.7),R(0,3.7,0),R(0,3.7,0)];pen.face(v,0xf0ece0,'',1.8);pen.face([v[1],v[0],v[2],v[3]],0xc9c5b8,'',1.8);const u=[R(-2.7,2.05,2.7),R(2.7,2.05,2.7),R(2.7,2.36,2.7),R(-2.7,2.36,2.7)];pen.face(u,0x4d86a3,'',1.8);pen.face([u[1],u[0],u[3],u[2]],0x4d86a3,'',1.8);sign.at(q.x,y,q.z,q.yaw+a);if(!(k%2))board(sign,plain.relief,0,2.2,2.72,2.6,.3)}
 }else if(look==='table'){pen.box(0xe3dfd2,0,.74,0,3.2,.06,.8,'wood',1.4);for(const x of [-1.45,1.45])pen.box(steel,x,.37,0,.05,.74,.7);for(let j=0;j<5;j++)pen.box([0xb7a07a,0x4d86a3,0xd8564a,0xe9e6da,0x7fae62][j],-1.2+j*.6,.92,.08*(j%2),.36,.3,.3,'wood',.8)}
 else if(look==='tank'){pen.tube(0x3f78a0,0,.95,0,.78,.78,1.9,14);for(const b of [.5,1,1.5])pen.tube(0x356889,0,b,0,.8,.8,.06,14,'',false);board(sign,plain.water,0,1.25,.8,1,.24);pen.box(steel,0,.4,.84,.08,.12,.16)}
 else if(look==='boxes'){for(const [x,b,z,s] of [[-.4,.3,0,.6],[.3,.3,-.1,.62],[-.05,.9,.02,.58],[.52,.22,.35,.42]])pen.box([0xb08a58,0x9a7a4c,0xa9864f][Math.round(s*10)%3],x,b,z,s,s,s,'wood',1)}
 else if(look==='notice'){for(const x of [-1.4,1.4])pen.tube(steel,x,1,0,.05,.05,2,6);pen.box(0x6b4a34,0,1.35,0,3,1.3,.1,'wood',1.4);pen.box(0x4f8391,0,2.08,0,3.2,.1,.4,'',3,true);board(sign,plain.relief,0,1.8,.06,2.7,.32);board(sign,plain.open,0,1.36,.06,2.7,.34);board(sign,plain.foot,0,.94,.06,2.7,.34)}
 else if(look==='bench'){pen.box(0x9a7049,0,.45,0,1.8,.07,.46,'wood',1.4);for(const x of [-.7,.7])pen.box(0x4c5654,x,.21,0,.08,.44,.4)}
}
// 학교 뒤와 운동장 너머의 솔숲 언덕. 갈 수 없는 먼 배경이다.
function* pines(pen){
 const P=pitch35,dark=[0x2c4a2c,0x34532f,0x27432b,0x3b5a33]
 for(const [x0,z0,x1,z1,high] of [[-210,-196,190,-226,34],[232,-150,206,130,15]]){
  const n=Math.ceil(Math.hypot(x1-x0,z1-z0)/9),at=(t,d,y)=>{const l=Math.hypot(x1-x0,z1-z0),p=place35(P,x0+(x1-x0)*t+(z1-z0)/l*d,z0+(z1-z0)*t-(x1-x0)/l*d);return [p.x,Y+y,p.z]}
  const top=t=>high*(.45+.55*Math.sin(Math.PI*Math.min(1,Math.max(0,t))))*(.86+.14*Math.sin(t*17)+.1*Math.sin(t*41))
  for(let i=0;i<n;i++){
   const a=i/n,b=(i+1)/n
   for(const [d0,d1,k0,k1] of [[0,26,-.25,.55],[26,58,.55,1]])pen.face([at(a,d0,top(a)*k0),at(b,d0,top(b)*k0),at(b,d1,top(b)*k1),at(a,d1,top(a)*k1)],dark[i%4],'',4,null,null,up)
   for(let k=0;k<7;k++){const t=(i+noise(i,k))/n,d=4+54*noise(k,i+3),y=top(t)*(d<26?-.25+.8*d/26:.55+.45*(d-26)/32),p=at(t,d,y),h=7+4.5*noise(i+k,5);pen.at(p[0],p[1],p[2],noise(i,k)*3);pen.tube(dark[(i+k)%4],0,h*.42,0,2.7+noise(k,i),1.5,h*.5,5,'',false);pen.tube(dark[(i+k+1)%4],0,h*.8,0,2.1,.1,h*.5,5,'',false)}
   if(i%5===4)yield
  }
 }
}
// 한 번에 올리면 화면이 끊기므로 학교를 몇 장으로 나눠 조금씩 그린다.
// 넘겨받은 도구는 거리 그림과 같은 것이다.
const half=pitch35.w-2,parts=[
 ...Array.from({length:LANDS},(_,i)=>function*({pens},kit){yield* land(pens.solid,kit,i)}),
 function*({pens}){
  yield* paving(pens)
  for(const {half,points} of school35.streets){yield* lane(pens.road,points,half,.006,0xffffff,'',3,true);yield}
  // 막힌 길 끝에서 학교 옆길로 넘어가는 자리.
  const o=at35(gate+42.6),[x,z]=school35.streets[0].points.at(-1),n=at35(gate+46);yield* lane(pens.road,[[o.x,o.z],[n.x,n.z],[x,z]],6.2,.002,0xffffff,'',3,true,4)
  yield* fences(pens)
 },
 function*(kit){yield* mainHall(kit)},
 function*({pens}){yield* pines(pens.solid)},
 function*(kit){yield* gym(kit);yield* things(kit,q=>q.x<place35(pitch35,-half,0).x)},
 function*(kit){yield* things(kit,q=>q.x>=place35(pitch35,-half,0).x)}
]
function* things(kit,want){let n=0;for(const q of props35)if(q.look&&want(q)){prop(kit.pens,kit,q);if(++n%2===0)yield}}
export const pieces35=parts.length
export function* drawSchool35(kit,i){yield* parts[i](kit,kit)}
