import {detail42} from './detail42.js'
import {resizeQueue42} from './viewport42.js'
import {gpuSample42} from './frameBudget35.js'
import {jumpPose29} from './leap29.js'
import {bodyDistance,frameWeight,roomFov,clearPlayerView} from './camera23.js'
import {bayScene,buildBay32} from './bay23.js'
import {sparks23} from './sparks23.js'
import {across22,movingLimit} from './crowd22.js'
import {rescuePoint} from './passage22.js'
import {recordPose} from './hits22.js'
import {beamGain,exposureGain} from './atmosphere22.js'
import {weapons} from './armory.js'
import {ranged} from './gear19.js'
import {inside18} from './district18.js'
import {wind} from './combat17.js'
import {inspectModel} from './showcase14.js'
import {rememberCamera} from './target14.js'
import {resonance} from './resonance.js'
import {resetGeometry,cameraLimit,bodyClearance,clearFraction} from './clearance.js'
import {fieldCamera,bodyPose} from './bodycam.js'
import {nearbyWall} from './motion11.js'
import {warning} from './gestures.js'
import {receiver} from './receiver.js'
import {ridePoint} from './errands.js'
import {actionPlace,population,walker,actionMotion} from './exposure.js'
import {behaviour} from './acting.js'
import {procession} from './procession.js'
import {transfer,landing} from './animation.js'
import {photoObject} from './performance.js'
import {meeting28} from './meeting28.js'
import {indoorAlly} from './followRoom.js'
import {escortGoal,cameraBlocked} from './crossing.js'
import {grade,motionLead} from './performance.js'
import {contactEffects} from './contact.js'
import {positionCamera} from './studio.js'
import {makeLens} from './lens.js'
import {lightState,lightCycle} from './evening.js'
import {advance} from './gait.js'
import {motionFrames,followLimit} from './motionFrame.js'
import {homeOf,remaining} from './journey.js'
import {textures,T,V,skySea,loadTextures,group,pi} from './art.js'
import {actor} from './actors.js'
import {governor35,plan35,ratio35,roomy41,lite35,stable35} from './pace35.js'
import {world} from './world.js'
import {blocked,surface,approach,sites,targets,center,dist,clamp,delta,angle,sight} from './rules.js'
export async function init(canvas,high,onLoad,quality='auto',wide=high){
 const omit=new Set(new URLSearchParams(window.location.search).getAll('omit'))
 lightCycle.reflections.value=+!omit.has('reflection')
 let shadowFrame=0,wasTitle=true,throttle=false
 const renderer=new T.WebGLRenderer({canvas,antialias:high,powerPreference:stable35(quality)?'low-power':'high-performance',preserveDrawingBuffer:false})
 renderer.shadowMap.enabled=high&&!omit.has('shadow');renderer.shadowMap.autoUpdate=false;renderer.shadowMap.type=T.PCFSoftShadowMap
 // 셰이더 기록을 매번 되읽으면 그래픽 장치를 기다리게 되므로 점검할 때만 켠다.
 renderer.debug.checkShaderErrors=new URLSearchParams(window.location.search).has('gl')
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18
 await loadTextures(high,onLoad,t=>renderer.initTexture(t))
 resetGeometry()
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.045,570),sky=skySea(scene,high),chunks=world(scene)
 let echoes=[],lastWorld=null
 const beacon96=receiver(scene)
 const effects=contactEffects(scene),crowd=procession(scene)
 scene.add(cam)
 const handsView=fieldCamera(cam)
 const present=makeLens(renderer,high,scene,cam)
 const flashLamp=new T.PointLight(0xbce5fd,0,11,1.8)
 scene.add(flashLamp)
 const casing=new T.Mesh(new T.CylinderGeometry(.008,.009,.036,8),new T.MeshStandardMaterial({color:0xffcb72,metalness:.63,roughness:.26}))
 scene.add(casing)
 const prints=Array.from({length:6},()=>{
  let p=new T.Mesh(new T.CircleGeometry(1,24),new T.MeshBasicMaterial({color:0x171e25,transparent:true,opacity:0,depthWrite:false}))
  scene.add(p);p.visible=false;return p
 })
 const dialogue=group(scene),paper=photoObject(dialogue,true)
 const hero=actor('hero',high),friends={},foes=[]
 const impact23=sparks23(scene)
 const weaponsFX=resonance(scene,cam,hero.hand)
 scene.add(hero.rig)
 // 동료는 제목 화면에 나오지 않으므로 처음 필요할 때 만든다.
 const friend=k=>{
  if(!friends[k]){friends[k]=actor(k,high);scene.add(friends[k].rig)}
  return friends[k]
 }
 function spawn(style){
 let o=actor('dead',high,style)
 o.style=style;o.rig.visible=false;foes.push(o);scene.add(o.rig);return o
 }
 // The title and first plaza encounter share these two rigs.
 spawn(0);spawn(1)
 let spot=new T.SpotLight(0xffeacd,38,17,.46,.7,1.35)
 scene.add(spot,spot.target)
 let soft=new T.PointLight(0xffd2aa,5.5,7,1.75),rim=new T.PointLight(0x8dbbcc,4.4,4,1.85);scene.add(soft,rim)
 let lantern=new T.PointLight(0xffac49,0,6,1.65);scene.add(lantern)
 spot.penumbra=.65
 let spill=new T.PointLight(0xffb76d,0,10.8,1.55)
 scene.add(spill)
 let plan=plan35(quality,wide),adaptive=detail42()
 let pace=governor35(high&&!plan.plain),resolutionStep=0
 // 조준점과 대상 표시는 같은 화면 크기를 쓴다. HUD를 바꾼 직후 화면을 다시 재면
 // 브라우저가 프레임 중간에 배치를 강제로 다시 계산할 수 있다.
 const viewport={width:0,height:0}
 const changes=resizeQueue42(innerWidth,innerHeight)
 const gpu=gpuSample42(renderer.getContext())
 let allocations=0
 function resize(){
 const w=viewport.width=innerWidth,h=viewport.height=innerHeight
 cam.aspect=w/h;cam.updateProjectionMatrix()
 const pixelRatio=ratio35(plan,resolutionStep,w,h,devicePixelRatio,plan.roomy&&roomy41(navigator))
 // Avoid clearing and reallocating the canvas twice on a quality change.
 if(canvas.width!==Math.floor(w*pixelRatio)||canvas.height!==Math.floor(h*pixelRatio)||renderer.getPixelRatio()!==pixelRatio)
  {renderer.setDrawingBufferSize(w,h,pixelRatio);allocations++}
 }
 resize();window.addEventListener('resize',()=>{
  if(wide)resize()
  else changes.request(innerWidth,innerHeight,performance.now())
 })
 let zoom23=2.5,aim23=0
 let dangerZoom=0,inspection=0,tick=0,step=0,low=0,fov=52,run=0,follow=1.66,widen=0,lastRoom
 let owner,anglePrev=0,twist=0,exertion=0,lastX,lastZ,accTravel=0,travel=0
 let lampGain,shoulder=1,shoulderGoal=1,clearTime=0
 let spring=0,prevSpeed=0,boom=0,floorY=null,titleTime=0,focus=0,poseTime=0
 const motion=motionFrames()
 const bays=[],builders=[]
 let warming=null,stale=false
 function draw(s,ui,dt,speed,fraction=1){
  const eco=stable35(quality)||ui.stable37
 motion.begin(s,fraction)
 speed=motion.pace(speed)
 let title=ui.mode==='home',ending=ui.mode==='end',talk=ui.mode==='talk'
 let studio=ui.mode==='studio'?ui.studio:null
 textures.hairWet=+(s.weather==='rain'||s.weather==='storm')
 const join28=ui.mode==='act'&&ui.join28
 const wearable=!!(!join28&&s.bodyCam&&!s.room?.ride&&!s.hide&&!title&&!ending&&!studio&&!talk)
 let night=lightState(s,title?titleTime:tick,title,s.rehearsal&&!studio?'night':studio&&studio.time!=='auto'?studio.time:ui.time)
 if(canvas.classList.contains('veil35'))canvas.classList.remove('veil35')
 if(changes.pending&&changes.ready(performance.now())||stale||studio&&changes.pending){stale=false;resize()}
 else if(changes.pending&&(viewport.width!==innerWidth||viewport.height!==innerHeight)){
  viewport.width=innerWidth;viewport.height=innerHeight
  cam.aspect=innerWidth/Math.max(1,innerHeight);cam.updateProjectionMatrix()
 }
 ui.allocations42=allocations
 const mobile=ui.handheld42&&(quality==='auto'||quality==='tablet')
 if(!title&&!studio&&ui.mode==='play'&&dt>0){
  if(mobile){
   if(changes.pending)adaptive.pause()
   else if(adaptive.tick(ui.now42,ui.rate38||60,ui.cost42)&&resolutionStep!==adaptive.step){
    resolutionStep=adaptive.step;resize()
   }
   throttle=adaptive.level>0
  }else{
   if(pace.tick(dt,1/(ui.rate38||(eco?30:60)))){
    // 계산 시간이 길면 반복적인 해상도 감소로 얻는 것이 적다.
    const step=ui.cpu35?Math.min(1,pace.step):pace.step
    if(step!==resolutionStep){resolutionStep=step;resize()}
   }
   throttle=pace.level>0||ui.pressure35>0
  }
 }else{pace.pause();adaptive.pause()}
 ui.detail42=mobile?adaptive.level:0
 if(s.harbor23){
 document.body.classList.remove("scope24")
  const index=s.harbor23.road33?s.harbor23.road33.map?2:1:0
  const bay=bays[index]??=bayScene(renderer,high,index)
  ui.ultra35=quality==='ultra'
  ui.light35=lite35(quality)?3:Math.max(plan.plain||throttle?1:0,ui.pressure35||0)
  if(mobile)ui.light35=Math.min(2,Math.max(0,adaptive.level-1))
  lightCycle.reflections.value=+(!ui.ultra35&&ui.detail42<2&&!omit.has('reflection'))
  const sampling=gpu.start(ui.measure42)
  bay(s,ui,dt,speed,viewport,throttle||plan.plain||!high,motion)
  if(sampling)gpu.finish()
  ui.gpu42=gpu.ms
  // 실제 거리 길의 비는 장면 안에 그린다. 화면에 붙은 물방울 무늬는 다른 임무에서만 쓴다.
  document.body.classList.toggle('raining',s.weather==='rain'&&index!==2)
  return
 }
 let freeze=!!studio||['pause','help','credits','settings','mapPause','ask'].includes(ui.mode)
 const stressed=throttle||plan.plain
 lightCycle.reflections.value=+(!eco&&!omit.has('reflection')&&(!throttle||title||!!studio))
 if(ui.reduced)lightCycle.sim.value=0
 else if(freeze)lightCycle.sim.value=poseTime
 beacon96(s,title,ui.reduced)
 effects.update(s,title,ui.reduced)
 if(studio)dt=0
 // At night the directional key is weak. Share its map across frames.
 renderer.shadowMap.needsUpdate=wasTitle!==title||owner!==s||talk||!!studio||(++shadowFrame%(throttle?5:night>.62||wearable?3:stressed||title||quality==='auto'?2:1)===0)
 wasTitle=title
 let t=title?titleTime:freeze?poseTime:tick
 if(!freeze){poseTime=t;tick+=dt;titleTime+=dt}
 let dam=(a,b,c=8)=>T.MathUtils.damp(a,b,c,dt)
 low=dam(low,s.crouch?1:0,13);run=dam(run,clamp((speed-2.3)/2,0,1));
 let hands=s.exposure||ui.photo||ui.mode==='act'&&!join28||talk?1:s.recorder&&s.tick-s.recorder.at<17?.83:0
 const point=motion.pose(s.room||s),fy=s.room?0:point.y
 const {air,rise,shadowDrop,cameraRise}=jumpPose29(s,motion,ui,wearable)
 let posX=point.x+(s.room?517:0),posZ=point.z-(s.room?95:0),jump=motion.jump(s.hop||0)/19,lift=Math.sin(pi*jump),arc=((s.vaultHeight||1.4)-.36)*lift
 posX+=(s.vaultX||0)*jump;posZ+=(s.vaultZ||0)*jump
 const entered=owner!==s||lastRoom!==s.room
 if(entered){lastRoom=s.room;widen=0;lampGain=null;floorY=null;spring=boom=prevSpeed=clearTime=0;shoulder=shoulderGoal=1;owner=s;anglePrev=s.facing;twist=0;exertion=0;lastX=posX;lastZ=posZ;travel=accTravel=0;step=0}
 if(!freeze&&!title){
  let moved=Math.hypot(posX-lastX,posZ-lastZ)
  if(moved<2.39&&!jump)accTravel+=moved
  const prev=travel
  travel=dam(travel,accTravel,34);step+=(s.backstep?-1:1)*advance(travel-prev,run,low)
  lastX=posX;lastZ=posZ
  const stride=motion.stride(s)
  if((!s.room||s.room.front)&&stride!=null)step=stride
  twist=dam(twist,clamp(delta(s.facing,anglePrev)/Math.max(.006,dt)*.117,-1,1),9)
  anglePrev=motionLead(anglePrev,s.facing,dt)
  exertion=dam(exertion,Math.max(1-s.energy/100,run*.62),2.8)
 }
 const exchangeTime=ui.talkTime||0
 const lookDown=talk?T.MathUtils.smoothstep(exchangeTime,.62,1.42)*(1-T.MathUtils.smoothstep(exchangeTime,2.46,3.26)):0
 const pass=talk?T.MathUtils.smoothstep(exchangeTime,.35,1.6)*(1-T.MathUtils.smoothstep(exchangeTime,2.95,3.8)):0
 dialogue.visible=talk&&exchangeTime<4.09
 hero.photo(!title&&ui.photo&&ui.print?.complete?ui.print:null,!title&&!!s.exposure)
 hero.rig.position.set(posX,fy+.014+arc+rise,posZ);hero.rig.rotation.y=talk?-1.83:-anglePrev
 const handX=point.x+.78*Math.sin(s.facing),handZ=point.z-.78*Math.cos(s.facing)
 const wall18=!title&&(s.room?.front?!inside18(s.room.field,handX,handZ,.21)||!across22(s.expedition18,s.room,{x:handX,z:handZ},.2):!!bodyClearance(s.room,handX,handZ,s.room?0:s.y,false,.18)||!s.room&&blocked(handX,handZ,.17))
 const navigating=ui.follow?.active&&!ui.follow.backing&&!talk&&!ending
 const gaze=navigating&&!ui.follow.looking?ui.follow.heading:motion.yaw(s.yaw)
 if(!title)hero.pose(t,step,speed,low,delta(anglePrev,gaze),hands,lift,{air29:air,shadowDrop,lead25:navigating,side25:ui.follow?.side,reverse30:ui.follow?.reverse,indoor24:!!s.room,wet24:s.weather==='rain',wall18,kg22:weapons[s.loadout?.selected]?.kg,tool19:s.loadout?.selected||0,ranged18:ranged(s.loadout?.selected),reload18:s.loading18?Math.sin(Math.PI*s.loading18.left/s.loading18.span):0,plant:s.plant,grip:s.handPose,aimReady:s.loadout&&s.mode!=='free'&&population(s).some(e=>dist(e,walker(s))<6.5&&!e.fell),flash:s.pulse,talk:talk?exchangeTime:null,down:lookDown,pass,field19:!!s.room?.front,world:(!s.room||!!s.room.front)&&!talk,mass:(s.gear?.length||0)+Object.keys(s.bag||{}).length,wet:night,rain:textures.hairWet,pack:s.gear?.includes("pack"),supplies:s.kits>0||!!s.bag?.power||!!s.bag?.water,listen:s.lookUntil>s.tick?s.lookPan:0,grade:grade(s),aimAge:s.exposure?.held/30||0,pitch:s.pitch,camera:+!!s.exposure,injury:Math.max(0,1-s.hp/80),flinch:actionMotion(s,'hurtAt',14),exchange:talk?.8:0,slide:actionMotion(s,'dodgeAt',12),shove:s.pulse?wind(s.pulse.age):actionMotion(s,'shoveAt',14),carry:Object.keys(s.bag||{}).length*.16,twist,winded:exertion,rail:(jump-.5)*Math.hypot(s.vaultX||0,s.vaultZ||0),drop:1.16+arc-(s.vaultHeight||1.4)})
 hero.rig.visible=!s.hide
 if(floorY===null||Math.abs(fy-floorY)>1||ui.reduced)floorY=fy
 floorY=dam(floorY,fy,17)
 if(!freeze){
  const impulse=clamp(prevSpeed-speed,-2,2)*.012
  spring=dam(spring,0,12)+impulse;prevSpeed=speed
  boom=dam(boom,clamp(twist*.024,-.03,.03),5)
 }
 let h=Math.max(fy-.13,floorY)+1.58-.34*low+cameraRise+arc*(ui.reduced?.18:.62)
 const yaw=motion.yaw(s.yaw),pitch=motion.pitch(s.pitch)
 let a=Math.sin(yaw),c=Math.cos(yaw)
 inspection=dam(inspection,s.exposure?.68:ui.photo?1:ui.mode==='act'?.68:0,7)
 dangerZoom=dam(dangerZoom,ui.alert&&!ui.reduced&&!ui.steadyView&&!s.room?1:0,3.4)
 const freeCam=!title&&!studio&&!talk&&!ending&&!ui.photo&&!s.room?.ride
 const desiredZoom=freeCam?(ui.distance23??2.5):1.88
 zoom23=entered?desiredZoom:dam(zoom23,desiredZoom,14)
 aim23=dam(aim23,freeCam&&ui.aim23?1:0,16)
 const walkView=freeCam&&!wearable
 const framing=walkView?(1-aim23)*(1-inspection):0
 // Pivot below the shoulders in the normal view so a whole stride fits.
 h-=(cam.aspect<1?.59:.44)*framing*frameWeight(zoom23)*(1-.34*low)
 let dest=Math.max(.72,zoom23+(bodyDistance(zoom23)-zoom23)*framing+(ui.steadyView?0:run*.13)-low*.23-inspection*.42+dangerZoom*.12)
 dest+=(Math.min(1.28,dest)-dest)*aim23
 let side=Math.min(.57,cam.aspect*.3*dest)
 if(!ui.steadyView){side+=boom;dest-=spring}
 const requested=dest
 let first=new V(posX,h,posZ),right=new V(c,0,a),forward=new V(a*Math.cos(pitch),Math.sin(pitch),-c*Math.cos(pitch))
 const shoulderFree=sign=>{
  const eye=first.clone().addScaledVector(right,sign*side).addScaledVector(forward,-dest)
  return sight(s,eye,h-s.y,0,.25)&&cameraLimit(null,first,eye)===1
 }
 if(!ui.reduced&&!ui.fixed30&&!s.room&&!talk&&!title){
  if(!shoulderFree(shoulderGoal)&&shoulderFree(-shoulderGoal)){
   shoulderGoal=-shoulderGoal;clearTime=0
  }else if(shoulderGoal<0&&shoulderFree(1)&&shoulderFree(1.65)&&!ui.alert){
   clearTime+=dt
   if(clearTime>.4)shoulderGoal=1
  }else clearTime=0
 }else{shoulderGoal=1;clearTime=0}
 shoulder=dam(shoulder,shoulderGoal,10);side*=shoulder
 const probe=new V()
 const free=clearFraction(ratio=>{
  probe.copy(first).addScaledVector(right,side*ratio).addScaledVector(forward,-requested*ratio)
  if(s.room)return s.room.trip>=0||Math.abs(probe.x-517)<4.59&&Math.abs(probe.z+95)<4.56
  return probe.y-fy>.24&&sight(s,probe,h-s.y,0,.23)
 })
 // Test the entire requested boom before easing. A shortened boom must
 // not repeatedly cross the contact boundary while the player stands still.
 probe.copy(first).addScaledVector(right,side).addScaledVector(forward,-requested)
 if(!ui.steadyView)probe.y+=Math.sin(step*2)*.002*Math.min(1,speed*.5)-spring*.05
 probe.lerp(first,1-free)
 const checkWall=!talk&&!studio&&!title&&!ending&&!s.room?.ride
 dest=requested*free*(checkWall?limitView(s,first,probe):1)
 follow=followLimit(entered?null:follow,dest,dt)
 cam.position.copy(first).lerp(probe,free?follow/(requested*free):0)
 if(follow<.57||checkWall&&cam.position.distanceTo(first)<.64)hero.rig.visible=false
 cam.rotation.set(pitch,-yaw,0,'YXZ')
 fov=dam(fov,52+(ui.steadyView?0:run*1.3)-inspection*6+dangerZoom,9)
 if(title){
 const extra=ui.reduced?0:Math.sin(t*.087)*.039
 focus=dam(focus,ui.focus==='album'?1:ui.focus==='settings'?-.65:ui.focus==='chapters'?.48:0,2.5)
 hero.rig.position.set(22.88,.023,cam.aspect>1?1.25:.77);hero.rig.rotation.y=-1.67
 hero.pose(t,0,0,0,.14*Math.sin(t*.66))
 cam.position.set(21,1.67,.43+extra+(ui.reduced?0:focus*.16))
 cam.lookAt(61,3.35,.14+extra*4)
 fov=48
 }
 if(s.room?.ride&&!studio){
  const c=ridePoint(s.room.ride,motion.time(s.tick))
  hero.rig.visible=false
  cam.position.set(517+c.x-2.82*Math.sign(s.room.ride.to),c.y+1.19,-95+c.z+3.42)
  cam.lookAt(517+c.x,c.y-.21,-95+c.z-.55)
  const elapsed=s.tick-s.room.ride.start
  if(!ui.reduced&&elapsed>45&&elapsed<121){
   cam.position.set(517+c.x,c.y+.16,-95+c.z+.42)
   cam.lookAt(517+c.x+Math.sign(s.room.ride.to)*1.24,c.y-.51,-95+c.z-3)
  }
  fov=57
 }
 if(ending&&s.finish==='escape'){
 cam.position.set(251.5+Math.sin(t*.17),4.26,9.81);cam.lookAt(246.7,1.62,23.91);hero.rig.visible=false
 }
 let anchor=s.team.at(-1)
 if(title)for(const a of Object.values(friends))a.rig.visible=false
 else for(let k of 'BDE'){
 let a=friend(homeOf(s,k)),o=targets[k],index=s.team.slice().reverse().indexOf(k)
 if(s.room){
  const a18=s.expedition18
  const ally=s.room.front?(k!=='B'?null:a18.aided?a18.escort22:{x:rescuePoint(a18).x+.76,z:rescuePoint(a18).z-.28,face:-2.63,phase:0,pace:0}):indoorAlly(s,index)
  a.rig.visible=false
  if(!ally||title||ending)continue
  const p=a.rig.position
  const snap=dist(p,{x:517+ally.x,z:-95+ally.z})>1.45
  p.set(517+ally.x,.014,-95+ally.z)
  if(cameraBlocked(cam.position,forward,p))continue
  a.rig.visible=true
  a.lod(cam.position.distanceTo(p),high)
  a.rig.rotation.y=snap?-ally.face:motionLead(a.rig.rotation.y,-ally.face,dt)
  a.pose(t,ally.phase+index,ally.pace,low,.17*Math.sin(t*.83+index),0,0,{waiting:s.waiting})
  continue
 }
 a.lod(index<0?dist(s,o):talk?0:dist(s,s.party?.[k]||s),high);a.rig.visible=!title&&!s.room&&(!ending||s.finish!=='escape')
 if(index<0){
 a.rig.position.set(o.x+1.27,o.y,o.z+.1)
 if(dist(a.rig.position,s)>43)a.rig.visible=false
 a.rig.rotation.y=-angle(s.x-a.rig.position.x,s.z-a.rig.position.z);a.pose(t,k.charCodeAt(0),0,0,.1)
 }else{
 const person=s.party?.[k]||escortGoal(s,index)
 const back=dist(s,person)<4&&speed<.1
 if(talk&&k===anchor){
 let x=targets[k].x,z=targets[k].z+.77
 const card=transfer(exchangeTime)
 dialogue.position.set(x+card.x,s.y+card.y,z+card.z)
 paper(ui.print?.naturalWidth?ui.print:null,false,card)
 hero.rig.position.set(x-.59,s.y,z);a.rig.position.set(x+.59,s.y,z)
 a.rig.rotation.y=1.79
 hero.rig.rotation.y=-1.83
 const reaction=ui.reduced?0:T.MathUtils.smoothstep(exchangeTime,2.72,3.91)
 cam.position.set(x+.08+(ui.reduced?0:.065*Math.sin(exchangeTime*.69))-.18*reaction,s.y+1.54,z+Math.max(1.62,1.44/cam.aspect))
 cam.lookAt(x+.093*reaction,s.y+1.39-.081*lookDown+.042*reaction,z)
 fov=42-(ui.reduced?0:3.1*lookDown+4*reaction)
 }else if(!freeze){
 const snap=dist(a.rig.position,person)>6
 a.rig.position.set(person.x,person.y+.014,person.z)
 a.rig.rotation.y=snap?-(person.face??s.facing):motionLead(a.rig.rotation.y,-(person.face??s.facing),dt)
 a.phase=person.phase??0
 }
 if(!talk&&!studio&&!s.room){
  const obscure=cameraBlocked(cam.position,forward,a.rig.position)
  const side=index%2?-1:1
  a.offset=dam(a.offset||0,obscure?.82*side:0,9)
  const p=a.rig.position,q=p.clone().addScaledVector(right,a.offset)
  if(surface(q.x,q.z)&&!blocked(q.x,q.z,.29)&&!bodyClearance(null,q.x,q.z,p.y,false,.29)&&sight(p,q,.52,.52,.19))p.copy(q)
  if(cam.position.distanceTo(p)>67||Math.hypot(cam.position.x-p.x,cam.position.z-p.z)<.32)a.rig.visible=false
 }
 if(talk&&k!==anchor||join28)a.rig.visible=false
 a.pose(t,(a.phase||0)+index,talk?0:person.pace||0,low,talk?Math.sin(t*2.4)*.15:back?.12*Math.sin(t+index):.29*Math.sin(t*.87+index),talk?.46+.22*Math.sin(t*4):0,0,{grade:grade(s),talk:talk?exchangeTime:null,down:lookDown,pass,exchange:talk?.73:0,world:!s.room&&!talk,sign:person.yieldUntil>s.tick?.9:s.exitPath==='film'&&!s.listReady&&index===0?.74:0,waiting:s.waiting})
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
 if(lastWorld!==s){echoes=[];lastWorld=s}
 for(const e of s.faint||[])if(!echoes.includes(e))echoes.push(e)
 echoes=echoes.filter(e=>e.place===actionPlace(s)&&(s.tick-e.fell<116||dist(e,viewer)<16&&Math.abs(delta(s.yaw,angle(e.x-viewer.x,e.z-viewer.z)))<1.55)).slice(-8)
 let visible=population(s).concat(echoes).filter(e=>dist(e,viewer)<(high?68:46)).sort((a,b)=>dist(a,viewer)-dist(b,viewer)).filter((e,i)=>i<(high?30:12)||dist(viewer,e)<13)
 let nearby=visible.filter((e,i)=>i<(stressed?2:high?5:3)||dist(e,viewer)<(stressed?6:high?12:8)||e.fell!==undefined||e.uid===s.exposure?.uid)
 // Keep nearby threats animated even at the camera edge.
 nearby=nearby.filter((e,i)=>i<2||dist(e,viewer)<8||Math.abs(delta(s.yaw,angle(e.x-viewer.x,e.z-viewer.z)))<1.49)
 if(omit.has('crowd'))nearby=[]
 for(let e of nearby){
 let kind=Number.isInteger(e.kind)&&e.kind>=0&&e.kind<8?e.kind:0,scale=[1,.958,1.066,.982,1.03,.937,1.086,1.031][kind]
 let o=foes.find(a=>a.owner===e&&a.style===kind)||foes.find(a=>!a.rig.visible&&a.style===kind&&!nearby.includes(a.owner))||spawn(kind)
 o.owner=e;o.rig.visible=true
 o.lod(dist(viewer,e),high&&(!stressed||nearby.indexOf(e)<2),stressed&&nearby.indexOf(e)>=2&&e.uid!==s.exposure?.uid);o.rig.scale.set(e.elite?1.46:[1,.87,1.14,.98,.94,.96,1.24,.89][kind],e.elite?1.24:scale,scale)
 let waking=e.riseAt!==undefined?1-T.MathUtils.smoothstep(s.tick-e.riseAt,0,23):!e.awake?1:0
 let drop=e.fell===undefined?0:T.MathUtils.smoothstep(s.tick-e.fell,0,[24,18,22,31,27,20,34,19][kind])
 const land=drop?landing(e,s.room):{turn:0,incline:0}
 if(drop>.24)o.shade.visible=false
 if(drop>.24){
  const mark=prints.find(p=>!p.visible)
  if(mark){
   mark.visible=true
   mark.rotation.set(-pi*.5+land.incline,-e.face-land.turn,0,'YXZ')
   mark.scale.set(.358,1.09,.29)
   mark.material.opacity=.32*drop
   mark.position.set(e.x+.81*Math.sin(e.face+land.turn)+(s.room?517:0),e.y+.043+.81*Math.sin(land.incline),e.z-.81*Math.cos(e.face+land.turn)-(s.room?95:0))
  }
 }
 const push=e.pushed?1-T.MathUtils.smoothstep(s.tick-e.pushedAt,0,9):0

 const roll=T.MathUtils.smoothstep(drop,.1,1),settle20=drop>.73?.032*Math.sin((drop-.73)*Math.PI/.27):0
 const enemy=motion.pose(e)
 o.rig.position.set(enemy.x+(s.room?517:0)+(e.pushed?.x||0)*push,enemy.y+.013+.192*roll+settle20,enemy.z-(s.room?95:0)+(e.pushed?.z||0)*push)
 o.rig.rotation.set((-1.55+land.incline)*roll+settle20,-enemy.face-land.turn*T.MathUtils.smoothstep(drop,0,.57),roll*(kind%2?-.09:.07),'YXZ')
 let sleep=!e.awake&&(kind===3||kind===4),lunge=e.reach>0?.36+.64*warning(e,s.room):e.ai==='chase'?.47:.09,glance=e.suspicion>0?delta(e.face,angle(viewer.x-e.x,viewer.z-e.z)):0
 o.pose(t+((e.id||'AD').charCodeAt(1)||61)+(e.pack||0)*.37,(enemy.local||0)*[1.31,.99,1.14,1.27,1.23,1.21,.96,1.43][kind]+(e.pack||0),sleep?0:e.pace??(e.ai==='chase'?3.52:e.suspicion?.18:.9),(kind===3||kind===4)?waking:0,glance,lunge,0,{lit22:s.lamp&&dist(e,viewer)<7&&Math.abs(delta(s.yaw,angle(e.x-viewer.x,e.z-viewer.z)))<.34,brace22:e.brace22,struck22:e.struck22,brace19:kind===0&&s.room?.front&&!inside18(s.room.field,e.x-.76,e.z,.22),tell19:warning(e,s.room),recover19:clamp(((e.missUntil||0)-s.tick)/14,0,1),limp18:e.limpUntil>s.tick,weakArm18:e.numbUntil>s.tick,zone:e.zone,stumble:e.offBalance!=null&&s.tick-e.offBalance<14?Math.sin(Math.PI*(s.tick-e.offBalance)/14):0,evade:e.elite&&e.dodgeAt?e.dodgeSide*clamp(1-Math.abs(s.tick-e.dodgeAt-1)/13,0,1):0,hitAge:e.impact==null?99:s.tick-e.impact,side:e.hitSide,elite:!!e.elite,action:behaviour(e,s.tick),blocked:!s.room&&dist(e,viewer)<8&&nearbyWall(e),recovery:e.missUntil>s.tick?Math.sin(Math.PI*(e.missUntil-s.tick)/26):0,cue:clamp(((e.windup??s.tick)-s.tick)/12,0,1),corner:clamp(delta(angle(viewer.x-e.x,viewer.z-e.z),e.face),-1,1),stagger:e.life===1&&kind===6?clamp((e.stun-s.tick)/55||0,0,1):0,search:e.ai==="search",drop,braced:e.braced?Math.sin(push*pi):0,reach:warning(e,s.room),seed:e.tempo*29||0,grade:!s.room&&e.area?grade({...e,facing:e.face}):0})
 if(dist(e,viewer)<(stressed?8:12)&&!sleep&&e.fell===undefined&&(dist(e,viewer)<2.5||Math.abs(delta(angle(e.x-viewer.x,e.z-viewer.z),s.yaw))<1.58))recordPose(s,e,o)
 }
 }
 if(wearable){
  hero.rig.visible=false
  bodyPose(cam,first,forward,yaw,pitch,step,run,speed,twist,ui.steadyView,t,spring)
  const safe=limitView(s,first,cam.position)
  if(safe<1)cam.position.lerp(first,1-safe)
 }
 const scoped24=!!(wearable&&s.loadout?.selected===16&&ui.aim23&&!s.loading18)
 document.body.classList.toggle('scope24',scoped24)
 cam.fov=(wearable?74+(ui.steadyView?0:run*1.3)-inspection*12-(2.5-zoom23)*7:fov)+(cam.aspect<1?12:0)-aim23*(scoped24?42:wearable?17:12)
 // Widen only for real obstructions, not the lag in the zoom spring.
 const correction=framing>0&&hero.rig.visible?(roomFov(cam.fov,requested,dest)-cam.fov)*framing:0
 widen=entered?correction:dam(widen,correction,ui.steadyView?6:13)
 if(framing>0)cam.fov+=widen
 if(join28){
  const k=join28.k,person=friend(homeOf(s,k))
  person.lod(0,high)
  meeting28(hero,person,cam,targets[k],s.y,t,join28.u,ui.reduced)
 }
 const gunTip=handsView(wearable&&!scoped24,s,ui,dt,step,run)
 let focusRange=studio?positionCamera(studio,s,cam,hero,new V()):talk?2.34:0
 cam.updateProjectionMatrix();cam.updateMatrixWorld()
 if(!title&&!talk&&!ending&&!studio){
  const palm=wearable?new V(.16,-.136,-.52).applyMatrix4(cam.matrixWorld):hero.hand.getWorldPosition(new V())
  if(s.room){palm.x-=517;palm.z+=95}
  rememberCamera(s,project,palm)
 }
 spot.visible=!title&&s.lamp;spot.position.copy(first);spot.target.position.copy(first).addScaledVector(forward,8)
 soft.position.set(cam.position.x-1,cam.position.y+.4,cam.position.z+.4)
 rim.position.copy(hero.rig.position).addScaledVector(right,1.55).addScaledVector(forward,.56);rim.position.y+=2.15
 const search=targets[s.area]
 lantern.intensity=0
 if(!s.room&&!title&&search&&'ADF'.includes(s.area)){
 lantern.position.set(search.x,search.y+1.86,search.z-.89)
 lantern.intensity=4.4+.41*Math.sin(t*4.1)
 }
 let brightness=(s.room?.front?1.23:s.room?.96:title?1.21:s.weather==='storm'?1.05:1.29)+night*.46
 soft.intensity=3.53-night*.49
 rim.intensity=4.6+night*2.73
 lantern.intensity*=lightCycle.power.value
 spot.angle=s.gear?.includes('diffuser')?.76:.46
 spot.intensity=s.room?21:32+night*15
 if(wearable){
  const wide=s.gear?.includes('diffuser')
  spot.angle=wide?.64:.365;spot.penumbra=.47
  spot.position.copy(cam.position).addScaledVector(right,.06).addScaledVector(forward,.22)
  spot.target.position.copy(spot.position).addScaledVector(forward,7)
  spot.target.position.y+=ui.reduced?0:.086*Math.sin(step*2)*Math.min(1,speed/2.4)
  spot.intensity=s.room?.field?47:s.room?24:64
  soft.intensity=1.74
  brightness*=s.lamp?.85:.99
 }else spot.penumbra=.65
 if(spot.visible){
  const gain=beamGain(s.room,s.room||s,h,forward,population(s))
  lampGain=lampGain==null?gain:exposureGain(lampGain,gain,dt)
  spot.intensity*=lampGain
  spot.penumbra=Math.max(spot.penumbra,.74-.26*lampGain)
  soft.intensity+=.42*(1-lampGain)
 }else lampGain=null
 flashLamp.intensity=0
 casing.visible=!!(!title&&!ui.reduced&&s.pulse&&!s.pulse.blocked&&[8,9,15,16].includes(s.pulse.id)&&s.pulse.age<18)
 if(casing.visible){
  const u=s.pulse.age/30
  casing.position.copy(first).addScaledVector(right,.186+1.31*u).addScaledVector(forward,.42-.32*u)
  casing.position.y=Math.max(fy+.026,casing.position.y-.21+1.46*u-7.7*u*u)
  casing.rotation.set(31*u,2.6,22*u)
 }
 if(s.pulse&&!s.pulse.blocked&&!talk&&!title&&!ui.reduced&&s.pulse.age<7&&(s.pulse.id<=3||casing.visible||s.pulse.id===14)){
  flashLamp.position.copy(first).addScaledVector(forward,.65)
  flashLamp.color.setHex([0x64d6ba,0xffc578,0xa884ff,0xff8855][s.pulse.id]||0xffb364)
  flashLamp.intensity=(1-s.pulse.age/7)*(ranged(s.pulse.id)?Math.max(0,15-s.pulse.age*7):s.pulse.id===1?11:6)
 }else flashLamp.color.setHex(0xbce5fd)
 if(!title&&!ui.reduced&&s.tick-s.printAt<5){
  spot.visible=true;spot.intensity=100*(1-(s.tick-s.printAt)/5)
  flashLamp.position.copy(hero.rig.position).addScaledVector(forward,.76);flashLamp.position.y+=1.45
  flashLamp.intensity=42*(1-(s.tick-s.printAt)/5)
 }
 let walk=posX>19&&posX<88&&Math.abs(posZ)<7&&!s.room
 let lightX=28+20*clamp(Math.round((posX-28)/20),0,2)
 spill.position.set(lightX,4.68,-5.29)
 spill.intensity=walk?31*night*lightCycle.power.value:0
 if(!s.room&&s.area==='D'&&s.exitPath!=='dark'){
  spill.position.set(113.66,2.5,-3.93)
  spill.intensity=(9+23*night)*lightCycle.power.value
 }
 if(s.room?.front){
  const cold=s.room.field==='G'?T.MathUtils.smoothstep(-s.room.z,4,10):0
  spill.position.set(posX+1.7,4.6,posZ-3);spill.intensity=night*23+(s.room.field==='G'?18:6)+6*cold
  spill.color.setRGB(1-.65*cold,.59+.17*cold,.24+.76*cold);brightness+=.16-.16*cold
 }else if(s.room?.field==='P'||s.room?.field==='G'){
  const pub=s.room.field==='P'
  spill.position.set(517+clamp(Math.round((posX-517)/4.4),-1,1)*4.4,2.19,-95+clamp(posZ+95-1.9,0,9))
  spill.intensity=pub?14.3:8.2
  spill.color.setHex(pub?0xffad6a:0xd2effd)
  brightness+=.13
 }else spill.color.setHex(0xffb76d)
 if(!s.room&&s.area==='A'&&!title){
  spill.position.set(.59,.68,-1.91);spill.intensity=8+night*33;spill.color.setHex(0xff9d3b)
 }
 if(s.room?.front){
  const c=s.room.field
  lantern.position.set(517,4.71,-82)
  lantern.intensity=(c==='G'?39:c==='H'||c==='J'?61:c==='P'?23:0)+(s.expedition18.base20?.light||s.expedition18.powered?42:0)
  lantern.color.setHex(c==='G'?0xffe0b9:c==='P'?0xffb675:0xd6f3ff)
 }else lantern.color.setHex(0xffac49)
 if(s.room?.front){
  const a=s.expedition18
  if(a.blackout22&&!a.cleared)lantern.intensity*=.18
  if(a.beacon22){
   lantern.position.set(517+a.beacon22.x,.96,a.beacon22.z-95)
   lantern.intensity=21;lantern.color.setHex(0xffedbb)
  }
 }
 if(!s.room&&s.area==='E'&&!title){
  spill.position.set(181.4,4.22,-68.6);spill.intensity=(7+night*18)*lightCycle.power.value
 }
 if(!s.room&&s.area==='F'&&!title){
  spill.position.set(238,4.14,-.29);spill.intensity=(3+11*night)*lightCycle.power.value
 }
 // Keep shader light counts stable through flashlight switches and gun flashes.
 if(!spot.visible)spot.intensity=0
 spot.visible=true
 if(omit.has('light'))for(const l of [soft,spot,rim,spill,lantern,flashLamp])l.visible=false
 renderer.toneMappingExposure=dam(renderer.toneMappingExposure,brightness,s.room?.trip<0?1.29:2)
 sky(cam,t,s,title,s.room?.trip<0,ui.reduced,stressed);chunks(s,cam,high&&!stressed,t,title,talk)
 const end23=weaponsFX(s,t,!join28&&!title&&!talk&&!studio&&!ending&&!ui.photo&&!s.hide,wearable,ui.reduced)
 if(s.pulse)impact23(s,!title&&!ending&&!talk&&!studio&&!ui.reduced&&!ui.photo,(gunTip||end23)?.getWorldPosition(new V())||flashLamp.position,forward,cam,stressed,flashLamp)
 else impact23(s,false,null,null,cam)
 document.body.classList.toggle('raining',!s.room&&(s.weather==='rain'||s.weather==='storm'))
 clearPlayerView(foes,hero.rig,cam.position,walkView&&hero.rig.visible)
 present(night,focusRange,ui.lens!==false,wearable?(ui.reduced?.28:1):0,ui.reduced?0:t)
 }
 function project(x,y,z){
 let p=new V(x,y,z).project(cam)
 // Undo the radial UV mapping so the focus cue stays over the actor.
 const amount=cam.userData.warp
 if(amount&&Math.max(Math.abs(p.x),Math.abs(p.y))<1.2){
  const radius=.25*(p.x*p.x+p.y*p.y)
  let gain=1
  for(let i=0;i<4;i++)gain=1/(1+amount*(radius*gain*gain*.30-.095))
  p.x*=gain;p.y*=gain
 }
 return {left:(p.x+1)*50,top:(1-p.y)*50,inside:p.z<1&&p.z>0&&Math.abs(p.x)<.95&&Math.abs(p.y)<.9}
 }
 // 설정에서 화질을 바꾸면 바로 적용한다. 그림자와 테두리 다듬기, 먼 곳의 세밀함은 다음 실행부터 바뀐다.
 // 크기를 바꾸면 그림이 지워지므로 메뉴 뒤의 장면이 남도록 다음에 그릴 때 바꾼다.
 const setQuality=q=>{
  quality=q;plan=plan35(q,wide);adaptive=detail42();pace=governor35(high&&!plan.plain)
  throttle=false;resolutionStep=0;stale=true
 }
 // 제목 화면 뒤의 거리를 한 구역씩 만든다. 남은 것이 있으면 참을 준다.
 const prepareTitle=s=>chunks.title({x:21,z:.43},s,high)
 // at 은 처음 서 있을 자리다. 그 둘레의 거리도 미리 만든다.
 const prepareCoast=(road=false,at=null)=>{
  const index=Number(road)
  if(warming){
   const step=warming.next()
   if(!step.done)return step.value
   warming=null
  }
  if(bays[index])return at&&bays[index].near?.(at)?'첫 거리를 준비하고 있습니다.':undefined
  const builder32=builders[index]??=buildBay32(renderer,high,road)
  const start=performance.now()
  let step
  do{
   step=builder32.next()
   if(step.done){
    bays[index]=step.value
    builders[index]=null
    warming=bays[index].warm()
    return '첫 장면을 준비하고 있습니다.'
   }
  }while(performance.now()-start<6)
  return step.value
 }
 const prepareWorld=(s,ask)=>chunks.fill(s,high,ask)
 return {motion,viewport,prepareCoast,prepareCrew44:()=>bays[2]?.prepareCrew44(),prepareTitle,prepareWorld,setQuality,get pace(){return pace.level},inspectModel,foot:effects.step,draw,project,renderer,cam,scene,present,resize,maxPhotoEdge:high?1920:1280}
}

function limitView(s,from,to){
 const safe=cameraLimit(s.room,from,to)
 return s.room?.front?Math.min(safe,movingLimit(s.expedition18,from,to)):safe
}
