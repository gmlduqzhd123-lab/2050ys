import {bike34} from './rides34.js'
import {buoy34,shops34} from './services34.js'
import {buildTown33} from './town33.js'
import {lightBudget35} from './lightBudget35.js'
import {buildTown35} from './town35.js'
import {open33} from './route33.js'
import {far35,height35,grade35,where35,tunnel35,vault35,indoors35} from './street35.js'
import {ceiling35} from './rooms35.js'
import {calm35} from './relief35.js'
import {shopRows32,stairs32,moor32} from './coast32.js'
import {pane29,asphalt29} from './harbor29.js'
import {shoulder39} from './mobileCamera39.js'
import {jumpPose29} from './leap29.js'
import {T,V,group,mesh,box,cyl,ball,beam,label,batch,flare,skySea,sleepScene} from './art.js'
import {cameraBudget35} from './cameraBudget35.js'
import {motionLead} from './performance.js'
import {chaseYaw} from './follow25.js'
import {travelGain43} from './touchRide43.js'
import {delta} from './rules.js'
import {clearFraction} from './clearance.js'
import {bodyDistance,frameWeight,roomFov,clearPlayerView,warmGhost33} from './camera23.js'
import {lightCycle} from './evening.js'
import {mission44,torch44} from './weather44.js'
import {conditions25} from './tide25.js'
import {facade25,shop25,debris25} from './street25.js'
import {arcadeDetail26,rollingGate26,stairway26} from './market26.js'
import {attackPose26} from './encounter26.js'
import {floor25,stores25,shopAt25} from './blocks25.js'
import {pickup24} from './handover24.js'
import {cache27,canRecover27} from './rain26.js'
import {upper27} from './pier27.js'
import {pumping32} from './signal32.js'
import {local24,street24,signs24} from './quay24.js'
import {position24,curve24,arcade24,alley26} from './shore24.js'
import {auto23,boat23} from './motors23.js'
import {barrier27,nearestDock,docks,towns,fleet,roadblocks,islands,supplies23,position23,gap,seaWork,walkable,cameraClear29,lensSpace35} from './drive23.js'
import {reverseView24} from './cockpit24.js'
import {shrub} from './foliage.js'
import {arms24,range26,muzzleHeight28} from './arsenal24.js'
import {fieldCamera} from './bodycam.js'
import {worn18} from './models18.js'
import {support} from './meeting28.js'
import {sparks23} from './sparks23.js'
import {poseRate35,poseDue35,poseRate42,crowd42,simple42} from './poseBudget35.js'
import {hangar43} from './skyline43.js'
import {lots43,onLot43} from './mobility43.js'
import {garage35,quietCar35,pristine35} from './models35.js'
import {kind35,ride35,slim35} from './rides35.js'
import {gait24,takeHold} from './life24.js'
import {actor} from './actors.js'
import {heroFight35,foeFight35} from './fight35.js'
import {contact35,front35} from './assault35.js'
import {loot35} from './loot35.js'
import {quick35,stock35,trunks35} from './items35.js'
import {spots35,resting35} from './spots35.js'
import {shower35,veilOf35} from './shower35.js'
import {scenes35,scenesOf35} from './scenes35.js'
import {jams35,jamGap35} from './jam35.js'
import {helped35} from './stage35.js'
import {people35,crew35} from './ending35.js'
const stone='stone:8d9190',iron='metal:33413f',glow='lit:ffca7d',wood='wood:886140',cyan='lit:63efd9'
const poleOffset=j=>j===3?1:[0,8].includes(j)?-13:3
function* waterfront(scene){
 yield '광장과 수산시장을 준비하고 있습니다.'
 const layout32=local24(scene);debris25(scene)
 const palette=['#254c53','#974932','#3b6256','#345073']
 const segments=[]
 for(let j=0;j<12;j++){
  const x=-136+j*30,g=group(scene,x)
  segments.push(g)
  box(g,stone,0,-1.55,-5,30,3,28,0,4)
  box(g,'rock:454949',0,-.026,-3,30,.05,15,0,3)
  for(let i=0;i<8;i++){
   box(g,stone,-13.125+i*3.75,-.026,6.72,3.716,.05,4.41,0,2)
   box(g,i%2?0xe8ad4a:iron,-13.125+i*3.75,-.15,8.949,3.75,.31,.15)
  }
  for(const d of [-1,1]){
   box(g,0xd9c584,0,.006,-3+d*.124,30,.011,.096)
   box(g,0xdedbd2,0,.006,-3+d*6.93,30,.012,.114)
  }
  for(let i=-2;i<=2;i++)box(g,0xebe1d8,i*6,.008,.75,2.72,.014,.102)
  for(let i=0;i<3;i++){
   const a=-10+10*i,idx=j*3+i,h=7+((idx*17)%5)*2.6
   const u0=x+a
   if(Math.abs(u0+132)<12||u0===-56||Math.abs(u0-110)<14)continue
   if([-86,-76,-66,-46,-36,14,24,54,94,144].includes(u0))shopRows32(g,a,u0)
   if(u0===-66){stairway26(g,a);stairs32(g,a);continue}
   const wall=['stone:b6a583','stone:6b807d','brick:8b5947','stone:c5bfb3'][idx%4]
   upper27(g,a,h,idx)
   const store=stores25.find(p=>p.x===u0)
   if(store){shop25(g,store,a,h,wall);continue}
   facade25(g,a,h,idx)
   box(g,wall,a,h*.5,-16.12,9.885,h,8.12,0,4)
   box(g,iron,a,h,-16.12,10.08,.27,8.41)
   box(g,stone,a+2,h+.56,-16,2.12,1.12,2.26)
   for(let n=0;n<3;n++){
    const u=a-3+n*3
    box(g,'metal:37434a',u,1.32,-12,2.86,2.65,.18)
    if((idx+n)%4===1){
     for(let k=-1;k<=1;k++)pane29(g,u+k*.88,1.38,-11.851,.88,2.3,k===0?3:idx%3)
     for(const d of [-1,1])box(g,iron,u+d*.52,1.38,-11.81,.059,2.38,.07)
     box(g,glow,u,2.42,-11.79,2.06,.04,.06)
     box(g,wood,u,.54,-11.79,2.58,.092,.24)
    }else for(let k=0;k<7;k++)box(g,0x576061,u,.33+k*.32,-11.9,2.86,.039,.047)
    for(let y=5.44;y+1<h;y+=2.75){
     box(g,iron,u,y,-11.96,2.25,1.64,.232)
     for(let d of [-1,1])pane29(g,u+d*.52,y,-11.822,.958,1.41,(n*17+idx+Math.floor(y))%7===0?2:(n+idx+(d+1)/2)%2)
     box(g,stone,u,y-.855,-11.716,2.51,.089,.42)
    }
   }
   label(g,signs24[idx],a,3.59,-11.88,8.67,1.26,palette[idx%4])
   for(let k=0;k<10;k++)box(g,k%2?0xded5bf:idx%2?0x9d5637:0x337776,a-4.05+.9*k,2.81,-11.62,.91,.081,.841).rotation.x=.26
   box(g,'metal:7a877e',a-3.9,4.64,-11.63,1.45,.826,.59)
   cyl(g,iron,a-3.91,4.64,-11.32,.343,.343,.07,14).rotation.x=Math.PI/2
  }
  // Keep the ship, market arch and angled gallery facade clear of utility runs.
  const landmark=[0,3,8].includes(j),poleX=poleOffset(j)
  cyl(g,iron,poleX,3.47,-11.76,.081,.103,7)
  beam(g,iron,[poleX,6.82,-11.7],[poleX,7.22,-8.15],.064)
  box(g,glow,poleX,7.2,-8.26,.518,.084,.936)
  if(!landmark)for(const d of [-1,1])for(let k=0;k<5;k++){
   const at=i=>[-15+6*i,6.74-.52*Math.sin(i*Math.PI/5),-11.5+d*.11]
   beam(g,iron,at(k),at(k+1),.021)
  }
  street24(g,j);batch(g)
  yield `해안도로를 준비하고 있습니다.  ${j+1} / 12`
 }
 yield '부두와 해상 표지를 배치하고 있습니다.'
 for(const [i,x] of docks.entries()){
  const g=group(scene,x,0,curve24(x))
  moor32(g)
  for(let n=0;n<22;n++)box(g,wood,0,-.091,9.22+n*.5,3.56,.176,.471)
  for(let d of [-1,1]){
   for(let n=0;n<4;n++)cyl(g,iron,d*1.72,-1.253,9.5+n*3.31,.136,.19,3.4)
   box(g,cyan,d*1.66,.009,14.5,.064,.024,10.94)
   for(let j=-2;j<=2;j++)box(g,0xf4e9ce,d*5.9,.01,j*1.24+.18,1.84,.014,.57)
   cyl(g,iron,d*2,2.52,8.6,.053,.053,5.6)
  }
  for(let d of [-1,1])label(g,(i?towns[i]:'여수항 서부')+' 선착장',0,4.35,8.6+d*.049,4.34,.857,'#145a66','#f0fffa',d<0?Math.PI:0)
  box(g,cyan,0,3.85,8.6,4.28,.069,.116)
  batch(g)
 }
 for(const [x,z,w,h] of roadblocks){
  const g=group(scene,x,0,z+curve24(x))
  box(g,stone,0,.48,0,w*2,.96,2*h,.1)
  for(let dir of [-1,1]){
   for(let n=-3;n<=3;n++)box(g,n%2?0xffa226:iron,dir*w,.52,n*h*.26,.04,.71,h*.255).rotation.x=dir*.31
   box(g,iron,w*dir*.77,.993,0,.24,.114,.24)
   cyl(g,glow,w*dir*.77,1.139,0,.074,.098,.212,8)
  }
  for(let j=-4;j<=4;j++)box(g,j%2?0xe69133:iron,w*j*.21,.79,h,.29,.3,.036).rotation.z=.29
  batch(g)
 }
 for(const [x,z,r] of islands){
  const g=group(scene,x,-1.5,z)
  // Layered granite shelves, asymmetric tree line, salt-worn stones near the water.
  const stone=new T.SphereGeometry(1,34,16),p=stone.attributes.position
  for(let i=0;i<p.count;i++){
   const u=p.getX(i),y=p.getY(i),v=p.getZ(i)
   const n=Math.sin(u*14+z)*Math.cos(v*17+x)+Math.sin(v*37+u*9)*.37
   p.setXYZ(i,u*r*(.92+.05*n),r*(y*.46+.046*n+u*.073),v*r*(.9+.08*n))
  }
  stone.computeVertexNormals();mesh(g,stone,'rock:665f53',0,-.19,0)
  for(let i=0;i<85;i++){
   const a=i*2.4,f=Math.sqrt(i/85),u=Math.cos(a)*r*f,v=Math.sin(a)*r*f
   if(f<.84){
    const h=r*(Math.sqrt(1-f*f)*.43+u/r*.075)+.49*Math.sin(i*7)
    const width=r*(.065+.052*Math.pow(Math.cos(11*i),2))
    for(let j=0;j<3;j++){
     const tree=cyl(g,[0x263d32,0x465533,0x394d31,0x263f36][(i+j)%4],u,h+j*width*.59,v,.06,width*(1-j*.19),width*1.86,7)
     tree.rotation.z=.19*Math.sin(i)
    }
    if(i%4===0)shrub(g,u,h+width*.67,v,width*1.21,i)
   }else{
    const rock=mesh(g,new T.DodecahedronGeometry(1),i%3?'rock:716a5e':'rock:958e80',u*.927,.06,v*.924)
    rock.rotation.set(i,.83*i,.22*i);rock.scale.set(r*.097,r*.085,r*.135)
   }
  }
  if(z===78){
   const side=x<100?1:-1
   box(g,stone,side*9,3.86,0,5.4,7.82,8.36,.07)
   box(g,iron,side*10,7.91,0,7,.69,8.46)
   box(g,0x464a4a,side*8,8.32,0,9.7,.28,8.15)
  }
  batch(g)
 }
 for(const d of [-1,1]){
  const x=d<0?-151:211
  box(scene,stone,x,.56,-1,.41,1.22,20)
  label(scene,'해안도로 종점',x-d*.25,1.53,-2,5,.96,'#7d3d2a','#fff',-d*1.57)
 }
 return {segments,layout32}
}
function markers(scene){
 const crates=supplies23.map(p=>{
  const g=group(scene,p.x,0,p.z+curve24(p.x))
  box(g,iron,0,.457,0,1.16,.86,.83,.056)
  box(g,0xce8238,0,.88,0,1.22,.14,.86)
  for(let d of [-1,1])box(g,cyan,d*.42,.47,0,.072,.923,.896)
  batch(g);return g
 })
 const winch=group(scene,pickup24.x,0,pickup24.z+curve24(pickup24.x))
 box(winch,'metal:3e4948',0,.39,0,1.1,.76,.68,.04)
 for(let j=0;j<8;j++)mesh(winch,new T.TorusGeometry(.22,.031,6,22),0xeea146,0,.79+j*.047,0).rotation.x=Math.PI/2
 label(winch,'구조용 인양 장치',0,1.72,0,1.92,.42,'#cd6d21','#fff')
 batch(winch)
 const jobs=seaWork.map(([key,name,p],i)=>{
  const g=group(scene,p.x,-1.18,p.z)
  if(i===0){
   // The swimmer is the same rig that climbs aboard and disembarks.
   mesh(g,new T.TorusGeometry(.55,.104,8,24),0xf48429).rotation.x=Math.PI/2
  }else if(i===1){
   box(g,wood,0,.21,0,1.63,.929,1.155)
   for(const d of [-1,1])box(g,glow,d*.51,.21,0,.085,.968,1.18)
  }else{
   box(g,'rust:744232',0,.18,0,6.87,1.56,3.28,.249)
   box(g,iron,-1,1.43,0,2.49,1.831,2.13)
   cyl(g,iron,-1,3,0,.079,.175,4.1)
   g.rotation.z=-.178
  }
  const post=cyl(g,i===2?'lit:ff9362':cyan,0,3.74,0,.024,.045,5.5)
  const top=mesh(g,new T.OctahedronGeometry(.42),post.material,0,6.45,0)
  return (d,t)=>{const done=d.done.includes(key),pull=i===0&&d.hoist24?.key==='구조';g.visible=(!done||i===2)&&!pull;post.visible=top.visible=!done;g.position.y=-1.235+.12*Math.sin(t*2.5+i);top.rotation.y=t}
 })
 const cache=group(scene,cache27.x,-1.17,cache27.z)
 box(cache,0xd27029,0,0,0,1.42,.81,1.09,.075)
 for(const d of [-1,1])box(cache,glow,d*.41,0,0,.125,.83,1.1)
 cyl(cache,iron,0,1.04,0,.035,.042,1.47)
 ball(cache,'lit:ffa52e',0,1.86,0,.181,.182,.18)
 batch(cache)
 // Keep the pickup on the stand until the fingers close around it.
 const token=group(scene)
 box(token,'leather:774231',0,0,0,.16,.105,.067,.014)
 box(token,cyan,0,0,.002,.037,.112,.07)
 batch(token)
 const palm=new V()
 return (d,t,hero)=>{
  cache.visible=canRecover27(d)
  if(cache.visible){cache.position.y=-1.12+.091*Math.sin(t*2);cache.rotation.z=.054*Math.sin(t)}
  const r=d.reach24,u=r?(30*t-r.start)/18:2
  const active=u>=0&&u<1&&hero.rig.visible&&d.seat<0
  const pending=p=>active&&u<.49&&p.x===r.x&&p.z===r.z
  winch.visible=!!d.run24&&!d.done.includes('구조')&&(d.run24.winch===-2||pending(pickup24))
  crates.forEach((g,i)=>g.visible=!d.found.includes(i)||pending(supplies23[i]))
  token.visible=active
  if(active){
   palm.set(-.012,-.084,0);hero.hand.localToWorld(palm)
   token.position.set(r.x,1.04,r.z+curve24(r.x,r.z)).lerp(palm,T.MathUtils.smoothstep(u,.19,.49))
   token.scale.setScalar(1-T.MathUtils.smoothstep(u,.81,.99))
   token.rotation.y=hero.rig.rotation.y
  }
  for(const update of jobs)update(d,t)
 }
}
function steerPose(hero,v,cab,forward,t,reduce=false){
 const {body,waist,parts}=hero.puppet
 hero.pose(t,0,0,0,v.steer*.37)
 hero.shade.visible=false
 hero.rig.position.set(v.x,cab.stand??cab.sit??cab.height-.645,v.z).addScaledVector(forward,-cab.z)
 hero.rig.position.x-=forward.z*cab.x
 hero.rig.position.z+=forward.x*cab.x
 // 손이 운전대를 잡기 전에 비탈의 높이와 기울기를 먼저 맞춘다.
 if(v.y35!==undefined){
  hero.rig.position.y+=v.y35-cab.z*Math.tan(v.lean35)
  hero.rig.rotation.set(v.lean35,-v.yaw,v.roll35,'YXZ')
 }
 waist.position.set(0,cab.stand?.84:0,0)
 waist.rotation.set(0,0,cab.grips?(cab.roll||0)*.8:0)
 body.rotation.set(cab.bike?cab.lean??-.29:-.06-v.tilt*.08,-v.steer*.14,cab.bike?(cab.roll||0)*.73:-v.steer*.07)
 for(const {hip,knee,ankle,arm,elbow,d} of parts){
  let foot=-.18
  if(cab.pedal){
   // 발이 발판을 따라 돈다. 골반에서 발판까지의 두 마디 각도를 푼다.
   const p=cab.pedal(d),down=cab.height-.645+.02-p.y-.095,ahead=cab.z-p.z,r=Math.min(.82,Math.hypot(down,ahead)),bend=Math.acos(T.MathUtils.clamp((r*r-.3445)/.34278,-1,1))
   hip.rotation.set(Math.atan2(ahead,down)+Math.atan2(.394*Math.sin(bend),.435+.394*Math.cos(bend)),0,.02*d);knee.rotation.set(-bend,0,0)
   foot=bend-hip.rotation.x-.12
  }else if(cab.stand){
   // 한 발은 앞에, 한 발은 뒤에 두고 무릎을 조금 굽혀 선다.
   const fore=d>0?1:-1,sway=reduce?0:.03*Math.sin(t*2.3+d);hip.rotation.set(.32*fore+.16+sway,0,-.075*d);knee.rotation.set(-.42-sway,0,0);foot=.26-.32*fore
  }else if(cab.bike){
   hip.rotation.set(.947,0,.29*d);knee.rotation.set(-1.42,0,0)
  }else{
   hip.rotation.set(1.43,0,.09*d);knee.rotation.set(-1.17,0,0)
  }
  ankle.rotation.set(foot,0,0)
  arm.rotation.set(.81-d*v.steer*.28,d*.1,d*.096)
  elbow.rotation.set(.97+d*v.steer*.19,0,-d*.12)
  if(cab.wheel){
   const grip=cab.wheel.localToWorld(cab.grips?new V(d*cab.grips[0],cab.grips[1],cab.grips[2]):new V(d*cab.radius*.92,cab.bike?.045:cab.radius*.38,.036))
   takeHold(parts[d>0?1:0],grip,1)
  }
 }
}
// Advance between frames while loading. Synchronous previews use the same builder.
export function bayScene(renderer,high,road=false){
 const builder=buildBay32(renderer,high,road)
 let step
 do{step=builder.next()}while(!step.done)
 return step.value
}
const coastGeometry={position24,curve24,floor25}
const lay35=new T.Quaternion(),tilt35=new T.Quaternion(),slope=new T.Vector3(),up35=new T.Vector3(0,1,0)
const flat=()=>0,dusk35=new T.Color(0x1c1712),tube35=new T.Color(0xf3eee2)
const townGeometry={position24:p=>({...p}),curve24:flat,floor25:flat}
// 규칙은 모두 땅에서 잰 높이로 계산한다. 화면에서만 실제 경사를 더한다.
const hillGeometry={...townGeometry,floor25:height35}
export function* buildBay32(renderer,high,road=false){
 const hill=road===2,{position24,curve24,floor25}=hill?hillGeometry:road?townGeometry:coastGeometry
 const lift=hill?height35:flat
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.055,520)
 scene.userData.rescueBay=true
 const sky=skySea(scene,high),shower=hill?shower35(scene,high):null
 // 미션 물체가 처음 화면에 들어올 때 셰이더 연결을 기다리지 않도록 현장 조명으로 미리 준비한다.
 const prime44=hill&&renderer.compileAsync?root=>renderer.compileAsync(root,cam,scene).catch(()=>{}):null
 const {segments,layout32,visit33,near}=hill?yield* buildTown35(scene,high,prime44):road?yield* buildTown33(scene):yield* waterfront(scene)
 yield hill?'이순신광장 주변을 준비하고 있습니다.':road?'이순신광장과 도심 경로를 준비하고 있습니다.':'시장 통로와 정박지를 준비하고 있습니다.'
 const trail=road?floorTrail34(scene):null
 const marketDetails=road?flat:arcadeDetail26(scene),gate=road?flat:rollingGate26(scene),updateMarkers=road?flat:markers(scene)
 const mirror=reverseView24(renderer,scene)
 const live25=road?flat:weather25(scene,segments)
 const garage=hill?yield* garage35(scene):null
 const hangar=hill?yield* hangar43(scene,renderer):null
 // 같은 차종이 먼 주차장에도 있을 수 있다. 정차 복제본은 지오메트리와 재질을 공유한다.
 const lots=garage?lots43.map(p=>{
  const stock=garage[p.model34]
  const body=group(scene),near=stock.parked.clone(),far=stock.quiet.clone()
  near.visible=far.visible=true
  body.add(near,far)
  body.position.set(p.x,height35(p.x,p.z),p.z)
  body.rotation.set(Math.atan(grade35(p.x,p.z,p.yaw)),-p.yaw,Math.atan(grade35(p.x,p.z,p.yaw+Math.PI/2)),'YXZ')
  body.updateMatrix();body.matrixAutoUpdate=false;body.visible=false
  return {p,body,near,far}
 }):[]
 const models=[],count=hill?0:road?3:fleet.length
 for(let i=0;i<count;i++){
  yield `${road?"차량":"차량과 선박"}을 준비하고 있습니다.  ${i+1} / ${count}`
  const root=group(scene)
  if(road&&i<2){
   const base=group(root),other=group(root),original=auto23(base,i),special=i===0?bike34(other):auto23(other,i,true)
   other.visible=false
   models.push({root,update:(car,...args)=>{
    const active=!!car.model34
    base.visible=!active;other.visible=active
    return (active?special:original)(car,...args)
   }})
  }else models.push({root,update:(i<3?auto23:boat23)(root,i)})
 }
 yield road?'생존자와 장비를 준비하고 있습니다.':'구조대원과 인양 장치를 준비하고 있습니다.'
 const beamLight=new T.SpotLight(0xffe2a5,127,28,.51,.618,1.48)
 beamLight.castShadow=high&&renderer.shadowMap.enabled
 beamLight.shadow.mapSize.set(512,512)
 beamLight.shadow.normalBias=.019
 beamLight.shadow.bias=-.00032
 beamLight.shadow.camera.near=.34
 const crowd=crowd42()
 const shadows=lightBudget35(scene.userData.light35.sun,beamLight)
 let shadowYaw=0,shadowPitch=0
 const flareLight=new T.PointLight(0xff6a3d,0,37,1.52)
 const signal=flare(scene,0,0,0,9,0xff8056)
 const reflected28=new T.Color(0x82e5ec)
 const cabinLight=new T.PointLight(0xffddb1,6,7,1.53)
 const fill=new T.DirectionalLight(0xb9e5ff,1.03)
 fill.position.set(-3,5,2)
 scene.add(beamLight,beamLight.target,flareLight,cabinLight,fill)
 const hero=actor('hero',high),enemies=[]
 yield '감염자의 동작을 준비하고 있습니다.'
 const fight35=hill?heroFight35(hero):null,loot=hill?loot35(scene):null
 const prepareEnemy=n=>{
  if(enemies[n])return enemies[n]
  const o=enemies[n]=actor('dead',high,n)
  if(hill)o.fight35=foeFight35(o,n)
  o.rig.scale.set(1+(n%3-1)*.084,.93+(n*5%8)*.021,1)
  o.rig.visible=false
  scene.add(o.rig)
  return o
 }
 for(let n=0;n<8;n++){
  prepareEnemy(n)
  yield '감염자의 동작을 준비하고 있습니다.  '+(n+1)+' / 8'
 }
 const passengers=[]
 const survivors27=()=>passengers[0]??=actor('B',false)
 // 0은 문구점에서 도운 사람, 1부터는 방송을 듣고 온 사람이다. 한 장면에 한 명만 새로 만든다.
 let made35=-1
 const person35=n=>{
  if(passengers[n])return passengers[n]
  if(made35===frames)return null
  made35=frames
  const p=passengers[n]=actor(n?crew35[n-1].kind:'B',false);p.rig.visible=false;scene.add(p.rig)
  // 무전대까지 걸어 돌아오면 화면 앞을 가리는 구조대원이 반투명해진다.
  if(n&&prime44)warmGhost33(renderer,scene,cam,p.rig)?.catch(()=>{})
  return p
 }
 const fairlead=new V(),floatAt=new V(-112,-1.26,53),axis27=new V(0,1,0),tether=new V()
 let assist27=0,rail27=1,lowLight27=1
 const arc27=new V()
 const berth=group(scene)
 for(const sign of [-1,1])for(let n=0;n<6;n++)box(berth,cyan,sign*1.76,0,-3+n*1.2,.082,.051,.76)
 batch(berth)
 const cache34=road?null:group(scene,buoy34.x,-.93,buoy34.z+curve24(buoy34.x,buoy34.z))
 if(cache34){
  cyl(cache34,0xcf5835,0,0,0,.91,.77,.54,12)
  cyl(cache34,0xf3e2ad,0,.19,0,.93,.93,.124,12)
  box(cache34,0x254044,0,.64,0,.97,.76,.75)
  for(const x of [-.32,.32])box(cache34,0xe2ba59,x,.69,0,.08,.72,.79)
  cyl(cache34,0xe5aa4c,0,1.55,0,.044,.062,1.3)
  cyl(cache34,'lit:ffdd73',0,2.21,0,.184,.184,.42)
  label(cache34,'보급',0,1.68,0,1.59,.66,'#155049','#ffdc85',Math.PI)
  batch(cache34)
 }
 const flotsam=group(scene)
 flotsam.visible=!road
 for(let j=0;j<29;j++){
  const x=-150+j*12.57,z=32+(j%6)*22.12
  if(j%3===0)cyl(flotsam,j%2?0xb28232:0xb45d39,x,-1.44,z,.22,.22,.79,9).rotation.z=1.3
  else box(flotsam,wood,x,-1.44,z,.24,.14,.8+.7*Math.sin(j)).rotation.y=j
 }
 batch(flotsam)
 const rope=group(scene)
 const sag28=new V(),seatGrip28=new V()
 const lead28=cyl(rope,'cloth:efd28e',0,0,0,.021,.021,1,6)
 function link28(segment,start,end){
  segment.position.copy(start).lerp(end,.5)
  tether.copy(end).sub(start)
  segment.scale.y=Math.max(.001,tether.length())
  if(segment.scale.y>.002)segment.quaternion.setFromUnitVectors(axis27,tether.normalize())
 }
 const line=cyl(rope,'cloth:efd28e',0,0,0,.021,.021,1,6)
 const buoy=mesh(rope,new T.TorusGeometry(.46,.087,8,24),0xff7822)
 buoy.rotation.x=Math.PI/2
 const threat=road?null:actor('dead',false,4)
 if(threat)scene.add(threat.rig)
 scene.add(hero.rig,cam)
 const handTool=worn18(hero.hand),firstTool=fieldCamera(cam),fx=sparks23(scene)
 const flash=new T.PointLight(0xffad58,0,6,1.8)
 scene.add(flash)
 const wave=mesh(scene,new T.TorusGeometry(.46,.018,5,32),new T.MeshBasicMaterial({color:0x85fbdf,transparent:true}))
 const stride={}
 const travel38=new V(),eye38=new V(),before38=new T.Quaternion(),after38=new T.Quaternion()
 const muzzle35=new V(),reticle30=new V(),deck30=document.getElementById('deck23')
 const target31=document.getElementById('target31'),marker31=new V()
 let lastMarker36,lastAimX,lastAimY,lastPoints,projected,aimTurn36=0,aimLift36=0
 const points35=shot=>{
  if(lastPoints!==shot.points){
   lastPoints=shot.points
   projected=lastPoints.map(p=>({...p,y:p.y+lift(p.x,p.z),z:p.z+curve24(p.x,p.z)}))
  }
  return projected
 }
 const shoulderArm=shoulder39()
 let wallView=false,convergence=8,zoom=2.5,frames=0,offset25=.5,focus25=0,hold35=1,lowered35=0,aside35=0,turn35=0,glare35=1
 const lens=cameraBudget35()
 let headView,slope35=0,wash35=-1,veil35=0
 let lastSeat=null,lastBay,armLength,reverse=0,widen=0,facing=0,chase=0,docking=0,closeWall=false
 // Only reuse a visual guide between renders of the same simulation tick.
 // Shooting still casts an independent ray for every projectile.
 let sightWorld,sightTick,sightYaw,sightPitch,sightSlot,sightHelp,sightRange
 function visualRange(d,pitch,help){
  if(d!==sightWorld||d.clock!==sightTick||d.yaw!==sightYaw||pitch!==sightPitch||d.kit?.slot!==sightSlot||help!==sightHelp){
   sightWorld=d;sightTick=d.clock;sightYaw=d.yaw;sightPitch=pitch;sightSlot=d.kit?.slot;sightHelp=help
   sightRange=range26(d,pitch,(x,z,y)=>barrier27(d,x,z,y),help)
  }
  return sightRange
 }
 const drawBay=(s,ui,dt,speed,{width,height},stressed,motion)=>{
  const aspect=width/height
  const d=s.harbor23,i=d.seat,water=i>=3,riding=i>=0,source=position23(d)
  if(hangar&&d.flight43?.active){
   lastBay=null
   return hangar.draw(d,s,ui,motion,dt,aspect,stressed)
  }
  const point=motion.pose(source)
  const loc=riding?{...source,...point}:{x:point.x,z:point.z,yaw:motion.yaw(d.yaw)}
  hangar?.park(d,loc,stressed)
  const v=position24(loc),pitch=motion.pitch(s.pitch)
  const moment=motion.time(d.clock),t=moment/30
  if(cache34){cache34.visible=!!d.return34&&!d.lift34;cache34.position.y=-.92+.085*Math.sin(t*2.11);cache34.rotation.x=.035*Math.cos(t*1.75)}
  const jump=d.jump25?Math.sin(Math.PI*Math.max(0,moment-d.jump25.at)/24):0
  const {air,rise,shadowDrop,cameraRise}=jumpPose29(d,motion,ui,s.bodyCam)
  const clear29=(x,z)=>cameraClear29(d,x,z)
  const step=!riding?floor25(loc.x,loc.z):0,base=riding?lift(loc.x,loc.z):0
  const above=(x,z)=>hill?height35(x,z):step
  if(lastSeat!==i||lastBay!==d){
   layout32(!!d.signal32)
   if(lastBay!==d)wash35=-1
   headView=undefined;glare35=1;closeWall=false
   lastMarker36=undefined;aimTurn36=aimLift36=0;lastBay=d;lastSeat=i;wallView=false;convergence=visualRange(d,s.pitch,ui.help32);stride.x=NaN;armLength=null;reverse=widen=docking=assist27=0;chase=facing=v.yaw
   zoom=ui.distance23??2.5;offset25=d.left25?-1:1;focus25=0;aside35=0
  }
  const many=ui.handheld42&&!riding&&hill&&crowd(d,t)
  if(many)stressed=true
  marketDetails(v.x,v.z,d,t,stressed||!high,ui.reduced,pumping32(d));gate(d,dt)
  const indoor=!road&&(!!shopAt25(d.x,d.z)||arcade24(d.x,d.z,.1))
  zoom=T.MathUtils.damp(zoom,ui.distance23??2.5,12,dt)
  focus25=T.MathUtils.damp(focus25,ui.aim23&&!riding?1:0,15,dt)
  offset25=T.MathUtils.damp(offset25,d.left25?-1:1,13,dt)
  const reversing=riding&&v.v<-.3
  reverse=T.MathUtils.damp(reverse,reversing?1:0,8,dt)
  const interior=!!(riding?d.cab:s.bodyCam)
  if(headView!==interior){
   headView=interior;lens.reset();shoulderArm.reset();lowered35=widen=0;wallView=false;armLength=null
   slope35=hill?Math.atan(grade35(loc.x,loc.z,v.yaw)):0
  }
  const dock=docks[nearestDock(loc)]
  const nearPier=water&&Math.abs(loc.x-dock)<13&&loc.z<28&&Math.abs(v.v)<4.5
  docking=T.MathUtils.damp(docking,nearPier?1:0,4,dt)
  // The road bends in world space. In fixed mode movement must not steer
  // the lens, even across a bend or when the firing ray hits a nearer wall.
  const fixed30=!riding&&ui.fixed30
  if(fixed30)chase=loc.yaw
  else if(!riding||interior)chase=v.yaw
  else if(ui.followVehicle&&!ui.hold25){
   const fast=ui.handheld42?travelGain43(v.v,water):0
   chase=chaseYaw(chase,v,dt,water,!ui.reduced&&!ui.steadyView&&!nearPier,fast)
  }
  const yaw=chase+(riding?motion.glance(d.look):0),dx=Math.sin(yaw),dz=-Math.cos(yaw)
  // 경사 경계에서 발판이 바뀌어도 시선은 초당 회전 한도 안에서 따라간다.
  const incline=hill?Math.atan(grade35(loc.x,loc.z,yaw)):0
  const tiltRate=ui.still42?.25:ui.steadyView?.56:.95
  slope35+=T.MathUtils.clamp((incline-slope35)*(1-Math.exp(-6*dt)),-tiltRate*dt,tiltRate*dt)
  const guide28=d.rain26?.circuit28==='dock'
  berth.visible=water&&Math.abs(loc.x-dock)<(guide28?42:22)&&loc.z<(guide28?59:34)
  berth.scale.z=guide28?2:1
  if(berth.visible)berth.position.set(dock+(loc.x>dock?4.1:-4.1),-1.26+.043*Math.sin(t*2),16+curve24(dock))
  flotsam.position.y=.092*Math.sin(t*1.4)
  const exit=d.exit25,leaving=!riding&&exit&&d.clock-exit.at<18&&gap(d,exit)<.8&&!ui.reduced
  let cab
  const entry=!water&&riding&&d.entry24&&!ui.reduced?T.MathUtils.clamp((moment-d.entry24.at)/21,0,1):1
  for(const {p,body,near,far} of lots){
   const r2=(p.x-loc.x)**2+(p.z-loc.z)**2
   body.visible=r2<(stressed?92**2:147**2)&&onLot43(d,p)
   if(!body.visible)continue
   const edge=(stressed?21:29)+(far.visible?-2:2)
   far.visible=r2>edge*edge;near.visible=!far.visible
  }
  if(garage)for(const k in garage)garage[k].root.visible=garage[k].still.visible=garage[k].parked.visible=garage[k].quiet.visible=false
  for(let j=0;j<(garage?3:models.length);j++){
   const parked=d.cars[j],model=garage?garage[kind35(parked,j)]:models[j],{root,update,still}=model
   const dx=loc.x-parked.x,dz=loc.z-parked.z,r2=dx*dx+dz*dz
   root.visible=i===j||r2<(stressed?96*96:158*158)
   if(!root.visible)continue
   if(i!==j&&j>=3&&r2>25*25){
    const frame=Math.floor(t*(stressed?10:20)+j*.618)
    if(model.moored===parked&&model.frame===frame&&model.load===parked.cargo&&model.winch===d.run24?.winch)continue
    model.moored=parked;model.frame=frame;model.load=parked.cargo;model.winch=d.run24?.winch
   }else model.moored=null
   const car=i===j?v:position24(d.cars[j]);car.loaded24=d.run24?.winch===j
   if(hill){
    const floor=model.floor??={}
    if(car.x!==floor.x||car.z!==floor.z||car.yaw!==floor.yaw){
     floor.x=car.x;floor.z=car.z;floor.yaw=car.yaw
     floor.y=height35(car.x,car.z);floor.lean=Math.atan(grade35(car.x,car.z,car.yaw))
     floor.roll=Math.atan(grade35(car.x,car.z,car.yaw+Math.PI/2))
    }
    car.y35=floor.y;car.lean35=floor.lean;car.roll35=floor.roll
   }
   if(still){
    const idle=i!==j&&!(leaving&&exit.i===j)
    model.far=idle&&quietCar35(car,r2,model.far,stressed)
    const edge=(stressed?30:43)+(model.distant?-3:3)
    model.distant=model.far&&r2>edge*edge
    const parkedBody=model.distant?model.quiet:model.far?still:idle&&pristine35(car,d.weather==='rain')?model.parked:null
    if(parkedBody){
     root.visible=false;parkedBody.visible=true
     parkedBody.position.set(car.x,car.y35,car.z);parkedBody.rotation.set(car.lean35,-car.yaw,car.roll35,'YXZ')
     continue
    }
   }
   car.pull27=i===j&&d.hoist24?.key==='구조'?1-d.hoist24.left/d.hoist24.span:0
   const q=update(car,t,d.lights&&i===j,i===j,stressed,i===j&&interior,d.weather==='rain',i===j?entry:leaving&&exit.i===j?1-Math.max(0,moment-exit.at)/18:1)
   if(i===j)cab=q
  }
  if(!rope.visible&&d.hoist24?.key==='구조'&&water){
   rail27=((-112-v.x)*Math.cos(v.yaw)+(53-v.z)*Math.sin(v.yaw))<-.04?-1:1
  }
  rope.visible=d.hoist24?.key==='구조'&&water
  const progress27=rope.visible?1-(d.hoist24.left-Math.min(1,Math.max(0,moment-d.clock)))/d.hoist24.span:0
  assist27=T.MathUtils.damp(assist27,rope.visible&&!ui.hold25&&!ui.steadyView&&!ui.reduced?1:0,rope.visible?3.4:2.7,dt)
  for(const p of passengers)if(p)p.rig.visible=false
  if(!d.done.includes('구조')&&gap(loc,seaWork[0][2])<26){
   const swimmer=survivors27()
   if(swimmer.rig.parent!==scene)scene.add(swimmer.rig)
   swimmer.rig.visible=true
   const u=progress27,cast=T.MathUtils.smoothstep(u,0,.22),pull=T.MathUtils.smoothstep(u,.31,.98)
   floatAt.set(-112,-1.244+.072*Math.sin(t*2.5),53)
   if(rope.visible){
    fairlead.set(1.17*rail27,.78,1.53)
    cab.hull.localToWorld(fairlead)
    // Bring the swimmer round the side, never through the cabin.
    arc27.set(rail27*Math.cos(v.yaw),0,rail27*Math.sin(v.yaw))
    floatAt.lerp(fairlead,pull).addScaledVector(arc27,1.65*Math.sin(Math.PI*pull))
    buoy.position.copy(fairlead).lerp(floatAt,cast)
    buoy.position.y+=Math.sin(Math.PI*cast)*1.44
    sag28.copy(fairlead).lerp(buoy.position,.5)
    sag28.y-=Math.min(.57,fairlead.distanceTo(buoy.position)*.112)*(1-pull)
    link28(line,fairlead,sag28)
    link28(lead28,sag28,buoy.position)
   }
   swimmer.rig.position.copy(floatAt);swimmer.rig.position.y-=1.026-.21*pull
   swimmer.rig.rotation.y=-Math.atan2(v.x-floatAt.x,floatAt.z-v.z)
   swimmer.pose(t,0,0,.14,0,cast,0,{waiting:true})
   for(const {arm,elbow,d:side} of swimmer.puppet.parts){
    arm.rotation.x=side>0?2.42-.99*cast+.19*Math.sin(4*t)*(1-cast):1.26+.31*pull
    elbow.rotation.x=.31+.43*pull
   }
   if(rope.visible&&pull>.06){
    for(const [index,part] of swimmer.puppet.parts.entries()){
     seatGrip28.copy(floatAt)
     seatGrip28.x+=part.d*.183*Math.cos(v.yaw)
     seatGrip28.z+=part.d*.183*Math.sin(v.yaw)
     seatGrip28.y+=.066
     support(swimmer,index,seatGrip28,T.MathUtils.smoothstep(pull,.06,.41))
    }
   }
  }
  if((water||d.finish)&&d.passengers24)for(let j=0;j<d.passengers24;j++){
   const p=passengers[j]??=actor(j?'D':'B',false)
   if(d.finish){
    if(p.rig.parent!==scene)scene.add(p.rig)
    p.rig.visible=true;p.rig.position.set(190+(j?.85:-.85),.015,10.6+curve24(190))
    p.rig.rotation.y=Math.PI
    p.pose(t+j,0,0,0,.11*Math.sin(t),0,0,{waiting:true})
    continue
   }
   if(p.rig.parent!==cab.hull)cab.hull.add(p.rig)
   p.rig.visible=true
   const u=ui.reduced?1:T.MathUtils.smoothstep(moment-d.rescued24-j*5,0,38)
   p.rig.position.set(T.MathUtils.lerp(j?-1.04*rail27:1.17*rail27,j?-.377:.377,u),-.04+.19*u+.392*Math.sin(Math.PI*u),1.53+.58*u)
   p.rig.rotation.y=(j?.16:-.16)*(1-u)
   p.pose(t+j,0,0,.7,0,.6*(1-u),0,{waiting:true})
   p.puppet.body.rotation.x=-.082+.034*Math.sin(t*3+j)-.24*(1-u)
   p.puppet.waist.position.y=.91
   p.puppet.waist.rotation.set(0,0,0)
   for(const [ix,part] of p.puppet.parts.entries()){
    part.hip.rotation.set(1.49*u,0,.053*part.d*u)
    part.knee.rotation.set(-1.49*u,0,0)
    part.ankle.rotation.set(0,0,0)
    seatGrip28.set((j?-.377:.377)+part.d*.193,1.164,1.859)
    if(u<1){
     const side=(j?-1:1)*rail27
     seatGrip28.lerp(fairlead.set(side*1.13,.994,1.5+part.d*.14),1-u)
    }
    support(p,ix,cab.hull.localToWorld(seatGrip28),ui.reduced?1:.94)
   }
  }
  const forward=travel38.set(Math.sin(v.yaw),0,-Math.cos(v.yaw)),pos=eye38.set(v.x,water?-.22:1.08+(hill?step+base:0),v.z)
  const age=17-(d.ready-d.clock)
  // 구호소 안에서는 무기를 내려 둔다.
  const weapon=arms24[hill&&calm35(d)?0:d.kit?.slot||0]
  // 화면의 인물과 같은 보간 표본으로 표식을 그린다. 조준 방향은 시점에 쓰지 않는다.
  const sight=!riding&&!ui.aim23&&!ui.throw35&&ui.sight36?.slot===(d.kit?.slot||0)?ui.sight36:null
  const target=sight?.e&&!sight.e.down&&!sight.e.hide35?motion.pose(sight.e):null
  const wind=d.swing35?.done===undefined&&weapon.id===d.swing35?.id?d.swing35:null
  const rayYaw=wind?.yaw36??(target?Math.atan2(target.x-loc.x,loc.z-target.z):loc.yaw)
  const rayPitch=wind?.pitch??(target?sight.pitch:pitch)
  const targetYaw=rayYaw===loc.yaw?v.yaw:position24({x:loc.x,z:loc.z,yaw:rayYaw}).yaw
  const response=ui.aim23||wind||d.shot24?.at===d.clock?1:1-Math.exp(-24*dt)
  aimTurn36+=delta(delta(targetYaw,v.yaw),aimTurn36)*response
  aimLift36+=((rayPitch-pitch)-aimLift36)*response
  const poseYaw=v.yaw+aimTurn36,posePitch=pitch+aimLift36
  const blocked36=!!weapon.cap&&!riding&&!!barrier27(d,d.x+Math.sin(rayYaw)*.48,d.z-Math.cos(rayYaw)*.48,muzzleHeight28(d,rayPitch))
  // 현관에서 무기를 내리고 들 때 시점이 튀지 않게 천천히 옮긴다.
  hold35=hill&&armLength!==null?T.MathUtils.damp(hold35,weapon.id?1:0,7,dt):weapon.id?1:0
  const limit=d.waveStop27??10
  const reach=Math.min(Math.max(.03,limit-.045),.23+age*.704)
  wave.visible=!weapon.id&&!riding&&age>=0&&age<13&&age<(limit-.23)/.704+2
  if(wave.visible){
   const a=d.waveYaw36==null?v.yaw:position24({x:loc.x,z:loc.z,yaw:d.waveYaw36}).yaw
   wave.position.copy(pos);wave.position.x+=Math.sin(a)*reach;wave.position.z-=Math.cos(a)*reach
   wave.rotation.y=-a;wave.scale.setScalar(.42+age*.109)
   wave.material.opacity=(.9-age*.061)*(ui.reduced?.52:1)
  }
  for(const g of segments)g.visible=Math.abs(v.x-g.position.x)<(stressed?86:147)
  cabinLight.position.copy(pos).addScaledVector(forward,-.58);cabinLight.position.y+=1.16
  cabinLight.intensity=riding?(water?5.4:d.cab?.78:2.4):2.75
  beamLight.intensity=d.lights?(riding?(i===5?680:335):73)*(d.run24?.power||d.field25?.light>d.clock?1.7:1):0
  if(riding&&!water&&v.hp<60)beamLight.intensity*=.53
  if(rope.visible){
   cabinLight.position.copy(floatAt);cabinLight.position.y+=1.89
   cabinLight.intensity=9.4
  }
  if(!riding){
   let nearest=5
   for(const e of d.foes)if(!e.down&&(e.x-loc.x)*forward.x+(e.z-loc.z)*forward.z>0)nearest=Math.min(nearest,gap(loc,e))
   const light=.14+.86*T.MathUtils.smoothstep(nearest,1.2,5)
   lowLight27=T.MathUtils.damp(lowLight27,light,light<lowLight27?14:4,dt)
   beamLight.intensity*=lowLight27
  }
  beamLight.position.copy(pos).addScaledVector(forward,riding?(garage?ride35(v,i).half:fleet[i][4])+.18:.27)
  // 앞으로 뻗은 손과 총이 하얗게 타지 않게 등불을 어깨 위에 단다.
  if(hill&&!riding){
   beamLight.position.y+=.37
   // 코앞의 얼굴이 하얗게 날아가지 않게, 바로 앞에 감염자가 있으면 등불을 낮춘다.
   let close=2.4
   for(const e of d.foes)if(front35(d,e,close))close=Math.min(close,Math.hypot(e.x-d.x,e.z-d.z))
   glare35=T.MathUtils.damp(glare35,Math.max(.12,(close/2.4)**1.7),9,dt)
   beamLight.intensity*=glare35
  }
  beamLight.target.position.copy(beamLight.position).addScaledVector(forward,10);beamLight.target.position.y+=(riding?-1.12:Math.sin(pitch)*9-(indoor?1.75:1.12))+10*Math.tan(slope35)
  beamLight.angle=indoor&&!riding?.35:.51
  beamLight.penumbra=indoor&&!riding?.41:.62
  if(!riding&&indoor){
   // Keep the cone ahead of the shoulder; stop it at the closed shutter.
   beamLight.position.y+=.28+step
   beamLight.target.position.y+=.28+step
   const gateDist=(-15-loc.z)/dz
   beamLight.distance=d.rain26?.closed&&gateDist>0&&Math.abs(loc.x+56+dx*gateDist)<3?Math.min(28,gateDist+.95):28
  }else beamLight.distance=28
  signal.visible=d.flare>0
  flareLight.intensity=signal.visible?361:0
  if(signal.visible){flareLight.position.set(v.x,5+d.flare*.028+(hill?step+base:0),v.z);signal.position.copy(flareLight.position)}
  const throwing=hill&&!riding&&!!ui.throw35&&!d.toss35&&!d.held35&&!calm35(d)&&stock35(d,quick35(d,0))>0
  hero.rig.visible=!interior;fight35?.hide();let tip35=null
  if(!interior){
   hero.lod(2,high);hero.rig.rotation.set(0,-v.yaw,0)
   if(water&&d.entry24&&!ui.reduced&&moment-d.entry24.at<20){
    const u=T.MathUtils.smoothstep(moment-d.entry24.at,0,20),from=position24(d.entry24)
    steerPose(hero,v,cab,forward,t)
    hero.rig.position.lerp(seatGrip28.set(from.x,.018,from.z),1-u)
    hero.rig.position.y+=.32*Math.sin(u*Math.PI)
    hero.puppet.waist.position.y=.89*(1-u)
    for(const part of hero.puppet.parts){
     part.hip.rotation.x*=u;part.knee.rotation.x*=u
     part.hip.rotation.x+=Math.sin(Math.PI*u)*(part.d>0?.61:.17)
    }
   }else if(entry<.74){
    const start=position24(d.entry24),h=cab.handle
    const w=T.MathUtils.smoothstep(entry,0,.48)
    hero.rig.position.set(start.x,.013+lift(start.x,start.z),start.z).lerp(new V(h.x+.32*forward.z,.01+lift(h.x,h.z),h.z-.32*forward.x),w)
    hero.rig.rotation.y=-Math.atan2(h.x-hero.rig.position.x,hero.rig.position.z-h.z)
    hero.pose(t,entry*6,1.22,.29*w,0,0,0,{reach24:{progress:entry,target:h}})
   }else if(riding){stride.x=NaN;steerPose(hero,v,cab,forward,t,ui.reduced)}
   else{
    hero.rig.position.set(v.x,.018+step+1.08*jump+rise,v.z)
    if(leaving){
     const from=position24(d.cars[exit.i]),u=1-T.MathUtils.smoothstep(moment-exit.at,0,18)
     const ferry=exit.i>=3
     hero.rig.position.lerp(seatGrip28.set(from.x,(ferry?-.64:.08)+lift(from.x,from.z),from.z),u*(ferry?.8:.67))
     if(ferry)hero.rig.position.y+=.36*Math.sin(Math.PI*u)
    }
    const navigating=ui.follow?.face39&&!target||ui.follow?.active&&!ui.follow.backing
    // 쏘거나 휘두를 때는 윗몸이 겨누는 쪽을 보고, 붙잡히면 상대를 마주 본다.
    const swing=hill&&d.swing35&&moment-d.swing35.at<contact35[d.swing35.id]*3.6?d.swing35:null,foe=hill?enemies[d.held35?.by]:null
    const fresh=d.shot24&&d.shot24.id===weapon.id?Math.max(0,moment-d.shot24.at):99
    const engaged=hill&&!calm35(d)&&(target||ui.aim23||swing||fresh<34)
    const turned=foe?Math.atan2(foe.rig.position.x-v.x,v.z-foe.rig.position.z):engaged&&navigating&&Math.abs(delta(ui.follow.heading,v.yaw))>1.25?v.yaw:null
    const heading=turned??(!hill&&target?poseYaw:navigating?position24({x:loc.x,z:loc.z,yaw:ui.follow.heading}).yaw:v.yaw)
    facing=motionLead(facing,facing+delta(heading,facing)*(1-Math.exp(-21*dt)),dt)
    hero.rig.rotation.y=-facing
    const gaze=delta(facing,navigating&&!ui.follow.looking&&!target?heading:poseYaw)
    const {turn,pace}=gait24(stride,{x:v.x,z:v.z,yaw:facing},dt)
    // 차를 뒤지는 동안에는 손을 넣은 채 이리저리 움직인다.
    const search=hill&&!resting35(d)?d.search35:null,rummage=search?moment-search.at:0
    const reach=d.reach24||(search?search.scene?(scenesOf35(d)[search.scene]||scenes35[search.scene]).at:search.jam!==undefined?jams35[search.jam].at:search.spot?spots35[search.i]:trunks35[search.i]:null),progress=search?Math.min(.5,rummage/18)+.07*Math.sin(rummage*.8)*Math.min(1,rummage/9):reach?Math.max(0,moment-reach.start)/18:2
    const reach24=progress<1?{progress,target:new V(reach.x,.97+lift(reach.x,reach.z),reach.z+curve24(reach.x,reach.z))}:null
    hero.pose(t,stride.ground.phase,pace,d.cover25?.83:0,gaze,wave.visible?.9:0,jump,{air29:air,evade34:d.road33?.evade?Math.sin(Math.PI*T.MathUtils.clamp((moment-d.road33.evade.at)/10,0,1)):0,kick34:weapon.cap&&d.shot24?Math.max(0,1-Math.abs(moment-d.shot24.at-1.6)/4)**2:0,shadowDrop,carry27:d.run24?.winch===-1,lead25:navigating,side25:stride.ground.side,reverse30:stride.reverse,walk37:stride.ground,steady42:ui.reduced,hurt25:(d.run24?.health??100)<35,stair25:hill?0:step,air26:!!air||jump>.01||!!leaving,world:true,field19:true,twist:turn,tool19:weapon.id,aimReady:!!weapon.id,ranged18:!!weapon.cap,wet24:d.weather==='rain',reach24,...(hill?{aimReady:false,ranged18:false,tool19:0,kick34:0}:null)})
    if(fight35){
     const near=weapon.id&&d.foes.some(e=>!e.down&&!e.hide35&&e.target&&gap(loc,e)<9),left=(d.run24?.hurt||0)-moment
     const age=17-((d.ready||0)-moment)
     tip35=fight35({id:search?0:weapon.id,toss:d.toss35?moment-d.toss35.at:null,cock:throwing,cap:weapon.cap||0,pitch:posePitch,aim:!!(target||ui.aim23||near),shot:weapon.cap?fresh:99,time:moment,pace,phase:stride.ground.phase,reduced:ui.reduced,wet:d.weather==='rain',
      wear:d.road33?.condition?.[d.kit.slot]??100,twist:T.MathUtils.clamp(delta(poseYaw,facing),-1.25,1.25),
      swing:swing?{v:swing.v,age:Math.max(0,moment-swing.at),c:contact35[swing.id],hit:/명중|처치|부상/.test(swing.note||'')}:null,
      palm:!weapon.id&&!swing&&age>=0&&age<15?age:null,
      pain:left>0?{age:Math.max(0,(d.held35?17:39)-left),turn:delta(facing,d.incoming25||0)}:null,
      load:d.kit?.reload?{left:d.kit.reload+Math.max(0,d.clock-moment),span:weapon.load,cap:weapon.cap}:null,
      held:!!d.held35,foe,air:!!air||jump>.01,
      blocked:blocked36},dt)
    }
   }
  }
  updateMarkers(d,t,hero)
  if(threat)threat.rig.visible=!d.done.includes('폐선')&&!d.flare&&gap(v,seaWork[2][2])<32
  if(threat?.rig.visible){
   threat.rig.position.set(107,-.38,89)
   threat.rig.rotation.y=-Math.atan2(v.x-107,89-v.z)
   threat.pose(t,0,0,0,0,.7,0,{})
  }
  // 일인칭에서는 몸을 그리지 않지만, 붙잡는 손이 닿을 자리는 있어야 한다.
  if(hill&&interior&&!riding){hero.rig.position.set(v.x,.018+floor25(v.x,v.z),v.z);hero.rig.rotation.set(0,-loc.yaw,0);hero.rig.updateMatrixWorld()}
  // 문구점에서 도와준 사람.
  const friend=hill?helped35(d,moment):null
  if(friend){
   const p=passengers[0]??=actor('B',false)
   if(p.rig.parent!==scene)scene.add(p.rig)
   p.lod(0,high);p.rig.visible=true;p.rig.position.set(friend.x,.012+floor25(friend.x,friend.z),friend.z);p.rig.rotation.set(0,-friend.yaw,0)
   p.pose(t+3,friend.pace?t*5.4:0,friend.pace*.6,0,.09*Math.sin(t*.8),friend.wave?.9:0,0,{waiting:!friend.pace})
  }
  if(hill)for(const q of people35(d,moment)){
   if(q.far>70)continue
   const p=person35(q.id===3?0:q.id+1)
   if(!p)continue
   if(p.rig.parent!==scene)scene.add(p.rig)
   // 몸이 겹치면 한 걸음 비켜 선다.
   const push=Math.max(0,.72-q.far)/Math.max(.05,q.far),x=q.x+(q.x-loc.x)*push,z=q.z+(q.z-loc.z)*push
   // 멀리서 감염자와 헷갈리지 않게 자세한 모습을 조금 더 멀리까지 쓴다.
   p.rig.visible=true;p.lod(stressed?q.far:q.far*.6,high,stressed&&q.far>17)
   p.rig.position.set(x,.012+floor25(x,z),z);p.rig.rotation.set(0,-q.yaw,0)
   const rate=poseRate35(q.far,stressed,(x-v.x)*dx+(z-v.z)*dz<-10)
   if(!poseDue35(p.schedule35??={},d,q.id,t,rate,p.skin.visible,q.wave,!!q.pace))continue
   p.pose(t+q.id*3,q.pace?t*q.pace*4.25:0,q.pace*.6,0,q.pace?0:.09*Math.sin(t*.8+q.id),q.wave&&!q.pace?.9:0,0,{waiting:!q.pace})
  }
  for(const [n,e] of d.foes.entries()){
   const range=gap(loc,e)
   if(range>42){if(enemies[n])enemies[n].rig.visible=false;continue}
   const o=prepareEnemy(n),walk=!e.down&&e.pace
   const state=o.schedule35??={},behind=(e.x-loc.x)*dx+(e.z-loc.z)*dz<-10
   const urgent=ui.handheld42&&(sight?.e===e||e.down>0&&e.down<23||d.clock-e.hit<9||
    e.swing26&&d.clock-e.swing26.at<e.swing26.delay+10||e.move35&&range<12)
   const lite=ui.handheld42&&!urgent&&simple42(range,o.skin.visible,behind,many,ui.detail42)
   o.rig.visible=true;o.lod(urgent&&range<=17?Math.min(8,range):range,high,lite||stressed&&range>17)
   // 화면 뒤 먼 인물의 관절만 덜 자주 갱신한다. 피격·급습은 즉시 반영한다.
   if(ui.handheld42){
    const casts=!!high&&(urgent||!behind&&range<(many?10:ui.detail42?12:18))
    if(o.skin.castShadow!==casts)o.skin.castShadow=casts
   }
   const rate=ui.handheld42?poseRate42(range,behind,many?Math.max(1,ui.detail42):ui.detail42,urgent):
    behind&&range>25&&stressed?5:poseRate35(range,stressed,behind)
   const due=poseDue35(state,e,n,t,rate,o.skin.visible,e.hit,e.move35?.at??e.swing26?.at,e.down,e.crawl35)
   // 쓰러져 정지한 배우는 다시 가까워져 모델 단계가 바뀔 때만 자세를 맞춘다.
   if(!due&&state.rest)continue
   // 기기 시작하는 틱에는 기준점이 머리 쪽으로 옮겨 가므로 사이를 잇지 않는다.
   const q=o.fight35&&e.crawl35===d.clock?e:motion.pose(e)
   o.rig.position.set(q.x,.008+floor25(q.x,q.z)+e.down*.006,q.z+curve24(q.x,q.z))
   const fall=T.MathUtils.smoothstep(e.down,1,19)
   const heading=q.face??Math.atan2(v.x-q.x,q.z-v.z)
   const impact=(e.fallYaw28??e.push25??heading)-heading
   const ground=o.rig.position.y-e.down*.006
   o.rig.rotation.set(-fall*1.54,-heading-Math.atan2(Math.sin(impact),Math.cos(impact))*T.MathUtils.smoothstep(fall,0,.62),0,'YXZ')
   const act=o.fight35&&{now:moment,time:t,dt,heading,fall,ground,range,toHero:Math.atan2(v.x-q.x,q.z-v.z)-heading,pace:walk||0,phase:q.phase||0,hero:riding?null:hero.rig,cling:d.cling35,slim:riding&&slim35(v),first:interior,reduced:ui.reduced}
   if(act)o.fight35.place(e,act)
   if(hill&&(fall||e.crawl35!==undefined))o.rig.quaternion.premultiply(lay35.identity().slerp(tilt35.setFromUnitVectors(up35,slope.set(-grade35(q.x,q.z,Math.PI/2),1,grade35(q.x,q.z,0)).normalize()),e.crawl35!==undefined?1:fall))
   if(!due)continue
   if(act&&state.elapsed)act.dt=state.elapsed
   const lunge26=act?null:attackPose26(e,moment)
   const tell=d.run24?(lunge26?.strike||0):!e.down&&range<2?1-range*.48:0
   o.pose(fall===1?((e.hit??0)+18)/30+n:t+n,(q.phase||0)+n,walk||0,n===4?.78:0,e.turn||0,tell,0,{notice32:e.target?moment-e.notice:null,listen27:!!e.target?.listen,walk27:Math.min(1,(walk||0)*.6),lunge26,fall26:act&&!(e.fold28>.35)?0:fall,fold28:e.fold28,limp18:e.leg,weakArm18:e.arm,corner:T.MathUtils.clamp(e.turn||0,-1,1),search:!!e.target&&!walk,tell19:tell,hitAge:act?99:d.clock-(e.hit??-99),zone:e.zone})
   if(act)o.fight35.pose(e,act)
  }
  const footDistance=bodyDistance(zoom,3.55+.3*hold35)
  const frame=(1-focus25)*frameWeight(zoom)
  const ground35=lens.height(step+base,d.cover25&&!riding,dt,ui.steadyView)
  let available=footDistance;turn35=0
  if(interior){
   const heave=water&&!ui.still42?cab.heave:0
   const [eye,set]=cab?.eye||[cab?.height,cab?.z]
   cam.position.set(v.x,riding?eye-heave-set*Math.tan(slope35):1.61,v.z)
   if(riding)cam.position.addScaledVector(forward,-set).addScaledVector(new V(-forward.z,0,forward.x),cab.x)
  }else{
   let dist=riding?(water?6.2:4.45+(cab.back||0))+zoom+Math.min(2.7,Math.abs(v.v)*.16):Math.min(indoor?2.64:6,footDistance)
   dist+=1.2*reverse+.55*docking
   if(water)dist=T.MathUtils.lerp(dist,Math.max(6.6,dist-1.16),assist27)
   // 휴대폰 조작부 위로 발이 보이도록 잡은 구도로 벽과 물체의 높이도 검사한다.
   const compact=1-T.MathUtils.smoothstep(height,320,590)
   const footHeight=1.89-(.23+.12*compact+(.18+.29*compact)*hold35)*frame
   const beam=hill&&!riding?ground35+Math.min(1.44,footHeight-Math.max(0,Math.sin(pitch))*dist*.75)-.21-lowered35:0
   const lensClear=hill&&!riding?(x,z)=>clear29(x,z)||lensSpace35(d,x,z,beam):clear29
   const clear=k=>{
    const x=v.x-dx*k,z=v.z-dz*k,offset=z-curve24(x,z)
    if(road)return riding?open33(x,z,.16)&&jamGap35(d,x,z)>.16:lensClear(x,z)
    return (offset>=-11.32||alley26(x,offset,.11)||arcade24(x,offset,.11)||shopAt25(x,Math.min(-12.01,offset),.11))&&(riding||offset>=9||clear29(x,offset))
   }
   let room=lens.trace(d,hill,v.x,v.z,yaw,dist,clear,beam)
   if(hill&&!riding)room=lens.anticipate(v.x,v.z,yaw,armLength,room,dt,lensClear,ui.stable39)
   dist=armLength=lens.follow(armLength,room,dist,dt)
   available=dist
   closeWall=!riding&&dist<(closeWall?.83:.67)
   if(closeWall)hero.rig.visible=false
   cam.position.set(v.x-dx*dist,water?3.16+1.12*docking:riding?3.41+(cab.up||0):footHeight,v.z-dz*dist)
   cam.position.y-=Math.sin(pitch)*dist*.75
   if(water){
    const azimuth=yaw-rail27*1.28*assist27
    cam.position.x=v.x-Math.sin(azimuth)*dist
    cam.position.z=v.z+Math.cos(azimuth)*dist
    cam.position.y+=assist27*.62
   }else if(riding)cam.position.y+=reverse*.61
   if(!riding&&hold35>.01){
    const scale=ui.stable39?T.MathUtils.clamp((dist/footDistance-.18)/.77,0,1):1
    // 고정 시점에서 무기를 든 팔과 표적이 겹치지 않도록 어깨 바깥으로 평행 이동한다.
    // 적을 바꿀 때는 카메라를 움직이지 않는다. 벽이 가까우면 아래의 공간 검사로 줄인다.
    const offset=ui.stable39?(aspect<1?.43:.69)*scale:(aspect<1?.4:.57)
    const shoulder=Math.min(offset,dist*.47)*offset25*hold35
    const space=clearFraction(ratio=>{
     const x=cam.position.x-dz*shoulder*ratio,z=cam.position.z+dx*shoulder*ratio
     return lensClear(x,z-curve24(x,z))
    },5)
    const safe=shoulder*space,shift=ui.stable39?shoulderArm.follow(safe,dt):safe
    cam.position.x-=dz*shift;cam.position.z+=dx*shift
    // Keep the pack out of the sightline. Different entry and exit distances
    // avoid a rapid perspective toggle against a shutter or a parked truck.
    wallView=dist<(wallView?1.24:.96)||space<.74&&dist<(wallView?1.69:1.46)
    if(wallView)hero.rig.visible=false
   }else shoulderArm.reset()
   if(hill&&!riding){
    // 바로 앞에서 덤비거나 붙잡은 감염자가 등에 가려 안 보이지 않게 옆으로 비켜 선다.
    const stable=ui.steadyView||ui.follow?.retreat||fixed30
    const near=d.held35?2.3:throwing?1.25:!stable&&d.foes.some(e=>front35(d,e,aside35>.3?3.5:2.8))?.8:0
    aside35=ui.still42||ui.stable39?0:T.MathUtils.damp(aside35,near*(aspect<1?.8:1)*(ui.steadyView?.6:1),near?6.5:3.2,dt)
    if(aside35>.01&&!wallView&&hero.rig.visible){
     const side=Math.min(aside35,dist*.8),into=dist-Math.sqrt(dist*dist-side*side),turn=side*T.MathUtils.clamp(offset25,-1,1),px=cam.position.x,pz=cam.position.z
     const mx=dx*into-dz*turn,mz=dz*into+dx*turn
     const space=clearFraction(ratio=>{const x=px+mx*ratio,z=pz+mz*ratio;return lensClear(x,z-curve24(x,z))},5)
     cam.position.x+=mx*space;cam.position.z+=mz*space
     turn35=stable?0:Math.asin(turn/dist)*space
    }
   }
  }
  cam.position.y=Math.max(water?-.37:.33,cam.position.y)+ground35+cameraRise+jump*jump*(ui.still42||ui.stable39?0:ui.steadyView?.24:.5)
  if(hill&&!interior){
   // 오르내리는 땅과 터널 천장 사이에 렌즈를 둔다.
   const {x,z}=cam.position,floor=height35(x,z)
   cam.position.y=Math.max(cam.position.y,floor+.42)
   const room=indoors35(x,z),low=room?Math.max(0,cam.position.y-floor-ceiling35(room[0],room[1])+.24):0
   // 천장 밑으로는 바로 내리고, 계단실이나 문밖처럼 높아지는 곳에서는 천천히 올린다.
   lowered35=low>lowered35?low:T.MathUtils.damp(lowered35,low,6,dt)
   cam.position.y-=lowered35
   if(tunnel35(x,z))cam.position.y=Math.min(cam.position.y,floor+vault35(where35(x,z).u)-.32)
  }
  // 공격 신호는 차량 옆의 동작, 소리와 안내로 전달한다. 렌즈에 충격을 더하지 않는다.
  cam.rotation.set((interior?-.063:water?-.275-.08*docking-.055*reverse:riding?-.244-.13*reverse:-.134)+pitch+slope35,turn35-yaw,0,'YXZ')
  if(!riding&&hold35>.01){
   const plain35=hold35<.995?before38.copy(cam.quaternion):null
   // Converge on the live ray, including the curved shoreline projection.
   const range=target&&fixed30?sight.range:visualRange(d,pitch,ui.help32)
   convergence=T.MathUtils.damp(convergence,range,15,dt)
   const r=convergence
   const x=loc.x+Math.sin(loc.yaw)*r,z=loc.z-Math.cos(loc.yaw)*r
   reticle30.set(x,1.27+Math.tan(pitch)*r+above(x,z)+cameraRise-(d.cover25?.36:0),z+curve24(x,z))
   if(fixed30)cam.rotation.x=pitch+slope35-(interior?.046:.071)
   else cam.lookAt(reticle30)
   if(plain35)cam.quaternion.slerpQuaternions(plain35,after38.copy(cam.quaternion),hold35)
  }
  if(water&&!interior){
   cam.rotation.y+=rail27*1.28*assist27
   cam.rotation.x-=.194*assist27
  }
  cam.aspect=aspect;cam.fov=(interior?72:riding?59:55)+(aspect<1?13:0)
  if(riding&&!interior&&!ui.still42)cam.fov+=3*docking+(ui.steadyView?0:3*T.MathUtils.smoothstep(Math.abs(v.v),5,16))
  const armed=!riding&&!!weapon.id
  const shot=d.shot24,clock=shot?Math.max(0,moment-shot.at):90
  const blow=hill&&d.swing35&&d.swing35.id===weapon.id?d.swing35:null
  const pulse=blow?(moment-blow.at<34?{at:blow.at,id:blow.id,age:Math.max(0,moment-blow.at),touched:contact35[blow.id],place:'port',windup:blow.done===undefined,material:shot?.material,points:shot&&blow.done!==undefined?points35(shot):[]}:null):clock<22&&shot.id===weapon.id?{...shot,age:clock,place:'port',points:points35(shot)}:null
  if(pulse&&!blow){pulse.material=shot.material;pulse.firedAt=shot.at}
  // Absorb recoil with the wrists instead of rotating the whole viewport.
  const blocked27=blocked36
  const combat={track36:target?{turn:aimTurn36,lift:aimLift36}:null,blocked27,tick:d.clock,pulse,weather:d.weather,loadout:{selected:weapon.id},loading18:d.kit?.reload?{id:weapon.id,left:d.kit.reload,span:weapon.load,cap:weapon.cap}:null}
  if(d.road33?.condition)combat.wear34=d.road33.condition[d.kit.slot]
  if(interior)cam.fov+=(zoom-2.5)*7
  const compensate=!interior&&!riding&&(hero.rig.visible||closeWall||wallView)
  widen=T.MathUtils.damp(widen,compensate?(roomFov(cam.fov,footDistance,available)-cam.fov)*(1-focus25):0,ui.steadyView?6:13,dt)
  if(!riding&&!interior)cam.fov+=widen
  if(armed)cam.fov-=focus25*(interior?(weapon.id===16?39:16):weapon.id===16?21:10)
  const scope=d.field25?.optic||d.field25?.roof
  if(scope){
   hero.rig.visible=false
   if(d.field25.roof){
    cam.position.set(-76,16,curve24(-76)-9)
    cam.rotation.set(-.5+s.pitch,Math.PI-v.yaw,0,'YXZ')
    cam.fov=65+(zoom-2.5)*9
   }else{
    cam.position.set(v.x,1.65+step,v.z)
    cam.rotation.set(s.pitch,-v.yaw,0,'YXZ')
    cam.fov=22+(zoom-2.5)*5
   }
  }
  cam.updateProjectionMatrix()
  const indicator=scope||riding?'':target?'lock':armed&&(blocked36||ui.sight36?.blocked)?'wall':''
  if(deck30.dataset.sight!==indicator){
   deck30.dataset.sight=indicator
   document.getElementById('aimStatus36').textContent=indicator==='lock'?'감염자 자동 조준':indicator==='wall'?'장애물에 가림':''
  }
  // 처치 직후 다른 감염자를 겨눠도 명중 표시는 맞았던 자리에 남긴다.
  if(lastMarker36!==d.marker25){
   lastMarker36=d.marker25
   if(d.marker25>d.clock)deck30.style.setProperty('--impact36',deck30.style.getPropertyValue('--aim30')||'0 0')
  }
  if((armed||target)&&!scope){
   if(target)reticle30.set(target.x,sight.y+lift(target.x,target.z),target.z+curve24(target.x,target.z))
   const project=!!target||fixed30
   // Show the actual projected shot point instead of rotating the view to it.
   if(project){cam.updateMatrixWorld();reticle30.project(cam)}
   const px=project?Math.round(T.MathUtils.clamp(reticle30.x,-.92,.92)*width*.5):0
   const py=project?Math.round(T.MathUtils.clamp(-reticle30.y,-.86,.86)*height*.5):0
   if(lastAimX!==px||lastAimY!==py){
    deck30.style.setProperty('--aim30',px+'px '+py+'px')
    lastAimX=px;lastAimY=py
   }
  }
  const object=ui.choices31?.point
  if(object&&!riding&&!ui.aim23&&!scope){
   cam.updateMatrixWorld()
   marker31.set(object.x,(object.hp!=null?1.58:.98)+lift(object.x,object.z),object.z+curve24(object.x,object.z)).project(cam)
   const outside=Math.abs(marker31.x)>.87||Math.abs(marker31.y)>.69||Math.abs(marker31.z)>1
   if(target31.hidden!==outside)target31.hidden=outside
   if(!target31.hidden){
    const left=Math.round((1+marker31.x)*width*.5)+'px',top=Math.round((1-marker31.y)*height*.5)+'px'
    if(target31.style.left!==left)target31.style.left=left
    if(target31.style.top!==top)target31.style.top=top
   }
  }else if(!target31.hidden)target31.hidden=true
  const showHands=interior||!hero.rig.visible
  const carried=handTool(combat,!hill&&!scope&&!showHands&&armed,ui.reduced)||tip35
  const tip=firstTool(!scope&&showHands&&armed,combat,ui,dt,stride.stride||0,Math.min(1,speed/5))||carried
  flash.intensity=armed&&weapon.cap&&clock<3&&!ui.reduced?({9:26,16:21,14:18,15:10,10:0,17:0}[weapon.id]??14)*(1-clock/3)**2:0
  fx(combat,armed&&!!tip&&!ui.reduced,tip?.getWorldPosition(muzzle35)||pos,forward,cam,stressed,flash)
  const sky25=conditions25(d),story=mission44(d.road33)
  if(story&&!riding)beamLight.intensity*=torch44(story)
  if(hill){
   // 메뉴에서 날씨를 바꾸거나 되돌아가도 하늘이 한 장 만에 바뀌지 않는다.
   const veil=veilOf35(sky25.veil,sky25.rain),snap=wash35<0
   wash35=snap?sky25.rain:T.MathUtils.damp(wash35,sky25.rain,2.2,dt);veil35=snap?veil:T.MathUtils.damp(veil35,veil,2.2,dt)
   sky25.rain=wash35
  }
  const shop=!road&&shopAt25(loc.x,loc.z)
  cabinLight.color.setHex(0xffddb1)
  if(!road&&!riding&&arcade24(loc.x,loc.z,.1)){
   const row=Math.max(0,Math.min(1,(-loc.z-12)*.08))
   cabinLight.position.set(-56+Math.cos(row*Math.PI)*1.67,2.31,curve24(-56)+loc.z-.97)
   cabinLight.intensity=d.rain26?.circuit28==='market'?18:sky25.cut&&!d.run24?.power?3.6:10.8
   cabinLight.color.lerp(reflected28,1-T.MathUtils.smoothstep(row,.23,.87))
  }
  if(shop&&shop.kind!=='roof'&&!riding){
   cabinLight.position.set(shop.x,2.64,curve24(shop.x)-15.76)
   cabinLight.intensity=sky25.cut&&!d.run24?.power?2.4:13
  }
  lightCycle.dusk.value=sky25.sky;lightCycle.power.value=sky25.cut?.11:1;lightCycle.wet.value=.18+.82*sky25.rain
  lightCycle.warm.value=sky25.warm||0;lightCycle.west.value=sky25.west||1;lightCycle.veil.value=veil35;scene.userData.mood35=hill?sky25:null
  // Smooth the doorway transition without moving the view or strobing exposure.
  const hall=road?0:Math.max(0,Math.min(1,(Math.min(4.35-Math.abs(loc.x+56),-loc.z-9))*.5))
  fill.intensity=1.03+hall*.46
  cabinLight.distance=7+hall*1.35
  if(loot)loot.draw(d,{t,moment,cam,light:flareLight,stressed,reduced:ui.reduced,flying:signal.visible,cock:throwing?quick35(d,0):null,hand:!interior&&hero.rig.visible?fight35?.hand:null,
   aim:throwing?{key:quick35(d,0),pitch,blocked:(x,z,y)=>barrier27(d,x,z,y)}:null,shot:pulse&&!blow&&(pulse.id===10||pulse.id===17)?pulse:null,tip:tip?.getWorldPosition(new V())})
  let cave=null
  if(road){
   if(!riding&&!hill)for(const q of shops34){
    const u=(v.x-q.x)*q.side
    if(u< -6||Math.abs(v.z-q.z)>7)continue
    cabinLight.position.set(q.x+q.side*2.2,2.44,q.z)
    cabinLight.color.setHex(q.id===0?0xffe0b2:q.id===1?0xfff6ee:0xbcdeff)
    cabinLight.intensity=18*T.MathUtils.smoothstep(u,-6,.5)*(1-T.MathUtils.smoothstep(Math.abs(v.z-q.z),4,7))
   }
   trail(v,ui.trail34,d)
   const began=hill&&ui.workStart42?performance.now():0
   const crowded=began&&(began-ui.workStart42>620/(ui.rate38||60)||ui.pressure35>0||ui.aim23||ui.sight36)
   cave=visit33(d,v,{...sky25,power:lightCycle.power.value,reduced:ui.reduced},stressed,ui.ultra35,!!crowded)
   if(began)ui.stream42=performance.now()-began
   if(hill)scene.userData.base35=lift(loc.x,loc.z)-14
  }
  else live25(sky25,v,t,stressed,ui.reduced)
  sky(cam,t,s,false,false,ui.reduced,stressed)
  scene.fog.density=Math.min(scene.fog.density,water?.0084:.0103)+Math.min(.0085,sky25.mist+.0024*veil35)
  if(cave?.shade){
   // 산 아래로 들어갈수록 햇빛과 하늘빛이 닿지 않는다.
   const {sun,sky,back}=scene.userData.light35,k=cave.shade
   sun.intensity*=1-.985*k;sky.intensity*=1-.8*k;back.intensity*=1-.9*k;fill.intensity*=1-.78*k
   scene.fog.color.lerp(dusk35,k*.94);scene.fog.density+=.004*k
  }
  if(cave?.room?.k){
   // 벽과 천장이 햇빛을 가린다. 불이 들어오면 낮이나 밤이나 비슷하게 밝다.
   const {sun,sky,back}=scene.userData.light35,{k,power}=cave.room
   sun.intensity*=1-.45*k;back.intensity*=1-.3*k;fill.intensity*=1-.3*k
   sky.intensity+=((power?1.24:.3+sky.intensity*.55)-sky.intensity)*k
   // 가까운 벽과 종이가 하얗게 날아가지 않도록 건물 안에서는 손전등을 약하게 비춘다.
   beamLight.intensity*=1-(power?.75:.4)*k
   if(power){sky.color.lerp(tube35,k*.8);sky.groundColor.lerp(tube35,k*.45)}
   if(cave.room.grid!==null){
    const amount=k*(1-cave.room.grid)
    sun.intensity*=1-.91*amount;back.intensity*=1-.8*amount;fill.intensity*=1-.87*amount
    sky.intensity=sky.intensity*(1-amount)+.15*amount;cabinLight.intensity*=1-.79*amount
    sky.color.lerp(dusk35,amount*.52)
   }
  }
  shower?.draw(cam,v,dx,dz,t,sky25.rain,sky25.sky,riding&&interior?3:1.2,!!ui.reduced,renderer.domElement.height,ui.ultra35?2:ui.detail42?Math.min(2,ui.detail42-1):ui.pressure35||0)
  frames++
  const turning=Math.abs(shadowYaw-yaw)+Math.abs(shadowPitch-pitch)>.001
  const moving=turning||riding&&Math.abs(v.v)>.05||!riding&&(d.moving24||air||d.jump25)||d.foes.some(e=>!e.down&&e.pace&&gap(loc,e)<18)
  const shade=ui.light35??(stressed?1:0)
  shadows(renderer,d,t,many?Math.max(1,shade):shade,moving,turning,hill,ui.handheld42&&hill)
  shadowYaw=yaw;shadowPitch=pitch
  renderer.toneMappingExposure=1.19-hall*.09
  if(interior&&riding&&!water&&cab.mirror){
   cab.mirror.scale.setScalar(reversing?1.55:1)
   mirror(cab.mirror,v,t,(garage?ride35(v,i).half:fleet[i][4])+.28,stressed&&!reversing)
  }
  clearPlayerView(enemies,hero.rig,cam.position,!riding&&hero.rig.visible)
  if(hill)clearPlayerView(passengers,hero.rig,cam.position,!riding&&hero.rig.visible)
  renderer.render(scene,cam)
 }
 // 처음 설 자리의 길과, 그 자리에서 보일 사람들을 조금씩 미리 만든다. 남은 것이 있으면 참이다.
 drawBay.prepareCrew44=()=>{
  const i=crew35.findIndex((_,i)=>!passengers[i+1])
  if(i<0)return false
  made35=-1;person35(i+1)
  return true
 }
 drawBay.near=!hill?near:v=>{
  if(near(v))return true
  const a=v.road33;if(!a?.arrived)return false
  if(a.scenes35?.help?.done&&!passengers[0]){made35=-1;person35(0);return true}
  return (a.cast35!==undefined||a.fourth44?.step>=5&&!a.fourth44.parked)&&drawBay.prepareCrew44()
 }
 // Start program compilation before the first interactive frame.
 // Older WebGL drivers can still compile at the first real render.
 drawBay.warm=function*(){
  renderer.compileAsync?.(scene,cam).catch(()=>{})
  hangar?.warm()
  yield '감염자의 모습을 준비하고 있습니다.'
  // Some drivers link only on first draw. Exercise the close and faded
  // actor passes under the load screen, without shading the full viewport.
  const scissor=renderer.getScissor(new T.Vector4()),enabled=renderer.getScissorTest()
  const preview=new T.PerspectiveCamera(63,1,.055,9)
  preview.position.set(0,1.34,3.55)
  const show=(rig,draw)=>{
   rig.visible=true
   try{
    renderer.setScissorTest(true)
    renderer.setScissor(0,0,2,2)
    draw()
   }finally{
    rig.visible=false
    renderer.setScissor(scissor)
    renderer.setScissorTest(enabled)
   }
  }
  show(enemies[1].rig,()=>warmGhost33(renderer,scene,preview,enemies[0].rig,()=>renderer.render(scene,preview))?.catch(()=>{}))
  // 감염자 모형을 한 명씩 미리 올려 두어 길에서 처음 마주칠 때 멈추지 않게 한다.
  for(const [n,o] of enemies.entries())if(n>1){
   yield '감염자의 모습을 준비하고 있습니다.  '+(n-1)+' / '+(enemies.length-2)
   show(o.rig,()=>renderer.render(scene,preview))
  }
 }
 sleepScene(scene)
 return drawBay
}

function weather25(scene,segments){
 const lamps=[],cloth=[],objects=[]
 const road=new T.MeshStandardMaterial({color:0x444949,roughness:.57})
 asphalt29(road)
 for(const [idx,g] of segments.entries()){
  for(const o of g.children)if(o.isMesh&&o.material.userData.finish==='rock'){
   road.map=o.material.map;road.normalMap=o.material.normalMap
   o.material=road
  }
  const x=g.position.x+poleOffset(idx),z=curve24(x)-8.26
  const glow=flare(scene,x,7.12,z,3.65,0xffcf89)
  const pool=flare(scene,x,.09,z,3.79,0xffd197)
  lamps.push({x,z,glow,pool})
  if(idx%2===1){
   const flag=group(scene,x,5.94,z-3.12)
   box(flag,idx%3?0xc37943:0x66766c,.77,0,0,1.51,.48,.024)
   for(let k=0;k<6;k++)box(flag,0xf0d5a6,.19+k*.23,0,.021,.11,.48,.014).rotation.z=-.36
   batch(flag);cloth.push(flag)
  }
 }
 const head=group(scene,212,11.33,7.1+curve24(202))
 for(let i=0;i<2;i++){
  const shaft=mesh(head,new T.ConeGeometry(2.45,49,14,1,true),new T.MeshBasicMaterial({color:0xffdfa0,transparent:true,opacity:.061,depthWrite:false,side:T.DoubleSide}),0,0,i?24.5:-24.5)
  shaft.rotation.x=i?-Math.PI/2:Math.PI/2
 }
 for(let j=0;j<2;j++){
  const light=new T.PointLight(0xffc479,0,15,1.74);scene.add(light);objects.push(light)
 }
 return ({sky,rain,cut},v,t,low,still)=>{
  road.roughness=.78-.57*rain
  head.visible=sky>.39;head.rotation.y=still?1.15:t*.61
  let slot=0
  for(const [j,p] of lamps.entries()){
   const near=Math.abs(v.x-p.x)
   const lit=sky>.27&&near<105&&(!cut||j%3===0)
   p.pool.visible=lit&&near<38;p.glow.visible=lit
   if(!lit)continue
   const feel=still?.9:.91+.074*Math.sin(t*3.6+j)+.014*Math.cos(t*7.2)
   p.glow.material.opacity=sky*feel*.77
   p.pool.material.opacity=rain*sky*.099
   if(near<24&&slot<(low?1:2)){
    const light=objects[slot++];light.position.set(p.x,5.3,p.z)
    light.intensity=61*feel*sky
   }
  }
  for(;slot<objects.length;slot++)objects[slot].intensity=0
  for(const [j,g] of cloth.entries())g.rotation.y=still?-.29:-.35+.19*Math.sin(t*2.6+j)
 }
}

function floorTrail34(scene){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute([-.43,0,.1,0,0,-.28,0,0,-.08, -.43,0,.1,0,0,-.08,-.43,0,.3, 0,0,-.28,.43,0,.1,0,0,-.08, .43,0,.1,.43,0,.3,0,0,-.08],3))
 const trail=new T.InstancedMesh(geo,new T.MeshBasicMaterial({color:0xffdc8e,side:T.DoubleSide,toneMapped:false}),6)
 trail.frustumCulled=false;trail.visible=false;scene.add(trail)
 const q=new T.Object3D()
 return (v,to,d)=>{
  trail.visible=false
  if(!to||d.seat>=0)return
  const n=Math.hypot(to.x-v.x,to.z-v.z),yaw=Math.atan2(to.x-v.x,v.z-to.z)
  q.rotation.y=-yaw
  trail.count=0
  for(let r=2;r<Math.min(12,n);r+=1.8){
   const x=v.x+Math.sin(yaw)*r,z=v.z-Math.cos(yaw)*r
   if(!walkable(d,x,z))break
   q.position.set(x,.068+(far35(z)?height35(x,z):0),z);q.updateMatrix();trail.setMatrixAt(trail.count++,q.matrix)
  }
  trail.visible=trail.count>0
  if(trail.visible)trail.instanceMatrix.needsUpdate=true
 }
}
