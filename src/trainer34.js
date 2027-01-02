import {stickName41} from './touch41.js'
import {gateHint35} from './ending35.js'
import {arms24,spent24} from './arsenal24.js'
import {names25} from './scavenge25.js'
import {quick35,heals35} from './items35.js'
import {move31,look31,key31,attack31} from './input31.js'
import {sensed34} from './guideMap34.js'
import {interior34} from './services34.js'
import {haven33,course33} from './route33.js'
import {reliefAction35} from './relief35.js'
import {clearance35,where35} from './street35.js'
import {warn35,wild35,open35} from './assault35.js'
import {sceneHint35} from './scenes35.js'
import {jamHint35} from './jam35.js'
import {ride35,nosed35} from './rides35.js'
import {charge35,rule35} from './level35.js'
const legs=['중앙동 상가까지 직진하세요','서시장 표지에서 왼쪽으로 도세요','붉은 간판 아래로 직진하세요','시장 끝에서 오른쪽으로 도세요','여서동 큰길을 따라가세요','문화의 거리에서 왼쪽으로 가세요','오른쪽으로 돌아 횡단보도까지 가세요','횡단보도에서 학교 정문으로 가세요']
const turns={1:'서시장 쪽으로 좌회전',2:'시장 끝에서 우회전',4:'문화의 거리로 좌회전',5:'여문1로로 우회전'}
export function guidanceLevel34(o){return o.coach===false?'survival':o.guide34||'friendly'}
export function progress34(d){
 const a=d.road33
 return a.lessons??={moved:false,attacked:false,healed:false,looted:false,rides:false,deaths:0}
}
// 주인공 옆에 띄우는 짧은 위험 표시. 눌러야 할 단추 이름을 그대로 쓰고, 화면 밖이면
// 화살표를 붙인다. 회피할 기력이 없으면 그때 할 수 있는 행동을 알려 준다.
export function cue35(d,o,touch){
 if(!wild35(d)||d.seat>=0||haven33(d.x,d.z))return null
 let w=warn35(d),reach=9
 // 든 무기로 지금 때릴 수 있는 감염자에게만 공격하라고 한다.
 // 탄약이 다 떨어진 총은 공격할 때 장갑으로 바뀌므로 장갑을 든 것으로 본다.
 const g=arms24[spent24(d)?0:d.kit?.slot||0],shot=!g.range||!!g.cap,dry=!!g.cap&&(!!d.kit.reload||!d.kit.clip[d.kit.slot])||!g.id&&charge35(d,rule35(o))===0,lands=(e,r)=>!dry&&(shot?r*Math.abs(Math.sin(turn(e)))<.45:r<g.range+.15)
 const ready=d.stamina25>=24&&!d.kit?.reload,turn=e=>Math.atan2(Math.sin(Math.atan2(e.x-d.x,d.z-e.z)-d.yaw),Math.cos(Math.atan2(e.x-d.x,d.z-e.z)-d.yaw))
 if(!w||w.type==='hide'||w.type==='ring')for(const e of d.foes){
  const r=Math.hypot(e.x-d.x,e.z-d.z),blow=e.swing26&&d.clock-e.swing26.at<e.swing26.delay
  if(e.down||r>=reach||!blow&&(w||!open35(d,e)||r>3.4||!lands(e,r)||Math.abs(turn(e))>1.2))continue
  reach=blow?r-3:r;w={type:blow?'swing':'open',turn:turn(e)}
 }
 if(!w)return null
 // 덮치는 쪽과 나란히 피하면 맞는다. 앞뒤에서 오면 옆으로, 옆에서 오면 뒤로 피한다.
 const t=w.turn||0,way=Math.abs(Math.sin(t))>.75?'뒤로':'옆으로',away=Math.abs(t)>2?'앞으로 벗어나기':'물러나기'
 const foot=!dry&&d.foes.some(e=>!e.down&&e.crawl35!==undefined&&Math.hypot(e.x-d.x,e.z-d.z)<(shot?3.4:g.range+.15))
 const lying=w.type==='crawl'&&!d.foes.some(e=>!e.down&&e.move35?.type==='crawl')
 const key=code=>touch?'':(code==='hit'?attack31(o):key31(o,code))+' '
 const word={held:key('hit')+(touch?'공격 연타':'연타'),pounce:ready?key('KeyZ')+way+' 회피':way+' 피하기',grab:away,crawl:!lying&&d.stamina25>=10?key('Space')+'점프':foot?key('hit')+'발밑 공격':'발밑 조심',call:key('hit')+'공격',hide:'차 뒤 조심',ring:'벽을 등지세요',swing:ready?key('KeyZ')+'회피':away,open:key('hit')+'지금 공격'}[w.type]
 // 움직일 쪽을 적은 말에는 화살표를 붙이지 않는다. 감염자 쪽으로 가라는 말로 읽힌다.
 const side=w.type==='pounce'||w.type==='grab'||w.type==='swing'&&!ready?'':Math.abs(t)>2.3?'↓ ':t>.62?'→ ':t<-.62?'← ':''
 const say=w.type==='pounce'?(way==='뒤로'?'옆에서 덮치면 ':'덮치기는 ')+way+(ready?' 회피하세요':' 움직여 피하세요'):w.type==='grab'&&Math.abs(t)>2?'뒤에서 붙잡으려 하면 앞으로 벗어나세요':lore35[w.type]
 return {type:w.type,turn:w.turn,word:side+word,say}
}
// 처음 두 번은 어떻게 막는지 위쪽 안내에 문장으로도 알려 준다.
const lore35={held:'붙잡히면 공격을 연타해 뿌리치세요',grab:'붙잡으려 하면 뒤로 물러나세요',crawl:'기어오는 감염자는 공격하거나 뛰어넘으세요',call:'감염자가 울부짖기 전에 공격하세요',hide:'쿵 소리가 나는 차 뒤에 감염자가 있습니다',ring:'포위되면 벽을 등지고 한 명씩 상대하세요',swing:'팔을 들면 회피하거나 물러나세요',open:'비틀거리는 감염자를 공격하면 피해가 두 배입니다'}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),marks35='↑↗→↘↓↙←↖',bare35=t=>t.replace(/^[↑↗→↘↓↙←↖] /,'')
// 차를 탄 채 감염자가 붙었을 때의 안내.
function pest35(d,v,o,touch){
 const dead=v.hp<=0||v.fuel<=0&&ride35(v,d.seat).fuel>0
 // 멈춰 있으면 꺾거나 제동해도 떨어지지 않는다.
 if(d.cling35)return '매달린 감염자 · '+(dead?'내려서 떨치세요':Math.abs(v.v)<2.5?'출발해 꺾거나 내려서 떨치세요':touch?'스틱을 옆으로 꺾거나 제동하세요':'좌우로 꺾거나 Space로 급히 멈추세요')
 // 연료가 떨어진 차에는 속도를 내라고 하지 않는다. 보충 안내가 대신 나온다.
 // 앞이 막힌 차에도 하지 않는다. 뒤로 빼라는 안내가 대신 나온다.
 if(!(d.clock-d.bang35<36)||dead&&v.hp>0||nosed35(d))return ''
 return v.hp<=0?'차가 부서졌습니다. 내려서 피하세요':Math.abs(v.v)<4.5?(ride35(v,d.seat).open?'감염자가 붙었습니다. 속도를 내세요':'차를 두드립니다. 속도를 내세요'):''
}
export function trainer34(){
 let last,clock,stage,seat,x,z,yaw,stuck=0,near=false
 let task,approached=0,remaining=0,showLegUntil=0
 // 위쪽 안내는 한 줄을 적어도 1.5초 보여 주고, 위험 표시는 깜박이지 않게 잠깐 붙들어 둔다.
 let shown='',since=0,cue=null,until=0,tell='',told=0,tired=0,again=0,urged=0,palmed=false
 const taught={},teach=(d,text,span=75)=>{tell=text;told=d.clock+span}
 // 화살표는 시선이 조금 흔들릴 때마다 바뀌지 않게, 방향이 분명히 달라진 채 잠깐 이어져야 바꾼다.
 let way=0,off=0,ticked=0,heard=0,air=false
 const steady=(d,plan)=>{
  if(!Number.isFinite(plan?.theta))return plan
  const step=Math.max(0,Math.min(8,d.clock-ticked)),slant=Math.abs(wrap(plan.theta-way*Math.PI/4));ticked=d.clock
  // 좁은 틈이나 차 모서리처럼 가까운 점을 가리킬 때는 더 빨리 따라간다.
  const [from,next]=plan.path||[],near=!!next&&Math.hypot(next.x-from.x,next.z-from.z)<9
  off=slant>(near?.42:.55)?off+step:0
  // 길이 앞에 오면 바로 곧은 화살표로 돌아온다. 늦으면 지나쳐 돌게 된다.
  if(way&&Math.abs(wrap(plan.theta))<.39){way=0;off=0}
  else if(off>=(near?3:slant>1.3?6:12)){way=Math.round(plan.theta*4/Math.PI)&7;off=0}
  return {...plan,theta:wrap(way*Math.PI/4),raw:plan.theta,arrow:marks35[way]}
 }
 const guide=(d,plan,o,touch,aim,action,caption)=>{
  // 조사 직후에는 같은 장이라도 새 목적지로 즉시 방향과 안내를 맞춘다.
  if(task!==plan?.task){last=null;task=plan?.task}
  if(!wild35(d))return read(d,plan,o,touch,aim,action,caption)
  if(d!==last||d.clock<since){way=off=0;ticked=d.clock;if(Number.isFinite(plan?.theta))way=Math.round(plan.theta*4/Math.PI)&7;shown='';since=told=until=again=0;cue=null;if(d!==last&&d.clock<90&&!d.road33.arrived)teach(d,'목표 · 여수한려초등학교까지 약 4 km',90)}
  // 차에 타거나 내리면 앞의 안내를 붙들지 않는다.
  if(d.seat!==seat)shown=''
  plan=steady(d,plan)
  // 학교 무전이 나오는 동안에는 급하지 않은 도움말을 미룬다.
  if(air&&told>d.clock)told+=Math.max(0,Math.min(8,d.clock-(heard||d.clock)))
  heard=d.clock
  const g=read(d,plan,o,touch,aim,action,caption),hold=d.seat>=0?20:45
  if(caption){shown='';return g}
  // 돌라는 안내는 이미 돌아서 길이 앞에 있으면 바로 바꾼다.
  if(shown&&g.text!==shown&&!g.now&&d.clock-since<hold&&!(marks35.indexOf(shown[0])>0&&plan?.arrow==='↑')){if(bare35(g.text)!==bare35(shown)){g.text=shown;return g}}
  else if(bare35(g.text)!==bare35(shown))since=d.clock
  shown=g.text
  return g
 }
 guide.hear=on=>{air=!!on}
 // 쓰러졌다 일어나면 쓰러지기 전의 안내와 위험 표시를 잊는다.
 guide.clear=()=>{last=null}
 return guide
 function read(d,plan,o,touch,aim,action,caption){
  const p=d.cars[d.seat]||d,a=d.road33,vehicle=d.seat>=0,k=d.kit,l=progress34(d)
  const course=course33(d),home='정문',haven=haven33(p.x,p.z)
  const reset=d!==last||stage!==a.stage||seat!==d.seat||clock>d.clock
  if(reset){
   last=d;stage=a.stage;seat=d.seat;clock=d.clock;stuck=0;near=false;approached=d.clock;remaining=plan?.remaining
   showLegUntil=d.clock+(a.stage?210:390)
   x=p.x;z=p.z;yaw=p.yaw
  }
  const elapsed=d.clock-clock
  if(reset||elapsed>=4){
   const was=near
   near=d.foes.some(e=>Math.hypot(p.x-e.x,p.z-e.z)<13&&sensed34(d,e))
   if(near&&!was&&!l.attacked)urged++
   const motion=Math.hypot(p.x-x,p.z-z)>.42
   if(motion)l.moved=true
   const looking=Math.abs(p.yaw-yaw)>.22
   const engaged=aim||near||d.cover25||d.shot24&&d.clock-d.shot24.at<70||k.reload
   if(motion||looking||engaged){stuck=0;x=p.x;z=p.z;yaw=p.yaw}
   else stuck+=elapsed
   clock=d.clock
  }
  if(d.shot24||d.ready>d.clock)l.attacked=true
  if(a.found.length)l.looted=true
  if(vehicle)l.rides=true
  const mode=guidanceLevel34(o),friendly=mode==='friendly',road=plan?.path[1]
  const guide={text:caption||'',trail:null,help:false,level:0,cue:null,arrow:plan?.arrow,haven,onFoot:!vehicle}
  // 붙잡혔을 때의 표시는 어느 안내 단계에서나 보인다.
  const wild=wild35(d),omen=wild&&(mode!=='survival'||d.held35)?cue35(d,o,touch):null
  if(omen){
   if(omen.type!==cue?.type&&friendly&&omen.say&&(taught[omen.type]=(taught[omen.type]||0)+1)<3)teach(d,omen.say)
   cue=omen;until=d.clock+9
  }else if(d.clock>=until||vehicle||mode==='survival')cue=null
  guide.cue=cue
  if(wild&&!vehicle&&!a.arrived&&mode!=='survival'&&d.moving24&&d.stamina25<40&&tired<2&&d.clock>=again&&told<=d.clock){
   tired++;again=d.clock+900;teach(d,touch?'스틱을 조금만 밀면 기력이 찹니다':'잠깐 멈추면 기력이 찹니다')
  }
  // 장갑을 두 번 쓰면 충전을 한 번만 알려 준다. 쉬움에서는 재지 않으므로 나오지 않는다.
  if(wild&&!vehicle&&!a.arrived&&mode!=='survival'&&!palmed&&!k.slot&&told<=d.clock&&charge35(d,rule35(o))<5){
   palmed=true;teach(d,'파동 장갑은 6발마다 자동 충전됩니다',100)
  }
  const pest=vehicle&&a.map&&mode!=='survival'?pest35(d,p,o,touch):''
  if(pest){guide.text=pest;return guide}
  if(mode==='survival'||!road)return guide
  if(a.arrived){
   // 도착한 뒤에는 남은 임무 쪽만 짧게 알려 준다.
   const press=touch?'버튼을 눌러 ':key31(o,'KeyS')+' · ',level=stuck>=900?3:stuck>=300?2:stuck>=150?1:0
   guide.level=level
   // 멈춤뿐 아니라 제자리에서 돌거나 먼 길로 돌아갈 때도 짧게 도움을 준다.
   // 메뉴에서 흐르지 않는 임무 시계 기준으로, 같은 길에서는 두 번까지만 알려 준다.
   if(task&&friendly){
    if(near||aim||vehicle||action==='signal44'||action==='campus43'||action==='relief35'||action==='wait'||
       plan.remaining<=remaining-1.4){
     approached=d.clock;remaining=plan.remaining
    }
    const idle=d.clock-approached
    guide.delay=idle>=240&&idle<390?1:idle>=600&&idle<750?2:0
   }
   // 첫 화살표를 그릴 자리가 있을 때만 바닥 화살표를 쓴다.
   const at=d.cars[d.seat]||d,far=road&&Math.hypot(road.x-at.x,road.z-at.z)
   if(friendly&&!vehicle&&level>=2&&Math.abs(plan.theta)<1.94&&far>2&&clearance35(at.x+(road.x-at.x)*2/far,at.z+(road.z-at.z)*2/far)>=.37)guide.trail=road
   if(caption||vehicle)return guide
   if(action==='signal44'&&touch)return guide
   if(action==='signal44'||action==='relief35'||action==='find35'||action==='campus43')guide.text=press+reliefAction35(d)?.[1]
   else if(friendly&&level)guide.text=plan.arrow+' '+(guide.trail?'바닥의 화살표를 따라가세요':plan.title+' 방향으로 이동하세요')
   return guide
  }
  const act=touch?'누르기':key31(o,'KeyS'),turn=(course.turns||turns)[stage],at=course.turnAt?.[stage]
  const turning=at&&plan.s>at[0]-(vehicle?36:0)&&plan.s<at[1]
  const pack=touch?'가방':'I',level=stuck>=900?4:stuck>=450?3:stuck>=300?2:stuck>=150?1:0
  guide.level=level
  const behind=Math.abs(plan.theta)>1.94
  const skip=action&&action!=='photo33'&&action!=='none'&&action!=='exit'
  if(friendly&&!near&&!aim&&!skip&&!vehicle&&level>=3&&!haven&&!behind)guide.trail=road
  if(caption)return guide
  if(wild&&told>d.clock&&!haven&&!vehicle&&!air){guide.text=tell;guide.now=true;return guide}
  const store=interior34(p.x,p.z)
  const scene=sceneHint35(d)||gateHint35(d),jam=a.map&&jamHint35(d,touch,act)
  // 무전이 나오는 동안에는 코앞까지 온 감염자만 알린다.
  const call=near&&(!wild||!air||d.foes.some(e=>!e.down&&Math.hypot(p.x-e.x,p.z-e.z)<6))
  // 바로 해야 하는 일은 앞의 안내가 남아 있어도 곧장 바꾼다.
  guide.now=haven||turning&&level<2||!vehicle&&(arms24[k.slot].cap&&k.clip[k.slot]===0&&!(wild&&spent24(d))||d.run24.health<55&&!!d.run24.med&&!near||call&&!l.attacked&&urged<4)
  guide.arriving=haven
  if(haven)guide.text=vehicle?(Math.abs(p.v)>.6?(touch?'제동을 눌러 멈추세요':'Space로 차를 멈추세요'):(touch?'하차를 누르세요':act+' · 차에서 내리세요')):'안전지대 · '+home+'까지 걸어가세요'
  else if(vehicle&&p.fuel<12)guide.text=pack+' · '+(a.map&&ride35(p,d.seat).power35?'예비 배터리로 바꾸세요':'연료를 보충하세요')
  else if(!vehicle&&arms24[k.slot].cap&&k.clip[k.slot]===0&&!(wild&&spent24(d)))guide.text=k.reload?'재장전 중':k.reserve[k.slot]?(touch?'장전 버튼을 누르세요':key31(o,'KeyE')+' · 재장전하세요'):pack+' · 다른 무기로 바꾸세요'
  else if(!vehicle&&d.run24.health<55&&d.run24.med&&!near)guide.text=touch?a.map?heals35.includes(quick35(d,1))?names25[quick35(d,1)]+' 버튼을 눌러 회복하세요':names25[quick35(d,1)]+' 버튼을 길게 눌러 회복 아이템으로 바꾸세요':'치료를 눌러 회복하세요':key31(o,'KeyV')+' · 붕대로 회복하세요'
  else if(!wild&&!vehicle&&near&&!k.reload&&!d.road33.evade&&d.stamina25>=24&&d.foes.some(e=>!e.down&&e.swing26&&d.clock-e.swing26.at<e.swing26.delay))guide.text=touch?'공격 준비 · 회피하세요':key31(o,'KeyZ')+' · 회피하세요'
  // 싸우지 않고 지나가는 사람에게 공격하라는 말을 되풀이하지 않는다.
  else if(!vehicle&&call&&(!wild||!l.attacked&&urged<4))guide.text=!l.attacked?(touch?'감염자를 향해 공격을 누르세요':attack31(o)+' · 감염자를 향해 공격하세요'):'감염자 접근 · 거리를 확보하세요'
  else if(store){
   guide.trail=null
   guide.text=action==='visit34'?(touch?'수색을 눌러 ':act+' · ')+store.loot+' 확보':a.visited?.includes(store.id)?'수색 완료 · 입구로 돌아가세요':'가게 안쪽으로 더 들어가세요'
  }
  else if(jam){guide.text=jam;guide.trail=null;guide.jam=true}
  else if(wild&&vehicle&&nosed35(d)){guide.now=true;guide.trail=null;guide.text=nosed35(d)>1?'앞뒤가 막혔습니다 · 내려서 걸어가세요':'막혔습니다 · '+(touch?'스틱을 아래로 당겨':(o.layout31==='standard'?'S':'↓')+' 키로')+' 뒤로 빼세요'}
  else if(scene&&!turning&&!skip&&!behind)guide.text=scene
  else if(!vehicle&&action==='box')guide.text=touch?'보급함 열기를 누르세요':act+' · 보급품을 챙기세요'
  else if(!vehicle&&action==='trunk')guide.text=touch?'차량 수색을 누르고 잠시 기다리세요':act+' · 차량 수색 후 잠시 기다리세요'
  else if((action==='board'||action==='lot43')&&friendly&&!l.rides)guide.text=touch?'탑승을 누르거나 걸어가도 됩니다':act+' · 탑승 또는 도보로 진행'
  else if(friendly&&level===4&&!skip){
   guide.help=true;guide.text=touch?'막히면 길 안내를 누르세요':'길이 막혔나요? '+key31(o,'KeyM')+' · 길 안내'
  }
  else if(vehicle&&stage===course.last-1)guide.text=touch?home+' 앞에서 제동 후 하차하세요':home+' 앞에서 Space 제동 후 '+act+' 하차'
  else if(behind)guide.text=plan.arrow+(wild&&plan.goal>plan.s&&where35(road.x,road.z).s<plan.s-.5?' 막힌 곳입니다 · 조금 물러난 뒤 옆길로 가세요':' 이전 경유지로 돌아가세요')
  else if(turning&&level<2)guide.text=turn
  else if(friendly&&!aim&&(Math.abs(plan.theta)>.84||plan.theta&&Math.abs(plan.raw||0)>.84))guide.text=plan.arrow+' '+(plan.theta<0?'왼쪽':'오른쪽')+' 길로 이동하세요'
  else if(!vehicle&&friendly&&!l.moved&&level<2)guide.text=level?(touch?stickName41(o)+'을 위로 미세요':(o.layout31==='standard'?'W':'↑')+' 키를 누르고 앞으로 가세요'):(touch?stickName41(o)+'을 밀어 보세요':move31(o)+' 이동 · '+look31(o)+' 시점')
  else if(level>=2&&friendly)guide.text=plan.arrow+(level===3&&!vehicle?' 바닥의 화살표를 따라가세요':' '+plan.title+' 방향으로 이동하세요')
  else if(turn&&!at&&plan.remaining<(vehicle?38:14))guide.text=turn
  else if(turn&&!at&&friendly&&!aim)guide.text=plan.arrow+' 다음 교차로까지 직진하세요'
  else if(friendly&&level===1)guide.text=plan.arrow+' '+plan.title+' 방향으로 계속 이동하세요'
  else if(vehicle&&p.model34==='medic'&&!p.treated34&&d.run24.health<70)guide.text='정차 후 '+pack+' · 구급차 응급 처치'
  else if(friendly&&(vehicle||!aim)){
   // 경유지에 들어설 때만 운전·직진 요령을 덧붙인다. 길을 벗어나거나 막히면 위의 안내가 우선이다.
   guide.cruising=d.clock>=showLegUntil
   if(vehicle)guide.text=touch?stickName41(o,false)+'으로 운전 · 제동으로 정차':move31(o)+' 운전 · Space 제동'
   else guide.text=plan.arrow+' '+(at&&plan.s>=at[1]?'계속 직진하세요':(course.legs||legs)[stage])
  }
  return guide
 }
}
