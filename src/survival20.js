import {exitName,exitPoint,rescuePoint,ropeStart} from './passage22.js'
import {ids18,sectors,station18,exit18,base18,line18} from './district18.js'
import {dist} from './rules.js'
import {spec,bench} from './supplies18.js'
import {ranged} from './gear19.js'
import {interiors} from './city.js'

export const gate20={x:6,z:19.7}
export const annex20={G:'G2',K:'K1',L:'L3',H:'H2',P:'P3',J:'C2'}
export const annexName=c=>interiors[annex20[c]][0]
export const return20=c=>c==='H'?{x:5,z:-14}:{x:12,z:-12}
export const nearCamp=s=>s.room?.front&&dist(s.room,base18)<2.65
export const need20=['생존자 구조','보급함 2개 조사','별실 물자 확보']
export const weather20=['짙은 안개 · 발소리 주의','빗길 · 예비 전원 없음','늦은 밤 · 조명 40%']
export function today20(d=new Date()){
 const date=[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-')
 let hash=78
 for(const c of date)hash=(Math.imul(hash,16777619)^c.charCodeAt(0))>>>0
 return {date,seed:hash%65535,c:ids18[hash%6],goal:(hash>>>7)%3,weather:(hash>>>15)%3}
}
export function rules20(s){
 const d=s.daily20
 if(!d)return
 s.weather=['mist','rain','sun'][d.weather]
 s.expedition18.shift=[1,1,2][d.weather]
 if(d.weather===1)s.expedition18.cells=0
 if(d.weather===2){s.lamp=true;s.charge=40}
}
export function meets20(s){
 const a=s.expedition18
 return !s.daily20||[a.aided,a.crates.every(v=>v.used),a.looted20][s.daily20.goal]===true
}
export function best20(records,s){
 const d=s.daily20,score=s.tick-s.begin
 if(!meets20(s)||score<=0)return records
 const previous=records[d.date]
 return Object.fromEntries(Object.entries({...records,[d.date]:previous>0?Math.min(score,previous):score}).sort().slice(-31))
}
const facilities={light:['경계등','거점 보호 거리 증가'],bench:['작업대','수리량 증가 · 무기 개조'],clinic:['의무실','구역마다 체력 35 회복 · 감염 수치 20 감소']}
const mods={pad:['완충 장치','반동 감소'],quiet:['방음재','적에게 들리는 소음 40% 감소'],edge:['보강재','내구도 소모 50% 감소'],speed:['경량 손잡이','근접 공격 대기 시간 15% 단축']}
export const mod20=(s,i)=>s.expedition18?.mods20?.[i]
const choices=i=>ranged(i)?['quiet','pad']:['edge','speed']
export function improve20(s,job){
 const a=s.expedition18
 if(!a||s.mode==='free')return ''
 const i=s.loadout.selected
 if(['watch','aid','guide'].includes(job)){
  if(!a.crew.length||a.order20===job||s.room.side20)return ''
  a.order20=job
  return '구조대 지원 변경 · '+({watch:'주기적 정찰',aid:'다음 구역에서 치료제 지급',guide:'이동 소음 감소'})[job]
 }
 if(!nearCamp(s))return ''
 if(job==='care'){
  if(!a.base20?.clinic||a.care20||s.hp>=100&&!a.infection)return ''
  s.hp=Math.min(100,s.hp+35);a.infection=Math.max(0,a.infection-20);a.care20=true
  return '의무실 치료 완료'
 }
 if(job==='feed'){
  if(!a.crew.length||a.fed20||!a.items.meal&&!a.items.water)return ''
  a.items[a.items.meal?'meal':'water']--;a.fed20=true;s.parts18+=2
  return '구조대에 보급 · 정비 지원 부품 2개'
 }
 if(s.parts18<1)return ''
 if(Object.hasOwn(facilities,job)){
  a.base20??={}
  if(a.base20[job]||s.parts18<2)return ''
  a.base20[job]=true;s.parts18-=2
  return facilities[job][0]+' 설치 완료'
 }
 if(!a.base20?.bench||!s.stock[i]||!choices(i).includes(job)||mod20(s,i)===job)return ''
 a.mods20??={};a.mods20[i]=job;s.parts18--
 return mods[job][0]+' 장착'
}
export function workshop20(s,b){
 const a=s.expedition18,i=s.loadout.selected,near=nearCamp(s)
 if(s.mode==='free')return '<p>자유 탐험에서는 장비가 필요하지 않습니다.</p>'
 const task=(key,title,sub,allowed)=>allowed?b('upgrade20:'+key,title,sub):'<p>'+title+' · '+sub+'</p>'
 const gear=s.stock[i]?bench(s,i):'<p>무기를 줍고 장착하면 수리와 개조가 열립니다.</p>'
 return '<section class="work20"><h3>정비 · 부품 '+s.parts18+'개</h3>'+gear+
 (a.base20?.bench&&s.stock[i]?'<h3>'+spec(i).name+' · 개조 하나만 유지</h3>'+choices(i).map(k=>task(k,mods[k][0]+(mod20(s,i)===k?' ✓':' · 1개'),mods[k][1],near&&s.parts18>=1&&mod20(s,i)!==k)).join(''):'')+
 '<h3>안전지대 · '+(near?'설치에 부품 2개':'출발 거점에서 설치')+'</h3>'+Object.entries(facilities).map(([key,[t,d]])=>task(key,t+(a.base20?.[key]?' ✓':''),d,near&&s.parts18>=2&&!a.base20?.[key])).join('')+
 (a.base20?.clinic&&!a.care20?task('care','의무실 이용','구역당 한 번',near&&(s.hp<100||a.infection)):'')+
 (a.crew.length?'<h3>구조대 · 활동 하나 선택</h3>'+(!a.fed20?task('feed','식량 또는 생수 나누기','구역당 한 번 · 부품 2개',near&&(a.items.meal||a.items.water)):'')+
 [['watch','정찰','15초마다 적 표시'],['guide','길 안내','달리기 소음 감소'],['aid','치료 지원','다음 구역 치료제 +1']].map(([k,t,d])=>task(k,t+(a.order20===k?' ✓':''),d,a.order20!==k)).join(''):'')+'</section>'
}
export function goals20(s){
 const a=s.expedition18,c=a.c
 const main=!a.cleared?station18(c):a.task19||exitPoint(a)
 const rows=[['main',main,'◆',!a.cleared?sectors[c].job:a.task19?.name||exitName(a),'#ffda80'],['home',base18,'＋','안전지대','#8ce4c6'],['gate',gate20,'↗',annexName(c),'#b3d8fa']]
 if(c==='G'&&a.cleared&&!a.task19&&(a.items?.rope||a.line22))rows.push(['line',ropeStart,'↧',a.line22?'밧줄 이용':'하역장 고리','#9be2ef'])
 if(exitPoint(a)!==exit18)rows.push(['fallback',exit18,'↗','중앙 출구','#86d8ef'])
 if(!a.aided)rows.push(['rescue',rescuePoint(a),'✚','구조','#f1a16c'])
 a.crates.forEach((v,i)=>{if(!v.used)rows.push(['box'+i,v,'■','보급 '+(i+1),'#d4afff'])})
 for(const p of a.drops)rows.push(['gear'+p.id,p,'◇',spec(p.id)?.name||'장비','#8ae8f5'])
 if(a.bolt)rows.push(['bolt',a.bolt,'●','탄약','#f9ffe3'])
 return rows
}
export function sideAction(s){
 const r=s.room,a=s.expedition18
 if(!r.side20)return dist(r,gate20)<1.8&&line18(a.c,r,gate20)?['annex20',annexName(a.c)+' 입장']:null
 if(r.z>2.1)return ['leaveSide20','거리로 복귀']
 if(!a.looted20&&Math.hypot(r.x,r.z)<1.8)return ['cache20','비상 물자 받기']
 if(a.looted20&&r.z< -1.65)return ['shortcut20','뒷골목으로 나가기']
 return ['align','목표 방향 보기']
}
export function useSide20(s,key){
 const a=s.expedition18,r=s.room
 if(key!==sideAction(s)?.[0]||a.busy)return ''
 if(key==='annex20'){
  s.room={trip:-1,unit:annex20[a.c],side20:true,parent:r,x:0,z:3.24,origin:0}
  s.facing=s.yaw=0;s.pitch=-.09;delete a.pin20;s.swing19=null;s.pulse=null
  return '가운데서 보급품을 확인하고 반대편 출구로 가세요.'
 }
 if(key==='cache20'){
  a.looted20=true;s.parts18+=2;a.items.meal=(a.items.meal||0)+1
  return '부품 2개 · 식량 1개 · 뒷골목 개방'
 }
 if(key==='leaveSide20'||key==='shortcut20'){
  s.room=r.parent;s.yaw=s.facing=0
  if(key==='shortcut20')Object.assign(s.room,return20(a.c))
  return sectors[a.c].name+' 복귀'
 }
 return ''
}
