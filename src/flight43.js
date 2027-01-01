import {take35,tell35} from './needs35.js'
import {pads43,closestPad43,range43,area43,ceiling43,safeFloor43,wrap43} from './airspace43.js'

// 좌표는 지상과 같은 m 단위다. 지상 저장 지점은 실제로 내렸을 때만 이동한다.
export const aircraft43=[
 {name:'해양 구조 헬기',call:'구조 01',paint:0xe8642f,stripe:0xfdf1cf,speed:48,lift:13,turn:1.35,burn:.274,role:'새 착륙장에 구조 장비 전달 · 구급품 보충'},
 {name:'해안 순찰 헬기',call:'순찰 02',paint:0x275382,stripe:0xe5ebdf,speed:56,lift:16,turn:1.62,burn:.338,role:'고속 순찰 · 탐조등과 감염자 탐지'},
 {name:'섬 연결 헬기',call:'민간 03',paint:0x259583,stripe:0xf3c968,speed:43,lift:11,turn:1.15,burn:.197,role:'안정적인 선회 · 연료 절약'}
]
const clamp=(n,l,h)=>Math.max(l,Math.min(h,n))
const delta=(n,goal,rate)=>n+clamp(goal-n,-rate/30,rate/30)
const tick=1/30
const docked=(f,p,yaw=p.yaw)=>Object.assign(f,{pad:p.id,mode:'deck',x:p.x,z:p.z,y:p.y,yaw,vx:0,vz:0,vy:0,turn:0,goal:(p.id+1)%pads43.length,cruise:0,hover:0,alert:0})
export const flying43=d=>!!d?.flight43?.active
export const airSpeed43=f=>Math.hypot(f.vx,f.vz)
export const auto43=f=>f.mode==='assist'||f.mode==='reserve'
export function gate43(d){
 if(!d.road33?.lots43||d.seat!==-1||flying43(d)||d.held35||d.search35||d.road33.evade||d.air29||d.high29||d.jump25||d.field25?.roof||d.field25?.optic)return null
 for(const q of pads43)if(range43(d,q.high?q.gate:q)<(q.high?3.5:5.7))return q
 return null
}
export const assigned43=(d,q)=>d.flight43?.pad===q.id?d.flight43.kind:q.kind
export function boardAir43(d,id){
 const q=gate43(d)
 if(!q||id!==q.id)return ''
 const kind=assigned43(d,q)
 const f=d.flight43??={v:1,dist:0,legs:0,sent:[],tanks:aircraft43.map(()=>({hp:100,fuel:100}))}
 docked(f,q)
 Object.assign(f,{active:true,kind,cam:false,rpm:0,pan:0})
 d.cover25=false;d.moving24=false;d.moveX25=d.moveZ25=0;d.look=0
 d.road33.lockedFleet=true
 return aircraft43[kind].name+' 탑승 · 상승하거나 자동 운항을 선택하세요.'
}
function departurePoint43(d,p,walk){
 // 실제로 걸을 수 있는 출입 지점만 사용한다. 차와 적이 자리를 차지하면 옆을 탐색한다.
 for(const r of p.high?[0,1.7,2.9,4.2,5.4,7]:[3.8,5.1,7]){
  for(let i=0;i<16;i++){
   const a=p.yaw+Math.PI*.5+i*Math.PI/8,point=p.high?p.gate:p,x=point.x+r*Math.sin(a),z=point.z-r*Math.cos(a)
   if(walk(d,x,z)&&!d.foes.some(e=>!e.down&&Math.hypot(x-e.x,z-e.z)<1.55))return {x,z}
  }
 }
}
export function leaveAir43(d,walk){
 const f=d.flight43
 if(!f?.active||f.mode!=='deck')return '착륙한 뒤에만 내릴 수 있습니다.'
 const q=pads43[f.pad],p=departurePoint43(d,q,walk)
 if(!p)return '착륙장 출구가 막혔습니다. 다른 착륙장을 선택하세요.'
 Object.assign(d,p,{yaw:q.yaw,look:0,cab:false})
 f.active=false;f.rpm=0;f.cam=false;f.pan=0
 return q.name+' 하차 · 지상 경로를 따라가세요.'
}
export function serviceAir43(d,id,n){
 const f=d.flight43
 if(!f?.active)return ''
 if(id==='goal'){
  if(!pads43[n]||!Number.isInteger(n)||f.mode==='reserve')return ''
  f.goal=n
  if(auto43(f))f.cruise=ceilingFor(f,pads43[n])
  return pads43[n].name+' 착륙장을 목적지로 설정했습니다.'
 }
 if(f.mode!=='deck')return '착륙 후 이용할 수 있습니다.'
 if(id==='kind'&&Number.isInteger(n)&&aircraft43[n]){
  f.kind=n;f.rpm=0
  return aircraft43[n].name+'로 변경했습니다.'
 }
 const tank=f.tanks[f.kind],field=id==='fuel'?'fuel':'hp'
 if(!['fuel','repair'].includes(id))return ''
 if(tank[field]>=100)return '이미 가득 찼습니다.'
 if(!d.items[id])return (id==='fuel'?'연료통':'차량 수리 키트')+'가 없습니다.'
 d.items[id]--
 tank[field]=Math.min(100,tank[field]+(field==='fuel'?54:65))
 return field==='fuel'?'연료를 보충했습니다.':'헬기를 수리했습니다.'
}
function ceilingFor(f,q){
 const gap=range43(f,q),steps=Math.ceil(gap/9)
 let high=Math.max(f.y,q.y)
 for(let i=0;i<steps;i++)high=Math.max(high,safeFloor43(f.x+(q.x-f.x)*i/steps,f.z+(q.z-f.z)*i/steps))
 return Math.min(ceiling43,Math.max(f.y,Math.min(188,high+(gap<240?22:37))))
}
function assist(f,q,emergency){
 f.goal=q.id;f.cruise=ceilingFor(f,q);f.hover=0
 f.mode=emergency?'reserve':'assist'
}
export function autoPilot43(d,near=false){
 const f=d.flight43
 if(!f?.active)return ''
 if(f.mode==='reserve')return '비상 착륙 중입니다.'
 if(auto43(f)&&!near){f.mode='fly';f.hover=0;return '수동 비행으로 전환했습니다.'}
 const q=near?closestPad43(f):pads43[f.goal]
 if(f.mode==='deck'&&q.id===f.pad)return '지도에서 다른 착륙장을 선택하세요.'
 assist(f,q,false)
 return q.name+' 자동 운항 · 이동 조작으로 해제'
}
function land(d,q){
 const f=d.flight43,tank=f.tanks[f.kind],arrived=f.pad!==q.id,forced=f.mode==='reserve'
 const hard=f.vy< -6
 if(hard)tank.hp=Math.max(1,tank.hp-13)
 if(arrived)f.legs++
 // 착륙할 때 마지막 기수 방향과 시점을 유지한다.
 docked(f,q,f.yaw)
 if(forced){
  tank.fuel=Math.max(tank.fuel,16);tank.hp=Math.max(tank.hp,32)
  return q.name+' 비상 착륙 · 예비 연료와 응급 정비 지원'
 }
 if(arrived&&f.kind===0&&!f.sent.includes(q.id)){
  f.sent.push(q.id)
  const reward=d.field25?.pack?tell35(take35(d,{aid:1})):''
  return q.name+' 구조 장비 전달'+(reward?' · '+reward:'')
 }
 return q.name+' 착륙'+(hard?' · 강한 충격으로 기체 손상':'')
}
export function fly43(d,side=0,push=0,lift=0,turn=0){
 const f=d.flight43
 if(!f?.active)return ''
 d.clock++
 if(f.alert>0)f.alert--
 const spec=aircraft43[f.kind],tank=f.tanks[f.kind],rain=d.weather==='rain'
 const input=Math.hypot(side,push),active=input>.14||Math.abs(turn)>.2||lift!==0
 let message=''
 if(f.mode==='assist'&&active){f.mode='fly';f.hover=0;message='자동 운항 해제'}
 if(f.mode==='deck'&&(lift>0||input>.25)){
  f.mode='fly';f.hover=f.y+14
 }
 const deck=f.mode==='deck'
 f.rpm=delta(f.rpm,deck?.29:1,deck?.53:.74)
 if(deck)return ''
 if(f.mode!=='reserve'&&(tank.fuel<=2||tank.hp<=9)){
  assist(f,closestPad43(f),true)
  message='비상 귀환 · 가장 가까운 착륙장으로 이동합니다.'
 }
 if(f.rpm<.72)return message
 const automatic=auto43(f),pad=pads43[f.goal],near=closestPad43(f)
 const max=spec.speed*(rain?.89:1)*(.68+.32*tank.hp/100),gap=range43(f,pad)
 let vx=0,vy=0,vz=0,spin=0
 if(automatic){
  const a=Math.atan2(pad.x-f.x,f.z-pad.z),angle=wrap43(a-f.yaw)
  spin=gap<1?0:clamp(angle*2,-spec.turn,spec.turn)
  // 먼저 상승하고 순항한다. 고도 유지와 감속이 끝나야 착륙장으로 내려간다.
  const descend=gap<1.1&&airSpeed43(f)<1.8
  const target=descend?pad.y:f.cruise
  vy=clamp((target-f.y)*1.32,-Math.min(12,Math.max(.9,(f.y-pad.y)*.92)),spec.lift)
  if(descend)vy=Math.min(vy,-.24)
  const speed=f.y<f.cruise-3&&gap>1.3?0:Math.min(max,Math.sqrt(gap*21),gap*1.22)
  vx=Math.sin(a)*speed;vz=-Math.cos(a)*speed
 }else{
  spin=turn*spec.turn
  const s=Math.sin(f.yaw),c=Math.cos(f.yaw),k=max/Math.max(1,input)
  if(f.y>safeFloor43(f.x,f.z)+2){
   vx=(s*push+c*side*.73)*k;vz=(-c*push+s*side*.73)*k
  }
  if(lift<0||f.y>=f.hover)f.hover=0
  vy=lift>0?spec.lift:lift<0?-spec.lift*.78:f.hover?Math.min(spec.lift,Math.max(1,f.hover-f.y)):0
  if(lift<0&&range43(f,near)<7&&f.y-near.y<5)vy=Math.max(vy,-2.1)
 }
 f.turn=delta(f.turn,spin,3.45)
 f.yaw=wrap43(f.yaw+f.turn*tick)
 const acc=automatic?17:rain?10.2:13.7
 f.vx=delta(f.vx,vx,acc);f.vz=delta(f.vz,vz,acc);f.vy=delta(f.vy,vy,14)
 const [l,r,n,s]=area43
 const x=clamp(f.x+f.vx*tick,l,r),z=clamp(f.z+f.vz*tick,n,s)
 const next=Math.min(ceiling43,f.y+f.vy*tick)
 let floor=safeFloor43(f.x,f.z)
 const ahead=safeFloor43(x,z),impact=airSpeed43(f)
 if(ahead>Math.max(next,f.y)+.05||x===l||x===r||z===n||z===s){
  if(!f.alert&&impact>7)tank.hp=Math.max(1,tank.hp-Math.ceil(impact*.46))
  if(!f.alert)message=x===l||x===r||z===n||z===s?'비행 구역 끝입니다. 방향을 바꾸세요.':'장애물 앞에서 정지했습니다. 고도를 높이세요.'
  f.alert=42;f.vx=f.vz=0
  if(automatic)f.cruise=Math.min(ceiling43,Math.max(f.cruise,ahead+9))
 }else{
  f.dist+=Math.hypot(x-f.x,z-f.z);f.x=x;f.z=z;floor=ahead
 }
 f.y=Math.max(floor,next)
 if(f.y===ceiling43)f.vy=Math.min(0,f.vy)
 tank.fuel=Math.max(0,tank.fuel-spec.burn*(.55+impact/max*.52+Math.max(0,f.vy)/34)*tick)
 if(next<=floor+.025&&f.vy<0){
  if(range43(f,near)<6&&airSpeed43(f)<4.2)return land(d,near)
  if(!f.alert)message='착륙장 H 위에서 속도를 낮춘 뒤 내려가세요.'
  f.alert=36;f.vy=0
 }
 return message
}
export function validFlight43(d){
 const f=d.flight43
 if(f===undefined)return true
 const [l,r,n,s]=area43,ok=(a,b,c)=>Number.isFinite(a)&&a>=b&&a<=c
 const id=i=>Number.isInteger(i)&&!!pads43[i]
 return !!f&&d.road33?.map==='yeosu'&&f.v===1&&typeof f.active==='boolean'&&(!f.active||d.seat===-1&&!d.air29&&!d.jump25&&!d.held35)&&
  typeof f.cam==='boolean'&&id(f.pad)&&id(f.goal)&&Number.isInteger(f.kind)&&!!aircraft43[f.kind]&&
  ['deck','fly','assist','reserve'].includes(f.mode)&&(f.active||f.mode==='deck')&&
  (f.mode!=='deck'||range43(f,pads43[f.pad])<.01&&Math.abs(f.y-pads43[f.pad].y)<.02)&&
  ok(f.x,l,r)&&ok(f.z,n,s)&&ok(f.y,safeFloor43(f.x,f.z)-.1,ceiling43)&&ok(f.yaw,-7,7)&&ok(f.pan,-4,4)&&
  ok(f.rpm,0,1)&&ok(f.hover,0,ceiling43)&&ok(f.cruise,0,ceiling43)&&ok(f.vx,-60,60)&&ok(f.vz,-60,60)&&ok(f.vy,-20,20)&&ok(f.turn,-2,2)&&
  Number.isInteger(f.alert)&&ok(f.alert,0,50)&&Number.isInteger(f.legs)&&ok(f.legs,0,1e7)&&ok(f.dist,0,1e10)&&
  Array.isArray(f.sent)&&f.sent.every(id)&&new Set(f.sent).size===f.sent.length&&
  Array.isArray(f.tanks)&&f.tanks.length===3&&f.tanks.every(q=>q&&ok(q.hp,1,100)&&ok(q.fuel,0,100))
}
