import {insert32} from './hit32.js'
import {device23} from './finish23.js'
import {melee,recoil19,contactTick} from './gear19.js'
import {prop18,worn18} from './models18.js'
import {boatHook} from './resonance.js'
import {group,box,ball,cyl,beam,T,mesh,mat} from './art.js'

// A compact instant camera mounted in the player's hands. Local -Z is forward.
// The back window and the gloved fingertips rise together when the shutter is held.
export function fieldCamera(cam){
 const rig=group(cam),body=group(rig),shell='metal:686862',edge='metal:797b6e',rubber=0x241f1b
 const brown='cloth:71422b',black='cloth:272624'
 box(body,shell,0,0,0,.172,.108,.068,.011)
 box(body,edge,0,.042,0,.175,.027,.069,.006)
 box(body,0x0d1414,-.01,-.008,.036,.107,.074,.008,.004)
 box(body,0x304540,-.01,-.008,.041,.095,.064,.003)
 box(body,'lit:74af9e',-.031,.014,.043,.046,.0014,.001)
 for(let j=0;j<3;j++)box(body,'lit:a9e5d0',.019+.006*j,.014,.043,.004,.005,.001)
 for(let j=0;j<2;j++)box(body,edge,-.009,.065,.01,.063-j*.006,.021,.035+j*.009,.004)
 box(body,0x0c1211,-.009,.065,.034,.051,.015,.005)
 for(let i=0;i<3;i++)cyl(body,i===1?edge:rubber,0,.004,-.038-i*.016,.048-i*.004,.048-i*.004,.022,22).rotation.x=Math.PI/2
 cyl(body,rubber,.055,.062,0,.016,.016,.012,20)
 cyl(body,'metal:b2ae91',-.063,.06,.004,.015,.015,.012,20)
 for(let j=0;j<12;j++)box(body,0x232627,.055+.015*Math.sin(j*.524),.063,.015*Math.cos(j*.524),.003,.01,.003)
 for(let j=0;j<3;j++)cyl(body,edge,.058,.009-j*.018,.037,.005,.005,.004,12).rotation.x=Math.PI/2
 const led=ball(body,'lit:e6b457',.063,.033,.036,.0026,.0026,.002)
 const fingers=[],palms=[]
 for(let side of [-1,1]){
  const hand=group(rig,.091*side,-.014,.014)
  hand.rotation.z=side*.15;palms.push(hand)
  beam(hand,brown,[.092*side,-.17,.19],[.021*side,-.038,.02],.053,14)
  beam(hand,black,[.043*side,-.066,.067],[.024*side,-.037,.029],.047,16)
  ball(hand,black,.006*side,-.013,.009,.033,.057,.034,14)
  for(let j=0;j<4;j++){
   const joint=group(hand,side*.014,.034-.017*j,-.016)
   joint.rotation.z=side*(.22-j*.085)
   ball(joint,black,0,0,-.009,.012,.01,.024,12)
   ball(joint,rubber,-.012*side,0,-.03,.019,.009,.011,11)
   if(side===1&&!j)fingers.push(joint)
  }
  ball(hand,black,-.012*side,.003,.032,.015,.039,.013,14).rotation.z=side*.87
  beam(hand,0x826a4e,[.029*side,-.013,.018],[.029*side,.017,-.003],.001,5)
 }
 const portable=worn18(rig,true)
 const notch=new T.Vector3()
 const hook=boatHook(rig,.152,'lit:f78656');hook.position.set(.123,.056,-.108);hook.rotation.z=-.28
 const device=group(rig,.06,.003,.026)
 box(device,edge,0,0,0,.036,.038,.022,.003)
 const core=ball(device,'lit:96e6cb',0,0,.012,.013,.013,.008,10)
 const disc=mesh(device,new T.TorusGeometry(.014,.002,5,20),0x7e8a7b,0,0,.014)
 const coils=[0,1,2,3].map(i=>device23(device,i,.026))
 const round=group(rig)
 cyl(round,'metal:c64525',0,0,0,.011,.011,.054,10)
 cyl(round,'metal:e2b267',0,.03,0,.012,.012,.014,10)
 let blend=0,lower27=0
 rig.visible=false
 return function update(on,s,ui,dt,step,run){
  rig.visible=!!on
  if(!on)return
  blend=T.MathUtils.damp(blend,s.exposure||ui.photo||ui.aim23||s.track36?1:s.pulse?.age<9?.54:0,13,dt)
  const w=ui.reduced?0:1,h=Math.tan(cam.fov*Math.PI/360)*.36
  const swim=w*(.004+.007*run)*(1-blend*.8)
  rig.position.set(Math.min(.126,h*cam.aspect*.43)*(1-blend)+swim*Math.sin(step),-h+.034+h*.31*blend+swim*Math.cos(step*2),-.36)
  rig.rotation.set(-.23+blend*.15,.145*(1-blend),-.092*(1-blend)+swim*2*Math.sin(step))
  const selected=s.loadout?.selected||0
  const tool=selected>=4&&!s.exposure&&s.mode!=='free'
  const long=tool&&!melee(selected)&&selected!==8&&selected!==14
  if(tool){
   rig.position.x-=.062*blend
   rig.position.y+=.021-.027*blend
   rig.rotation.x+=.13*(1-blend)
  }
  body.visible=!tool
  palms[1].position.set(.091,-.014,.014)
  palms[0].visible=!tool||long
  palms[0].position.set(long?.08:-.091,long?-.007:-.014,long?-.29:.014)
  if(tool&&s.loading18)palms[0].position.lerp(palms[1].position,.75*Math.sin(Math.PI*s.loading18.left/s.loading18.span))
  coils.forEach((c,i)=>{c.visible=selected===i;if(c.visible)c.rotation.z=s.tick*.014*w})
  if(w&&selected===9&&s.pulse?.age<12)palms[0].position.z+=.105*Math.sin(Math.PI*s.pulse.age/12)
  if(tool&&s.loading18){
   const u=Math.sin(Math.PI*s.loading18.left/s.loading18.span)
   rig.rotation.z-=.21*u
   palms[0].visible=true;palms[0].position.y-=.14*u
  }
  round.visible=!!(tool&&selected===9&&s.loading18&&!ui.reduced)
  if(round.visible){
   const reach=insert32(s.loading18)
   palms[0].position.set(-.024+.091*reach,-.137+.092*reach,-.118+.028*reach)
   round.position.copy(palms[0].position)
   round.position.y+=.043
   round.rotation.x=1.05+.51*reach
   round.rotation.z=.37*(1-reach)
  }
  const tip=portable(s,tool,ui.reduced)
  if(tip&&tool&&!melee(selected)&&!s.loading18){
   // Align the sight in camera coordinates, independent of viewport and zoom.
   const gun=tip.parent
   const settle=selected===9?15:selected===8?8:12
   const rest=s.pulse?T.MathUtils.smoothstep(s.pulse.age,0,settle):1
   const aim=blend*rest
   gun.rotation.y*=1-aim
   rig.rotation.x=T.MathUtils.lerp(rig.rotation.x,-gun.rotation.x,aim)
   rig.rotation.z*=1-aim
   notch.set(0,selected===16?.171:.121,0).multiply(gun.scale).applyQuaternion(gun.quaternion)
   notch.add(gun.position).applyQuaternion(rig.quaternion)
   rig.position.x=T.MathUtils.lerp(rig.position.x,-notch.x,aim)
   rig.position.y=T.MathUtils.lerp(rig.position.y,-notch.y,aim)
  }
  if(tool&&selected===16&&!s.loading18){
   const breath=.0026*w*Math.sin(s.tick*.084)*(1-.91*blend)
   rig.position.y+=breath;rig.rotation.x+=breath*.54
  }
  if(s.track36&&!s.loading18){
   rig.rotation.y-=s.track36.turn
   rig.rotation.x+=s.track36.lift
   rig.position.x+=Math.sin(s.track36.turn)*.24
   rig.position.y+=Math.sin(s.track36.lift)*.24
  }
  hook.visible=selected===3&&!s.exposure;hook.rotation.z=-.28+(s.pulse?.id===3?.82*Math.sin(Math.PI*s.pulse.age/16):0)
  device.visible=!!s.loadout&&selected<4&&s.mode!=='free'
  const tint=['lit:96e6cb','lit:e3ae48','lit:977add','lit:ff9367'][selected]||'lit:ebd39b'
  core.material=mat(tint)
  disc.scale.y=selected===2?.62:1;core.scale.x=selected===1?.01:.006
  if(s.loading18){
   const a=Math.sin(Math.PI*s.loading18.left/s.loading18.span)
   rig.position.y-=a*.021;rig.rotation.z-=a*.26
  }
  if(s.handPose){const dip=Math.sin(s.handPose.age*Math.PI/18);rig.position.y-=dip*.047;rig.rotation.z+=dip*.31}
  if(s.pulse){
   const {id,age,rebound}=s.pulse
   const arc=Math.sin(Math.PI*Math.min(1,age/(melee(id)?2*(rebound||(s.pulse.narrow?3:contactTick(id))):9)))
   const push=s.pulse.blocked?0:recoil19(id)
   const response=s.pulse.blocked?-.36*arc:push?push*Math.sin(Math.min(1,age/8)*Math.PI)*Math.exp(-age*.12):arc
   const mass=id===9?1.42:id===8?.82:id===4?1.13:id===13?1.58:1
   if(id===13){
    const recover=Math.sin(Math.PI*T.MathUtils.smoothstep(age,8,22))*w
    rig.rotation.z-=.55*arc*w+.23*recover
    rig.position.y-=.053*recover;rig.position.x-=.06*arc*w
   }
   rig.position.z+=response*.029*w*mass
   rig.rotation.x-=response*.164*w
   rig.rotation.y+=response*.035*w
  }
  lower27=T.MathUtils.damp(lower27,s.blocked27?1:0,20,dt)
  if(tool&&lower27>.001){
   rig.rotation.x-=.47*lower27
   rig.position.y-=.029*lower27
   rig.position.z+=.076*lower27
  }
  led.visible=!s.exposure||s.tick%9<5
  const pull=s.pulse?Math.max(0,1-s.pulse.age/6):0
  fingers[0].rotation.x=.28*pull
  fingers[0].position.z=-.016+.013*pull
  fingers[0].position.y=tool?.025-.004*blend:.066-.005*blend
  fingers[0].position.x=-.016
  return tip
 }
}
export function bodyPose(cam,first,forward,yaw,pitch,step,run,speed,twist,reduced,time,spring){
 const m=reduced?0:Math.min(1,speed/2.25),walk=Math.sin(step),bob=Math.cos(2*step)
 const turn=reduced?0:T.MathUtils.clamp(twist,-1,1)
 cam.position.copy(first).addScaledVector(forward,.057)
 cam.position.y-=.12
 cam.position.y+=m*(.003+.001*run)*bob+(reduced?0:.001*Math.sin(time*1.64)-spring*.07)
 cam.position.x+=m*.006*Math.cos(yaw)*walk;cam.position.z+=m*.006*Math.sin(yaw)*walk
 cam.rotation.set(pitch+.0015*bob*m-(reduced?0:spring*.055),-yaw+.0018*walk*m,turn*.006,'YXZ')
}
