import {T,V,group,box,ball,beam,batch,mesh} from './art.js'
const rubber='leather:322c29',coat='cloth:bd8343'
export function pilotHands(frame,wheel,radius){
 const root=group(frame)
 const arms=[-1,1].map(d=>{
  const palm=group(root),sleeve=group(root)
  ball(palm,rubber,0,0,.016,.046,.064,.042,12)
  for(let n=0;n<4;n++){
   const y=(n-1.5)*.023
   ball(palm,'leather:433936',d*.021,y,-.003,.026,.014,.035,9)
   ball(palm,rubber,d*.004,y,-.023,.024,.012,.017,8)
   box(palm,0x86684b,d*.009,y,.053,.032,.005,.005)
  }
  ball(palm,rubber,-d*.026,.026,.009,.02,.049,.021).rotation.z=-d*.66
  batch(palm)
  beam(sleeve,coat,[0,0,.05],[0,0,1],.072,12)
  beam(sleeve,rubber,[0,0,.02],[0,0,.24],.059,12)
  beam(sleeve,0x85603b,[0,0,.24],[0,0,.285],.076)
  batch(sleeve)
  return {palm,sleeve,d}
 })
 return (show,steer)=>{
  root.visible=show
  if(!show)return
  for(const {palm,sleeve,d} of arms){
   const a=.31*d-steer*1.06
   palm.position.copy(wheel.position).add(new V(d*radius*Math.cos(a),d*radius*Math.sin(a),.01))
   palm.rotation.z=a
   const delta=wheel.position.clone().add(new V(d*.295,-.29,.49)).sub(palm.position)
   sleeve.position.copy(palm.position)
   sleeve.quaternion.setFromUnitVectors(new V(0,0,1),delta.clone().normalize())
   sleeve.scale.z=delta.length()
  }
 }
}
export function dashboard24(frame,front,roof){
 const wipers=[-.39,.31].map(x=>{
  const w=group(frame,x,1.014,front-.251)
  w.rotation.x=.35
  beam(w,rubber,[0,0,0],[.42,.013,0],.009)
  box(w,rubber,.367,.016,0,.293,.018,.017)
  return w
 })
 const drops=group(frame)
 for(let j=0;j<74;j++){
  const y=.04+((j*17)%73)/73*(roof-1.116)
  ball(drops,0x99afaf,Math.sin(j*369)*.76,1+y,front-.252+.32*y/(roof-.96),.003,.004+j%4*.001,.002,5)
 }
 batch(drops)
 const mirror=mesh(frame,new T.PlaneGeometry(.25,.065),new T.MeshBasicMaterial({color:0x304450}),.05,roof-.15,front+.083)
 return (t,rain,cab)=>{
  for(const w of wipers)w.rotation.z=rain?.84-.8*Math.cos(t*4.6):.034
  drops.visible=rain&&cab
  return mirror
 }
}
export function reverseView24(renderer,scene){
 const rt=new T.WebGLRenderTarget(256,72),cam=new T.PerspectiveCamera(34,256/72,.14,115)
 rt.texture.repeat.x=-1;rt.texture.offset.x=1
 let last=-1
 return (mirror,v,t,back)=>{
  if(!mirror||t-last>=0&&t-last<.09)return
  last=t
  cam.position.set(v.x-back*Math.sin(v.yaw),1.38+(v.y35||0),v.z+back*Math.cos(v.yaw))
  cam.rotation.set(-.053-(v.lean35||0),Math.PI-v.yaw,0,'YXZ')
  const prior=renderer.getRenderTarget()
  mirror.visible=false
  try{renderer.setRenderTarget(rt);renderer.render(scene,cam)}
  finally{renderer.setRenderTarget(prior);mirror.visible=true}
  if(!mirror.material.map){mirror.material.color.setHex(0xe7f2ff);mirror.material.map=rt.texture;mirror.material.needsUpdate=true}
 }
}
