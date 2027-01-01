import {station43} from './listen43.js'
import {pads43,range43,ground43,closestPad43,wrap43} from './airspace43.js'
import {aircraft43,auto43,airSpeed43} from './flight43.js'
import {at35,places35} from './street35.js'
import {key31} from './input31.js'

export const airHeld43={up43:'Space',down43:'ShiftLeft',yawL43:'KeyQ',yawR43:'KeyE'}
export const airActions43={KeyI:'bag',KeyP:'pause',KeyM:'map',KeyL:'light',KeyB:'perspective',KeyS:'actNow',KeyR:'auto43'}
const bearing=(f,q)=>Math.atan2(q.x-f.x,f.z-q.z)
const distance=(p,q)=>{const m=range43(p,q);return m<1000?Math.round(m)+' m':(m/1000).toFixed(1)+' km'}
const path43=Array.from({length:Math.ceil(places35.gate/24)},(_,i)=>at35(24*i,0))
export function chart43(d,b,map,o={}){
 const f=d.flight43,spec=aircraft43[f.kind],tank=f.tanks[f.kind],deck=f.mode==='deck'
 const intro='<p>'+spec.name+' · 연료 '+Math.ceil(tank.fuel)+'% · 내구도 '+Math.round(tank.hp)+'% · 누적 '+Math.round(f.dist)+' m</p>'
 const goal=pads43[f.goal],navigation='<div class="airList43">'+pads43.map(q=>b('air43:goal:'+q.id,(q.id===f.goal?'✓ ':'')+'H'+(q.id+1)+' '+q.name,q.id===f.pad&&deck?'현재 위치':distance(f,q)+(q.high?' · 옥상':' · 부두'),q.id===f.goal?'primary':'')).join('')+'</div>'
 const hangar=deck?'<div class="airList43">'+aircraft43.map((q,i)=>b('air43:kind:'+i,(f.kind===i?'✓ ':'')+q.name,q.role+' · 연료 '+Math.ceil(f.tanks[i].fuel)+'%',f.kind===i?'primary':'')).join('')+b('air43:fuel','연료 보충','연료통 '+d.items.fuel)+b('air43:repair','기체 수리','차량 수리 키트 '+d.items.repair)+'</div>':'<p>기체 교체, 수리와 연료 보충은 착륙장에서 가능합니다.</p>'
 const controls=b('resume','비행 화면으로','','primary')+b(map?'bag':'map',map?'기체와 정비':'비행 지도')
 const route='<p>목적지 <strong>'+goal.name+'</strong> · '+distance(f,goal)+'</p><p>목적지를 선택한 뒤 자동 운항을 누르세요. 직접 착륙하려면 H 중앙에서 멈춘 뒤 천천히 하강하세요. 학교 정문까지는 걸어가야 합니다.</p>'
 return intro+controls+(map?route+(f.mode==='reserve'?'<p>비상 착륙 중에는 목적지를 바꿀 수 없습니다.</p>':navigation):'<p>'+spec.role+'</p>'+hangar+station43(o))+'<p>게임 속 가상 착륙장입니다. 누적 착륙 '+f.legs+'회 · 구조 장비 전달 '+f.sent.length+'곳</p>'
}
function mini43(canvas,d,q){
 const f=d.flight43,c=canvas.getContext('2d'),k=.115
 c.setTransform(2,0,0,2,0,0);c.fillStyle='#10292e';c.fillRect(0,0,152,108)
 c.save();c.translate(76,55);c.rotate(-f.yaw);c.scale(k,k);c.translate(-f.x,-f.z)
 c.strokeStyle='#96bab194';c.lineWidth=3/k;c.beginPath()
 for(const p of path43)c.lineTo(p.x,p.z)
 c.stroke()
 c.setLineDash([4/k,4/k]);c.lineWidth=1.5/k;c.strokeStyle='#ffd382';c.beginPath();c.moveTo(f.x,f.z);c.lineTo(q.x,q.z);c.stroke();c.setLineDash([])
 for(const p of pads43){
  c.fillStyle=p===q?'#ffd382':'#a0ead5'
  c.beginPath();c.arc(p.x,p.z,4/k,0,7);c.fill()
 }
 if(f.kind===1&&!d.road33.stroll35){
  c.fillStyle='#ff854d'
  for(const e of d.foes)if(!e.down&&range43(e,f)<435){c.beginPath();c.arc(e.x,e.z,2.2/k,0,7);c.fill()}
 }
 c.restore()
 c.save();c.translate(76,55);c.fillStyle='#9af7ef'
 c.beginPath();c.moveTo(0,-9);c.lineTo(-6,6);c.lineTo(0,3);c.lineTo(6,6);c.fill()
 c.rotate(wrap43(bearing(f,q)-f.yaw))
 c.fillStyle='#fdd297';c.beginPath();c.moveTo(0,-46);c.lineTo(-6,-35);c.lineTo(6,-35);c.fill();c.restore()
 c.font='bold 11px sans-serif';c.fillStyle='#ffe0a3';c.fillText('H'+(q.id+1),8,16)
}
export function instruments43(d,$,text,touch,line,opts){
 const f=d.flight43,q=pads43[f.goal],tank=f.tanks[f.kind],auto=auto43(f),deck=f.mode==='deck',emergency=f.mode==='reserve'
 mini43($('skyMap43'),d,q)
 const bearingText=['정면','오른쪽 앞','오른쪽','오른쪽 뒤','뒤쪽','왼쪽 뒤','왼쪽','왼쪽 앞'][(Math.round(wrap43(bearing(f,q)-f.yaw)*4/Math.PI)+8)%8]
 const nearest=closestPad43(f),close=range43(f,nearest)<6
 text('nav43',q.name+(touch?'\n':' · ')+distance(f,q).replace(' ','\u00a0'))
 text('airSpeed43',Math.round(airSpeed43(f)*3.6)+' km/h')
 text('height43','고도 '+Math.round(Math.max(0,f.y-(close?nearest.y:ground43(f.x,f.z))))+' m')
 text('tank43','연료 '+Math.ceil(tank.fuel)+'%')
 text('hull43','내구 '+Math.ceil(tank.hp)+'%')
 $('instruments43').classList.toggle('warn',tank.fuel<17||tank.hp<26)
 text('autopilot43',emergency?'비상 귀환':auto?'수동 전환':'자동 운항')
 $('autopilot43').disabled=emergency
 text('land43',deck?'하차':'근처 착륙')
 $('land43').disabled=emergency
 const help=deck?(touch?'가방에서 기체 교체 · 지도를 눌러 목적지 선택':'I 기체 교체 · '+key31(opts,'KeyM')+' 목적지 선택 · Space 이륙'):auto?(emergency?'비상 귀환 중':'자동 운항 중')+' · '+q.name:close?'착륙장 위 · 하강하면 착륙합니다':bearingText+' · '+q.name
 text('flightTip43',line||help)
}
