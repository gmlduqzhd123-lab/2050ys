import {dispatch34,variantName34} from './fleet34.js'
import {condition34} from './field34.js'
import {key31} from './input31.js'
import {shops34,canSail34} from './services34.js'
import {goal33,route33,supplies33} from './route33.js'
import {course35} from './route35.js'
import {boxes35,trace35,portal35,side35,sidePortal35,alleys35,houses35,where35} from './street35.js'
import {arms24} from './arsenal24.js'

export function result33(d){
 const a=d.road33
 return '<p>광장에서 정문까지 무사히 도착했습니다.</p><p>보급함 '+a.found.length+' / '+supplies33.length+'　·　광장 사진 '+(a.photo?'확보':'미확인')+'　·　상점 '+(a.visited?.length||0)+'/3　·　남은 체력 '+d.run24.health+'</p>'
}

// 실제 도로 지도. 도로와 건물 윤곽은 OpenStreetMap 자료다.
let ground35=''
const points=list=>list.map(q=>q.x.toFixed(1)+','+q.z.toFixed(1)).join(' ')
const line35=(road,a,b)=>{const out=[];for(let s=a;s<b;s+=8)out.push(road.at(s,0));out.push(road.at(b,0));return points(out)}
export function result35(d){
 const a=d.road33
 return '<p>한재로 오르막과 한재터널을 지나 초소에 도착했습니다. 실제 길이로 약&nbsp;'+course35.length+'&nbsp;m입니다.</p><p>보급함 '+a.found.length+' / '+course35.supplies.length+'　·　처치 '+(a.kills+d.foes.filter(e=>e.down).length)+'　·　남은 체력 '+d.run24.health+'</p><p>여기까지가 시험 구간입니다. 학교까지 이어지는 길은 아직 만드는 중입니다.</p>'
}
function map35(d){
 const a=d.road33,p=d.cars[d.seat]||d,[x0,x1,z0,z1]=boxes35,{s}=where35(p.x,p.z),{route}=course35
 ground35||='<g fill="#44605a">'+houses35.map(q=>'<path d="M'+q.ring.map(v=>v.map(n=>n.toFixed(1)).join(' ')).join('L')+'Z"/>').join('')+'</g>'+
  '<g fill="none" stroke="#6d8683" stroke-linejoin="round">'+alleys35.map(q=>'<polyline stroke-width="5" points="'+line35(q.road,0,q.to)+'"/>').join('')+
  '<polyline stroke-width="10" points="'+line35(side35,0,sidePortal35)+'"/><polyline stroke-width="13" points="'+points(trace35)+'"/><polyline stroke="#1b2f2c" stroke-width="9" points="'+points(trace35.filter(q=>q.s>=portal35[0]&&q.s<=portal35[1]))+'"/></g>'
 const passed=points([...trace35.filter(q=>q.s<s),p]),rest=points([p,...trace35.filter(q=>q.s>s)])
 const list=route.map((q,i)=>`<li${i===a.stage+1?' aria-current="step"':''}>${i<=a.stage?'✓ ':''}${q.name}</li>`).join('')
 return `<div class="road33 hill35"><svg role="img" aria-label="한재로와 한재터널 경로, 내 위치" viewBox="${x0} ${z0} ${x1-x0} ${z1-z0}">
  ${ground35}
  <polyline points="${passed}" fill="none" stroke="#81ffe2" stroke-width="4" stroke-dasharray="7 6"/><polyline points="${rest}" fill="none" stroke="#ffd080" stroke-width="5"/>
  ${route.map((q,i)=>`<circle cx="${q.x.toFixed(1)}" cy="${q.z.toFixed(1)}" r="8" fill="${i<=a.stage?'#ffc480':i===a.stage+1?'#fff':'#82908d'}"/>`).join('')}
  ${d.cars.slice(0,3).map((q,i)=>i===d.seat?'':`<path transform="translate(${q.x.toFixed(1)} ${q.z.toFixed(1)}) rotate(${(q.yaw*180/Math.PI).toFixed(1)})" d="M-5 -9H5V9H-5Z" fill="#fff4dc" stroke="#173f48"/>`).join('')}
  ${course35.supplies.map((q,i)=>a.found.includes(i)?'':`<rect x="${(q.x-5).toFixed(1)}" y="${(q.z-5).toFixed(1)}" width="10" height="10" fill="#7bf4bb"/>`).join('')}
  <g transform="translate(${p.x.toFixed(1)} ${p.z.toFixed(1)}) rotate(${(p.yaw*180/Math.PI).toFixed(1)})"><circle r="17" fill="#0a2634" stroke="#fff" stroke-width="2"/><path fill="#62deff" d="M0 -13L10 10 0 5 -10 10Z"/></g>
  <text x="${route[2].x+14}" y="${route[2].z+42}">한재터널</text><text x="${route[0].x-34}" y="${route[0].z+48}">출발</text></svg>
  <div><strong>${goal33(d)}</strong><ol>${list}</ol></div></div>
  <p>▲ 내 위치　<span style="color:#7bf4bb">■ 보급함</span>　▯ 차량　금색 선은 갈 길입니다. 지도는 북쪽이 위입니다.</p>
  <p>도로의 길이와 굽이, 건물 윤곽은 실제 자료를 따랐습니다. 건물 층수와 색, 간판은 지어낸 것입니다.</p>
  <p>지도 자료 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap 기여자</a> (ODbL)</p>`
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
 const sailing=d.road33.map?'':d.road33.sailed?'<p>✓ 해상 보급 완료</p>':canSail34(d)?b('sail34','선택 임무 · 해상 보급','현재 위치 보관 → 광장 부두에서 출항 → 부표에서 연료와 탄약 인양'):'<p>도보로 멈춘 뒤 지도에서 해상 보급을 시작할 수 있습니다.</p>'
 const garage=dispatch34(d)?'<div class="routes18">'+[0,1].map(i=>{
  const car=d.cars[i],base=i?'SUV':'경차'
  return b('fleet34:'+i,(d.road33.map?i?'길 중간':'출발점':i?'서시장':'광장')+' · '+variantName34(car,base),car.model34?base+'로 변경':i?'구급차로 변경 · 정차 치료 1회':'오토바이로 변경 · 빠른 가속')
 }).join('')+'</div>':''
 if(map)return controls+(d.road33.map?map35(d):map33(d))+garage+sailing+(d.road33.lessons?.deaths>=2&&!d.road33.rescue34?b('assist34','구조 지원 받기','한 번만 · 체력 회복과 보호구 2개'):'')+'<div class="routes18">'+b('restartGuide34','초보자 안내 다시 켜기')+b('tow23','최근 경유지로 복귀',d.road33.lessons?.deaths>=2?'재도전 도움 · 장비 유지':'현재 위치에서 돌아가기')+'</div>'
 const medicine=b('aid24:med','붕대 사용','체력 '+a.health+' · 붕대 '+a.med)+b('aid24:food','식량 먹기','보유 '+a.food)
 if(v)return controls+(v.model34==='medic'&&!v.treated34?b('medic34','구급차 응급 처치','정차 후 체력 전부 회복 · 1회'):'')+b('stow23','연료통 싣기','적재 '+v.cargo+' / '+(v.model34==='bike'?1:d.seat===2?5:2))+b('cargo23','연료통 꺼내기','보관 '+v.cargo)+b('fuel23','연료 보충',Math.ceil(v.fuel)+'% · 연료통 '+d.items.fuel)+b('repair23','차량 수리',v.hp+'% · 수리 키트 '+d.items.repair)+medicine
 return controls+'<h3>무기</h3><div class="routes18">'+arms24.map((w,i)=>b('kit24:'+i,(i===k.slot?'✓ ':'')+w.name,(w.cap?k.clip[i]+' / '+k.reserve[i]:'근접')+(i?' · 상태 '+condition34(d,i)+'%':' · 무제한'))).join('')+'</div>'+
  (condition34(d)<100?b('service34','장착 무기 정비','수리 키트 '+d.items.repair+'개 · 25% 이하에서 공격 간격 증가'):'')+
  '<p>'+(touch?'감염자가 다가오면 회피 버튼을 누르세요.':'회피 '+key31(o,'KeyZ')+' · 빠른 치료 '+key31(o,'KeyV')+' · 방호벽 엄폐 '+key31(o,'KeyC'))+'</p>'+
  (arms24[k.slot].cap?b('reload24','재장전'):'')+'<h3>생존 도구</h3>'+medicine+b('aid24:lure','유인기 던지기','보유 '+a.lure)
}
