export function left(s,key){return Math.max(0,Math.ceil(((s.buff[key]||0)-s.tick)/30))}
export function lasting(s,key,ticks){
 const until=s.tick+ticks
 if((s.buff[key]||0)>=until)return false
 s.buff[key]=until;return true
}
export function activeEffects(s){
 return [['dry','방수'],['hush','발소리 감소'],['stamina','기력 보존'],['lens','빠른 초점']].filter(([k])=>left(s,k)).map(([k,name])=>name+' '+left(s,k)+'초').join('　·　')
}
export function guideStation(s,c){
 if(!c||s.room||s.guideCall===false||!s.rescueRun&&s.guideCall!==true||!['D','DF','F'].includes(s.area))return false
 return s.guideCall===true||s.x<c.x+3
}
// Follow the lane past parked obstacles before closing in on the transmitter.
export function approachSignal(s,c){
 return guideStation(s,c)&&s.guideCall===true&&s.area!=='D'&&(Math.hypot(s.x-c.x,s.z-c.z)<16||s.x>c.x)
}
export const panelBox={x:120.8,z:-2.35,y:0}
export function canLight(s){return s.rescueRun&&s.station===0&&!s.restored&&!s.room&&!s.callDone}
export function illuminate(s){
 if(!canLight(s)||Math.hypot(s.x-panelBox.x,s.z-panelBox.z)>2.55)return false
 s.grid=true;s.restored=true;s.noise=14
 for(const e of s.enemies){
  if(Math.hypot(e.x-s.x,e.z-s.z)>27||e.ai==='chase')continue
  Object.assign(e,{awake:true,ai:'search',tx:panelBox.x,tz:panelBox.z,suspicion:.58,last:s.tick/30})
 }
 return true
}
export function signalText(s,c){
 const a=Math.atan2(c.x-s.x,s.z-c.z)-s.yaw
 return (Math.cos(a)<-.68?'뒤쪽':Math.abs(Math.sin(a))<.24?'정면':Math.sin(a)<0?'왼쪽':'오른쪽')+' '+Math.round(Math.hypot(c.x-s.x,c.z-s.z))+'m'
}
export function launchSignal(s){
 if(!s.callDone||s.area!=='F'||s.room||s.hornUntil||!(s.regroupUntil>s.tick)||s.z<11.78)return false
 s.hornUntil=s.tick+240
 return true
}
