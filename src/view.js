import {actionPlace,population,walker,actionMotion} from './exposure.js'
import {behaviour} from './acting.js'
import {procession} from './procession.js'
import {escort,grade,motionLead} from './performance.js'
import {contactEffects} from './contact.js'
import {positionCamera} from './studio.js'
import {makeLens} from './lens.js'
import {lightState,lightCycle} from './evening.js'
import {advance} from './gait.js'
import {homeOf,remaining} from './journey.js'
import {T,V,skySea,loadTextures,group,pi} from './art.js'
import {actor} from './actors.js'
import {world} from './world.js'
import {approach,sites,targets,center,dist,clamp,delta,angle,sight} from './rules.js'
export async function init(canvas,high,onLoad){
 const renderer=new T.WebGLRenderer({canvas,antialias:high,powerPreference:'high-performance',preserveDrawingBuffer:false})
 renderer.shadowMap.enabled=high;renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18
 await loadTextures(high,onLoad)
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.045,570),sky=skySea(scene,high),chunks=world(scene)
 const effects=contactEffects(scene),crowd=procession(scene)
 const present=makeLens(renderer,high,scene,cam)
 const flashLamp=new T.PointLight(0xbce5fd,0,11,1.8)
 scene.add(flashLamp)
 const prints=Array.from({length:6},()=>{
  let p=new T.Mesh(new T.CircleGeometry(1,24),new T.MeshBasicMaterial({color:0x171e25,transparent:true,opacity:0,depthWrite:false}))
  scene.add(p);p.visible=false;return p
 })
 const hero=actor('hero',high),friends={},foes=[]
 scene.add(hero.rig)
 for(let k of 'BDE'){let a=actor(k,high);friends[k]=a;scene.add(a.rig)}
 function spawn(style){
 let o=actor('dead',high,style)
 o.style=style;o.rig.visible=false;foes.push(o);scene.add(o.rig);return o
 }
 for(let i=0;i<6;i++)spawn(i)
 let spot=new T.SpotLight(0xffeacd,38,17,.46,.7,1.35)
 scene.add(spot,spot.target)
 let soft=new T.PointLight(0xffd2aa,5.5,7,1.75),rim=new T.PointLight(0x8dbbcc,4.4,4,1.85);scene.add(soft,rim)
 let lantern=new T.PointLight(0xffac49,0,6,1.65);scene.add(lantern)
 spot.penumbra=.65
 let spill=new T.PointLight(0xffb76d,0,10.8,1.55)
 scene.add(spill)
 let detail=high?1:.81
 function resize(){
 let w=innerWidth,h=innerHeight;cam.aspect=w/h;cam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,(high?1920:1280)/Math.max(w,h))*detail)
 renderer.setSize(w,h,false)
 }
 resize();window.addEventListener('resize',resize)
 let dangerZoom=0,inspection=0,tick=0,step=0,low=0,fov=52,run=0,follow=1.66,lastArea='',lastFrame=0,slow=0,fast=0
 let owner,anglePrev=0,twist=0,exertion=0,lastX,lastZ,accTravel=0,travel=0
 let titleTime=0,focus=0,poseTime=0
 function draw(s,ui,dt,speed){
 let title=ui.mode==='home',ending=ui.mode==='end',talk=ui.mode==='talk'
 let studio=ui.mode==='studio'?ui.studio:null
 let night=lightState(s,title?titleTime:tick,title,studio&&studio.time!=='auto'?studio.time:ui.time)
 let freeze=!!studio||['pause','help','credits','settings','mapPause','ask'].includes(ui.mode)
 if(ui.reduced)lightCycle.sim.value=0
 else if(freeze)lightCycle.sim.value=poseTime
 effects.update(s,title,ui.reduced)
 if(studio)dt=0
 let t=title?titleTime:freeze?poseTime:tick
 if(!freeze){poseTime=t;tick+=dt;titleTime+=dt}
 if(!freeze&&!title&&dt>0){
 slow=dt>(high?.034:.05)?slow+dt:Math.max(0,slow-dt)
 fast=dt<.023?fast+dt:0
 if(slow>3&&detail>(high?.74:.68)){detail-=.12;slow=0;resize()}
 if(fast>10&&detail<(high?.98:.8)){detail+=.1;fast=0;resize()}
 }
 let dam=(a,b,c=8)=>T.MathUtils.damp(a,b,c,dt)
 low=dam(low,s.crouch?1:0,13);run=dam(run,clamp((speed-2.3)/2,0,1));
 let hands=s.exposure||ui.photo||ui.mode==='act'||talk?1:s.recorder&&s.tick-s.recorder.at<17?.83:0
 let posX=s.room?517+s.room.x:s.x,posZ=s.room?-95+s.room.z:s.z,jump=(s.hop||0)/19,lift=Math.sin(pi*jump),arc=((s.vaultHeight||1.4)-.36)*lift
 posX+=(s.vaultX||0)*jump;posZ+=(s.vaultZ||0)*jump
 if(owner!==s){owner=s;anglePrev=s.facing;twist=0;exertion=0;lastX=posX;lastZ=posZ;travel=accTravel=0;step=0}
 if(!freeze&&!title){
  let moved=Math.hypot(posX-lastX,posZ-lastZ)
  if(moved<2.39&&!jump)accTravel+=moved
  const prev=travel
  travel=dam(travel,accTravel,34);step+=advance(travel-prev,run,low)
  lastX=posX;lastZ=posZ
  twist=dam(twist,clamp(delta(s.facing,anglePrev)/Math.max(.006,dt)*.117,-1,1),9)
  anglePrev=motionLead(anglePrev,s.facing,dt)
  exertion=dam(exertion,Math.max(1-s.energy/100,run*.62),2.8)
 }
 hero.photo(!title&&talk?ui.print||null:!title&&ui.photo&&ui.print?.complete?ui.print:null,!title&&!!s.exposure)
 hero.rig.position.set(posX,s.y*(s.room?0:1)+.014+arc,posZ);hero.rig.rotation.y=-anglePrev
 if(!title)hero.pose(t,step,speed,low,delta(anglePrev,s.yaw),hands,lift,{grade:grade(s),camera:+!!s.exposure,injury:Math.max(0,1-s.hp/80),flinch:actionMotion(s,'hurtAt',14),exchange:talk?.8:0,slide:actionMotion(s,'dodgeAt',12),shove:actionMotion(s,'shoveAt',14),carry:Object.keys(s.bag||{}).length*.16,twist,winded:exertion,rail:(jump-.5)*Math.hypot(s.vaultX||0,s.vaultZ||0),drop:1.16+arc-(s.vaultHeight||1.4)})
 hero.rig.visible=!s.hide
 let h=(s.room?0:s.y)+1.58-.34*low+arc*(ui.reduced?.18:.62)
 const yaw=s.yaw,pitch=s.pitch
 let a=Math.sin(yaw),c=Math.cos(yaw)
 inspection=dam(inspection,s.exposure?.68:ui.photo?1:ui.mode==='act'?.68:0,7)
 dangerZoom=dam(dangerZoom,ui.alert&&!ui.reduced&&!s.room?1:0,3.4)
 let dest=1.88+run*.38-low*.23-inspection*.42+dangerZoom*.26,side=Math.min(.57,cam.aspect*.3*dest)
 let first=new V(posX,h,posZ),right=new V(c,0,a),forward=new V(a*Math.cos(pitch),Math.sin(pitch),-c*Math.cos(pitch))
 let pivot=first.clone().addScaledVector(right,side),pos=pivot.clone().addScaledVector(forward,-dest)
 for(let k=0;k<10;k++){
 let groundOffset=pos.y-s.y
 if(s.room?(s.room.trip>=0||Math.abs(pos.x-517)<4.59&&Math.abs(pos.z+95)<4.56):sight(s,pos,h-s.y,0,.16)&&groundOffset>.24)break
 dest*=.78;side*=.83
 pos=first.clone().addScaledVector(right,side).addScaledVector(forward,-dest)
 }
 follow=Math.min(dest,dam(follow,dest,10));if(follow<.57)hero.rig.visible=false
 cam.position.copy(first).addScaledVector(right,side).addScaledVector(forward,-follow)
 if(!ui.reduced)cam.position.y+=Math.sin(step*2)*.012*Math.min(1,speed*.5)
 cam.rotation.set(pitch,-yaw,0,'YXZ')
 fov=dam(fov,52+run*4-inspection*6+dangerZoom*3,12)
 if(title){
 const extra=ui.reduced?0:Math.sin(t*.087)*.039
 focus=dam(focus,ui.focus==='album'?1:ui.focus==='settings'?-.65:ui.focus==='chapters'?.48:0,2.5)
 hero.rig.position.set(22.88,.023,cam.aspect>1?1.25:.77);hero.rig.rotation.y=-1.67
 hero.pose(t,0,0,0,.14*Math.sin(t*.66))
 cam.position.set(21,1.67,.43+extra+(ui.reduced?0:focus*.16))
 cam.lookAt(61,3.35,.14+extra*4)
 fov=48
 }
 if(ending&&s.finish==='escape'){
 cam.position.set(251.5+Math.sin(t*.17),4.26,9.81);cam.lookAt(246.7,1.62,23.91);hero.rig.visible=false
 }
 let anchor=s.team.at(-1)
 for(let k of 'BDE'){
 let a=friends[homeOf(s,k)],o=targets[k],index=s.team.slice().reverse().indexOf(k)
 a.lod(index<0?dist(s,o):talk||high||index===0?0:12,high);a.rig.visible=!title&&!s.room&&(!ending||s.finish!=='escape')
 if(index<0){
 a.rig.position.set(o.x+1.27,o.y,o.z+.1)
 if(dist(a.rig.position,s)>43)a.rig.visible=false
 a.rig.rotation.y=-angle(s.x-a.rig.position.x,s.z-a.rig.position.z);a.pose(t,k.charCodeAt(0),0,0,.1)
 }else{
 let goal=escort(s,index,a)
 let distNow=dist(goal,a.rig.position),back=dist(s,a.rig.position)<4&&speed<.1
 if(talk&&k===anchor){
 let x=targets[k].x,z=targets[k].z+.77
 hero.rig.position.set(x-.63,s.y,z);a.rig.position.set(x+.63,s.y,z)
 a.rig.rotation.y=1.79
 hero.rig.rotation.y=-1.83
 cam.position.set(x+.07+Math.sin(t*.53)*.064,s.y+1.58,z+1.84)
 cam.lookAt(x,s.y+1.36,z)
 fov=42
 }else if(!freeze){
 let jump=distNow>8
 if(distNow<=.09&&back){
  let yaw=-angle(s.x-a.rig.position.x,s.z-a.rig.position.z)
  a.rig.rotation.y=motionLead(a.rig.rotation.y,yaw,dt*.36)
 }
 if(distNow>.09){
 let ratio=jump?1:Math.min(1,dt*(speed+1.9)/distNow)
 let target=-angle(goal.x-a.rig.position.x,goal.z-a.rig.position.z)
 a.rig.rotation.y+=delta(target,a.rig.rotation.y)*(jump?1:1-Math.exp(-dt*12))
 a.phase=(a.phase||0)+advance(jump?0:distNow*ratio,run,low)
 a.rig.position.lerp(new V(goal.x,goal.y+.02,goal.z),ratio)
 }}
 if(!talk&&dist(a.rig.position,cam.position)<.77)a.rig.visible=false
 if(talk&&k!==anchor)a.rig.visible=false
 a.pose(t,(a.phase||0)+index,distNow>.18&&!talk?Math.max(speed,1):0,low,talk?Math.sin(t*2.4)*.15:back?.12*Math.sin(t+index):.29*Math.sin(t*.87+index),talk?.46+.22*Math.sin(t*4):0,0,{grade:grade(s),exchange:talk?.73:0})
 }}
 crowd([],t)
 for(const mark of prints)mark.visible=false
 for(let o of foes)o.rig.visible=false
 if(title){
 for(let i of [0,1]){
 let o=foes[i],stride=t*(i?1.06:1.27)+i
 o.rig.visible=true;o.lod(8,high);o.rig.rotation.set(0,0,0);o.rig.scale.set(i?.917:1,i?.955:1,1)
 o.rig.position.set(29.33+i*4.79+.48*Math.cos(stride)-.36*Math.sin(stride),.014,-.58+i*1.87+.12*Math.sin(.59*t+i))
 o.rig.rotation.y=pi/2+.19*Math.sin(.6*t+i);o.pose(t,-.28+stride,.19+.14*Math.cos(stride),0,.16*Math.sin(t*.9+i),.18)
 }
 }else if(!talk&&(!s.room||s.room.field)&&!(ending&&s.finish==='escape')){
 let viewer=walker(s)
 let visible=population(s).concat((s.faint||[]).filter(e=>e.place===actionPlace(s))).filter(e=>dist(e,viewer)<(high?68:46)).sort((a,b)=>dist(a,viewer)-dist(b,viewer)).filter((e,i)=>i<(high?30:12)||dist(viewer,e)<13)
 let nearby=visible.filter((e,i)=>i<(high?5:3)||dist(e,viewer)<(high?12:8)||e.fell!==undefined)
 crowd(visible.filter(e=>!nearby.includes(e)),t)
 for(let e of nearby){
 let kind=Number.isInteger(e.kind)&&e.kind>=0&&e.kind<8?e.kind:0,scale=[1,.958,1.066,.982,1.03,.937,1.086,1.031][kind]
 let o=foes.find(a=>a.owner===e&&a.style===kind)||foes.find(a=>!a.rig.visible&&a.style===kind&&!nearby.includes(a.owner))||spawn(kind)
 o.owner=e;o.rig.visible=true
 o.lod(dist(viewer,e),high);o.rig.scale.set([1,.87,1.14,.98,.94,.96,1.24,.89][kind],scale,scale)
 let waking=e.riseAt!==undefined?1-T.MathUtils.smoothstep(s.tick-e.riseAt,0,23):!e.awake?1:0
 let drop=e.fell===undefined?0:T.MathUtils.smoothstep(s.tick-e.fell,0,[24,18,22,31,27,20,34,19][kind])
 if(drop>.24)o.shade.visible=false
 if(drop>.24){
  const mark=prints.find(p=>!p.visible)
  if(mark){
   mark.visible=true
   mark.rotation.set(-pi*.5,-e.face,0,'YXZ')
   mark.scale.set(.358,1.09,.29)
   mark.material.opacity=.32*drop*(1-T.MathUtils.smoothstep(s.tick-e.fell,80,116))
   mark.position.set(e.x+.81*Math.sin(e.face)+(s.room?517:0),e.y+.043,e.z-.81*Math.cos(e.face)-(s.room?95:0))
  }
 }
 let sink=e.fell===undefined?0:T.MathUtils.smoothstep(s.tick-e.fell,88,116)*.85
 o.rig.position.set(e.x+(s.room?517:0),e.y+.013-(kind===3?waking*.81:0)+.21*drop-sink,e.z-(s.room?95:0))
 o.rig.rotation.set(-1.52*drop,-e.face+drop*.12*(kind%3-1),drop*(kind%2?-.16:.09),'YXZ')
 let sleep=!e.awake&&(kind===3||kind===4),lunge=e.reach>0?Math.min(1,.39+e.reach*3):e.ai==='chase'?.47:.09,glance=e.suspicion>0?delta(e.face,angle(viewer.x-e.x,viewer.z-e.z)):0
 o.pose(t+(e.id||'AD').charCodeAt(1)+(e.pack||0)*.37,(e.local||0)*[1.31,.99,1.14,1.27,1.23,1.21,.96,1.43][kind]+(e.pack||0),sleep?0:e.pace??(e.ai==='chase'?3.52:e.suspicion?.18:.9),(kind===3||kind===4)?waking:0,glance,lunge,0,{action:behaviour(e,s.tick),drop,seed:e.tempo*29||0,grade:!s.room&&e.area?grade({...e,facing:e.face}):0})
 }
 }
 cam.fov=fov+(cam.aspect<1?12:0)
 let focusRange=studio?positionCamera(studio,s,cam,hero,new V()):talk?2.34:0
 cam.updateProjectionMatrix();cam.updateMatrixWorld()
 spot.visible=!title&&s.lamp;spot.position.copy(first);spot.target.position.copy(first).addScaledVector(forward,8)
 soft.position.set(cam.position.x-1,cam.position.y+.4,cam.position.z+.4)
 rim.position.copy(hero.rig.position).addScaledVector(right,1.55).addScaledVector(forward,.56);rim.position.y+=2.15
 const search=targets[s.area]
 lantern.intensity=0
 if(!s.room&&!title&&search&&'ADF'.includes(s.area)){
 lantern.position.set(search.x,search.y+1.86,search.z-.89)
 lantern.intensity=7+.58*Math.sin(t*4.1)
 }
 let brightness=(s.room?.96:title?1.21:s.weather==='storm'?1.05:1.29)+night*.32
 soft.intensity=3.53-night*1.43
 rim.intensity=4.6+night*1.17
 lantern.intensity*=lightCycle.power.value
 spot.intensity=s.room?21:32+night*15
 flashLamp.intensity=0
 if(!title&&!ui.reduced&&s.tick-s.printAt<5){
  spot.visible=true;spot.intensity=100*(1-(s.tick-s.printAt)/5)
  flashLamp.position.copy(hero.rig.position).addScaledVector(forward,.76);flashLamp.position.y+=1.45
  flashLamp.intensity=42*(1-(s.tick-s.printAt)/5)
 }
 let walk=posX>19&&posX<88&&Math.abs(posZ)<7&&!s.room
 let lightX=28+20*clamp(Math.round((posX-28)/20),0,2)
 spill.position.set(lightX,4.68,-5.29)
 spill.intensity=walk?31*night*lightCycle.power.value:0
 renderer.toneMappingExposure=dam(renderer.toneMappingExposure,brightness,2)
 sky(cam,t,s,title,s.room?.trip<0,ui.reduced);chunks(s,cam,high,t,title,talk)
 document.body.classList.toggle('raining',!s.room&&(s.weather==='rain'||s.weather==='storm'))
 present(night,focusRange,ui.lens!==false)
 }
 function project(x,y,z){
 let p=new V(x,y,z).project(cam)
 return {left:(p.x+1)*50,top:(1-p.y)*50,inside:p.z<1&&p.z>0&&Math.abs(p.x)<.95&&Math.abs(p.y)<.9}
 }
 return {foot:effects.step,draw,project,renderer,cam,scene,present,resize,maxPhotoEdge:high?1920:1280}
}

