import {pulse44} from './fourth44.js'
import {main35,portal35,trial35,places35,rotary35,plazas35,gatePath35,begin35,finish35,fork35,merge35,sidePortal35,westPortal35,side35,west35,alleys35,left35,right35,field35,clearance35,where35,at35,campus35,boxes35,supplies35,stops35} from './street35.js'
import {stands35,first35,slim35,berth35,ride35} from './rides35.js'
import {goalInside35,planInside35,tour35} from './relief35.js'
import {validInside35} from './rooms35.js'
import {lairNear35} from './assault35.js'
import {pack35New} from './items35.js'
import {trap35} from './spots35.js'
import {detour35,jamFree35,jamGap35} from './jam35.js'
import {lane35,ahead35,stand35,skirt35,open35} from './lane35.js'
import {gift35} from './needs35.js'
import {seedOf35,remember35,scatter35,queue35,hides35} from './deal35.js'
const [P0,P1]=portal35,{quay,turn,bridge,cross,bend,gate}=places35
export const start35=stops35[0][1]
const spot=([name,s])=>{const p=s===gate?gatePath35.road.at(9.6):at35(s,1.6);return {name,x:p.x,z:p.z,s}}
export const route35=stops35.map(spot)
export const last35=route35.length-1
const [R1,R2]=rotary35
export const course35={
 map:'yeosu',name:'학교 가는 길',route:route35,last:last35,supplies:supplies35,length:Math.round(gate-start35),
 short:['광장','터미널','충무로','로터리','서시장','한재사거리','오르막','고갯길','터널 앞','터널 끝','내리막','로터리','여문1로','여서2로','문화의 거리','학교 정문'],
 legs:['바다를 왼쪽에 두고 큰길을 따라가세요','길 끝까지 직진하세요','충무로를 따라 직진하세요','범민교를 건너 서시장 쪽으로 가세요','한재사거리까지 직진하세요','한재로를 따라 올라가세요','고갯길을 계속 올라가세요','터널 입구까지 계속 올라가세요','조명을 켜고 터널을 지나가세요','한재로 내리막을 따라가세요','로터리까지 내려가세요','여서로를 따라 직진하세요','여문1로를 따라 내려가세요','여문문화의 거리까지 직진하세요','학교 정문까지 직진하세요'],
 turns:{1:'길 끝에서 우회전해 충무로로 들어가세요',2:'로터리에서 왼쪽으로 돌아 진남로로 들어가세요',10:'로터리에서 왼쪽으로 돌아 여서로로 들어가세요',11:'우회전해 여문1로로 들어가세요'},
 // 꺾는 안내를 보여 줄 거리. 경유지는 모퉁이를 지난 곳에 있어 따로 정한다.
 turnAt:{1:[places35.turn-30,places35.turn+3],2:[R1.s-R1.outer-22,R1.s+R1.outer],10:[R2.s-R2.outer-22,R2.s+R2.outer],11:[places35.bend-30,places35.bend+3]},
 title:'학교까지 약 4 km',safe:'학교와 정문 앞은 안전지대입니다.',arrive:'정차 후 내려서 정문까지 걸어가세요'
}
const position=d=>d.cars[d.seat]||d
const distance=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
export const camp35=gate-34
// 교문을 지나 운동장에 들어왔는지.
// 담장 모퉁이 바깥을 스친 것은 도착이 아니다.
export const onCampus35=p=>campus35(p.x,p.z)>.3
// 정문 앞 길과 학교 안 전체가 안전지대다.
export const haven35=(x,z)=>where35(x,z).s>=camp35||campus35(x,z)>0
// 감염자가 다시 나타날 자리. 언제나 플레이어보다 앞쪽, 보이지 않는 거리에 놓는다.
// 시장과 상가에는 촘촘하게, 건물이 없는 내리막에는 드물게 둔다.
const spacing=s=>s<turn?23:s<bridge[0]?18:s<cross[1]?13.5:s<trial35[0]?21:s<P1?19:s<rotary35[1].s?29:s<bend?22:18
export const nests35=[]
for(let s=start35+44,i=0;s<camp35-8;s+=spacing(s),i++)for(const u of [3.1,-2.7,.4,5.2,-4,1.8].map((_,k,a)=>a[(k+i)%a.length])){
 const p=at35(s,u)
 if(clearance35(p.x,p.z)<.8)continue
 nests35.push({x:p.x,z:p.z,s,face:Math.atan2(Math.sin(p.yaw+Math.PI),Math.cos(p.yaw+Math.PI))});break
}
// 열 자리마다 셋은 한데 모여 있다. 혼자 서 있는 감염자와 달리 옆으로 돌아 에워싼다.
for(let i=17;i+2<nests35.length;i+=10)for(const j of [1,2])for(const u of [2.4,-2.2,.6,4,-3.6,1.6,-1]){
 const lead=nests35[i],s=lead.s+1.7*j,p=at35(s,u)
 if(clearance35(p.x,p.z)<.8||[lead,nests35[i+1]].some((q,k)=>k<j&&Math.hypot(q.x-p.x,q.z-p.z)<1.5))continue
 nests35[i+j]={x:p.x,z:p.z,s,face:Math.atan2(Math.sin(p.yaw+Math.PI),Math.cos(p.yaw+Math.PI))};break
}
// 이번 여정의 감염자 자리. 번호(seed35)가 없는 기록은 위의 자리 그대로다. 수는 언제나 같다.
const dealt=remember35(seed=>scatter35(seed,nests35,camp35-8,(x,z)=>jamFree35(x,z,.8)))
export const nestsOf35=d=>{const n=seedOf35(d);return n?dealt(n):nests35}
export function startRoad35(d,luck=0,seed=0){
 const p=at35(start35,1.6)
 Object.assign(d,{x:p.x,z:p.z,yaw:p.yaw,night:false,weather:'sun',road33:{v:1,map:'yeosu',stage:0,photo:false,found:[],arrived:false,nest:8,kills:0,sky35:true,rode35:0,falls35:0}})
 d.field25.auto=false
 pack35New(d,luck)
 for(const [i,q] of [at35(begin35+40,2.1),at35(quay[1]-64,-6.6),stands35[0]].entries())Object.assign(d.cars[i],{x:q.x,z:q.z,yaw:q.yaw})
 Object.assign(d.cars[2],{model34:stands35[0].kind,locked:false,flat:false})
 if(seed)d.road33.seed35=seed
 const nests=nestsOf35(d),order=queue35(seed,0)
 if(seed)first35(d,nests)
 for(let i=0;i<8;i++){const {x,z,face}=nests[i];Object.assign(d.foes[order[i]],{x,z,face})}
 return d
}
export const validRoad35=a=>a.map==='yeosu'&&Number.isInteger(a.nest)&&a.nest>=8&&a.nest<=nests35.length&&Number.isInteger(a.kills)&&a.kills>=0&&a.kills<=nests35.length&&validInside35(a.inside)&&(a.inside===undefined||a.arrived===true)
export const inside35=p=>Number.isFinite(p.x)&&Number.isFinite(p.z)&&p.x>=boxes35[0]&&p.x<=boxes35[1]&&p.z>=boxes35[2]&&p.z<=boxes35[3]
// 34.7.0 시험 구간의 기록을 전체 길의 같은 자리로 옮긴다. 좌표계와 시설이
// 같으므로 위치와 소지품은 그대로 두고 경유지와 보급함 번호만 바꾼다.
const first=supplies35.findIndex(q=>Math.abs(q.s-trial35[0]-63)<.01)
export function renew35(d){
 const a=d?.road33
 if(a?.map!=='hanjae'||!Array.isArray(d.cars)||!Array.isArray(d.foes)||!Array.isArray(a.found))return d
 const p=position(d)
 if(!inside35(p)||!Number.isInteger(a.stage)||a.stage<0||a.stage>5||a.arrived!==(a.stage===5)||!Number.isInteger(a.nest)||a.nest<8||a.nest>28||!a.found.every(i=>Number.isInteger(i)&&i>=0&&i<6))return d
 const {s}=where35(p.x,p.z)
 let stage=[7,7,8,8,9,9][a.stage]
 while(stage<last35-1&&route35[stage+1].s<=s)stage++
 const ahead=d.foes.reduce((n,e)=>inside35(e||{})?Math.max(n,where35(e.x,e.z).s):n,s+47),nest=nests35.findIndex(q=>q.s>ahead)
 return {...d,road33:{...a,map:'yeosu',stage,arrived:false,found:a.found.map(i=>i+first),nest:Math.max(8,nest<0?nests35.length:nest)}}
}
export function refill35(d,walkable){
 if(d.clock%12)return
 const a=d.road33,p=position(d),{s}=where35(p.x,p.z),seed=seedOf35(d),nests=nestsOf35(d)
 for(const k of queue35(seed,a.nest)){
  const e=d.foes[k]
  const far=distance(e,p)
  if(!(e.down>=30&&far>24||far>50&&where35(e.x,e.z).s<s-44)||e.door35&&!e.down)continue
  // 골목 수거함 뒤의 매복이 먼저다.
  const trap=k!==5&&trap35(d,p,s,walkable)
  if(trap){
   ;(a.traps35??=[]).push(trap.i);if(e.down||e.crawl35!==undefined)a.kills=Math.min(nests.length,a.kills+1)
   d.foes[k]={x:trap.q.x,z:trap.q.z,face:trap.q.face,down:0,kind25:k,hide35:true};continue
  }
  while(a.nest<nests.length&&nests[a.nest].s<s+47)a.nest++
  const q=nests[a.nest]
  if(!q||q.s>s+150||a.last35===undefined&&s<gate-121&&q.s>gate-175)return
  if(!walkable(d,q.x,q.z)||d.foes.some(o=>o!==e&&Math.hypot(o.x-q.x,o.z-q.z)<1.2))return
  a.nest++
  if(e.down||e.crawl35!==undefined)a.kills=Math.min(nests.length,a.kills+1)
  const lair=lairNear35(d,q.s,hides35(seed,a.nest,k))
  d.foes[k]=lair&&k!==5&&lair.s>s+47&&lair.s<camp35-8&&walkable(d,lair.x,lair.z)?{x:lair.x,z:lair.z,face:lair.face,down:0,kind25:k,hide35:true}:{x:q.x,z:q.z,face:q.face,down:0,kind25:k}
 }
}
// 쓰러진 곳에서 back 미터 뒤의 길 위. 마지막으로 지난 경유지보다 뒤로는 가지 않는다.
export function behind35(d,ok,back){
 const a=d.road33,p=position(d)
 if(a.map!=='yeosu'||a.arrived)return null
 for(let s=where35(p.x,p.z).s-back;s>route35[a.stage].s+6;s-=1.5){
  const q=stand35(s)
  if([[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]].every(([x,z])=>ok(q.x+x,q.z+z))&&!d.foes.some(e=>!e.down&&distance(e,q)<2))return q
 }
 return null
}
export function roadTick35(d,easy){
 const a=d.road33
 if(a.arrived){const room=tour35(d);return pulse44(d)||room}
 const p=position(d),{s,u}=where35(p.x,p.z)
 if(d.seat<0&&!d.air29&&!d.high29&&(distance(p,route35[last35])<3.4||onCampus35(p))){
  a.stage=last35;a.arrived=true;a.arrive35=d.clock
  return '여수한려초등학교 정문 도착'
 }
 if(field35(p.x,p.z)<0||u<-left35(s)-30)return ''
 for(let i=last35-1;i>a.stage;i--)if(s>=route35[i].s-1.5){
  a.stage=i
  const gift=a.map==='yeosu'?gift35(d,easy):''
  return route35[i].name+' 통과 · '+(gift||'학교까지 '+remain35(d))
 }
 return ''
}
const arrows='↑↗→↘↓↙←↖'
const branches=[
 {road:side35,portal:sidePortal35,on:(s,u)=>u<0&&s>fork35-4&&s<P0+8,out:s=>s<fork35-6},
 {road:west35,portal:westPortal35,on:(s,u)=>u<0&&s>P1-8&&s<merge35+4,out:s=>s>merge35+6}
]
// 길 밖(막힌 하행선, 골목, 로터리 건너편)에서 큰길로 돌아가는 점들을 잇는다.
function rejoin(p,s,u,path){
 const branch=branches.find(q=>q.on(s,u))
 if(branch&&-u>left35(s)+.2){
  const near=branch.road.probe35(p.x,p.z)
  for(let t=Math.min(near-13,branch.portal);t>0;t-=12){
   const q=branch.road.at(t,0),w=where35(q.x,q.z)
   path.push({x:q.x,z:q.z})
   if(branch.out(w.s))break
  }
  const end=path.at(-1);return end===p?s:where35(end.x,end.z).s
 }
 const ring=rotary35.find(q=>Math.hypot(p.x-q.x,p.z-q.z)<q.outer+4)
 if(ring){
  const goal=main35.at(ring.s+ring.ring+7),a=Math.atan2(p.z-ring.z,p.x-ring.x),b=Math.atan2(goal.z-ring.z,goal.x-ring.x),turn=Math.atan2(Math.sin(b-a),Math.cos(b-a))
  if(Math.abs(turn)<.7)return s
  for(let t=.5;t<Math.abs(turn);t+=.5)path.push({x:ring.x+Math.cos(a+Math.sign(turn)*t)*ring.ring,z:ring.z+Math.sin(a+Math.sign(turn)*t)*ring.ring})
  return ring.s+ring.ring
 }
 if(u<=right35(s)+.2&&-u<=left35(s)+.2||plazas35.some(q=>Math.abs(p.x-q.x)<q.w&&Math.abs(p.z-q.z)<q.h)||field35(p.x,p.z)<-1)return s
 let best=null,near=1e9
 for(const q of alleys35){const o=q.road.seg[0];if(Math.abs(o.x-p.x)+Math.abs(o.z-p.z)>90)continue;const t=q.road.probe35(p.x,p.z),c=q.road.at(t),n=Math.hypot(c.x-p.x,c.z-p.z);if(n<near){near=n;best=q}}
 if(!best||best.kind==='gate')return s
 const t=best.road.probe35(p.x,p.z)
 for(let k=t-9;k>5;k-=9){const q=best.road.at(k);path.push({x:q.x,z:q.z})}
 const mouth=best.road.at(3,0);path.push({x:mouth.x,z:mouth.z})
 return where35(mouth.x,mouth.z).s
}
// 두 자리 사이가 담장이나 차에 막히지 않았는지 본다.
function straight(p,q){
 for(let t=.1;t<1;t+=.1)if(clearance35(p.x+(q.x-p.x)*t,p.z+(q.z-p.z)*t)<.4)return false
 return true
}
// 길을 따라 경유지까지 가는 점들.
// 가까이 세워 둔 탈것이 앞을 가리면 그 둘레로 돌아가게 한다.
const skirts=new WeakMap()
function aside35(d,p,path){
 // 네 바퀴 차는 제 너비보다 넉넉히, 더 멀리서부터 비켜 간다.
 const wide=d.seat>=0&&!slim35(d.cars[d.seat]),sight=wide?22:14,most=wide?20:13,reach=wide?15:10
 const cars=d.cars.slice(0,3).map((v,i)=>[v,i]).filter(([v,i])=>i!==d.seat&&Math.abs(v.x-p.x)<sight&&Math.abs(v.z-p.z)<sight)
 if(!cars.length||path.length<2)return path
 const body=wide?ride35(d.cars[d.seat],d.seat).radius+.2:.42,off=(x,z)=>{let r=9;for(const [v,i] of cars)r=Math.min(r,berth35(v,i,x,z));return r}
 // 안내선을 앞까지 짚어 가며 처음 막히는 곳과, 그 너머에 다시 트이는 점들을 찾는다.
 const goals=[];let hit=false,far=0
 for(let i=1;i<path.length&&far<most;i++){
  const a=path[i-1],b=path[i],n=Math.max(1,Math.ceil(distance(a,b)/.5))
  for(let k=1;k<=n&&far<most;k++){const x=a.x+(b.x-a.x)*k/n,z=a.z+(b.z-a.z)*k/n,open=off(x,z)>=body-.04;far+=distance(a,b)/n;if(!open){hit=true;goals.length=0}else if(hit)goals.push({x,z,i})}
 }
 const room=(x,z)=>Math.min(clearance35(x,z),jamGap35(d,x,z),off(x,z)),own=Math.min(body,room(p.x,p.z)-.05)
 // 안내선의 끝인 경유지를 탈것이 덮고 있으면 그 앞쪽 길로 돌아 나가게 한다.
 if(hit&&!goals.length&&far<most){
  const {s}=where35(path.at(-1).x,path.at(-1).z)
  if(s<route35[last35].s-12)for(let t=s+.5;t<s+9;t+=.5){const q=at35(t,1.6);if(room(q.x,q.z)>=body)goals.push({x:q.x,z:q.z,i:path.length})}
 }
 const key=d.seat+'/'+d.road33.stage+cars.map(([v,i])=>'/'+i+','+Math.round(v.x*4)+','+Math.round(v.z*4)).join('')
 const join=way=>{const e=way.at(-1),g=goals.find(q=>distance(q,e)<.8);return g?[path[0],...way,...path.slice(g.i)]:null}
 // 한 번 찾은 길은 끝까지 지킨다. 벗어났을 때만 다시 찾는다.
 const memo=skirts.get(d)
 if(memo?.key===key){
  // 이미 지나온 꺾임으로는 되돌리지 않는다. 다음 꺾임까지 몸이 지날 수만 있으면 그대로 간다.
  let k=memo.way.findLastIndex(q=>open35(p,q,room,memo.r,Math.min(own,memo.r)));const last=memo.way[memo.k]
  if(last&&k<memo.k&&open35(p,last,room,.2))k=memo.k
  while(k>=0&&k<memo.way.length-1&&distance(p,memo.way[k])<.75&&open35(p,memo.way[k+1],room,.2))k++
  if(k>=0)memo.k=k
  const kept=k<0?null:join(memo.way.slice(k))
  if(kept){memo.at=d.clock;return kept}
  // 안내선이 버려진 차의 반대쪽으로 옮겨 가도, 따라가던 길이 앞에 남아 있으면 바꾸지 않는다.
  if(k>=0&&d.clock-memo.at<30){
   const e=memo.way.at(-1),s=where35(e.x,e.z).s,i=path.findIndex((q,i)=>i&&where35(q.x,q.z).s>s+.5)
   if(i>0&&where35(p.x,p.z).s<s-.5){memo.at=d.clock;return [path[0],...memo.way.slice(k),...path.slice(i)]}
  }
  if(memo.miss===Math.round(p.x*2)+','+Math.round(p.z*2))return path
 }
 // 트인 점이 찾을 수 있는 거리 안에 들어오기 전에는 헛되이 찾지 않는다.
 if(!goals.some(q=>Math.max(Math.abs(q.x-p.x),Math.abs(q.z-p.z))<reach-.2))return path
 // 넉넉한 길이 없으면 몸이 겨우 지나는 틈까지 촘촘히 본다.
 let r=body,way=skirt35(p,goals,room,r,own,wide?.75:.5,reach);if(!way&&!wide)way=skirt35(p,goals,room,r=.37,Math.min(r,own),.25)
 way=(way||[]).map(q=>({x:q.x,z:q.z}));skirts.set(d,{key,way,k:0,at:d.clock,r:r-.05,miss:Math.round(p.x*2)+','+Math.round(p.z*2)})
 return way.length&&join(way)||path
}
function trip35(p,goal,gateway,drive=false){
 const {s,u}=where35(p.x,p.z),path=[p]
 // 오토바이로 교문을 지난 뒤에는 길로 되돌리지 않고 교문을 바로 가리킨다.
 const inside=onCampus35(p)
 let from=inside?goal.s:rejoin(p,s,u,path)
 if(path.length===1&&u<-4&&s>fork35-14&&s<fork35+10){
  // 갈림목에서는 두 길 사이 풀밭을 가로지르지 않도록 갈라지기 전으로 안내한다.
  const q=main35.at(s+13,s+13>fork35?.8:1.6)
  if(!straight(p,q)){const back=main35.at(fork35-3,-2.5);path.push({x:back.x,z:back.z});from=fork35-3}
 }
 const way=goal.s>=from?1:-1
 if(path.length===1){
  // 버려진 차와 방호벽에 가리지 않은 가장 먼 점부터 잇는다.
  const list=ahead35(p,from,goal.s,drive),end=list?.at(-1).s
  if(list&&(!gateway||way*(goal.s-end)>.8)){for(const q of list)path.push({x:q.x,z:q.z});from=end}
 }
 for(const q of lane35(from,goal.s,drive))path.push({x:q.x,z:q.z})
 if(gateway&&!inside){
  // 교문이 바로 보이는 곳까지 왔으면 길 쪽으로 돌려보내지 않는다.
  const q=gatePath35.road.at(6.2)
  if(distance(p,goal)>distance(q,goal)+3||!straight(p,goal))path.push({x:q.x,z:q.z})
 }
 path.push({x:goal.x,z:goal.z})
 return {s,path}
}
export function plan35(d){
 const p=position(d),a=d.road33,goal=route35[a.stage+1]
 // 도착한 뒤 길가로 나갔으면 다시 길을 따라 정문까지 이어 준다.
 if(!goal)return {s:where35(p.x,p.z).s,...planInside35(d,onCampus35(p)?null:aside35(d,p,trip35(p,route35[last35],true).path))||{path:[p],title:'도착 · 탐험',remaining:0},done:true}
 const trip=trip35(p,goal,a.stage===last35-1,d.seat>=0&&d.seat<3&&!slim35(d.cars[d.seat])),{s}=trip,path=aside35(d,p,detour35(d,s,trip.path))
 let remaining=0
 for(let i=1;i<path.length;i++)remaining+=distance(path[i],path[i-1])
 const next=path[1],theta=Math.atan2(next.x-p.x,p.z-next.z)-p.yaw-(d.look||0)
 const arrow=arrows[(Math.round(theta*4/Math.PI)%8+8)%8]
 return {path,remaining,s,goal:goal.s,theta:Math.atan2(Math.sin(theta),Math.cos(theta)),arrow,title:course35.short[a.stage+1]+' '+Math.max(1,Math.round(remaining))+' m'}
}
export function goal35(d){
 const p=position(d),a=d.road33
 if(a.arrived)return goalInside35(d,plan35(d))
 if(d.seat>=0&&haven35(p.x,p.z))return course35.arrive
 const plan=plan35(d)
 return plan.arrow+' '+route35[a.stage+1].name+' · '+Math.max(1,Math.round(plan.remaining))+' m'
}
// 학교까지 남은 실제 거리. 지도와 제목 화면에 쓴다.
export const left35Way=d=>{const p=position(d);return d.road33.arrived?0:Math.max(0,Math.round(gate-where35(p.x,p.z).s))}
export function remain35(d){
 const m=left35Way(d)
 return m>=1000?(m/1000).toFixed(1)+' km':Math.max(10,Math.round(m/10)*10)+' m'
}
