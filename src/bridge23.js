import {action23,fleet,seaWork,towns,docks,islands,supplies23,position23,cargoNames,mission23} from './drive23.js'
export function deck23(d,b){
 const v=position23(d)
 const path=(x,z)=>'translate('+x+' '+z+')'
 let shapes='<rect x="-151" y="-12" width="362" height="21" fill="#625d50"/><path d="M-152 -2H211" stroke="#f6ce82" stroke-dasharray="5 3"/>'
 for(const [i,x] of docks.entries()){
  shapes+='<g transform="'+path(x,0)+'"><path d="M0 7V20" stroke="#a6e7e1" stroke-width="3"/><text y="-18">'+towns[i]+'</text></g>'
 }
 for(const [x,z,r] of islands)shapes+='<circle cx="'+x+'" cy="'+z+'" r="'+r+'" fill="#547567"/>'
 shapes+='<path d="M54 78H246" stroke="#91afbd" stroke-dasharray="4 3"/><text x="63" y="72">돌산대교</text><text x="148" y="130">오동도 인근</text>'
 for(const [i,p] of d.cars.entries()){
  const box=i<3?'M-5 -3h10v6h-10Z':'M-5 -4h10l-5 9Z'
  shapes+='<path d="'+box+'" transform="'+path(p.x,p.z)+'" fill="'+(i<3?'#ffad5e':'#81fff4')+'"/>'
 }
 for(const q of supplies23)if(!d.found.includes(q.id))shapes+='<rect x="'+q.x+'" y="5" width="4" height="4" fill="#fff"/>'
 for(const [k,name,p] of seaWork){
  shapes+='<g transform="'+path(p.x,p.z)+'"><circle r="5" fill="'+(d.done.includes(k)?'#5f9383':'#ffcd75')+'"/><text y="17">'+(d.done.includes(k)?'✓ ':'')+name+'</text></g>'
 }
 shapes+='<g transform="'+path(v.x,v.z)+'"><circle r="9" stroke="white" fill="#131e22"/><path d="M0 -7L5 5L0 3L-5 5Z" fill="#fff" transform="rotate('+v.yaw*180/Math.PI+')"/></g>'
 const map='<svg role="img" aria-label="해안도로와 선착장, 현재 위치와 구조 목표" viewBox="-174 -33 410 226">'+shapes+'</svg>'
 const stock=Object.entries(cargoNames).map(([key,name])=>name+' '+d.items[key]).join('　')
 const ops=d.seat<0?'차량 곁이나 선착장 끝에서 S 또는 탑승을 누르세요.':b('fuel23','주유')+b('repair23','수리')+b('stow23','연료 보관')+b('cargo23','연료 회수')+(d.seat>=3?b('flare23','조명탄 발사'):'')
 return '<p>'+mission23(d)+'</p>'+map+'<small>흰 화살표는 내 위치 · 주황은 자동차 · 민트는 배 · 흰 사각형은 보급함입니다. 지도 위쪽이 육지입니다.</small><p>'+stock+'</p>'+
 (d.seat<0?'':'<strong>'+fleet[d.seat][0]+'　적재 연료통 '+v.cargo+'개</strong>')+'<div class="routes18">'+ops+'</div>'+b('resume','돌아가기','','primary')+b('tow23','긴급 귀환','가까운 빈 선착장으로 이동')+b('pause','운항 설정')
}
export function engineUI(d,touch){
 const action=action23(d)
 const v=d.cars[d.seat]
 return {
  where:v?fleet[d.seat][0]:'해안 구조대',
  info:v?Math.round(Math.abs(v.v)*3.6)+' km/h　연료 '+Math.ceil(v.fuel)+'%　내구 '+v.hp+'%':'도보　·　구조 '+d.done.length+'/3',
  action:(touch?'':'S　')+action[1],goal:mission23(d)
 }
}
export function sailingMenu(b,resume,touch){
 return '<p>이순신광장 앞에서 차를 타고 해안도로를 따라가세요. 부두에서 배로 갈아타고 해상 임무 세 가지를 마친 뒤 하멜등대에 정박하세요.</p>'+
 (resume?b('resume23','이어하기',resume.done.length+'/3 · '+(fleet[resume.seat]?.[0]||'도보'),'primary'):'')+
 b('start23','해안도로에서 시작','경차 · SUV · 소형 화물차',resume?'':'primary')+b('boat23','선착장에서 시작','어선 · 모터보트 · 구조정')+
 '<p>'+(touch?'왼쪽 스틱으로 이동하고 오른쪽 화면을 밀어 시선을 돌리세요. 승하차는 정지한 뒤 오른쪽 버튼을 누르세요.':'방향키 이동 · S 승하차와 조사 · Space 급제동 · A 도보 공격 · B 시점 · L 조명 · M 지도 · I 정비')+'</p><small>본편과 따로 저장됩니다. 게임을 위해 재구성한 여수 해안입니다.</small>'+b('group20:exp','특별 임무로')
}
