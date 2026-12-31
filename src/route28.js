import {duration28} from './hoist28.js'
import {stores25} from './blocks25.js'
const names={market:'시장 정문',stairs:'벽화 계단'}
const shop=stores25.find(p=>p.kind==='shop').id
const labels={market:'시장 작업등',dock:'부두 유도등'}
export function validRoute28(d){
 const m=d.rain26
 return [m.enter28,m.exit28].every(k=>k==null||typeof k==='string'&&Object.hasOwn(names,k))&&
  (!m.exit28||!!m.enter28)&&(m.circuit28==null||typeof m.circuit28==='string'&&Object.hasOwn(labels,m.circuit28)&&d.field25?.taken?.includes(shop)===true)
}
// A visit begins beyond a doorway and ends on the pavement. Keep the last
// completed visit through boarding, recovery and the return to the lighthouse.
export function trace28(d){
 const m=d.rain26
 if(m.route||d.seat!==-1)return
 const door=Math.abs(d.x+56)<2.85?'market':Math.abs(d.x+66)<1.65?'stairs':null
 if(!door)return
 if(d.z< -13&&d.z> -27&&(!m.enter28||m.exit28)){
  m.enter28=door
  delete m.exit28
 }
 if(m.enter28&&!m.exit28&&d.z>=-11.3&&d.z< -9)m.exit28=door
}
export function path28(m){
 if(!m.enter28)return ''
 if(m.route==='stairs'&&!m.exit28&&m.enter28==='market')return '시장 정문 진입 → 벽화 계단 경유'
 return names[m.enter28]+(m.exit28===m.enter28?' 진입 후 같은 길로 복귀':m.exit28?' 진입 → '+names[m.exit28]+' 출구':' 진입')
}
export function install28(d,circuit){
 const m=d.rain26
 if(!m||m.circuit28||!d.field25?.taken.includes(shop)||!Object.hasOwn(labels,circuit))return ''
 m.circuit28=circuit;m.used++
 return labels[circuit]+' 연결 · 방수 퓨즈 사용'
}
export function recommend28(d,b){
 const m=d.rain26,a=d.run24,v=d.cars[d.seat],p=d.field25.pack
 let tip
 if(a.health<55&&p.aid)tip=b('item25:aid','구급상자 사용','내 체력 회복')
 else if(d.passengers24&&!a.treated&&a.med&&!d.finish)tip=b('aid24:med','구조한 생존자 응급 처치','붕대 1개 사용')
 else if(a.health<55&&a.med&&!d.passengers24)tip=b('aid24:med','붕대 사용','내 체력 회복')
 else if(v&&v.hp<60&&p.tools)tip=b('item25:tools','수리 공구 사용','내구도 +36')
 else if(d.seat>=3&&!d.passengers24&&d.items.flare&&!d.flare&&!d.hoist24){
  tip=Math.hypot(v.x+112,v.z-53)<6?b('flare23','조명탄 발사','지금 쓰면 인양 시간 단축'):'표류자에 접근한 뒤 인양 전에 조명탄을 쓰세요.'
 }else if(!d.passengers24&&!p.vest&&d.seat<3)tip='시장 동쪽 선구점에서 구명조끼를 찾으면 인양 시간이 줄어듭니다.'
 else if(!d.items.flare&&!d.done.includes('폐선'))tip='조명탄이 없습니다. 폐선에서 3초간 저속으로 조사하세요.'
 else tip=p.vest?'구명조끼 착용 중 · 인양 시간 단축':'지도에서 남은 구조 지점을 확인하세요.'
 const circuit=m.circuit28?'<small>'+labels[m.circuit28]+' 연결됨</small>':d.field25.taken.includes(shop)?
  '<div>방수 퓨즈 1개 · 한 곳만 선택하세요.'+b('light28:market',labels.market,'정전에도 하역장 조명 유지')+b('light28:dock',labels.dock,'정박 안내 거리 확대')+'</div>':''
 return '<div class="tip28"><strong>지금 추천</strong> '+tip+'</div>'+circuit
}
export function options28(d){
 const m=d.rain26
 if(d.passengers24)return path28(m)?'<p>'+path28(m)+'</p>':''
 const sea=d.seat>=3
 const installed=sea&&d.run24.winch===d.seat
 const now=sea?'<p>현재 선박 · '+(installed?'인양 장치 장착 · 최대 2명 구조 가능':'기본 구조 인원 1명')+' · 인양 '+((d.hoist24?.key==='구조'?d.hoist24.left:duration28(d))/30).toFixed(1)+'초'+(d.field25.pack.vest?' · 조끼 착용':'')+(d.flare>0?' · 조명탄 작동':'')+'</p>':''
 const paths=sea?'':'<div class="paths28"><span>무전 A · 부두 직행<b>1명 · 물자 위치 제보</b>짧은 길</span><span>무전 B · 시장 정문<b>장치 탑재 시 2명</b>'+(m.closed?'셔터 닫힘':'감염자 밀집')+'</span><span>벽화 계단<b>장치 탑재 시 2명</b>좁은 우회로</span></div>'
 const recent=d.sound24&&d.sound24.until+72>d.clock?'<p>주황색 점선 · '+(d.sound24.lure?'유인 소리':'최근 소음')+' 반경 '+Math.round(d.sound24.radius)+'m</p>':''
 return paths+now+recent
}
export function next28(d){
 const m=d.rain26
 return !m.cache&&d.passengers24===1?'직행 구조 후 지도에서 주황색 비상함을 찾아보세요.':
 d.passengers24<2?'인양 장치를 배에 실어 두 명을 구해 보세요.':
 !d.run24.treated?'붕대를 남겨 하선 전에 구조한 생존자를 치료해 보세요.':
 m.enter28==='stairs'?'시장 정문으로 들어가 셔터를 닫고 서쪽 계단으로 나오세요.':'서쪽 벽화 계단으로 진입해 하역장까지 돌아가 보세요.'
}
