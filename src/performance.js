import {group,box,ball,cyl,beam,pi,T,mesh} from './art.js'
import {angle,clamp,dist,sight,surface,blocked,delta} from './rules.js'

// Wardrobe details sit in the appropriate local joint frame before skinning.
export function workwear(head,body,kind,style){
 if(kind==='hero'){
  for(let d of [-1,1]){
   box(body,'leather:573e2b',d*.134,.303,-.159,.044,.026,.017,.006)
   for(let j=0;j<9;j++)box(body,0xc6ab80,d*(.142+.003*j),.323+j*.011,-.152+.0048*j,.002,.005,.002)
  }
  box(body,'leather:392f27',.149,.341,-.142,.049,.079,.021,.006)
  for(let j=0;j<5;j++)box(body,0x7a7771,.149,.328+.007*j,-.154,.033,.002,.003)
  cyl(body,0x414545,.136,.396,-.134,.005,.005,.062)
  return
 }
 if(kind!=='dead')return
 if(style===0){
  // Coated canvas apron and webbing, worker from the fish stalls.
  box(body,'leather:485e62',0,.13,-.171,.287,.414,.013,.009).rotation.x=-.04
  for(let d of [-1,1])beam(body,0x353632,[d*.119,.325,-.178],[d*.103,.465,-.09],.014)
  box(body,'cloth:85775b',-.059,.183,-.183,.115,.091,.014,.006)
 }
 if(style===1){
  for(let d of [-1,1])beam(body,0x41322e,[d*.134,.442,-.097],[.015,.221,-.181],.007)
  box(body,0x282522,.01,.211,-.186,.117,.074,.046,.008).rotation.z=.15
  cyl(body,0x141e22,.023,.219,-.223,.033,.027,.052,12).rotation.x=pi/2
 }
 if(style===2){
  ball(head,'leather:635344',0,.174,-.005,.106,.084,.121,18)
  cyl(head,0xc09451,0,.171,-.005,.106,.109,.021,20)
  for(let d of [-1,1])ball(head,0x493737,.089*d,.083,-.019,.029,.05,.045,10)
 }
 if(style===4){
  beam(body,0x764033,[-.127,.468,-.095],[.004,.249,-.181],.009)
  beam(body,0x764033,[.127,.468,-.095],[.004,.249,-.181],.009)
  box(body,0xe5ddc7,0,.211,-.186,.088,.116,.007).rotation.z=.21
  for(let j=0;j<3;j++)box(body,0x34484a,.003,.22-.015*j,-.191,.059,.007,.003).rotation.z=.21
 }
 if(style===5){
  ball(head,'cloth:303732',0,.18,.005,.111,.099,.125,16)
  cyl(head,0x313434,0,.162,0,.118,.122,.023,24)
 }
}
export function photoObject(parent,loose=false,body){
 let plate=group(parent,.023,-.092,-.053)
 const backing=new T.PlaneGeometry(.147,.105,12,2)
 mesh(plate,backing,new T.MeshStandardMaterial({color:0xf6eee0,roughness:.7,side:T.DoubleSide}))
 const g=new T.PlaneGeometry(.134,.08,12,2)
 let im=mesh(plate,g,new T.MeshBasicMaterial({side:T.DoubleSide}),0,.004,.003)
 plate.visible=false
 const camera=group(body||parent,.005,-.074,-.052)
 box(camera,0x272b2d,0,0,0,.137,.082,.057)
 box(camera,0x767873,0,.036,0,.138,.01,.061)
 cyl(camera,0x1c2122,-.024,0,-.061,.034,.032,.071,16).rotation.x=pi/2
 cyl(camera,0x234a56,-.024,0,-.098,.026,.026,.006,16).rotation.x=pi/2
 camera.rotation.x=-.63;camera.visible=false
 return (img,aim,target)=>{
  if(target&&!loose){
   camera.position.set(0,target.y,target.z)
   camera.rotation.x=target.tilt
  }
  camera.visible=!!aim
  plate.visible=!!img||loose
  if(loose){
   plate.position.set(0,0,0);plate.rotation.set(-.53+(target?.tilt||0),target?.tilt||0,target?.roll||0)
   for(const geo of [backing,g]){
    const p=geo.attributes.position
    for(let i=0;i<p.count;i++)p.setZ(i,(target?.curl||.001)*(1-(p.getX(i)/.074)**2))
    p.needsUpdate=true
   }
  }
  if(!img)return
  if(!loose)plate.rotation.set(-.77,-.22,.13)
  if(im.material.map?.image!==img){
   im.material.map?.dispose()
   im.material.map=new T.Texture(img)
   im.material.map.colorSpace=T.SRGBColorSpace;im.material.map.needsUpdate=true;im.material.needsUpdate=true
  }
 }
}
export function grade(s){
 if(s.room||s.hop||s.area.length===1)return 0
 const dx=.31*Math.sin(s.facing),dz=-.31*Math.cos(s.facing)
 const a=surface(s.x+dx,s.z+dz),b=surface(s.x-dx,s.z-dz)
 return a&&b?clamp((a.y-b.y)/.62,-.24,.24):0
}
export function escort(s,index,a){
 const t=s.trail,point=t[Math.min(t.length-1,(index+1)*10-1)]
 const yaw=s.facing,x=Math.cos(yaw),z=Math.sin(yaw),d=index%2===0?1:-1
 let base=point||{x:s.x-Math.sin(yaw)*1.17,z:s.z+Math.cos(yaw)*1.17,y:s.y}
 for(let off of [1.16,.69,0]){
  let q={x:base.x+d*x*off,z:base.z+d*z*off,y:base.y}
  const floor=surface(q.x,q.z)
  if(floor&&!blocked(q.x,q.z,.38)&&sight(base,q,.6,.6,.32)){
   q.y=floor.y
   if(dist(q,a.rig.position)>7||sight(a.rig.position,q,.55,.55,.22))return q
  }
 }
 return base
}
export function motionLead(current,goal,dt){
 return current+clamp(delta(goal,current),-dt*8,dt*8)
}
