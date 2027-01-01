// 30 Hz physics. Two ticks to compress, twenty airborne and five to settle.
const clamp=v=>Math.max(0,Math.min(1,v))
const ease=t=>t*t*(3-2*t)
export function flight29(age){
 const u=clamp((age-2)/20)
 return {u,arc:4*u*(1-u),load:Math.sin(Math.PI*clamp(age/3)),land:Math.sin(Math.PI*clamp((age-20)/7))}
}
export function launch29(p,vx=0,vz=0){
 if(p.air29)return false
 p.air29={age:0,vx,vz}
 return true
}
export function advance29(p){
 const a=p.air29
 if(!a)return false
 a.age++
 if(a.age===22)return true
 if(a.age>=27)delete p.air29
 return false
}
// Retain the direction at takeoff. A small fraction of steering is available in flight.
export function velocity29(a,x,z){
 if(!a||a.age>22)return [x,z]
 if(a.age<=2){
  // The finger can lift between pointerdown and the first physics step.
  // Keep the launch velocity through compression, but allow steering.
  const next=x*x+z*z
  if(next>=a.vx*a.vx+a.vz*a.vz||next>.000004&&x*a.vx+z*a.vz<=0){
   a.vx=x;a.vz=z
  }
 }else{
  const rate=Math.hypot(x,z)>.002?.059:.009
  a.vx+=(x-a.vx)*rate;a.vz+=(z-a.vz)*rate
 }
 return [a.vx,a.vz]
}
export function climb29(a,age=a.age){
 const u=flight29(age).u
 // Clear the lip first. Descending uses the same trajectory in reverse.
 const t=a.down?1-u:u
 return {across:ease(clamp((t-.32)/.68)),rise:ease(clamp(t/.53))}
}
export function height29(p,age=p.air29?.age){
 const a=p.air29,h=p.high29?.h||0
 if(!a)return h
 const lift=flight29(age).arc
 if(!h)return lift*.94
 const t=climb29(a,age)
 return h*t.rise+.43*lift
}
export function validAir29(a){
 return a==null||Number.isInteger(a.age)&&a.age>=0&&a.age<27&&
  [a.vx,a.vz].every(n=>Number.isFinite(n)&&Math.abs(n)<.3)&&
  (a.down===undefined||typeof a.down==='boolean')
}

// Lift the camera gently without adding landing impulse or changing pitch.
export function jumpPose29(p,motion,ui,eye=false){
 const a=p.air29,age=a?Math.max(0,motion.time(a.age)):0
 const air=a?flight29(age):null,rise=height29(p,age)
 const base=p.high29?p.high29.h*(a?climb29(a,age).rise:1):0
 const follow=ui.still42?0:ui.stable39?.08:ui.reduced?.09:eye?.73:ui.steadyView?.23:.39
 const lift=air?.arc||0
 // 발이 지면을 떠나고 다시 닿는 순간의 시점 가속도를 낮춘다.
 return {air,rise,shadowDrop:rise-base,cameraRise:base+(rise-base)*ease(lift)*follow}
}
