import {T,V,group,box,cyl,beam,ball,label,mesh,batch,shadow,mat,finish35} from './art.js'
import {packScenery} from './batching.js'
import {fuse} from './fuse.js'
import {auto23,paint35,wheel23,glass23} from './motors23.js'
import {pilotHands,dashboard24} from './cockpit24.js'
import {bike34} from './rides34.js'
import {rides35,catalog43} from './rides35.js'
import {silhouette43} from './parking43.js'
const iron='metal:484c4d',trim='metal:b9bfc0:.28',rubber=0x232727,grey=0x8d9697,red='lit:ff482c',white='lit:fff3bd',dark='leather:26262b'

// 택시와 경찰차는 승용차 뼈대에 색과 지붕 위 물건만 다르게 단다.
const looks={
 taxi:{paint:0xd9d5c6,label:'여수 07',top(g,x){
  box(g,iron,0,x.roof+.075,x.front+.36,.62,.05,.24,.02)
  box(g,'lit:f0b541',0,x.roof+.185,x.front+.36,.56,.17,.19,.05)
  for(const d of [-1,1])label(g,'택시',0,x.roof+.187,x.front+.36+d*.099,.44,.13,'#e9a92f','#3a2410',d<0?Math.PI:0)
  for(const d of [-1,1]){box(g,0xe08a2c,d*(x.w+.008),.86,.1,.022,.09,x.h*1.62);label(g,'여수 택시',d*(x.w+.022),.7,x.front+.98,1,.2,'#d9d5c6','#5b3413',d*Math.PI/2)}
 }},
 police:{paint:0xe6e9ea,label:'여수 112',top(g,x){
  for(const d of [-1,1]){
   box(g,0x1f4f9c,d*(x.w+.008),.8,.06,.022,.2,x.h*1.66);box(g,0xe3b93c,d*(x.w+.012),.68,.06,.022,.035,x.h*1.66)
   label(g,'경찰',d*(x.w+.026),.805,x.front+.98,.94,.2,'#1f4f9c','#f4f6f2',d*Math.PI/2)
  }
  box(g,0x1f4f9c,0,1.034,(x.front-x.h)*.5,x.w*1.2,.018,.5)
  box(g,iron,0,x.roof+.075,x.front+.42,1.18,.05,.26,.02);box(g,0xd8dcdc,0,x.roof+.15,x.front+.42,.24,.13,.2,.03)
 },live(frame,x){
  const lamps=[-1,1].map(d=>{const q=group(frame);box(q,d<0?'lit:ff3b30':'lit:3f8bff',d*.35,x.roof+.16,x.front+.42,.44,.15,.21,.04);return q})
  const dull=[-1,1].map(d=>{const q=group(frame);box(q,d<0?0x6d2320:0x24406e,d*.35,x.roof+.155,x.front+.42,.43,.14,.2,.04);return q})
  return (v,t,reduce)=>{
   const on=v.siren35>0
   for(const i of [0,1]){lamps[i].visible=on&&(reduce||Math.sin(t*15+i*Math.PI)>-.15);dull[i].visible=!lamps[i].visible}
  }
 }}
}

function spokes(parent,r,tube,y,z,front,rim=grey){
 const axle=group(parent,0,y,z),t=group(axle)
 mesh(t,new T.TorusGeometry(r-tube,tube,6,24),rubber).rotation.y=Math.PI/2
 mesh(t,new T.TorusGeometry(r-tube*2.1,tube*.45,4,24),rim).rotation.y=Math.PI/2
 cyl(t,iron,0,0,0,.03,.03,.1,8).rotation.z=Math.PI/2
 const n=r>.2?14:6
 for(let i=0;i<n;i++){const a=i*Math.PI*2/n;beam(t,rim,[i%2?.028:-.028,0,0],[0,Math.cos(a)*(r-tube*2),Math.sin(a)*(r-tube*2)],r>.2?.0035:.012,4)}
 batch(t);return {axle,t,front}
}
const place=(root,v)=>{root.position.set(v.x,v.y35||0,v.z);root.rotation.set(v.lean35||0,-v.yaw,v.roll35||0,'YXZ')}
const roll=(wheels,v,k)=>{for(const {axle,t,front} of wheels){if(front)axle.rotation.y=-k*v.steer;t.rotation.x=-v.spin}}

// 누구나 빌려 타는 공영자전거. 앞바구니와 낮은 차체가 달렸다.
function cycle35(scene){
 const root=group(scene),frame=group(root),skin=group(frame),handle=group(frame,0,1.02,-.4)
 const teal=0x2f8f86,cream=0xe8e4d3;shadow(root,0,.025,0,.62,1.95)
 const wheels=[spokes(root,.34,.026,.34,-.57,true),spokes(root,.34,.026,.34,.55,false)]
 // 뒷바퀴와 크랭크, 안장을 잇는 뼈대와 낮게 휜 앞쪽 뼈대.
 beam(skin,teal,[0,.3,.08],[0,.82,.2],.026);beam(skin,teal,[0,.32,.06],[0,.46,-.2],.034);beam(skin,teal,[0,.46,-.2],[0,.84,-.44],.034)
 beam(skin,teal,[0,.42,.1],[0,.78,-.41],.02)
 for(const s of [-1,1]){
  beam(skin,teal,[s*.03,.3,.08],[s*.055,.34,.55],.014);beam(skin,teal,[s*.03,.72,.18],[s*.055,.34,.55],.012)
  beam(handle,teal,[s*.03,-.2,-.06],[s*.055,-.68,-.17],.014)
  beam(handle,grey,[0,.06,.03],[s*.2,.1,.05],.013);beam(handle,grey,[s*.2,.1,.05],[s*.29,.08,.2],.013);beam(handle,dark,[s*.285,.083,.15],[s*.295,.078,.26],.019)
  beam(skin,grey,[s*.07,.34,.55],[s*.085,.74,.62],.007)
 }
 box(handle,cream,0,-.32,-.17,.075,.012,.4,.006);box(skin,cream,0,.705,.55,.075,.012,.42,.006)
 box(skin,cream,0,.72,.5,.09,.02,.5,.008);box(skin,cream,0,.52,.2,.03,.22,.34,.01)
 cyl(skin,grey,0,.86,.21,.015,.015,.14,8);box(skin,dark,0,.945,.235,.17,.055,.25,.025);box(skin,dark,0,.945,.11,.07,.04,.16,.02)
 cyl(skin,grey,0,.31,.07,.085,.085,.018,18).rotation.z=Math.PI/2;box(skin,cream,.05,.34,.3,.012,.09,.52,.02)
 const stand=beam(frame,grey,[0,.36,.06],[.13,.05,.17],.008)
 // 바구니와 종, 앞등.
 for(let i=0;i<5;i++)for(const [x,z,w,d] of [[0,-.13,.34,.006],[0,-.37,.34,.006],[-.17,-.25,.006,.24],[.17,-.25,.006,.24]])box(handle,grey,x,-.12+i*.055,z,w,.008,d)
 for(const x of [-.17,-.085,0,.085,.17])for(const z of [-.13,-.37])box(handle,grey,x,-.01,z,.006,.23,.006)
 box(handle,iron,0,-.125,-.25,.34,.012,.24);ball(handle,trim,-.12,.13,.05,.03,.025,.03,8)
 label(handle,'공영자전거',0,-.01,-.38,.3,.09,'#e8e4d3','#1d5f59',Math.PI);label(skin,'12',.07,.52,.2,.12,.12,'#2f8f86','#fff6df',Math.PI/2);label(skin,'12',-.02,.52,.2,.12,.12,'#2f8f86','#fff6df',-Math.PI/2)
 const lamp=cyl(handle,white,0,-.22,-.12,.035,.035,.04,10);lamp.rotation.x=1.57
 batch(skin)
 const steady=group(handle);for(const c of [...handle.children])if(c!==steady&&c!==lamp)steady.add(c);batch(steady)
 const crank=group(frame,0,.31,.07),feet=[-1,1].map(d=>{const q=group(crank,d*.09,d*.17,0);box(q,rubber,d*.04,0,0,.1,.025,.07,.006);return q})
 beam(crank,grey,[-.08,-.17,0],[-.05,0,0],.011);beam(crank,grey,[.08,.17,0],[.05,0,0],.011)
 const brake=box(frame,red,0,.66,.78,.07,.045,.025),grip=new V(),foot=new V()
 return (v,t,lights,pilot,reduce)=>{
  place(root,v);handle.rotation.y=-v.steer*.55;roll(wheels,v,.55)
  const lean=pilot&&!reduce?-v.steer*Math.min(.2,Math.abs(v.v)*.03):0;frame.rotation.z=lean
  crank.rotation.x=-v.spin*.42;for(const q of feet)q.rotation.x=-crank.rotation.x
  lamp.visible=lights;brake.visible=v.brake||lights;stand.visible=!pilot
  return {bike:true,wheel:handle,grips:[.29,.085,.2],handle:handle.localToWorld(grip.set(-.33,0,.1)),radius:.3,x:0,z:.17,height:1.62,roll:lean,back:-1.4,up:-.75,eye:[1.38,.42],lean:-.2,
   pedal:d=>foot.set(d*.1,.31+Math.cos(crank.rotation.x)*d*.17,.07+Math.sin(crank.rotation.x)*d*.17)}
 }
}

// 서서 타는 전동 킥보드.
function kick35(scene){
 const root=group(scene),frame=group(root),skin=group(frame),handle=group(frame,0,.2,-.45)
 const mint=0x39bfa0;shadow(root,0,.02,0,.5,1.35)
 const wheels=[spokes(root,.115,.032,.115,-.5,true,iron),spokes(root,.115,.032,.115,.46,false,iron)]
 box(skin,iron,0,.135,.02,.19,.075,.74,.03);box(skin,0x1d2122,0,.177,.02,.17,.012,.68);box(skin,mint,0,.12,.02,.205,.03,.7,.012)
 for(let i=0;i<9;i++)box(skin,0x3a4242,0,.185,-.25+i*.066,.15,.004,.012)
 beam(skin,iron,[0,.14,-.33],[0,.24,-.45],.038);box(skin,iron,0,.2,.47,.11,.05,.24,.02).rotation.x=-.24
 beam(handle,iron,[0,-.02,0],[0,.06,.01],.036);beam(handle,mint,[0,.04,.01],[0,.93,.1],.024);beam(handle,iron,[0,-.06,-.02],[.05,-.085,-.05],.018);beam(handle,iron,[0,-.06,-.02],[-.05,-.085,-.05],.018)
 beam(handle,iron,[-.25,.95,.1],[.25,.95,.1],.015);for(const s of [-1,1]){beam(handle,dark,[s*.15,.95,.1],[s*.26,.95,.1],.021);beam(handle,grey,[s*.1,.94,.07],[s*.21,.925,.05],.006)}
 box(handle,iron,0,.97,.085,.09,.035,.07,.012);box(handle,'lit:7fe3c4',0,.99,.088,.06,.004,.04);label(handle,'충전 완료',0,.62,.1,.05,.16,'#39bfa0','#103a31')
 const lamp=box(handle,white,0,.86,.05,.05,.045,.03,.01),still=group(handle);for(const c of [...handle.children])if(c!==still&&c!==lamp)still.add(c)
 batch(skin);batch(still)
 const brake=box(frame,red,0,.215,.595,.08,.03,.02),grip=new V()
 return (v,t,lights,pilot,reduce)=>{
  place(root,v);handle.rotation.y=-v.steer*.6;roll(wheels,v,.6)
  const lean=pilot&&!reduce?-v.steer*Math.min(.19,Math.abs(v.v)*.03):0;frame.rotation.z=lean
  lamp.visible=lights;brake.visible=v.brake||lights
  return {bike:true,wheel:handle,grips:[.215,.965,.1],handle:handle.localToWorld(grip.set(-.33,.4,.1)),radius:.23,x:0,z:-.06,height:1.79,roll:lean,back:-1.3,up:-.65,eye:[1.44,.35],stand:.19,lean:-.04}
 }
}

// 좁은 언덕길을 다니는 작은 마을버스. 앞은 -Z이다.
function bus35(scene){
 const q=rides35.bus,h=q.half,w=1.06,roof=2.62,front=-h+.14,back=h-.1
 const shell=group(scene),frame=group(shell),skin=group(frame),m=paint35(0x4d9a6a),cream=paint35(0xe6e2cf);shadow(shell,0,.022,0,2.95,h*2.5)
 box(skin,iron,0,.42,0,w*1.94,.24,h*1.94,.08);box(skin,m,0,.8,0,w*2,.66,h*2,.1);box(skin,cream,0,1.17,0,w*1.985,.1,h*1.97,.03)
 box(skin,cream,0,roof-.05,0,w*1.94,.22,h*1.95,.09);box(skin,cream,0,2.31,0,w*1.99,.34,h*1.965,.04)
 box(skin,iron,0,.56,0,w*1.8,.02,h*1.84)
 box(skin,0x59605d,0,.585,0,w*1.84,.03,h*1.86)
 // 창 기둥과 유리. 오른쪽 앞에는 문이 있다.
 const posts=[front+.06,-1.72,-.62,.5,1.62,back-.08]
 for(const d of [-1,1]){
  for(const z of posts)box(skin,cream,d*(w-.03),1.7,z,.07,1.02,z===posts[0]?.12:.1)
  box(skin,glass23,d*(w-.035),1.7,0,.02,.98,h*1.86);box(skin,trim,d*(w+.004),1.235,.1,.012,.02,h*1.7)
  label(skin,'여수 마을버스',d*(w+.012),.83,.75,1.5,.22,'#4d9a6a','#fff6df',d*Math.PI/2)
  box(skin,iron,d*(w+.006),.5,0,.03,.07,h*1.2,.015)
  for(const z of [-h+1.12,h-1.12]){const lip=j=>[d*(w+.022),.42+.47*Math.sin(j*Math.PI/8),z+.5*Math.cos(j*Math.PI/8)];for(let j=0;j<8;j++)beam(skin,dark,lip(j),lip(j+1),.034,5)}
  box(skin,iron,d*(w+.18),1.86,front-.1,.05,.36,.16,.03);beam(skin,iron,[d*(w-.02),2.14,front+.02],[d*(w+.18),2.04,front-.1],.018)
  for(const end of [-1,1])box(skin,trim,d*(w-.24),.72,(h+.005)*end,.34,.17,.05,.03)
 }
 box(skin,iron,w+.006,1.28,front+.62,.018,1.62,.92,.02);for(const z of [.4,.84])box(skin,glass23,w+.02,1.42,front+z,.012,1.2,.36)
 for(const [z,s] of [[front,-1],[back,1]]){box(skin,glass23,0,1.7,z+s*.02,w*1.86,.98,.024);for(const d of [-1,1])box(skin,cream,d*(w-.05),1.7,z,.11,1.02,.1)}
 // 앞의 행선지와 뒤의 번호.
 box(skin,iron,0,2.31,-h-.005,1.5,.26,.05,.02);label(skin,'05 이순신광장 ↔ 여문',0,2.31,-h-.035,1.42,.2,'#141c1b','#ffc65c',Math.PI)
 label(skin,'여수 마을 05',0,.62,h+.04,.62,.16,'#e8e4d3','#22463a');box(skin,iron,0,.5,-h-.02,w*1.9,.15,.1,.03);box(skin,iron,0,.5,h+.02,w*1.9,.15,.1,.03)
 for(let j=0;j<4;j++)box(skin,iron,0,.66+j*.06,-h-.02,.9,.03,.03)
 // 의자와 손잡이.
 for(const z of [-.95,-.05,.85,1.75])for(const d of [-1,1]){if(d>0&&z<-.5)continue;box(skin,'cloth:3d6f8a',d*.7,.98,z,.52,.12,.42,.04);box(skin,'cloth:3d6f8a',d*.7,1.33,z+.23,.52,.66,.1,.04)}
 box(skin,'cloth:3d6f8a',0,1.02,h-.55,1.8,.14,.5,.04)
 for(const d of [-1,1]){beam(skin,trim,[d*.36,2.12,-1.9],[d*.36,2.12,2.4],.014,5);for(let j=0;j<7;j++){beam(skin,dark,[d*.36,2.12,-1.6+j*.6],[d*.36,1.95,-1.6+j*.6],.008,4);box(skin,'lit:e8c15a',d*.36,1.93,-1.6+j*.6,.09,.03,.02)}}
 const seat=front+1.05;box(skin,dark,-.5,1.02,seat,.52,.14,.48,.05);box(skin,dark,-.5,1.42,seat+.24,.5,.74,.12,.05)
 box(skin,iron,0,1.17,front+.17,w*1.8,.18,.34,.05)
 const steering=mesh(frame,new T.TorusGeometry(.2,.017,6,24),dark,-.5,1.3,front+.42);steering.rotation.x=-.55
 const spoke=group(steering);for(let n=0;n<3;n++){const a=.17+n*2.09;beam(spoke,iron,[0,0,0],[Math.cos(a)*.2,Math.sin(a)*.2,0],.012)}
 const hands=pilotHands(frame,steering,.2),dashboard=dashboard24(frame,front+.24,2.2),wheels=[]
 for(const d of [-1,1])for(const z of [-1,1]){const g=group(shell,0,0,0);g.scale.setScalar(1.22);wheels.push(wheel23(g,d*(w-.06)/1.22,z*(h-1.12)/1.22))}
 const lights=group(frame),brake=group(frame)
 for(const d of [-1,1]){box(lights,white,d*(w-.24),.72,-h-.03,.28,.12,.03);box(brake,red,d*(w-.2),.95,h+.03,.2,.3,.03)}
 batch(skin);batch(brake)
 const door=group(frame,w,.62,front+.18),crack=group(frame,.2,1.75,front-.03),spring={time:-1,y:0,pitch:0,roll:0},hold=new V()
 box(door,m,.02,.4,.44,.03,.9,.84,.02);batch(door)
 for(let j=0;j<9;j++){const a=j*2.4,r=.17+.05*(j%3);beam(crack,'lit:b9cbd3',[0,0,0],[r*Math.cos(a),r*Math.sin(a),0],.003)}
 batch(crack)
 const load=group(frame,0,.9,1.1);for(const x of [-.2,.2])cyl(load,'metal:736957',x,0,0,.14,.14,.46,12);batch(load)
 return (v,t,lit,pilot,reduce,cab=false,rain=false,entry=1)=>{
  place(shell,v)
  const dt=t-spring.time,k=dt<0||dt>.25?1:1-Math.exp(-dt*5.5);spring.time=t
  spring.y+=((reduce?0:Math.sin(v.spin*.6)*Math.min(.014,Math.abs(v.v)*.0012))-spring.y)*k
  spring.pitch+=(v.tilt*.12-spring.pitch)*k;spring.roll+=(-v.steer*v.v*.0062-spring.roll)*k
  frame.position.y=spring.y;frame.rotation.set(spring.pitch,0,spring.roll)
  door.rotation.y=1.2*Math.sin(Math.PI*entry);crack.visible=!!v.glass;load.visible=!!v.cargo||!!v.loaded24
  steering.rotation.z=-v.steer*2.2;hands(cab,v.steer);const mirror=dashboard(t,rain,cab)
  for(const {hub,tyre,front:f} of wheels){hub.rotation.y=f?-v.steer*.44:0;tyre.rotation.x=-v.spin*.82}
  lights.visible=lit;brake.visible=!!v.brake
  return {wheel:steering,radius:.2,mirror,handle:door.localToWorld(hold.set(.1,.4,.7)),height:1.92,sit:1.12,z:seat-.1,x:-.5,back:2.7,up:1.15}
 }
}

import {specialModels43} from './roadsters43.js'
const makers={
 ...specialModels43,
 mini:s=>auto23(s,0),suv:s=>auto23(s,1),truck:s=>auto23(s,2),bike:s=>bike34(s),medic:s=>auto23(s,1,true),
 moto:s=>bike34(s,true),cycle:cycle35,kick:kick35,bus:bus35,
 taxi:s=>auto23(s,0,false,{...looks.taxi,half:rides35.taxi.half,top:rides35.taxi.top,addon:looks.taxi.top,roof:1.58,front:-.62,back:.98,rear:.44}),
 police:s=>auto23(s,0,false,{...looks.police,half:rides35.police.half,top:rides35.police.top,addon:looks.police.top,roof:1.58,front:-.62,back:.98,rear:.44})
}
// 가까운 정차 차량의 색만 다른 부품은 선형 RGB를 정점에 담아 한 번에 그린다.
// 유리, 번호판, 개별 가공한 도장과 그림자 설정은 분리하고 주행 시 원래 관절을 쓴다.
const vertexPaint35=new Map()
function tinted35(m){
 const key=finish35(m)
 if(!vertexPaint35.has(key)){
  const paint=m.clone()
  paint.color.set(0xffffff);paint.vertexColors=true
  vertexPaint35.set(key,paint)
 }
 return vertexPaint35.get(key)
}
export function parkedParts35(flat){
 const parked=new T.Group(),bins=new Map()
 for(const mesh of flat.children){
  const m=mesh.material
  const id=m.vertexColors||mesh.geometry.hasAttribute('color')?m.id:finish35(m)??m.id
  const key=m.transparent?mesh:id+'/'+mesh.castShadow+'/'+mesh.receiveShadow+'/'+mesh.renderOrder
  const parts=bins.get(key)
  if(parts)parts.push(mesh)
  else bins.set(key,[mesh])
 }
 for(const parts of bins.values()){
  const o=parts[0],single=parts.length===1
  const mixed=!single&&parts.some(p=>p.material!==o.material)
  const g=single?o.geometry:fuse(parts.map(p=>({geo:p.geometry,matrix:p.matrix,color:mixed?p.material.color.toArray():null})))
  const mesh=new T.Mesh(g,mixed?tinted35(o.material):o.material)
  mesh.matrixAutoUpdate=false
  if(single)mesh.matrix.copy(o.matrix)
  mesh.castShadow=o.castShadow;mesh.receiveShadow=o.receiveShadow;mesh.renderOrder=o.renderOrder
  parked.add(mesh)
 }
 return parked
}
// 원경에서는 외장을 한 번 더 묶되, 번호판과 유리 재질은 유지한다.
function still35(scene,root,update){
 const still=group(scene)
 update({x:0,z:0,yaw:0,spin:0,v:0,steer:0,tilt:0,hp:100,cargo:0,fuel:100,brake:false},0,false,false,true)
 root.updateWorldMatrix(true,true)
 root.traverseVisible(o=>{
  if(!o.isMesh)return
  const mesh=new T.Mesh(o.geometry,o.material)
  mesh.matrixAutoUpdate=false;mesh.matrix.copy(o.matrixWorld)
  mesh.castShadow=o.castShadow;mesh.receiveShadow=o.receiveShadow;mesh.renderOrder=o.renderOrder
  if(o.material.map?.isCanvasTexture)mesh.userData.keep=true
  still.add(mesh)
 })
 const parked=parkedParts35(still)
 scene.add(parked)
 packScenery(still)
 for(const o of still.children)o.matrixAutoUpdate=false
 parked.visible=still.visible=root.visible=false
 return {still,parked}
}
const idle35=v=>!v.v&&!v.brake&&!v.siren35&&!v.cargo&&!v.loaded24&&!v.glass&&!v.damage25&&v.hp===100
export const pristine35=(v,rain)=>!rain&&!v.spin&&!v.steer&&!v.tilt&&v.fuel===100&&idle35(v)
export function quietCar35(v,range2,wasFar,stressed){
 const edge=(stressed?14:20)+(wasFar?-2:2)
 return range2>edge*edge&&idle35(v)
}
// 길 위에는 같은 탈것이 두 대 서지 않으므로 종류마다 하나씩만 만들어 둔다.
export function* garage35(scene){
 const all={},kinds=Object.keys(makers)
 for(const [i,kind] of kinds.entries()){
  yield `차량을 준비하고 있습니다.  ${i+1} / ${kinds.length}`
  const root=group(scene),update=makers[kind](root)
  const shapes=still35(scene,root,update)
  // 가까운 차체와 먼 주차장의 배경 차량 모두 종류별로 한 벌씩만 준비한다.
  const quiet=silhouette43(shapes.parked,catalog43[kind].radius<.8?.045:.06)
  quiet.visible=false;scene.add(quiet)
  all[kind]={root,update,quiet,...shapes}
 }
 return all
}
