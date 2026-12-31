import {quiet32,valid32,journal32,photo32,spot32} from './signal32.js'
import {validRoute28,trace28,path28,recommend28,options28,next28} from './route28.js'
import {stores25} from './blocks25.js'
export const cache27={x:-53,z:79}
export const canRecover27=d=>!!d.rain26&&d.passengers24===1&&!d.rain26.cache&&!d.finish
export function need27(d){
 const f=d.field25,a=d.run24
 if(!d.rain26||!f||!a||d.finish||d.seat>=3)return
 const kinds=[]
 if(!a.med||a.health<50)kinds.push('drug','aid')
 if(d.cars.slice(0,3).some(v=>v.hp<50))kinds.push('shop')
 if(!d.items.fuel)kinds.push('fuel')
 if(!d.done.includes('구조')&&!f.pack.vest)kinds.push('tackle')
 if(d.kit?.reserve[2]<6)kinds.push('police')
 for(const kind of kinds){
  const p=stores25.find(q=>q.kind===kind&&!f.taken.includes(q.id))
  if(p)return p
 }
}
export const rainTitle='비가 그치기 전에'
export const slot26=d=>d.road33?.map?'road35':d.road33||d.return34?'road33':d.signal32?'signal32':d.rain26?'rain26':d.run24?'handover24':'harbor23'
export function begin26(d){
 d.rain26={version:1,closed:false,engine:false,alley:false,flare:false,safe:0,noise:0,used:0,ready:0}
 d.items.flare=1
 return d
}
export function validRain26(d){
 const m=d.rain26
 if(!valid32(d))return false
 if(m==null)return true
 if(!validRoute28(d))return false
 if(m.cache!=null&&(m.cache!==true||d.passengers24!==1))return false
 if(m.route!=null&&(!['direct','market','stairs'].includes(m.route)||!d.passengers24))return false
 if(m.market!=null&&typeof m.market!=='boolean')return false
 if(m.stairs!=null&&typeof m.stairs!=='boolean')return false
 return m.version===1&&(m.ignition==null||Number.isSafeInteger(m.ignition)&&m.ignition>=0&&m.ignition<=d.clock+22)&&!!d.run24&&!!d.field25&&['closed','engine','alley','flare'].every(k=>typeof m[k]==='boolean')&&
  [m.safe,m.noise,m.used,m.ready].every(n=>Number.isSafeInteger(n)&&n>=0)&&m.safe<5&&m.ready<=d.clock+24&&
  !(m.closed&&d.seat<0&&shutter26(d))
}
export const shutter26=p=>Math.abs(p.x+56)<3.24&&Math.abs(p.z+15)<.49
export const byShutter26=d=>d.rain26&&d.seat<0&&Math.abs(d.x+56)<2.92&&Math.abs(d.z+15)<1.98
export function gate26(d){
 const m=d.rain26
 if(d.clock<m.ready)return '셔터 작동 중'
 if(!m.closed&&[d,...d.foes.filter(e=>!e.down)].some(shutter26))return '입구에 사람이 있습니다. 한 걸음 물러나세요.'
 m.closed=!m.closed;m.ready=d.clock+24
 if(quiet32(d,'gate'))return '소음 방지 고무 사용 · 소음 없이 셔터 '+(m.closed?'닫힘':'열림')
 m.noise++
 d.sound24={x:-56,z:-15,radius:32,until:d.clock+68,lure:true}
 return m.closed?'셔터 닫힘 · 안쪽 왼편 계단으로 우회 가능':'셔터 열림 · 소음을 들은 감염자 주의'
}
export function engine26(d){
 const m=d.rain26,v=d.cars[2]
 if(!m||d.seat!==2||!v.hp||!v.fuel)return '연료와 차량 상태를 확인하세요.'
 m.engine=!m.engine
 if(m.engine)m.noise++
 return m.engine?'하차 후에도 시동 유지 · 연료 소모와 소음 발생':'하차하면 시동이 꺼집니다.'
}
export function patrol26(d,docks,walkable){
 const m=d.rain26,v=d.cars[2]
 if(!m||d.finish)return
 spot32(d)
 if(m.engine&&d.seat!==2){
  v.fuel=Math.max(0,v.fuel-.009)
  if(!v.fuel||!v.hp)m.engine=false
  else if(d.clock%30===0&&!(d.sound24?.until>d.clock)){
   d.sound24={x:v.x,z:v.z,radius:27,until:d.clock+22,lure:true}
   m.noise++
  }
 }
 if(d.seat!==-1)return
 trace28(d)
 if(d.z< -18&&d.x< -60&&d.x> -68)m.alley=true
 if(d.z< -16&&d.z> -26.9&&Math.abs(d.x+56)<2.84)m.market=true
 if(m.alley&&Math.abs(d.x+66)<1.65&&d.z> -15&&d.z< -12)m.stairs=true
 if(d.clock%15!==0)return
 const dock=docks.findIndex(x=>Math.hypot(x-d.x,d.z-7)<4)
 if(dock>=0&&walkable(d,docks[dock],7)&&!d.foes.some(e=>!e.down&&Math.hypot(e.x-d.x,e.z-d.z)<9))m.safe=dock
}
export function journal26(d,b,map){
 const m=d.rain26
 if(!m)return ''
 const photo=map&&!d.signal32?'<img class="archive26" alt="기록 장면. 줄무늬 차양과 철골 아치가 있는 수산시장 통로" src="'+(globalThis.files?.archive26||'assets/archive26.webp')+'">':''
 const action=!map&&d.seat===2?b('motor26',m.engine?'하차 시 시동 끄기':'하차 후 시동 유지',m.engine?'연료 절약 · 소음 감소':'빠른 재출발 · 적 유인'):''
 const guide=d.done.includes('구조')?'구조한 생존자 '+d.passengers24+'명 · 붕대가 있으면 가방에서 응급 처치':d.seat>=3?'조명탄을 쓰면 표류자를 더 빨리 인양합니다. 조명탄이 없으면 폐선 앞에서 3초간 7.2 km/h 이하를 유지하세요.':'시장 장치는 하차할 때 가방으로, 승선할 때 배로 옮겨집니다.'
 const p=map&&need27(d)
 const cache=canRecover27(d)?'<p>구조한 생존자의 제보 · 해상 지도에 주황색 비상함을 표시했습니다. 감속 후 회수하면 연료와 붕대를 얻습니다.</p>':m.cache?'<small>비상함 회수 완료</small>':''
 const pickup=p?b('pin25:'+p.id,d.field25.pin===p.id?'안내 끄기':'추천 보급 · '+p.name,p.kind==='tackle'?'구명조끼 · 조명탄':p.label):''
 return '<section class="rain26">'+(d.signal32?journal32(d,b,map):photo+'<strong>'+rainTitle+'</strong>')+(map?'<p>'+guide+'</p>':'')+'<small style="display:block">시장 셔터 '+(m.closed?'닫힘':'열림')+' · 서쪽 계단 '+(m.alley?'통과':'우회 가능')+' · 화물차 시동 '+(m.engine?'유지':'자동 정지')+'</small>'+(map?d.signal32?'':options28(d):recommend28(d,b))+cache+pickup+action+'</section>'
}
export function results26(d){
 const m=d.rain26
 if(!m)return ''
 const route=path28(m)||(m.route==='stairs'?'벽화 계단 우회':m.route==='market'?'시장 통과':m.route==='direct'?'부두 직행':'이전 구조 기록')
 return (d.signal32?photo32(true):'')+'<p>이동 경로　'+route+(m.cache?' · 비상함 회수':'')+' · 상점 '+d.field25.taken.length+'곳 수색</p><p>소음 발생 횟수(총성·장치·엔진) '+m.noise+'회</p><p>사용 물자　'+m.used+'개 · '+(m.flare?'조명탄으로 신속 인양':'일반 인양')+'</p><p>다음 도전　'+next28(d)+'</p>'
}
