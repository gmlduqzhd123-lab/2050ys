import {T,group,cyl,box,beam,ball} from './art.js'

// A halfway joint keeps the outside of the fabric round as the elbow folds.
// The extra influence is confined to the sleeve, never to the hand or weapon.
export function fit27(parts,bag,curve){
 for(const {arm} of parts){
  const j=arm.userData.bend
  j.mid=group(arm,0,-.302,0)
  j.shoulder=arm.parent
 }
 if(!bag)return
 const hook=group(bag,-.156,.012,.194)
 const loops=[[-.018,.02,0],[0,.037,.004],[.018,.022,0],[.011,-.048,.006],[-.011,-.055,.002],[-.02,-.032,0],[-.018,.02,0]]
 curve(hook,0xc66632,loops,.005)
 beam(hook,0x9ba099,[.018,.022,0],[.013,-.021,.004],.0058)
 // Rolled storm cover and the two cinch straps under the first-aid pocket.
 const roll=group(bag,0,-.155,.16)
 cyl(roll,'cloth:45594e',0,0,0,.066,.061,.351,18).rotation.z=Math.PI/2
 for(const d of [-1,1]){
  for(let i=0;i<3;i++)cyl(roll,i===2?0x2e3b39:0x647067,d*(.178+i*.001),0,0,.054-.016*i,.054-.016*i,.003,16).rotation.z=Math.PI/2
  cyl(roll,'leather:332d24',d*.107,0,0,.068,.069,.025,18).rotation.z=Math.PI/2
  box(roll,0x89877b,d*.107,0,.068,.036,.036,.009,.003)
  box(roll,0x312e28,d*.107,0,.074,.022,.019,.005)
 }
 const drum=group(bag,0,-.029,.25)
 cyl(drum,'metal:696963',0,0,0,.072,.072,.217,16).rotation.z=Math.PI/2
 for(let n=-5;n<=5;n++)cyl(drum,'metal:a9a18a',n*.018,0,0,.079,.079,.014,14).rotation.z=Math.PI/2
 for(const d of [-1,1]){
  cyl(drum,0xa45024,d*.111,0,0,.093,.093,.016,14).rotation.z=Math.PI/2
  box(drum,0x433e35,d*.127,0,-.06,.023,.128,.151,.011)
 }
 bag.userData.harness27={hook,roll,drum}
}

export function flex27(parts){
 for(const {arm,elbow} of parts){
  const mid=arm.userData.bend?.mid
  if(mid)mid.quaternion.identity().slerp(elbow.quaternion,.5)
 }
}
const {damp,clamp}=T.MathUtils
export function carry27(p,s,dt,m,phase,turn,run){
 const {blend:b,bag,body,head,waist,jaw}=p
 const {hook,roll,drum}=bag.userData.harness27
 const loaded=!!s.carry27
 drum.scale.setScalar(loaded?1:.0001)
 const load=b.mass27=damp(b.mass27||0,loaded?1:0,7,dt)
 // Body braking and strap follow-through do not feed the camera transform.
 const stop=clamp(((b.pace27??m)-m)/Math.max(.008,dt),0,5)*.2
 b.pace27=m
 const brake=b.brake27=damp(b.brake27||0,stop,stop>(b.brake27||0)?23:8,dt)
 const drag=b.drag27=damp(b.drag27||0,brake+.45*load,6,dt)
 const lateral=b.bank27=damp(b.bank27||0,clamp(turn,-1,1)*m,9,dt)
 const exert=b.breath27=damp(b.breath27||0,run+.45*load,run?5:1,dt)
 b.air27=((b.air27||0)+dt*(2.8+exert*1.82))%(Math.PI*2)
 const air=.5+.5*Math.sin(b.air27)
 if(!s.reach24&&!s.grip&&!s.air26){
  waist.position.y-=.038*brake+.009*load
  body.rotation.x-=.15*brake+.095*load+.012*air*exert
  head.rotation.x+=.08*brake+.068*load
  body.rotation.z+=.076*lateral
  waist.rotation.z-=.034*lateral
  bag.rotation.x+=.18*(drag-brake)
  bag.position.y-=.023*load+.011*drag
  jaw.position.y-=.0026*exert*air
  for(const [i,cheek] of jaw.userData.cheeks.entries())cheek.position.y+=.0011*exert*air*(i?1:.87)
 }
 roll.rotation.x=.07*m*Math.cos(phase*2-.7)+.11*drag
 hook.rotation.z=.13*Math.sin(phase-.65)*m-.53*lateral
 hook.rotation.x=.15*brake+.12*m*Math.sin(phase*2)
}

// Tint the concave parts once in bind space. The concha follows each head's
// measurements, so no separate decals float when the jaw or head turns.
export function profile27(base,male,infected){
 const {position:p,color:c}=base.attributes
 if(!c)return
 const height=male?.111:.12,width=male?.084:.079
 for(let i=0;i<p.count;i++){
  const x=Math.abs(p.getX(i)),y=p.getY(i),z=p.getZ(i)
  if(y>.159)continue
  const ear=Math.exp(-(((x-width)/.009)**2+((y-height)/.019)**2+((z-.012)/.011)**2))
  const under=(1-T.MathUtils.smoothstep(y,male?.025:.039,male?.068:.075))*T.MathUtils.smoothstep(z,-.091,-.039)
  const rim=T.MathUtils.smoothstep(x,width-.003,width+.004)
  const occlusion=1-.34*under-.31*ear+.1*rim
  const flush=infected?.036:.15
  c.setXYZ(i,c.getX(i)*(occlusion+flush*ear),c.getY(i)*occlusion,c.getZ(i)*(occlusion-.06*ear))
 }
}
