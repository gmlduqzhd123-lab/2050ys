import {dispatch34,variantName34} from './fleet34.js'
import {condition34} from './field34.js'
import {key31} from './input31.js'
import {shops34,canSail34} from './services34.js'
import {goal33,route33,supplies33} from './route33.js'
import {arms24} from './arsenal24.js'

export function result33(d){
 const a=d.road33
 return '<p>광장에서 정문까지 무사히 도착했습니다.</p><p>보급함 '+a.found.length+' / '+supplies33.length+'　·　광장 사진 '+(a.photo?'확보':'미확인')+'　·　상점 '+(a.visited?.length||0)+'/3　·　남은 체력 '+d.run24.health+'</p>'
}

function map33(d){
 const a=d.road33,p=d.cars[d.seat]||d
 const pt=q=>[179+q.x,360+q.z]
 const path=route33.map(q=>pt(q).join(','))
 const [x,y]=pt(p)
 const image=a.photo?'<figure class="archive33"><img alt="이순신광장 기록 사진" src="'+(window.files?.A||'assets/A.webp')+'"><figcaption>이순신광장　/　출발 기록</figcaption></figure>':''
 const line=(path,color)=>`<polyline points="${path.join(' ')}" fill="none" stroke="${color}" stroke-linejoin="round" stroke-width="7"/>`
 const key=route33.map((q,i)=>`<li${i===a.stage+1?' aria-current="step"':''}>${i<=a.stage?'✓ ':''}${q.name}</li>`).join('')
 return `<div class="road33"><svg role="img" aria-label="이순신광장에서 학교까지의 경로와 내 위치" viewBox="0 0 216 400">
  <path d="M163 292v-16h-56v16" fill="none" stroke="#99c9c3" stroke-dasharray="4 3" stroke-width="3"/>
  ${line(path,'#718181')}${line(path.slice(0,a.stage+1),'#f5bc76')}
  ${path.map((t,i)=>`<circle cx="${pt(route33[i])[0]}" cy="${pt(route33[i])[1]}" r="7" fill="${i<=a.stage?'#ffc480':i===a.stage+1?'#fff':'#82908d'}"/>`).join('')}
  ${d.cars.slice(0,3).map((q,i)=>i===d.seat?'':`<path transform="translate(${pt(q)}) rotate(${q.yaw*180/Math.PI})" d="M-4 -7H4V7H-4Z" fill="#fff4dc" stroke="#173f48"/>`).join('')}
  ${shops34.map(q=>`<path transform="translate(${pt(q)})" d="M-5 4V-2L0 -6L5 -2V4Z" fill="${a.visited?.includes(q.id)?'#658584':'#a9efff'}"/>`).join('')}
  ${supplies33.map((q,i)=>a.found.includes(i)?'':`<rect x="${pt(q)[0]-4}" y="${pt(q)[1]-4}" width="8" height="8" fill="#7bf4bb"/>`).join('')}
  <g transform="translate(${x} ${y}) rotate(${p.yaw*180/Math.PI})"><circle r="13" fill="#0a2634" stroke="#fff"/><path fill="#62deff" d="M0 -10L8 8 0 4 -8 8Z"/></g>
  <text x="52" y="29">정문</text><text x="90" y="380">광장</text></svg>
  <div><strong>${goal33(d)}</strong><ol>${key}</ol></div>${image}</div>
  <p>▲ 내 위치　<span style="color:#7bf4bb">■ 보급함</span>　▯ 차량　┄ 시장 뒤 샛길</p>
  <p>⌂ 선택 수색　${shops34.map(q=>(a.visited?.includes(q.id)?'✓ ':'')+q.name+' ('+q.loot+')').join(' · ')}</p>
  <p>미니맵은 북쪽이 위입니다. 금색 선은 갈 길, 민트색 점선은 지나온 길입니다. 정문 앞에서는 내려서 걸어가세요. 실제 거리를 줄인 게임 지도입니다.</p>`
}
export function roadPanel33(d,b,map,o={},touch=false){
 const a=d.run24,k=d.kit,v=d.cars[d.seat]
 const controls='<div class="bayTabs25">'+b('resume','게임으로 돌아가기','','primary')+b(map?'bag':'map',map?'배낭과 정비':'경로 지도')+'</div>'
 const sailing=d.road33.sailed?'<p>✓ 해상 보급 완료</p>':canSail34(d)?b('sail34','선택 임무 · 해상 보급','현재 위치 보관 → 광장 부두에서 출항 → 부표에서 연료와 탄약 인양'):'<p>도보로 멈춘 뒤 지도에서 해상 보급을 시작할 수 있습니다.</p>'
 const garage=dispatch34(d)?'<div class="routes18">'+[0,1].map(i=>{
  const car=d.cars[i],base=i?'SUV':'경차'
  return b('fleet34:'+i,(i?'서시장':'광장')+' · '+variantName34(car,base),car.model34?base+'로 변경':i?'구급차로 변경 · 정차 치료 1회':'오토바이로 변경 · 빠른 가속')
 }).join('')+'</div>':''
 if(map)return controls+map33(d)+garage+sailing+(d.road33.lessons?.deaths>=2&&!d.road33.rescue34?b('assist34','구조 지원 받기','한 번만 · 체력 회복과 보호구 2개'):'')+'<div class="routes18">'+b('restartGuide34','초보자 안내 다시 켜기')+b('tow23','최근 경유지로 복귀',d.road33.lessons?.deaths>=2?'재도전 도움 · 장비 유지':'현재 위치에서 돌아가기')+'</div>'
 const medicine=b('aid24:med','붕대 사용','체력 '+a.health+' · 붕대 '+a.med)+b('aid24:food','식량 먹기','보유 '+a.food)
 if(v)return controls+(v.model34==='medic'&&!v.treated34?b('medic34','구급차 응급 처치','정차 후 체력 전부 회복 · 1회'):'')+b('stow23','연료통 싣기','적재 '+v.cargo+' / '+(v.model34==='bike'?1:d.seat===2?5:2))+b('cargo23','연료통 꺼내기','보관 '+v.cargo)+b('fuel23','연료 보충',Math.ceil(v.fuel)+'% · 연료통 '+d.items.fuel)+b('repair23','차량 수리',v.hp+'% · 수리 키트 '+d.items.repair)+medicine
 return controls+'<h3>무기</h3><div class="routes18">'+arms24.map((w,i)=>b('kit24:'+i,(i===k.slot?'✓ ':'')+w.name,(w.cap?k.clip[i]+' / '+k.reserve[i]:'근접')+(i?' · 상태 '+condition34(d,i)+'%':' · 무제한'))).join('')+'</div>'+
  (condition34(d)<100?b('service34','장착 무기 정비','수리 키트 '+d.items.repair+'개 · 25% 이하에서 공격 간격 증가'):'')+
  '<p>'+(touch?'감염자가 다가오면 회피 버튼을 누르세요.':'회피 '+key31(o,'KeyZ')+' · 빠른 치료 '+key31(o,'KeyV')+' · 방호벽 엄폐 '+key31(o,'KeyC'))+'</p>'+
  (arms24[k.slot].cap?b('reload24','재장전'):'')+'<h3>생존 도구</h3>'+medicine+b('aid24:lure','유인기 던지기','보유 '+a.lure)
}
