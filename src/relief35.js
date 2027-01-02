import {takeInside44} from './collection44.js'
import {mission44} from './weather44.js'
import {act44,plan44,goal44,target44} from './guide44.js'
import {court43,drinks43} from './court43.js'
import {current43} from './campus43.js'
import {interiorNotice} from './wording40.js'
// 본관 안의 임시 구호소. 전기를 살리고 주파수표를 찾아 구조 방송을 보낸다.
// 싸움은 없다. 방의 나눔과 물건 자리는 rooms35.js의 지어낸 배치를 쓴다.
import {rooms35,tasks35,finds35,entry35,roomAt35,way35,empty35,nextTask35} from './rooms35.js'
import {inGym43,courtPoint43,halls35,indoors35,wing35,place35,inFrame35,gatePath35,campus35,clear35} from './street35.js'
const halls=['hall1','hall2','stairs']
export const places35Inside=rooms35.length-halls.length
export const visited35=q=>q?q.seen.filter(i=>!halls.includes(rooms35[i].id)).length:0
const local=(x,z)=>inFrame35(wing35,x,z)
// 본관 안에 서 있으면 그 방. 문턱에서는 가까운 방을 돌려준다.
export function roomIn35(d){
 const p=d.road33?.map&&d.seat<0?indoors35(d.x,d.z):null
 return p&&roomAt35(p[0],p[1],.25)
}
// 감염자 없이 걷는 길. 무기를 들지 않고 던지지도 않는다.
export const stroll35=d=>d?.road33?.stroll35===true
export const calm35=d=>!!roomIn35(d)||stroll35(d)||!!(d.road33?.map&&d.seat<0&&inGym43(d.x,d.z))
// 손이 닿는 거리의 할 일. 벽 너머 물건은 집지 못하게 같은 방에서만 된다.
export function reliefAction35(d){
 const a=d.road33,room=a.arrived?roomIn35(d):null
 const signal=mission44(a)
 if(signal){const request=act44(d);if(request)return request}
 if(!room&&a.arrived&&d.seat<0){
  const p=inGym43(d.x,d.z)
  if(p&&drinks43(...p))return d.stamina25<100||d.run24.health<100?['water43','급수대에서 쉬기']:['wait','한려관 급수대','체력과 기력이 가득 찼어요.']
 }
 if(!room)return null
 const [x,y]=local(d.x,d.z),q=a.inside,near=(p,r)=>p.room===room.id&&Math.hypot(p.a-x,p.b-y)<r
 const active=signal?null:current43(a)
 if(active&&near(active,1.91))return ['campus43',active.verb,active.id]
 const task=!signal&&!active&&tasks35.find(t=>!q?.[t.id]&&near(t,1.7))
 if(task){
  if(task.id==='cast'&&!q?.power)return ['wait','방송 장비 확인','전기가 없습니다. 1층 전기실의 비상 발전기를 먼저 켜세요.']
  if(task.id==='cast'&&!q?.sheet)return ['wait','방송 장비 확인','구조 주파수표가 필요합니다. 2층 도서실에서 찾아보세요.']
  return ['relief35',task.verb,task.id]
 }
 const find=finds35.find(f=>!q?.taken.includes(f.id)&&near(f,1.6))
 return find?['find35',find.name+' 살펴보기',find.id]:null
}
export function useRelief35(d,action,id){
 if(action==='water43'){
  if(reliefAction35(d)?.[0]!=='water43')return ''
  d.stamina25=d.run24.health=100
  return '한려관에서 물을 마시고 체력과 기력을 회복했습니다.'
 }
 const a=d.road33,q=a.inside??=empty35()
 if(action==='find35')return takeInside44(d,id)
 if(q[id]||id==='cast'&&!(q.power&&q.sheet))return ''
 q[id]=true
 return {power:'비상 발전기 가동 · 본관에 불이 들어왔습니다',sheet:'구조 주파수표 확보 · '+(q.power?'2층 방송실로 가세요':'1층 전기실의 발전기를 켜세요'),cast:'구조 방송 송출 · 여수한려초등학교 안전지대'}[id]
}
// 처음 들어선 방을 적어 두고 이름을 알린다.
export function tour35(d){
 const a=d.road33,room=roomIn35(d)
 if(!room)return ''
 const first=!a.inside,q=a.inside??=empty35(),i=rooms35.indexOf(room)
 if(q.seen.includes(i))return ''
 q.seen.push(i)
 if(first)return '본관 임시 구호소 · '+interiorNotice
 return halls.includes(room.id)?'':room.name+' · 둘러본 곳 '+visited35(q)+'/'+places35Inside
}
// 교정의 길목. 긴 벽 기준 자리와 현관 쪽으로 이어지는 다음 번호다. 스탠드와
// 한려관, 건물 뒤를 돌아가는 가장 짧은 길에서 꺾이는 곳만 골랐다.
const yard=[[-20.025,3.4,-1],[-18,30,0],[48.75,2.75,0],[48.25,-23.5,2],[-10,37,1],[-20,10,0],[-19.75,43,0],[-12,-21.5,3],[52,6,2],[-1.75,55,4],[45.25,-15,2],[-23.75,20.25,0],[-16,32,11],[-14.5,-20,7],[-27.25,50.75,0],[58,34,8],[-14,74,6],[14.75,5.25,0],[23.75,30.25,17],[-61,51,14],[-40,36.25,11],[11.25,-20,3],[-27,81.25,16],[-14,6,0],[26,5,0],[29,16,24],[-28.75,4.25,0],[50.25,36.25,25],[-37,84.5,22],[-31,-15,7],[-38,50.75,14],[-16,62.25,6],[-64.25,32.75,19],[-64.25,27,32],[-62.75,15.75,32],[-35.25,21.25,11],[-39.75,7.5,0],[15,-24.25,10],[-44.75,36.75,11],[-6,40,12],[31,-19.5,10],[-44.5,86.5,22],[46,34.25,25],[52,50,12],[-20,8,0],[-42,21,36],[-45,23.75,45],[13.5,5.5,0],[-54,56,14],[-5.75,-20,37],[-20.5,3.25,0],[17.25,5.75,0],[-61,6,33],[-59,-5,52],[-19,81,22],[10,-13,21],[-30,51,14],[65,49,43],[-51,-27,29],[15,5,17],[-59,-2,53],[-14,44,6]].map(([a,b,next])=>({...place35(wing35,a,b),next}))
for(const q of yard)q.left=q.next<0?0:yard[q.next].left+Math.hypot(q.x-yard[q.next].x,q.z-yard[q.next].z)
// 걸어갈 길이 몸 너비보다 좁아지는 길이. 0이면 곧장 갈 수 있다.
const tight=(p,q)=>{const l=Math.hypot(q.x-p.x,q.z-p.z),n=Math.ceil(l/.35);let m=0;for(let i=1;i<=n;i++)if(l*i/n>.5&&!clear35(p.x+(q.x-p.x)*i/n,p.z+(q.z-p.z)*i/n,.39))m++;return m*.35}
const open=(p,q,body=.39)=>{const l=Math.hypot(q.x-p.x,q.z-p.z),n=Math.ceil(l/.45);for(let i=1;i<=n;i++)if(l*i/n>.5&&!clear35(p.x+(q.x-p.x)*i/n,p.z+(q.z-p.z)*i/n,body))return false;return true}
const seen={x:1e9,z:1e9,node:0,held:-1}
// 곧장 걸어갈 수 있는 길목 가운데 현관까지 가장 짧은 것부터 이어 간다.
function yardWay(p){
 const g=courtPoint43(p.x,p.z)
 // 문 안쪽과 바깥쪽에서 각각 긴 벽에 수직으로 들어서도록 한다.
 if(g&&(inGym43(p.x,p.z)||Math.abs(g[0]-court43.door)<court43.half&&g[1]>court43.h&&g[1]<court43.canopy+.35)){
  const between=b=>place35(halls35.hall.box,court43.door,b),out=between(14.45)
  return [...(g[1]<6.65?[between(6.69)]:[]),out,...yardWay(out)]
 }
 const moved=Math.hypot(p.x-seen.x,p.z-seen.z)
 if(moved>.25){
  const list=yard.map((q,i)=>[q.left+Math.hypot(q.x-p.x,q.z-p.z),i]).sort((a,b)=>a[0]-b[0])
  if(moved>3)seen.held=-1
  const pick=list.find(([,i])=>open(p,yard[i]))||[...list].sort((a,b)=>a[0]-yard[a[1]].left-b[0]+yard[b[1]].left).slice(0,8).map(([l,i])=>[l+12*tight(p,yard[i]),i]).sort((a,b)=>a[0]-b[0])[0]
  // 길목을 지나면 다음 길목을 붙잡아 화살표가 앞뒤로 뒤집히지 않게 한다.
  const kept=seen.held>=0&&open(p,yard[seen.held],.2)&&list.find(([,i])=>i===seen.held)
  if(!kept)seen.held=-1
  seen.node=kept&&pick[0]>kept[0]-1.5?seen.held:pick[1]
  const q=yard[seen.node];if(q.next>=0&&Math.hypot(q.x-p.x,q.z-p.z)<.45)seen.held=seen.node=q.next
  seen.x=p.x;seen.z=p.z
 }
 const path=[];for(let i=seen.node;i>=0;i=yard[i].next)path.push(yard[i])
 return path.map(({x,z})=>({x,z}))
}
const arrows='↑↗→↘↓↙←↖'
// 두 학교 이야기를 전환해도 지도·일시 정지·보행 안내는 같은 순서로 현재 할 일을 찾는다.
export const nextSchool35=a=>a?.map&&a.arrived?target44(a)||current43(a)||nextTask35(a.inside):null
// 다음 할 일까지 문과 계단을 지나는 길. 다 마쳤으면 null이다.
export function planInside35(d,way){
 if(mission44(d.road33))return plan44(d,way)
 const a=d.road33,task=current43(a)||nextTask35(a.inside),v=d.cars[d.seat]||d
 if(!task)return null
 const p={x:v.x,z:v.z},[x,y]=local(p.x,p.z),out=campus35(p.x,p.z)<.3,path=out&&way?[...way]:[p]
 if(out){const g=gatePath35.road.at(9.6);path.push({x:g.x,z:g.z})}
 const front=path.length-1
 const inside=indoors35(p.x,p.z)
 if(!inside&&(out||y>3.8||y<-1||Math.abs(x-entry35.a)>1.2))path.push(...yardWay(path.at(-1)))
 const door=path.length
 for(const [m,n] of way35(x,inside?y:9,task))path.push(place35(wing35,m,n))
 let remaining=0,near=0;for(let i=1;i<path.length;i++){remaining+=Math.hypot(path[i].x-path[i-1].x,path[i].z-path[i-1].z);if(i===(out?front:door))near=remaining}
 const next=path.find((q,i)=>i&&(i===path.length-1||Math.hypot(q.x-p.x,q.z-p.z)>(i<door-1?.2:.9))),turn=Math.atan2(next.x-p.x,p.z-next.z)-v.yaw-(d.look||0),theta=Math.atan2(Math.sin(turn),Math.cos(turn))
 return {path,remaining,theta,arrow:arrows[(Math.round(theta*4/Math.PI)%8+8)%8],task,inside:!!inside,title:(out?'학교 정문':inside?task.short:'본관 현관')+' '+Math.max(1,Math.round(inside?remaining:near))+' m'}
}
export function goalInside35(d,plan=planInside35(d)){
 const a=d.road33,q=a.inside||empty35()
 if(!plan?.task){
  const all=(a.scenes35?.help?.done?1:0)+(a.cast35===undefined?0:3),met=Math.min(all,a.met35?.length||0)
  return '구조 방송 완료 · '+(met<all?'생존자에게 인사하기 '+met+'/'+all:'학교 탐험')+' · 찾은 아이템 '+q.taken.length+'/'+finds35.length
 }
 // 아직 들어가 보지 않았으면 현관부터, 마당에 나와 있으면 현관까지의 거리를 알린다.
 if(mission44(a))return goal44(d,plan)
 if(current43(a))return (a.campus43.step+1)+'/10 · '+plan.arrow+' '+plan.title
 if(!a.inside)return '도착 · '+plan.arrow+' '+plan.title
 return plan.arrow+' '+plan.task.goal+' · '+Math.max(1,Math.round(plan.remaining))+' m'
}
