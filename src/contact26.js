import {T,ball,box,group} from './art.js'
import {curve24} from './shore24.js'
import {floor25} from './blocks25.js'
import {far35,height35} from './street35.js'

export function pavement26(x,z){
 return {y:.004+(far35(z)?height35(x,z):floor25(x,z-curve24(x)))}
}

// Skin these small parts with their owner. No transparent hair cards or extra lights.
export function detail26(head,bag,parts,curve){
 for(const {d,wrist} of parts){
  const ridge=d*.084
  ball(head,0x844132,ridge,.083,.003,.0045,.012,.006,8)
  curve(head,0xd48e6a,[[ridge,.066,-.004],[d*.09,.082,.002],[d*.086,.095,.005],[d*.082,.093,-.004]],.0017)
  curve(head,0x583329,[[ridge,.078,-.002],[d*.087,.085,-.001],[d*.084,.09,.003]],.0011)
  for(let i=0;i<7;i++){
   const y=i*.002
   curve(head,i%3?'leather:261911':0x68412b,[[d*.041,.178,.04],[d*(.078+y*.36),.148,.057],[d*(.082+y*.36),.101,.034+y],[d*(.078+y*.48),.043+y,.034],[d*.058,.012+y,.008-y]],.00061)
  }
  for(let i=-1;i<=1;i++){
   const z=i*.018
   curve(wrist,0xa48868,[[d*.024,-.027,z*.56],[d*.028,-.054,z],[d*.022,-.094,z]],.0013)
   box(wrist,'leather:3d342d',d*.024,-.076,z,.008,.025,.014,.003)
  }
  const strap=group(bag,d*.139,-.079,.178)
  box(strap,'leather:423529',0,-.075,0,.019,.15,.006)
  box(strap,'metal:94846a',0,-.014,.003,.029,.016,.009,.002)
  for(let i=0;i<6;i++)box(strap,0xc0a478,d*.006,-.034-.018*i,.003,.002,.009,.002)
  wrist.userData.tail26=strap
 }
}

export function followLoad26(p,turn,dt,m,phase){
 const b=p.blend
 b.rib=T.MathUtils.damp(b.rib||0,turn,13,dt)
 b.load=T.MathUtils.damp(b.load||0,b.rib,7,dt)
 const lag=b.rib-b.load
 p.head.rotation.y+=.09*(turn-b.rib)
 p.body.rotation.y+=.13*b.rib
 p.waist.rotation.y+=.07*b.load
 p.bag.rotation.y-=.21*lag
 p.bag.rotation.z-=.12*lag
 for(const {d,wrist} of p.parts){
  const s=wrist.userData.tail26
  s.rotation.z=T.MathUtils.damp(s.rotation.z,.34*lag+d*.08+.17*Math.sin(phase-.86)*m,12,dt)
  s.rotation.x=-.21-m*(.19+.17*Math.cos(2*phase-1.14))
 }
}
