import {T,group,mesh,box,cyl,beam,ball,shadow,batch,mat,label} from './art.js'
import {medicalCab34} from './rides34.js'
import {trim24,swell24,trail24} from './swell24.js'
import {pilotHands,dashboard24} from './cockpit24.js'
import {fleet} from './drive23.js'
const stripe='metal:ef6736',rubber='leather:26262b',trim='metal:b9bfc0:.28',iron='metal:484c4d',red='lit:ff422b',white='lit:fff3bd'
export const glass23=new T.MeshStandardMaterial({color:0x3b6170,transparent:true,opacity:.21,roughness:.15,metalness:.34,side:T.DoubleSide})
function clearCoat29(shader){
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
  vec3 eye29=normalize(vViewPosition);
  float edge29=pow(1.-abs(dot(eye29,normal)),3.);
  vec3 reflection29=inverseTransformDirection(reflect(-eye29,normal),viewMatrix);
  float sky29=smoothstep(-.08,.25,reflection29.y);
  float glint29=1.-smoothstep(.016,.073,abs(reflection29.y-.14));
  outgoingLight+=mix(vec3(.032,.024,.019),vec3(.116,.155,.187),sky29)*(.25+edge29)+vec3(.2,.17,.12)*glint29*(.16+edge29);
  #include <opaque_fragment>
 `)
}
const glass=glass23
glass.onBeforeCompile=clearCoat29
glass.depthWrite=false
function paint(id){
 const m=mat('metal:'+fleet[id][5].toString(16).padStart(6,'0')).clone()
 m.onBeforeCompile=clearCoat29
 m.metalness=.24;m.roughness=.34;m.emissive.copy(m.color).multiplyScalar(.18);return m
}
export function paint35(hex){const m=paint(0);m.color.setHex(hex);m.emissive.setHex(hex).multiplyScalar(.18);return m}
// All whitecaps from one crossing share a draw call. The matrices and
// Object3Ds live for the lifetime of the vehicle, including on low-end devices.
function particles32(parent,material,n){
 const batch=new T.InstancedMesh(new T.SphereGeometry(1,6,5),material,n)
 batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
 batch.frustumCulled=false
 parent.add(batch)
 const slots=Array.from({length:n},()=>new T.Object3D())
 return {slots,flush(){
  let count=0
  for(const p of slots)if(p.visible){p.updateMatrix();batch.setMatrixAt(count++,p.matrix)}
  batch.count=count
  batch.instanceMatrix.needsUpdate=true
 }}
}
export function wheel23(root,x,z){
 const hub=group(root,x,.356,z),tyre=group(hub)
 cyl(tyre,rubber,0,0,0,.354,.354,.241,22).rotation.z=Math.PI/2
 for(let i=0;i<20;i++){
  const q=group(tyre);q.rotation.x=i*Math.PI/10
  box(q,iron,0,.351,0,.227,.019,.033)
 }
 const d=Math.sign(x)
 for(const [r,h,m] of [[.245,.13,trim],[.216,.136,iron],[.091,.156,trim]])
  cyl(tyre,m,d*h,0,0,r,r,.023,16).rotation.z=Math.PI/2
 for(let j=0;j<6;j++){
  const q=group(tyre);q.rotation.x=j*1.047
  box(q,trim,d*.154,.129,0,.017,.146,.038)
  cyl(q,rubber,d*.17,.057,0,.012,.012,.012,6).rotation.z=Math.PI/2
 }
 for(let j=0;j<14;j++){
  const a=j*Math.PI/7
  box(tyre,trim,d*.139,.276*Math.cos(a),.276*Math.sin(a),.005,.012,.044).rotation.x=a
 }
 batch(tyre)
 return {hub,tyre,front:z<0}
}
// The local forward axis is -Z for both the camera and every vehicle.
// look를 주면 뒤가 낮은 승용차가 된다. 택시와 경찰차가 쓴다.
export function auto23(scene,id,medic=false,look=null){
 const shell=group(scene),frame=group(shell),skin=group(frame),m=look?paint35(look.paint):paint(id),h=look?.half||fleet[id][4],truck=id===2
 if(medic){m.color.setHex(0xdedecd);medicalCab34(skin,h)}
 const w=look?.9:id===0?.86:.974,roof=look?.roof||(id===0?1.55:1.86),front=look?look.front:truck?-1.96:-.55,back=look?look.back:truck?-.34:h-.34,slant=look?.rear||.18
 shadow(shell,0,.022,0,2.78,h*2.67)
 box(skin,iron,0,.392,0,w*1.94,.228,h*1.95,.095)
 box(skin,m,0,.727,0,w*2,.55,h*2,.149)
 box(skin,m,0,.998,(front-h)*.5,w*1.95,.063,h+front+.1,.03)
 box(skin,m,0,roof,(front+back)*.5,w*1.81,.11,back-front,.061)
 if(look)box(skin,m,0,.998,(back+h)*.5,w*1.95,.063,h-back+.1,.03)
 // Recess the glass inside the weather strip, between two painted pillars.
 for(const side of [-1,1]){
  for(const y of [1.001,roof-.066]){
   box(skin,rubber,side*(w-.085),y,(front+back)/2,.044,.052,back-front)
   box(skin,trim,side*(w-.061),y-.024,(front+back)/2,.017,.012,back-front)
  }
  for(const z of [front+.054,back-.048]){
   box(skin,rubber,side*(w-.081),(roof+1)*.5,z,.031,roof-.995,.055)
  }
  box(skin,iron,side*(w+.006),.518,.071,.032,.076,h*1.503,.017)
  for(let j=0;j<4;j++){
   box(skin,trim,side*(w-.237+j*.05),.83,-h-.049,.009,.121,.015)
   box(skin,red,side*(w-.228+j*.045),.828,h+.04,.029,.021,.014)
  }
  // Wheel well lips and a stamped shoulder line in the door skins.
  for(const sign of [-1,1]){
   const z=sign*(h-.59)
   const lip=j=>[side*(w+.034),.366+.393*Math.sin(j*Math.PI/10),z+.434*Math.cos(j*Math.PI/10)]
   for(let j=0;j<10;j++)beam(skin,j<2||j>7?rubber:iron,lip(j),lip(j+1),.034,6)
  }
  beam(skin,m,[side*w,.814,-h+.24],[side*w,.91,h-.24],.026)
  if(!truck){
   for(const z of [front+.011,front+1.08,back-.046])box(skin,iron,side*(w+.004),.772,z,.008,.363,.011)
   for(let j=0;j<2;j++)beam(skin,trim,[side*(w-.065),1.01,front+j*.04],[side*(w-.065),roof-.032,front+.016+j*.04],.009)
  }
  if(id===1)beam(skin,iron,[side*.67,roof+.109,front+.11],[side*.67,roof+.109,back-.09],.044)
  if(truck)for(let j=0;j<5;j++)box(skin,trim,side*(w+.013),1.006,.073+j*.509,.032,.125,.064)
 }
 const seat=front+.9
 for(let d of [-1,1]){
  box(skin,rubber,d*.443,1,seat,.61,.72,.16,.059).rotation.x=.135
  box(skin,rubber,d*.443,1.42,seat+.08,.34,.25,.16,.05)
  box(skin,glass,d*(w-.1),(roof+.94)*.5,(back+front)*.5,.024,roof-.94,back-front)
  for(const z of [front,back]){
   beam(skin,m,[d*(w-.077),roof,z],[d*(w-.038),.96,z+(z===front?-.32:slant-.005)],.061,8)
  }
  if(!truck){
   box(skin,iron,d*(w-.1),(roof+.95)*.5,seat+.18,.072,roof-.98,.092)
   if(!look)box(skin,iron,d*(w-.18),roof+.076,(front+back)*.5,.075,.08,back-front)
   box(skin,trim,d*w,.89,back-.29,.03,.045,.177)
  }
  box(skin,trim,d*w,.891,seat-.1,.03,.045,.174)
  box(skin,iron,d*w,.559,0,.068,.095,h*1.86)
  box(skin,m,d*(w+.108),1.14,front+.092,.29,.159,.185,.048)
  box(skin,trim,d*(w+.108),1.15,front+.19,.243,.121,.015)
  for(const end of [-1,1]){
   box(skin,iron,d*(w-.22),.79,h*end,.414,.18,.085,.032)
   box(skin,end>0?'metal:b81b0c':trim,d*(w-.22),.79,(h+.045)*end,.367,.113,.028,.014)
   box(skin,0xca5e25,d*(w-.08),.79,(h+.064)*end,.059,.124,.024)
  }
 }
 if(!truck){
  box(skin,iron,0,roof-.053,back+.039,1.78*w,.052,.155,.024)
  box(skin,'lit:bb3926',0,roof-.057,back+.122,.378,.021,.013)
  box(skin,iron,0,.989,h-.105,1.68*w,.065,.099)
  if(!look)box(skin,rubber,.202,1.091,back+.163,.543,.028,.037).rotation.z=.11
  for(const d of [-1,1]){
   box(skin,trim,d*.55,.604,h+.016,.421,.027,.028)
   if(!look)box(skin,'metal:8c271e',d*(w-.12),1.075,back+.168,.135,.148,.051,.023)
  }
  if(!look)for(const n of [-1,1])box(skin,iron,0,roof+.132,(front+back)*.5+n*.61,w*1.77,.059,.077)
 }
 if(truck){
  box(skin,iron,0,1.014,.965,w*1.91,.04,2.347)
  for(const d of [-1,1])box(skin,m,d*(w-.06),1.19,1,.079,.408,2.53)
  box(skin,m,0,1.19,h-.08,w*1.9,.39,.08)
  for(let j=0;j<2;j++)box(skin,'wood:836448',-.39,1.237,.34+j*.72,.68,.41,.61,.017)
 }
 for(const [z,end] of [[front,-1],[back,1]]){
  const incline=end<0?-.32:slant
  box(skin,glass,0,(roof+.96)*.5,z+incline*.5,1.83*w,Math.hypot(roof-.96,incline),.024).rotation.x=-Math.atan(incline/(roof-.96))
 }
 for(const d of [-1,1]){
  box(skin,iron,0,.484,d*h,w*2,.154,.16,.039)
  box(skin,trim,0,.503,d*(h+.082),w*1.54,.04,.012)
 }
 for(let j=0;j<4;j++)box(skin,iron,0,.618+.075*j,-h-.011,.852,.046,.044)
 box(skin,iron,0,1.051,front-.06,1.71*w,.142,.24,.039)
 const steering=mesh(frame,new T.TorusGeometry(.155,.015,6,24),rubber,-.42,1.151,front+.14)
 const hands=pilotHands(frame,steering,.155),dashboard=dashboard24(frame,front,roof)
 const needles=[]
 const spokes=group(steering)
 for(let n=0;n<3;n++){
  const a=.17+n*2.09
  beam(spokes,iron,[0,0,.004],[Math.cos(a)*.159,Math.sin(a)*.159,.001],.013)
 }
 cyl(spokes,rubber,0,0,.012,.055,.055,.042).rotation.x=1.57
 box(spokes,trim,0,0,.036,.051,.017,.005)
 for(let j=0;j<2;j++){
  const x=-.52+.186*j
  cyl(skin,iron,x,1.112,front+.016,.083,.083,.088,24).rotation.x=1.571
  mesh(skin,new T.TorusGeometry(.069,.004,4,24),trim,x,1.112,front+.071)
  for(let y=0;y<11;y++){
   const a=-.68+y*.45
   box(skin,'lit:92d8da',x-.056*Math.cos(a),1.112+.056*Math.sin(a),front+.074,.012,.005,.003).rotation.z=-a
  }
  const needle=group(frame,x,1.112,front+.081)
  box(needle,red,0,.027,0,.005,.055,.007)
  needles.push(needle)
 }
 box(skin,rubber,.055,1.117,front+.007,.315,.168,.093,.012)
 box(skin,'lit:286579',.055,1.117,front+.064,.26,.114,.008)
 for(let j=0;j<4;j++)box(skin,'lit:89c9b3',.027,1.145-j*.021,front+.069,.14+j*.019,.004,.007)
 for(let j=0;j<6;j++){
  box(skin,trim,.28+j*.075,1.12,front+.047,.046,.091,.051,.008)
  box(skin,rubber,.28+j*.075,1.12,front+.083,.036,.061,.021)
 }
 for(const x of [-.71,-.174,.24,.526])cyl(skin,rubber,x,1.074,front+.093,.033,.033,.061,12).rotation.x=1.57
 for(let j=0;j<9;j++)box(skin,rubber,-.62+j*.05,1.187,front+.012,.031,.009,.055)
 box(skin,iron,.05,roof-.15,front+.04,.286,.085,.06,.017)
 box(skin,'metal:91b4bb',.05,roof-.15,front+.074,.252,.064,.011)
 const crack=group(frame,.22,1.279,front-.126)
 for(let j=0;j<9;j++){
  const a=j*2.4,r=.133+.037*(j%3)
  beam(crack,'lit:b9cbd3',[0,0,0],[r*Math.cos(a),r*Math.sin(a),.091*Math.sin(a)],.0024)
 }
 batch(crack)
 const wheels=[]
 for(let d of [-1,1])for(let z of [-1,1])wheels.push(wheel23(shell,d*(w-.02),z*(h-.59)))
 const lights=group(frame),brake=group(frame),reverse=group(frame)
 box(brake,red,0,roof-.048,back+.07,.44,.041,.039)
 // Inset tailgate, tiedown straps and segmented stop lamps are visible from chase view.
 box(skin,iron,0,.616,h+.043,.632,.186,.059,.016)
 label(skin,look?look.label:medic?'구조 04':['여수 2050','구호 02','보급 03'][id],0,.613,h+.076,.544,.142,'#d9d5bc','#132927')
 for(const d of [-1,1]){
  box(skin,rubber,d*(w-.14),.264,h-.29,.31,.295,.04)
  for(let j=0;j<4;j++)box(brake,red,d*(w-.09-j*.079),.86,h+.086,.049,.048,.032)
  if(truck){
   beam(skin,trim,[d*(w-.05),1.272,.35],[d*(w-.05),1.27,h-.12],.024)
   for(let j=0;j<5;j++)box(skin,j%2?trim:stripe,d*(.31+.128*j),.491,h+.057,.089,.051,.028).rotation.z=.33
  }
 }
 batch(brake)
 const tyreMaterial=mat(rubber).clone()
 for(const {tyre} of wheels)tyre.traverse(o=>{if(o.material===mat(rubber))o.material=tyreMaterial})
 for(let d of [-1,1]){
  box(lights,white,d*(w-.23),.78,-h-.068,.271,.099,.031)
  box(brake,red,d*(w-.23),.78,h+.07,.29,.111,.03)
  box(reverse,white,d*(w-.39),.78,h+.072,.066,.094,.036)
 }
 if(look)look.addon(skin,{w,h,roof,front,back})
 batch(skin)
 const alive=look?.live?.(frame,{w,h,roof,front,back})
 const scars=group(frame)
 for(let i=0;i<10;i++){
  const u=.36*Math.sin(i*11)
  box(scars,i%3?0x423c37:0x878072,u,.71+.128*Math.cos(i*7),.003*i,.055+.035*(i%4),.027,.035).rotation.z=i*.29
 }
 batch(scars)
 const door=group(frame,-w,.7,front)
 box(door,m,0,.01,.5,.052,.562,1.02,.023)
 box(door,trim,-.034,.192,.806,.035,.039,.193)
 for(const z of [.012,.99])box(door,m,0,(roof-.83)/2+.241,z,.05,roof-1,.042)
 box(door,m,0,roof-.735,.49,.057,.049,1)
 const luggage=group(frame,0,truck?1.31:roof+.31,truck?1.2:.36)
 box(luggage,'cloth:6b6349',0,0,0,1.12,.41,.75,.075)
 for(const d of [-1,1])box(luggage,rubber,.29*d,0,0,.066,.43,.76)
 batch(luggage)
 const cargoDrum=group(frame,0,truck?1.64:roof+.618,truck?1.21:.36)
 cyl(cargoDrum,'metal:736957',0,0,0,.12,.12,.49,16).rotation.z=Math.PI/2
 for(const d of [-1,1]){
  cyl(cargoDrum,stripe,d*.23,0,0,.155,.155,.042,14).rotation.z=Math.PI/2
  box(cargoDrum,rubber,d*.179,0,0,.033,.269,.266,.014)
 }
 batch(cargoDrum)
 const spray27=group(shell)
 const mist=new T.MeshBasicMaterial({color:0xaabac0,transparent:true,opacity:.27,depthWrite:false})
 const spray32=particles32(spray27,mist,24),drops=spray32.slots
 const spring={time:-1,pitch:0,roll:0,y:0}
 const dents=group(frame)
 for(let j=0;j<3;j++){
  const x=.116*(j-1)
  beam(dents,iron,[x-.073,.458,.02],[x,.513,.057],[.016,.014,.011][j])
  beam(dents,trim,[x,.513,.057],[x+.076,.522-.042*j,.028],.008)
 }
 batch(dents)
 return (v,t,lit,pilot,reduce,cab=false,rain=false,entry=1)=>{
  scars.visible=!!v.damage25&&v.hp<100
  if(scars.visible){
   const side=v.damage25==='left'?-1:v.damage25==='right'?1:0
   scars.position.set(side*(w+.021),0,side?0:(h+.029)*(v.damage25==='rear'?1:-1))
   scars.rotation.y=side*1.57+(v.damage25==='front'?Math.PI:0)
   dents.rotation.y=scars.rotation.y;dents.position.copy(scars.position)
   dents.scale.x=.57+1.03*(1-v.hp/100)
  }
  dents.visible=scars.visible
  door.rotation.y=-1.15*Math.sin(Math.PI*entry)
  const mirror=dashboard(t,rain,cab)
  hands(cab,v.steer)
  luggage.visible=!!(v.cargo||v.loaded24)
  luggage.rotation.z=-v.steer*.04
  cargoDrum.visible=!!v.loaded24
  cargoDrum.position.y=(truck?1.64:roof+.618)+(1-entry)*.38
  cargoDrum.rotation.z=luggage.rotation.z
  spray27.visible=pilot&&rain&&!reduce&&Math.abs(v.v)>2.2
  if(spray27.visible){
   for(let n=0;n<drops.length;n++){
    const u=(n*.213+t*2.81)%1,side=n%2?1:-1
    const p=drops[n],axle=n%4<2?h-.59:.59-h
    p.position.set(side*(w+.034+.27*u),.083+u*(1-u)*.88,axle+v.v*.104*u)
    p.scale.set(.018,.018,.068).multiplyScalar((1-u)*Math.min(1.3,Math.abs(v.v)/6))
    p.rotation.x=u*.94
   }
   spray32.flush()
  }
  const weight=v.cargo+(v.loaded24?2:0)
  const dt=t-spring.time,smooth=dt<0||dt>.25?1:1-Math.exp(-dt*(truck?7:11))
  spring.time=t
  const road=reduce?0:Math.sin(v.spin*.68)*Math.min(.013,Math.abs(v.v)*.001)
  const load=Math.min(.082,weight*.012)
  spring.y+=(road-load-spring.y)*smooth
  spring.pitch+=(v.tilt*[.107,.144,.169][id]*(1+.08*weight)+load*.21-spring.pitch)*smooth
  spring.roll+=(-v.steer*v.v*[.0033,.0046,.0054][id]*(1+.05*weight)-spring.roll)*smooth
  frame.position.y=spring.y
  needles[0].rotation.z=2.11-4.19*Math.abs(v.v)/(look?.top||fleet[id][2]);alive?.(v,t,reduce)
  needles[1].rotation.z=2.1-4.15*v.fuel/100
  shell.position.set(v.x,v.y35||0,v.z);shell.rotation.set(v.lean35||0,-v.yaw,v.roll35||0,'YXZ')
  tyreMaterial.roughness=rain?.36:.78
  frame.rotation.x=spring.pitch
  frame.rotation.z=spring.roll
  crack.visible=!!v.glass;steering.rotation.z=-v.steer*1.87
  for(const {hub,tyre,front} of wheels){
   const compression=spring.y-hub.position.z*spring.pitch+hub.position.x*spring.roll
   hub.position.y=.356+.006*Math.min(0,compression*9)
   hub.rotation.y=front?-v.steer*.41:0
   tyre.rotation.x=-v.spin
   hub.scale.y=1+(hub.position.y-.356)/.356
  }
  lights.visible=lit;brake.visible=!!v.brake;reverse.visible=v.v<-.12
  return {wheel:steering,radius:.155,mirror,handle:door.localToWorld(new T.Vector3(-.05,.19,.806)),height:Math.min(roof-.19,1.48),z:seat-.17,x:-.42}
 }
}

export function boat23(scene,id){
 const hull=group(scene),skin=group(hull),m=paint(id),h=fleet[id][4],speed=id===4
 // Loft the keel, chine, rail and deck from five transverse stations.
 const ribs=[[-1,.045,.74],[-.64,.85,.56],[-.12,1.13,.42],[.46,1.09,.4],[1,.94,.41]]
 const verts=[],indices=[]
 for(const [z,w,y] of ribs){
  for(const [x,dy] of [[-w,y],[-w*.94,-.15],[0,-.51],[w*.94,-.15],[w,y]])verts.push(x,dy,z*h)
 }
 for(let n=0;n<4;n++)for(let k=0;k<5;k++){
  const a=n*5+k,b=n*5+(k+1)%5
  indices.push(a,a+5,b,b,a+5,b+5)
 }
 for(const o of [0,20])indices.push(o,o+1,o+2,o,o+2,o+3,o,o+3,o+4)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals()
 const uv=[]
 for(let n=0;n<verts.length;n+=3)uv.push(verts[n]+verts[n+1],verts[n+2]*.4)
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 m.side=T.DoubleSide;mesh(skin,geo,m)
 for(const d of [-1,1]){
  for(let j=0;j<ribs.length-1;j++){
   const edge=(k,lift)=>[d*(ribs[k][1]+.012),ribs[k][2]+lift,ribs[k][0]*h]
   for(const [y,tint] of [[-.057,rubber],[-.135,stripe],[-.19,trim]])beam(skin,tint,edge(j,y),edge(j+1,y),y===-.19?.012:.029)
  }
  const x=d*.65
  beam(skin,trim,[x,.51,h-.17],[x,.91,h-.17],.027)
  beam(skin,trim,[x-.093,.895,h-.17],[x+.093,.895,h-.17],.034)
  beam(skin,0xaa915f,[x,.901,h-.17],[x*.65,.541,h-.76],.022)
 }
 box(skin,'wood:947f64',0,.463,.54,1.84,.083,h*1.49,.04)
 for(let d of [-1,1]){
  for(let n=0;n<4;n++){
   const [z,w,y]=ribs[n],[z2,w2,y2]=ribs[n+1]
   for(let [lift,r,c] of [[-.146,.068,iron],[0,.05,trim],[.424,.024,trim]]){
    beam(skin,c,[d*w,y+lift,z*h],[d*w2,y2+lift,z2*h],r)
   }
   beam(skin,trim,[w*d,y,z*h],[w*d,y+.428,z*h],.025)
  }
  if(!speed){
   for(let j=0;j<3;j++)mesh(skin,new T.TorusGeometry(.239,.063,6,14),rubber,d*1.102,.214,(j-1)*1.3).rotation.y=1.57
   for(let z of [-.52,.86])beam(skin,trim,[d*.79,.55,z],[d*.79,2.394,z],.054)
   box(skin,glass,d*.785,1.73,.17,.022,.93,1.31)
  }
  ball(skin,d>0?'lit:72ffad':red,d*.795,speed?1.23:2.44,-.46,.071,.06,.065)
  mesh(skin,new T.TorusGeometry(.296,.08,7,24),stripe,d*.84,1.02,.255).rotation.y=1.57
 }
 if(!speed){
  box(skin,trim,0,2.41,.166,1.85,.12,1.74,.052)
  cyl(skin,iron,0,2.97,.624,.02,.037,1.1)
  cyl(skin,0xe4e4db,0,3.24,.624,.242,.242,.095)
  label(skin,id===3?'여수  31호':'해양구조  07',0,2.2,.94,1.54,.3,'#15474f')
 }else for(const d of [-1,1])box(skin,rubber,d*.43,.926,.62,.61,.63,.18,.069)
 box(skin,glass,0,speed?1.32:1.744,-.53,1.648,speed?.41:1.12,.042).rotation.x=.18
 box(skin,iron,0,.83,-.33,1.46,.68,.42,.062)
 box(skin,'lit:8de1c5',0,1.08,-.106,.28,.12,.02)
 // Bench, grab rails and fenders share the hull frame with the passengers.
 for(const d of [-1,1]){
  const x=d*.377
  box(skin,iron,x,.707,2.07,.092,.432,.293)
  box(skin,id===5?stripe:rubber,x,.899,2.08,.713,.13,.487,.047)
  box(skin,rubber,x,1.113,2.31,.71,.463,.089,.043).rotation.x=.09
  for(const side of [-1,1]){
   const grip=x+side*.193
   for(const z of [1.67,1.94])cyl(skin,trim,grip,.822,z,.023,.023,.65,8)
   beam(skin,trim,[grip,1.146,1.67],[grip,1.146,1.94],.029,8)
  }
  for(let j=0;j<3;j++){
   const z=-.41+j*.912,x=d*(1.22-j*.057)
   beam(skin,0xad865d,[x*.89,.87,z-.15],[x,.42,z],.019)
   ball(skin,j%2?0xc9c6ae:rubber,x,.234,z,.117,.303,.128,10)
   cyl(skin,stripe,x,.318,z,.123,.122,.044,10)
  }
  for(let j=0;j<10;j++)box(skin,0x564436,d*(.059+j*.091),.508,1.735,.009,.006,2.19)
  if(id===3){
   for(let j=0;j<4;j++)mesh(skin,new T.TorusGeometry(.184,.021,5,16),0xb5a074,d*.633,.534+j*.036,2.694).rotation.x=1.57
  }
 }
 const helm=mesh(hull,new T.TorusGeometry(.185,.024,6,18),rubber,-.36,1.153,.01)
 for(const a of [0,2.094,4.188])beam(helm,trim,[0,0,0],[.18*Math.cos(a),.18*Math.sin(a),0],.015)
 const hands=pilotHands(hull,helm,.182)
 const winch=group(hull,.64,.81,1.28)
 cyl(winch,iron,0,0,0,.15,.18,.51)
 for(let k=0;k<6;k++)mesh(winch,new T.TorusGeometry(.17,.021,6,18),'cloth:cca866',0,k*.042-.1,0).rotation.x=Math.PI/2
 beam(winch,trim,[0,0,0],[.39,1.14,0],.062)
 beam(winch,iron,[.39,1.14,0],[.39,.22,0],.014)
 batch(winch)
 const spool=group(hull,.64,.865,1.28)
 for(let j=-3;j<=3;j++)cyl(spool,j===0?stripe:iron,0,j*.036,0,.19,.19,.029,14)
 box(spool,trim,.174,0,0,.03,.24,.054)
 batch(spool)
 const history=[]
 box(skin,iron,0,.36,h+.19,.586,1.096,.53,.094)
 box(skin,m,0,.65,h+.19,.597,.115,.535)
 const rudder=group(hull,0,.166,h+.448)
 box(rudder,rubber,0,.14,.11,.43,.57,.23,.059)
 for(let j=0;j<5;j++)box(rudder,trim,0,.081+j*.055,.232,.34,.015,.012)
 batch(rudder)
 for(const side of [-1,1]){
  const x=side*.82
  for(let j=0;j<2;j++){
   const z=h*(.26+.46*j)
   beam(skin,trim,[x,.943,z],[side*1.072,.666,z],.015)
   cyl(skin,0xd9c9ac,side*1.073,.417,z,.117,.092,.53,10)
   cyl(skin,0x375d66,side*1.073,.595,z,.119,.118,.065,10)
  }
 }
 const nav=group(hull)
 for(let d of [-1,1]){
  box(skin,trim,d*.886,.635,1.16,.096,.29,1.71)
  cyl(skin,iron,d*.8,.82,1.88,.061,.055,.42)
  ball(nav,d===1?'lit:6cffbe':red,d*.843,1.045,1.88,.061,.063,.061)
  for(let j=0;j<3;j++)mesh(skin,new T.TorusGeometry(.21,.021,5,14),'cloth:c9ae75',d*.596,.542+j*.043,1.69).rotation.x=1.57
  box(skin,trim,d*.71,.7,h-.13,.171,.381,.148)
 }
 for(let j=0;j<7;j++)box(skin,'wood:ad8251',-.76+j*.25,.515,1.669,.212,.018,1.92)
 const beacon=box(hull,id===5?'lit:50a7ff':white,0,speed?1.22:2.58,-.22,.439,.156,.205,.049)
 batch(skin)
 const wake=group(scene)
 const foam=new T.MeshBasicMaterial({transparent:true,opacity:.52,color:0xb4e9ef,depthWrite:false})
 const particles=particles32(wake,foam,68)
 const spray=particles.slots.slice(0,20),trail=particles.slots.slice(20,54),wash=particles.slots.slice(54)
 for(const p of spray)p.scale.set(.036,.028,.078)
 const response={time:-1,roll:0,pitch:0}
 return (v,t,lit,pilot,reduce,cab=false,wet=false)=>{
  const speed=Math.abs(v.v),motion=trim24(v,t,wet,h)
  rudder.rotation.y=-v.steer*.48
  helm.rotation.z=-v.steer*1.23;hands(cab,v.steer)
  winch.visible=v.loaded24||id===5
  spool.visible=!!v.loaded24
  spool.rotation.y=(v.pull27||0)*-13.4
  hull.position.set(v.x,-1.27+motion.y-.018*v.cargo-(v.loaded24?.046:0)+Math.min(.082,speed*.005),v.z)
  const dt=t-response.time,rate=id===4?8:id===3?4:5
  const weight=dt<0||dt>.4?1:1-Math.exp(-dt*rate)
  response.time=t
  response.pitch+=(motion.pitch+v.v*.004+v.tilt*.079-response.pitch)*weight
  response.roll+=(motion.roll-v.steer*v.v*(id===4?.009:.011)-response.roll)*weight
  hull.rotation.set(response.pitch,-v.yaw,response.roll,'YXZ')
  trail24(history,v,t)
  nav.visible=lit;beacon.visible=lit&&(id!==5||Math.sin(7*t)>0)
  wake.visible=pilot&&speed>.18
  if(wake.visible){
   const scale=id===4?.84:id===5?1.09:1
   const dx=Math.cos(v.yaw),dz=Math.sin(v.yaw)
   for(let j=0;j<wash.length;j++){
    const p=wash[j],a=(j>>1)/6,sign=j%2?1:-1
    p.visible=!reduce||j<6
    if(!p.visible)continue
    const ahead=h*(.81-1.36*a),r=sign*scale*(.49+.62*Math.sin(a*2.27+.22))
    const x=v.x+r*dx+ahead*dz,z=v.z+r*dz-ahead*dx
    const wave=swell24(x,z,t,wet),sub=wave-motion.y-ahead*response.pitch-r*response.roll
    const width=Math.min(1,speed/6)*T.MathUtils.clamp(.76+sub*1.88,.25,1.3)
    p.position.set(x,-1.414+wave,z)
    p.scale.set(.17*width,.049*width,.48*width)
    p.rotation.y=-v.yaw+.31*sign*(1-a)
   }
   spray.forEach((p,n)=>{
    p.visible=speed>3&&(!reduce||n<8)
    if(!p.visible)return
    const u=(n*.27+t*1.78)%1,a=v.yaw,r=(n%2?1:-1)*(.91+1.27*u),f=h*.48-u*speed*.27
    p.position.set(v.x+r*Math.cos(a)+f*Math.sin(a),-1.33+u*(1-u)*Math.min(3.5,speed*.28),v.z+r*Math.sin(a)-f*Math.cos(a))
    p.rotation.set(1-u*3,-a,0)
   })
   trail.forEach((o,n)=>{
    o.visible=!reduce||n<14
    const u=n/34,side=n%2?1:-1,q=history[Math.min(n,history.length-1)]
    const a=q.yaw,r=side*(.91+.09*Math.cos(n*9+t*4)+u*(speed*.093+1.3))
    const back=Math.sign(v.v)*h*.71
    const x=q.x+r*Math.cos(a)-back*Math.sin(a),z=q.z+r*Math.sin(a)+back*Math.cos(a)
    o.position.set(x,-1.407+swell24(x,z,t,wet)+.12*Math.sin(u*16+t*6)*Math.min(1,speed/7),z)
    o.rotation.y=-a+side*.24
    const foam26=Math.min(1,speed/7)
    o.scale.set((.09+u*.23)*foam26,.017+.058*(1-u)*foam26,(.37+.39*u)*(.26+foam26))
   })
   particles.flush()
  }
  return {hull,wheel:helm,radius:.182,heave:motion.y,height:hull.position.y+1.68,z:.5,x:-.36,roll:hull.rotation.z,pitch:hull.rotation.x}
 }
}
