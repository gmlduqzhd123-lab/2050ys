import {gearHints,exitPoint,exitName,used22} from './passage22.js'
import {dist} from './rules.js'
import {inside18,line18,station18} from './district18.js'
import {reportSound} from './combat17.js'
import {kit19,loot19,supplyNames,prize19} from './gear19.js'

// Local metres. The second objective and the salvage are intentionally off the spawn line.
const plan={
 G:[[4,-8.42,'냉동창고 개방'],[-11,4,'좌판'],[11,-12,'냉동실']],
 K:[[-12,-14,'해안 우회로'],[-8,2,'경찰 차량'],[6,-13,'정비 차량']],
 L:[[1,-13,'경보 차단'],[-7,-10,'전망대'],[6,1,'초소']],
 H:[[-4,-12,'막차 개찰구'],[-4,1,'역무실'],[8,-16,'화물칸']],
 P:[[8,-7,'방송 스위치'],[-12,2,'조리대'],[-12,-15,'계류장']],
 J:[[-3,-12,'수동 제동'],[11,-13,'정비소'],[-11,2,'장비함']]
}
export const mentor={G:'H',K:'J',L:'G',H:'K',P:'L',J:'P'}
const talents={G:'상인 · 숲길 우회',K:'정비사 · 역 개찰구',L:'안내원 · 무대 열쇠',H:'역무원 · 냉동창고',P:'기관사 · 자동 제동',J:'기사 · 검문소 통과'}
export const skill19=c=>talents[c]
export function stage19(s){
 kit19(s)
 const a=s.expedition18,c=a.c
 for(const k of ['task19','lure','bolt','fuse19','source19','brake19','quiet19'])delete a[k]
 s.room.cold19=a.cold19=c==='G'
 a.track19=1+((s.seed+a.record.length)%3)
 if(s.mode==='free')return
 loot19[c].forEach((id,i)=>{
  const [x,z,place]=plan[c][i+1]
  if(!s.loadout.owned.includes(id)&&!a.case19[id]&&inside18(c,x,z,.65))a.drops.push({x,y:0,z,id,place})
 })
}
export function award19(s,index){
 const a=s.expedition18,id=prize19[a.c][index]
 a.items[id]=(a.items[id]||0)+1
 return supplyNames[id]
}
export function unlock19(s,source){
 const a=s.expedition18,c=a.c
 const [x,z,name]=plan[c][0]
 if(a.cold19&&['crew','key','cell'].includes(source))s.room.cold19=false
 a.source19=source
 a.task19={x,z,name}
 if(source==='crew'||source==='key'){
  delete a.task19
  return (source==='crew'?'구조대 지원':'비상 키 사용')+' · 지름길 개방'
 }
 if(c==='G'){
  if(source==='cell'){delete a.task19;return '저소음 전원 복구 · 창고 문 자동 개방'}
  if(!a.divert22||!(a.lure?.until>s.tick))a.lure={...station18(c),until:s.tick+230}
  return '냉동기 가동 · 소음이 잦아들기 전에 창고 문을 여세요.'
 }
 if(c==='K'&&source!=='manual'){
  delete a.task19
  return '차단기 개방 · 차량 사이로 통과하세요.'
 }
 if(c==='L')a.quiet19=true
 if(c==='J')a.brake19=s.tick
 return {K:'보행로 끝에서 비상문을 여세요.',L:'몸을 낮추고 조명을 끄면 경보가 울리지 않습니다.',H:'막차 안내 · '+a.track19+'번 승강장으로 이동하세요.',P:'바다 쪽 스위치에서 방송이나 조명을 선택하세요.',J:'제동 지점에서 신호에 맞춰 정차하세요.'}[c]
}
export const brakeWindow=s=>(s.tick-s.expedition18.brake19)%90<34
export function label19(s){
 const a=s.expedition18
 if(!a.task19)return exitName(a)
 if(a.c==='H')return a.track19+'번 개찰구'
 if(a.c==='J')return brakeWindow(s)?'지금 제동':'제동 대기'
 return a.task19.name
}
export function choices19(s,b){
 const a=s.expedition18,c=a.c
 if(c==='H')return '<p>막차 안내 · '+a.track19+'번 승강장</p>'+[1,2,3].map(n=>b('resolve19:'+n,n+'번 문 열기')).join('')
 if(c==='P')return b('resolve19:speaker','방송 송출','감염자를 무대로 유인 · 12초')+b('resolve19:lamp','조명만 켜기','조용히 통과')
 if(c==='J')return (brakeWindow(s)?b('resolve19:brake','운행 정지','제동 신호 켜짐'):b('close','다음 신호 기다리기','3초마다 다시 점등'))+b('resolve19:force','비상 정지','즉시 정차 · 경고음 발생')
 if(c==='L')return b('resolve19:cut','경보선 분리',s.crouch&&!s.lamp?'조용히 분리 가능':'경보 발생 · 조명을 끄고 웅크리면 무음')+b('close','자세 조정')
 if(c==='G'&&a.items?.tool)return b('resolve19:fix','셔터 고정','수리 도구 1개 · 냉동기 소음 중지')+b('resolve19:open','손으로 열기','도구를 아낍니다')
 return b('resolve19:open',a.task19.name,c==='K'?'보행로 통과':'냉동창고 수동 해제')
}
export function resolveTask19(s,id){
 const a=s.expedition18,p=a.task19,c=a.c
 if(!p||dist(p,s.room)>2.24||!line18(c,s.room,p,.1))return ''
 if(c==='H'&&Number(id)!==a.track19){reportSound(s,14,45);return '다른 승강장입니다. 막차는 '+a.track19+'번에서 출발합니다.'}
 if(c==='J'&&id==='brake'&&!brakeWindow(s))return '다음 신호에 다시 시도하세요.'
 let msg='탈출로 개방'
 if(c==='G'&&id==='fix'){
  if(!a.items?.tool)return ''
  a.items.tool--;used22(a,'tool');a.fixed22=true
  delete a.lure;s.noise=0;msg='셔터 고정 · 냉동기 정지'
 }
 if(c==='P'&&id==='speaker'){a.lure={...p,until:s.tick+360};msg='해안 무대 방송 시작'}
 if(c==='J'&&id==='force'||c==='L'&&(!s.crouch||s.lamp)){
  reportSound(s,23,83);msg='비상 경보 작동'
  for(const e of s.fields[c]){e.awake=true;e.until=s.tick+129;e.tx=p.x;e.tz=p.z}
 }
 if(c==='L'&&s.crouch&&!s.lamp){a.cures++;msg='무음 차단 · 치료제 +1'}
 if(c==='J'&&id==='brake'){s.parts18+=2;msg='정위치 정차 · 부품 +2'}
 if(c==='H'){a.cells++;msg='막차 연결 · 전원 +1'}
 delete a.task19
 if(a.cold19)s.room.cold19=false
 return msg+' · 파란 표지로 이동하세요.'
}
export function missionPanel19(s,b){
 const a=s.expedition18,c=a.c
 return '<p>'+({G:'전원을 쓰면 매대 통로, 수동 복구는 하역장으로 안내합니다. 미끼를 먼저 쓰면 구조 후 뒷문이 열립니다.',K:'전원이나 도구로 차단기를 올리거나 해안 보행로로 우회하세요.',L:'센서에 연결한 뒤 숲 안쪽에서 경보선을 분리하세요.',H:'안내 방송을 듣고 승강장 번호를 기억하세요.',P:'해안 무대의 조명과 확성기를 복구합니다.',J:'케이블카 비상 구동 장치를 켠 뒤 제동 신호가 켜지면 정차하세요.'}[c])+'</p>'+
 (a.crew.includes(mentor[c])?b('work18:crew','구조한 동료에게 도움 요청',talents[mentor[c]]+' · 즉시 통과'):'')+
 (a.items?.key?b('work18:key','비상 키 사용','지름길 개방 · 1개 소비'):'')
}
export function fieldBag19(s,b,weapons){
 const a=s.expedition18
 const stuff=Object.entries(a.items||{}).filter(([k,v])=>v&&supplyNames[k]).map(([k,v])=>k==='key'?'<small>비상 키 × '+v+' · 장치에서 사용</small>':b('item19:'+k,supplyNames[k]+' × '+v,gearHints[k]||'')).join('')
 const locked=Object.keys(a.case19||{}).filter(k=>weapons[k])
 return '<section class="bench18 supply22"><strong>보급품 · 방호 '+(a.plate||0)+'회</strong><div>'+stuff+'</div><small>장총을 들면 보급함에서 부품을 1개 적게 가져갑니다.</small></section>'+
 (!locked.length&&s.loadout.owned.length===1?'':Math.hypot(s.room.x,s.room.z-21)<2.65?'<section class="bench18"><strong>거점 보관함</strong><div>'+s.loadout.owned.filter(k=>k>0).map(k=>b('deposit19:'+k,weapons[k].name+' 맡기기')).join('')+locked.map(k=>b('return19:'+k,weapons[k].name+' 찾기')).join('')+'</div></section>':'<small>출발 거점에서 장비 보관과 회수 가능 · 보관 '+locked.length+'개</small>')
}
export function goal19(a){return a.task19||exitPoint(a)}
