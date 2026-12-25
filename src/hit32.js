// The same profile is sampled by the sight and every projectile. The outer
// cylinder is only a broad phase. A soft edge is opt-in for touch / accessibility.
export function zone32(e,x,z,h,yaw,distance,help=0,melee=false){
 // 기어 오는 감염자는 바닥 가까이에 있다. 근접 무기는 아래로 내려친다.
 if(e.crawl35!==undefined)return h>=0&&h<(melee?1.6:.6+.55*Math.min(1,Math.max(0,help||0)))&&Math.hypot(x-e.x,z-e.z)<.46+(melee?.14:.2*(help||0))?'head':''
 const crouch=e.kind25===4
 const scale=e.kind25==null?1:.93+((e.kind25*5)%8)*.021
 const y=(h+(crouch?.38:0))/scale
 if(h<0||y>1.91)return ''
 const theta=(Number.isFinite(e.face)?e.face:yaw+Math.PI)
 const side=(x-e.x)*Math.cos(theta)+(z-e.z)*Math.sin(theta)
 const depth=(x-e.x)*Math.sin(theta)-(z-e.z)*Math.cos(theta)
 const softness=melee?.13:Math.min(.24,.055+.011*distance)*Math.min(1,Math.max(0,help||0))
 const shift=(e.pace?.034:0)*Math.sin(e.phase||0)
 const u=side-shift
 if(y>1.45){
  const lean=e.swing26?.at!=null?.19:.074
  return (u/(.146+softness))**2+((depth-lean)/(.181+softness))**2+((y-1.585)/(.215+softness*.32))**2<=1?'head':''
 }
 if(y<.76&&!crouch){
  const step=e.pace?.13*Math.sin(e.phase||0):0
  return Math.abs(Math.abs(u)-.108)<.114+softness&&Math.abs(depth-(u<0?-step:step))<.151+softness?'leg':''
 }
 if((u/(.234+softness))**2+(depth/(.193+softness))**2<=1)return 'chest'
 const reach=e.swing26&&!e.arm?.41:.19
 return Math.abs(u)<.362+softness&&Math.abs(u)>.163&&depth>-.17-softness&&depth<reach+softness?'arm':''
}

// Open the breech and reach for the pouch before seating the first round.
export const phase32=(left,span,cap)=>Math.max(0,(span-left-16)*cap/(span-16))
export const shell32=(left,span,cap)=>left>=0&&Math.floor(phase32(left,span,cap))>Math.floor(phase32(left+1,span,cap))
export function insert32(job){
 const f=phase32(job.left,job.span,job.cap||4)
 return Math.sin((f-Math.floor(f))*Math.PI)
}
