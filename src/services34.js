import {tunnel35,indoors35} from './street35.js'
// Shop fronts use local metres, positive u toward the back of the shop.
// Walls, actor navigation, sight lines and the art pass share these dimensions.
export const shops34=[
 {id:0,zone:0,slice:0,side:-1,x:-10.54,z:-31.375,name:'중앙 편의점',loot:'식량과 유인기',color:'#14505a'},
 {id:1,zone:2,slice:1,side:-1,x:-97.54,z:-124,name:'여서 약국',loot:'붕대와 구급품',color:'#86372b'},
 {id:2,zone:4,slice:1,side:1,x:-136.46,z:-264.25,name:'한려 정비소',loot:'수리 키트와 연료',color:'#24476e'}
]
export const fixtures34=[[1,3.44,2.8,.54,1.67],[-1,3.44,2.8,.54,1.67]]
export function interior34(x,z,r=0){
 for(const q of shops34){
  const u=(x-q.x)*q.side,v=Math.abs(z-q.z)
  if(u< -1-r||u>5.45-r)continue
  if(v<1.63-r||u>.45+r&&v<4.18-r)return q
 }
}
// The covered market spans the whole street. Rain, footsteps and gunfire agree
// on where downtown is under a roof.
export function roof34(p){
 if(Math.abs(p.z+68)<10&&p.x< -19&&p.x> -68.2)return 'market'
 if(tunnel35(p.x,p.z)>1)return 'tunnel'
 if(p.z<-600&&indoors35(p.x,p.z))return 'school'
 return interior34(p.x,p.z)?'shop':''
}
export function sheltered34(d){
 if(!d)return false
 if(d.road33)return !!roof34(d.cars[d.seat]||d)
 return d.seat<0&&d.z< -12&&Math.abs(d.x+76)>3
}
export function harvest34(d,q){
 const a=d.road33,k=d.run24
 if(!q||d.seat!==-1||a.visited?.includes(q.id)||(d.x-q.x)*q.side<1)return ''
 if(q.id===0){k.food=Math.min(5,k.food+2);k.lure=Math.min(5,k.lure+1)}
 if(q.id===1){k.med=Math.min(5,k.med+2);k.health=Math.min(100,k.health+25)}
 if(q.id===2){d.items.repair=Math.min(100,d.items.repair+2);d.items.fuel=Math.min(100,d.items.fuel+2)}
 ;(a.visited??=[]).push(q.id)
 return q.name+' · '+q.loot+' 확보'+(a.visited.length===3?' · 세 곳 수색 완료':'')
}

export const buoy34={x:-127.9,z:39}
export const canSail34=d=>!!d?.road33&&!d.road33.map&&!d.road33.sailed&&!d.road33.evade&&d.seat===-1&&!d.air29&&!d.high29&&!d.jump25
