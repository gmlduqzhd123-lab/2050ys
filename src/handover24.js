import {issue24} from './arsenal24.js'
export const pickup24={x:-56,z:-24}
export const crates24=[
 ['붕대 · 식량 · 예비 탄약',{med:1,food:1}],
 ['방수 가방 · 유인기 · 수리 키트',{lure:1,bag:1,repair:1}],
 ['조명탄 · 선박 정비품 · 무전기',{flare:1,hull:1,radio:1}],
 ['발전기 부품 · 연료통 · 전지',{generator:1,fuel:1,battery:1}],
 ['구급함 · 선박 정비품',{med:2,hull:2}]
]
export function nightShift24(d,selected){
 d.weather='rain';d.night=true;d.kit=issue24(selected||8)
 d.run24={winch:-2,radio:0,med:1,lure:1,food:1,generator:0,health:100,treated:false,sent:false,reward:0}
 // A sentry in the arcade and a runner on the market approach.
 Object.assign(d.foes[0],{x:-55,z:-19})
 Object.assign(d.foes[1],{x:-65,z:-7})
 return d
}
// Active pouch holds five. Extra rolls are packed separately and refill on use.
export function packBandages(d,n){
 const a=d.run24,total=a.med+n
 a.med=Math.min(total,5)
 if(total>5)a.spareMed=(a.spareMed||0)+total-5
}
function useBandage(a){
 if(a.spareMed)a.spareMed--
 else a.med--
}
export function collect24(d,id){
 const [name,loot]=crates24[id]
 for(const [key,n] of Object.entries(loot)){
  const dest=key in d.items?d.items:d.run24
  if(key==='med')packBandages(d,n)
  else dest[key]+=n
 }
 return name+' 획득'
}
export function useSupplies24(d,cmd){
 const a=d.run24
 if(!a)return ''
 if(cmd==='lure'&&a.lure&&d.seat===-1){
  a.lure--;d.sound24={x:d.x+7*Math.sin(d.yaw),z:d.z-7*Math.cos(d.yaw),radius:19,until:d.clock+145,lure:true}
  return '유인기 작동 · 약 5초'
 }
 if(cmd==='med'&&a.med){
  if(d.passengers24&&!a.treated&&!d.finish){useBandage(a);a.treated=true;return '구조한 생존자 응급 처치 완료'}
  if(a.health<100){useBandage(a);a.health=Math.min(100,a.health+55);return '상처 치료'}
 }
 if(cmd==='food'&&a.food&&a.health<100){a.food--;a.health=Math.min(100,a.health+25);return '식량 사용 · 체력 회복'}
 if(cmd==='power'&&a.generator&&!a.power){a.generator--;a.power=true;d.lights=true;return '예비 전원 연결 · 탐조등 강화'}
 return '지금 쓸 수 있는 물자가 아닙니다.'
}
export function brief24(d,b){
 const a=d.run24
 if(!a)return ''
 const winch=a.winch===-2?'시장 하역장':a.winch===-1?'가방':a.winch<3?'차량 적재함':'갑판'
 let html='<div class="report24"><b>야간 구조　·　체력 '+a.health+'　·　구조 '+(d.passengers24||0)+'명</b><p>인양 장치　'+winch+'　/　응급 처치 '+(a.treated?'완료':'대기')+'</p>'
 html+='<small>'+(d.signal32?'':'광장에서 바로 출항하면 한 명을 구합니다. ')+'시장 아치 안쪽의 인양 장치를 챙긴 뒤 종포 부두에서 배에 실으면 두 명을 구조합니다. 승하차할 때 짐은 자동으로 옮겨집니다.</small><div class="routes18">'
 if(a.med)html+=b('aid24:med',d.passengers24&&!a.treated?'구조한 생존자 응급 처치':'붕대 사용','보유 '+a.med+(a.spareMed?' · 예비 '+a.spareMed:''))
 if(a.food&&a.health<100)html+=b('aid24:food','식량 사용','체력 +25')
 if(a.lure&&d.seat<0)html+=b('aid24:lure','유인기 던지기','보유 '+a.lure)
 if(a.generator&&!a.power)html+=b('aid24:power','예비 전원 연결')
 if(a.radio&&!a.sent&&d.seat<0)html+=b('aid24:radio','구조정 호출','종포 부두에서 무전')
 return html+'</div></div>'
}
export function debrief24(d){
 if(!d.run24)return '<p>표류자와 보급품을 하멜등대에 인계하고 감염자가 있는 폐선 수색을 마쳤습니다.</p>'
 const a=d.run24
 return '<p>구조한 생존자 '+d.passengers24+'명 인계 · '+(a.treated?'응급 처치 완료':'의료진에게 치료 요청')+'</p><p>'+(d.passengers24===2?'시장 인양 장치로 두 번째 표류자까지 구했습니다.':'다음 출동에는 시장 인양 장치로 추가 표류자를 구할 수 있습니다.')+'</p><p>구조 기록 '+a.reward+'점 · '+Math.floor(d.clock/30)+'초 · '+(a.sent?'구조정 지원':'자체 출항')+'</p>'
}
export function validShift24(d){
 const a=d.run24
 if(!a)return true
 const count=(n,m)=>Number.isInteger(n)&&n>=0&&n<=m
 return !!d.kit&&Number.isInteger(a.winch)&&count(a.winch+2,7)&&(a.winch===-2||a.winch===d.seat)&&count(a.health,100)
  &&(a.spareMed===undefined||count(a.spareMed,4)&&(!a.spareMed||a.med===5))
  &&['radio','med','lure','food','generator'].every(k=>count(a[k],5))
  &&typeof a.sent==='boolean'&&typeof a.treated==='boolean'&&(a.power==null||typeof a.power==='boolean')
  &&count(a.reward,250)&&(!d.finish?!a.reward:d.done.length===3&&a.reward===100*d.passengers24+(a.treated?25:0))
}
