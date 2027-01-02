import {stickName41} from './touch41.js'
import {variantName34} from './fleet34.js'
import {buoy34} from './services34.js'
import {title32,photo32} from './signal32.js'
import {speed28} from './hoist28.js'
import {stores25} from './blocks25.js'
import {inventory25} from './scavenge25.js'
import {cache27,canRecover27,journal26,rainTitle} from './rain26.js'
import {brief24} from './handover24.js'
import {arms24} from './arsenal24.js'
import {curve24} from './shore24.js'
import {action23,fleet,seaWork,towns,docks,islands,supplies23,position23,cargoNames,mission23} from './drive23.js'
import {key31,hint31} from './input31.js'
export function deck23(d,b,mapOnly=false,opts,touch=false){
 const v=position23(d)
 const path=(x,z)=>'translate('+x+' '+(z+curve24(x,z))+')'
 const lane=Array.from({length:13},(_,i)=>{const x=-151+30*i;return x+','+(curve24(x)-2)}).join(' ')
 let shapes='<polyline points="'+lane+'" stroke-width="21" fill="none" stroke="#625d50"/><polyline points="'+lane+'" fill="none" stroke="#f6ce82" stroke-dasharray="5 3"/>'
 for(const [i,x] of docks.entries()){
  shapes+='<g transform="'+path(x,0)+'"><path d="M0 7V20" stroke="#a6e7e1" stroke-width="3"/><text y="-18">'+(d.signal32&&!i?'여객선터미널':towns[i])+'</text></g>'
 }
 if(d.signal32)shapes+='<g transform="'+path(-6,0)+'"><path d="M0 10v13" stroke="#ffcb77"/><text y="34">이순신광장</text></g>'
 for(const [x,z,r] of islands)shapes+='<circle cx="'+x+'" cy="'+z+'" r="'+r+'" fill="#547567"/>'
 shapes+='<path d="M54 78H246" stroke="#91afbd" stroke-dasharray="4 3"/><text x="63" y="72">거북선대교</text><text x="-148" y="176">↙ 돌산대교 방면</text><text x="148" y="130">오동도 인근</text>'
 for(const [i,p] of d.cars.entries()){
  const box=i<3?'M-5 -3h10v6h-10Z':'M-5 -4h10l-5 9Z'
  shapes+='<path d="'+box+'" transform="'+path(p.x,p.z)+'" fill="'+(i<3?'#ffad5e':'#81fff4')+'"/>'
 }
 for(const q of supplies23)if(!d.found.includes(q.id))shapes+='<rect x="'+q.x+'" y="'+(5+curve24(q.x))+'" width="4" height="4" fill="#fff"/>'
 if(!d.return34)for(const [k,name,p] of seaWork){
  shapes+='<g transform="'+path(p.x,p.z)+'"><circle r="5" fill="'+(d.done.includes(k)?'#5f9383':'#ffcd75')+'"/><text y="17">'+(d.done.includes(k)?'✓ ':'')+name+'</text></g>'
 }
 shapes+='<g transform="'+path(v.x,v.z)+'"><circle r="9" stroke="white" fill="#131e22"/><path d="M0 -7L5 5L0 3L-5 5Z" fill="#fff" transform="rotate('+v.yaw*180/Math.PI+')"/></g>'
 if((!d.signal32||d.signal32.photo)&&d.run24?.winch===-2&&!d.done.includes('구조'))shapes+='<path d="M-56 -8V-30" stroke="#ffa456" stroke-width="2"/><text x="-56" y="-34">인양 장치</text>'
 for(const p of stores25)shapes+='<circle transform="'+path(p.x,-9)+'" r="3.2" fill="'+(p.id===d.field25?.pin?'#ffd171':d.field25?.taken.includes(p.id)?'#80978e':'#94f5cc')+'"/>'
 for(const e of d.foes)if(!e.down&&(d.field25?.recon||Math.hypot(e.x-v.x,e.z-v.z)<20))shapes+='<path transform="'+path(e.x,e.z)+'" d="M0 -4l4 8h-8Z" fill="#ff8e7d"/>'
 if(d.rain26&&(!d.signal32||d.signal32.photo))shapes+='<path d="M-66 -8V-21H-56V-8" fill="none" stroke="#9ff6cd" stroke-width="2"/><path d="M-59 -11H-53" stroke="'+(d.rain26.closed?'#ff8665':'#ffecb2')+'" stroke-width="2"/>'
 if(canRecover27(d))shapes+='<g transform="'+path(cache27.x,cache27.z)+'"><rect x="-4" y="-4" width="8" height="8" fill="#ffa758"/><text y="16">비상함</text></g>'
 if(d.rain26?.engine)shapes+='<circle transform="'+path(d.cars[2].x,d.cars[2].z)+'" r="27" fill="#f6ce8214" stroke="#f6ce82" stroke-width="1.2" stroke-dasharray="4 3"/>'
 if(d.rain26&&d.sound24&&d.sound24.until+72>d.clock){
  const p=d.sound24
  shapes+='<circle transform="'+path(p.x,p.z)+'" r="'+p.radius+'" fill="none" stroke="#ff9f57" stroke-width="1.6" stroke-dasharray="3 2"/>'
 }
 if(d.return34&&!d.lift34)shapes+='<g transform="'+path(buoy34.x,buoy34.z)+'"><circle r="7" fill="#ffe192"/><text x="10" y="4">보급 부표</text></g>'
 const map='<svg role="img" aria-label="해안도로와 선착장, 현재 위치와 구조 목표" viewBox="-174 -51 410 244">'+shapes+'</svg>'
 const tabs='<div class="bayTabs25"><strong aria-hidden="true">'+(mapOnly?'해안 지도':d.seat<0?'가방과 무기':'정비와 적재함')+'</strong>'+b('resume','계속하기','','primary')+b(mapOnly?'bag':'map',mapOnly?(d.seat<0?'가방':'정비')+(touch?'':' · I'):'지도'+(touch?'':' · '+key31(opts,'KeyM')))+'</div>'
 if(d.return34&&mapOnly)return tabs+b('return34','도심으로 복귀',d.lift34?'연료통 2개 · 수리 키트 1개 · 탄약':'미회수 · 도심에서 재출항 가능')+'<div class="atlas25">'+map+'<p>'+mission23(d)+'</p></div>'+b('tow23','가까운 선착장으로 귀환')
 if(mapOnly)return tabs+'<div class="atlas25">'+map+'<div><b>'+mission23(d)+'</b><p>▲ 위험　● 상점　■ 보급함</p><small>가까운 위험만 표시합니다. 옥상 정찰 후 탐지 범위가 늘어납니다.</small></div></div>'+journal26(d,b,true)+'<div class="routes18">'+stores25.map(p=>b('pin25:'+p.id,d.field25?.signal===p.id+1&&!d.field25.heard?'SOS · '+p.name:p.name,d.field25?.pin===p.id?'안내 끄기':d.field25?.taken.includes(p.id)?'수색 완료':p.label)).join('')+'</div>'+b('tow23','긴급 귀환')
 const stock=Object.entries(cargoNames).map(([key,name])=>name+' '+d.items[key]).join('　')
 const ops=d.seat<0?arms24.slice(0,6).map((w,i)=>b('kit24:'+i,(i+1)+' '+w.name,(d.kit?.slot??0)===i?'장착 중':'장착')).join('')+(arms24[d.kit?.slot]?.cap?b('reload24','재장전'+(touch?'':' · '+key31(opts,'KeyE'))):''):b('fuel23','주유')+b('repair23','수리')+b('stow23','연료 보관')+b('cargo23','연료 회수')+(d.seat>=3?b('flare23','조명탄 발사'):'')
 return tabs+'<div class="routes18 loadout25">'+ops+'</div>'+journal26(d,b,false)+brief24(d,b)+inventory25(d,b,touch?'':key31(opts,'KeyS'))+'<p>'+stock+'</p>'+
 (d.seat<0?'':'<strong>'+fleet[d.seat][0]+'　적재 연료통 '+v.cargo+'개</strong>')+b('tow23','긴급 귀환','가까운 빈 선착장으로 이동')+b('pause','운항 설정')
}
export function engineUI(d,touch,opts,choice,showGoal=true){
 const action=action23(d,choice)
 const v=d.cars[d.seat]
 return {
  actionId:action[0],wait:action[0]==='wait'?action[2]:'',where:v?variantName34(v,fleet[d.seat][0]):d.run24?'야간 구조 · 체력 '+d.run24.health:'해안 구조대',
  info:d.seat===-1&&d.kit?.slot?'도보 · '+arms24[d.kit.slot].name+(d.kit.reload?' 장전 중':arms24[d.kit.slot].cap?' '+d.kit.clip[d.kit.slot]+'/'+d.kit.reserve[d.kit.slot]:''):v?(d.seat>=3?speed28(v.v):Math.round(Math.abs(v.v)*3.6))+' km/h　연료 '+Math.ceil(v.fuel)+'%　내구 '+v.hp+'%':'도보　·　구조 '+d.done.length+'/3',
  action:action[1]&&action[0]!=='slow'?(touch?'':key31(opts,'KeyS')+'　')+action[1]:'',goal:!showGoal?null:action[0]==='slow'?action[1]:mission23(d)
 }
}
export function sailingMenu(b,resume,touch,night,rain,opts,signal){
 return '<div class="sortie32">'+photo32()+'<div><small>사진 속 시장을 찾아 두 명을 구하세요.</small>'+
 (signal?b('continue32',title32+' 이어하기',signal.finish?'구조 완료 · '+signal.run24.reward+'점':'해상 임무 '+signal.done.length+'/3','primary'):'')+
 b('signal32',signal?title32+' · 다시 시작':title32,'사진 단서 · 잠입 · 육해상 구조',signal?'':'primary')+'</div></div>'+
 '<p>해안도로에서 배로 갈아타고 해상 임무 세 가지를 마친 뒤 하멜등대에 정박하세요.</p>'+
 (rain?b('continue26',rainTitle+' 이어하기',rain.finish?'구조 완료 · '+rain.run24.reward+'점':'구조 '+rain.done.length+'/3','primary'):'')+
 b('rain26',rainTitle,'시장 셔터 · 벽화 계단 · 조명탄 1개 · 별도 저장',rain?'':'primary')+
 (night?b('continue24','야간 구조 이어하기',night.finish?'구조 완료 · '+night.run24.reward+'점':'구조 '+night.done.length+'/3','primary'):'')+
 b('night24','하멜등대 야간 구조','시장 인양 장치로 두 명 구조 · 바로 출항하면 한 명',night?'':'primary')+
 (resume?b('resume23','이어하기',resume.done.length+'/3 · '+(fleet[resume.seat]?.[0]||'도보'),'primary'):'')+
 b('start23','해안도로에서 시작','경차 · SUV · 소형 화물차')+b('boat23','선착장에서 시작','어선 · 모터보트 · 구조정')+
 '<p>'+(touch?stickName41(opts,false)+'으로 이동하고 빈 화면을 밀어 시선을 돌리세요. 탑승하려면 차량이나 선박 옆에서 탑승 버튼을 누르세요. 멈춘 뒤에는 하차 또는 정박 · 하선 버튼으로 내리세요.':hint31(opts)+' · '+key31(opts,'KeyS')+' 승하차 · Space 점프 또는 제동 · Tab 무기 · '+key31(opts,'KeyE')+' 재장전')+'</p><small>본편과 따로 저장됩니다. 게임을 위해 재구성한 여수 해안입니다.</small>'+b('group20:exp','다른 임무로')
}
