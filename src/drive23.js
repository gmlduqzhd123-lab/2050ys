import {validFourth44} from './fourth44.js'
import {brakeAssist43,pavement43,reverse43,torque43,steering43,braking43,speedValid43,sweep43} from './traffic43.js'
import {validFleet34,variantName34} from './fleet34.js'
import {velocity37} from './locomotion37.js'
import {evadeStep34} from './field34.js'
import {interior34,harvest34,buoy34} from './services34.js'
import {goal33,open33,wall33,roadTick33,validRoad33,respawn33,haven33,collect33,course33,photo33,blocks33} from './route33.js'
import {far35,slide35,clearance35,grade35,blocks35,indoors35,lens35,relaxed35,inGym43,height35,wall35} from './street35.js'
import {spots35,spot35,spotLabel35,probe35,spotTick35,validSpots35} from './spots35.js'
import {weather35,settleSky35} from './mood35.js'
import {sceneAct35,useScene35,sceneTick35,settleScenes35,validScenes35} from './scenes35.js'
import {validCampus43} from './campus43.js'
import {validDispatch43} from './dispatch43.js'
import {validRadio35} from './radio35.js'
import {jamGap35,jamWall35,jamAct35,useJam35,jamTick35,jamExit35,settleJams35,validJams35,trapped35} from './jam35.js'
import {refill35,inside35} from './route35.js'
import {gateTick35,crewTick35,settleEnding35,validEnding35,cast35,away35,parkedFoes35} from './ending35.js'
import {parkedHeli43} from './airspace43.js'
import {gate43,flying43,boardAir43,leaveAir43,aircraft43,assigned43,autoPilot43,fly43,validFlight43} from './flight43.js'
import {claim43,validLots43,onLot43,nearbyLots43,lotTitle43} from './mobility43.js'
import {catalog43 as rides35,ride35,kind35,park35,aboard35,sirens35,wail35,siege35,shove35,loose35,seated35,settleRides35,validRides35,nose35,unstick35,berth35} from './rides35.js'
import {reliefAction35,useRelief35} from './relief35.js'
import {pick35,spend35,charge35,levelTick35,validLevel35} from './level35.js'
import {clear35,wild35,palm35,nudge35,contact35,swing35,swinging35,tug35,crawl35,wake35,pack35,goal35,provoke35,call35,assault35,rest35,settleAssault35,validAssault35,room35,turns35,turned35} from './assault35.js'
import {settleItems35,itemTick35,trunk35,search35,drop35,veiled35,beacon35,trunks35,crates35,box35} from './items35.js'
import {take35} from './needs35.js'
import {contact26,engagement26} from './encounter26.js'
import {supplySite25,gather25,validField25} from './scavenge25.js'
import {floor25,counters27,inCounters27,shopAt25,rubble25,stores25} from './blocks25.js'
import {pickup24,packBandages,collect24,validShift24,useSupplies24} from './handover24.js'
import {launch29,advance29,velocity29,validAir29,climb29} from './leap29.js'
import {duration28,within28,limit28} from './hoist28.js'
import {arms24,owned24,spent24,strike24,charge24,validKit24} from './arsenal24.js'
import {pumping32,load32,plaza32,reach32,cancel32} from './signal32.js'
import {canRecover27,cache27,byShutter26,shutter26,gate26,patrol26,validRain26} from './rain26.js'
import {arcade24,alley26} from './shore24.js'
// 달리기로는 이 아래까지 기력이 줄지 않는다. 회피 한 번에 24가 든다.
const reserve35=26
export const docks=[-132,-56,32,110,190]
export const towns=['이순신광장','여수수산시장','종포해양공원','하멜전시관','하멜등대']
export const roadblocks=[[-101,2,2,1.3],[-22,-6,3,1.2],[75,2,2,1.6],[145,-7,2,1]]
export const fleet=[
 ['경차',0,pavement43.mini,5,1.75,0xe6b553],['SUV',1,pavement43.suv,4.1,2.2,0x386b70],['소형 화물차',2,pavement43.truck,3.6,2.3,0xc0d0bf],
 ['소형 어선',0,10,3,3.26,0x25888a],['고속 모터보트',2,22,6,3.1,0xfcf2cb],['해양 구조정',4,15,4,3.7,0xe46228]
]
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v))
export const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export const nearestDock=p=>docks.reduce((a,x,i)=>Math.abs(p.x-x)<Math.abs(p.x-docks[a])?i:a,0)
export function station23(i){
 const sea=i>=3
 return {x:docks[fleet[i][1]]+(sea?4.1:0),z:sea?16:1,yaw:sea?Math.PI:Math.PI/2,v:0,steer:0,spin:0,tilt:0,brake:false}
}
export function newCoast(){
 return {v:1,x:docks[0]-1.3,z:3.05,yaw:Math.PI/2,seat:-1,look:0,cab:false,lights:true,clock:0,flare:0,
  cars:fleet.map((_,i)=>({...station23(i),fuel:100,hp:100,cargo:0,locked:i===1,flat:i===2})),
  items:{key:1,battery:1,fuel:2,repair:1,hull:1,flare:2,bag:0},done:[],found:[],foes:[-104,-81,-33,7,58,93,138,175].map((x,i)=>({x,z:i%2?-3:1,down:0}))}
}
export const rectHit=(x,z,r,[cx,cz,w,d])=>Math.abs(x-cx)<w+r&&Math.abs(z-cz)<d+r
export function onLand(x,z,r=.37){
 if(inCounters27(x,z,r))return false
 if(shopAt25(x,z,r)||arcade24(x,z,r)||alley26(x,z,r))return true
 if(z< -11.5&&z>=-11.98&&shopAt25(x,-12.01,r))return true
 if(rubble25.some(b=>rectHit(x,z,r,b)))return false
 if(docks.some(px=>Math.abs(x-px)<1.83-r)&&z>8&&z<20-r)return true
 return x>-151+r&&x<211-r&&z>-12+r&&z<8.9-r&&!roadblocks.some(b=>rectHit(x,z,r,b))
}
const three=[-1,0,1]
export function hull23(v,i){
 const q=rides35[v.model34],half=q?q.half:fleet[i][4],radius=q?q.radius:i>=3?1.32:1
 const dx=Math.sin(v.yaw)*(half-radius),dz=-Math.cos(v.yaw)*(half-radius)
 return (q?.steps||three).map(d=>({x:v.x+dx*d,z:v.z+dz*d,r:radius}))
}
// Only pre-25 saves can start inside newly placed debris. Relocate occupied
// points, never the whole mission. Validation uses a copy of the coordinates.
function reconcile25(d){
 const free=(p,ok)=>{
  if(ok(p.x,p.z))return
  for(let r=.25;r<6;r+=.25)for(let i=0;i<24;i++){
   const x=p.x+r*Math.sin(i*Math.PI/12),z=p.z+r*Math.cos(i*Math.PI/12)
   if(ok(x,z)){p.x=x;p.z=z;return}
  }
 }
 for(const [i,v] of d.cars.slice(0,3).entries()){
  if(hull23(v,i).some(p=>rubble25.some(b=>rectHit(p.x,p.z,p.r,b))))free(v,(x,z)=>clear23(d,i,x,z,v.yaw))
 }
 if(d.seat<0&&inCounters27(d.x,d.z))d.x=-56
 if(d.seat<0&&rubble25.some(b=>rectHit(d.x,d.z,.37,b)))free(d,(x,z)=>walkable(d,x,z))
 return d
}
export function prepare25(d){
 if(!d.field25){
  reconcile25(d)
  d.field25={taken:[],pack:{},type:1,auto:true,start:d.clock,sos:Math.floor(Math.random()*65536)}
 }
 // Saves made inside the old open aisle resume on its clear centreline.
 if(d.seat<0&&inCounters27(d.x,d.z))d.x=-56
 for(const e of d.foes)if(inCounters27(e.x,e.z))e.x=-56
 d.field25.sos??=0
 d.foes.forEach((e,i)=>e.kind25=i)
 settleAssault35(d)
 settleItems35(d)
 settleRides35(d)
 if(d.road33?.map){settleSky35(d);settleScenes35(d);settleEnding35(d);settleJams35(d,hull23)}
 d.stamina25??=100
 d.moveX25=d.moveZ25=0
 if(d.jump25){d.x=d.jump25.x;d.z=d.jump25.z;delete d.jump25}
 if(d.air29){
  if(d.high29&&d.air29.age<22){d.x=d.high29.x;d.z=d.high29.z;delete d.high29}
  delete d.air29
 }
 if(d.road33?.map)settleLate35(d)
 return d
}
export function touchesHull27(x,z,v,i,r){
 const q=rides35[v.model34],radius=q?q.radius:i>=3?1.32:1,half=(q?q.half:fleet[i][4])-radius
 if(Math.abs(x-v.x)>half+radius+r||Math.abs(z-v.z)>half+radius+r)return false
 const dx=Math.sin(v.yaw)*half,dz=-Math.cos(v.yaw)*half
 for(const j of q?.steps||three)if((x-v.x-dx*j)**2+(z-v.z-dz*j)**2<(radius+r)**2)return true
 return false
}
// 새로 놓은 바위나 방호벽 자리에 서 있던 예전 기록은 가장 가까운 빈자리로 옮긴다.
function settleLate35(d){
 const free=(q,ok)=>{
  if(ok(q.x,q.z))return
  // 바위 사이 좁은 틈보다 트인 자리를 먼저 고른다.
  for(const wide of [.8,0])for(let r=.3;r<12;r+=.3)for(let j=0;j<16;j++){const x=q.x+Math.cos(j*Math.PI/8)*r,z=q.z+Math.sin(j*Math.PI/8)*r;if(ok(x,z)&&clearance35(x,z)>=wide){q.x=x;q.z=z;return true}}
 }
 for(let i=0;i<3;i++)if(free(d.cars[i],(x,z)=>clear23(d,i,x,z,d.cars[i].yaw))&&d.high29?.id===i)delete d.high29
 // 차 위에 서 있던 사람은 그 자리에 둔다.
 if(d.seat<0&&!d.high29)free(d,(x,z)=>walkable(d,x,z))
 for(const e of d.foes)if(!e.down&&!e.cling35&&!(open33(e.x,e.z)&&jamGap35(d,e.x,e.z)>=.37)&&relaxed35(()=>open33(e.x,e.z)))free(e,(x,z)=>walkable(d,x,z))
}
function contact23(p,v,i,r){return touchesHull27(p.x,p.z,v,i,r)}
export function clear23(d,i,x,z,yaw){
 const sea=i>=3
 for(const p of hull23({x,z,yaw,model34:d.cars[i].model34},i)){
  if(sea?!onWater(p.x,p.z,p.r):d.road33?p.z< -326&&!far35(p.z)||interior34(p.x,p.z,.05)||!open33(p.x,p.z,p.r)||far35(p.z)&&(!!indoors35(p.x,p.z)||!!inGym43(p.x,p.z)||jamGap35(d,p.x,p.z)<p.r):p.z>5.45-p.r||p.z< -12+p.r||plaza32(d,p.x,p.z,p.r)||!onLand(p.x,p.z,p.r))return false
  if(!sea&&(lotAt43(d,p.x,p.z,p.r)||parkedHeli43(d,p.x,p.z,p.r)))return false
  if(d.cars.some((v,k)=>i!==k&&sea===(k>=3)&&gap(p,v)<6&&contact23(p,v,k,p.r)))return false
 }
 return true
}
export function walkable(d,x,z){
 if(d.road33)return open33(x,z)&&jamGap35(d,x,z)>=.37&&!carAt27(d,x,z)
 return !plaza32(d,x,z,.37)&&!(d.rain26?.closed&&shutter26({x,z}))&&onLand(x,z)&&!carAt27(d,x,z)
}
// 벽과, 길을 막은 것 가운데 가까운 쪽까지의 거리.
const near35=(d,x,z)=>Math.min(clearance35(x,z),jamGap35(d,x,z))
// 실제 도로는 벽이 비스듬하다. 가장 가까운 면을 따라 미끄러지며 걷는다.
function space35(d,x,z){
 let n=near35(d,x,z)
 for(const q of nearbyLots43(d,x,z))if(onLot43(d,q))for(const p of hull23(q,0))n=Math.min(n,Math.hypot(x-p.x,z-p.z)-p.r)
 for(let i=0;i<3;i++)if(Math.abs(d.cars[i].x-x)+Math.abs(d.cars[i].z-z)<9)for(const p of hull23(d.cars[i],i))n=Math.min(n,Math.hypot(x-p.x,z-p.z)-p.r)
 return n
}
export function walk23(d,dx,dz){
 if(far35(d.z)){
  const [x,z]=slide35(d.x,d.z,dx,dz,(x,z)=>walkable(d,x,z),(x,z)=>space35(d,x,z))
  d.x+=x;d.z+=z;return
 }
 if(walkable(d,d.x+dx,d.z))d.x+=dx
 if(walkable(d,d.x,d.z+dz))d.z+=dz
}
function reachable31(d,v,i){
 if(i>=0&&d.road33?.map&&!across35(d,v))return false
 const dx=v.x-d.x,dz=v.z-d.z,n=Math.ceil(Math.hypot(dx,dz)/.32)
 for(let j=1;j<n;j++){
  const x=d.x+dx*j/n,z=d.z+dz*j/n
  if(i===-2&&Math.hypot(x-v.x,z-v.z)<.75)break
  if(i>=0&&touchesHull27(x,z,v,i,.36))break
  if(d.road33?!open33(x,z,.05):plaza32(d,x,z,.05)||d.rain26?.closed&&shutter26({x,z})||roadblocks.some(b=>rectHit(x,z,.05,b))||rubble25.some(b=>rectHit(x,z,.05,b)))return false
  if(carAt27(d,x,z))return false
 }
 return true
}
function canBoard31(d,v,i){
 return gap(d,v)<(i>=3?5.4:v.model34==='bus'?4.6:3.5)&&reachable31(d,v,i)
}
export function nearVehicle(d){
 let nearest=-1,distance=Infinity
 for(const [i,v] of d.cars.entries()){
  const dist=gap(d,v)
  if(dist<distance&&canBoard31(d,v,i)){nearest=i;distance=dist}
 }
 return nearest
}
export function board23(d,i,selected=false){
 if(d.air29||d.high29||d.seat!==-1||i<0||!d.cars[i]||!canBoard31(d,d.cars[i],i)||!selected&&i!==nearVehicle(d))return ''
 const v=d.cars[i]
 for(const [flag,k,desc] of [['locked','key','자동차 열쇠'],['flat','battery','예비 배터리']]){
  if(v[flag]){
   if(!d.items[k])return desc+' 필요 · 보급함을 확인하세요.'
   d.items[k]--;v[flag]=false
  }
 }
 if(i===2&&d.rain26&&!d.rain26.engine)d.rain26.ignition=d.clock+22
 d.entry24={x:d.x,z:d.z,yaw:d.yaw,at:d.clock}
 cancel32(d)
 load32(d,i)
 if(d.run24?.winch===-1)d.run24.winch=i
 d.seat=i;d.cab=false;d.look=0;d.cover25=false;delete d.exit25;unstick35(d)
 if(wild35(d))rest35(d)
 if(d.road33)d.road33.lockedFleet=true
 return variantName34(v,fleet[i][0])+' 탑승 · '+(wild35(d)?goods35(d,v)||ride35(v,i).note:'방향키로 이동')
}
// 얇은 담장 너머로 타거나 내리지 못하게 사이를 촘촘히 살핀다.
// 차에 처음 탈 때 실려 있던 물건을 챙긴다.
function goods35(d,v){
 v.used35=true
 const box=aboard35[v.model34]
 if(!box||v.treated34)return ''
 v.treated34=true
 const got=take35(d,box[1])
 return got.length?box[0]+'에서 '+got.join(', '):''
}
function across35(a,b){const n=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.1);for(let j=1;j<n;j++)if(!open33(a.x+(b.x-a.x)*j/n,a.z+(b.z-a.z)*j/n,.05))return false;return true}
function landing23(d){
 const i=d.seat,v=d.cars[i]
 if(!v)return ''
 if(Math.abs(v.v)>.42)return '먼저 정지하세요.'
 let q
 if(i>=3){
  const x=docks[nearestDock(v)],z=clamp(v.z,10,18.9)
  if(Math.hypot(v.x-x,v.z-z)>5.36)return '선착장에 바짝 붙여 정박하세요.'
  q={x,z}
 }else{
  const map=d.road33?.map,far=map&&rides35[v.model34]?.open?Math.max(1.1,rides35[v.model34].radius+.53):2.18
  // 감염자에 둘러싸였으면 문을 밀치고 그 사이로 내린다.
  let tight
  for(const room of map?[1,.45]:[1])for(let j=0;j<16&&!q;j++){
   const a=v.yaw+Math.PI/2+j*Math.PI/8,x=v.x+far*Math.sin(a),z=v.z-far*Math.cos(a)
   if(walkable(d,x,z)&&(!map||across35(v,{x,z}))&&!d.foes.some(p=>!p.down&&!p.cling35&&gap(p,{x,z})<room)){if(map&&trapped35(d,{x,z},(x,z)=>walkable(d,x,z)))tight??={x,z};else q={x,z}}
  }
  q??=tight
 }
 if(!q)return '내릴 공간이 없습니다. 위치를 옮겨 보세요.'
 return q
}
// 멈춘 차 옆에 아직 타지 않은 탈것이 있으면 한 번에 옮겨 탄다. 안전지대에서는 내리는 것이 먼저다.
function beside35(d){
 const v=d.cars[d.seat]
 if(!wild35(d)||!v||d.seat>2||Math.abs(v.v)>.42||d.cling35||haven33(v.x,v.z))return null
 for(let i=0;i<3;i++){
  const q=d.cars[i]
  if(i===d.seat||q.used35||q.locked||q.flat||q.hp<=0||gap(v,q)>7.5)continue
  const far=ride35(v,d.seat).open?1.1:2.18;let best=null
  for(let j=0;j<16;j++){
   const a=v.yaw+j*Math.PI/8,p={x:v.x+far*Math.sin(a),z:v.z-far*Math.cos(a),yaw:v.yaw},dist=gap(p,q)
   if(best&&dist>=best.dist||!walkable(d,p.x,p.z)||!across35(v,p)||d.foes.some(e=>!e.down&&gap(e,p)<.45))continue
   if(canBoard31({...p,road33:d.road33,cars:d.cars,rain26:d.rain26},q,i))best={i,x:p.x,z:p.z,dist}
  }
  if(best)return best
 }
 return null
}
export function leave23(d,to){
 const i=d.seat,v=d.cars[i],q=to||landing23(d)
 if(!q||typeof q==='string')return q
 if(d.run24?.winch===i)d.run24.winch=-1
 d.exit25={i,at:d.clock,x:q.x,z:q.z}
 v.v=0;if(d.cling35)loose35(d,(x,z)=>walkable(d,x,z))
 if(seated35(d))v.used35=true
 d.seat=-1;d.x=q.x;d.z=q.z;d.yaw=v.yaw;d.cab=false;d.look=0
 if(wild35(d))shove35(d,(x,z)=>walkable(d,x,z))
 return i>=3?'선착장에 내렸습니다.':'차에서 내렸습니다.'
}
// metres per second squared at full brake, and radians per simulation tick.
export const handling26=[
 {dry:14.8,wet:9.1,turn:.057},{dry:13,wet:8,turn:.048},{dry:10.7,wet:6.8,turn:.041},
 {dry:5.65,wet:5.65,turn:.032},{dry:7.4,wet:7.1,turn:.039},{dry:6.2,wet:6,turn:.0305}
]
export function drift26(v,i,wet){
 if(i<3||v.z<25||Math.abs(v.v)<2||v.brake)return 0
 const swell=Math.sin(v.z*.088+v.x*.026)
 return (wet?.47:.23)*swell*clamp((v.z-25)*.06,0,1)*clamp((Math.abs(v.v)-2)/4,0,1)
}
export function drive23(d,throttle,turn,brake,wet=false){
 const i=d.seat,v=d.cars[i]
 if(!v)return ''
 // 실제 거리 길에서는 탈것마다 정해 둔 값을 쓴다. 매달린 감염자가 있으면 무거워진다.
 const q=d.road33?.map&&i<3?ride35(v,i):null,cling=q&&d.cling35
 const bike=v.model34==='bike',medic=v.model34==='medic'
 const sea=i>=3,last=v.v,base=sea?null:q||ride35(v,i)
 const top=sea?fleet[i][2]:base.top*(cling?.82:1),reverse=sea?top*.32:reverse43(base)*(cling?.82:1)
 const power=sea?fleet[i][3]:torque43(base.power,last,throttle)
 const limit=top*(wet&&!sea?.84:1)
 const mass=(q?(q.mass||1)+(cling?.3:0):medic?1.08:1)+v.cargo*.064+(d.run24?.winch===i ? (i===2?.075:.18) : 0)
 const can=v.hp>0&&(v.fuel>0||q?.fuel===0)
 if(i===2&&d.rain26?.ignition>d.clock)return throttle?'화물차 시동 중':''
 const oppose=throttle*last<0
 if(brake)v.hold=true
 else if(throttle||!last)v.hold=false
 brake=brake||v.hold
 v.brake=!!brake||oppose
 const spec=handling26[i]
 const stop=brake?(q?wet?q.wet:q.dry:wet?spec.wet+(i===1?1.74:0):spec.dry):!can?4:!throttle?(sea?1.4:2.5):0
 if(stop){
  const decel=sea||!brake?stop/mass:brakeAssist43(d,i,base,ride35,braking43(stop,last,wet)/mass)
  v.v=Math.sign(last)*Math.max(0,Math.abs(last)-decel/30)
 }
 else{
  const thrust=oppose&&!sea?braking43(power*2,last,wet):power*(oppose?2:1)
  const next=last+throttle*thrust/(30*mass)
  v.v=clamp(next,-reverse,last>limit?Math.max(limit,last-.35):limit)
 }
 // 오르막에서는 힘이 덜 붙고 내리막에서는 밀린다. 멈춰 둔 차는 구르지 않는다.
 if(!sea&&far35(v.z)&&Math.abs(v.v)>.3&&!brake)v.v=clamp(v.v-5.6*grade35(v.x,v.z,v.yaw)/30,-reverse,Math.max(limit,Math.min(last-.35,top)))
 // Heavy loads slow steering. Keep full low-speed control around the pier.
 const city=d.road33||d.return34
 const response=q?q.answer[wet?1:0]/mass:city?[.24,wet?.168:.192,.163,.063,.095,.079][i]/mass:i===1&&wet?.157:i===3&&Math.abs(v.v)<3?.056:sea?.075:.21
 v.steer+=(turn-v.steer)*response
 v.tilt+=(clamp(v.v-last,-1.95,1.95)-v.tilt)*.21
 // Compact turning circle at a crawl, weighted rudder near the berth.
 const slow=Math.max(0,1-Math.abs(v.v)/5)
 const steering=q?(q.base||1)+q.slow*slow:bike?1.17+.48*slow:i===0?1+.35*slow:i===3?1+.27*slow:i===4?1-.19*slow:1
 const grip=city?1-(sea?.06:wet?.19:.095)*Math.min(1,(v.v/top)**2):1
 const yaw=v.yaw+v.steer*(q?q.turn:spec.turn)*steering*grip*clamp(v.v/(sea?3.4:2.5),-1,1)*(sea?1:steering43(v.v))
 const x=v.x+(Math.sin(yaw)*v.v+drift26(v,i,wet))/30,z=v.z-Math.cos(yaw)*v.v/30
 const step=sea?clear23(d,i,x,z,yaw):sweep43(d,i,x,z,yaw,clear23,far35(v.z)?graze35:null)
 const free=step===true,scrape=free?null:step
 if(q)nose35(d,throttle,free||scrape,v.v)
 if(free){v.spin+=v.v/9;v.x=x;v.z=z;v.yaw=yaw}
 else if(!scrape){
  if(Math.abs(v.v)>7&&!sea)v.glass=true
  if(Math.abs(v.v)>2)v.damage25=v.v<0?'rear':Math.abs(turn)>.53?(turn>0?'right':'left'):'front'
  if(Math.abs(v.v)>2)v.hp=Math.max(0,v.hp-Math.ceil(Math.abs(v.v)*1.55))
  v.v=0;return Math.abs(last)>2?'충돌 · 내구도 '+v.hp+'%':''
 }
 v.fuel=Math.max(0,v.fuel-Math.abs(v.v)*(q?q.fuel:[.00245,.00308,.00354,.00348,.004,.0041][i]*(bike?.68:1))*(d.road33?.map?.19:1)*mass*(1+(sea&&i===4 ? .52 : .12)*(v.v/top)**2+(wet?.055:0)))
 if(!sea)for(const e of d.foes){
  if(!e.down&&!e.cling35&&Math.abs(v.v)>2&&contact23(e,v,i,.27)){
   e.down=1;v.hp=Math.max(0,v.hp-(q?.bump?.[0]??4));v.v*=q?.bump?.[1]??.71;return '감염자 충돌 · 차체 손상'
  }
 }
 if(scrape&&scrape.hit)return '긁힘 · 내구도 '+v.hp+'%'
 return !can&&throttle?'운행 불가 · 가방에서 정비하거나 긴급 귀환하세요.':''
}
// 비스듬한 벽이나 세워 둔 차를 스치면 그 자리에 서지 않고, 부딪힌 만큼만 속도와 내구도를 잃는다.
function graze35(d,i,x,z,yaw){
 const v=d.cars[i],speed=Math.abs(v.v),mx=Math.sin(yaw)*Math.sign(v.v),mz=-Math.cos(yaw)*Math.sign(v.v)
 // 세워 둔 차 옆구리에 닿은 채 끼지 않도록 다른 차까지의 거리도 벽처럼 본다.
 const others=[0,1,2].filter(k=>k!==i&&gap(v,d.cars[k])<9),near=(a,b)=>{let r=near35(d,a,b);for(const k of others)r=Math.min(r,berth35(d.cars[k],k,a,b));return r}
 let impact=0,turn=0
 for(let n=0;n<4&&!clear23(d,i,x,z,yaw);n++){
  let deep=0,best=null
  for(const p of hull23({x,z,yaw,model34:v.model34},i)){
   const short=p.r-near(p.x,p.z)
   if(short>deep){deep=short;best=p}
  }
  if(!best)return null
  const e=.05
  let nx=near(best.x+e,best.z)-near(best.x-e,best.z),nz=near(best.x,best.z+e)-near(best.x,best.z-e)
  const size=Math.hypot(nx,nz)
  if(size<1e-6)return null
  nx/=size;nz/=size
  impact=Math.max(impact,-(mx*nx+mz*nz))
  turn=Math.sign(mx*nz-mz*nx)*(v.v<0?-1:1)
  x+=nx*(deep+.012);z+=nz*(deep+.012)
 }
 if(impact>.72||Math.hypot(x-v.x,z-v.z)>speed/30+.6||!clear23(d,i,x,z,yaw))return null
 const lean=yaw+turn*Math.min(.03,impact*.05),hit=speed*impact>2.4&&!(v.graze35>d.clock-15)
 v.x=x;v.z=z;v.yaw=clear23(d,i,x,z,lean)?lean:yaw
 v.spin+=v.v/9
 if(hit){v.hp=Math.max(0,v.hp-Math.ceil(speed*impact*.7));v.damage25=turn>0?'left':'right';v.graze35=d.clock}
 v.v*=1-impact*.16
 return {hit}
}
// Never keep refreshing a hidden target's coordinates. A noise carries a
// snapshot of its origin; covering a doorway muffles it but does not erase it.
export function openSight27(d,e,p,range,vehicle){
 const count=Math.ceil(range/.27)
 for(let j=1;j<count;j++){
  const x=e.x+(p.x-e.x)*j/count,z=e.z+(p.z-e.z)*j/count
  if(vehicle&&touchesHull27(x,z,p,d.seat,.36))return true
  if(barrier27(d,x,z,1.37+(d.road33?0:floor25(x,z))-(d.cover25?.36:0)*j/count))return false
 }
 return true
}
// Keep the whole length of a fall on the same side of a wall as the feet.
function layOut28(d,e){
 const origin=e.face??0,aim=e.push25??origin
 let far=0
 for(const offset of [0,.62,-.62,1.24,-1.24,1.86,-1.86,2.48,-2.48,Math.PI]){
  const a=aim+offset,dx=Math.sin(a),dz=-Math.cos(a)
  let reach=0
  for(let j=1;j<=9;j++){
   const r=.19*j
   if(!walkable(d,e.x+dx*r,e.z+dz*r))break
   reach=r
  }
  if(reach>far){far=reach;e.fallYaw28=origin+Math.atan2(Math.sin(a-origin),Math.cos(a-origin))}
  if(reach>=1.7)break
 }
 e.fold28=1-Math.min(1,far/1.7)
}
function queued28(d,e){
 const x=Math.sin(e.face),z=-Math.cos(e.face)
 const lane=arcade24(e.x,e.z,0)||alley26(e.x,e.z,.01)
 if(!lane&&walkable(d,e.x-.86*z,e.z+.86*x)&&walkable(d,e.x+.86*z,e.z-.86*x))return false
 return d.foes.some(q=>q!==e&&!q.down&&gap(q,e)<(lane?1.29:1.04)&&
  (q.x-e.x)*x+(q.z-e.z)*z>.48&&Math.abs((q.x-e.x)*z-(q.z-e.z)*x)<.64&&Math.cos(q.face-e.face)>.45)
}
const gaitPressure32=[.22,.04,.16,.12,.31,.15,.09,.18]
// 울음을 들은 감염자는 모두 소리 난 쪽으로 모인다.
function howl23(d,e){
 e.call25=d.clock+360;d.howl25=d.clock
 for(const other of d.foes)if(!other.down&&gap(e,other)<52){
  if(!other.target)other.notice=d.clock
  other.target={x:e.x,z:e.z,until:d.clock+285}
 }
}
export function traffic23(d,easy=false){
 const v=position23(d),foot=d.seat<0,wild=wild35(d)
 const ok=(x,z)=>!haven33(x,z)&&walkable(d,x,z)
 if(wild)pack35(d,ok)
 const moving=foot?d.moving24:Math.abs(v.v)
 const ride=wild&&!foot?ride35(v,d.seat):null
 const noise=d.seat>=3?0:foot?(moving&&!pumping32(d)?8:4.5)*(wild?pick35([1,1,1.15],easy):1):ride?ride.noise[0]+moving*ride.noise[1]:6+moving*[1,1.48,1.8][d.seat]
 for(const [k,e] of d.foes.entries()){
  if(e.cling35)continue
  if(Number.isFinite(e.push25)&&d.clock-e.hit<8){
   const push=(8+e.hit-d.clock)*.018,x=e.x+Math.sin(e.push25)*push,z=e.z-Math.cos(e.push25)*push
   if((!d.road33||!haven33(x,z))&&walkable(d,x,z)){e.x=x;e.z=z}
  }
  if(e.down){
   if(e.down===1||e.down===8)layOut28(d,e)
   if(wild&&crawl35(d,e,k,easy,ok))continue
   if(wild&&e.down===1&&!e.again35)drop35(d,e,k)
   e.down=Math.min(30,e.down+1);continue
  }
  // Old coast saves put the first sentry on the left edge of a barricade.
  if(!d.road33)for(const [x,z,w,h] of roadblocks){
   if(Math.abs(e.x-x)<w+.37&&Math.abs(e.z-z)<h+.37){
    const safeX=x+(e.x<x?-1:1)*(w+.39)
    if(walkable(d,safeX,e.z))e.x=safeX
   }
  }
  e.pace=0
  const range=gap(e,v)
  if(e.hide35&&!wake35(d,e,k,range,()=>openSight27(d,e,v,range,!foot)))continue
  const heard=d.sound24?.until>d.clock?d.sound24:null
  const src=wild&&d.areas35&&!(heard&&gap(e,heard)<heard.radius)&&beacon35(d,e)||heard
  const dist=src?gap(e,src):Infinity
  if(!e.target&&range>=noise&&dist>=(src?.radius??0))continue
  const hears=src&&dist<src.radius&&(dist<src.radius*.54||openSight27(d,e,src,dist,false))
  const ambush=k===0&&d.field25&&!e.target&&range>4&&!hears
  const near=range<noise*(d.cover25?.44:1)
  const facing=e.face==null||range<3||((v.x-e.x)*Math.sin(e.face)+(e.z-v.z)*Math.cos(e.face))>-.22*range
  const sees=near&&(!d.field25||facing&&openSight27(d,e,v,range,!foot))&&!(d.areas35&&veiled35(d,e,v,range))
  if(!ambush&&(sees||hears)){
   if(!e.target)e.notice=d.clock
   if(k===5&&d.field25&&!(e.call25>d.clock)&&(!wild||call35(d,e,easy)))howl23(d,e)
   const target=hears&&src.lure?src:sees?v:src
   e.target={x:target.x,z:target.z,until:d.clock+108,listen:target===src}
  }
  else if(e.move35?.type==='call'&&call35(d,e,easy))howl23(d,e)
  if(!e.target)continue
  if(d.clock>=e.target.until){delete e.target;continue}
  const close=gap(e,e.target)<.45
  const goal=wild&&sees?goal35(d,e,range):e.target
  if(close&&e.target.scan28==null)e.target.scan28=e.face??0
  const sweeping=close&&!sees&&!hears
  const bearing=e.swing26?.angle??(sweeping?e.target.scan28+1.26*Math.sin((e.target.until-d.clock)*.105+k):Math.atan2(goal.x-e.x,e.z-goal.z))
  e.face??=bearing
  e.turn=Math.atan2(Math.sin(bearing-e.face),Math.cos(bearing-e.face))
  const busy=wild&&provoke35(d,e,k,range,sees,easy,ok)
  if(busy&&e.move35.type!=='call')continue
  if(d.clock-e.notice>=4||e.swing26)e.face+=clamp(e.turn,-.13,.13)
  if(busy)continue
  if(e.swing26&&d.clock-e.swing26.at<e.swing26.delay+15)continue
  if(d.clock-e.notice<8||close||e.stun>d.clock||range>1.13&&queued28(d,e))continue
  const rush=k===1&&d.field25?.type?Math.min(1.12,.52+Math.max(0,d.clock-e.notice-8)*.054):1
  const pressure=d.field25?1-gaitPressure32[k%8]*Math.sin((e.phase||0)+k*.7):1
  const pace=e.crawl35!==undefined?1.05+.3*Math.sin((e.phase||0)*2):(goal===e.target?1:1.3)*pressure*rush*(d.field25&&k===7?2.3+1.64*Math.sin(d.clock*.13):k===1||k===7?3.8:k===4?.94:k===2?1.34:k===3?2.54:1.86)*(e.leg?.42:1)
  // Stop at the coast quay. Downtown the plaza walls are the limit. Try both shoulders to route around vehicles and neighbours.
  let took
  for(const steer of wild?turns35(d,e):[0,.63,-.63,1.32,-1.32]){
   const a=e.face+steer*(wild||k%2?1:-1),x=e.x+Math.sin(a)*pace/30,z=e.z-Math.cos(a)*pace/30
   if((d.road33?haven33(x,z):z>8.35)||!walkable(d,x,z)||(wild?!room35(d,e,x,z):d.foes.some(q=>q!==e&&!q.down&&gap(q,{x,z})<.73)))continue
   e.x=x;e.z=z;e.pace=pace;e.phase=(e.phase||0)+pace*.132;took=steer;break
  }
  if(wild)turned35(d,e,took)
 }
}

export const islands=[[-97,80,9],[2,57,7],[153,102,15],[-50,158,17],[45,78,16.5],[254,78,18]]
export const wreck={x:106,z:89}
export const castaway={x:-112,z:53}
export const goods={x:19,z:111}
export function onWater(x,z,r){
 if(x< -161+r||x>221-r||z<9+r||z>188-r)return false
 if(docks.some(px=>Math.abs(x-px)<1.82+r&&z<20+r))return false
 if([108,193].some(x0=>[-1,1].some(sign=>Math.hypot(x-x0,z-78-sign*4.6)<r+1.54)))return false
 if(islands.some(([cx,cz,size])=>Math.hypot(x-cx,z-cz)<size+r))return false
 return Math.hypot(x-wreck.x,z-wreck.z)>r+4.3
}
export const seaWork=[['구조','표류자 구조',castaway,6],['화물','보급품 회수',goods,6],['폐선','감염자가 있는 폐선 조사',wreck,11]]
export function seaJob(d){
 if(d.seat<3)return
 return seaWork.find(([k,,p,r])=>!d.done.includes(k)&&gap(d.cars[d.seat],p)<r)
}
export function salvage23(d){
 const job=seaJob(d)
 if(!job)return ''
 const [key,label]=job,v=d.cars[d.seat]
 if(key==='구조'&&d.signal32&&d.run24.winch!==d.seat)return '두 명을 구하려면 수산시장 인양 장치가 필요합니다.'
 if(!within28(v.v))return limit28+'로 속력을 줄인 뒤 다시 시도하세요.'
 if(key==='폐선'&&!d.flare&&d.items.flare>0){d.flare=360;d.items.flare--;if(d.rain26){d.rain26.used++;d.rain26.noise++}return '조명탄 발사 · 감염자가 물러나면 다시 조사하세요.'}
 if(key==='폐선'&&!d.flare||key==='구조'&&d.run24){
  if(!d.hoist24){
   const fast=!!d.rain26&&key==='구조'&&d.flare>0
   const ticks=duration28(d,key)
   d.hoist24={key,span:ticks,left:ticks,boat:d.seat}
   if(key==='구조'&&d.rain26)d.rain26.flare=false
   if(fast){d.hoist24.fast=true;return '조명탄으로 위치 확인 · 신속 인양 중'}
   return (key==='폐선'?'3초간 조사':'구명환 투척')+' · '+limit28+' 유지'
  }
  return '작업 중 · '+limit28+' 유지'
 }
 return complete24(d,key,label)
}
function complete24(d,key,label){
 if(d.done.includes(key))return ''
 if(key==='구조'){
  d.passengers24=d.run24?.winch===d.seat?2:1;d.rescued24=d.clock
  const m=d.rain26
  if(m){
   const stairVisit=m.enter28==='stairs'||m.exit28==='stairs'||(!m.exit28&&m.stairs)
   m.route=stairVisit?'stairs':m.enter28||m.market||d.passengers24===2?'market':'direct'
  }
 }
 if(key==='화물'){d.items.fuel+=d.items.bag?2:1;d.items.hull++}
 d.done.push(key)
 if(key==='구조'&&canRecover27(d))return '구조 완료 · 비상함 위치 수신 · 지도 확인'
 return label+' 완료 · '+(d.done.length===3?'하멜등대 선착장으로 귀환하세요.':mission23(d))
}
export function tow23(d,back=0){
 cancel32(d)
 const i=d.seat
 delete d.hoist24
 // 매달린 감염자를 두고 돌아가면 기록이 남지 않으므로 먼저 떼어 낸다.
 if(d.cling35)loose35(d,(x,z)=>walkable(d,x,z))
 if(wild35(d))rest35(d)
 delete d.air29;delete d.high29
 if(d.field25){d.field25.roof=d.field25.optic=false;delete d.jump25}
 if(d.road33){respawn33(d,walkable,back);clear35(d,(x,z)=>!haven33(x,z)&&walkable(d,x,z));return}
 if(i<0){d.x=docks[nearestDock(d)];d.z=7;d.yaw=Math.PI;return}
 const v=d.cars[i]
 const starts=docks.map(x=>({x:x+(i>=3?4.1:0),z:i>=3?16:1})).sort((a,b)=>gap(a,v)-gap(b,v))
 const yaw=i>=3?Math.PI:Math.PI/2
 const q=starts.find(p=>clear23(d,i,p.x,p.z,yaw))
 if(!q)return
 Object.assign(v,q,{yaw,v:0,steer:0,tilt:0,fuel:Math.max(v.fuel,28),hp:Math.max(v.hp,35)})
 d.look=0;d.cab=false
}

export const cargoNames={key:'자동차 열쇠',battery:'예비 배터리',fuel:'연료통',repair:'차량 수리 키트',hull:'선박 수리 키트',flare:'해상 조명탄',bag:'방수 가방'}
export const supplies23=docks.map((x,i)=>({x:x+4,z:6,id:i}))
export const position23=d=>d.cars[d.seat]||d
function heading24(v,p){
 const a=Math.atan2(p.x-v.x,v.z-p.z)-v.yaw
 const dir=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(a*4/Math.PI)%8+8)%8]
 return dir+' '+Math.round(gap(v,p))+' m'
}
export function mission23(d){
 if(d.road33)return goal33(d)
 if(d.return34){
  if(d.lift34)return '인양 완료 · 지도를 열어 도심으로 복귀'
  return d.seat<3?'선착장에서 선박에 탑승하세요':'보급 부표 '+heading24(position23(d),buoy34)+' · 감속 후 인양'
 }
 const f=d.field25
 if(f?.roof)return '옥상 · 해안 정찰 중'
 if(f?.optic)return '쌍안경 · 시선 조절'
 if(d.signal32&&!d.signal32.photo)return '젖은 사진 확인 · 서쪽 세 지붕 찾기'
 if(pumping32(d))return '≈ 펌프 가동 · 발소리 감소 '+Math.ceil((240-d.clock%480)/30)+'초'
 if(d.signal32&&d.seat>=3&&d.run24.winch!==d.seat)return '시장에 정박 · 인양 장치 '+heading24(position23(d),{x:-56,z:16})
 if(d.rain26&&d.seat<0&&alley26(d.x,d.z))return '벽화 계단 · 북쪽 시장 / 남쪽 해안도로'
 if(d.rain26?.closed&&d.seat<0&&Math.abs(d.x+56)<3&&d.z< -15&&!d.finish&&d.run24.winch===-1)return '왼쪽 벽화 계단 또는 셔터 열기'
 const site=d.seat<0&&shopAt25(d.x,d.z)
 if(site&&f)return site.name+' · '+(f.taken.includes(site.id)&&site.kind!=='roof'?'수색 완료':site.label)
 const dest=stores25[f?.pin]
 if(dest&&d.seat<3)return dest.name+' '+heading24(position23(d),dest)
 if(d.hoist24)return (d.hoist24.key==='폐선'?'조명탄 없이 폐선 조사 중':'표류자 끌어올리기')+' '+Math.floor(100*(1-d.hoist24.left/d.hoist24.span))+'% · '+limit28
 const next=seaWork.find(([k])=>!d.done.includes(k))
 if(d.finish)return '구조 완료 · 자유 탐험'
 if(d.seat>=3&&canRecover27(d)&&gap(position23(d),cache27)<21)return '비상함 · 선택 '+heading24(position23(d),cache27)
 if(d.run24&&d.seat<3){
  const v=position23(d),a=d.run24
  if(d.done.length===3)return '하멜등대 선착장에 정박한 뒤 내리세요'
  if(d.done.includes('구조'))return '부두에서 다시 승선 · '+next[1]
  if(a.winch===-2){
   if(gap(v,pickup24)<15)return '아치 안 인양 장치 '+heading24(v,pickup24)
   if(d.signal32)return '세 지붕 · 시장 아치 '+heading24(v,pickup24)
   if(d.seat<0&&d.z>9)return '바로 출항 · 표류자 1명 구조'
   if(Math.abs(v.x+56)<10&&d.seat>=0)return '수산시장 · 정차 후 아치 안으로'
   return '시장 '+heading24(v,pickup24)+(d.seat<0?' · 또는 바로 출항':'')
  }
  if(Math.abs(v.x-32)<10)return d.seat<0?'종포 부두 · 가방에서 구조정 호출':'정차 후 종포 부두로'
  return '종포 선착장 '+heading24(v,{x:32,z:16})
 }
 if(d.seat<3)return towns[nearestDock(position23(d))]+' · 선착장에서 배를 타세요'
 const [,label,p]=next||['귀환','하멜등대 정박',{x:docks[4]-4.1,z:16}],v=position23(d)
 return label+'　'+heading24(v,p)
}
export function action23(d,choice){
 const action=interaction23(d,choice)
 if(choice&&!['board','lot43','hangar43','box','trunk','spot','scene','jam'].includes(action[0]))choice.reset()
 return action
}
function interaction23(d,choice){
 if(flying43(d))return ['air43',d.flight43.mode==='deck'?'하차':'가까운 곳에 착륙']
 if(d.signal32?.grip)return ['wait','','인양 장치 전달 중']
 if(d.jump25||d.air29||d.road33?.evade)return ['none','']
 if(d.high29)return ['descend29','뛰어내리기']
 if(d.field25?.roof||d.field25?.optic)return ['return25',d.field25.roof?'내려가기':'쌍안경 닫기']
 if(d.road33){
  if(d.seat>=0){
   const next=beside35(d)
   if(next)return ['swap35',variantName34(d.cars[next.i],fleet[next.i][0])+'로 갈아타기',next.i]
   const why=landing23(d)
   return typeof why==='string'?['wait','',why]:['exit',jamExit35(d)||'하차']
  }
  const shop=interior34(d.x,d.z)
  if(shop&&!d.road33.visited?.includes(shop.id)&&(d.x-shop.x)*shop.side>=1)return ['visit34',shop.name+' 수색',shop.id]
  if(!d.road33.photo&&gap(d,photo33)<2.8)return ['photo33','광장 기록 사진 보기']
  const relief=d.road33.map&&reliefAction35(d)
  if(relief)return relief
  const options=[]
  for(const [i,p] of course33(d).supplies.entries())if(!d.road33.found.includes(i)&&gap(p,d)<2.25&&reachable31(d,p,-2))options.push(['box',d.road33.map?crates35[box35(i)]+' 열기':'보급함 열기',i,p])
  const scene=sceneAct35(d),jam=jamAct35(d),spot=d.search35?-1:spot35(d)
  if(scene)options.push(scene)
  if(jam)options.push(jam)
  if(spot>=0)options.push(['spot',spotLabel35(spots35[spot]),spot,spots35[spot]])
  const trunk=d.search35||scene?.[2]==='alarm'?-1:trunk35(d)
  if(trunk>=0)options.push(['trunk','차량 수색',trunk,trunks35[trunk]])
  for(let i=0;i<3;i++)if(canBoard31(d,d.cars[i],i))options.push(['board',variantName34(d.cars[i],fleet[i][0])+' 탑승',i,d.cars[i]])
  const pad=gate43(d)
  if(pad)options.push(['hangar43',aircraft43[assigned43(d,pad)].name+' 탑승',pad.id,pad.gate])
  for(const q of nearbyLots43(d,d.x,d.z))if(onLot43(d,q)&&canBoard31(d,q,0))options.push(['lot43',lotTitle43(q),q.id,q])
  const best=choice?choice.choose(d,options):options[0]
  return best?best.slice(0,3):['none','']
 }
 if(d.signal32&&!d.signal32.photo&&d.seat===-1)return ['photo32','젖은 사진 확인']
 if(byShutter26(d))return ['shutter',(d.rain26.closed?'셔터 열기':'셔터 닫기')+(d.signal32?.pad==='gate'?' · 무소음':d.rain26.closed?'':' · 소음')]
 const store=supplySite25(d)
 if(store)return ['search25',store.kind==='roof'?'옥상 정찰':store.label+' 수색']
 if(d.seat>=0){
  const job=d.return34?null:seaJob(d)
  if(d.hoist24)return ['wait','']
  if(d.return34&&!d.lift34&&d.seat>=3&&gap(position23(d),buoy34)<6)return within28(position23(d).v)?['salvage34','보급품 인양']:['slow','제동 후 보급품을 인양하세요']
  if(canRecover27(d)&&gap(position23(d),cache27)<6)return !within28(position23(d).v)?['slow','감속 후 비상함 회수']:['cache27','비상함 회수']
  if(job)return !within28(position23(d).v)?['slow',limit28+'로 감속 · '+job[1]]:['sea',job[1]]
  if(Math.abs(d.cars[d.seat].v)>.42)return ['wait','','먼저 정지하세요.']
  const why=landing23(d)
  if(typeof why==='string')return ['wait','',why]
  return ['exit',d.seat>=3?'정박 · 하선':'하차']
 }
 if(d.run24?.winch===-2&&!d.done.includes('구조')&&gap(d,pickup24)<2.1)return ['winch','인양 장치 챙기기']
 const choices=[]
 for(const q of supplies23)if(!d.found.includes(q.id)&&gap(q,d)<2&&reachable31(d,q,-1))choices.push(['box','보급함 열기',q.id,q])
 for(let i=0;i<d.cars.length;i++){
  const v=d.cars[i]
  if(canBoard31(d,v,i))choices.push(['board',fleet[i][0]+' 탑승',i,v])
 }
 const best=choice?choice.choose(d,choices):choices[0]?.[0]==='box'?choices[0]:choices.reduce((nearest,a)=>!nearest||gap(d,a[3])<gap(d,nearest[3])?a:nearest,null)
 if(best)return best.slice(0,3)
 if(d.field25&&cover25(d)&&d.stamina25>=22)return ['vault','방호벽 넘기']
 return ['none','']
}
export function broadcast43(d){
 if(d.road33?.inside?.cast&&d.road33.cast35===undefined)cast35(d,(x,z)=>!haven33(x,z)&&walkable(d,x,z))
}
export function use23(d,choice,interact){
 if(d.held35)return tug35(d)
 const [action,,i]=action23(d,choice)
 if(action==='campus43'||action==='signal44')return ''
 if(action==='salvage34'){d.lift34=true;return '보급품 인양 · 지도에서 도심으로 복귀하세요.'}
 if(action==='hangar43')return boardAir43(d,i)
 if(action==='air43')return d.flight43.mode==='deck'?leaveAir43(d,walkable):autoPilot43(d,true)
 if(action==='lot43')return claim43(d,i,board23)
 if(action==='visit34')return harvest34(d,interior34(d.x,d.z))
 if(action==='relief35'||action==='find35'||action==='water43'){
  const sent=d.road33.inside?.cast,note=useRelief35(d,action,i)
  if(!sent&&d.road33.inside?.cast)broadcast43(d)
  return note
 }
 if(action==='photo33'){d.road33.photo=true;return '광장 사진을 경로 지도에 보관했습니다.'}
 if(d.road33&&action==='box')return collect33(d,i)
 if(action==='trunk')return search35(d,i)
 if(action==='spot')return probe35(d,i)
 if(action==='scene')return useScene35(d,i)
 if(action==='jam')return useJam35(d,i)
 if(action==='cache27'){
  d.rain26.cache=true
  d.items.fuel=Math.min(100,d.items.fuel+1)
  packBandages(d,1)
  return '비상함 회수 · 연료통과 붕대'
 }
 if(action==='photo32'){d.signal32.photo=true;return '노란 지붕 세 개 · 시장 아치를 지도에 표시했습니다.'}
 if(action==='shutter')return gate26(d)
 if(action==='search25')return gather25(d,interact)
 if(action==='return25'){d.field25.roof=d.field25.optic=false;return '탐색 재개'}
 if(action==='descend29')return jumpCoast29(d)
 if(action==='vault')return vault25(d)
 if(action==='slow')return limit28+'로 속력을 줄인 뒤 다시 시도하세요.'
 if(action==='wait')return i||''
 if(action==='winch'){
  d.run24.winch=-1;d.run24.radio=1
  d.reach24={...pickup24,start:d.clock}
  return '인양 장치와 무전기 확보 · 종포로 이동하세요'
 }
 if(action==='board'){
  if(d.signal32&&d.run24.winch===-1)return reach32(d,i)
  return board23(d,i,!!choice)
 }
 if(action==='swap35'){
  const to=beside35(d)
  if(!to)return ''
  leave23(d,to);delete d.exit25
  return board23(d,to.i,true)
 }
 if(action==='exit'){
  const boat=d.seat>=3,msg=leave23(d)
  if(boat&&d.seat<0&&d.done.length===3&&nearestDock(d)===4&&!d.finish){
   if(d.run24)d.run24.reward=d.passengers24*100+(d.run24.treated?25:0)
   d.finish=true;return '구조 성공 · 생존자와 보급품을 하멜등대에 인계했습니다.'
  }
  return msg
 }
 if(action==='sea')return d.hoist24?'작업 중 · '+limit28:salvage23(d)
 if(action==='box'){
  d.reach24={start:d.clock,x:supplies23[i].x,z:supplies23[i].z}
  if(d.kit){
   for(const [slot,n] of [[2,6],[3,2],[5,2]])d.kit.reserve[slot]=Math.min(200,d.kit.reserve[slot]+n)
  }
  d.found.push(i)
  if(d.run24)return collect24(d,i)
  d.items.fuel++;d.items.repair++;d.items.hull++
  d.items.bag=1;d.items.flare++
  return '방수 가방 · 연료 · 수리 키트 · 조명탄 획득'
 }
 return ''
}
export function supplies24(d,id){
 const a=d.run24
 if(id!=='radio'){
  const source=id==='power'?'generator':id
  const count=a?.[source],report=useSupplies24(d,id)
  if(d.rain26&&a[source]<count){
   d.rain26.used++
   if(id==='lure')d.rain26.noise++
  }
  return report
 }
 if(!a?.radio||a.sent||d.seat!==-1||Math.abs(d.x-32)>10)return '종포 부두에 내려 무전하세요.'
 if(!clear23(d,5,27.9,16,Math.PI))return '서쪽 접안 구역을 비워 주세요.'
 Object.assign(d.cars[5],{x:27.9,z:16,yaw:Math.PI,v:0})
 a.sent=true;a.radio--
 return '종포 서쪽에 구조정 도착'
}
export function item23(d,id){
 const i=d.seat,v=d.cars[i]
 if(!v||id==='cargo'&&v.cargo===0)return ''
 if(id==='stow'&&d.items.fuel&&v.cargo<(i<3&&d.road33?.map?ride35(v,i).load:v.model34==='bike'?1:i===2?5:2)){v.cargo++;d.items.fuel--;return '연료통 보관'}
 if(id==='cargo'&&d.items.fuel<100){d.items.fuel++;v.cargo--;return '연료통 회수'}
 if(id==='fuel'&&rides35[v.model34]?.power35)id='battery'
 if(id==='fuel'&&rides35[v.model34]?.fuel===0||!(d.items[id]>0))return ''
 if(['fuel','battery'].includes(id)&&v.fuel<100)v.fuel=Math.min(100,v.fuel+65)
 else if(id===(i>=3?'hull':'repair')&&v.hp<100){v.hp=Math.min(100,v.hp+65);if(v.hp===100){v.glass=false;delete v.damage25}}
 else if(id==='flare'&&i>=3&&d.flare===0)d.flare=360
 else return ''
 if(d.rain26){d.rain26.used++;if(id==='flare')d.rain26.noise++}
 d.items[id]--;return cargoNames[id]+' 사용'
}
const cover33=blocks33.filter(b=>b[5]==='barrier')
const cover35=blocks35.filter(b=>b.kind==='barrier').map(b=>[b.x,b.z,b.w,b.h,b.height,b.kind,b.yaw])
// 방호벽 기준 좌표. 실제 도로의 방호벽은 길을 따라 비스듬히 놓여 있다.
function beside([x,z,,,,,yaw=0],px,pz){
 const c=Math.cos(yaw),s=Math.sin(yaw),dx=px-x,dz=pz-z
 return {a:dx*c+dz*s,b:dz*c-dx*s,c,s}
}
export function cover25(d){
 for(const b of d.road33?.map?cover35:d.road33?cover33:roadblocks){
  const [x,z,w,h]=b
  if(Math.abs(d.x-x)>w+h+1.7||Math.abs(d.z-z)>w+h+1.7)continue
  const p=beside(b,d.x,d.z)
  if(Math.abs(p.a)<w+1.16&&Math.abs(p.b)<h+1.16)return b
 }
}
export function vault25(d){
 const b=cover25(d)
 if(d.seat>=0||!b||d.jump25||d.stamina25<22)return '낮은 방호벽 가까이에서 넘을 수 있습니다.'
 const [x,z,w,h]=b,p=beside(b,d.x,d.z),side=Math.abs(p.a)-w>Math.abs(p.b)-h
 const a=side?-Math.sign(p.a)*(w+.57):p.a,q=side?p.b:-Math.sign(p.b)*(h+.57)
 const tx=x+a*p.c-q*p.s,tz=z+a*p.s+q*p.c
 if(!walkable(d,tx,tz)||d.foes.some(e=>!e.down&&gap(e,{x:tx,z:tz})<.86))return '건너편 공간이 막혀 있습니다.'
 d.jump25={x:d.x,z:d.z,tx,tz,at:d.clock}
 d.stamina25-=22;d.cover25=false;return ''
}
// The hood, the open truck bed and the low cargo stack have a safe standing
// surface. Never permit a leap through a cab, market counter or closed shutter.
function ledge29(d,id){
 if(id===3&&d.road33)return
 if(id===3)return {tx:13,tz:6.91,h:.49}
 const v=d.cars[id]
 const kind=v&&kind35(v,id)
 if(!v||rides35[kind].open||kind==='bus'||Math.abs(v.v)>.01)return
 const z=kind==='mini'?-1.27:kind==='truck'?1.22:-1.59
 return {tx:v.x-Math.sin(v.yaw)*z,tz:v.z+Math.cos(v.yaw)*z,h:1.035}
}
function landing29(d,id,x,z){
 const top=ledge29(d,id)
 if(!top||!walkable(d,x,z))return
 const dx=top.tx-x,dz=top.tz-z
 if(Math.hypot(dx,dz)>2.31||Math.hypot(dx,dz)<.45)return
 if(id!==3){
  const v=d.cars[id]
  const along=(z-v.z)*Math.cos(v.yaw)-(x-v.x)*Math.sin(v.yaw)
  if(kind35(v,id)==='truck'?along<.41:along>-.94)return
 }
 for(let i=1;i<=12;i++){
  const px=x+dx*i/12,pz=z+dz*i/12
  if(id!==3&&!(d.road33?open33(px,pz,.24):onLand(px,pz,.24))||d.cars.some((v,k)=>k!==id&&k<3&&touchesHull27(px,pz,v,k,.32)))return
 }
 return {...top,x,z,id}
}
export function jumpCoast29(d,direction){
 if(d.held35)return tug35(d)
 if(d.road33?.evade)return ''
 if(d.seat>=0||d.air29||d.jump25||d.field25?.roof||d.field25?.optic)return ''
 if(d.high29){
  launch29(d);d.air29.down=true
  return ''
 }
 const angle=direction??d.yaw,sin=Math.sin(angle),cos=Math.cos(angle)
 const block=cover25(d)
 if(block){
  const [,,w,h]=block,p=beside(block,d.x,d.z)
  const side=Math.abs(p.a)-w>Math.abs(p.b)-h
  if((side?-Math.sign(p.a)*(sin*p.c-cos*p.s):Math.sign(p.b)*(cos*p.c+sin*p.s))>.5)return vault25(d)
 }
 if(d.stamina25<10)return '숨을 고른 뒤 점프하세요.'
 for(let id=0;id<4;id++){
  const p=landing29(d,id,d.x,d.z)
  if(!p)continue
  const dx=p.tx-d.x,dz=p.tz-d.z
  if(dx*sin-dz*cos<.77*Math.hypot(dx,dz))continue
  if(!d.foes.some(e=>!e.down&&gap(e,{x:p.tx,z:p.tz})<.8))d.high29=p
  break
 }
 if(d.field25)d.stamina25-=10
 d.cover25=false
 const stride=direction==null?0:Math.min(.17,Math.hypot(d.moveX25||0,d.moveZ25||0))
 launch29(d,sin*stride,-cos*stride)
 return ''
}
// Near a hood, ignore the car underfoot so it does not pull the camera in. Its
// far end and walls still do. Downtown has streets instead of the shoreline.
export function cameraClear29(d,x,z){
 if(walkable(d,x,z)||d.road33?.map&&far35(z)&&indoors35(x,z)&&lens35(x,z))return true
 const p=d.high29
 if(!p||Math.hypot(x-p.tx,z-p.tz)>=2.24)return false
 return p.id===3||(d.road33?open33(x,z,.13):onLand(x,z,.13))
}
// 실제 도로에서는 렌즈의 반경을 보행자의 어깨 너비와 구분한다.
// 낮은 물체는 시선보다 아래에 있을 때만 허용하고 차체와 외벽은 계속 막는다.
export function lensSpace35(d,x,z,beam){
 if(!d.road33?.map||!far35(z)||indoors35(x,z)||d.high29)return false
 const r=.16,y=Math.min(1.01,beam-height35(x,z))
 if(!(y>0)||wall35(x,z,r,y)||jamGap35(d,x,z)<r)return false
 for(let i=0;i<3;i++)if(touchesHull27(x,z,d.cars[i],i,r))return false
 return true
}
function mounted29(d,x,z){
 const p=d.high29
 if(!p)return false
 if(!d.air29&&Math.hypot(x,z)>.3)jumpCoast29(d)
 const a=d.air29
 if(a){
  const t=climb29(a).across
  d.x=p.x+(p.tx-p.x)*t;d.z=p.z+(p.tz-p.z)*t
  if(a.down&&a.age>=22)delete d.high29
 }
 d.moveX25=d.moveZ25=0
 return true
}
function foot25(d,x,z,basis){
 const k=d.jump25,a=d.run24
 if(k){
  const u=Math.min(1,(d.clock-k.at)/24)
  d.x=k.x+(k.tx-k.x)*u;d.z=k.z+(k.tz-k.z)*u
  if(u===1)delete d.jump25
  return
 }
 if(!cover25(d))d.cover25=false
 const n=Math.min(1,Math.hypot(x,z))
 // 실제 거리 길에서는 달리기만으로 회피 한 번 분량까지 쓰지 않는다. 그 아래로 떨어지면
 // 달리면서도 천천히 찬다.
 const run=n>.85&&!d.cover25
 d.stamina25=clamp(d.stamina25+(!run?.48:!wild35(d)||d.stamina25>reserve35+.06?-.052:d.stamina25<reserve35-.08?.08:0),0,100)
 const scale=(a?.winch===-1?.133:.17)*(d.cover25?.42:d.stamina25<1?(d.road33?.map?.85:.62):a?.health<32?.73:1)*(d.snare35>d.clock?.45:1)/Math.max(1,Math.hypot(x,z))
 // Blend velocity in world space so a change of view cannot rotate inertia.
 const c=Math.cos(basis),s=Math.sin(basis)
 const vx=scale*(x*c+z*s),vz=scale*(x*s-z*c)
 const route=d.road33?.map==='yeosu'
 if(route)velocity37(d,vx,vz)
 else{
  const gain=n?.36:.67
  d.moveX25+=(vx-d.moveX25)*gain
  d.moveZ25+=(vz-d.moveZ25)*gain
  if(!n&&Math.abs(d.moveX25)+Math.abs(d.moveZ25)<.0001)d.moveX25=d.moveZ25=0
 }
 const px=d.x,pz=d.z
 const stride=velocity29(d.air29,d.moveX25,d.moveZ25)
 walk23(d,...stride)
 if(route&&!d.air29){
  // 벽에 막힌 성분은 다음 틱으로 넘기지 않는다. 벽을 따라 이동하는 속도는 보존한다.
  const dx=d.x-px,dz=d.z-pz
  if(Math.abs(dx-stride[0])+Math.abs(dz-stride[1])>.001){
   d.moveX25=dx;d.moveZ25=dz
  }
  if(Math.abs(dx)+Math.abs(dz)<.0001)d.moving24=false
 }
}
// 차 안이나 두 바퀴 탈것 위에서 다친다. 방호판은 걸을 때처럼 한 번을 막는다.
function fell35(d){
 const a=d.road33
 if(a?.lessons)a.lessons.deaths=Math.min(99,a.lessons.deaths+1)
 if(a?.map)a.falls35=Math.min(999,(a.falls35||0)+1)
}
const BACK35=[45,45,90],woke35='긴급 구조 · 조금 뒤에서 다시 일어남'
function wound35(d,blow,easy){
 const a=d.run24
 if(!blow||!a||a.hurt>d.clock)return ''
 const {e,harm}=blow,v=d.cars[d.seat],plate=d.field25.pack.armor
 if(plate)d.field25.pack.armor--
 a.health=Math.max(0,a.health-(plate?Math.round(harm*7/22):d.field25.buff>d.clock?Math.round(harm*12/22):harm));a.hurt=d.clock+22
 d.incoming25=Math.atan2(e.x-v.x,v.z-e.z)
 if(a.health)return (e.cling35?Math.abs(v.v)>2.5?'매달린 감염자 · 핸들을 꺾어 떨치세요':'매달린 감염자 · 출발하거나 내려서 떨치세요':'피격 · 속도를 내세요')+' · 체력 '+a.health
 fell35(d)
 loose35(d,(x,z)=>walkable(d,x,z));tow23(d,pick35(BACK35,easy));a.health=65
 return woke35
}
export function coastTick(d,x,up,brake,wet,basis=d.yaw,easy=false){
 if(flying43(d))return fly43(d,x,up,brake?1:0)
 // 감염자 없이 걷는 길에서는 틱이 끝날 때마다 감염자를 길 밖으로 돌려보낸다.
 const out=tick35(d,x,up,brake,wet,basis,easy);away35(d);return out
}
function tick35(d,x,up,brake,wet,basis,easy){
 charge24(d)
 if(wild35(d))levelTick35(d,easy)
 d.clock++;d.flare=Math.max(0,d.flare-1)
 away35(d)
 let msg='',moved=d.seat>=0
 if(d.seat<0){
  const speed=(d.run24?.winch===-1 ? .133 : .17)/Math.max(1,Math.hypot(x,up)),yaw=basis
  d.moving24=Math.hypot(x,up)>.1
  if(d.field25?.roof||d.field25?.optic)d.moving24=false
  if(d.field25?.roof)return ''
  if(d.field25?.optic){x=up=0;d.moveX25=d.moveZ25=0}
  advance29(d)
  if(d.held35){x=up=0;d.moveX25=d.moveZ25=0;d.moving24=false}
  if(!evadeStep34(d,walk23)&&!mounted29(d,x,up)){
   if(d.field25)foot25(d,x,up,basis)
   else walk23(d,...velocity29(d.air29,(x*Math.cos(yaw)+up*Math.sin(yaw))*speed,(x*Math.sin(yaw)-up*Math.cos(yaw))*speed))
  }
  const a=d.run24
  const calm=d.road33&&haven33(d.x,d.z)||away35(d)
  let enemy=calm?null:a?engagement26(d,walkable):!d.jump25&&contact26(d),harm=22,how=''
  if(wild35(d)){
   harm=pick35([22,22,26],easy)
   // 붙잡힌 동안에는 붙잡은 감염자만 다치게 한다.
   if(d.held35)enemy=null
   const blow=calm?rest35(d):assault35(d,(x,z)=>!haven33(x,z)&&walkable(d,x,z),easy)
   if(blow&&!enemy)({e:enemy,harm,how}=blow)
  }
  if(enemy){
   if(a){
    if(!(a.hurt>d.clock)){
     d.incoming25=Math.atan2(enemy.x-d.x,d.z-enemy.z)
     // 붙잡힌 동안에는 보호구 하나로 끝까지 버틴다.
     const plate=d.field25?.pack.armor,held=how==='hold'?d.held35:null,armor=held?.guard??plate
     if(plate&&held?.guard===undefined)d.field25.pack.armor--
     if(held)held.guard=!!armor
     a.health=Math.max(0,a.health-(armor?Math.round(harm*7/22):d.field25?.buff>d.clock?Math.round(harm*12/22):harm));a.hurt=d.clock+(how==='hold'?17:39)
     msg=(how==='hold'?'붙잡힘':how==='crawl'?'발목 잡힘':'피격')+' · 체력 '+a.health+(how==='hold'?' · 공격을 연타하세요':wild35(d)?'':' · 가방에서 치료')
     if(!a.health){
      fell35(d)
      const safe=docks[d.rain26?.safe]
      if(safe!=null&&walkable(d,safe,7)){delete d.high29;delete d.air29;d.x=safe;d.z=7;d.moveX25=d.moveZ25=0}
      else tow23(d,wild35(d)?pick35(BACK35,easy):0)
      a.health=65;msg=wild35(d)?woke35:d.road33?'긴급 구조 · 최근 경유지로 복귀':'긴급 구조 · 장비를 지키고 부두로 복귀'
     }
    }
   }else{tow23(d);msg='감염자를 피해 가까운 부두로 이동했습니다.'}
  }
  if(wild35(d)){land35(d);moved=d.moving24||!!enemy;msg=spotTick35(d,moved)||itemTick35(d,moved)||msg}
 }else{
  const wild=wild35(d)
  if(d.run24&&!wild)engagement26(d,walkable)
  if(wild)rest35(d)
  msg=drive23(d,up,x,brake,wet)
  if(wild){
   const v=d.cars[d.seat],ok=(x,z)=>!haven33(x,z)&&walkable(d,x,z)
   if(haven33(v.x,v.z)){loose35(d,(x,z)=>walkable(d,x,z));for(const e of d.foes)delete e.swing26}
   else if(!away35(d))msg=wound35(d,siege35(d,ok,easy),easy)||msg
   if(d.seat>=0)msg=spotTick35(d,true)||itemTick35(d,true)||msg
  }
 }
 const quiet=away35(d)
 if(wild35(d)&&!quiet)sirens35(d)
 const grip=d.signal32?.grip
 if(grip){
  if(d.air29||d.jump25||d.high29||!canBoard31(d,d.cars[grip.i],grip.i)){
   cancel32(d);msg='적재 취소 · 장치는 가방에 있습니다.'
  }else if(d.clock-grip.start>=9){
   cancel32(d)
   msg=board23(d,grip.i,true)
   if(d.seat===grip.i)msg=fleet[d.seat][0]+' 탑승 · 인양 장치 적재'
  }
 }
 if(d.road33){
  const p=position23(d)
  if(!quiet&&!haven33(p.x,p.z))traffic23(d,easy)
  if(d.road33.map){if(!quiet)msg=sceneTick35(d,moved,(x,z)=>!haven33(x,z)&&walkable(d,x,z))||msg;msg=jamTick35(d,moved,(x,z)=>!haven33(x,z)&&walkable(d,x,z),up)||msg;if(d.jamGo35?.at===d.clock){unstick35(d);settleLate35(d)};if(!quiet)msg=gateTick35(d,(x,z)=>!haven33(x,z)&&walkable(d,x,z))||msg;if(d.seat>=0&&d.road33.rode35!==undefined&&!d.road33.arrived)d.road33.rode35+=Math.abs(d.cars[d.seat].v)/30;if(!quiet)refill35(d,walkable);park35(d,clear23);if(d.clock%15===0)weather35(d)}
  // 방 이름과 같은 틱에 겹쳐도 무전과 인사는 한 번뿐이므로 먼저 보여 준다.
  const place=roadTick33(d,easy);return d.road33.map&&crewTick35(d)||place||msg
 }
 patrol26(d,docks,walkable)
 traffic23(d)
 if(d.hoist24){
  const h=d.hoist24,job=seaJob(d)
  if(!job||h.key!==job[0]||d.seat!==h.boat||!within28(position23(d).v)){
   delete d.hoist24;return '작업 중단 · 속도를 줄여 다시 다가가세요'
  }
  if(--h.left<=0){
   if(h.key==='구조'&&d.rain26)d.rain26.flare=h.fast===true
   delete d.hoist24
   return complete24(d,job[0],job[1])
  }
 }
 return msg
}
export function validCoast(d){
 if(d&&(!validLots43(d)||!validFlight43(d)||!validCampus43(d)||!validFourth44(d)))return false
 const num=(n,l=-1e6,h=1e6)=>Number.isFinite(n)&&n>=l&&n<=h
 const list=(a,allow)=>Array.isArray(a)&&a.length===new Set(a).size&&a.every(v=>allow.includes(v))
 if(!d||!validFleet34(d)||d.road33!==undefined&&!validRoad33(d))return false
 if(d?.waveStop27!=null&&!num(d.waveStop27,0,9))return false
 if(d?.kit&&!validKit24(d.kit))return false
 if(d?.shot24&&(!Array.isArray(d.shot24.points)||d.shot24.points.length>5||!d.shot24.points.every(p=>p&&num(p.x)&&num(p.y)&&num(p.z))||!num(d.shot24.at)))return false
 if(d?.passengers24!=null&&(![1,2].includes(d.passengers24)||!num(d.rescued24,0,1e10)))return false
 if(d?.hoist24&&(d.hoist24.fast!=null&&typeof d.hoist24.fast!=='boolean'||!['구조','폐선'].includes(d.hoist24.key)||!num(d.hoist24.span,1,124)||!num(d.hoist24.left,1,d.hoist24.span)||d.hoist24.boat!==d.seat))return false
 for(const p of [d?.entry24,d?.reach24,d?.sound24])if(p&&!(num(p.x)&&num(p.z)))return false
 if(!d||d.ready!=null&&!num(d.ready,0,1e10)||d.weather!=null&&!['sun','rain'].includes(d.weather)||d.night!=null&&typeof d.night!=='boolean'||d.v!==1||!Number.isInteger(d.seat)||!num(d.seat,-1,5)||!num(d.x)||!num(d.z)||!num(d.yaw)||!num(d.look)||!num(d.clock,0,1e10)||!num(d.flare,0,360))return false
 if(!['lights','cab'].every(k=>typeof d[k]==='boolean')||d.finish!==undefined&&typeof d.finish!=='boolean')return false
 if(!list(d.done,seaWork.map(j=>j[0]))||!list(d.found,[0,1,2,3,4])||!Object.keys(cargoNames).every(k=>Number.isSafeInteger(d.items?.[k])&&num(d.items[k],0,100)))return false
 if(!Array.isArray(d.foes)||d.foes.length!==8)return false
 if(!parkedFoes35(d)&&!d.foes.every(e=>e&&num(e.down,0,30)&&(d.road33?.map?inside35(e):num(e.x,d.road33?-160:-152,212)&&num(e.z,d.road33?-317:-28,d.road33?16:20))))return false
 if(!validRain26(d))return false
 if(!Array.isArray(d.cars)||d.cars.length!==fleet.length||!d.cars.every((p,i)=>p&&num(p.x)&&num(p.z)&&num(p.yaw)&&speedValid43(p,i,i<3?ride35(p,i):null)&&num(p.spin,-1e10,1e10)&&num(p.tilt,-2,2)&&num(p.steer,-1,1)&&num(p.hp,0,100)&&num(p.fuel,0,100)&&Number.isInteger(p.cargo)&&num(p.cargo,0,5)&&(p.glass==null||typeof p.glass==='boolean')&&(p.hold==null||typeof p.hold==='boolean')&&['locked','flat','brake'].every(k=>typeof p[k]==='boolean')))return false
 if(!validField25(d))return false
 if(['marker25','moveX25','moveZ25','incoming25','howl25'].some(k=>d[k]!=null&&!num(d[k],-1e10,1e10)))return false
 if(['left25','kill25','cover25'].some(k=>d[k]!=null&&typeof d[k]!=='boolean'))return false
 if(d.exit25&&(!num(d.exit25.at,0,d.clock)||!num(d.exit25.x)||!num(d.exit25.z)||!Number.isInteger(d.exit25.i)||!num(d.exit25.i,0,5)))return false
 if(d.foes.some(({swing26:s})=>s!=null&&!(num(s.at,0,d.clock)&&num(s.angle,-Math.PI,Math.PI)&&[9,12,16].includes(s.delay))))return false
 if(d.foes.some(e=>e.push25!=null&&!num(e.push25)||e.call25!=null&&!num(e.call25,0,1e10)))return false
 if(!validShift24(d)||!validAssault35(d)||!validRides35(d)||d.road33&&(!validSpots35(d.road33,d.search35,d.clock)||!validScenes35(d)||!validEnding35(d)||!validRadio35(d.road33)||!validDispatch43(d.road33)||!validLevel35(d.road33)||!validJams35(d)))return false
 if(d.run24&&d.done.includes('구조')!==!!d.passengers24)return false
 if(d.waveYaw36!=null&&!num(d.waveYaw36,-Math.PI,Math.PI))return false
 if(d.steady24!=null&&typeof d.steady24!=='boolean')return false
 if(d.entry24&&(!num(d.entry24.at,0,d.clock)||!num(d.entry24.yaw)))return false
 if(d.reach24&&!num(d.reach24.start,0,d.clock))return false
 if(d.sound24&&(!num(d.sound24.radius,0,90)||!num(d.sound24.until,0,1e10)))return false
 if(d.foes.some(e=>['phase','face','turn','pace','notice','stun','hit','life'].some(k=>e[k]!=null&&!num(e[k],-1e10,1e10))))return false
 if(d.foes.some(e=>e.fold28!=null&&!num(e.fold28,0,1)||e.fallYaw28!=null&&!Number.isFinite(e.fallYaw28)||e.target?.scan28!=null&&!Number.isFinite(e.target.scan28)))return false
  if(d.foes.some(e=>e.target&&!(num(e.target.x)&&num(e.target.z)&&num(e.target.until,0,1e10))))return false
 if(!d.field25)d=reconcile25({...d,cars:d.cars.map(v=>({...v}))})
 if(d.jump25){
  const j=d.jump25
  if(!num(j.at,0,d.clock)||d.clock-j.at>24||!num(j.x)||!num(j.z)||!num(j.tx)||!num(j.tz)||gap({x:j.x,z:j.z},{x:j.tx,z:j.tz})>8||!walkable(d,j.x,j.z))return false
 }
 if(!validAir29(d.air29)||((d.air29||d.high29)&&(d.seat!==-1||d.jump25)))return false
 if(d.high29){
  const p=d.high29
  if(!Number.isInteger(p.id)||p.id<0||p.id>3||![p.x,p.z,p.tx,p.tz,p.h].every(Number.isFinite))return false
  const target=landing29(d,p.id,p.x,p.z)
  if(!target||target.h!==p.h||Math.hypot(target.tx-p.tx,target.tz-p.tz)>.001)return false
  const t=d.air29?climb29(d.air29).across:1
  if(Math.hypot(d.x-p.x-(p.tx-p.x)*t,d.z-p.z-(p.tz-p.z)*t)>.001)return false
 }
 if(d.field25&&d.seat<0&&inCounters27(d.x,d.z))d={...d,x:-56}
 const clear=()=>(d.seat>=0||!!d.jump25||!!d.high29||walkable(d,d.x,d.z))&&d.cars.every((p,i)=>clear23(d,i,p.x,p.z,p.yaw))
 return d.road33?.map?relaxed35(clear):clear()
}

// Cast in short steps so a parked vehicle or road barrier shields actors behind it.
function lotAt43(d,x,z,r){
 for(const q of nearbyLots43(d,x,z))if(onLot43(d,q)&&touchesHull27(x,z,q,0,r))return q
}
function carAt27(d,x,z){
 for(let i=0;i<3;i++)if(touchesHull27(x,z,d.cars[i],i,.36))return d.cars[i]
 return lotAt43(d,x,z,.36)||parkedHeli43(d,x,z,.36)
}
// Walking margins are intentionally absent from the projectile volumes.
function table28(x,z,y){
 for(const [cx,cz,w,h] of counters27){
  const dx=Math.abs(x-cx),dz=z-cz
  if(dx>w+.014||Math.abs(dz)>h+.023)continue
  if(y<=1.071||y<1.20&&dx<.70&&Math.abs(dz-.241)<.262)return 'metal'
  if(Math.abs(dx-w+.04)<.05&&Math.abs(dz+h*.71)<.05&&y<2.9)return 'metal'
 }
 return false
}
function body28(d,x,z,y){
 if(y<2.24&&parkedHeli43(d,x,z,0))return 'metal'
 const parked=lotAt43(d,x,z,0)
 if(parked&&y<(parked.spec.open?1.09:1.3))return y>1&&!parked.spec.open?'glass':'metal'
 for(let i=0;i<3;i++){
  const v=d.cars[i],dx=x-v.x,dz=z-v.z
  if(Math.abs(dx)>3||Math.abs(dz)>3)continue
  const c=Math.cos(v.yaw),s=Math.sin(v.yaw),u=Math.abs(dx*c+dz*s),l=dz*c-dx*s
  const kind=kind35(v,i),q=rides35[kind],truck=kind==='truck'
  if(q.open){
   if(u<Math.min(.39,q.radius)&&Math.abs(l)<q.half-.06&&y<(kind==='kick'?.24:1.18))return 'metal'
   continue
  }
  if(kind==='bus'){
   if(u>1.12||Math.abs(l)>q.half||y>2.62)continue
   return y>1.1&&y<2.2&&Math.abs(l)<q.half-.3?'glass':'metal'
  }
  if(u>(kind==='mini'?.86:.974)||Math.abs(l)>q.half)continue
  if(v.model34==='medic'&&l>.34&&y<2.26)return 'metal'
  if(y<=1.03)return 'metal'
  const roof=kind==='mini'?1.55:q.roof||1.86
  if(y<=roof+.06&&l>=(truck?-1.96:-.64)&&l<=(truck?-.34:q.half-.34))return y<roof-.08?'glass':'metal'
  if(truck&&y<1.25&&l>-.34&&u>.88)return 'metal'
 }
 return false
}
export function barrier27(d,x,z,y){
 if(d.road33)return (y!==undefined&&body28(d,x,z,y))||wall33(x,z,0,y)||jamWall35(d,x,z,y)
 if(plaza32(d,x,z,0)&&(y==null||y<=3.4))return 'wood'
 if(y!==undefined){
  if(d.rain26?.closed&&shutter26({x,z}))return 'metal'
  const car=body28(d,x,z,y)
  if(car)return car
  if(inCounters27(x,z,.4))return table28(x,z,y)
  if(z>9&&z<20&&y<=0&&docks.some(px=>Math.abs(x-px)<1.81))return 'wood'
  if(z>=-11.6){
   for(const b of roadblocks)if(rectHit(x,z,.38,b))return rectHit(x,z,0,b)&&y<=.96?'stone':false
   for(let i=0;i<rubble25.length;i++){
    const b=rubble25[i]
    if(rectHit(x,z,.38,b))return rectHit(x,z,0,b)&&y<=([1,4,6].includes(i)?1.65:i===3?.49:1.05)?'stone':false
   }
  }
  if(onLand(x,z,0))return false
  if(z< -11.6)return Math.abs(Math.abs(x+56)-2.84)<.54||z> -12.6?'glass':'stone'
  return z>8.7?'water':'metal'
 }
 if(d.rain26?.closed&&shutter26({x,z})||carAt27(d,x,z))return 'metal'
 if(onLand(x,z))return false
 if(inCounters27(x,z))return 'metal'
 if(z< -12&&z> -26.85&&Math.abs(Math.abs(x+56)-2.84)<.54)return 'glass'
 if(z< -11.6&&z> -12.6&&Math.abs(((x+501)%10)-5)>1.9)return 'glass'
 if(z< -11.6||roadblocks.some(b=>rectHit(x,z,.37,b))||rubble25.some(b=>rectHit(x,z,.37,b)))return 'stone'
 return z>8.7?'water':'metal'
}
// 휘두르던 둔기가 닿는 틱에 피해를 준다. 결과는 note에 남겨 화면과 소리에 쓴다.
function land35(d){
 const id=arms24[d.kit?.slot]?.id
 if(!swinging35(d,id))return
 const w=d.swing35
 w.note=strike24(d,w.pitch,(x,z,y)=>barrier27(d,x,z,y),w.help,w.yaw36)
 d.ready-=contact35[w.id]
}
// 탄약이 다 떨어진 총으로 공격하면 빈 총 대신 장갑을, 장갑 충전도 비었으면 근접 무기를 꺼낸다.
export function swap35(d,easy=false){
 if(!wild35(d)||!spent24(d)||d.held35||d.seat!==-1||d.road33.evade||d.jump25||d.air29||d.field25?.optic||d.field25?.roof||d.ready>d.clock||haven33(d.x,d.z))return ''
 const k=d.kit,gun=arms24[k.slot].name,slot=charge35(d,easy)===0?owned24(d).find(i=>i&&!arms24[i].cap)??0:0
 k.slot=slot;k.reload=0
 return gun+' 탄약 없음 · '+arms24[slot].name+' 사용'
}
// 장갑도 실제 충돌과 조준 보조가 동일한 차체와 장애물 판정을 사용한다.
export function pulseRay36(d,yaw){
 const sx=Math.sin(yaw),cz=Math.cos(yaw)
 for(let i=1;i<=90;i++){
  const x=d.x+sx*i*.1,z=d.z-cz*i*.1
  const car=carAt27(d,x,z)
  if(car)return {r:i*.1,car,material:'metal'}
  const material=barrier27(d,x,z)
  if(material)return {r:i*.1,material}
  const e=d.foes.find(q=>!q.down&&Math.hypot(q.x-x,q.z-z)<.48+i*.003)
  if(e)return {r:i*.1,e}
 }
}
export function wave23(d,pitch=0,help=0,easy=false,sight=null){
 if(d.held35)return tug35(d)
 if(seated35(d))return wail35(d)
 if(d.road33?.evade)return ''
 if(d.road33&&haven33(d.x,d.z))return course33(d).safe
 if(d.seat!==-1||d.field25?.roof||d.field25?.optic||d.jump25||d.air29||d.ready>d.clock)return ''
 const tracking=sight?.e&&!sight.e.down&&!sight.e.hide35&&sight.slot===(d.kit?.slot||0)
 const aimYaw=tracking?sight.yaw:undefined
 if(tracking)pitch=sight.pitch
 if(d.kit?.slot){
  const w=arms24[d.kit.slot]
  if(wild35(d)&&!w.cap){swing35(d,w.id,pitch,help,w.delay,aimYaw);return ''}
  // 직접 조준한 경우 예전의 근거리 자동 숙이기가 탄도를 바꾸지 않는다.
  return strike24(d,pitch,(x,z,y)=>barrier27(d,x,z,y),help,sight?.manual||sight?.blocked?d.yaw:aimYaw)
 }
 if(tracking)d.waveYaw36=aimYaw
 else delete d.waveYaw36
 const yaw=aimYaw??d.yaw
 if(wild35(d)&&!spend35(d,easy))return nudge35(d,(x,z)=>!barrier27(d,x,z),yaw)
 d.ready=d.clock+17;delete d.waveStop27
 d.sound24={x:d.x,z:d.z,until:d.clock+15,radius:12}
 const lane=pulseRay36(d,yaw)
 if(!lane)return ''
 d.waveStop27=lane.r
 const {car:v,e}=lane
 if(v&&!d.cars.includes(v))return '파동 차단 · 정차 중인 탈것'
 if(v){v.hp=Math.max(0,v.hp-3);v.glass=true;return '충돌로 차량 유리가 손상됐습니다.'}
 if(!e)return '파동 차단 · 장애물'
 if(wild35(d)&&easy!==true)return palm35(d,e,d.foes.indexOf(e),yaw)
 if(wild35(d)){e.hit=d.clock;e.zone='chest';e.push25=yaw}
 e.down=1;return '파동 장갑 · 감염자 처치'
}
