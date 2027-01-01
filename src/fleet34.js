import {where35} from './street35.js'
import {start35} from './route35.js'
import {catalog43 as rides35,kind35} from './rides35.js'
export const dispatch34=d=>!!d.road33&&!d.road33.lockedFleet&&d.seat===-1&&!d.road33.stage&&!d.air29&&!d.high29&&!d.jump25&&!d.road33.evade&&(d.road33.map?where35(d.x,d.z).s<start35+20:d.z>=-6)
export const variantName34=(car,base)=>rides35[car?.model34]?.name||base
export function assignFleet34(d,i){
 if(!dispatch34(d)||![0,1].includes(i))return false
 const v=d.cars[i]
 if(v.v||v.spin||Math.hypot(d.x-v.x,d.z-v.z)<3||v.cargo)return false
 const next=v.model34?undefined:i?'medic':'bike'
 if(d.road33.map&&d.cars.some((q,j)=>j!==i&&j<3&&kind35(q,j)===kind35({model34:next},i)))return false
 if(next)v.model34=next
 else delete v.model34
 return true
}
export function validFleet34(d){
 if(!Array.isArray(d.cars))return false
 if(d.road33?.lockedFleet!==undefined&&typeof d.road33.lockedFleet!=='boolean')return false
 // 실제 거리 길의 탈것은 rides35가 따로 살핀다.
 if(d.road33?.map)return d.cars.every(v=>!!v)
 return d.cars.every((v,i)=>v?.model34===undefined&&v?.treated34===undefined||!!d.road33&&
  (i===0&&v?.model34==='bike'&&v.cargo<=1&&v.treated34===undefined||
   i===1&&v?.model34==='medic'&&(v.treated34===undefined||v.treated34===true)))
}
export function ambulance34(d){
 const v=d.cars[d.seat]
 if(!d.road33||v?.model34!=='medic'||v.treated34)return ''
 if(Math.abs(v.v)>.42)return '제동 후 구급 장비를 사용하세요.'
 if(d.run24.health===100)return '체력이 가득 찼습니다.'
 d.run24.health=100;v.treated34=true
 return '구급차에서 응급 처치 완료'
}
