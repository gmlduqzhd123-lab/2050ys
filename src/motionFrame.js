import {footPhase} from './gait.js'
import {population} from './exposure.js'

export const fixedStep=1/30
// Do not replay a long stall as a burst of movement or attacks.
export const frameDelta=ms=>Number.isFinite(ms)?Math.min(fixedStep*3,Math.max(0,ms)*.001):0
const mix=(a,b,t)=>a+(b-a)*t
const shortest=n=>Math.abs(n)>Math.PI?Math.atan2(Math.sin(n),Math.cos(n)):n
const angle=(a,b,t)=>a+shortest(b-a)*t
const vehicleKeys=['spin','v','tilt','steer']

// Snapshot only transforms. The simulation, hit tests and saved data always
// retain their real objects. History is valid for a single fixed step.
export function motionFrames(){
 const cache=new WeakMap()
 let sequence=0,owner=null,place,seat,phase,hop,speed,weight=1
 const input={yaw:0,pitch:0,look:0},turn={yaw:0,pitch:0,look:0}
 function remember(p){
  let last=cache.get(p)
  if(!last){last={out:{}};cache.set(p,last)}
  last.seq=sequence
  last.x=p.x;last.y=p.y;last.z=p.z
  last.yaw=p.yaw;last.face=p.face;last.phase=p.phase;last.local=p.local
  if(p.spin!=null)for(const key of vehicleKeys)last[key]=p[key]
 }
 function capture(s,pace){
  sequence++
  const d=s.harbor23
  owner=s;place=d||s.room;seat=d?.seat
  speed=pace;phase=footPhase(s);hop=s.hop||0
  input.yaw=(d||s).yaw;input.pitch=s.pitch;input.look=d?.look||0
  remember(d?d.cars[d.seat]||d:s.room||s)
  if(d?.flight43?.active)remember(d.flight43)
  for(const p of d?d.foes:population(s))remember(p)
 }
 // Only interpolate the rotation applied by a simulation tick. Pointer
 // deltas received later go directly to the camera.
 function finish(s){
  turn.yaw=shortest((s.harbor23||s).yaw-input.yaw)
  turn.pitch=s.pitch-input.pitch
  turn.look=(s.harbor23?.look||0)-input.look
 }
 const rotation=(value,delta,limit=.14)=>!delta||Math.abs(delta)>limit?value:value-delta*(1-weight)
 function begin(s,fraction){
  const d=s.harbor23
  weight=owner===s&&place===(d||s.room)&&seat===d?.seat?Math.max(0,Math.min(1,fraction)):1
 }
 function pose(p){
  if(weight===1)return p
  const a=cache.get(p)
  // 시속 162 km를 넘으면 1틱에 1.5m 이상 진행한다. 정상 고속 주행을 위치 이동으로 오인하지 않는다.
  const stride=p.spin!=null?Math.abs(p.v)*fixedStep:p.rpm!=null?Math.hypot(p.vx,p.vz)*fixedStep:0
  if(!a||a.seq!==sequence||(p.x-a.x)**2+(p.z-a.z)**2>Math.max(2.25,(stride+.09)**2))return p
  const o=a.out
  o.x=mix(a.x,p.x,weight);o.z=mix(a.z,p.z,weight)
  o.y=a.y==null||p.y==null?p.y:mix(a.y,p.y,weight)
  const yaw=p.yaw==null||a.yaw==null?null:shortest(p.yaw-a.yaw)
  o.yaw=yaw==null||Math.abs(yaw)>.37?p.yaw:p.yaw-yaw*(1-weight)
  o.face=p.face==null||a.face==null?p.face:angle(a.face,p.face,weight)
  o.phase=mix(a.phase||0,p.phase||0,weight)
  o.local=mix(a.local||0,p.local||0,weight)
  if(p.spin!=null)for(const key of vehicleKeys)o[key]=mix(a[key],p[key],weight)
  return o
 }
 return {capture,finish,begin,pose,
  reset(){owner=null;weight=1},
  // Hand control to the mouse at the angle currently on screen.
  takeYaw(s){
   const eye=s.harbor23||s
   if(owner===s&&place===(s.harbor23||s.room)&&seat===s.harbor23?.seat)
    eye.yaw=rotation(eye.yaw,turn.yaw,.37)
   turn.yaw=0
  },
  pace:v=>weight===1?v:mix(speed,v,weight),
  stride:s=>{
   const next=footPhase(s)
   return weight===1||phase==null||next==null?next:mix(phase,next,weight)
  },
  jump:n=>weight===1||Math.abs(n-hop)>1?n:mix(hop,n,weight),
  time:n=>Math.max(0,n-(1-weight)),
  yaw:v=>rotation(v,turn.yaw,.37),pitch:v=>rotation(v,turn.pitch),glance:v=>rotation(v,turn.look)
 }
}

// Retraction is immediate at a wall, release is eased to avoid a snap back.
export function followLimit(current,limit,dt){
 if(current==null||limit<=current)return limit
 // Constant-speed release for large gaps, followed by an exponential
 // approach. Integrate both phases even if a frame crosses the threshold.
 const speed=5.6,rate=8,travel=Math.max(0,(limit-current)/speed-1/rate)
 if(dt<=travel)return current+speed*dt
 return mix(current+speed*travel,limit,1-Math.exp(-rate*(dt-travel)))
}
