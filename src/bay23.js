import {T,V,group,mesh,box,cyl,ball,beam,label,batch,flare,skySea} from './art.js'
import {auto23,boat23} from './motors23.js'
import {docks,towns,fleet,roadblocks,islands,supplies23,position23,gap,seaWork,walkable} from './drive23.js'
import {actor} from './actors.js'
const stone='stone:8d9190',iron='metal:33413f',glow='lit:ffca7d',wood='wood:886140',cyan='lit:63efd9'
function waterfront(scene){
 const shops=['항구수산','여수건어물','동백다방','낚시마트','돌산 갓김치','종포식당','금오 여관','오동 약국']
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
   const wall=['stone:b6a583','stone:6b807d','brick:8b5947','stone:c5bfb3'][idx%4]
   box(g,wall,a,h*.5,-16.12,9.885,h,8.12,0,4)
   box(g,iron,a,h,-16.12,10.08,.27,8.41)
   box(g,stone,a+2,h+.56,-16,2.12,1.12,2.26)
   for(let n=0;n<3;n++){
    const u=a-3+n*3
    box(g,'metal:37434a',u,1.32,-12,2.86,2.65,.18)
    for(let k=0;k<7;k++)box(g,0x576061,u,.33+k*.32,-11.9,2.86,.039,.047)
    for(let y=5.44;y+1<h;y+=2.75){
     box(g,iron,u,y,-11.96,2.25,1.64,.232)
     for(let d of [-1,1])box(g,(n*17+idx+Math.floor(y))%7===0?glow:0x49616d,u+d*.52,y,-11.822,.958,1.41,.036)
     box(g,stone,u,y-.855,-11.716,2.51,.089,.42)
    }
   }
   label(g,shops[idx%8],a,3.59,-11.88,8.67,1.26,palette[idx%4])
   for(let k=0;k<10;k++)box(g,k%2?0xded5bf:idx%2?0x9d5637:0x337776,a-4.05+.9*k,2.81,-11.62,.91,.081,.841).rotation.x=.26
   box(g,'metal:7a877e',a-3.9,4.64,-11.63,1.45,.826,.59)
   cyl(g,iron,a-3.91,4.64,-11.32,.343,.343,.07,14).rotation.x=Math.PI/2
  }
  cyl(g,iron,3,3.47,-11.76,.081,.103,7)
  beam(g,iron,[3,6.82,-11.7],[3,7.22,-8.15],.064)
  box(g,glow,3,7.2,-8.26,.518,.084,.936)
  for(const d of [-1,1])beam(g,iron,[-15,6.74,-11.5+d*.11],[15,6.74,-11.5+d*.11],.021)
  batch(g)
 }
 for(const [i,x] of docks.entries()){
  const g=group(scene,x)
  for(let n=0;n<22;n++)box(g,wood,0,-.091,9.22+n*.5,3.56,.176,.471)
  for(let d of [-1,1]){
   for(let n=0;n<4;n++)cyl(g,iron,d*1.72,-1.253,9.5+n*3.31,.136,.19,3.4)
   box(g,cyan,d*1.66,.009,14.5,.064,.024,10.94)
   for(let j=-2;j<=2;j++)box(g,0xf4e9ce,d*5.9,.01,j*1.24+.18,1.84,.014,.57)
   cyl(g,iron,d*2,2.52,8.6,.053,.053,5.6)
  }
  for(let d of [-1,1])label(g,towns[i]+' 선착장',0,4.35,8.6+d*.049,4.34,.857,'#145a66','#f0fffa',d<0?Math.PI:0)
  box(g,cyan,0,3.85,8.6,4.28,.069,.116)
  if(i===4){
   cyl(g,0xb52f23,9,6,-21,1.36,2.6,13,20)
   cyl(g,iron,9,12.6,-21,2.2,2.2,.34)
   cyl(g,glow,9,13.5,-21,1.16,1.16,1.6)
   cyl(g,0xc63729,9,14.65,-21,.08,1.92,.8)
  }
  if(i===1)label(g,'여 수 수 산 시 장',0,10.8,-11.7,12,2.08,'#133449')
  batch(g)
 }
 for(const [x,z,w,h] of roadblocks){
  const g=group(scene,x,0,z)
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
  ball(g,'rock:70685d',0,-1.1,0,r,r*.51,r,13)
  for(let i=0;i<29;i++){
   const a=i*2.4,dist=r*.65*Math.sqrt(i/29)
   ball(g,i%2?0x385341:0x536642,dist*Math.sin(a),r*.288,dist*Math.cos(a),r*.228,r*(.258+.12*Math.sin(i*7)),r*.207,7)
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
 return segments
}
function markers(scene){
 const crates=supplies23.map(p=>{
  const g=group(scene,p.x,0,p.z)
  box(g,iron,0,.457,0,1.16,.86,.83,.056)
  box(g,0xce8238,0,.88,0,1.22,.14,.86)
  for(let d of [-1,1])box(g,cyan,d*.42,.47,0,.072,.923,.896)
  batch(g);return g
 })
 const jobs=seaWork.map(([key,name,p],i)=>{
  const g=group(scene,p.x,-1.18,p.z)
  if(i===0){
   mesh(g,new T.TorusGeometry(.63,.17,8,24),0xf48429).rotation.x=Math.PI/2
   ball(g,0xdd6f22,0,.31,0,.32,.43,.25)
   ball(g,0xc98f62,0,.853,0,.152,.187,.157)
   ball(g,iron,0,.945,0,.165,.124,.172)
   beam(g,0xe37c35,[.17,.41,0],[.472,1.27,0],.082)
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
  return (d,t)=>{const done=d.done.includes(key);g.visible=!done||i===2;post.visible=top.visible=!done;g.position.y=-1.235+.12*Math.sin(t*2.5+i);top.rotation.y=t}
 })
 return (d,t)=>{crates.forEach((g,i)=>g.visible=!d.found.includes(i));for(const update of jobs)update(d,t)}
}
function steerPose(hero,v,cab,forward,t){
 const {body,waist,parts}=hero.puppet
 hero.pose(t,0,0,0,v.steer*.37)
 hero.shade.visible=false
 hero.rig.position.set(v.x,cab.height-.645,v.z).addScaledVector(forward,-cab.z)
 hero.rig.position.x-=forward.z*cab.x
 hero.rig.position.z+=forward.x*cab.x
 waist.position.set(0,0,0)
 waist.rotation.set(0,0,0)
 body.rotation.set(-.06-v.tilt*.08,-v.steer*.14,-v.steer*.07)
 for(const {hip,knee,ankle,arm,elbow,d} of parts){
  hip.rotation.set(1.43,0,.09*d)
  knee.rotation.set(-1.17,0,0)
  ankle.rotation.set(-.18,0,0)
  arm.rotation.set(.81-d*v.steer*.28,d*.1,d*.096)
  elbow.rotation.set(.97+d*v.steer*.19,0,-d*.12)
 }
}
export function bayScene(renderer,high){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.055,520)
 scene.userData.rescueBay=true
 const sky=skySea(scene,high),segments=waterfront(scene),updateMarkers=markers(scene)
 const models=fleet.map((_,i)=>(i<3?auto23:boat23)(scene,i))
 const beamLight=new T.SpotLight(0xffe2a5,127,28,.51,.618,1.48)
 const flareLight=new T.PointLight(0xff6a3d,0,37,1.52)
 const signal=flare(scene,0,0,0,9,0xff8056)
 const cabinLight=new T.PointLight(0xffddb1,6,7,1.53)
 const fill=new T.DirectionalLight(0xb9e5ff,1.03)
 fill.position.set(-3,5,2)
 scene.add(beamLight,beamLight.target,flareLight,cabinLight,fill)
 const hero=actor('hero',high),enemies=[]
 const threat=actor('dead',false,4)
 scene.add(threat.rig)
 scene.add(hero.rig)
 const wave=mesh(scene,new T.TorusGeometry(.46,.018,5,32),new T.MeshBasicMaterial({color:0x85fbdf,transparent:true}))
 let step=0,zoom=2.5,frames=0
 return (s,ui,dt,speed,aspect,stressed)=>{
  const d=s.harbor23,v=position23(d),i=d.seat,water=i>=3,riding=i>=0
  const t=d.clock/30,yaw=v.yaw+(riding?d.look:0),dx=Math.sin(yaw),dz=-Math.cos(yaw)
  zoom=T.MathUtils.damp(zoom,ui.distance23??2.5,12,dt)
  const interior=riding?d.cab:s.bodyCam
  let cab
  models.forEach((update,j)=>{const q=update(d.cars[j],t,d.lights&&i===j,i===j,stressed);if(i===j)cab=q})
  updateMarkers(d,t)
  const forward=new V(Math.sin(v.yaw),0,-Math.cos(v.yaw)),pos=new V(v.x,water?-.22:1.08,v.z)
  const age=17-(d.ready-d.clock)
  wave.visible=!riding&&age>=0&&age<13
  if(wave.visible){
   wave.position.copy(pos).addScaledVector(forward,.9+age*.61)
   wave.rotation.y=-v.yaw;wave.scale.setScalar(.42+age*.109)
   wave.material.opacity=.9-age*.061
  }
  for(const g of segments)g.visible=Math.abs(v.x-g.position.x)<(stressed?86:147)
  cabinLight.position.copy(pos).addScaledVector(forward,-.58);cabinLight.position.y+=1.16
  cabinLight.intensity=riding?(water?5.4:d.cab?.78:2.4):2.75
  beamLight.intensity=d.lights?(riding?335:73):0
  beamLight.position.copy(pos).addScaledVector(forward,riding?fleet[i][4]+.18:.27)
  beamLight.target.position.copy(beamLight.position).addScaledVector(forward,10);beamLight.target.position.y-=1.12
  signal.visible=d.flare>0
  flareLight.intensity=signal.visible?361:0
  if(signal.visible){flareLight.position.set(v.x,5+d.flare*.028,v.z);signal.position.copy(flareLight.position)}
  hero.rig.visible=!interior
  if(!interior){
   hero.lod(2,high);hero.rig.rotation.y=-v.yaw
   if(riding)steerPose(hero,v,cab,forward,t)
   else{
    hero.rig.position.set(v.x,.018,v.z)
    step+=speed*dt*1.82;hero.pose(t,step,speed,0,0,wave.visible?.9:0,0,{})
   }
  }
  threat.rig.visible=!d.done.includes('폐선')&&!d.flare&&gap(v,seaWork[2][2])<32
  if(threat.rig.visible){
   threat.rig.position.set(107,-.38,89)
   threat.rig.rotation.y=-Math.atan2(v.x-107,89-v.z)
   threat.pose(t,0,0,0,0,.7,0,{})
  }
  let n=0
  for(const e of d.foes){
   if(gap(v,e)>(stressed?22:42))continue
   if(!enemies[n]){enemies[n]=actor('dead',false,n%4);scene.add(enemies[n].rig)}
   const o=enemies[n++],walk=!e.down&&riding&&!water&&gap(v,e)<6+Math.abs(v.v)*1.5
   o.rig.visible=true;o.lod(gap(v,e),high)
   o.rig.position.set(e.x,.008+e.down*.006,e.z)
   o.rig.rotation.set(-Math.min(1,e.down/14)*1.54,-Math.atan2(v.x-e.x,e.z-v.z),0,'YXZ')
   o.pose(t,t*7+n,walk?1.51:0,0,0,walk?.66:0,0,{})
  }
  for(;n<enemies.length;n++)enemies[n].rig.visible=false
  if(interior){
   cam.position.set(v.x,riding?cab.height:1.61,v.z)
   if(riding)cam.position.addScaledVector(forward,-cab.z).addScaledVector(new V(-forward.z,0,forward.x),cab.x)
  }else{
   let dist=riding?(water?6.2:4.45)+zoom:zoom
   for(let k=.15;k<dist;k+=.14){
    const x=v.x-dx*k,z=v.z-dz*k
    if(z< -11.32||(!riding&&z<9&&!walkable(d,x,z))){dist=Math.max(.08,k-.19);break}
   }
   if(!riding&&dist<.67)hero.rig.visible=false
   cam.position.set(v.x-dx*dist,water?3.16:riding?3.41:1.89,v.z-dz*dist)
   cam.position.y-=Math.sin(s.pitch)*dist*.75
  }
  cam.position.y=Math.max(water?-.37:.33,cam.position.y)
  cam.rotation.set((interior?-.063:water?-.275:riding?-.244:-.134)+s.pitch,-yaw,0,'YXZ')
  cam.aspect=aspect;cam.fov=(interior?72:riding?59:55)+(aspect<1?13:0)
  cam.updateProjectionMatrix()
  sky(cam,t,s,false,false,ui.reduced,stressed)
  scene.fog.density=Math.min(scene.fog.density,water?.0084:.0103)
  renderer.shadowMap.needsUpdate=frames++%(stressed?4:2)===0
  renderer.toneMappingExposure=1.19
  renderer.render(scene,cam)
 }
}
