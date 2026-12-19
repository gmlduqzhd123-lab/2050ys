import {T,V} from './art.js'
const {smoothstep:blend,lerp}=T.MathUtils
export function joining28(progress){
 const reach=blend(progress,.15,.43)*(1-blend(progress,.74,.94))
 return {reach,grip:blend(progress,.36,.5)*(1-blend(progress,.71,.86)),lift:blend(progress,.48,.76),step:blend(progress,.72,.97)}
}
// Work in the parent frame so the wrist can meet the same point on different rigs.
const down=new V(0,-1,0)
export function support(actor,index,palm,weight){
 const {arm,elbow,wrist}=actor.puppet.parts[index]
 const target=arm.parent.worldToLocal(palm.clone()).sub(arm.position)
 const a=.302,b=.262,r=T.MathUtils.clamp(target.length(),.08,a+b-.001)
 const along=(r*r+a*a-b*b)/(2*r)
 const axis=target.normalize(),bend=new V(0,-1,.08)
 bend.addScaledVector(axis,-bend.dot(axis)).normalize()
 const upper=axis.clone().multiplyScalar(along).addScaledVector(bend,Math.sqrt(Math.max(0,a*a-along*along)))
 const q=new T.Quaternion().setFromUnitVectors(down,upper.clone().normalize())
 const fore=axis.multiplyScalar(r).sub(upper).applyQuaternion(q.clone().invert()).divide(arm.scale).normalize()
 arm.quaternion.slerp(q,weight)
 elbow.quaternion.slerp(new T.Quaternion().setFromUnitVectors(down,fore),weight)
 wrist.rotation.x=lerp(wrist.rotation.x,-.25,weight)
 wrist.rotation.z*=1-weight
 const mid=arm.userData.bend?.mid
 if(mid)mid.quaternion.identity().slerp(elbow.quaternion,.5)
}
// Stage on the same patch of ground and viewing axis as the following conversation.
// No simulation coordinates, inventory or party members are changed by this pose.
export function meeting28(hero,person,cam,point,ground,t,progress,reduced){
 const {reach,grip,lift,step}=joining28(progress)
 const x=point.x,y=ground,z=point.z+.77
 const downLook=blend(progress,.09,.28)*(1-blend(progress,.58,.86))
 const sink=.34*(1-lift)
 const stride=reduced?0:Math.sin(Math.PI*step)
 hero.rig.visible=person.rig.visible=true
 hero.rig.position.set(x-.496-.055*step,y+.014,z)
 person.rig.position.set(x+.49+.06*step,y+.014,z-.088*(1-step))
 hero.rig.rotation.y=-1.72-.11*step
 person.rig.rotation.y=1.72+.07*step
 const h=hero.puppet,f=person.puppet
 h.head.rotation.x-=.21*downLook+.09*(1-lift)
 f.head.rotation.x-=.15*downLook
 h.body.rotation.x-=.13*reach
 f.waist.position.y-=sink*.59
 f.body.rotation.x-=sink*.32
 for(const part of f.parts){
  part.hip.rotation.x+=sink*1.81+.26*stride*part.d
  part.knee.rotation.x-=sink*3.7+.22*stride
  part.ankle.rotation.x+=sink*1.89
 }
 const target=new V(x+.046-.077*lift,y+1.015+.145*lift,z+.14)
 support(hero,1,target.clone().add(new V(-.077,.001,0)),reach)
 support(person,0,target.clone().add(new V(.073,-.004,0)),grip)
 const depth=Math.max(2.04,1.67/cam.aspect)
 cam.position.set(x+.08,y+1.51,z+depth)
 cam.lookAt(x,y+1.125,z)
 cam.fov=46
}
