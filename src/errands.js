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
export const stops=[{x:-5,z:4.15},{x:0,z:4.15},{x:5,z:4.15}]
export const correct=(s,c)=>((s.seed||0)+(c==='P'?2:0))%3
export const cabin=tick=>5.63*Math.sin(tick*Math.PI/124)
export const taskStage=(s,c)=>s.errands?.[c]||0
export const ready=(s,c)=>taskStage(s,c)===3
const order=(s,c)=>c==='K'?[0,2,1]:[0,1,2].map(i=>(i+correct(s,c))%3)
export const shortCut=s=>s.grid||s.bag?.power
export function goalPost(s,c){
 const n=taskStage(s,c)
 const i=c==='G'?(n?2:shortCut(s)?1:0):c==='H'||c==='P'?correct(s,c):c==='J'?1:order(s,c)[n]
 return {...stops[i],name:jobs[c][i+1],i}
}
export function taskHint(s,c){
 const n=taskStage(s,c)
 if(n===3)return '신호 연결 준비 완료'
 const point=goalPost(s,c)
 switch(c){
 case 'G':return n?'오른쪽 냉각기 복구':'왼쪽 마른 길 또는 중앙 전원함'
 case 'H':return '막차 '+point.name+' · 같은 시각의 보관함 찾기'
 case 'J':return '객차가 승강장 위를 지날 때 탑승'
 case 'P':return '빛이 비치는 '+point.name+'에서 방송 복구'
 case 'L':return '파도 '+(n+1)+'/3 · '+point.name+'에서 신호 듣기'
 case 'K':return n<2?point.name+'에서 정면 교각 조준':'중앙 송신기에서 귀항 신호 보내기'
 }
}
export function localPrompt(s){
 const r=s.room,c=r.field
 if(s.stamps.includes(c)||ready(s,c))return null
 const i=stops.findIndex(p=>dist(p,r)<1.72)
 if(i<0)return null
 return ['task',jobs[c][i+1]+' · '+({G:['우회','복구','가동'][i],H:'보관함 열기',P:'방송 연결',J:'객차 탑승',L:'파도 듣기',K:i===1?'송신':'불빛 관측'})[c],i]
}
export function solve(s,i){
 const r=s.room,c=r?.field
 if(!jobs[c]||s.stamps.includes(c)||ready(s,c)||!stops[i]||dist(r,stops[i])>=1.72)return ''
 const target=goalPost(s,c).i,n=taskStage(s,c)
 let phase=3,message='신호를 찾았습니다.'
 if(c==='G'){
  if(i===1&&!n){
   if(!s.grid&&!consume(s,'power'))return '예비 전원이나 은호가 필요합니다. 왼쪽 마른 통로도 열려 있습니다.'
   message=s.grid?'은호가 전원을 연결했습니다.':'예비 전원으로 냉각기를 복구했습니다.'
  }else if(i===0&&!n){phase=1;message='우회 통로 확보 · 반대편 냉각기를 가동하세요.'}
  else if(i!==2||!n)return taskHint(s,c)
 }
 if(c==='J'){
  const off=Math.abs(cabin(s.tick)-stops[i].x)
  if(off>1.72)return '아직 객차가 멉니다. 지붕 그림자가 발밑에 올 때 다시 누르세요.'
  r.x=-r.x;r.z=1.24;s.energy=Math.min(100,s.energy+22);message='건너편 플랫폼 도착 · 기력 회복'
 }
 if((c==='P'||c==='H')&&i!==target){
  s.noise=23;return c==='H'?'이미 출발한 열차입니다. '+taskHint(s,c):'전원이 꺼져 있습니다. '+taskHint(s,c)
 }
 if(c==='K'||c==='L'){
  if(i!==target)return taskHint(s,c)
  if(c==='K'&&n<2){
   const a=angle((i===2?9:-9)-r.x,-13-r.z)
   if(Math.abs(delta(s.yaw,a))>.36){s.yaw=s.facing=a;s.pitch=.31;return '교각 불빛에 맞췄습니다. 한 번 더 관측하세요.'}
  }
  phase=n+1
  if(phase<3)message=c==='L'?'파도와 부표의 신호가 겹칩니다.':'교각 불빛을 기록했습니다.'
 }
 s.errands??={};s.errands[c]=phase
 return message
}
export const flooded=s=>s.room?.field==='G'&&s.room.z>4.9&&s.room.z<7.3&&s.room.x> -3.5&&!activeBuff(s,'hush')
export function crossingWater(s,pace){
 if(!flooded(s)||!pace)return pace
 if(!s.crouch)s.noise=7
 return pace*((s.weather==='rain'||s.weather==='storm')?.59:.74)
}
