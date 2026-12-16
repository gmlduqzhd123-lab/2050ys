import {dist,sight,angle,delta} from './rules.js'
import {acquire,consume,earn,goods} from './satchel.js'
import {population,walker} from './exposure.js'
import {clearAcross} from './fieldSense.js'

export const calls=[
 {title:'사라진 불빛',name:'민서',weather:'storm',x:143,z:-2.35,clue:'정전된 점포 앞 청록색 신호를 찾아 주세요.',reply:'민서가 암전된 점포에서 나왔습니다. 구조정이 접안합니다.'},
 {title:'물에 잠긴 길',name:'도윤',weather:'rain',x:171,z:2.41,clue:'잔교 남쪽에 물이 찹니다. 나무판을 따라 이동하세요.',reply:'도윤이 침수 구간을 건넜습니다. 구조정에 탔습니다.'},
 {title:'해무 속 호출',name:'지아',weather:'mist',x:199,z:-2.31,clue:'안개 속 무전기에서 짧은 신호가 들립니다.',reply:'지아가 신호를 받았습니다. 등대 옆 구조정으로 향합니다.'}
]
export function channel(s){
 if(s.callDone||s.drill||s.mode==='free'||!(s.rescueRun||s.listReady))return null
 return calls[s.station??0]||null
}
export function setChannel(s,n){
 const j=((n%3)+3)%3
 s.rescueRun=true;s.station=j;s.weather=calls[j].weather
 if(j===0){s.eventId=0;s.eventUntil=s.tick+690;s.events=[0];s.lamp=true}
 if(j===2){s.eventId=1;s.eventUntil=s.tick+1350;s.events=[1]}
}
export function inFlood(s){return s.rescueRun&&s.station===1&&!s.room&&s.x>153&&s.x<181&&s.z>.28}
export function contactRadio(s){
 const p=channel(s)
 return !!p&&!s.room&&dist(p,s)<2.62&&sight(s,{...p,y:0},1.36,1.1,.03)
}
export function relay(s){
 if(!contactRadio(s))return ''
 const c=channel(s)
 s.callDone=true;s.callLog=calls.indexOf(c);s.supportTime=s.tick
 s.noise=12;earn(s,45)
 if(s.listReady){s.bonusSeat=true;earn(s,25)}
 else s.buff.hush=s.tick+420
 return c.reply+(s.bonusSeat?' 명단 대조 완료 · 추가 구조 +1':' 14초 동안 발소리 감소')
}
export function aid(s){
 if(s.supportUsed||!s.team.length||s.hide||s.room||!s.started)return ''
 if(s.team.includes('B')&&s.films===0){
  if(!acquire(s,'film'))return ''
  s.supportUsed=true
  return '해진이 보관한 필름 한 장을 건넸습니다.'
 }
 if(s.hp<65){s.hp+=25;s.supportUsed=true;return '동료가 상처를 돌봤습니다. 체력 +25'}
 if(s.team.includes('E')){s.buff.hush=s.tick+420;s.supportUsed=true;return '소라가 조용한 길로 안내합니다. 14초 동안 발소리 감소'}
 s.energy=100;s.buff.stamina=s.tick+330;s.supportUsed=true
 return '동료가 짐을 받았습니다. 기력 회복 · 11초 동안 소모 없음'
}
export function aidLabel(s){
 return s.team.includes('B')&&!s.films?'해진에게 필름 1장 받기':s.hp<65?'동료 응급처치 · 체력 +25':s.team.includes('E')?'소라의 길 안내 · 14초 소음 감소':'짐 나누기 · 기력 회복'
}
export function locker(s,id,withdraw=false){
 if(!Object.hasOwn(goods,id)||!s.started||s.room?.ride)return false
 const key=s.room?.field||s.area
 if(!/^[A-FGHJPLK]$/.test(key))return false
 const inv=s.lockers?.[key]
 if(withdraw){
  if(!inv?.[id]||!acquire(s,id))return false
  if(!--inv[id])delete inv[id]
 }else{
  if(!consume(s,id))return false
  s.lockers??={};const box=s.lockers[key]??={}
  box[id]=(box[id]||0)+1
 }
 return true
}
export function witness(s,danger){
 if(!s.started||s.finish||s.mode==='free'||s.drill||s.room&&!s.room.field||s.room?.ride)return
 if(danger.alert)s.chaseTicks=(s.chaseTicks||0)+1
 if(s.tick%6)return
 const key=s.room?.field||'shore',p=walker(s),crowd=population(s)
 s.contacts??={}
 const list=s.contacts[key]??={}
 for(const uid of Object.keys(list))if(s.tick-list[uid].at>900||!crowd.some(o=>o.uid===uid))delete list[uid]
 for(const e of crowd){
  if(!e.uid||dist(p,e)>20)continue
  const d=delta(angle(e.x-p.x,e.z-p.z),s.yaw)
  const seen=!s.hide&&Math.abs(d)<.65&&(s.room?clearAcross(key,p,e,s.crouch||e.kind===3):sight(p,e))
  const heard=danger.audible?.some(a=>a.enemy===e)
  if(seen)list[e.uid]={x:e.x,z:e.z,at:s.tick,seen:true,face:e.face}
  else if(heard&&(!list[e.uid]?.seen||s.tick-list[e.uid].at>72)){
   list[e.uid]={x:Math.round(e.x/3)*3,z:Math.round(e.z/3)*3,at:s.tick,seen:false}
   if(!s.exposure&&Math.abs(d)>.61){s.lookPan=Math.sign(d);s.lookUntil=s.tick+19}
  }
 }
}
export function routeReport(s){
 const route=s.hiddenWalk?'주방 비밀 통로':({film:'필름 처치',sound:'녹음기 유인',dark:'주방 소등'})[s.exitPath]||'자유 경로'
 const passenger=calls[s.callLog]
 return '<div class="watchReport"><b>'+route+'　·　'+((s.tick-s.begin)/30).toFixed(1)+'초</b><p>추격 '+((s.chaseTicks||0)/30).toFixed(1)+'초　·　남은 필름 '+s.films+'장　·　체력 '+s.hp+'</p>'+
 (passenger?'<p>구조정에 전한 이름　'+passenger.name+(s.bonusSeat?'　·　추가 구조 확인':'　·　위치 송신')+'</p>':s.listReady?'<p>승선 명단 확보 · 다음에는 잔교의 청록색 무전기도 확인하세요.</p>':'')+
 (s.hiddenWalk?'<p>비밀 통로 발견 · 주방에서 잔교까지 불빛을 피했다.</p>':'')+'</div>'
}
export function logbook(r,s){
 if(s.finish!=='escape'||(!s.trial&&!s.exitPath))return
 r.wake??={}
 const id=s.hiddenWalk?'kitchen':s.exitPath||'direct'
 r.wake[id]=Math.min(r.wake[id]??Infinity,s.tick-s.begin)
 if(s.callDone){r.calls??=[];if(!r.calls.includes(s.callLog))r.calls.push(s.callLog)}
}
export function boardLog(r){
 return '<div class="watchReport"><b>잔교 구조 무전　'+calls.filter((c,i)=>r.calls?.includes(i)).length+' / 3</b><p>'+calls.map((c,i)=>r.calls?.includes(i)?'✓ '+c.name:'○ '+c.title).join('　')+'</p>'+
 Object.entries({direct:'직행',film:'필름',sound:'유인',dark:'소등',kitchen:'주방'}).filter(([id])=>r.wake?.[id]).map(([id,name])=>'<span>'+name+' '+(r.wake[id]/30).toFixed(1)+'초</span>').join(' ')+'</div>'
}
