// Resolve impact and bearing from one eligible contact, independent of spawn order.
export function contact26(d, eligible=()=>true){
 let best=null,nearest=Infinity
 for(const e of d.foes){
  if(e.down||e.stun>d.clock)continue
  const range=Math.hypot(e.x-d.x,e.z-d.z)
  if(range>=(e.arm?.64:.9)||range>nearest||!eligible(e))continue
  if(range===nearest&&(e.x>best.x||e.x===best.x&&e.z>=best.z))continue
  nearest=range;best=e
 }
 return best
}

const clamp01=x=>Math.min(1,Math.max(0,x))
export function attackPose26(e,time){
 if(!e.swing26||e.down||e.stun>time)return null
 const age=time-e.swing26.at,delay=e.swing26.delay
 if(age<0||age>delay+19)return null
 const wind=clamp01(age/(delay-3))*(1-clamp01((age-delay+3)/3))
 const strike=clamp01((age-delay+3)/3)*(1-clamp01((age-delay)/10))
 return {wind,strike,settle:Math.sin(Math.PI*clamp01((age-delay)/19))}
}

// 30 Hz. The attacker commits to one direction. Test the corridor twice.
// A lunge never follows the player around a corner or into the next vehicle.
export function engagement26(d,passable){
 for(const e of d.foes){
  if(e.down||e.stun>d.clock||d.seat>=0||e.move35||e.crawl35!==undefined||e.hide35){
   delete e.swing26
   continue
  }
  const s=e.swing26
  if(s){
   if(d.clock-s.at>=s.delay+24)delete e.swing26
   continue
  }
  const dx=d.x-e.x,dz=e.z-d.z
  if(d.jump25||Math.hypot(dx,dz)>=(e.arm?.64:.9))continue
  if(!passable(d,e.x+dx*.5,e.z-dz*.5))continue
  // An arm cannot pass through the attacker at the front of the aisle.
  if(d.foes.some(q=>q!==e&&!q.down&&q.swing26&&Math.hypot(q.x-e.x,q.z-e.z)<1.15&&d.clock-q.swing26.at<q.swing26.delay+6))continue
  e.swing26={at:d.clock,angle:Math.atan2(dx,dz),delay:e.kind25===1?9:e.arm?16:12}
 }
 if(d.jump25||d.seat>=0)return
 return contact26(d,e=>{
  const s=e.swing26
  if(!s||d.clock!==s.at+s.delay)return false
  const dx=d.x-e.x,dz=e.z-d.z
  if(dx*Math.sin(s.angle)+dz*Math.cos(s.angle)<.56*Math.hypot(dx,dz))return false
  for(let j=1;j<5;j++)if(!passable(d,e.x+dx*j/5,e.z-dz*j/5))return false
  return true
 })
}
