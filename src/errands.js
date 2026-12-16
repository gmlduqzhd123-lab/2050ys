import {angle,delta,dist} from './rules.js'
import {activeBuff,consume} from './satchel.js'

// The old two-room repair remains open so that a 6.6 expedition can resume mid-task.
export const jobs={
 G:['얼음창고 전원','마른 통로','전원함','냉각기'],
 H:['막차 유실물','19시 42분','20시 16분','20시 49분'],
 J:['해상 객차','서쪽 승강장','중앙 승강장','동쪽 승강장'],
 P:['간판의 불빛','1번 포차','2번 포차','3번 포차'],
 L:['동백숲 파도','서쪽 부표','숲길 부표','등대 부표'],
 K:['다리의 두 불빛','서쪽 전망대','귀항 송신기','동쪽 전망대']
}
// All coordinates are shared with the scene, touch prompts, compass and chart.
export const stations={
 G:[[-5.3,4.2],[-1.7,2.4],[5.1,-.65]],
 H:[[-6,-1],[1.65,3.24],[6.1,6.38]],
 J:[[-5,4.15],[0,4.15],[5,4.15]],
 P:[[-2.24,7.53],[.8,3],[5.6,-1.32]],
 L:[[-6.2,5.36],[-3.9,-1],[5.9,2.64]],
 K:[[-6,-1.12],[.4,5.38],[6,-1.12]]
}
export const posts=c=>stations[c].map(([x,z])=>({x,z}))
export const furniture={
 G:[[-3.6,2.47,1.25,.82],[2.3,3.1,2.7,1.02],[3.84,5.68,1.2,.89]],
 H:[[-3.26,4,2.25,.52],[4.37,1.23,2.12,.54]],
 J:[],
 P:[[-2.93,3.36,2.3,1.06],[1.99,5.42,1.96,1.16],[-4.5,.12,1.1,1.27]],
 L:[[-3,6,1.96,1.74],[-.7,3.14,2.11,1.53],[3.1,1.38,1.6,1.61],[4.94,6.35,2.42,1.79]],
 K:[[-3.86,2,2.81,.44],[3.86,2,2.81,.44]]
}
import {deepMarket} from './sideways.js'
export function allowed(c,x,z){
 if(c==='G'&&deepMarket(x,z))return true
 if(c==='P'&&Math.abs(x)>3.76&&Math.abs(x)<6.76&&z>3.83&&z<11.32)return false
 if(Math.abs(x)>10.45||z< -2.24||z>11.7||Math.abs(x)>6.61&&z<3.67&&z>1.04||Math.abs(x)<.65&&Math.abs(z)<.73)return false
 return !furniture[c]?.some(([a,b,w,h])=>Math.abs(x-a)<w/2+.21&&Math.abs(z-b)<h/2+.21)
}
export const correct=(s,c)=>((s.seed||0)+(c==='P'?2:0))%3
export const ferry=tick=>9*Math.sin(tick/63)
export const cabin=tick=>5.63*Math.sin(tick*Math.PI/124)
export const taskStage=(s,c)=>s.errands?.[c]||0
export const ready=(s,c)=>taskStage(s,c)===3
const order=(s,c)=>c==='K'?[0,2,1]:[0,1,2].map(i=>(i+correct(s,c))%3)
export const shortCut=s=>s.grid||s.bag?.power
export function goalPost(s,c){
 const n=taskStage(s,c)
 const i=c==='G'?(n?2:shortCut(s)?1:0):c==='H'||c==='P'?correct(s,c):c==='J'?1:order(s,c)[n]
 return {...posts(c)[i],name:jobs[c][i+1],i}
}
export function taskHint(s,c){
 const n=taskStage(s,c)
 if(n===3)return '신호 연결 준비 완료'
 const point=goalPost(s,c)
 switch(c){
 case 'G':return n?'오른쪽 냉각기 복구':'왼쪽 마른 길 또는 중앙 전원함'
 case 'H':return '막차 '+point.name+' · 같은 시각의 보관함 찾기'
 case 'J':return '객차가 승강장 위를 지날 때 탑승'
 case 'P':return '불빛이 바닥에 번지는 포차에서 방송 복구'
 case 'L':return '파도 '+(n+1)+'/3 · '+point.name+'에서 신호 듣기'
 case 'K':return n<2?point.name+'에서 교각과 배의 불빛 관측':'중앙 송신기에서 귀항 신호 보내기'
 }
}
export function localPrompt(s){
 const r=s.room,c=r.field
 if(s.stamps.includes(c)||ready(s,c))return null
 if(r.ride)return null
 const i=posts(c).findIndex(p=>dist(p,r)<1.72)
 if(i<0)return null
 return ['task',jobs[c][i+1]+' · '+({G:['우회','복구','가동'][i],H:'보관함 열기',P:'방송 연결',J:'객차 탑승',L:'파도 듣기',K:i===1?'송신':'불빛 관측'})[c],i]
}
export function solve(s,i){
 const r=s.room,c=r?.field
 if(!jobs[c]||s.stamps.includes(c)||ready(s,c)||r.ride||!posts(c)[i]||dist(r,posts(c)[i])>=1.72)return ''
 const target=goalPost(s,c).i,n=taskStage(s,c)
 let phase=3,message='신호를 찾았습니다.'
 if(c==='G'){
  if(i===1&&!n){
   if(!s.grid&&!consume(s,'power'))return '예비 전원이나 은호가 필요합니다. 왼쪽 마른 통로도 열려 있습니다.'
   s.drained=true;message=s.grid?'은호가 전원을 연결했습니다.':'예비 전원으로 냉각기를 복구했습니다.'
  }else if(i===0&&!n){phase=1;message='우회 통로 확보 · 반대편 냉각기를 가동하세요.'}
  else if(i!==2||!n)return taskHint(s,c)
 }
 if(c==='J'){
  const off=Math.abs(cabin(s.tick)-posts(c)[i].x)
  if(off>1.72)return '아직 객차가 멉니다. 지붕 그림자가 발밑에 올 때 다시 누르세요.'
  r.ride={start:s.tick,x:cabin(s.tick),to:i===2?-5.25:5.25}
  r.x=r.ride.x;r.z=4.1;s.exposure=null;s.slide=null;s.yaw=s.facing=0
  return '객차 탑승 · 도착 지점을 살펴보세요'
 }
 if(c==='P'&&i===target){s.noise=36;s.broadcastAt=s.tick;message='방송 재개 · 불빛을 피해서 귀환하세요.'}
 if((c==='P'||c==='H')&&i!==target){
  s.noise=23;return c==='H'?'이미 출발한 열차입니다. '+taskHint(s,c):'전원이 꺼져 있습니다. '+taskHint(s,c)
 }
 if(c==='K'||c==='L'){
  if(i!==target)return taskHint(s,c)
  if(c==='K'&&n<2){
   const a=angle(ferry(s.tick)-r.x,-12-r.z)
   if(Math.abs(delta(s.yaw,a))>.21){s.yaw=s.facing=a;s.pitch=.018;return '구조선 불빛을 찾았습니다. 지나가기 전에 다시 관측하세요.'}
  }
  phase=n+1
  if(phase<3)message=c==='L'?'파도와 부표의 신호가 겹칩니다.':'교각 불빛을 기록했습니다.'
 }
 s.errands??={};s.errands[c]=phase
 return message
}
export function ridePoint(ride,tick){
 const u=Math.min(1,Math.max(0,(tick-ride.start)/150)),k=u*u*(3-2*u)
 return {x:ride.x+(ride.to-ride.x)*k,z:4.1-5.5*k,y:3.44+2.1*Math.sin(k*Math.PI)-2.44*k,done:u===1}
}
export function advanceRide(s){
 const r=s.room
 if(!r?.ride)return false
 const p=ridePoint(r.ride,s.tick)
 r.x=p.x;r.z=p.z
 if(!p.done)return false
 delete r.ride
 s.energy=Math.min(100,s.energy+22);s.errands??={};s.errands.J=3
 return true
}
export const flooded=s=>s.room?.field==='G'&&!s.drained&&s.room.z>4.9&&s.room.z<7.3&&s.room.x> -3.5&&!activeBuff(s,'dry')
export function crossingWater(s,pace){
 if(!flooded(s)||!pace)return pace
 if(!s.crouch)s.noise=7
 return s.gear.includes('drybag')?pace*.9:pace*((s.weather==='rain'||s.weather==='storm')?.59:.74)
}
