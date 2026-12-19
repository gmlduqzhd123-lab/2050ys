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
 if(--k.reload===0){
  const i=k.slot,n=Math.min(k.reserve[i],arms24[i].cap-k.clip[i])
  k.reserve[i]-=n;k.clip[i]+=n
 }
}
export function validKit24(k){
 return Number.isInteger(k?.slot)&&!!arms24[k.slot]&&Number.isInteger(k.reload)&&k.reload>=0&&k.reload<=(arms24[k.slot].load||0)
 &&[k.clip,k.reserve].every((a,i)=>Array.isArray(a)&&a.length===arms24.length&&a.every((n,j)=>Number.isInteger(n)&&n>=0&&n<=(i?200:arms24[j].cap||0)))
}
// Solve the expanding ray against each target, then quantize to the same
// 9 cm sample as strike24. No per-frame marching over the entire street.
export function range26(d,pitch){
 const weapon=arms24[d.kit?.slot]
 if(!weapon?.cap)return 1.8
 const s=Math.sin(d.yaw),c=Math.cos(d.yaw),slope=Math.tan(pitch)
 let best=weapon.range
 for(const e of d.foes){
  if(e.down)continue
  const x=e.x-d.x,z=d.z-e.z
  const a=1-.013**2,b=x*s+z*c+.42*.013,h=b*b-a*(x*x+z*z-.42**2)
  if(h<0)continue
  const r=Math.max(.18,Math.ceil((b-Math.sqrt(h))/a/.09)*.09)
  if(r<best&&r<(b+Math.sqrt(h))/a&&1.27+slope*r>0&&1.27+slope*r<1.94)best=r
 }
 return best===weapon.range?8:best
}
export function strike24(d,pitch,obstruction){
 const k=d.kit,w=arms24[k.slot],melee=!w.cap
 if(k.reload)return '재장전 중'
 if(!melee&&!k.clip[k.slot])return reload24(d)
 if(!melee&&obstruction(d.x+Math.sin(d.yaw)*.48,d.z-Math.cos(d.yaw)*.48))return '총구 앞 장애물'
 if(!melee)k.clip[k.slot]--
 if(d.rain26&&!melee)d.rain26.noise++
 d.ready=d.clock+w.delay
 d.sound24={x:d.x,z:d.z,until:d.clock+18,radius:w.noise}
 const shot=d.shot24={at:d.clock,id:w.id,points:[]}
 let result=''
 const seen=new Set()
 for(const offset of (w.id===9?[-.126,-.067,0,.067,.126]:melee?[0,.28,-.28]:[0])){
  const yaw=d.yaw+offset
  for(let r=.18;r<w.range;r+=.09){
   const x=d.x+r*Math.sin(yaw),z=d.z-r*Math.cos(yaw)
   const height=1.27+Math.tan(pitch)*r,hit=obstruction(x,z)
   if(hit||height<0){
    shot.points.push({x,y:Math.max(.02,height),z});shot.material=hit?'metal':'stone'
    if(hit&&typeof hit==='string')shot.material=hit
    if(hit&&melee){d.sound24.radius=17;result=shot.material==='metal'?'금속 충격 · 소음 발생':'충격 · 소음 발생'}
    break
   }
   const e=d.foes.find(q=>!q.down&&Math.hypot(q.x-x,q.z-z)<.42+r*.013)
   if(e&&height<1.94){
    if(seen.has(e))break
    seen.add(e)
    const zone=height>1.45?'head':height<.76?'leg':Math.abs((e.x-d.x)*Math.cos(yaw)+(e.z-d.z)*Math.sin(yaw))>.29?'arm':'chest'
    e.zone=zone;e.hit=d.clock;e.stun=d.clock+11
    if(zone==='arm')e.arm=true
    if(zone==='leg')e.leg=true
    e.life=(e.life??(d.foes.indexOf(e)===2?4:3))-(zone==='head'||[9,13,16].includes(w.id)?4:zone==='leg'||zone==='arm'?1:2)
    const guarded=e.kind25===2&&zone==='chest'&&Math.cos((e.face??yaw+Math.PI)-yaw)<-.32
    if(guarded){e.life+=w.id===9||w.id===16||w.id===13?3:1;shot.material='metal'}
    e.push25=yaw
    if(e.life<=0)e.down=1
    shot.points.push({x,y:height,z})
    result=e.down?'감염자 처치':zone==='leg'?'다리 부상 · 감속':zone==='arm'?'팔 부상 · 공격 약화':'명중 · 휘청거림'
    break
   }
   if(r+.09>=w.range)shot.points.push({x,y:height,z})
  }
  if(melee&&result)break
 }
 return result||w.name+(melee?' 휘두르기':' 발사')
}
