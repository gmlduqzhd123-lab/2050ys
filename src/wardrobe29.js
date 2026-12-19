import {box,beam,cyl,ball} from './art.js'

// Small attachments stay on the joint that carries them. They are baked into
// the existing skin once, including the backpack's secondary motion.
export function trail29(bag,body,parts,curve){
 const shell='cloth:ad6b38',hem='cloth:71432d',web='leather:413932'
 for(const d of [-1,1]){
  for(let i=0;i<3;i++){
   const h=.487-i*.016
   curve(body,i===2?hem:shell,[[.066*d,h,-.067],[.153*d,h-.032,.013],[.175*d,h-.054,.087],[.134*d,h-.065,.152],[.052*d,h-.075,.148]],.024-i*.004)
  }
  // Rubber heel guard and raised tread.
  const {ankle,arm,hip}=parts[d<0?0:1]
  box(ankle,0x322d27,0,-.037,.087,.121,.055,.016,.007)
  for(let j=0;j<5;j++)box(ankle,0x191c1c,0,-.097,.067-j*.056,.127,.009,.025).rotation.y=.12*d
  box(arm,'cloth:464c45',d*.049,-.137,.058,.084,.106,.033,.012).rotation.y=.45*d
  for(const dy of [-.128,-.153])box(arm,0xe6d2a7,d*.055,dy,.076,.068,.009,.006).rotation.y=.45*d
  curve(hip,0x635c49,[[.09*d,-.109,.054],[.112*d,-.184,.032],[.105*d,-.258,.024],[.084*d,-.325,.043]],.005)
 }
 // Rolled waterproof groundsheet, concentric cut ends, compression bands.
 const y=-.214,z=.242
 beam(bag,'cloth:5a6961',[-.202,y,z],[.202,y,z],.058,14)
 for(const d of [-1,1]){
  for(let i=0;i<4;i++){
   const r=.049-.011*i,x=d*(.203+i*.0011)
   beam(bag,i%2?0x65756a:0x2d3732,[x,y,z],[x+.002*d,y,z],r,14)
  }
  const x=d*.126
  beam(bag,web,[x-.015,y,z],[x+.015,y,z],.061,16)
  box(bag,0x8e805e,x,y+.012,z+.06,.039,.03,.009,.004)
  box(bag,web,x,y+.012,z+.066,.024,.012,.004)
  curve(bag,web,[[x,-.08,.237],[x,-.136,.242],[x,y+.045,z+.044],[x,y+.021,z+.051]],.009)
 }
 for(let i=0;i<6;i++){
  const dz=.283+.017*Math.sin(i*.65)
  curve(bag,0x46534b,[[-.186,y+.039-.013*i,dz],[-.091,y+.033-.013*i,dz-.006],[.023,y+.035-.013*i,dz],[.164,y+.04-.013*i,dz-.002]],.0021)
 }
}

export function wear29(k,body,parts,curve){
 const d=k%2?1:-1,{arm,elbow}=parts[k%2]
 const raw=[0x725e43,0x694431,0x635332,0x415347,0x71584c,0x47493f,0x514331,0x2f362f][k]
 // Frayed split at a different height on each jacket, with a backing layer.
 const y=-.082-(k%4)*.032
 curve(arm,raw,[[d*.052,y+.04,-.044],[d*.024,y+.027,-.078],[-d*.029,y-.007,-.078],[-d*.038,y-.045,-.059]],.011)
 for(let j=0;j<6;j++){
  const x=d*(.042-j*.014),h=y+.04-j*.012
  beam(arm,j%2?0xb9a788:0x93836b,[x,h,-.079],[x+.009,h-.017-(j%3)*.012,-.086],.0015,3)
 }
 for(let j=0;j<3;j++){
  const y=-.13-j*.022
  curve(elbow,j===1?raw:0x665e50,[[-.054,y+.018,-.042],[-.029,y,-.069],[.034,y-.012,-.064],[.068,y-.008,-.024]],.004)
 }
 if(k!==2&&k!==6){
  const x=d*.094
  curve(body,raw,[[.17*d,.29,-.087],[x,.32,-.145],[.039*d,.37,-.157],[.035*d,.41,-.127]],.006)
  for(let j=0;j<5;j++)ball(body,j%2?0x40372b:raw,x-.013*d*j,.319+.01*j,-.144-.004*j,.012,.009+.005*(j%3),.006,5)
 }
}
