// 세 사람의 부탁과 보급품은 이번 이야기 안에서만 관리한다. 기존 구조 가방은 쓰지 않는다.
import {capacity44} from './weather44.js'

// 팀이 한려관 출입구에서 자리까지 걸어오는 시간. 이동, 표시, 상호작용이 같은 시계를 쓴다.
const walkTime44=5.6
export function entrance44(c,i,offset=0){
 const time=c.step===6?(c.phase+offset)/30-i*.72:walkTime44+1
 const t=Math.min(1,Math.max(0,time/walkTime44)),end=crews44[i].x
 return {x:1.45+(end-1.45)*t,z:6.74-9.44*t,t,turn:Math.max(0,Math.min(1,(time-walkTime44)*1.5)),left:Math.max(0,Math.ceil(walkTime44-time))}
}
export const crews44=[
 {team:'부두팀',name:'선원',place:'보건실',site:'medic',item:'붕대',need:'물에 젖은 붕대를 새것으로 바꾸고 싶어요. 이번엔 발목을 단단히 감아야 해요.',gift:'부두의 배를 묶던 매듭으로 중계기를 고정할게요.',bonus:'고정끈 준비',x:-7},
 {team:'공원팀',name:'공원 관리인',place:'구호 교실',site:'blanket',item:'담요',need:'빗속에서 사람들을 이끌고 왔어요. 떨림이 멎을 때까지 어깨에 덮을 게 있나요?',gift:'비에 젖지 않는 반사판을 유도등에 달아 둘게요.',bonus:'유도등 범위 확대',x:0},
 {team:'고개팀',name:'배달원',place:'급식실',site:'meal',item:'따뜻한 수프',need:'고개를 걸어서 넘었어요. 아침부터 빈속이라 속을 덥힐 한 끼가 필요해요.',gift:'제가 돌아가며 충전한 전지를 가져왔어요. 손전등에 쓰세요.',bonus:'예비 전지 보충',x:7}
]
export const newBase44=()=>({base:0,lead:-1,second:-1,served:0,supply:''})
export const served44=c=>[0,1,2].filter(i=>c.served&(1<<i)).length
export const third44=c=>3-c.lead-c.second
export const client44=c=>c.part<=2?c.lead:c.part<=4?c.second:third44(c)
export const crewAt44=c=>crews44[client44(c)]
export const support44=(c,i)=>c.lead===i||c.supply==='road'&&c.ride>=14&&!!(c.served&(1<<i))
export function validBase44(c){
 if(!Number.isInteger(c.base)||!Number.isInteger(c.served)||c.served<0||c.served>7)return false
 const stage=(n)=>c.step>6||c.step===6&&c.part>=n,member=i=>Number.isInteger(i)&&i>=0&&i<3
 if(c.step<5?c.base!==0:c.step===5?c.part>3||c.base!==Math.min(c.part,2)||c.part===1&&c.grid==='gym':c.base!==3)return false
 if(stage(1)?!member(c.lead):c.lead!==-1)return false
 if(stage(3)?!member(c.second)||c.lead===c.second:c.second!==-1)return false
 if(!['','share','house','road'].includes(c.supply)||!!c.supply!==stage(5))return false
 if(c.supply==='share'&&c.step===6)return false
 const expected=(stage(2)?1<<c.lead:0)|(stage(4)?1<<c.second:0)
 return c.served===(c.step>6&&c.supply!=='share'?7:expected)
}
export function help44(d,c,k,next,miss){
 if(c.step===5){
  if(c.part===0&&k==='fold'){
   const support=c.grid==='gym'
   c.base=support?2:1
   return next(c,support?'침상 설치 · 한려관 전력으로 무전대도 준비됐어요. 급수대로 가세요.':'침상 설치 · 가운데 의자를 접고 무전대를 설치하세요.',5,c.base)
  }
  if(c.part===1&&k==='table'){
   c.base=2;return next(c,'무전대 가동 · 출입구 쪽 급수대에서 물을 받아 오세요.',5,2)
  }
  if(c.part===2&&k==='water')return next(c,'물통을 채웠습니다. 반대편 마지막 줄에 배식대를 펴세요.',5,3)
  if(c.part===3&&k==='dinner'){
   c.base=3
   return next(c,'한려관 개방 · 세 팀이 도착하고 있어요. 중앙 무전대로 가세요.')
  }
 }else if(c.step===6){
  if((c.part===0||c.part===2)&&/^call[0-2]$/.test(k)){
   const id=Number(k.at(-1))
   if(c.served&(1<<id))return null
   if(c.part)c.second=id
   else c.lead=id
   return next(c,crews44[id].team+'의 '+crews44[id].name+'에게 다가가세요.',6,c.part+1)
  }
  if((c.part===1||c.part===3||c.part===6)&&/^kit[0-2]$/.test(k)){
   const i=client44(c),q=crews44[i]
   if(k!=='kit'+i)return miss(c,'“'+q.item+'가 필요해요.” 남은 상자는 그대로예요.')
   c.served|=1<<i
   if(i===2&&support44(c,2))c.cell=capacity44
   return c.part===6?next(c,'세 팀 모두 돌봤습니다. 폭우가 중계기를 덮치고 있어요.'):next(c,q.team+' · “'+(i===c.lead?q.gift:'정말 고마워요. 여기서 사람들을 돌볼게요.')+'”',6,c.part+1)
  }
  if(c.part===4&&k==='share'){
   c.supply='share'
   return next(c,'구호품을 나눴어요. 한 팀은 더 쉬어야 합니다. 중계기를 살펴보세요.')
  }
  if(c.part===4&&k==='road'){
   c.supply='road'
   return next(c,'정문 밖 수송 지점으로 가세요. 차나 오토바이를 쓰면 추가 장비를 얻습니다.',6,5)
  }
  if(c.part===5&&c.supply==='road'&&k==='cargo'){
   return next(c,'보급품 확보 · 정문을 지나 한려관으로 돌아가세요.',6,6)
  }
  if(c.part===4&&k==='house'){
   c.supply=k
   return next(c,'본관 '+crews44[third44(c)].place+'에 남은 구호품을 찾으세요.',6,5)
  }
  if(c.part===5&&c.supply==='house'&&k==='pack')return next(c,'구호품을 챙겼습니다. 한려관에 있는 '+crewAt44(c).team+'에게 돌아가세요.',6,6)
 }
 return null
}
export function baseTask44(c){
 if(c.step===5)return ['beds','table','tap','pantry'][c.part]
 if(c.step!==6)return null
 if(c.part===0)return 'meet'
 if(c.part===5)return crewAt44(c).site
 return 'crew'+client44(c)
}
