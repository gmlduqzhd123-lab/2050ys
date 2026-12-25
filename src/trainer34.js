import {arms24} from './arsenal24.js'
import {names25} from './scavenge25.js'
import {quick35,heals35} from './items35.js'
import {move31,look31,key31,attack31} from './input31.js'
import {sensed34} from './guideMap34.js'
import {interior34} from './services34.js'
import {haven33,course33} from './route33.js'
import {reliefAction35} from './relief35.js'
import {clearance35} from './street35.js'
import {warn35} from './assault35.js'
import {sceneHint35} from './scenes35.js'
import {ride35} from './rides35.js'
const legs=['중앙동 상가까지 직진하세요','서시장 표지에서 왼쪽으로 도세요','붉은 간판 아래로 직진하세요','시장 끝에서 오른쪽으로 도세요','여서동 큰길을 따라가세요','문화의 거리에서 왼쪽으로 가세요','오른쪽으로 돌아 횡단보도까지 가세요','횡단보도에서 학교 정문으로 가세요']
const turns={1:'서시장 쪽으로 좌회전',2:'시장 끝에서 우회전',4:'문화의 거리로 좌회전',5:'여문1로로 우회전'}
export function guidanceLevel34(o){return o.coach===false?'survival':o.guide34||'friendly'}
export function progress34(d){
 const a=d.road33
 return a.lessons??={moved:false,attacked:false,healed:false,looted:false,rides:false,deaths:0}
}
// 새 공격마다 어떻게 피하는지 한 줄로 알린다. 화면 밖이면 화살표를 붙인다.
function omen35(d,o,touch,urgent){
 const w=warn35(d)
 if(!w)return ''
 const {type,turn=0}=w,side=Math.abs(turn)>2.3?'↓ ':turn>.62?'→ ':turn<-.62?'← ':''
 const dodge=touch?'':key31(o,'KeyZ')+' · ',hit=touch?'':attack31(o)+' · '
 const soon={held:hit+'붙잡힘, 공격을 연타해 뿌리치세요',pounce:side+dodge+'덮치기 준비, 옆으로 회피하세요',grab:side+'붙잡기 준비, 뒤로 물러나세요',crawl:side+(touch?'':key31(o,'Space')+' · ')+'발밑 감염자, 점프하거나 공격하세요'}
 const late={call:side+hit+'울음 준비, 지금 공격해 끊으세요',hide:side+'차 뒤에서 쿵 소리, 먼저 살펴보세요',ring:'감염자가 에워쌉니다. 벽을 등지세요'}
 return (urgent?soon:late)[type]||''
}
// 차를 탄 채 감염자가 붙었을 때의 안내.
function pest35(d,v,o,touch){
 const dead=v.hp<=0||v.fuel<=0&&ride35(v,d.seat).fuel>0
 // 멈춰 있으면 꺾거나 제동해도 떨어지지 않는다.
 if(d.cling35)return '매달린 감염자 · '+(dead?'내려서 떨치세요':Math.abs(v.v)<2.5?'출발해 꺾거나 내려서 떨치세요':touch?'스틱을 옆으로 꺾거나 제동하세요':'좌우로 꺾거나 Space로 급히 멈추세요')
 // 연료가 떨어진 차에는 속도를 내라고 하지 않는다. 보충 안내가 대신 나온다.
 if(!(d.clock-d.bang35<36)||dead&&v.hp>0)return ''
 return v.hp<=0?'차가 부서졌습니다. 내려서 피하세요':Math.abs(v.v)<4.5?(ride35(v,d.seat).open?'감염자가 붙었습니다. 속도를 내세요':'차를 두드립니다. 속도를 내세요'):''
}
export function trainer34(){
 let last,clock,stage,seat,x,z,yaw,stuck=0,near=false
 return (d,plan,o,touch,aim,action,caption)=>{
  const p=d.cars[d.seat]||d,a=d.road33,vehicle=d.seat>=0,k=d.kit,l=progress34(d)
  const course=course33(d),home='정문',haven=haven33(p.x,p.z)
  const reset=d!==last||stage!==a.stage||seat!==d.seat||clock>d.clock
  if(reset){
   last=d;stage=a.stage;seat=d.seat;clock=d.clock;stuck=0;near=false
   x=p.x;z=p.z;yaw=p.yaw
  }
  const elapsed=d.clock-clock
  if(reset||elapsed>=4){
   near=d.foes.some(e=>Math.hypot(p.x-e.x,p.z-e.z)<13&&sensed34(d,e))
   const motion=Math.hypot(p.x-x,p.z-z)>.42
   if(motion)l.moved=true
   const looking=Math.abs(p.yaw-yaw)>.22
   const engaged=aim||near||d.cover25||d.shot24&&d.clock-d.shot24.at<70||k.reload
   if(motion||looking||engaged){stuck=0;x=p.x;z=p.z;yaw=p.yaw}
   else stuck+=elapsed
   clock=d.clock
  }
  if(d.shot24)l.attacked=true
  if(a.found.length)l.looted=true
  if(vehicle)l.rides=true
  const mode=guidanceLevel34(o),friendly=mode==='friendly',road=plan?.path[1]
  const guide={text:caption||'',trail:null,help:false,level:0}
  // 붙잡혔을 때의 안내는 어느 안내 단계에서나 보인다.
  const omen=mode!=='survival'||d.held35?omen35(d,o,touch,true):''
  if(omen){guide.text=omen;return guide}
  const pest=vehicle&&a.map&&mode!=='survival'?pest35(d,p,o,touch):''
  if(pest){guide.text=pest;return guide}
  if(mode==='survival'||!road)return guide
  if(a.arrived){
   // 도착한 뒤에는 남은 임무 쪽만 짧게 알려 준다.
   const press=touch?'버튼을 눌러 ':key31(o,'KeyS')+' · ',level=stuck>=900?3:stuck>=300?2:stuck>=150?1:0
   guide.level=level
   // 첫 화살표를 그릴 자리가 있을 때만 바닥 화살표를 쓴다.
   const at=d.cars[d.seat]||d,far=road&&Math.hypot(road.x-at.x,road.z-at.z)
   if(friendly&&!vehicle&&level>=2&&Math.abs(plan.theta)<1.94&&far>2&&clearance35(at.x+(road.x-at.x)*2/far,at.z+(road.z-at.z)*2/far)>=.37)guide.trail=road
   if(caption||vehicle)return guide
   if(action==='relief35'||action==='find35')guide.text=press+reliefAction35(d)?.[1]
   else if(friendly&&level)guide.text=plan.arrow+' '+(guide.trail?'바닥의 화살표를 따라가세요':plan.title+' 방향으로 이동하세요')
   return guide
  }
  const act=touch?'누르기':key31(o,'KeyS'),turn=(course.turns||turns)[stage],at=course.turnAt?.[stage]
  const turning=at&&plan.s>at[0]-(vehicle?36:0)&&plan.s<at[1]
  const pack=touch?'배낭':'I',level=stuck>=900?4:stuck>=450?3:stuck>=300?2:stuck>=150?1:0
  guide.level=level
  const behind=Math.abs(plan.theta)>1.94
  const skip=action&&action!=='photo33'&&action!=='none'&&action!=='exit'
  if(friendly&&!near&&!aim&&!skip&&!vehicle&&level>=3&&!haven&&!behind)guide.trail=road
  if(caption)return guide
  const store=interior34(p.x,p.z)
  const calmer=omen35(d,o,touch,false),scene=sceneHint35(d)
  if(calmer)guide.text=calmer
  else if(haven)guide.text=vehicle?(Math.abs(p.v)>.6?(touch?'제동을 눌러 멈추세요':'Space로 차를 멈추세요'):(touch?'하차를 누르세요':act+' · 차에서 내리세요')):'안전지대 · '+home+'까지 걸어가세요'
  else if(vehicle&&p.fuel<12)guide.text=pack+' · '+(a.map&&ride35(p,d.seat).power35?'예비 배터리로 바꾸세요':'연료를 보충하세요')
  else if(!vehicle&&arms24[k.slot].cap&&k.clip[k.slot]===0)guide.text=k.reload?'재장전 중':k.reserve[k.slot]?(touch?'장전 버튼을 누르세요':key31(o,'KeyE')+' · 재장전하세요'):pack+' · 다른 무기로 바꾸세요'
  else if(!vehicle&&d.run24.health<55&&d.run24.med&&!near)guide.text=touch?a.map?heals35.includes(quick35(d,1))?names25[quick35(d,1)]+' 단추를 눌러 회복하세요':names25[quick35(d,1)]+' 단추를 길게 눌러 회복 물건으로 바꾸세요':'치료를 눌러 회복하세요':key31(o,'KeyV')+' · 붕대로 회복하세요'
  else if(!vehicle&&near&&!k.reload&&!d.road33.evade&&d.stamina25>=24&&d.foes.some(e=>!e.down&&e.swing26&&d.clock-e.swing26.at<e.swing26.delay))guide.text=touch?'공격 준비 · 회피하세요':key31(o,'KeyZ')+' · 회피하세요'
  else if(!vehicle&&near)guide.text=!l.attacked?(touch?'감염자를 향해 공격을 누르세요':attack31(o)+' · 감염자를 향해 공격하세요'):'감염자 접근 · 거리를 확보하세요'
  else if(store){
   guide.trail=null
   guide.text=action==='visit34'?(touch?'수색을 눌러 ':act+' · ')+store.loot+' 확보':a.visited?.includes(store.id)?'수색 완료 · 입구로 돌아가세요':'가게 안쪽으로 더 들어가세요'
  }
  else if(scene&&!turning&&!skip&&!behind)guide.text=scene
  else if(!vehicle&&action==='box')guide.text=touch?'보급함 열기를 누르세요':act+' · 보급품을 챙기세요'
  else if(!vehicle&&action==='trunk')guide.text=touch?'차 뒤지기를 누르고 잠시 서 있으세요':act+' · 차를 뒤지고 잠시 서 있으세요'
  else if(action==='board'&&friendly&&!l.rides)guide.text=touch?'탑승을 누르거나 걸어가도 됩니다':act+' · 탑승 또는 도보로 진행'
  else if(friendly&&level===4&&!skip){
   guide.help=true;guide.text=touch?'막히면 경로 도움을 누르세요':'길이 막혔나요? '+key31(o,'KeyM')+' · 경로 도움'
  }
  else if(vehicle&&stage===course.last-1)guide.text=touch?home+' 앞에서 제동 후 하차하세요':home+' 앞에서 Space 제동 후 '+act+' 하차'
  else if(behind)guide.text=plan.arrow+' 뒤쪽 경유지로 돌아가세요'
  else if(turning&&level<2)guide.text=turn
  else if(friendly&&!aim&&Math.abs(plan.theta)>.84)guide.text=plan.arrow+' '+(plan.theta<0?'왼쪽':'오른쪽')+' 길로 이동하세요'
  else if(!vehicle&&friendly&&!l.moved&&level<2)guide.text=level?(touch?'왼쪽 둥근 스틱을 위로 밀어 보세요':(o.layout31==='standard'?'W':'↑')+' 키를 누르고 앞으로 가세요'):(touch?'왼쪽 스틱으로 이동하세요':move31(o)+' 이동 · '+look31(o)+' 시점')
  else if(level>=2&&friendly)guide.text=plan.arrow+(level===3&&!vehicle?' 바닥의 화살표를 따라가세요':' '+plan.title+' 방향으로 이동하세요')
  else if(turn&&!at&&plan.remaining<(vehicle?38:14))guide.text=turn
  else if(turn&&!at&&friendly&&!aim)guide.text=plan.arrow+' 다음 교차로까지 직진하세요'
  else if(friendly&&level===1)guide.text=plan.arrow+' '+plan.title+' 방향으로 계속 이동하세요'
  else if(vehicle&&p.model34==='medic'&&!p.treated34&&d.run24.health<70)guide.text='정차 후 '+pack+' · 구급차 응급 처치'
  else if(friendly&&vehicle)guide.text=touch?'왼쪽 스틱 운전 · 제동으로 정차':move31(o)+' 운전 · Space 제동'
  else if(friendly&&!aim)guide.text=plan.arrow+' '+(at&&plan.s>=at[1]?'계속 직진하세요':(course.legs||legs)[stage])
  return guide
 }
}
