import {wear34} from './field34.js'
import {zone32,shell32} from './hit32.js'
import {floor25} from './blocks25.js'
import {open35} from './assault35.js'
export const arms24=[
 {name:'파동 장갑',id:0},
 {name:'쇠파이프',id:4,range:2.21,noise:5,delay:17},
 {name:'권총',id:8,range:23,noise:22,delay:9,cap:9,load:36},
 {name:'산탄총',id:9,range:14,noise:35,delay:25,cap:5,load:49},
 {name:'소방도끼',id:13,range:2.46,noise:9,delay:32},
 {name:'사냥용 소총',id:16,range:39,noise:36,delay:31,cap:5,load:56}]
export function issue24(selected=0){
 return {slot:Math.max(0,arms24.findIndex(q=>q.id===selected)),clip:[0,0,9,5,0,5],reserve:[0,0,18,5,0,5],reload:0}
}
export function ready24(d,id){
 if(d.seat>=0||!arms24[id])return ''
 d.kit??=issue24()
 d.kit.slot=id;d.kit.reload=0
 return arms24[id].name+' 장착'
}
export function reload24(d){
 const k=d.kit,w=arms24[k?.slot]
 if(d.seat>=0||!w?.cap||k.reload||k.clip[k.slot]>=w.cap)return ''
 if(!k.reserve[k.slot])return '예비 탄약 없음 · 보급함을 찾으세요'
 k.reload=w.load;return w.name+' 재장전'
}
export function charge24(d){
 const k=d.kit
 if(!k?.reload)return
 if(d.seat>=0){k.reload=0;return}
 --k.reload
 if(k.slot===3){
  if(shell32(k.reload,arms24[3].load,arms24[3].cap)&&k.reserve[3]&&k.clip[3]<arms24[3].cap){
   k.clip[3]++;k.reserve[3]--
  }
  if(!k.reserve[3]||k.clip[3]===arms24[3].cap)k.reload=0
  return
 }
 if(k.reload===0){
  const i=k.slot,n=Math.min(k.reserve[i],arms24[i].cap-k.clip[i])
  k.reserve[i]-=n;k.clip[i]+=n
 }
}
export function validKit24(k){
 return Number.isInteger(k?.slot)&&!!arms24[k.slot]&&Number.isInteger(k.reload)&&k.reload>=0&&k.reload<=(arms24[k.slot].load||0)
 &&[k.clip,k.reserve].every((a,i)=>Array.isArray(a)&&a.length===arms24.length&&a.every((n,j)=>Number.isInteger(n)&&n>=0&&n<=(i?200:arms24[j].cap||0)))
}
// Shared by the crosshair and the actual shot. Distances use flat road
// coordinates, height uses the same stair profile as the actor rig.
export const muzzleHeight28=(d,pitch,r=.48)=>1.27+(d.high29?.h||0)+(d.road33?0:floor25(d.x,d.z))-(d.cover25?.36:0)+Math.tan(pitch)*r
export function ray27(d,pitch,yaw,limit,obstacle,help=0,melee=false){
 const sx=Math.sin(yaw),cz=Math.cos(yaw),slope=Math.tan(pitch)
 const eye=1.27+(d.high29?.h||0)+(d.road33?0:floor25(d.x,d.z))-(d.cover25?.36:0)
 for(let r=.18;r<limit;r+=.09){
  const x=d.x+r*sx,z=d.z-r*cz,y=eye+slope*r
  const surface=obstacle?.(x,z,y)
  const floor=d.road33?0:floor25(x,z)
  if(surface||y<floor)return {r,x,z,y:Math.max(floor+.02,y),material:typeof surface==='string'?surface:surface?'metal':'stone'}
  const rad=.63+Math.min(.25,r*.02)
  let e=null,nearest=rad*rad,rel=0,zone
  for(const q of d.foes){
   if(q.down)continue
   const dx=q.x-x,dz=q.z-z,dist=dx*dx+dz*dz
   if(dist>=nearest)continue
   const h=y-(d.road33?0:floor25(q.x,q.z))
   const part=zone32(q,x,z,h,yaw,r,help,melee)
   if(!part)continue
   if(help&&dist>.066&&obstacle?.((x+q.x)*.5,(z+q.z)*.5,y))continue
   nearest=dist;e=q;rel=h;zone=part
  }
  if(e)return {r,x,y,z,e,rel,zone}
  if(r+.09>=limit)return {r,x,y,z,miss:true}
 }
}
export function range26(d,pitch,obstacle,help=0){
 const w=arms24[d.kit?.slot]
 if(!w?.cap)return 1.8
 const p=ray27(d,pitch,d.yaw,w.range,obstacle,help)
 return p.miss?8:p.r
}
export function strike24(d,pitch,obstruction,help=0){
 const k=d.kit,w=arms24[k.slot],melee=!w.cap
 if(k.reload&&!(w.id===9&&k.clip[k.slot]))return '재장전 중'
 if(!melee&&!k.clip[k.slot])return reload24(d)
 if(!melee&&obstruction(d.x+Math.sin(d.yaw)*.48,d.z-Math.cos(d.yaw)*.48,muzzleHeight28(d,pitch)))return '총구 앞 장애물'
 if(!melee){k.reload=0;k.clip[k.slot]--}
 if(d.rain26&&!melee)d.rain26.noise++
 d.ready=d.clock+w.delay
 d.sound24={x:d.x,z:d.z,until:d.clock+18,radius:w.noise}
 const shot=d.shot24={at:d.clock,id:w.id,points:[]}
 let result=''
 const seen=new Set()
 // Sample the whole spread at the same instant. Dropping a target on
 // the first pellet must not open a path for the other four pellets.
 const offsets=w.id===9?[-.126,-.067,0,.067,.126]:melee?[0,.28,-.28]:[0]
 const spread=w.id===9?offsets.map(a=>ray27(d,pitch,d.yaw+a,w.range,obstruction,help)):null
 for(const [n,offset] of offsets.entries()){
  const yaw=d.yaw+offset
  const ray=spread?spread[n]:ray27(d,pitch,yaw,w.range,obstruction,help,melee)
  const {x,y,z,e,zone,material}=ray
  if(material){
   shot.points.push({x,y,z,material});shot.material=material
   if(melee){
    d.sound24.radius=17
    if(w.id===4&&material==='metal'){
     d.sound24={x,z,until:d.clock+42,radius:19,lure:true}
     result='금속 충격 · 울린 곳으로 감염자 유인'
    }else result=material==='metal'?'금속 충격 · 소음 발생':'충격 · 소음 발생'
   }
  }else if(e){
    const guarded=e.kind25===2&&zone==='chest'&&Math.cos((e.face??yaw+Math.PI)-yaw)<-.32
    shot.points.push({x,y,z,material:guarded?'metal':'body'})
    // Preserve one damage event per target, favouring the sighted pellet.
    if(seen.has(e)||(spread&&n!==2&&spread[2].e===e))continue
    seen.add(e)
    e.zone=zone;e.hit=d.clock;e.stun=d.clock+(w.id===9?19:w.id===13?16:11)
    if(zone==='arm')e.arm=true
    if(zone==='leg')e.leg=true
    e.life=(e.life??(d.foes.indexOf(e)===2?4:3))-(zone==='head'||[9,13,16].includes(w.id)?4:zone==='leg'||zone==='arm'?1:2)*(open35(d,e)?2:1)
    if(guarded){e.life+=w.id===9||w.id===16||w.id===13?3:1;shot.material='metal'}
    e.push25=yaw
    if(e.life<=0)e.down=1
    if(guarded&&!e.down)result='방호판 명중 · 충격 흡수'
    else if(!result.includes('처치'))result=e.down?'감염자 처치':zone==='leg'?'다리 부상 · 감속':zone==='arm'?'팔 부상 · 공격 약화':'명중 · 휘청거림'
  }else shot.points.push({x,y,z,material:'air'})
  if(melee&&result)break
 }
 const primary=shot.points.find(p=>p.material==='metal')||shot.points.find(p=>p.material!=='body'&&p.material!=='air')
 if(primary)shot.material=primary.material
 wear34(d,melee)
 return result||w.name+(melee?' 휘두르기':' 발사')
}
