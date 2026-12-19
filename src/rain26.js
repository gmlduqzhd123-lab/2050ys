export const rainTitle='비가 그치기 전에'
export const slot26=d=>d.rain26?'rain26':d.run24?'handover24':'harbor23'
export function begin26(d){
 d.rain26={version:1,closed:false,engine:false,alley:false,flare:false,safe:0,noise:0,used:0,ready:0}
 d.items.flare=1
 return d
}
export function validRain26(d){
 const m=d.rain26
 if(m==null)return true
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
 m.closed=!m.closed;m.ready=d.clock+24;m.noise++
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
 if(m.engine&&d.seat!==2){
  v.fuel=Math.max(0,v.fuel-.009)
  if(!v.fuel||!v.hp)m.engine=false
  else if(d.clock%30===0&&!(d.sound24?.until>d.clock)){
   d.sound24={x:v.x,z:v.z,radius:27,until:d.clock+22,lure:true}
   m.noise++
  }
 }
 if(d.seat!==-1)return
 if(d.z< -18&&d.x< -60&&d.x> -68)m.alley=true
 if(d.clock%15!==0)return
 const dock=docks.findIndex(x=>Math.hypot(x-d.x,d.z-7)<4)
 if(dock>=0&&walkable(d,docks[dock],7)&&!d.foes.some(e=>!e.down&&Math.hypot(e.x-d.x,e.z-d.z)<9))m.safe=dock
}
export function journal26(d,b,map){
 const m=d.rain26
 if(!m)return ''
 const photo=map?'<img class="archive26" alt="기록 장면. 줄무늬 차양과 철골 아치가 있는 수산시장 통로" src="'+(globalThis.files?.archive26||'assets/archive26.webp')+'">':''
 const action=!map&&d.seat===2?b('motor26',m.engine?'하차 시 시동 끄기':'하차 후 시동 유지',m.engine?'연료와 소음 절약':'빠른 재출발 · 적 유인'):''
 const guide=d.done.includes('구조')?'구조자 '+d.passengers24+'명 · 붕대가 있으면 배낭에서 응급처치':d.seat>=3?'조명탄을 쓰면 표류자를 더 빨리 인양합니다. 조명탄이 없으면 폐선 앞에서 3초간 정지하세요.':'무전 A · 광장 부두에서 바로 출항하면 한 명을 구합니다. 무전 B · 시장 하역장의 인양 장치를 실으면 두 명을 구합니다.'
 return '<section class="rain26">'+photo+'<strong>'+rainTitle+'</strong><p>'+guide+'</p><small>시장 셔터 '+(m.closed?'닫힘':'열림')+' · 서쪽 계단 '+(m.alley?'통과':'우회 가능')+' · 화물차 시동 '+(m.engine?'유지':'자동 정지')+'</small>'+action+'</section>'
}
export function results26(d){
 const m=d.rain26
 if(!m)return ''
 return '<p>이동 경로　'+(m.alley?'벽화 계단 우회':d.passengers24===2?'시장 통과':'부두 직행')+' · 상점 '+d.field25.taken.length+'곳 수색</p><p>소음　총성·장치·엔진 '+m.noise+'회</p><p>사용 물자　'+m.used+'개 · '+(m.flare?'조명탄으로 신속 인양':'선상 탐색')+'</p>'
}
