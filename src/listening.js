// The radio and its cooldown use simulation ticks. Reloading the save never resets either.
export const delay=90,playing=210,cooldown=960
const metres=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export function signal(s){
 const r=s.recorder
 if(!r||!Number.isFinite(r.at))return {state:'ready',seconds:0}
 let age=s.tick-r.at
 if(age<delay)return {state:'waiting',seconds:Math.ceil((delay-age)/30)}
 if(age<delay+playing)return {state:'playing',seconds:Math.ceil((delay+playing-age)/30)}
 if(age<cooldown)return {state:'cool',seconds:Math.ceil((cooldown-age)/30)}
 return {state:'ready',seconds:0}
}
export function deploy(s){
 if(!s.started||s.hide||s.room||s.mode==='free'||s.hop||s.finish||signal(s).state!=='ready')return false
 s.recorder={x:s.x,y:s.y,z:s.z,at:s.tick}
 return true
}
export function radioTick(s,emit){
 if(!s.recorder)return
 let t=s.tick-s.recorder.at
 if(t>=delay&&t<delay+playing&&(t-delay)%30===0)emit('ping',s.recorder)
 if(t>=cooldown)s.recorder=null
}
export function relativeSound(listener,source){
 let x=source.x-listener.x,z=source.z-listener.z
 let yaw=Math.atan2(x,-z)-listener.yaw
 return {distance:Math.hypot(x,z),bearing:Math.atan2(Math.sin(yaw),Math.cos(yaw)),pan:Math.sin(yaw)}
}
export function drawnByRadio(s,e,d,seen){
 if(signal(s).state!=='playing'||s.mode==='free')return false
 // A survivor already within reach stays the priority. Echo infected are more easily distracted.
 let max=e.kind===2?24:e.kind===5?19:15
 return metres(s.recorder,e)<max&&d>1.85&&(!seen||d>(e.kind===2?3.15:5.25))
}
export function advancePressure(s,alert,nearest){
 if(s.mode==='free'||!s.started)return
 let v=s.pressure||0
 // Require sustained danger. The lull changes only unscripted alert acquisition.
 v+=alert>0?1+(nearest<4?1:0):nearest<6?.24:-.71
 s.pressure=Math.max(0,Math.min(240,v))
 if(s.pressure>=205)s.wasOverwhelmed=true
 if(s.wasOverwhelmed&&!alert&&nearest>7&&s.pressure<152){
 s.wasOverwhelmed=false
 if(s.mode==='story'||s.mode==='normal')s.quietUntil=s.tick+(s.mode==='story'?450:270)
 }
}
export function sensors(s,list,eyeClear){
 if(s.room||s.mode==='free'||!s.started)return []
 let audible=[]
 for(let e of list){
 if(e.stun>s.tick||e.life===0)continue
 if(!e.awake&&(e.kind===3||e.kind===4))continue
 let d=metres(s,e)
 if(d>16)continue
 let muffled=!eyeClear(e,s,1.23,1.31)
 if(muffled&&d>7.4)continue
 let q=relativeSound(s,e)
 q.priority=e.reach>0?4:e.ai==='chase'?3:e.suspicion>0?2:e.ai==='search'?1:0
 q.muffled=muffled;q.enemy=e;q.strength=(1-d/17)*(muffled?.4:1)
 audible.push(q)
 }
 return audible.sort((a,b)=>b.priority-a.priority||a.distance-b.distance).slice(0,3)
}
