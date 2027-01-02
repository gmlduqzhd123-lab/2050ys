import {archives43,archiveCount43} from './campus43.js'
import {takeInside44} from './collection44.js'
import {moved44} from './storm44.js'
import {crews44,third44} from './shelter44.js'

export const outcomes44=[
 ['꺼지지 않는 불빛','한려관에 불 밝히기','창가에 세운 등불 하나가 언덕 아래에 닿았다. 잠시 뒤 맞은편 아파트에도 작은 불빛이 켜졌다. 두 번 짧게, 한 번 길게. 이제는 혼자가 아니었다.'],
 ['마지막 구조대','세 팀을 구조대로 보내기','부두팀이 배를 묶고 공원팀이 길을 밝혔다. 고개팀이 마지막 사람을 업고 돌아오자, 한려관에 놓인 빈 의자가 사라졌다.'],
 ['귀항','귀항선에 항로 보내기','“불빛이 보입니다.” 밤새 잡음 속에 있던 목소리가 또렷해졌다. 아침 안개가 걷히자 여수 앞바다에 배 한 척이 모습을 드러냈다.'],
 ['새로운 시작','한려관을 마을 거점으로 열기','점심때가 되자 같은 냄비에서 끓인 수프를 처음 보는 사람들이 나누어 먹었다. 당번표 맨 위에는 내일도 문을 연다는 글이 적혔다.'],
 ['숨겨진 기록','세 기록을 포개어 원본 송출','사물함 쪽지, 과학실의 파형, 배의 마지막 좌표가 한 점에 포개졌다. 네 번째 신호는 구조를 청하는 신호가 아니었다. “여기가 안전합니다. 다음 배도 이쪽으로 보내 주세요.”']
]
export const leftRecord44=a=>archives43.find(([id])=>!a.inside?.taken.includes(id))
export function locks44(a){
 const c=a.fourth44,n=archiveCount43(a)
 return ['',c.served===7?'':'세 팀에 각자 필요한 물품을 전달하면 열립니다.',
  c.grid==='radio'||c.confirmed?'':'호출 부호에 답하면 열립니다.',
  c.grid==='gym'||c.supply==='house'||moved44(c)?'':'한려관에 전력을 보내거나 본관 보급 또는 차량 수송을 마치면 열립니다.',
  n===3?'':'바다 기록 '+n+'/3 · 수첩에서 남은 곳을 안내합니다.']
}
export function validFinish44(a){
 const c=a.fourth44
 if(typeof c.confirmed!=='boolean'||typeof c.trace!=='boolean'||!Number.isInteger(c.until)||typeof c.decide!=='boolean')return false
 if(c.step<9||c.step===9&&!c.part)return !c.confirmed&&!c.trace&&!c.decide&&!c.until
 if(c.step===9)return !c.until&&(!c.trace||!c.decide)
 return !c.trace&&!c.decide&&c.until>=c.start&&!locks44(a)[c.ending]
}
export function finale44(d,c,k,next,miss,code){
 const a=d.road33,record=leftRecord44(a)
 // 다른 작전에서 마지막 기록을 찾아 온 뒤 이 임무에 복귀할 수도 있다.
 if(!record)c.trace=false
 if(c.trace&&record){
  if(k==='shelve'){c.trace=false;return next(c,'한려관 무전대로 돌아가 답장을 고르세요.',9,1)}
  if(k!=='read'||!takeInside44(d,record[0]))return null
  c.trace=!!leftRecord44(a)
  return next(c,c.trace?'다음 기록 · '+leftRecord44(a)[1]:'세 기록을 찾았습니다. 한려관에서 원본을 보내세요.',9,1)
 }
 if(c.decide){
  if(k==='cancel'){c.decide=false;return {}}
  if(k!=='either'&&k!=='match')return null
  if(k==='either')return miss(c,'그건 우리가 보낸 부호예요. 귀항선에서 돌아온 다른 이름과 숫자를 골라보세요.')
  c.confirmed=true;c.decide=false
  return {note:'“'+code+' 수신. 항로를 기다리겠습니다.”'}
 }
 if(k==='verify'&&!c.confirmed&&c.grid!=='radio'){c.decide=true;return {}}
 if(k==='trace'&&record){
  c.trace=true
  return next(c,'기록 추적 · '+record[1]+'에서 항해 일지의 단서를 찾으세요.',9,1)
 }
 if(!/^end[0-4]$/.test(k))return null
 const ending=Number(k.at(-1))
 if(locks44(a)[ending])return null
 c.ending=ending;c.endings|=1<<ending;c.trace=false;c.until=d.clock;d.lights=c.prior
 next(c,'',10)
 return {complete:true}
}
export function afterText44(c){
 const start=crews44[c.lead].team+'이 먼저 손을 보탰습니다.'
 const delivery=c.supply==='share'?crews44[third44(c)].team+'은 구호품을 나눠 받고 한려관에 남았습니다.':
  (c.supply==='house'?'본관의 비상 물품으로':moved44(c)?'차량으로 실어 온 장비와 물품으로':'정문 밖에서 가져온 물품으로')+' 세 팀을 모두 도왔습니다.'
 return start+' '+delivery
}
