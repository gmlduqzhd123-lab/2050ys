import {goal33,route33,supplies33} from './route33.js'
import {arms24} from './arsenal24.js'

export function result33(d){
 const a=d.road33
 return '<p>광장에서 정문까지 무사히 도착했습니다.</p><p>보급함 '+a.found.length+' / '+supplies33.length+'　·　광장 사진 '+(a.photo?'확보':'미확인')+'　·　남은 체력 '+d.run24.health+'</p>'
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
  ${supplies33.map((q,i)=>a.found.includes(i)?'':`<rect x="${pt(q)[0]-4}" y="${pt(q)[1]-4}" width="8" height="8" fill="#7bf4bb"/>`).join('')}
  <g transform="translate(${x} ${y}) rotate(${p.yaw*180/Math.PI})"><circle r="13" fill="#0a2634" stroke="#fff"/><path fill="#62deff" d="M0 -10L8 8 0 4 -8 8Z"/></g>
  <text x="52" y="29">정문</text><text x="90" y="380">광장</text></svg>
  <div><strong>${goal33(d)}</strong><ol>${key}</ol></div>${image}</div>
  <p>▲ 내 위치　<span style="color:#7bf4bb">■ 보급함</span>　┄ 시장 뒤 샛길</p>
  <p>길을 따라 이동하세요. 차량은 정문 앞에 세우고 걸어서 들어갑니다. 실제 거리를 줄여 구성한 게임 지도입니다.</p>`
}
export function roadPanel33(d,b,map){
 const a=d.run24,k=d.kit,v=d.cars[d.seat]
 const controls='<div class="bayTabs25">'+b('resume','게임으로 돌아가기','','primary')+b(map?'bag':'map',map?'배낭과 정비':'경로 지도')+'</div>'
 if(map)return controls+map33(d)
 const medicine=b('aid24:med','붕대 사용','체력 '+a.health+' · 붕대 '+a.med)+b('aid24:food','식량 먹기','보유 '+a.food)
 if(v)return controls+b('fuel23','연료 보충',Math.ceil(v.fuel)+'% · 연료통 '+d.items.fuel)+b('repair23','차량 수리',v.hp+'% · 수리 키트 '+d.items.repair)+medicine
 return controls+'<h3>무기</h3><div class="routes18">'+arms24.map((w,i)=>b('kit24:'+i,(i===k.slot?'✓ ':'')+w.name,w.cap?k.clip[i]+' / '+k.reserve[i]:'근접')).join('')+'</div>'+
  (arms24[k.slot].cap?b('reload24','재장전'):'')+'<h3>생존 도구</h3>'+medicine+b('aid24:lure','유인기 던지기','보유 '+a.lure)
}
