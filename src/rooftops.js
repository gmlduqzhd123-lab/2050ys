import {acquire,earn,consume,goods} from './satchel.js'
export const messages={
 B:{name:'해진',roof:'C2',place:'고소동 카페',title:'젖은 가족사진',item:'paper',reward:'star',note:'바닷물에 잠긴 얼굴이 인화지 위로 떠올랐다.',end:'해진이 마른 사진을 접어 윤슬의 수첩에 넣었다.'},
 D:{name:'은호',roof:'D2',place:'종포 횟집',title:'돌아온 방송',item:'power',reward:'bulb',note:'옥상 스피커에서 끊겼던 대피 방송이 이어진다.',end:'은호가 켠 방송을 따라 부두에 불빛이 하나씩 켜졌다.'},
 E:{name:'소라',roof:'E2',place:'하멜전시관',title:'사라진 서명',item:'crystal',reward:'ticket',note:'승선권에 흐릿한 서명이 돌아왔다.',end:'소라가 선실 창문에 남겨진 서명을 손끝으로 따라갔다.'}
}
export const crewJobs=s=>s.drill||s.trial||s.mode==='free'?[]:s.team.map(k=>s.cast?.[k]||k).filter(k=>messages[k])
export const available=(s,k)=>crewJobs(s).includes(k)&&!s.delivery?.includes(k)
export function encounter(s){
 const r=s.room
 if(!r||r.field||Math.hypot(r.x+2.53,r.z+3.54)>1.63)return null
 return crewJobs(s).find(k=>messages[k].roof===r.unit&&available(s,k))
}
export function finishRequest(s,k,material){
 const m=messages[k]
 if(!m||k!==encounter(s)||material&&!s.bag[m.item])return ''
 if(material){
  if(s.gear.includes(m.reward))return ''
  consume(s,m.item);acquire(s,m.reward)
 }
 s.delivery??=[];s.delivery.push(k)
 if(s.deliveryPin===k){s.deliveryPin=null;s.pin=null}
 if(k==='D')s.early=true
 if(k==='E')s.kits++
 if(k==='B')s.cells++
 earn(s,35)
 return m.note+' '+(material?goods[m.reward][0]+' 획득 · ':'')+prize[k]+' · 35 XP'
}
const prize={B:'전지 +1',D:'종포 잔교 조기 개방',E:'구급팩 +1'}
export function jobCard(s,k,btn){
 const m=messages[k],paid=s.bag[m.item]>0&&!s.gear.includes(m.reward)
 return '<p>'+m.name+'의 부탁 · '+m.place+' 옥상</p>'+btn('deliver:'+k,'기록만 전하기',prize[k]+' · 35 XP')+
 (paid?btn('enhance:'+k,goods[m.item][0]+' 1개 사용',prize[k]+' + '+goods[m.reward][0]+' · 35 XP'):'<p>'+(s.gear.includes(m.reward)?'추가 장비를 이미 보유했습니다.':goods[m.item][0]+' 1개로 '+goods[m.reward][0]+' 추가 획득 가능')+'</p>')+btn('close','나중에')
}
export function listJobs(s,btn){
 const jobs=crewJobs(s)
 if(!jobs.length)return ''
 return '<div class="requests"><h3>동료의 부탁</h3><p>건물 1층 왼쪽 계단을 올라 옥상 안쪽의 청록색 우편함을 찾으세요.</p>'+jobs.map(k=>{
  const m=messages[k],caption=m.name+' · '+m.title
  if(s.delivery?.includes(k))return '<p>✓ '+caption+'</p>'
  const note=m.place+' 옥상 · '+goods[m.item][0]+'로 '+goods[m.reward][0]+' 추가 가능'
  return s.room?'<p>'+caption+' · '+note+'</p>':btn('request:'+k,(s.deliveryPin===k?'안내 중 · ':'')+caption,note)
 }).join('')+'</div>'
}
export const afterword=s=>(s.delivery||[]).map(k=>messages[k]?.end).join(' ')
export const awards={
 radio:['파도 너머','구조 무전 임무에서 송신하고 탈출'],roster:['한 자리 더','명단으로 추가 구조'],quiet:['필름을 아껴서','처치 없이 무전 임무 완수'],
 power:['불이 켜진 포구','정전 임무에서 간판을 복구하고 구조'],dry:['젖지 않은 필름','침수 임무에서 덧신을 사용하고 구조'],
 stair:['발자국 없는 길','주방 비밀 통로로 탈출'],return:['답신','구조정 뱃고동을 듣고 잔교 끝에서 승선'],
 crew:['세 통의 편지','동료의 부탁 세 개를 한 여정에서 완수하고 탈출']
}
export function ribbons(s){
 if(s.finish!=='escape')return []
 const sent=s.rescueRun&&s.callDone
 return [sent&&'radio',s.bonusSeat&&'roster',sent&&!s.killLog.length&&'quiet',sent&&s.restored&&'power',sent&&s.station===1&&s.woreSoles&&'dry',s.hiddenWalk&&'stair',s.hornUntil&&s.z>15.48&&'return',s.delivery?.length===3&&'crew'].filter(Boolean)
}
export function trophies(r){
 const set=r.awards||[]
 return '<details class="trophies"><summary>항구 도전 과제　'+set.length+' / '+Object.keys(awards).length+'</summary>'+Object.entries(awards).map(([k,[name,hint]])=>'<div class="line"><b>'+(set.includes(k)?'✓ ':'○ ')+name+'</b><small>'+hint+'</small></div>').join('')+'</details>'
}