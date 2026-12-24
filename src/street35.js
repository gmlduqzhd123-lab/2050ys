import data from './hanjae35.json' with {type:'json'}
// 한재로와 한재터널의 실제 크기 시험 구간. 도로 중심선과 건물 윤곽은
// OpenStreetMap에서 옮기고, 폭과 높이, 건물 층수는 게임에 맞게 정했다.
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
 return {seg,length,probe(x,z){
  const near=cells.get(cell(x,z))||all
  let best=Infinity
  for(let k=0;k<near.length;k++){
   const i=near[k],q=seg[i],dx=x-q.x,dz=z-q.z
   let t=dx*q.tx+dz*q.tz
   if(t<0&&i>0)t=0
   else if(t>q.n&&i<last)t=q.n
   const ex=dx-t*q.tx,ez=dz-t*q.tz,far=ex*ex+ez*ez
   if(far<best){best=far;along=q.s+t;aside=ez*q.tx-ex*q.tz<0?-Math.sqrt(far):Math.sqrt(far)}
  }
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
  const b=a.slice()
  for(let s=0;s<=size;s++){
   let sum=0
   for(let k=-blur;k<=blur;k++)sum+=b[clamp(s+k,0,size)]
   a[s]=sum/(2*blur+1)
  }
 }
 return s=>{
  s=clamp(s,0,size)
  const i=Math.min(size-1,Math.floor(s))
  return a[i]+(a[i+1]-a[i])*(s-i)
 }
}
const near=(points,x)=>points.filter(p=>p[0]>x)
export const main35=ribbon(near(data.up,-2300).filter(p=>p[0]<-1370))
const span=Math.ceil(main35.length)
const mark=([x,z])=>{main35.probe(x,z);return {s:along,u:aside}}
const entrance=data.up.find(p=>Math.hypot(p[0]+1844.7,p[1]+1644.8)<1)
const outlet=data.up.find(p=>Math.hypot(p[0]+2013,p[1]+1758.4)<1)
export const portal35=[mark(entrance).s,mark(outlet).s]
const [P0,P1]=portal35
// 시험 구간의 시작과 끝. 실제 도로는 양쪽으로 계속 이어진다.
export const begin35=mark([-1474,-1549]).s,finish35=P1+56
export const tube35={half:4.7,wall:2.5,rise:4.1}
export const camp35=P1+24
const westward=data.down.filter(p=>p[0]<-1380).slice().sort((a,b)=>b[0]-a[0])
const closed=[-1809.6,-1601]
export const side35=ribbon([...westward,closed])
side35.probe(...westward.at(-1))
export const sidePortal35=along
export const gap35At=s=>gapTable(s)
const gapTable=table(span,side35.seg.map(q=>{const {s,u}=mark([q.x,q.z]);return [s,-u]}).sort((a,b)=>a[0]-b[0]))
// 상행선과 하행선이 갈라지는 지점과 그 사이 쐐기 모양의 녹지.
export const fork35=(()=>{for(let s=begin35;s<P0;s++)if(gapTable(s)>11.2)return s})()
const sideStart=(()=>{const p=main35.at(fork35-24,-gapTable(fork35-24));side35.probe(p.x,p.z);return along})()
export const lane35=3.5
const footway=6.6,southEdge=s=>gapTable(Math.min(s,P0))+5.3
const house=data.buildings.map(([s,...v],id)=>{
 const ring=[]
 for(let i=0;i<v.length;i+=2)ring.push([v[i],v[i+1]])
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
 return {id,ring:area<0?ring.reverse():ring,area:Math.abs(area)*.5,box}
})
export const houses35=house
const trim={left:new Float32Array(span+1).fill(99),right:new Float32Array(span+1).fill(99)}
for(const {ring} of house)for(let i=0;i<ring.length;i++){
 const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length],n=Math.ceil(Math.hypot(c-a,d-b)*2)
 for(let j=0;j<=n;j++){
  const {s,u}=mark([a+(c-a)*j/n,b+(d-b)*j/n]),list=u<0?trim.left:trim.right
  if(s<0||s>P0-3)continue
  for(let k=Math.floor(s)-1;k<=s+2;k++)if(k>=0&&k<=span)list[k]=Math.min(list[k],Math.abs(u)-.25)
 }
}
// 도로에서 가장 가까운 건물까지의 옆 거리. 담장과 옹벽을 고를 때 쓴다.
export const nearest35={left:trim.left,right:trim.right}
const row=fn=>table(span,Array.from({length:span+1},(_,s)=>[s,fn(s)]))
const inTube=s=>ease(s,P0-1.5,P0+.5)*(1-ease(s,P1-.5,P1+1.5))
const tubeWidth=(s,wide)=>wide+(tube35.half-wide)*inTube(s)
export const right35=row(s=>Math.min(trim.right[s],tubeWidth(s,footway)))
export const left35=row(s=>s<fork35?Math.min(trim.left[s],southEdge(s)):s<fork35+4?southEdge(s)+(4.7-southEdge(s))*ease(s,fork35,fork35+4):tubeWidth(s,s>P1?footway:4.7))
export const alleys35=data.alleys.map(({name,points},i)=>{
 const road=ribbon(points,2)
 return {name,road,half:[2.05,1.95,2.5][i],from:0,to:Math.min(road.length-1,[38,40,42][i])}
})
// 양수면 걸을 수 있는 길 안쪽이고 값은 가장자리까지의 거리(m)다.
export function field35(x,z){
 main35.probe(x,z)
 const s=along,u=aside
 let best=Math.min(right35(s)-u,u+left35(s),s-begin35,finish35-s)
 if(s>fork35-40&&s<P0+6&&u<0){
  side35.probe(x,z)
  best=Math.max(best,Math.min(aside+5.3,4.3-aside,along-sideStart,side35.length-along))
 }
 if(s<P0-150)for(const q of alleys35){
  const o=q.road.seg[0]
  if(Math.abs(x-o.x)+Math.abs(z-o.z)>96)continue
  q.road.probe(x,z)
  best=Math.max(best,Math.min(q.half-Math.abs(aside),along-q.from,q.to-along))
 }
 return best
}
// 공개 고도 자료(SRTM)의 흐름을 따라 손으로 고른 길 높이와 양쪽 산비탈 기울기.
const S=x=>mark(data.up.find(p=>Math.abs(p[0]-x)<.2)).s
const height=table(span,[
 [0,71],[S(-1409.4),74.5],[S(-1495.7),82.5],[S(-1578.3),91],[S(-1669.5),100.5],[S(-1755.6),109.5],
 [P0,117.5],[P0+30,119],[P1-30,122.5],[P1,122.8],[P1+45,121.2],[P1+130,113],[span,96]
],16)
const hillNorth=table(span,[[0,.18],[S(-1578.3),.23],[S(-1669.5),.24],[P0,.2],[P0+120,.18],[P1,.32],[span,.36]],10)
export const south35=s=>hillSouth(s)
const hillSouth=table(span,[[0,-.07],[S(-1518.3),-.08],[S(-1578.3),.02],[S(-1669.5),.1],[P0,.18],[P1,.17],[span,.15]],10)
const soft=v=>v<=0?0:v*v/(v+7)
function ground(s,u){
 const y=height(s)
 if(u>8)return y+hillNorth(s)*soft(Math.min(u,125)-9)
 const edge=s<P0?southEdge(s)+1.6:34+(8-34)*ease(s,P0,P0+30)
 return u<-edge?y+hillSouth(s)*soft(Math.min(-u,125)-edge):y
}
// 보도는 차도보다 한 뼘 높다. 터널 안은 바닥이 고르다.
export const kerb35=.1
const outside=s=>s<P0-.05||s>P1+.05?1:0
function kerb(s,u){
 if(u>3.7)return kerb35*ease(u,3.86,4)*outside(s)
 const edge=s<P0-3?gapTable(s)+3.86:3.86
 return u<-edge?kerb35*ease(-u,edge,edge+.14)*outside(s):0
}
export const southKerb35=s=>s<P0-3?gapTable(s)+3.93:3.93
// 턱을 뺀 노면 높이. 차도와 비탈을 그릴 때 쓴다.
export function ground35(x,z){main35.probe(x,z);return ground(along,aside)}
export function height35(x,z){main35.probe(x,z);const s=along,u=aside;return ground(s,u)+kerb(s,u)}
// 지면 위에 깎은 비탈과 터널 위 산을 더한 겉모습 높이.
export function terrain35(x,z){
 main35.probe(x,z)
 const s=along,u=aside
 let y=ground(s,u)
 const from=P0-(P0-mark(westward.at(-1)).s-5)*ease(-u,11,26),deep=Math.min(s-from,P1-s)
 if(deep>0){
  const fall=v=>1-ease(Math.abs(v),9.5,22)
  let cap=s>P0&&s<P1?fall(u):0
  side35.probe(x,z)
  if(along>sidePortal35+4)cap=Math.max(cap,fall(aside))
  let rise=Math.min(31,deep*.62+cap*8.4)
  // 입구 앞쪽 비탈은 도로에서 멀어질수록 높아진다.
  if(s<P0)rise=Math.min(rise,Math.max(0,-u-6)*.74)
  y+=rise
 }
 const out=-field35(x,z)
 if(out>3.2&&s>S0)y+=Math.min(5.5,(out-3.2)*.4)*ease(s,S0,S0+40)
 return y
}
const S0=S(-1611.7)+12
export const where35=(x,z)=>{main35.probe(x,z);return {s:along,u:aside}}
export const at35=(s,u)=>main35.at(s,u)
export const grade35=(x,z,yaw)=>(height35(x+Math.sin(yaw)*1.4,z-Math.cos(yaw)*1.4)-height35(x-Math.sin(yaw)*1.4,z+Math.cos(yaw)*1.4))/2.8
export function tunnel35(x,z){
 if(!far35(z))return 0
 main35.probe(x,z)
 return Math.abs(aside)>6||along<P0||along>P1?0:Math.min(along-P0,P1-along)+.01
}
export const vault35=u=>tube35.wall+tube35.rise*Math.sqrt(Math.max(0,1-(u/(tube35.half+.45))**2))

// 길 거리 s, 옆 거리 u(북쪽이 양수), 반폭, 반길이, 높이, 종류, 도로 기준 회전.
const B=s=>-gapTable(s)
const placed=[
 [begin35+34,B(begin35+34)-.6,1.42,4.7,3.2,'bus',.05],[begin35+58,2.4,.98,2.45,1.75,'van',.22],
 [begin35+79,B(begin35+79)+1.2,.98,2.4,1.7,'van',-.42],[begin35+97,.2,1.9,.5,1,'barrier',0],
 [begin35+126,1.7,.98,2.4,1.72,'van',2.7],[begin35+149,B(begin35+149)-1.4,1.9,.5,1,'barrier',.12],
 [fork35-16,.6,1.42,4.7,3.2,'bus',1.02],[fork35+34,-1.9,.98,2.4,1.7,'van',.16],
 [fork35+62,2.1,1.9,.5,1,'barrier',-.1],[fork35+91,1.9,.98,2.45,1.75,'van',-.24],
 [P0-24,-2.5,1.9,.5,1,'barrier',.06],[P0-12,3,1.9,.5,1,'barrier',-.08],
 [P0+27,2.3,.98,2.4,1.7,'van',.1],[P0+46,-2.5,.98,2.4,1.7,'van',-.18],
 [P0+79,2.55,1.42,4.7,3.2,'bus',.04],[P0+107,-2.2,1.9,.5,1,'barrier',0],
 [P0+131,2.5,.98,2.4,1.7,'van',.35],[P0+137,-3,.98,2.45,1.75,'van',-.12],
 [P1-13,1.9,1.9,.5,1,'barrier',.08],[P1+13,-2.4,.98,2.4,1.7,'van',-.3]
]
export const blocks35=[]
function block(p,w,h,height,kind,yaw,seed=blocks35.length){
 const q={x:p.x,z:p.z,w,h,height,kind,yaw,c:Math.cos(yaw),s:Math.sin(yaw),seed}
 blocks35.push(q);return q
}
for(const [s,u,w,h,tall,kind,turn] of placed){const p=at35(s,u);block(p,w,h,tall,kind,p.yaw+turn)}
// 갈림목의 충격 흡수통과 하행 터널을 막은 컨테이너.
for(const [s,u] of [[2.6,-6.5],[4.2,-5.8],[4.2,-7.3],[5.9,-5.5],[5.9,-6.6],[5.9,-7.7]]){const p=at35(fork35+s,u);block(p,.33,.33,1,'drum',p.yaw)}
for(const u of [-3.1,2.9]){const p=side35.at(sidePortal35-3.4,u);block(p,3,1.25,2.6,'crate',p.yaw)}
export const supplies35=[[begin35+63,5.4],[fork35-40,B(fork35-40)-4.2],[P0-40,5.2],[P0+66,-3.9],[P1-34,3.9]].map(([s,u])=>{const p=at35(s,u);return {x:p.x,z:p.z,s,yaw:p.yaw}})
{const p=side35.at(sidePortal35-9,-3.6);supplies35.push({x:p.x,z:p.z,s:mark([p.x,p.z]).s,yaw:p.yaw})}
for(const p of supplies35)block(p,.52,.39,.92,'supply',p.yaw)
export const poles35=[]
for(let s=begin35+9,i=0;s<P0-6;s+=31,i++){
 const n=at35(s,4.05)
 block(n,.17,.17,8,'pole',n.yaw);poles35.push({...n,s,side:1,kind:i%2?'pole':'lamp'})
 if(s<fork35-8){
  const u=B(s)-3.95,m=at35(s+14,u)
  if(s+14<fork35-8&&left35(s+14)>-u+.5){block(m,.15,.15,8,'pole',m.yaw);poles35.push({...m,s:s+14,side:-1,kind:'lamp'})}
 }
}
for(let s=P1+12;s<finish35;s+=26){const n=at35(s,5.6);block(n,.15,.15,8,'pole',n.yaw);poles35.push({...n,s,side:1,kind:'lamp'})}
// 골목 안으로 튀어나온 실제 건물은 벽으로 남긴다.
// 터널 위 산에 선 집은 길과 높이가 다르므로 뺀다.
for(const {ring,box} of house)if(ring.some(([x,z],i)=>{
 const [a,b]=ring[(i+1)%ring.length]
 for(let t=0;t<1;t+=.1){
  const px=x+(a-x)*t,pz=z+(b-z)*t
  if(!tunnel35(px,pz)&&field35(px,pz)>.05)return true
 }
}))block(box,box.w,box.h,99,'house',box.yaw)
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
 if(list)for(let i=0;i<list.length;i++)if(y<list[i].height&&gap35(list[i],x,z)<r)return list[i].kind==='house'?'stone':'metal'
 return false
}
export function clearance35(x,z){
 let d=field35(x,z)
 const list=bins.get(bin(x,z))
 if(list)for(let i=0;i<list.length;i++)d=Math.min(d,gap35(list[i],x,z))
 return d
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
 return [Math.min(...x)-60,Math.max(...x)+60,Math.min(...z)-60,Math.max(...z)+60]
})()
