import {homeOf} from './journey.js'
import {lasting,left} from './tide.js'
import {dist,sight,angle,delta} from './rules.js'
import {acquire,consume,earn,goods} from './satchel.js'
import {population,walker} from './exposure.js'
import {clearAcross} from './fieldSense.js'

export const calls=[
 {title:'사라진 불빛',name:'민서',weather:'storm',x:143,z:-1.45,clue:'간판을 켜려면 점포 앞 노란 전원함을 조사하세요.',reply:'민서가 암전된 점포에서 나왔습니다. 구조정이 접안합니다.'},
 {title:'물에 잠긴 길',name:'도윤',weather:'rain',x:171,z:1.51,clue:'나무판을 따라가거나 가방에서 방수 덧신을 쓰세요.',reply:'도윤이 침수 구간을 건넜습니다. 구조정에 탔습니다.'},
 {title:'해무 속 호출',name:'지아',weather:'mist',x:199,z:-1.41,clue:'안개 속 무전기에서 짧은 신호가 들립니다.',reply:'지아가 신호를 받았습니다. 등대 옆 구조정으로 향합니다.'}
]
export function channel(s){
 if(s.callDone||s.drill||s.mode==='free'||!(s.rescueRun||s.listReady||s.gear?.includes('pocket')))return null
 return calls[s.station??(s.gear?.includes('pocket')?2:0)]||null
}
export function setChannel(s,n){
 const j=((n%3)+3)%3
 s.rescueRun=true;s.guideCall=true;s.station=j;s.weather=calls[j].weather
 if(j===1&&!s.bag.sole&&acquire(s,'sole'))s.quick='sole'
 if(j===0){s.eventId=0;s.eventUntil=s.tick+940;s.events=[0];s.lamp=true}
 if(j===2){s.eventId=1;s.eventUntil=s.tick+1350;s.events=[1]}
}
export function inFlood(s){return s.rescueRun&&s.station===1&&!s.room&&s.x>153&&s.x<181&&s.z>.28}
// Keep an acquired signal briefly while running past it. Starting a call
// still requires a close approach and a clear line of sight.
const reception30=new WeakMap()
const visible30=(s,p)=>sight(s,{...p,y:0},1.36,1.1,.03)
export function trackRadio30(s){
 const p=s.guideCall&&!s.room&&!s.hide&&channel(s)
 if(!p||dist(p,s)>4.25||!visible30(s,p)){reception30.delete(s);return}
 if(dist(p,s)<2.62)reception30.set(s,{p,tick:s.tick})
}
export function contactRadio(s){
 const p=channel(s)
 if(!p||s.room)return false
 const range=dist(p,s),held=reception30.get(s)
 const grace=s.guideCall&&held?.p===p&&s.tick>=held.tick&&s.tick-held.tick<=18&&range<=4.25
 return (range<2.62||grace)&&visible30(s,p)
}
export function relay(s){
 if(!contactRadio(s))return ''
 const c=channel(s)
 s.callDone=true;s.callLog=calls.indexOf(c);s.supportTime=s.tick
 s.noise=12;earn(s,45)
 if(s.listReady){s.bonusSeat=true;earn(s,25)}
 else lasting(s,'hush',420)
 return c.reply+(s.bonusSeat?' 명단 대조 완료 · 추가 구조 +1':' 발소리 감소 '+left(s,'hush')+'초')
}
const inCrew=(s,id)=>s.team.some(spot=>homeOf(s,spot)===id)
export function aid(s){
 if(s.supportUsed||!s.team.length||s.hide||s.room||!s.started)return ''
 if(inCrew(s,'B')&&s.films===0){
  if(!acquire(s,'film'))return ''
  s.supportUsed=true
  return '해진이 보관한 필름 한 장을 건넸습니다.'
 }
 if(s.hp<65){s.hp+=25;s.supportUsed=true;return '동료가 상처를 돌봤습니다. 체력 +25'}
 if(inCrew(s,'E')){if(!lasting(s,'hush',420))return '이미 발소리가 줄었습니다. 지원 기회를 아꼈습니다.';s.supportUsed=true;return '소라가 조용한 길로 안내합니다. 14초 동안 발소리 감소'}
 if(!lasting(s,'stamina',330)&&s.energy>=100)return '이미 기력이 충분합니다. 지원 기회를 아꼈습니다.';s.energy=100;s.supportUsed=true
 return '동료가 짐을 받았습니다. 기력 회복 · 11초 동안 소모 없음'
}
export function aidLabel(s){
 return inCrew(s,'B')&&!s.films?'해진에게 필름 1장 받기':s.hp<65?'동료 응급 처치 · 체력 +25':inCrew(s,'E')?(left(s,'hush')>=14?'소음 감소 중 · 지원 보류':'소라의 길 안내 · '+left(s,'hush')+'초 → 14초'):'짐 나누기 · 기력 +'+Math.ceil(100-s.energy)+' · 소모 방지 '+Math.max(left(s,'stamina'),11)+'초'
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
 const route=s.hiddenWalk?'주방 비밀 통로':({film:'잔상 필름으로 처치',sound:'녹음기 유인',dark:'주방 소등만'})[s.exitPath]||'자유 경로'
 const passenger=calls[s.callLog]
 return '<div class="watchReport">'+(s.rescueRun?'<h3>'+calls[s.station].title+' · '+(s.callDone?s.finish==='escape'?'송신 후 탈출':'송신 완료 · 탈출 실패':'송신 미완료')+'</h3>':'')+'<b>'+route+'　·　'+((s.tick-s.begin)/30).toFixed(1)+'초</b><p>추격 '+((s.chaseTicks||0)/30).toFixed(1)+'초　·　남은 필름 '+s.films+'장　·　체력 '+s.hp+'</p>'+
 (s.counters?'<p>빠른 초점 반격 '+s.counters+'회</p>':'')+
 (passenger?'<p>구조정에 전한 이름　'+passenger.name+(s.bonusSeat?'　·　추가 구조 확인':'　·　위치 송신')+'</p>':s.listReady?'<p>승선 명단 확보 · 다음에는 잔교의 청록색 무전기도 확인하세요.</p>':'')+
 (s.hiddenWalk?'<p>비밀 통로 발견 · 주방에서 잔교까지 불빛을 피했다.</p>':'')+'</div>'
}
const routes={direct:'직행',film:'필름',sound:'유인',dark:'소등만',kitchen:'비밀 통로'}
const labels={night:'1인칭 야간 순찰',trial:'종포 탈출',lastPrint:'마지막 한 장',normal:'생존',saga:'항구 원정',hard:'악몽',last:'마지막 밤',story:'이야기'}
export function logbook(r,s){
 if(s.finish!=='escape'||(!s.trial&&!s.exitPath))return
 const id=s.hiddenWalk?'kitchen':s.exitPath||'direct'
 const mode=s.nightRun?'night':s.rescueRun?'relay'+s.station:s.lastPrint?'lastPrint':s.trial?'trial':s.mode
 const key=[mode,id,s.callDone?'sent':'skip'].join('/')
 r.runs??={}
 const run=r.runs[key]??={best:Infinity,count:0,quiet:Infinity,bonus:0}
 run.best=Math.min(run.best,s.tick-s.begin);run.count++
 run.quiet=Math.min(run.quiet,s.chaseTicks||0);run.bonus+=s.bonusSeat?1:0
 if(s.callDone){
  r.calls??=[];if(!r.calls.includes(s.callLog))r.calls.push(s.callLog)
  if(s.rescueRun){
   r.missions??=[]
   if(!r.missions.includes(s.station))r.missions.push(s.station)
  }
 }
}
export function boardLog(r){
 const seen=calls.filter((c,i)=>r.calls?.includes(i)).map(c=>c.name)
 const all=Object.entries(r.runs||{}).map(([k,v])=>{
  const [mode,route,task]=k.split('/')
  const name=labels[mode]||calls[+mode.slice(5)]?.title||'본편'
  return '<p>'+name+' · '+routes[route]+' · '+(task==='sent'?'송신':'일반 탈출')+'<br><b>최단 '+(v.best/30).toFixed(1)+'초</b>　최소 추격 '+(v.quiet/30).toFixed(1)+'초 · '+v.count+'회'+(v.bonus?' · 추가 구조 '+v.bonus+'회':'')+'</p>'
 }).join('')
 return '<div class="watchReport"><b>잔교 구조 무전　'+(r.missions?.length||0)+' / 3</b><p>'+calls.map((c,i)=>r.missions?.includes(i)?'✓ '+c.name:'○ '+c.title).join('　')+'</p><p>송신한 이름 · '+(seen.join(' · ')||'없음')+'</p>'+all+
 (r.wake?'<details><summary>이전 버전 통합 기록 · 9.6까지</summary>'+Object.entries(routes).filter(([k])=>r.wake[k]).map(([k,t])=>t+' '+(r.wake[k]/30).toFixed(1)+'초').join(' · ')+'</details>':'')+'</div>'
}
