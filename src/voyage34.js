import {newCoast,prepare25,board23,docks} from './drive23.js'
import {nightShift24} from './handover24.js'
import {canSail34} from './services34.js'

// Pause the city trip inside its own save. Do not touch other harbour slots.
export function embark34(city){
 if(!canSail34(city))return
 const h=prepare25(nightShift24(newCoast(),8))
 Object.assign(h,{x:docks[0]+1.12,z:16,yaw:Math.PI*.5,return34:city,lift34:false,weather:city.weather,night:city.night})
 h.field25.auto=false
 board23(h,3,true)
 return h
}
export function disembark34(h){
 const d=h?.return34
 if(!canSail34(d))return
 if(h.lift34){
  d.road33.sailed=true
  d.items.repair=Math.min(100,d.items.repair+1)
  d.items.fuel=Math.min(100,d.items.fuel+2)
  for(const i of [2,3,5])d.kit.reserve[i]=Math.min(200,d.kit.reserve[i]+(i===2?12:5))
 }
 delete h.return34
 return d
}
