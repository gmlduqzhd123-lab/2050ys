import {kits35} from './street35.js'
import {tug35} from './assault35.js'
import {arms24} from './arsenal24.js'
export const condition34=(d,i=d.kit?.slot)=>d.road33?.condition?.[i]??100
export function service34(d){
 const i=d.kit?.slot
 if(!d.road33||d.seat>=0||!i||condition34(d)===100)return '정비할 무기를 선택하세요.'
 if(!d.items.repair)return '수리 키트가 없습니다.'+(!d.road33.map?' 한려 정비소를 수색하세요.':kits35.some(k=>!d.road33.found.includes(k))?' 길가의 보급함을 수색하세요.':'')
 d.items.repair--;d.road33.condition[i]=100
 return '장착 무기 정비 완료'
}
export function wear34(d,melee){
 const a=d.road33
 if(!a)return
 const i=d.kit.slot
 if(melee&&!d.shot24.points.some(q=>q.material!=='air'))return
 const parts=a.condition??=[]
 while(parts.length<d.kit.clip.length)parts.push(100)
 parts[i]=Math.max(0,parts[i]-(arms24[i].wear??(melee?5:i===2?2:4)))
 if(parts[i]<=25)d.ready+=Math.round((d.ready-d.clock)*.35)
}
export function validField34(d){
 const a=d.road33
 if(a.condition!==undefined&&(!Array.isArray(a.condition)||![6,arms24.length].includes(a.condition.length)||a.condition[0]!==100||!a.condition.every(n=>Number.isInteger(n)&&n>=0&&n<=100)))return false
 if(a.sailed!==undefined&&typeof a.sailed!=='boolean')return false
 if(a.rescue34!==undefined&&typeof a.rescue34!=='boolean')return false
 const j=a.evade
 return j===undefined||d.seat===-1&&j&&Number.isInteger(j.at)&&j.at>=0&&d.clock>=j.at&&d.clock-j.at<=10&&Number.isFinite(j.yaw)&&Math.abs(j.yaw)<=Math.PI
}
export function dodge34(d,right,forward,basis=d.yaw){
 if(d.held35)return tug35(d)
 if(!d.road33||d.seat>=0||d.air29||d.high29||d.jump25||d.road33.evade)return ''
 if(d.stamina25<24)return '숨을 고른 뒤 회피하세요.'
 if(d.kit.reload)return '장전 후 회피하세요.'
 const a=basis+(Math.hypot(right,forward)<.2?Math.PI:Math.atan2(right,forward))
 d.road33.evade={at:d.clock,yaw:Math.atan2(Math.sin(a),Math.cos(a))}
 d.stamina25-=24;d.cover25=false;d.moveX25=d.moveZ25=0
 return '회피'
}
export function evadeStep34(d,walk){
 const j=d.road33?.evade
 if(!j)return false
 const t=d.clock-j.at
 if(t>=10){delete d.road33.evade;return false}
 const stride=.172*Math.sin(Math.PI*t/10)
 // Two bounded collision checks per step. There is no invulnerability timer.
 for(let i=0;i<2;i++)walk(d,stride*Math.sin(j.yaw),-stride*Math.cos(j.yaw))
 d.moving24=true
 return true
}
