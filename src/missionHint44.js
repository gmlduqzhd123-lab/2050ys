// 한 줄 목표는 이미 그린 미니맵의 경로를 읽는다. 조작과 카메라, 저장 데이터는 건드리지 않는다.
import {key31} from './input31.js'
import {object40} from './wording40.js'
import {course33} from './route33.js'
import {roomIn35} from './relief35.js'
import {roomOf35} from './rooms35.js'
import {inGym43,campus35} from './street35.js'
import {mission44,percent44} from './weather44.js'
import {noClock44,seconds44,urgentLights44} from './storm44.js'

// 지도와 일지에는 긴 설명을 유지한다. 여기서는 장소와 지금 할 행동까지만 알려 준다.
const orders={
 glass:'본관 현관에서 유리문 살피기',fuse:'1층 전기실에서 전지 연결하기',
 screen:'교실 전자칠판에서 녹화 보기',bench:'1층 복도의 긴 벤치 열기',
 blinds:'2층 도서실 블라인드 걷기',echo:'도서실 창가에서 불빛 기록하기',
 loft:'독서 쉼터 아래 두 칸 조사하기',desk:'2층 방송실에서 신호 보내기',radio:'방송실에서 답신 비교하기',
 beds:'한려관에서 침상 펴기',table:'가운데 의자에 무전대 설치하기',tap:'입구 옆 급수대에서 물 받기',
 pantry:'마지막 의자에 배식대 설치하기',meet:'한려관 무전대에서 요청 듣기',
 medic:'1층 보건실에서 붕대 챙기기',blanket:'구호 교실에서 담요 챙기기',meal:'급식실에서 수프 챙기기',
 depot:'정문 밖에서 보급품 싣기',mast:'운동장 중계기 안테나 조절하기',rally:'시소 앞에서 헬기 부르기',
 goal:'골대 앞 유도등 켜기',north:'트랙 옆 유도등 켜기',west:'반대편 골대 유도등 켜기',
 drop:'운동장 중앙의 구호 상자 열기',answer:'한려관에서 마지막 답신 보내기',
 record3:'교실 사물함에서 쪽지 읽기',record5:'2층 과학실에서 파형 읽기',record2:'구호 교실에서 좌표 읽기'
}
export const objective44=t=>orders[t.id]||(t.id.startsWith('crew')?'한려관에서 '+t.verb:t.goal)

const nearby={
 glass:'열린 유리문 안쪽으로 다가가세요',screen:'교실 앞쪽 전자칠판에 다가가세요',
 bench:'삼각 무늬 책장 옆의 긴 벤치를 찾으세요',blinds:'도서실 창가로 다가가세요',
 loft:'나무 계단 아래로 다가가세요',beds:'첫 번째 의자 줄로 가세요',
 tap:'출입구 옆 급수대로 가세요',pantry:'마지막 의자 줄로 가세요',
 meet:'가운데 무전대로 가세요',answer:'가운데 무전대로 가세요'
}
// 현재 서 있는 방에서 먼저 지나야 할 문이나 계단을 짚는다.
export function landmark44(d,t){
 const here=roomIn35(d),destination=roomOf35(t.room),gym=inGym43(d.x,d.z)
 if(gym&&t.room!=='gym')return '한려관 출입구로 나가세요'
 if(here){
  if(here.id==='stairs')return destination?.floor?'계단을 끝까지 올라가세요':'계단을 따라 1층으로 내려가세요'
  if(here.id===t.room)return nearby[t.id]||'화살표를 따라 조금 더 가까이 가세요'
  if(!here.id.startsWith('hall')&&here.id!=='lobby')return '방을 나와 복도로 가세요'
  if(here.floor&&!destination?.floor)return '계단으로 1층에 내려가세요'
  if(!destination)return '1층 현관을 통해 밖으로 나가세요'
  if(!here.floor&&destination.floor)return '복도 끝 계단으로 2층에 올라가세요'
  if(here.id==='lobby')return '현관 안쪽 복도로 들어가세요'
  return destination.name+' 쪽으로 화살표를 따라가세요'
 }
 if(!gym&&t.room!=='road'&&campus35(d.x,d.z)<.3)return '정문 안으로 걸어서 돌아가세요'
 if(destination)return t.room==='lobby'?'중앙 현관의 열린 문으로 들어가세요':'본관 현관으로 들어가세요'
 if(t.room==='gym')return gym?(nearby[t.id]||'한려관 안에서 화살표를 따라가세요'):'정문 옆 한려관으로 들어가세요'
 if(t.room==='road')return '정문 밖 수송 지점으로 가세요'
 return '운동장에서 화살표를 따라가세요'
}
export const guided44=(d,plan,level)=>!!(d.road33&&plan&&(!d.road33.arrived||plan.task)&&
 level!=='survival'&&!d.field25?.optic&&!d.field25?.roof)

function progress44(c,mini,urgent){
 if(!c)return ''
 if(c.step===8)return urgent||!mini?(noClock44(c)?'':seconds44(c)+'초 · ')+c.part+'/3':''
 if(mini)return ''
 const cell=c.cell<1620&&c.step<8?' · 전지 '+percent44(c)+'%':''
 return (c.step+1)+'/10'+cell
}
// 30 Hz의 게임 시계만 쓴다. 상태가 바뀌면 지체 없이 교체하고 거리는 따로 갱신한다.
export function missionLine44(d,plan,tip,o,touch,opts,mini){
 const a=d.road33,c=mission44(a),t=plan.task,car=d.cars[d.seat]
 const urgent=urgentLights44(c)
 let way=tip.arrow||plan.arrow,order='',hint='',ready=false,wait=''
 const progress=progress44(c,mini,urgent)||(!mini&&t&&a.campus43?.step<10?(a.campus43.step+1)+'/10':'')
 let length=mini?'':Math.max(1,Math.round(plan.remaining))+' m'
 if(!t){
  const course=course33(d)
  order=tip.haven?'정문 안으로 걸어가기':a.stage===course.last-1?'한려초 정문으로 이동':'한려초까지 '+(car?'운전하기':'이동하기')
  if(!mini&&!tip.haven&&a.stage<course.last-1)length=plan.title
 }else{
  const use=o.actionId==='signal44'||o.actionId==='campus43'||o.actionId==='relief35'&&o.action===t.verb
  if(c&&!car&&!o.action&&o.wait&&(t.id==='drop'||t.id.startsWith('crew')))wait=o.wait
  ready=use||!!wait
  if(ready){
   way=use&&!touch&&opts.hints43!==false?key31(opts,'KeyS'):''
   order=wait?'':touch?object40(t.verb,true)+' 누르세요':t.verb
  }else{
   order=objective44(t)
   if(!urgent&&!car&&tip.delay===1)hint=landmark44(d,t)
   if(!urgent&&!car&&tip.delay===2)hint=touch?(mini?'미니맵을':'지도를')+' 눌러 경로를 확인하세요':key31(opts,'KeyM')+' 키로 지도를 열어 보세요'
  }
 }
 // 정문과 도로 수송 지점에서는 걸어야 임무가 진행된다. 정차 전에 하차를 권하지 않는다.
 if(car&&(t?.room==='road'?Math.hypot(car.x-t.x,car.z-t.z)<9:tip.haven)){
  const moving=Math.abs(car.v)>.6
  order=moving?(touch?'제동으로 멈추기':'Space로 멈추기'):o.actionId==='exit'?'내려서 '+(t?.room==='road'?'보급품 챙기기':'정문으로 걷기'):'내릴 수 있는 곳에 정차하기'
  way='';ready=true
 }
 const detail=wait||(!ready?length:'')
 const range=detail&&progress?detail+' · '+progress:detail||progress
 return {way,order,range,ready,urgent,hint}
}

// 두 번째 줄은 위험·무전·조사 결과에 비워 둔다. 이미 목표에 있는 이동·조사 문구는 반복하지 않는다.
export function secondary44(goal,tip,task,o,line,fighting){
 if(!tip)return line
 if(line)return goal&&line===task?.goal?'':tip.text||line
 if(tip.cue||tip.jam||tip.help)return tip.text
 if(goal&&tip.arriving)return ''
 if(tip.now)return tip.text
 if(fighting&&!o.action)return ''
 if(!goal)return tip.text
 if(task&&tip.onFoot){
  if(o.actionId==='find35')return tip.text
  return fighting||o.action?'':goal.hint
 }
 if(tip.cruising)return ''
 return tip.text.startsWith(goal.way+' ')?tip.text.slice(2):tip.text
}
