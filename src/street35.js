import {furniture43,gardenField43} from './garden43.js'
import data from './hanjae35.json' with {type:'json'}
import {court43,clearance43,tables43} from './court43.js'
import {indoor35,within35,floor35,climb35,stuff35} from './rooms35.js'
// 이순신광장에서 여수한려초등학교까지 약 4km를 실제 크기로 옮긴 길. 도로
// 중심선과 건물 윤곽은 OpenStreetMap에서, 높이의 흐름은 공개 고도 자료에서
// 가져왔고 폭과 건물 층수는 게임에 맞게 정했다.
// 게임 좌표는 이순신광장을 기준으로 x가 동쪽, z가 남쪽이며 옛 도심과
// 겹치지 않도록 북쪽으로 1km 옮겨 놓았다.
export const far35=z=>z<-600
const clamp=(v,a,b)=>v<a?a:v>b?b:v
const ease=(v,a,b)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)}
const CELL=24,REACH=78,WIDE=1<<12
const cell=(x,z)=>Math.floor(x/CELL)*WIDE+Math.floor(z/CELL)
// 마지막으로 투영한 점의 도로 거리와 옆 거리. 매 프레임 수천 번 부르므로
// 객체를 만들지 않는다.
let along=0,aside=0
function ribbon(raw,step=4){
 let points=raw
 for(let n=0;n<3;n++){
  const next=[points[0]]
  for(let i=1;i<points.length;i++){
   const [a,b]=points[i-1],[c,d]=points[i]
   next.push([a*.75+c*.25,b*.75+d*.25],[a*.25+c*.75,b*.25+d*.75])
  }
  next.push(points.at(-1));points=next
 }
 const even=[points[0]]
 let left=step
 for(let i=1;i<points.length;i++){
  let [a,b]=points[i-1]
  const [c,d]=points[i]
  let n=Math.hypot(c-a,d-b)
  while(n>=left){
   a+=(c-a)*left/n;b+=(d-b)*left/n
   even.push([a,b]);n=Math.hypot(c-a,d-b);left=step
  }
  left-=n
 }
 if(left<step-.4)even.push(points.at(-1))
 const seg=[],cells=new Map()
 let length=0
 for(let i=1;i<even.length;i++){
  const [x,z]=even[i-1],[u,v]=even[i],n=Math.hypot(u-x,v-z)
  seg.push({x,z,tx:(u-x)/n,tz:(v-z)/n,n,s:length});length+=n
 }
 const all=seg.map((_,i)=>i),last=seg.length-1
 for(const [i,q] of seg.entries()){
  const x=q.x+q.tx*q.n*.5,z=q.z+q.tz*q.n*.5
  for(let a=Math.floor((x-REACH)/CELL);a<=Math.floor((x+REACH)/CELL);a++)
   for(let b=Math.floor((z-REACH)/CELL);b<=Math.floor((z+REACH)/CELL);b++){
    const key=a*WIDE+b
    if(!cells.has(key))cells.set(key,[])
    cells.get(key).push(i)
   }
 }
 // 좁은 칸에서 가장 가까울 수 있는 선분만 남긴다. 중심에서의 거리 차이가
 // 칸 대각선보다 크면 칸 어느 곳에서도 순위가 역전되지 않는다.
 // 24m 격자를 정확히 나누고, 양 끝의 연장선 및 같은 거리의 원래 순서는 유지한다.
 const side=CELL/6,cache=last>=12?new Array(1024):null
 const distances=cache&&new Float64Array(seg.length)
 let previous
 function nearby(x,z){
  const a=Math.floor(x/side),b=Math.floor(z/side)
  if(previous?.a===a&&previous.b===b)return previous.list
  const slot=(a*31+b)&1023,entry=cache[slot]
  if(entry?.a===a&&entry.b===b){previous=entry;return entry.list}
  const full=cells.get(cell(x,z))||all,cx=(a+.5)*side,cz=(b+.5)*side
  let best=Infinity
  for(let k=0;k<full.length;k++){
   const i=full[k],q=seg[i],dx=cx-q.x,dz=cz-q.z
   let t=dx*q.tx+dz*q.tz
   if(t<0&&i>0)t=0
   else if(t>q.n&&i<last)t=q.n
   const ex=dx-t*q.tx,ez=dz-t*q.tz
   distances[k]=ex*ex+ez*ez
   best=Math.min(best,distances[k])
  }
  const limit=(Math.sqrt(best)+side*Math.SQRT2+1e-7)**2
  const list=entry?.list||[]
  list.length=0
  for(let k=0;k<full.length;k++)if(distances[k]<=limit)list.push(full[k])
  previous=cache[slot]={a,b,list}
  return list
 }
 return {seg,length,probe(x,z){
  const near=cache?nearby(x,z):cells.get(cell(x,z))||all
  let best=Infinity,negative=false
  for(let k=0;k<near.length;k++){
   const i=near[k],q=seg[i],dx=x-q.x,dz=z-q.z
   let t=dx*q.tx+dz*q.tz
   if(t<0&&i>0)t=0
   else if(t>q.n&&i<last)t=q.n
   const ex=dx-t*q.tx,ez=dz-t*q.tz,far=ex*ex+ez*ez
   if(far<best){best=far;along=q.s+t;negative=ez*q.tx-ex*q.tz<0}
  }
  aside=negative?-Math.sqrt(best):Math.sqrt(best)
 },probe35(x,z){this.probe(x,z);return along},at(s,u=0){
  const i=clamp(Math.floor(s/step),0,last)
  let q=seg[i]
  if(s<q.s&&i>0)q=seg[i-1]
  const t=s-q.s
  return {x:q.x+q.tx*t-q.tz*u,z:q.z+q.tz*t+q.tx*u,yaw:Math.atan2(q.tx,-q.tz)}
 }}
}
// 1m 간격 표. 조절점 사이를 잇고 앞뒤로 부드럽게 다듬는다.
function table(size,points,blur=0){
 const a=new Float32Array(size+1)
 for(let s=0,i=1;s<=size;s++){
  while(i<points.length-1&&points[i][0]<s)i++
  const [p,v]=points[i-1],[q,w]=points[i]
  a[s]=v+(w-v)*clamp((s-p)/(q-p||1),0,1)
 }
 for(let n=0;n<(blur?2:0);n++){
  const b=Float64Array.from(a)
  let sum=0
  for(let k=-blur;k<=blur;k++)sum+=b[clamp(k,0,size)]
  for(let s=0;s<=size;s++){
   a[s]=sum/(2*blur+1)
   sum+=b[clamp(s+blur+1,0,size)]-b[clamp(s-blur,0,size)]
  }
 }
 return s=>{
  s=clamp(s,0,size)
  const i=Math.min(size-1,Math.floor(s))
  return a[i]+(a[i+1]-a[i])*(s-i)
 }
}
// 크게 꺾이는 모퉁이 앞뒤에 점을 더해 곡선이 안쪽으로 깊이 파고들지 않게 한다.
function corners(raw){
 const out=[raw[0]]
 for(let i=1;i<raw.length-1;i++){
  const [a,b,c]=[raw[i-1],raw[i],raw[i+1]],m=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.hypot(c[0]-b[0],c[1]-b[1])
  const turn=Math.abs(Math.atan2((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]),(b[0]-a[0])*(c[0]-b[0])+(b[1]-a[1])*(c[1]-b[1])))
  if(turn>.6&&m>16)out.push([b[0]-(b[0]-a[0])*8/m,b[1]-(b[1]-a[1])*8/m])
  out.push(b)
  if(turn>.6&&n>16)out.push([b[0]+(c[0]-b[0])*8/n,b[1]+(c[1]-b[1])*8/n])
 }
 out.push(raw.at(-1))
 return out
}
// 여객선터미널길에서 충무로까지는 실제 도로가 자료의 선보다 조금 북쪽에 있다.
// 남쪽 건물 외벽을 넘지 않도록 그만큼 옮긴다.
const shifted=data.main.flatMap(p=>p[0]===-417.1&&p[1]===-1008?[[-352,-1006.4],[-417.1,-1010.5]]:[p])
export const main35=ribbon(corners(shifted))
const span=Math.ceil(main35.length)
const mark=([x,z])=>{main35.probe(x,z);return {s:along,u:aside}}
const S=(x,z)=>mark([x,z]).s,X=x=>mark(data.main.find(p=>Math.abs(p[0]-x)<.2)).s
export const portal35=data.tunnel.map(p=>mark(p).s)
const [P0,P1]=portal35
// 34.7.0 시험 구간의 시작과 끝. 이 사이의 시설은 예전 기록을 위해 그대로 둔다.
export const trial35=[S(-1474,-1549),P1+56]
const [T0]=trial35
const gate=S(...data.school.gate)
export const begin35=S(44,-974),finish35=gate+20
export const tube35={half:4.7,wall:2.5,rise:4.1}
const mean=list=>list.reduce((n,v)=>n+v,0)/list.length
// 지형이 바뀌는 자리들. 길 거리(m)로 적는다.
const quay=[S(-46,-987),S(-274,-998)],turn=S(-417.1,-1008)
export const rotary35=data.rotary.map(([x,z,r],i)=>({x,z,ring:r,s:mean(main35.seg.filter(q=>Math.hypot(q.x-x,q.z-z)<r+1.5).map(q=>q.s)),island:[8.2,12.4][i],road:[20.6,25.4][i],outer:[24.4,29.6][i]}))
const [R1,R2]=rotary35,bridge=[S(-579.3,-1399.2),S(-606.1,-1409.6)],cross=[S(-700,-1413.9),S(-732,-1413.8)],bend=S(-2638.5,-2118)
export const places35={quay,turn,bridge,cross,bend,gate,trial:T0}
// 반대 방향 차로. 앞의 것은 한재터널로 올라가는 길 왼쪽, 뒤의 것은 터널을 나온
// 뒤 왼쪽에 있다. 둘 다 막힌 하행 터널 입구에서 끝난다.
const westward=data.down,closed=[-1809.6,-1601]
export const side35=ribbon([...westward,closed])
side35.probe(...westward.at(-1))
export const sidePortal35=along
const eastward=data.west.filter(p=>p[0]>-2360)
export const west35=ribbon([...eastward,[-2102.8,-1814.4]])
west35.probe(...eastward.at(-1))
export const westPortal35=along
const gapOf=(road,to)=>table(span,road.seg.filter(q=>q.s<to).map(q=>{const {s,u}=mark([q.x,q.z]);return [s,-u]}).sort((a,b)=>a[0]-b[0]))
const gapEast=gapOf(side35,1e9),gapWest=gapOf(west35,1e9)
export const gap35At=s=>s<(P0+P1)*.5?gapEast(s):gapWest(s)
// 두 방향이 갈라지는 지점과 그 사이 쐐기 모양의 녹지.
export const fork35=(()=>{for(let s=T0;s<P0;s++)if(gapEast(s)>11.2)return s})()
export const merge35=(()=>{for(let s=P1+60;s<R2.s;s++)if(gapWest(s)<11.2)return s})()
const alongOf=(road,s,u)=>{const p=main35.at(s,u);road.probe(p.x,p.z);return along}
const sideStart=alongOf(side35,fork35-24,-gapEast(fork35-24)),westStart=alongOf(west35,merge35+24,-gapWest(merge35+24))
export const lane35=3.5
const footway=6.6
// 단면 표. [어디부터, 값]을 늘어놓으면 경계에서 짧게 이어 붙인다.
const steps=(list,blur=0,soft=4)=>table(span,list.flatMap(([s,v],i)=>i?[[s-soft,list[i-1][1]],[s+soft,v]]:[[s,v]]),blur)
const split=s=>s>cross[1]&&s<=fork35||s>=merge35&&s<R2.s-16
export const split35=split
// 중심선에서 차도 끝까지의 폭. 나뉜 길에서는 반대 차로까지 한 장으로 본다.
const roadRight=steps([[0,3.9],[turn,6.4],[R1.s,7],[cross[1]+6,3.86],[R2.s,9.2],[bend,6.2]])
const roadHalf=steps([[0,3.9],[turn,6.4],[R1.s,7],[cross[1]+6,3.86],[R2.s,9.2],[bend,6.2]])
const southEdge=s=>gap35At(s<(P0+P1)*.5?Math.min(s,P0):s)+5.3
const outerRight=steps([[0,8],[quay[0]-20,8.6],[turn,12.6],[R1.s,13],[bridge[0]-2,10],[bridge[1]+2,13],[cross[1],12.8],[S(-1097,-1425),8.8],[T0-14,footway],[R2.s,13.4],[bend,12.4]])
const outerLeft=steps([[0,8],[quay[0]-20,8.6],[turn,12.6],[R1.s,13],[bridge[0]-2,10],[bridge[1]+2,13],[cross[0],12],[R2.s,13.4],[bend,12.4]])
// 물가. 안벽 끝까지의 옆 거리이며 바다가 없는 곳은 0이다.
const shoreAt=table(span,data.coast.filter(([x,z])=>z<-930&&x>-275).map(p=>{const {s,u}=mark(p);return [s,-u]}).sort((a,b)=>a[0]-b[0]))
export const sea35=.9
const shoreEnd=[0,quay[1]]
export const shore35=s=>s>=shoreEnd[0]&&s<=shoreEnd[1]?shoreAt(s):0
// 연등천. 두 기슭이 길을 비스듬히 가로지르는 선을 s=a+k*u로 적는다.
const bankLine=points=>{
 const list=points.map(mark).filter(q=>q.u&&Math.abs(q.u)<130),[a,b]=[list.reduce((m,q)=>q.u<m.u?q:m),list.reduce((m,q)=>q.u>m.u?q:m)],k=(b.s-a.s)/(b.u-a.u)
 return {s:a.s-a.u*k,k}
}
export const stream35={east:bankLine([[-594.2,-1319],[-574.6,-1495]]),west:bankLine([[-614.3,-1322],[-591.6,-1498]])}
export const inStream35=(s,u)=>s>stream35.east.s+stream35.east.k*u&&s<stream35.west.s+stream35.west.k*u&&Math.abs(u)<130
const round35=[{id:1188,at:[-3024.7,-2757.1],r:2.1}]
const house=data.buildings.map(([kind,...v],id)=>{
 const ring=[]
 for(let i=0;i<v.length;i+=2)ring.push([v[i],v[i+1]])
 // 한려관 별채는 정문 쪽 모서리가 둥글다.
 const bend=round35.find(r=>r.id===id)
 if(bend){
  const [x,z]=bend.at,k=ring.reduce((m,[a,b],i)=>Math.hypot(a-x,b-z)<Math.hypot(ring[m][0]-x,ring[m][1]-z)?i:m,0),v=ring[k],toward=p=>{const n=Math.hypot(p[0]-v[0],p[1]-v[1]);return [v[0]+(p[0]-v[0])/n*bend.r,v[1]+(p[1]-v[1])/n*bend.r]}
  const a=toward(ring[(k-1+ring.length)%ring.length]),b=toward(ring[(k+1)%ring.length]);ring.splice(k,1,...[0,1,2,3,4,5,6].map(i=>{const t=i/6,q=1-t;return [q*q*a[0]+2*q*t*v[0]+t*t*b[0],q*q*a[1]+2*q*t*v[1]+t*t*b[1]]}))
 }
 // 가장 작은 회전 사각형. 지붕과 충돌에 함께 쓴다.
 let box=null
 for(let i=0;i<ring.length;i++){
  const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length],n=Math.hypot(c-a,d-b)
  if(n<1)continue
  const tx=(c-a)/n,tz=(d-b)/n
  let l=Infinity,r=-Infinity,f=Infinity,k=-Infinity
  for(const [x,z] of ring){
   const p=x*tx+z*tz,q=z*tx-x*tz
   l=Math.min(l,p);r=Math.max(r,p);f=Math.min(f,q);k=Math.max(k,q)
  }
  const area=(r-l)*(k-f)
  if(!box||area<box.area)box={area,x:(l+r)*.5*tx-(f+k)*.5*tz,z:(l+r)*.5*tz+(f+k)*.5*tx,w:(r-l)*.5,h:(k-f)*.5,yaw:Math.atan2(tz,tx)}
 }
 let area=0
 for(let i=0;i<ring.length;i++){const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length];area+=a*d-c*b}
 const {s,u}=mark([box.x,box.z])
 return {id,kind,ring:area<0?ring.reverse():ring,area:Math.abs(area)*.5,box,s,u}
})
export const houses35=house
const trim={left:new Float32Array(span+1).fill(99),right:new Float32Array(span+1).fill(99)}
for(const {ring,box,u:from} of house){
 if(Math.abs(from)-Math.hypot(box.w,box.h)>20)continue
 const ends=ring.map(mark)
 for(let i=0;i<ring.length;i++){
  const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length],far=Math.hypot(c-a,d-b),n=Math.ceil(far*1.2),e=ends[i],f=ends[(i+1)%ring.length]
  // 길에서 멀리 있는 변은 폭에 영향을 주지 않는다.
  if(Math.min(Math.abs(e.u),Math.abs(f.u))-far*.5>17)continue
  for(let j=0;j<=n;j++){
   const {s,u}=mark([a+(c-a)*j/n,b+(d-b)*j/n]),list=u<0?trim.left:trim.right
   if(s<0||s>P0-3&&s<P1+3)continue
   for(let k=Math.floor(s)-1;k<=s+2;k++)if(k>=0&&k<=span)list[k]=Math.min(list[k],Math.abs(u)-.25)
  }
 }
}
// 도로에서 가장 가까운 건물까지의 옆 거리. 담장과 옹벽을 고를 때 쓴다.
export const nearest35={left:trim.left,right:trim.right}
export const school35=data.school
// 학교 부지. 실제 담장 선을 쓰되 정문 남쪽 모퉁이만 보도 폭만큼 안으로 들인다.
export const yard35=(()=>{
 const ring=school35.yard.slice(0,-1).map(p=>[...p]),i=ring.findIndex(p=>p[0]===-3016.5),[a,b]=[ring[i],ring[i+1]],n=Math.hypot(b[0]-a[0],b[1]-a[1])
 ring[i]=[a[0]+(b[0]-a[0])/n*1.3,a[1]+(b[1]-a[1])/n*1.3]
 return ring
})()
const yardBox=[0,1].flatMap(k=>[Math.min(...yard35.map(p=>p[k])),Math.max(...yard35.map(p=>p[k]))])
// 담장 안쪽이면 담까지의 거리, 바깥이면 음수.
export function campus35(x,z){
 if(x<yardBox[0]-9||x>yardBox[1]+9||z<yardBox[2]-9||z>yardBox[3]+9)return -9
 let near=Infinity,inside=false
 for(let k=0,j=yard35.length-1;k<yard35.length;j=k++){
  const [a,b]=yard35[k],[c,d]=yard35[j],ex=c-a,ez=d-b,t=clamp(((x-a)*ex+(z-b)*ez)/(ex*ex+ez*ez),0,1),dx=x-a-t*ex,dz=z-b-t*ez
  near=Math.min(near,dx*dx+dz*dz)
  if((b>z)!==(d>z)&&x<ex*(z-b)/ez+a)inside=!inside
 }
 near=Math.sqrt(near);return inside?near:Math.max(-9,-near)
}
// 학교 옆을 지나는 동안 오른쪽 보도는 담장 앞에서 끝난다.
const fence=s=>{if(s<gate-38)return 99;for(let u=6.4;u<13;u+=.05){const p=main35.at(s,u);if(campus35(p.x,p.z)>0)return u-.22}return 99}
const row=fn=>table(span,Array.from({length:span+1},(_,s)=>[s,fn(s)]))
const inTube=s=>ease(s,P0-1.5,P0+.5)*(1-ease(s,P1-.5,P1+1.5))
const tubeWidth=(s,wide)=>wide+(tube35.half-wide)*inTube(s)
export const right35=row(s=>Math.min(trim.right[s],tubeWidth(s,outerRight(s)),fence(s)))
export const left35=row(s=>{
 if(s<cross[1])return Math.min(trim.left[s],shore35(s)>0&&s>quay[0]?shore35(s)-.7:outerLeft(s))
 if(s<fork35)return Math.min(trim.left[s],southEdge(s))
 if(s<fork35+4)return southEdge(s)+(4.7-southEdge(s))*ease(s,fork35,fork35+4)
 if(s<merge35)return s>merge35-4?footway+(southEdge(s)-footway)*ease(s,merge35-4,merge35):tubeWidth(s,s>P1?footway:4.7)
 return Math.min(trim.left[s],split(s)?southEdge(s):outerLeft(s))
})
// 차도 끝. 좁은 골목 어귀에서는 벽 앞에서 멈춘다.
export const asphalt35=(s,d)=>d>0?Math.min(roadRight(s),right35(s)-.35):Math.min(split(s)?gap35At(s)+3.86:roadHalf(s),left35(s)-.35)

// 길 말고도 걸을 수 있는 곳: 골목과 교차로, 광장, 로터리.
const stub=(q,half,road,to)=>({...q,road,half,from:0,to})
export const alleys35=data.alleys.map(({name,points},i)=>{
 const road=ribbon(points,2)
 return stub({name,kind:'alley'},[2.05,1.95,2.5][i],road,Math.min(road.length-1,[38,40,42][i]))
})
for(const {name,kind,half,points} of data.cross){
 const road=ribbon(points,2),wide=half>2.5
 // 큰길 가장자리에서 조금 들어간 곳에 막힌 자리를 둔다.
 let to=0,edge=0
 for(let t=2;t<road.length-1;t+=1){
  const p=road.at(t,0),{s,u}=mark([p.x,p.z]),out=Math.abs(u)-(u>0?right35(s):left35(s))
  const disc=rotary35.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<q.outer+1)
  if(!edge&&out>0&&!disc)edge=t
  if(edge&&t-edge>=(half>5?20:wide?17:14)){to=t;break}
 }
 if(to)alleys35.push({...stub({name,kind,wide},half,road,to),edge})
}
// 정문으로 들어가는 짧은 길. 교문은 열려 있고 운동장으로 이어진다.
const path=ribbon(data.school.path,2)
export const gatePath35={name:'정문',kind:'gate',wide:false,road:path,half:3.4,from:0,to:14.6,edge:9.6}
alleys35.push(gatePath35)
const plaza=[{kind:'plaza',x:-3,z:-1017,w:35,h:32},{kind:'plaza',x:-2,z:-965,w:41,h:19}]
export const plazas35=plaza
const discs=rotary35.map(q=>({kind:'disc',x:q.x,z:q.z,r:q.outer}))
const areas=new Map(),areaKey=s=>Math.floor(s/16)
function register(area,points){
 const keys=new Set()
 for(const [x,z] of points){const {s}=mark([x,z]);for(let k=areaKey(s-12);k<=areaKey(s+12);k++)keys.add(k)}
 for(const k of keys){if(!areas.has(k))areas.set(k,[]);areas.get(k).push(area)}
}
for(const q of alleys35){
 const list=[];for(let t=0;t<=q.to+1;t+=3)for(const u of [-q.half,0,q.half]){const p=q.road.at(t,u);list.push([p.x,p.z])}
 register(q,list)
}
const campus={kind:'campus'}
// 본관 안. 긴 벽의 자리가 정해지기 전에는 비어 있다.
let inner=null,annex=null
// 한려관 좌표는 본관 층·계단 계산에 섞지 않는다.
export function courtPoint43(x,z){
 if(!annex||Math.abs(x-annex.x)+Math.abs(z-annex.z)>27)return null
 const u=x-annex.x,v=z-annex.z
 return [u*annex.c+v*annex.s,v*annex.c-u*annex.s]
}
export function inGym43(x,z){
 const p=courtPoint43(x,z)
 return p&&p[1]<court43.edge&&clearance43(...p)>0?p:null
}
// 보행자는 건물 윤곽 안에서도 열린 체육관과 복도·교실을 이용한다.
// 화단이나 건물 밖 소품을 놓을 때는 빈 교실도 건물로 봐야 하므로 윤곽 거리만 쓴다.
export function facade35(x,z){
 const p=courtPoint43(x,z)
 return Math.max(footprint35(x,z),Math.min(5,p?clearance43(...p):rooms35At(x,z)))
}
const local=(x,z)=>{const a=x-inner.x,b=z-inner.z;return [a*inner.c+b*inner.s,b*inner.c-a*inner.s]}
export const rooms35At=(x,z)=>{if(!inner||Math.abs(x-inner.x)+Math.abs(z-inner.z)>76)return -99;const p=local(x,z);return indoor35(p[0],p[1])}
{const list=[];for(let x=yardBox[0];x<yardBox[1];x+=3)for(let z=yardBox[2];z<yardBox[3];z+=3)if(campus35(x,z)>-3)list.push([x,z]);register(campus,list)}
for(const q of plaza){const list=[];for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)list.push([q.x+q.w*i/4,q.z+q.h*j/4]);register(q,list)}
for(const q of discs){const list=[];for(let a=0;a<6.28;a+=.26)for(const r of [.4,.8,1])list.push([q.x+Math.sin(a)*q.r*r,q.z+Math.cos(a)*q.r*r]);register(q,list)}
// 건물 외벽까지의 거리. 안쪽이면 음수다. 5m보다 멀면 5로 본다.
const walls=new Map(),wallKey=(x,z)=>Math.floor(x/16)*WIDE+Math.floor(z/16)
for(const q of house){
 const xs=q.ring.map(p=>p[0]),zs=q.ring.map(p=>p[1])
 for(let i=Math.floor((Math.min(...xs)-5)/16);i<=Math.floor((Math.max(...xs)+5)/16);i++)for(let j=Math.floor((Math.min(...zs)-5)/16);j<=Math.floor((Math.max(...zs)+5)/16);j++){
  const key=i*WIDE+j;if(!walls.has(key))walls.set(key,[]);walls.get(key).push(q.ring)
 }
}
export function footprint35(x,z){
 const list=walls.get(wallKey(x,z));let best=5
 if(list)for(let i=0;i<list.length;i++){
  const ring=list[i];let near=Infinity,inside=false
  for(let k=0,j=ring.length-1;k<ring.length;j=k++){
   const [a,b]=ring[k],[c,d]=ring[j],ex=c-a,ez=d-b,t=clamp(((x-a)*ex+(z-b)*ez)/(ex*ex+ez*ez||1),0,1),dx=x-a-t*ex,dz=z-b-t*ez
   near=Math.min(near,dx*dx+dz*dz)
   if((b>z)!==(d>z)&&x<ex*(z-b)/ez+a)inside=!inside
  }
  near=Math.sqrt(near);best=Math.min(best,inside?-near:near)
 }
 return best
}
function areaField(q,x,z){
 if(q===campus)return campus35(x,z)
 if(q.kind==='plaza')return Math.min(q.w-Math.abs(x-q.x),q.h-Math.abs(z-q.z))
 if(q.kind==='disc')return q.r-Math.hypot(x-q.x,z-q.z)
 const o=q.road.seg[0]
 if(Math.abs(x-o.x)+Math.abs(z-o.z)>112)return -99
 q.road.probe(x,z)
 return Math.min(q.half-Math.abs(aside),along-q.from,q.to-along)
}
// 갈림길, 광장, 로터리 안쪽으로 얼마나 들어와 있는지. 밖이면 음수다.
export function area35(x,z,s=S(x,z),least=-99,skip=null){
 const list=areas.get(areaKey(s));let best=least
 if(list)for(let i=0;i<list.length;i++){
  if(list[i]===skip)continue
  const n=areaField(list[i],x,z)
  if(n>best)best=Math.max(best,Math.min(n,list[i]===campus?facade35(x,z):footprint35(x,z)))
 }
 return best
}
// 양수면 걸을 수 있는 길 안쪽이고 값은 가장자리까지의 거리(m)다.
export function field35(x,z){
 main35.probe(x,z)
 const s=along,u=aside
 let best=Math.min(right35(s)-u,u+left35(s),s-begin35,finish35-s)
 if(u<0&&s>fork35-40&&s<P0+6){
  side35.probe(x,z)
  best=Math.max(best,Math.min(aside+5.3,4.3-aside,along-sideStart,side35.length-along))
 }else if(u<0&&s>P1&&s<merge35+40){
  west35.probe(x,z)
  best=Math.max(best,Math.min(5.3-aside,aside+4.3,along-westStart,west35.length-along))
 }
 if(s>3759&&s<3824&&u< -9)best=Math.max(best,Math.min(gardenField43(s,u),footprint35(x,z)))
 if(areas.has(areaKey(s))){
  best=area35(x,z,s,best)
  for(const q of rotary35)if(Math.abs(q.s-s)<60)best=Math.min(best,Math.hypot(x-q.x,z-q.z)-q.island)
 }
 return best
}
// 공개 고도 자료(SRTM)의 흐름을 따라 손으로 고른 길 높이와 양쪽 산비탈 기울기.
const height=table(span,[
 [0,3.2],[turn,3.4],[turn+190,4.2],[R1.s-36,5.2],[R1.s+36,5.2],[bridge[0]-8,5.7],[bridge[1]+8,5.7],[cross[0]-14,6.4],[cross[1]+14,6.8],
 [S(-803,-1414),11.6],[S(-853,-1414),16.4],[S(-903,-1414),21.4],[S(-953,-1416),26.5],[S(-1003,-1418),31.5],[S(-1053,-1420),36.5],[S(-1103,-1427),41.6],[S(-1150,-1447),46.8],[S(-1194,-1466),51.8],
 [S(-1239,-1486),56.8],[S(-1284,-1507),61.9],[S(-1330,-1527),67],[S(-1370,-1540),70.8],[X(-1409.4),74.5],[X(-1495.7),82.5],[X(-1578.3),91],[X(-1669.5),100.5],[X(-1755.6),109.5],
 [P0,117.5],[P0+30,119],[P1-30,122.5],[P1,122.8],[P1+45,121.2],[P1+130,113.6],[P1+234,104.9],[P1+334,96.4],[R2.s-78,87],[R2.s+38,87],
 [R2.s+130,88.6],[bend-36,91.8],[bend+38,91.8],[bend+100,90.6],[bend+220,85],[bend+370,76],[bend+485,70],[bend+630,64],[gate,60],[span,59.4]
],16)
const M0=cross[1]+20
const hillNorth=table(span,[[M0,0],[S(-1097,-1425),.03],[S(-1331,-1528),.12],[T0,.18],[X(-1578.3),.23],[X(-1669.5),.24],[P0,.2],[P0+120,.18],[P1,.32],[P1+90,.36],[merge35+60,.2],[R2.s-50,0]],10)
export const north35=s=>hillNorth(s)
export const south35=s=>hillSouth(s)
const hillSouth=table(span,[[M0,0],[S(-1331,-1528),-.05],[T0,-.07],[X(-1518.3),-.08],[X(-1578.3),.02],[X(-1669.5),.1],[P0,.18],[P1,.17],[P1+90,.2],[merge35+60,.12],[R2.s-50,0]],10)
const slope=v=>v<=0?0:v*v/(v+7)
// 운동장은 정문 높이로 고르고, 담장 안쪽 몇 걸음에서 길 높이와 부드럽게 잇는다.
// 본관 마당은 운동장보다 한 단 높다. 가운데는 스탠드가 단을 만들고 양쪽은 오르막 통로다.
export const level35=height(gate),RISE=1.4
export function rise35(x,z,n=campus35(x,z)){
 if(n<=2)return 0
 const a=x-pitch35.x,b=z-pitch35.z,c=Math.cos(pitch35.yaw),d=Math.sin(pitch35.yaw),k=ease(Math.abs(a*c+b*d),35.5,46)
 return RISE*ease(a*d-b*c,23.4-9.4*k,27.8+3.2*k)*ease(n,2,15)
}
function ground(s,u,x,z){
 const y=height(s)
 if(u>6&&s>gate-40){
  const n=campus35(x,z),w=Math.max(ease(n,0,4),ease(u,30,60)*ease(s,gate-31,gate-11))
  return y+(level35+rise35(x,z,n)-y)*w
 }
 if(u>8)return s<M0-20?y:y+hillNorth(s)*slope(Math.min(u,125)-9)
 if(u>-8||s<M0-20)return y
 const edge=s<P0?southEdge(s)+1.6:s<P1?34+(8-34)*ease(s,P0,P0+30):8+(southEdge(s)+1.6-8)*ease(s,P1+4,P1+34)
 return u<-edge?y+hillSouth(s)*slope(Math.min(-u,125)-edge):y
}
// 보도는 차도보다 한 뼘 높다. 터널 안과 광장, 로터리, 교차로는 바닥이 고르다.
export const kerb35=.1
const outside=s=>s>P0-.05&&s<P1+.05?0:1
// 보도가 끊기는 자리. 길을 비스듬히 만나는 골목은 s=s0+k*u로 기울인다.
export const cuts35=[1,-1].map(d=>{
 const list=[{s:0,k:0,w:quay[0]-22,flat:true}]
 if(d<0)list.push({s:(quay[0]-22+quay[1])*.5,k:0,w:(quay[1]-quay[0]+22)*.5,flat:true})
 // 둘째 로터리 앞은 길이 급히 꺾여 왼쪽 보도 턱을 일찍 끊는다.
 for(const q of rotary35){const lead=d<0&&q===R2?17:0;list.push({s:q.s-lead/2,k:0,w:q.outer+3+lead/2,flat:true})}
 for(const q of alleys35){
  if(!q.wide&&q.kind!=='gate')continue
  const a=q.road.at(q.edge-2,0),b=q.road.at(q.edge+2,0),m=mark([a.x,a.z]),n=mark([b.x,b.z])
  if(Math.sign(n.u)!==d||Math.abs(n.u-m.u)<.8)continue
  const k=(n.s-m.s)/(n.u-m.u);if(Math.abs(k)>1.6)continue
  list.push({s:m.s-m.u*k,k,w:q.half*Math.hypot(1,k),name:q.name,half:q.half})
 }
 return list
})
const cutAt=cuts35.map((list,i)=>{
 const out=new Map(),d=i?-1:1
 for(const q of list)for(let k=Math.floor((q.s-q.w-Math.abs(q.k)*40)/16);k<=Math.floor((q.s+q.w+Math.abs(q.k)*40)/16);k++){if(!out.has(k))out.set(k,[]);out.get(k).push(q)}
 return out
})
export function cut35(s,u){
 const list=cutAt[u>0?0:1].get(Math.floor(s/16))
 if(list)for(let i=0;i<list.length;i++){const q=list[i];if(Math.abs(s-q.s-q.k*u)<q.w)return q}
 return null
}
function kerb(s,u){
 const v=u>0?u:-u
 if(v<(u>0?3.5:1))return 0
 // 두 길 사이의 녹지는 턱이 없고 바깥쪽 보도만 높다.
 const edge=u>0?asphalt35(s,1):s>cross[1]&&s<P0-3?gapEast(s)+3.86:s>P1&&s<merge35?gapWest(s)+3.86:asphalt35(s,-1)
 return v<=edge||cut35(s,u)?0:kerb35*ease(v,edge,edge+.14)*outside(s)
}
// 턱을 뺀 노면 높이. 차도와 비탈을 그릴 때 쓴다.
export function ground35(x,z){main35.probe(x,z);return ground(along,aside,x,z)}
const surface=(s,u,x,z)=>ground(s,u,x,z)+(u>7.5&&s>gate-40&&campus35(x,z)>0?0:kerb(s,u))
// 본관 안이면 벽을 기준으로 한 자리, 아니면 null.
export function indoors35(x,z){if(!inner||Math.abs(x-inner.x)+Math.abs(z-inner.z)>76)return null;const p=local(x,z);return within35(p[0],p[1])?p:null}
export function height35(x,z){
 const p=indoors35(x,z)
 if(p)return level35+RISE+floor35(p[0],p[1])
 const spot=courtPoint43(x,z)
 if(spot&&clearance43(...spot)>0)return level35+court43.level*clamp((court43.edge+1.08-spot[1])/1.08,0,1)
 main35.probe(x,z);return surface(along,aside,x,z)
}
const outdoor=(x,z)=>{main35.probe(x,z);return surface(along,aside,x,z)}
const portalEast=mark(westward.at(-1)).s,portalWest=mark(eastward.at(-1)).s
// 지면 위에 깎은 비탈과 터널 위 산을 더한 겉모습 높이.
export function terrain35(x,z){
 main35.probe(x,z)
 const s=along,u=aside
 let y=ground(s,u,x,z)
 if(s<S0)return inStream35(s,u)&&(u>right35(s)||u<-left35(s))||shore35(s)>0&&-u>shore35(s)?-1.4:y
 if(s>merge35+90)return y
 const bend=ease(-u,11,26),from=P0-(P0-portalEast-5)*bend,to=P1+(portalWest-5-P1)*bend,deep=Math.min(s-from,to-s)
 if(deep>0){
  const fall=v=>1-ease(Math.abs(v),9.5,22)
  let cap=s>P0&&s<P1?fall(u):0
  if(s<P0+90){side35.probe(x,z);if(along>sidePortal35+4)cap=Math.max(cap,fall(aside))}
  if(s>P1-90){west35.probe(x,z);if(along>westPortal35+4)cap=Math.max(cap,fall(aside))}
  let rise=Math.min(31,deep*.62+cap*8.4)
  // 입구 앞쪽 비탈은 도로에서 멀어질수록 높아진다.
  if(s<P0||s>P1)rise=Math.min(rise,Math.max(0,-u-6)*.74)
  y+=rise
 }
 const out=-field35(x,z)
 if(out>3.2)y+=Math.min(5.5,(out-3.2)*.4)*ease(s,S0,S0+40)*(1-ease(s,merge35,merge35+80))
 return y
}
const S0=X(-1611.7)+12
export const where35=(x,z)=>{main35.probe(x,z);return {s:along,u:aside}}
export const at35=(s,u)=>main35.at(s,u)
// 건물 안에서는 벽 너머 다른 층의 높이가 섞이지 않게 계단의 기울기만 쓴다.
export function grade35(x,z,yaw){
 const p=indoors35(x,z);if(p)return -climb35(p[0],p[1])*Math.cos(yaw-inner.yaw)
 return (outdoor(x+Math.sin(yaw)*1.4,z-Math.cos(yaw)*1.4)-outdoor(x-Math.sin(yaw)*1.4,z+Math.cos(yaw)*1.4))/2.8
}
export function tunnel35(x,z){
 if(!far35(z))return 0
 main35.probe(x,z)
 return Math.abs(aside)>6||along<P0||along>P1?0:Math.min(along-P0,P1-along)+.01
}
export const vault35=u=>tube35.wall+tube35.rise*Math.sqrt(Math.max(0,1-(u/(tube35.half+.45))**2))
// 길 거리 s, 옆 거리 u(진행 방향 오른쪽이 양수), 반폭, 반길이, 높이, 종류, 도로 기준 회전.
const B=s=>-gapEast(s)
const noise=(a,b=0)=>{const n=Math.sin(a*127.1+b*311.7)*43758.5453;return n-Math.floor(n)}
const placed=[
 [T0+34,B(T0+34)-.6,1.42,4.7,3.2,'bus',.05],[T0+58,2.4,.98,2.45,1.75,'van',.22],
 [T0+79,B(T0+79)+1.2,.98,2.4,1.7,'van',-.42],[T0+97,.2,1.9,.5,1,'barrier',0],
 [T0+126,1.7,.98,2.4,1.72,'van',2.7],[T0+149,B(T0+149)-1.4,1.9,.5,1,'barrier',.12],
 [fork35-16,.6,1.42,4.7,3.2,'bus',1.02],[fork35+34,-1.9,.98,2.4,1.7,'van',.16],
 [fork35+62,2.1,1.9,.5,1,'barrier',-.1],[fork35+91,1.9,.98,2.45,1.75,'van',-.24],
 [P0-24,-2.5,1.9,.5,1,'barrier',.06],[P0-12,3,1.9,.5,1,'barrier',-.08],
 [P0+27,2.3,.98,2.4,1.7,'van',.1],[P0+46,-2.5,.98,2.4,1.7,'van',-.18],
 [P0+79,2.55,1.42,4.7,3.2,'bus',.04],[P0+107,-2.2,1.9,.5,1,'barrier',0],
 [P0+131,2.5,.98,2.4,1.7,'van',.35],[P0+137,-3,.98,2.45,1.75,'van',-.12],
 [P1-13,1.9,1.9,.5,1,'barrier',.08],[P1+13,-2.4,.98,2.4,1.7,'van',-.3]
]
// 경유지. 지나온 마지막 경유지에서 다시 시작한다.
export const stops35=[
 ['이순신광장',begin35+16],['여객선터미널 앞',S(-250,-997)],['충무로 입구',turn+13],['충무동로터리',R1.s+32],['서시장 앞',bridge[1]+34],
 ['한재사거리',cross[1]+16],['한재로 오르막',S(-1097,-1425)],['고갯길 중턱',T0+9],['한재터널 동쪽 입구',P0-6],['한재터널 서쪽 출구',P1+7],
 ['한재로 내리막',merge35+12],['한재터널로터리',R2.s+36],['여문1로 입구',bend+16],['여서2로 앞',S(-2776,-2350)],['여문문화의 거리',S(-2916.7,-2563.7)-7],['여수한려초등학교 정문',gate]
]
// 길가 시설을 비워 두는 자리.
export const depots35=[S(-409,-1165),bridge[1]+58,S(-985,-1417),S(-1290,-1510),T0+176,P1+84,merge35+52,R2.s+92,bend+96,S(-2800,-2386),S(-2936,-2592)+8]
export const blocks35=[]
function block(p,w,h,height,kind,yaw,seed=blocks35.length){
 const q={x:p.x,z:p.z,w,h,height,kind,yaw,c:Math.cos(yaw),s:Math.sin(yaw),seed}
 blocks35.push(q);return q
}
// 광장의 거북선과 둥근 전시관. 막힌 자리는 건물 윤곽 자료가 이미 정한다.
const landmark=(x,z)=>({x,z,id:houses35.find(h=>Math.hypot(h.box.x-x,h.box.z-z)<8&&h.area>200).id})
export const ship35=landmark(-7.9,-960.2),stage35=landmark(17.1,-1006.7)
for(const [s,u,w,h,tall,kind,turn] of placed){const p=at35(s,u);block(p,w,h,tall,kind,p.yaw+turn)}
// 갈림목의 충격 흡수통과 하행 터널을 막은 컨테이너.
for(const [s,u] of [[2.6,-6.5],[4.2,-5.8],[4.2,-7.3],[5.9,-5.5],[5.9,-6.6],[5.9,-7.7]]){const p=at35(fork35+s,u);block(p,.33,.33,1,'drum',p.yaw)}
for(const [s,u] of [[-2.6,-6.5],[-4.2,-5.8],[-4.2,-7.3]]){const p=at35(merge35+s,u-1.4);block(p,.33,.33,1,'drum',p.yaw)}
for(const u of [-3.1,2.9]){const p=side35.at(sidePortal35-3.4,u);block(p,3,1.25,2.6,'crate',p.yaw)}
for(const u of [-2.9,3.1]){const p=west35.at(westPortal35-3.4,u);block(p,3,1.25,2.6,'crate',p.yaw)}
// 보급함. 수리 키트가 든 것은 kit로 표시한다. 시험 구간의 여섯 개는 자리가 같다.
const boxAt=(s,d,kit=false)=>[s,d>0?right35(s)-.95:.95-left35(s),kit]
export const supplies35=[
 boxAt(begin35+58,1),[quay[1]-26,-shore35(quay[1]-26)+3.2,true],boxAt(S(-368,-1005),1),boxAt(S(-412.4,-1140),-1),boxAt(S(-432,-1249),1,true),boxAt(S(-520,-1371),1),boxAt(bridge[1]+66,-1),
 boxAt(S(-800,-1414),1,true),boxAt(S(-930,-1415),-1),boxAt(S(-1066,-1421),1),boxAt(S(-1212,-1475),1,true),boxAt(S(-1376,-1541),1),
 [T0+63,5.4],[fork35-40,B(fork35-40)-4.2,true],[P0-40,5.2],[P0+66,-3.9],[P1-34,3.9,true],null,
 [P1+70,5.4],[merge35+76,5.4,true],boxAt(R2.s-52,1),boxAt(R2.s+118,1),boxAt(bend+58,1,true),boxAt(S(-2790,-2371),-1),boxAt(S(-2868,-2490),1),boxAt(S(-2945,-2606),-1,true),boxAt(S(-3012,-2711),-1)
].map(q=>{
 if(!q){const p=side35.at(sidePortal35-9,-3.6);return {x:p.x,z:p.z,s:mark([p.x,p.z]).s,yaw:p.yaw,kit:false}}
 const p=at35(q[0],q[1]);return {x:p.x,z:p.z,s:q[0],yaw:p.yaw,kit:!!q[2]}
})
// 수리 키트가 들어 있는 보급함 번호
export const kits35=supplies35.flatMap((q,i)=>q.kit?[i]:[])
for(const p of supplies35)block(p,.52,.39,.92,'supply',p.yaw)
const clearOf=(s,u,r,skip=[])=>{
 const p=at35(s,u)
 if(cut35(s,u)&&!skip.includes('cut')||field35(p.x,p.z)<r)return null
 if(supplies35.some(q=>Math.hypot(q.x-p.x,q.z-p.z)<r+2.3))return null
 if(stops35.some(([,at])=>Math.abs(at-s)<r+3.4&&Math.abs(u-1.6)<r+1.8))return null
 return p
}
// 길가 전봇대, 가로등, 가로수.
export const poles35=[]
// 정문 앞에는 가로수 대신 전봇대가 서서 학교가 가리지 않는다.
const post=(s,u,side,kind,half=.15)=>{if(kind==='tree'&&s>gate-40)kind='pole';const n=at35(s,u);block(n,half,half,kind==='tree'?4:8,kind==='tree'?'tree':'pole',n.yaw);poles35.push({...n,s,side,kind})}
for(let s=T0+9,i=0;s<P0-6;s+=31,i++){
 post(s,4.05,1,i%2?'pole':'lamp',.17)
 if(s<fork35-8){
  const u=B(s)-3.95
  if(s+14<fork35-8&&left35(s+14)>-u+.5)post(s+14,u,-1,'lamp')
 }
}
for(let s=P1+12;s<trial35[1];s+=26)post(s,5.6,1,'lamp')
// 도심과 여문1로는 전봇대가 한쪽에, 가로등과 가로수가 번갈아 선다.
for(const [from,to,gap,list] of [
 [quay[0]-14,turn-14,30,['pole','lamp']],[turn+16,R1.s-34,27,['lamp','tree']],[R1.s+34,cross[0]-16,26,['lamp','pole']],
 [cross[1]+20,T0-10,31,['pole','lamp']],[trial35[1]+4,R2.s-36,29,['lamp','lamp']],[R2.s+40,bend-14,19,['tree','lamp','tree']],[bend+16,gate-9,24,['tree','lamp','pole']]
])for(let s=from,i=0;s<to;s+=gap,i++)for(const d of [1,-1]){
 const at=s+(d<0?gap*.5:0),edge=d>0?asphalt35(at,1):s>P1&&s<merge35?3.86:asphalt35(at,-1),u=d*(edge+.42),kind=list[(i+(d<0?1:0))%list.length]
 if(at>to||(d>0?right35(at):left35(at))-edge<1.5||d<0&&kind==='pole'||shore35(at)>0&&d<0||!clearOf(at,u,.4))continue
 post(at,u,d,kind)
}
// 버려진 차와 방호벽. 차 한 대가 지날 폭은 언제나 남긴다.
const free35=(s,u,w,h)=>{
 const r=Math.max(w,h),p=clearOf(s,u,Math.min(w,h)+.1,['cut'])
 if(!p||depots35.some(q=>s>q-r-7&&s<q+17+r+7&&(u>0||asphalt35(s,-1)<5))||blocks35.some(q=>Math.abs(q.x-p.x)+Math.abs(q.z-p.z)<34&&q.kind!=='pole'&&q.kind!=='tree'&&Math.hypot(q.x-p.x,q.z-p.z)<Math.max(q.w,q.h)+r+(q.kind==='supply'?1:4.4)))return null
 return p
}
for(const [from,to,step] of [[begin35+78,turn-8,25],[turn+20,R1.s-30,23],[R1.s+30,cross[0]-8,24],[cross[1]+30,T0-6,27],[trial35[1]+12,merge35-12,30],[merge35+20,R2.s-34,32],[R2.s+44,bend-12,25],[bend+22,gate-22,25]])
 for(let s=from,i=0;s<to;s+=step*(.8+.4*noise(i,from)),i++){
  const n=noise(i*3,from),d=(i+(n>.8?1:0))%2?-1:1,[w,h,tall,kind]=n<.18?[1.42,4.7,3.2,'bus']:n<.66?[.98,2.42,1.72,'van']:[1.9,.5,1,'barrier']
  const pair=split(s),edge=pair&&d<0?3.86:asphalt35(s,d),middle=pair&&d<0?-gap35At(s):0
  const u=middle+d*Math.max(.2,(kind==='barrier'?edge*.52:edge-w-.35-noise(i,from+1)*Math.max(0,edge-5.4))),turned=noise(i,from+2)>.84?1.1*(n-.4):(noise(i,from+3)-.5)*.34
  // 좁은 길에서는 트럭이 비켜 갈 자리가 없으면 놓지 않는다.
  const wide=w+Math.abs(Math.sin(turned))*h,room=Math.min(...[-h,0,h].map(t=>Math.max(asphalt35(s+t,1)+.2-u-wide,u-wide+asphalt35(s+t,-1)+.2)))
  if(room<3.6||!free35(s,u,w,h))continue
  const p=at35(s,u);block(p,w,h,tall,kind,p.yaw+turned+(d<0&&kind!=='barrier'?Math.PI:0))
 }
// 여객선터미널 주차장에 남은 차와 서시장 앞 좌판.
for(let i=0;i<8;i++){
 const s=quay[0]+66+(i%4)*24+noise(i,81)*7,u=-13-Math.floor(i/4)*9.5
 if(shore35(s)>-u+6&&free35(s,u,1,2.4)){const p=at35(s,u);block(p,.98,2.42,1.72,'van',p.yaw+Math.PI/2+(noise(i,82)-.5)*.3)}
}
for(let s=bridge[1]+14,i=0;s<cross[0]-22;s+=5.2,i++){
 const u=.85-left35(s)
 if(left35(s)-asphalt35(s,-1)<2.7||cut35(s,u)||!clearOf(s,u,.5))continue
 const p=at35(s,u);block(p,.6,1.5,1.05,'stall',p.yaw,i)
}
// 광장 이름을 새긴 돌.
block({x:8,z:-1045},3.2,.35,1.5,'stone',0)
// 본관 긴 벽과 운동장을 기준으로 한 자리. x는 벽과 운동장을 따라, z는 남쪽 담 쪽이다.
// 중앙 현관은 긴 벽의 서쪽에 있고 유리 계단실 아래로 들어간다.
export const door35=-20.025
// 틀 안의 자리. place35의 반대다.
export const inFrame35=(o,x,z)=>{const a=x-o.x,b=z-o.z,c=Math.cos(o.yaw),s=Math.sin(o.yaw);return [a*c+b*s,b*c-a*s]}
export const place35=(o,a,b)=>({x:o.x+a*Math.cos(o.yaw)-b*Math.sin(o.yaw),z:o.z+a*Math.sin(o.yaw)+b*Math.cos(o.yaw)})
const longest=ring=>ring.map((p,i)=>[p,ring[(i+1)%ring.length]]).reduce((m,e)=>Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1])>Math.hypot(m[1][0]-m[0][0],m[1][1]-m[0][1])?e:m).sort((a,b)=>a[0]-b[0])
export const halls35={main:houses35.find(h=>h.kind===4&&h.area>1500),hall:houses35.find(h=>h.kind===4&&h.area>500&&h.area<700)}
annex={...halls35.hall.box,c:Math.cos(halls35.hall.box.yaw),s:Math.sin(halls35.hall.box.yaw)}
export const wing35=(([a,b])=>({x:(a[0]+b[0])/2,z:(a[1]+b[1])/2,yaw:Math.atan2(b[1]-a[1],b[0]-a[0]),half:Math.hypot(b[0]-a[0],b[1]-a[1])/2}))(longest(halls35.main.ring))
inner={x:wing35.x,z:wing35.z,yaw:wing35.yaw,c:Math.cos(wing35.yaw),s:Math.sin(wing35.yaw)}
export const pitch35=(()=>{
 const [a,b]=longest(school35.pitch.slice(0,-1)),yaw=Math.atan2(b[1]-a[1],b[0]-a[0]),c=Math.cos(yaw),n=Math.sin(yaw),X=school35.pitch.map(p=>p[0]*c+p[1]*n),Z=school35.pitch.map(p=>p[1]*c-p[0]*n),u=(Math.min(...X)+Math.max(...X))/2,v=(Math.min(...Z)+Math.max(...Z))/2
 return {x:u*c-v*n,z:u*n+v*c,yaw,w:(Math.max(...X)-Math.min(...X))/2,h:(Math.max(...Z)-Math.min(...Z))/2}
})()
// 골대 자리와 그물이 놓이는 쪽.
export const goals35=[[-31,-1],[19,1]]
// 정문이 담장 선과 만나는 자리.
export const gate35=(()=>{for(let t=4;t<12;t+=.05){const p=gatePath35.road.at(t);if(campus35(p.x,p.z)>0)return t}})()
// 학교 시설. 자리는 실제 통로와 운동장 윤곽에 맞추고 시설 자체는 지어냈다.
// 그리기와 충돌이 같은 목록을 쓴다. look은 모양, w와 h는 반폭과 반길이다.
export const props35=[]
const G=gatePath35.road
{
 const add=(x,z,yaw,w,h,height,look,more)=>{const q=block({x,z},w,h,height,'campus',yaw);Object.assign(q,{look},more);props35.push(q);return q}
 const free=(x,z,r)=>campus35(x,z)>=r&&footprint35(x,z)>=r&&!props35.some(q=>gap35(q,x,z)<r)
 // 길이나 운동장 선까지의 거리.
 const away=(line,x,z)=>{let n=99;for(let i=1;i<line.length;i++){const [a,b]=line[i-1],[c,d]=line[i],ex=c-a,ez=d-b,t=clamp(((x-a)*ex+(z-b)*ez)/(ex*ex+ez*ez||1),0,1);n=Math.min(n,Math.hypot(x-a-t*ex,z-b-t*ez))}return n}
 const lanes=[school35.path,...school35.drives],clear=(x,z,r)=>lanes.every(l=>away(l,x,z)>r)
 const by=(o,x,z,yaw,...more)=>{const p=place35(o,x,z);return add(p.x,p.z,o.yaw+yaw,...more)}
 // 막지 않고 그리기만 하는 것. 기둥처럼 막히는 부분은 따로 놓는다.
 const show=(o,x,z,yaw,look,more)=>{const p=place35(o,x,z);props35.push({x:p.x,z:p.z,yaw:o.yaw+yaw,look,w:0,h:0,c:1,s:0,...more,ghost:true})}
 // 정문: 화강석 기둥 셋. 왼쪽은 접어 둔 교문과 차를 막는 울, 오른쪽은 사람이 다니는 샛문이다.
 const g=(t,u,...more)=>{const p=G.at(t,u);return add(p.x,p.z,p.yaw,...more)},half=gatePath35.half,P=pitch35,M=wing35,H=halls35.hall.box
 for(const [u,w,part] of [[-half-.65,.65,0],[1.65,.6,1],[half+.65,.65,2]])g(gate35,u,w,.55,2.7,'pillar',{part})
 g(gate35+.05,.57-half,.55,.3,1.55,'folded');g(gate35-.1,-1.55,.7,.3,1.15,'barricade')
 // 한려관 가운데는 문턱이 낮은 진입로, 양옆은 계단과 난간.
 for(const d of [-1,1])by(H,court43.door+d*2.41,12.25,0,1.19,1.15,.6,'porch',{side:d})
 for(const [x,z,w,h,t]of tables43)block(place35(H,x,z),w,h,t,'gym',H.yaw)
 // 본관 앞: 현관 지붕 기둥과 화단, 마당 모퉁이의 자연석.
 for(const x of [-2.7,2.7])by(M,door35+x,2.4,0,.14,.14,3,'')
 for(const [a,b] of [[-43.4,-35.2],[-34.2,-26.4],[-13.6,-4.4],[-3.4,6.6],[7.6,17.4],[22.6,31.4],[32.4,42]])by(M,(a+b)/2,1.15,0,(b-a)/2,.6,.5,'bed')
 for(const [a,b] of [[14.8,20.8],[25.2,34.2]])by(M,-44.0,(a+b)/2,0,.6,(b-a)/2,.5,'bed')
 for(const [a,b] of [[36.4,41.4],[42.4,47.4]])by(M,-47,(a+b)/2,0,.6,(b-a)/2,.5,'bed')
 by(M,-40.4,23.4,.3,1,.7,1.7,'boulder')
 for(const x of [0,1.3,2.6])by(M,door35+7+x,13,0,.1,.1,8,'flag',{tall:x===1.3})
 // 스탠드: 본관 마당에서 운동장으로 내려오는 계단식 관람석과 가운데 구령대.
 by(P,-16,-25.6,0,18,2.1,1.4,'bleacher');by(P,24.2,-25.6,0,10.2,2.1,1.4,'bleacher');by(P,8,-25.6,0,4,2.1,1.4,'stage')
 for(const x of [3,13])show(P,x,-25.6,0,'stairs')
 // 축구 골대. 기둥과 그물만 막힌다.
 for(const [x,d] of goals35){
  show(P,x,0,d*Math.PI/2,'goal')
  by(P,x+d*1.1,0,0,.05,2.5,2,'');for(const z of [-2.5,2.5])by(P,x+d*.55,z,0,.6,.06,2,'')
 }
 // 놀이터: 잔디밭 동쪽의 미끄럼틀 두 개, 구름사다리, 오름판, 철봉, 그네, 시소.
 by(P,28.4,-6.25,0,.9,1.4,3,'tower');for(const z of [-5.5,-7])by(P,25.4,z,Math.PI/2,.42,2.05,1.9,'slide')
 show(P,28,2,0,'ladder');for(const x of [-.55,.55])for(const z of [-2.4,0,2.4])by(P,28+x,2+z,0,.06,.06,2.3,'')
 by(P,23.9,5.4,0,.9,1.15,1.7,'climb')
 show(P,28,11.4,0,'bars');for(const x of [-3,-1,1,3])by(P,28+x*.85,11.4,0,.07,.07,2,'')
 show(P,32.2,1,Math.PI/2,'swing');for(const z of [-2.6,0,2.6])by(P,32.2,1+z,0,.75,.08,2.4,'');by(P,32.2,1,0,.34,2.6,2.4,'')
 for(const x of [23.4,25.2])by(P,x,11.6,0,.2,1.7,.8,'seesaw')
 // 주차장과 운동장 사이의 파란 줄무늬 차양, 한려관 옆 둥근 차양.
 for(const [z,h] of [[-16.6,4],[1.6,8]]){show(P,-37.6,z,0,'awning',{long:h});by(P,-36.55,z,0,.03,h-.2,1,'');for(let t=-h+.2;t<=h;t+=(2*h-.4)/Math.round(h/2))for(const x of [-1.05,1.05])by(P,-37.6+x,z+t,0,.06,.06,2.3,'')}
 show(P,-49.8,1.6,0,'arch');for(const x of [-3.6,0,3.6])for(const z of [-1.6,1.6])by(P,-49.8+x,1.6+z,0,.06,.06,2.6,'')
 for(const [x,z] of [[-36.3,-10.4],[-36.3,-22]])by(P,x,z,0,.09,.09,5,'lamp')
 // 오르막 통로 옆의 주황 말뚝.
 {const l=[...school35.drives[0].slice(0,2),...school35.drives[1].slice(2,4).reverse()];let left=0
  for(let i=1;i<l.length;i++){const [a,b]=l[i-1],[c,d]=l[i],n=Math.hypot(c-a,d-b);for(let t=left;t<n&&i<3;t+=2.4){const x=a+(c-a)*t/n+(d-b)/n*2.5,z=b+(d-b)*t/n-(c-a)/n*2.5;if(free(x,z,.5)&&clear(x,z,2.3))add(x,z,0,.08,.08,.8,'bollard')}left=1}}
 // 임시 구호소: 천막, 배급 탁자, 물탱크, 보급 상자. 이야기를 위해 지어낸 시설이다.
 for(const [x,z,tone] of [[-58.3,-15.5,0],[-50.4,8.6,1],[-50.4,14.4,2]])by(P,x,z,0,2,2.6,2.3,'tent',{tone})
 show(P,-50.6,-15.6,0,'canopy');for(const x of [-2.4,2.4])for(const z of [-2.4,2.4])by(P,-50.6+x,-15.6+z,0,.06,.06,2.5,'')
 by(P,-50.6,-16.5,0,1.6,.4,.8,'table');by(P,-54.6,-15,0,.8,.8,1.9,'tank');by(P,-54.6,-17.2,.2,.75,.55,1.3,'boxes')
 // 안내 게시판과 쉼터 의자.
 by(P,-76.4,-14.6,0,1.5,.1,2,'notice')
 for(const [x,z,yaw] of [[-62.5,-5.6,Math.PI],[-22,21.6,Math.PI],[-9,21.6,Math.PI],[9,21.6,Math.PI],[22,21.6,Math.PI]])by(P,x,z,yaw,.9,.24,.5,'bench')
 // 두고 간 차. 통로 옆 주차 자리에 서 있다.
 for(const [x,z,turn] of [[-41.3,4.4,Math.PI/2+.03],[-41.3,12.2,-Math.PI/2-.04]]){const p=place35(P,x,z);block(p,.98,2.42,1.72,'van',P.yaw+turn)}
 for(const [x,z,turn] of [[-38.6,15.2,.04],[-33.6,15.6,Math.PI-.03],[31,-16.5,Math.PI/2],[12.8,-15.8,.1]]){const p=place35(M,x,z);block(p,.98,2.42,1.72,'van',M.yaw+turn)}
 // 나무. 담장 안쪽을 따라 심고 통로와 시설은 비워 둔다.
 const near=G.at(gate35),tree=(x,z,seed,r=1.05)=>{if(Math.hypot(x-near.x,z-near.z)>27&&free(x,z,r)&&clear(x,z,2.5)&&blocks35.slice(-60).every(q=>gap35(q,x,z)>r)&&away([[...Object.values(place35(P,-P.w,-20.4))],[...Object.values(place35(P,P.w+3,-20.4))]],x,z)>2.6&&!inField(x,z))add(x,z,noise(seed,5)*6,.22,.22,4,'tree',{seed})}
 const inField=(x,z)=>{const a=x-P.x,b=z-P.z,c=Math.cos(P.yaw),n=Math.sin(P.yaw);return Math.abs(a*c+b*n)<P.w+.8&&Math.abs(b*c-a*n)<P.h+.8}
 let seed=0
 for(let i=0;i<yard35.length;i++){
  const [a,b]=yard35[i],[c,d]=yard35[(i+1)%yard35.length],n=Math.hypot(c-a,d-b),side=campus35((a+c)/2+(d-b)/n,(b+d)/2-(c-a)/n)>0?1:-1
  for(let t=3.4;t<n;t+=8.2+noise(i,t)){seed++;const k=1.75+.5*noise(seed,2);tree(a+(c-a)*t/n+(d-b)/n*side*k,b+(d-b)*t/n-(c-a)/n*side*k,seed)}
 }
 for(const [o,x,z] of [[M,-31,8],[M,-27.5,14.5],[M,-13.5,9],[M,-8,15],[M,-3.5,7],[M,2.5,11.5],[M,8.5,6.5],[M,14,10],[M,22,6],[M,30,5],[P,-30,-29.4],[P,-14,-29.4],[P,-46.6,-19.6],[P,39.4,6],[P,39.6,15],[P,-40.2,-23.6]]){const p=place35(o,x,z);tree(p.x,p.z,++seed)}
 // 현관 옆의 하트 벤치와 처마. 그늘막 아래는 기둥 이외에 지나갈 수 있다.
 by(M,-28.62,5.18,0,1.52,.3,2.26,'heart43',{late:true})
 show(M,-24.48,5.55,0,'shade43')
 for(const a of [-1.42,1.42])for(const b of [-1.17,1.17])by(M,-24.48+a,5.55+b,0,.082,.082,2.62,'',{late:true})
 // 현관 오른쪽 입간판은 그려진 받침 너비까지만 막는다.
 by(M,door35+2.64,2.647,0,.297,.11,1.535,'',{late:true})
}
// 운동장 구호소 옆 보급함. 번호가 밀리지 않게 맨 뒤에 붙인다.
{const p=place35(pitch35,-53.9,-12.6);supplies35.push({x:p.x,z:p.z,s:mark([p.x,p.z]).s,yaw:pitch35.yaw,kit:false});block(p,.52,.39,.92,'supply',pitch35.yaw)}
// 본관 안 가구. 방의 나눔과 가구 자리는 rooms35.js에 있다.
export const indoorProps35=stuff35.map(q=>{const p=place35(wing35,q.a,q.b);return q.ghost?{...q,x:p.x,z:p.z}:Object.assign(block(p,q.w,q.h,q.tall,'indoor',wing35.yaw),{room:q.room,look:q.look,low:q.tall<1.3,late:!!q.late})})
// 34.17.0에서 더한 길가 볼거리. 예전 기록이 바로 그 자리에 서 있을 수 있어 late로
// 표시하고, 기록을 확인할 때만 relaxed35 안에서 없는 것으로 친다.
const late=(p,w,h,tall,kind,yaw,more)=>Object.assign(block(p,w,h,tall,kind,yaw),{late:true},more),on=(s,u,turn,...more)=>{const p=at35(s,u);return Object.assign(late(p,more[0],more[1],more[2],more[3],p.yaw+turn,more[4]),{at:s})}
// 골목 끝의 꾸러미. 앞의 수는 alleys35의 번호이고 둘째 값이 참이면 수거함 뒤에 감염자가 숨어 있다.
export const nooks35=[[3],[8],[16,1],[18],[22],[30],[31,1],[0],[2],[34,1],[38,1],[44],[48,1],[56]].map(([i,trap])=>{
 const q=alleys35[i],p=q.road.at(q.to-.7,0),out={...late(p,.44,.34,.7,'nook',p.yaw),alley:i,s:mark([p.x,p.z]).s,trap:!!trap}
 if(q.half>2.4){
  const d=i%2?1:-1,b=q.road.at(q.to-4.6,d*(q.half-.82));late(b,.62,.5,1.35,'bin',b.yaw)
  if(trap){const h=q.road.at(q.to-3.5,d*(q.half-.9));Object.assign(out,{lair:{x:h.x,z:h.z,s:out.s,face:Math.atan2(Math.sin(h.yaw+Math.PI),Math.cos(h.yaw+Math.PI))}})}
 }
 return out
})
// 고갯길 검문소: 엇갈린 방호벽 두 줄, 천막, 순찰차, 경찰 보급함.
const C=T0+90
export const post35={s:C+7,box:on(C+7,-7.1,Math.PI/2,.58,.31,.74,'post')}
for(const [s,u,turn,...more] of [[C,-5.1,.05,1.9,.5,1,'barrier'],[C+.6,-9.1,-.06,1.9,.5,1,'barrier'],[C+12,5.2,.04,1.4,.5,1,'barrier'],[C+7,-9.7,0,1.55,1.75,2.4,'camp'],[C+16,-7.4,.85,.98,2.42,1.55,'patrol']])on(s,u,turn,...more)
// 터널을 나온 뒤 오른쪽 비탈에서 무너져 내린 바위. 왼쪽 차로는 비어 있다.
// 마지막 둘은 바위와 비탈 사이에 사람이 갇히는 틈을 메운다.
export const slide35At=P1+109
// 차가 막히는 네 자리의 길 거리. 물건은 jam35.js가 놓고, 새로 세우는 탈것은 여기를 비켜 간다.
export const jams35At=[places35.turn-26,rotary35[0].s-10.6,slide35At+2.4,places35.bend+344.4]
for(const [s,u,w,h,tall] of [[0,5.3,1.25,1.05,1.7],[2.6,3.9,.85,.75,1.05],[-2.7,4.3,.72,.8,.95],[3.9,5.7,.85,.9,1.2],[-4.6,5.8,.6,.6,.8],[1,3.77,.6,.55,.55],[1.95,5.9,.85,.8,1.35],[-2.5,5.86,.8,1.45,1.15]])on(slide35At+s,u,(s*7+u)%3,w,h,tall,'rock')
// 갈림길이 다시 만난 뒤 넓은 길에 멈춰 선 구급차와 소방차.
export const crash35=[on(merge35+22,-3.5,-.5,1.02,2.6,2.3,'ambulance'),on(merge35+31,-8.9,.62,1.24,3.9,2.9,'engine')]
// 전망 쉼터 두 곳. 기둥과 긴 의자만 막힌다.
export const huts35=[[P0-81,5.3,1],[P1+189,-5.35,-1]].map(([s,u,d])=>{
 const p=at35(s,u);for(const a of [-.85,.85])for(const b of [-1.7,1.7])on(s+b,u+a,0,.07,.07,2.5,'hut')
 const seat=on(s,u+d*.62,0,.2,1.1,.5,'hutseat');return {x:p.x,z:p.z,s,yaw:p.yaw,side:d,seat}
})
for(const [s,u,w,h,t]of furniture43){
 const p=at35(s,u)
 block(p,w,h,t,'garden43',p.yaw-Math.PI/2)
}
let relaxed=false
export function relaxed35(fn){relaxed=true;try{return fn()}finally{relaxed=false}}
export const easing35=()=>relaxed
const bins=new Map(),bin=(x,z)=>Math.floor(x/12)*WIDE+Math.floor(z/12)
for(const q of blocks35){
 const r=Math.hypot(q.w,q.h)+2.2
 for(let i=Math.floor((q.x-r)/12);i<=Math.floor((q.x+r)/12);i++)
  for(let j=Math.floor((q.z-r)/12);j<=Math.floor((q.z+r)/12);j++){
   const key=i*WIDE+j
   if(!bins.has(key))bins.set(key,[])
   bins.get(key).push(q)
  }
}
export function gap35(q,x,z){
 const dx=x-q.x,dz=z-q.z
 const a=Math.abs(dx*q.c+dz*q.s)-q.w,b=Math.abs(dz*q.c-dx*q.s)-q.h
 return a>0&&b>0?Math.hypot(a,b):Math.max(a,b)
}
export function wall35(x,z,r=0,y=0){
 if(field35(x,z)<r)return 'stone'
 if(y>tube35.wall&&tunnel35(x,z)){main35.probe(x,z);if(y>vault35(aside))return 'stone'}
 const list=bins.get(bin(x,z))
 if(list)for(let i=0;i<list.length;i++)if(y<list[i].height&&!(relaxed&&list[i].late)&&gap35(list[i],x,z)<r)return list[i].kind==='tree'||list[i].kind==='stall'?'wood':list[i].kind==='rock'?'stone':'metal'
 return false
}
export function clearance35(x,z){
 let d=field35(x,z)
 const list=bins.get(bin(x,z))
 if(list)for(let i=0;i<list.length;i++)if(!(relaxed&&list[i].late))d=Math.min(d,gap35(list[i],x,z))
 return d
}
// clearance35(x,z)>=r과 같은 답을 낸다. 교정 안이 분명하면 길 쪽 계산을 건너뛴다.
export function clear35(x,z,r){
 if(Math.min(campus35(x,z),facade35(x,z))<r)return clearance35(x,z)>=r
 const list=bins.get(bin(x,z))
 if(list)for(let i=0;i<list.length;i++)if(!(relaxed&&list[i].late)&&gap35(list[i],x,z)<r)return false
 return true
}
// 방 안에서는 렌즈가 책상과 침대 위를 지나가고 벽과 높은 가구 앞에서만 멈춘다.
export function lens35(x,z){
 if(rooms35At(x,z)<.2)return false
 const list=bins.get(bin(x,z))
 if(list)for(let i=0;i<list.length;i++)if(!list[i].low&&gap35(list[i],x,z)<.2)return false
 return true
}
// 막힌 이동을 벽을 따라 흐르는 이동으로 바꾼다. 파고든 깊이만큼 되밀어 기둥이나 차 모서리에서도 멈추지 않는다.
export function slide35(x,z,dx,dz,ok,clearance,need=.372){
 if(ok(x+dx,z+dz))return [dx,dz]
 const ox=dx,oz=dz,most=1.25*Math.hypot(ox,oz)
 for(let n=0;n<4;n++){
  const e=.04,px=x+dx,pz=z+dz
  let nx=clearance(px+e,pz)-clearance(px-e,pz),nz=clearance(px,pz+e)-clearance(px,pz-e)
  const size=Math.hypot(nx,nz)
  if(size<1e-6)break
  nx/=size;nz/=size
  const deep=need-clearance(px,pz)
  if(deep<=0)break
  dx+=nx*deep;dz+=nz*deep
  // 뒤로 밀리거나 한 걸음보다 크게 튀는 결과는 버린다. 좁은 구석에서 떨리지 않는다.
  if(ok(x+dx,z+dz))return dx*ox+dz*oz>0&&Math.hypot(dx,dz)<=most?[dx,dz]:[0,0]
 }
 return [0,0]
}
export const trace35=[]
for(let s=begin35;s<finish35+7;s+=8){const p=main35.at(Math.min(s,finish35),0);trace35.push({x:p.x,z:p.z,s:Math.min(s,finish35)})}
export const boxes35=(()=>{
 const x=[],z=[]
 for(let s=begin35;s<=finish35;s+=10){const p=at35(s);x.push(p.x);z.push(p.z)}
 for(const [a,b] of yard35){x.push(a+60);z.push(b+60)}
 return [Math.min(...x)-70,Math.max(...x)+70,Math.min(...z)-70,Math.max(...z)+70]
})()
