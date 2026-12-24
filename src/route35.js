import {main35,portal35,begin35,finish35,fork35,sidePortal35,camp35,side35,alleys35,left35,right35,field35,clearance35,where35,at35,boxes35,supplies35} from './street35.js'
const [P0,P1]=portal35
export const start35=begin35+14
const spot=(name,s,u=1.6)=>{const p=at35(s,u);return {name,x:p.x,z:p.z,s}}
export const route35=[
 spot('한재로 오르막',begin35+9),spot('봉강서1길 앞',begin35+163),spot('한재터널 동쪽 입구',P0-6),
 spot('한재터널 중간',(P0+P1)*.5),spot('한재터널 서쪽 출구',P1+7),spot('터널 너머 임시 초소',finish35-9)
]
export const last35=route35.length-1
export const course35={
 map:'hanjae',name:'한재터널 시험 구간',route:route35,last:last35,supplies:supplies35,length:Math.round(route35[last35].s-start35),
 short:['오르막','골목 앞','터널 앞','터널 속','터널 끝','초소'],
 legs:['한재로 오르막을 따라 올라가세요','터널 입구까지 계속 올라가세요','조명을 켜고 터널로 들어가세요','터널 끝의 빛을 따라가세요','길 끝의 임시 초소까지 가세요'],
 turns:{},title:'한재터널을 지나는 길',safe:'초소 앞은 안전지대입니다.',arrive:'정차 후 내려서 초소까지 걸어가세요'
}
const position=d=>d.cars[d.seat]||d
export const haven35=(x,z)=>where35(x,z).s>=camp35
// 감염자가 다시 나타날 자리. 언제나 플레이어보다 앞쪽, 보이지 않는 거리에 놓는다.
export const nests35=[]
for(let s=begin35+58,i=0;s<P1-6;s+=19,i++)for(const u of [3.1,-2.7,.4,5.2,-4,1.8].map((_,k,a)=>a[(k+i)%a.length])){
 const p=at35(s,u)
 if(clearance35(p.x,p.z)<.8)continue
 nests35.push({x:p.x,z:p.z,s,face:Math.atan2(Math.sin(p.yaw+Math.PI),Math.cos(p.yaw+Math.PI))});break
}
export function startRoad35(d){
 const p=at35(start35,1.6)
 Object.assign(d,{x:p.x,z:p.z,yaw:p.yaw,night:false,weather:'sun',road33:{v:1,map:'hanjae',stage:0,photo:false,found:[],arrived:false,nest:8,kills:0}})
 d.field25.auto=false
 for(const [i,[s,u]] of [[begin35+34,2],[begin35+176,3.9],[P0+96,-2.6]].entries()){
  const q=at35(s,u);Object.assign(d.cars[i],{x:q.x,z:q.z,yaw:q.yaw})
 }
 for(let i=0;i<8;i++){const {x,z,face}=nests35[i];Object.assign(d.foes[i],{x,z,face})}
 return d
}
export const validRoad35=a=>a.map==='hanjae'&&Number.isInteger(a.nest)&&a.nest>=8&&a.nest<=nests35.length&&Number.isInteger(a.kills)&&a.kills>=0&&a.kills<=nests35.length
export const inside35=p=>Number.isFinite(p.x)&&Number.isFinite(p.z)&&p.x>=boxes35[0]&&p.x<=boxes35[1]&&p.z>=boxes35[2]&&p.z<=boxes35[3]
export function refill35(d,walkable){
 if(d.clock%12)return
 const a=d.road33,p=position(d),{s}=where35(p.x,p.z)
 for(const [k,e] of d.foes.entries()){
  const far=Math.hypot(e.x-p.x,e.z-p.z)
  if(!(e.down>=30&&far>24||far>50&&where35(e.x,e.z).s<s-44))continue
  while(a.nest<nests35.length&&nests35[a.nest].s<s+47)a.nest++
  const q=nests35[a.nest]
  if(!q||q.s>s+150)return
  if(!walkable(d,q.x,q.z)||d.foes.some(o=>o!==e&&Math.hypot(o.x-q.x,o.z-q.z)<1.2))return
  a.nest++
  if(e.down)a.kills++
  d.foes[k]={x:q.x,z:q.z,face:q.face,down:0,kind25:k}
 }
}
export function roadTick35(d){
 const a=d.road33
 if(a.arrived)return ''
 const p=position(d),{s,u}=where35(p.x,p.z)
 if(u>right35(s)+3||u< -left35(s)-3)return ''
 for(let i=last35;i>a.stage;i--)if(s>=route35[i].s-1.5){
  if(i===last35&&d.seat>=0)continue
  a.stage=i
  if(i===last35){a.arrived=true;return '임시 초소 도착 · 시험 구간 완료'}
  return route35[i].name+' · 경유지 통과'
 }
 return ''
}
const arrows='↑↗→↘↓↙←↖'
export function plan35(d){
 const p=position(d),a=d.road33,goal=route35[a.stage+1]
 if(!goal)return {path:[p],title:'도착 · 탐험',remaining:0,s:where35(p.x,p.z).s}
 const {s,u}=where35(p.x,p.z),path=[p]
 let from=s
 const inside=Math.min(right35(s)-u,u+left35(s))
 if(inside<-.2&&field35(p.x,p.z)>-1){
  // 하행 터널 앞이나 골목에 들어왔으면 갈림길까지 먼저 되돌아간다.
  const branch=u<0&&s>fork35-4&&s<P0+8
  if(branch){
   const near=side35.probe35(p.x,p.z)
   for(let t=Math.min(near-13,sidePortal35);t>0;t-=12){
    const q=side35.at(t,0),w=where35(q.x,q.z)
    path.push({x:q.x,z:q.z})
    if(w.s<fork35-6)break
   }
   from=where35(path.at(-1).x,path.at(-1).z).s
  }else{
   const lane=alleys35.reduce((m,q)=>{const o=q.road.seg[0],n=Math.hypot(o.x-p.x,o.z-p.z);return n<m.n?{q,n}:m},{n:1e9}).q
   const mouth=lane.road.at(2,0);path.push({x:mouth.x,z:mouth.z});from=where35(mouth.x,mouth.z).s
  }
 }
 if(path.length===1&&u<-4&&s>fork35-14&&s<fork35+10){
  // 갈림목에서는 두 길 사이 풀밭을 가로지르지 않도록 갈라지기 전으로 안내한다.
  const q=main35.at(s+13,s+13>fork35?.8:1.6)
  for(let t=.1;t<1;t+=.1)if(clearance35(p.x+(q.x-p.x)*t,p.z+(q.z-p.z)*t)<.4){
   const back=main35.at(fork35-3,-2.5);path.push({x:back.x,z:back.z});from=fork35-3;break
  }
 }
 const way=goal.s>=from?1:-1
 for(let t=from+way*13;way*(goal.s-t)>6;t+=way*13){const q=main35.at(t,t>fork35?.8:1.6);path.push({x:q.x,z:q.z})}
 path.push({x:goal.x,z:goal.z})
 let remaining=0
 for(let i=1;i<path.length;i++)remaining+=Math.hypot(path[i].x-path[i-1].x,path[i].z-path[i-1].z)
 const next=path[1],theta=Math.atan2(next.x-p.x,p.z-next.z)-p.yaw-(d.look||0)
 const arrow=arrows[(Math.round(theta*4/Math.PI)%8+8)%8]
 return {path,remaining,s,goal:goal.s,theta:Math.atan2(Math.sin(theta),Math.cos(theta)),arrow,title:course35.short[a.stage+1]+' '+Math.max(1,Math.round(remaining))+' m'}
}
export function goal35(d){
 const p=position(d),a=d.road33
 if(a.arrived)return '도착 · 터널 너머 임시 초소'
 if(d.seat>=0&&haven35(p.x,p.z))return course35.arrive
 const plan=plan35(d)
 return plan.arrow+' '+route35[a.stage+1].name+' · '+Math.max(1,Math.round(plan.remaining))+' m'
}
