import {T,V,group,mesh,canvas} from './art.js'
import {actionPlace} from './exposure.js'
const tints={wood:0xc19260,water:0xaff2ff,metal:0xffb64a,glass:0x9cd5d3,stone:0xd7c6af,brick:0xdb9166}
export function sparks23(scene){
 const tex=canvas(96,96,c=>{
  const g=c.createRadialGradient(48,48,1,48,48,47)
  for(const [p,col] of [[0,'#fff'],[.27,'#ffffffbd'],[.65,'#ffffff28'],[1,'#ffffff00']])g.addColorStop(p,col)
  c.fillStyle=g;c.fillRect(0,0,96,96)
 })
 const root=group(scene)
 const sprite=(c,add=false)=>{
  const m=new T.SpriteMaterial({map:tex,color:c,transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending})
  const p=new T.Sprite(m);root.add(p);return p
 }
 const fire=sprite(0xff912b,true),star=sprite(0xffffbc,true)
 const smoke=Array.from({length:5},()=>sprite(0xb6c3ca))
 const chips=Array.from({length:14},()=>mesh(root,new T.OctahedronGeometry(1),new T.MeshBasicMaterial()))
 const ring=mesh(root,new T.RingGeometry(.91,1,32),new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,depthWrite:false}))
 const brass=mesh(root,new T.CylinderGeometry(.009,.009,.033,8),new T.MeshStandardMaterial({color:0xe5b457,roughness:.3,metalness:.42}))
 const shell=mesh(root,new T.CylinderGeometry(.011,.011,.046,9),new T.MeshStandardMaterial({color:0xb92c17,roughness:.61}))
 const line=new V(),mark=new V(),right=new V()
 let old,age=0
 // Submit the actual effect materials once, at subpixel size, during scene setup.
 let primed=false
 return (s,enabled,muzzle,forward,cam,simple,light)=>{
  const a=s.pulse
  if(cam&&!primed&&s.loadout&&s.weather&&!a){
   primed=true
   root.position.copy(cam.position).addScaledVector(cam.getWorldDirection(mark),1)
   root.scale.setScalar(.000001)
   root.visible=true
   return
  }
  if(root.scale.x!==1){root.scale.setScalar(1);root.position.set(0,0,0)}
  root.visible=!!(enabled&&a&&a.place===actionPlace(s)&&!a.windup&&a.points?.length)
  if(!root.visible)return
  const gun=[8,9,14,15,16].includes(a.id)&&!a.blocked
  const clock=a.age-(a.touched??a.rebound??0)
  const ticket=a.firedAt??a.at??a
  if(old!==ticket){
   old=ticket;age=clock;line.copy(muzzle)
   right.set(-forward.z,0,forward.x)
   const p=a.points.find(p=>p.material===a.material)||a.points.at(-1)
   mark.set(p.x+(s.room?517:0),p.y,p.z-(s.room?95:0))
  }
  const life=Math.max(0,clock-age),u=Math.min(1,life/17)
  const eject=life-(a.id===9?4:a.id===16?5:0)
  brass.visible=gun&&a.id!==14&&eject>=0&&eject<19
  shell.visible=brass.visible&&a.id===9
  if(brass.visible){
   const t=eject/30
   brass.position.copy(line).addScaledVector(forward,a.id===9?-.45:a.id===16?-.68:-.19).addScaledVector(right,1.75*t+.047)
   brass.position.y+=t*(1.3-4.9*t)
   brass.rotation.set(t*31,t*27,t*13)
   brass.scale.y=shell.visible?.37:1
   if(shell.visible){
    shell.quaternion.copy(brass.quaternion)
    shell.position.copy(brass.position);shell.translateY(.026)
   }
  }
  fire.visible=star.visible=gun&&clock<3
  if(fire.visible){
   light.position.copy(muzzle)
   fire.position.copy(muzzle).addScaledVector(forward,.044)
   star.position.copy(fire.position)
   fire.scale.setScalar((a.id===9?.39:.23)*(1-clock*.27))
   const flare=a.id===16?.27:a.id===9?.22:.135
   star.scale.set(.051,flare*(1-clock*.19),.1)
   fire.material.opacity=1-clock*.25;star.material.opacity=1-clock*.31
   star.material.rotation=s.tick*1.42
  }
  for(let j=0;j<smoke.length;j++){
   const p=smoke[j]
   p.visible=gun&&(!simple||j<2)&&u<1
   if(!p.visible)continue
   p.position.copy(line).addScaledVector(forward,(.04+j*.043)+u*(a.id===16?.41:.14))
   p.position.y+=u*(.24+j*.056);p.position.x+=u*.12*Math.sin(j*8.1)
   p.position.addScaledVector(right,u*u*(s.weather==='rain'?.39:.14)+.03*Math.sin(j+u*5))
   p.material.rotation=j*2.61+u*.71
   const radius=.056+u*(a.id===9?.44:.23)
   p.scale.set(radius*(.74+.1*j),radius*1.22,1);p.material.opacity=(a.id===9?.34:.24)*(1-u)*(1-u*.6)
  }
  const kind=a.material,water=kind==='water'
  const tint=tints[kind]||tints.stone
  ring.visible=!!kind
  if(kind){
   ring.position.copy(mark);ring.quaternion.copy(cam.quaternion)
   if(water||Math.abs(mark.y-(s.room?0:s.y))<.08)ring.rotation.set(-Math.PI/2,0,0)
   ring.scale.setScalar(water?.12+u*.63:.066)
   ring.material.opacity=(1-u)*.76;ring.material.color.setHex(water?tint:0x201a16)
  }
  for(let j=0;j<chips.length;j++){
   const p=chips[j];p.visible=!!kind&&u<1&&(!simple||j<5)
   if(!p.visible)continue
   const a=j*2.4,v=u*(.3+j*.034)
   const pellet=s.pulse.points[j%s.pulse.points.length]
   const surface=pellet.material||kind
   if(surface==='air'||surface==='body'){p.visible=false;continue}
   const wood=surface==='wood'
   const spark=surface==='metal'
   p.material.color.setHex(spark&&j%2?0xffedaf:tints[surface]||tint)
   if(pellet.material)p.position.set(pellet.x,pellet.y,pellet.z)
   else p.position.copy(mark)
   p.position.addScaledVector(forward,-.38*v)
   p.position.x+=Math.cos(a)*v;p.position.z+=Math.sin(a)*v
   p.position.y+=v*(1.1+.53*Math.cos(j))-u*u*.94
   p.scale.set(surface==='glass'?.014:.006,spark?.065:surface==='glass'?.041:wood?.047:.018,surface==='glass'?.004:.012).multiplyScalar(1-u)
   p.rotation.set(a+u*4,j*.3,a)
  }
 }
}
