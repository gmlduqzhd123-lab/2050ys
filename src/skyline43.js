import {silhouette43} from './parking43.js'
import {coastalDetail43} from './overflight43.js'
import {T,canvas,group,mesh,skySea,shadow,label,sleepScene} from './art.js'
import {ground43,range43,rooflines43,pads43,grid43,meshHeights43,wrap43} from './airspace43.js'
import {airSpeed43,assigned43} from './flight43.js'
import {sea35,main35,alleys35,at35,portal35,houses35,school35,yard35} from './street35.js'
import {helicopter43,pad43} from './rotor43.js'

const sin=Math.sin,cos=Math.cos,PI=Math.PI
const tint=(a,b)=>{const k=sin(a*371.77+b*41.63)*87205.43;return k-Math.floor(k)}
function islandTexture43(){
 const {x,z,step,w,h}=grid43
 return canvas(2048,1536,(c,W,H)=>{
  c.fillStyle='#586348';c.fillRect(0,0,W,H)
  for(let i=0;i<6800;i++){
   const u=tint(i,71)*W,v=tint(i,89)*H,r=tint(i,15)*38
   c.fillStyle=i%2?'#183c3939':'#ac986231'
   c.beginPath();c.arc(u,v,r,0,PI*2);c.fill()
  }
  c.scale(W/(step*w),H/(step*h));c.translate(-x,-z)
  c.lineCap=c.lineJoin='round'
  const stroke=(path,w,color)=>{c.strokeStyle=color;c.lineWidth=w;c.stroke(path)}
  function curve(s0,s1,fn){
   const path=new Path2D()
   for(let s=s0;s<=s1;s+=3.5){
    const p=fn(s)
    if(s===s0)path.moveTo(p.x,p.z);else path.lineTo(p.x,p.z)
   }
   return path
  }
  for(const row of houses35){
   const {x,z,w,h}=row.box
   c.fillStyle='#817e70';c.fillRect(x-w-3,z-h-3,w*2+6,h*2+6)
  }
  const land=curve(0,main35.length,s=>at35(s,0))
  stroke(land,48,'#736e62')
  for(const {from,to,road} of alleys35){
   const street=curve(from,to,s=>road.at(s,0))
   stroke(street,12,'#938779');stroke(street,6,'#56575b')
  }
  const path=new Path2D()
  path.moveTo(-78,-986);path.lineTo(-282,-999);path.lineTo(-280,-955);path.lineTo(-62,-932);path.closePath()
  c.fillStyle='#a19a89';c.fill(path)
  for(const [a,b] of [[0,portal35[0]],[portal35[1],main35.length]]){
   const part=curve(a,b,s=>at35(s,0))
   stroke(part,22,'#b7ac9c');stroke(part,17,'#47474a')
   stroke(part,1.16,'#ddb976')
   c.setLineDash([6,6])
   for(const u of [-4.2,4.2])stroke(curve(a,b,s=>at35(s,u)),.74,'#e4ddcd')
   c.setLineDash([])
  }
  for(const [polygon,color] of [[yard35,'#657e59'],[school35.pitch,'#b39668']]){
   c.beginPath();for(const [a,b] of polygon)c.lineTo(a,b);c.closePath();c.fillStyle=color;c.fill()
  }
  for(const {x,z} of pads43){
   c.fillStyle='#767b72';c.fillRect(x-12,z-12,24,24)
  }
  // 바다가 격자에 가려지지 않게 실제 해안선 바깥은 알파로 잘라 낸다.
  c.globalCompositeOperation='destination-out';c.fillStyle='#000'
  c.beginPath();c.moveTo(84,-1252);c.lineTo(68,-980);c.lineTo(42,-942);c.lineTo(-23,-937);c.lineTo(-97,-951);c.lineTo(-262,-958);c.lineTo(-274,-951);c.lineTo(-277,-882);c.lineTo(-1200,-792);c.lineTo(-3780,-775);c.lineTo(-3790,-20);c.lineTo(1200,-20);c.lineTo(1200,-1252);c.closePath();c.fill()
 })
}
function land43(scene){
 const {x,z,step,w,h}=grid43
 const g=new T.PlaneGeometry(w*step,h*step,w,h)
 g.rotateX(-PI*.5);g.translate(x+w*step*.5,0,z+h*step*.5)
 const v=g.attributes.position
 const data=typeof YS_GROUND43==='string'?Uint8Array.from(atob(YS_GROUND43),ch=>ch.charCodeAt(0)):meshHeights43()
 for(let i=0;i<v.count;i++){
  const y=data[i]/1.4-.3
  const p=v.getZ(i)>-1011&&v.getZ(i)<-940&&pads43.find(p=>!p.high&&Math.hypot(p.x-v.getX(i),p.z-v.getZ(i))<30)
  v.setY(i,p?Math.min(y,p.y-.126):y)
 }
 g.computeVertexNormals()
 const map=islandTexture43()
 mesh(scene,g,new T.MeshLambertMaterial({map,alphaTest:.47}))
 const water=canvas(512,512,c=>{
  c.fillStyle='#235766';c.fillRect(0,0,512,512)
  for(let j=0;j<4800;j++){
   c.fillStyle=j%3?'#0d364137':'#e8eedb28'
   c.fillRect(tint(j,8)*512,tint(j,12)*512,3+27*tint(j,5),1.3)
  }
 })
 water.wrapS=water.wrapT=T.RepeatWrapping;water.repeat.set(14,18)
 const sea=mesh(scene,new T.PlaneGeometry(6400,6400),new T.MeshPhongMaterial({map:water,specular:0x98adac,shininess:48}),-1400,sea35-.12,-1650)
 sea.rotation.x=-PI*.5
 return water
}
function facades43(){
 const map=canvas(256,256,c=>{
  c.fillStyle='#e1dfd7';c.fillRect(0,0,256,256)
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
   const x=i*64,y=j*64
   c.fillStyle='#afb2b3';c.fillRect(x,y+58,64,5)
   c.fillStyle='#86898d';c.fillRect(x+7,y+9,54,34)
   c.fillStyle=(i+j*4)%5?'#3a5360':'#fad59c';c.fillRect(x+8,y+11,48,27)
   c.fillStyle='#918f8e';c.fillRect(x+33,y+11,2,29)
   c.fillStyle='#c7cbca';c.fillRect(x+5,y+40,56,5)
  }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=2
 return map
}
function* buildings43(scene){
 const all=rooflines43(),areas=new Map()
 const wall=new T.MeshLambertMaterial({map:facades43(),vertexColors:true,side:T.DoubleSide})
 const top=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 for(const h of all){
  if(h.id===144)continue
  const id=Math.floor(h.box.x/330)*100+Math.floor(h.box.z/330)
  if(!areas.has(id))areas.set(id,[])
  areas.get(id).push(h)
 }
 const blocks=[]
 for(const items of areas.values()){
  const build=()=>({v:[],c:[],uv:[],ix:[]}),sides=build(),deck=build()
  const pt=(m,x,y,z,color,u=0,v=0)=>{m.v.push(x,y,z);m.uv.push(u,v);m.c.push(color.r,color.g,color.b)}
  const building=[0xf0e6cf,0xbcada1,0xbac4c7,0xf0ebe0,0xceb79c,0xe7dfcb,0xa39782].map(c=>new T.Color(c))
  const roofs=[0x75918e,0x878886,0x577b73,0x8b4e3c,0x667587,0xc1b8a2].map(c=>new T.Color(c))
  const dark=new T.Color()
  for(const {ring,id,floor,top:y,floors,kind,box:b} of items){
   const paint=building[kind===1?0:id%building.length],lid=roofs[kind===1?5:id%roofs.length],base=deck.v.length/3
   const shape=ring.map(([x,z])=>new T.Vector2(x,z))
   const gap=floor-5
   for(const [i,[x,z]] of ring.entries()){
    const [a,b]=ring[(i+1)%ring.length],width=Math.round(Math.hypot(x-a,z-b)/3)
    const u=Math.max(.25,width/4),k=sides.v.length/3,v=(floors+1.67)*.25
    dark.copy(paint).multiplyScalar(.41)
    pt(sides,x,gap,z,dark,0,0);pt(sides,a,gap,b,dark,u,0);pt(sides,a,y,b,paint,u,v);pt(sides,x,y,z,paint,0,v)
    sides.ix.push(k,k+2,k+1,k,k+3,k+2)
    pt(deck,x,y,z,lid)
   }
   for(const [a,b,c] of T.ShapeUtils.triangulateShape(shape,[]))deck.ix.push(base+a,base+c,base+b)
   if(b.w>2&&b.h>2){
    const k=deck.v.length/3,m=kind===1?3:1.6
    for(const [x,z] of [[-1,-1],[-1,1],[1,1],[1,-1]])pt(deck,b.x+x*m,y+.24,b.z+z*m*.66,building[2])
    deck.ix.push(k,k+1,k+2,k,k+2,k+3)
   }
  }
  for(const [data,coat] of [[sides,wall],[deck,top]]){
   const g=new T.BufferGeometry()
   for(const [name,list,n] of [['position',data.v,3],['color',data.c,3],['uv',data.uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(list,n))
   g.setIndex(data.ix);g.computeVertexNormals();g.computeBoundingSphere()
   const body=mesh(scene,g,coat);body.matrixAutoUpdate=false;blocks.push(body)
  }
  yield '항공 지도를 준비하고 있습니다.'
 }
 return blocks
}
// 지상과 비행에 같은 조명 구성을 쓴다. 야간에도 광원 수가 바뀌지 않아
// 휴대폰에서 탑승하거나 탐조등을 켤 때 그래픽 프로그램을 다시 만들지 않는다.
function flightLights43(scene){
 const panel=new T.PointLight(0x8be2ff,0,1.9)
 const port=new T.PointLight(0xff423a,0,1.64),starboard=new T.PointLight(0x3aff83,0,1.64)
 const near=new T.PointLight(0xffba60,0,6),far=new T.PointLight(0x7ceaff,0,6)
 scene.add(panel,port,starboard,near,far)
 return (rig,night,pad)=>{
  panel.intensity=night?.4:.046
  port.intensity=starboard.intensity=night?.64:.062
  rig.updateWorldMatrix(true,false)
  panel.position.set(0,1.421,-1.07).applyMatrix4(rig.matrixWorld)
  port.position.set(-1.31,2.14,5.52).applyMatrix4(rig.matrixWorld)
  starboard.position.set(1.31,2.14,5.52).applyMatrix4(rig.matrixWorld)
  near.intensity=far.intensity=night?9:1.2
  const x=sin(pad.yaw)*8.492,z=-cos(pad.yaw)*8.492
  near.position.set(pad.x-x,pad.y+.58,pad.z-z)
  far.position.set(pad.x+x,pad.y+.58,pad.z+z)
 }
}
export function* hangar43(ground,renderer){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(59,1,.12,1740)
 scene.userData.rescueBay=true;scene.userData.sea35={x:0,y:sea35,z:-793,on:false}
 const sky=skySea(scene,false)
 yield '항공 지형을 준비하고 있습니다.'
 const ocean=land43(scene)
 yield '여객선터미널을 준비하고 있습니다.'
 const blocks=yield* coastalDetail43(scene),planes=[]
 blocks.push(...(yield* buildings43(scene)))
 for(let i=0;i<3;i++){
  yield '헬리콥터를 준비하고 있습니다.  '+(i+1)+' / 3'
  const helicopter=helicopter43(scene,i);planes.push(helicopter)
  helicopter.root.visible=false;helicopter.pose(0,0,0,false,false,true)
 }
 const quiet=planes.map(p=>silhouette43(p.root,.096))
 const places=pads43.map(q=>{
  const base=pad43(ground,q)
  // 바닥 글자와 작은 등화는 근거리에서만 개별 재질로 그린다.
  const detail=base.children[0],disc=silhouette43(detail)
  base.add(disc)
  const distant=quiet[q.kind].clone()
  distant.rotation.y=-q.yaw;base.add(distant)
  const air=pad43(scene,q,false)
  const waiting=planes[q.kind].root.clone()
  waiting.visible=true
  const ship=group(base)
  ship.rotation.y=-q.yaw;ship.add(waiting)
  shadow(ship,0,.042,1,5.8,9)
  const stamp=group(air)
  stamp.rotation.y=-q.yaw
  const sign=label(stamp,q.name,0,.025,6.71,4.372,.764,'#24393d','#fcf6e2')
  sign.rotation.x=-PI*.5
  return {base,ship,waiting,detail,disc,distant,kind:q.kind,q,far:false}
 })
 const shade=shadow(scene,0,.08,0,5.5,10),fade=shade.material.clone()
 shade.material=fade
 const spot=new T.SpotLight(0xeaf6ff,0,106,.338,.425,1.8)
 scene.add(spot,spot.target)
 const lights=flightLights43(scene)
 const lamp=new T.DirectionalLight(0xfff1db,1.56)
 scene.add(lamp,lamp.target)
 const marker=group(scene)
 for(let j=0;j<2;j++){
  const ring=mesh(marker,new T.RingGeometry(9.8+j,10.2+j,40),new T.MeshBasicMaterial({color:0xffd36c,side:T.DoubleSide}))
  ring.rotation.x=-PI*.5
 }
 sleepScene(scene)
 let active=false,chase,bank=0,nose=0,camLook=0
 function park(d,loc,stressed){
  active=false
  for(const stop of places){
   const {base,q}=stop
   const dist=range43(loc,q)
   base.visible=!!d.road33?.lots43&&dist<(stressed?112:176)
   if(!base.visible)continue
   const show=!d.road33.hangars43?.includes(q.id)
   stop.far=dist>(stressed?36:56)+(stop.far?-3:3)
   stop.ship.visible=show&&!stop.far
   stop.distant.visible=show&&stop.far
   stop.detail.visible=!stop.far
   stop.disc.visible=stop.far
   const kind=assigned43(d,q)
   if(kind!==stop.kind){
    stop.kind=kind
    stop.distant.geometry=quiet[kind].geometry
    const copy=planes[kind].root.clone();copy.visible=true
    copy.position.set(0,0,0);copy.rotation.set(0,0,0)
    stop.ship.remove(stop.waiting);stop.ship.add(copy);stop.waiting=copy
   }
  }
 }
 function draw(d,s,ui,motion,dt,aspect,stressed){
  const f=d.flight43,p=motion.pose(f),time=motion.time(d.clock)/30,wet=d.weather==='rain'
  const still=ui.reduced||ui.steadyView||ui.still42,fp=f.cam
  const ship=planes[f.kind],speed=airSpeed43(f),yaw=p.yaw
  if(!active){chase=yaw;active=true;bank=nose=0;camLook=0}
  for(const plane of planes)plane.root.visible=plane===ship
  const sx=sin(yaw),sz=-cos(yaw),roll=f.vx*cos(yaw)+f.vz*sin(yaw),forward=f.vx*sx+f.vz*sz
  const approach=1-Math.exp(-dt*4.8)
  bank+=((still?0:T.MathUtils.clamp(-f.turn*.105-roll*.006,-.265,.265))-bank)*approach
  nose+=((still?0:T.MathUtils.clamp(-forward*.0029,-.17,.107))-nose)*approach
  ship.root.position.set(p.x,p.y,p.z);ship.root.rotation.y=-yaw
  ship.pose(f.rpm,dt,time,fp,d.lights,still,nose,bank)
  let floor=ground43(p.x,p.z),pad,nearest=Infinity
  for(const {q} of places){
   const gap=range43(q,p)
   if(gap<nearest){pad=q;nearest=gap}
   if(gap<10.4)floor=q.y
  }
  shade.position.set(p.x,floor+.07,p.z);shade.rotation.z=-yaw
  fade.opacity=Math.max(0,.83-(p.y-floor)/72)
  if(aspect!==camera.aspect){camera.aspect=aspect;camera.updateProjectionMatrix()}
  chase=fp?yaw:chase+wrap43(yaw-chase)*(1-Math.exp(-dt*6.8))
  camLook+=(f.pan-camLook)*(1-Math.exp(-dt*14))
  const aim=chase+camLook,ax=sin(aim),az=-cos(aim)
  if(fp){
   const pos=ship.rig.localToWorld(camera.position.set(-.296,1.691,-.45))
   camera.lookAt(pos.x+ax*8,pos.y-.57+s.pitch*7.6,pos.z+az*8)
  }else{
   const dist=14.6+Math.min(speed*.044,2.6)+(ui.distance23??2.5)*.83
   const down=Math.min(3.83,(p.y-floor)*.11)
   camera.position.set(p.x-dist*ax,p.y+6.32+down,p.z-dist*az)
   camera.lookAt(p.x+ax*5,p.y+1.19+s.pitch*17,p.z+az*5)
  }
  const dest=pads43[f.goal]
  marker.position.set(dest.x,dest.y+.12,dest.z)
  marker.visible=range43(f,dest)<680
  for(const obj of blocks){
   const r=obj.geometry.boundingSphere
   obj.visible=r.center.distanceToSquared(camera.position)<((stressed?468:758)+r.radius)**2
  }
  lights(ship.rig,d.night,pad)
  spot.intensity=f.kind===1?1155:d.lights?550:0
  if(spot.intensity){
   spot.position.set(p.x+sx*2.21,p.y+.554,p.z+sz*2.21)
   spot.target.position.set(p.x+sx*16,p.y-22,p.z+sz*16)
  }
  lamp.position.set(p.x+13,p.y+19,p.z+11);lamp.target.position.copy(ship.root.position)
  lamp.intensity=d.night?.72:1.38
  ocean.offset.set(time*.0013,time*.00086)
  scene.userData.base35=camera.position.y-10-Math.min(35,p.y*.135)
  sky(camera,time,s,false,false,true,stressed)
  scene.fog.density=(stressed?.00298:.00229)+(wet?.00088:0)
  renderer.render(scene,camera)
 }
 return {park,draw,warm:()=>renderer.compileAsync?.(scene,camera).catch(()=>{})}
}
