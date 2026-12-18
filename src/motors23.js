import {T,group,mesh,box,cyl,beam,ball,shadow,batch,mat,label} from './art.js'
import {fleet} from './drive23.js'
const stripe='metal:ef6736',rubber='leather:26262b',trim='metal:b9bfc0:.28',iron='metal:484c4d',red='lit:ff422b',white='lit:fff3bd'
const glass=new T.MeshStandardMaterial({color:0x3b6170,transparent:true,opacity:.21,roughness:.15,metalness:.34,side:T.DoubleSide})
function paint(id){
 const m=mat('metal:'+fleet[id][5].toString(16).padStart(6,'0')).clone()
 m.metalness=.19;m.roughness=.39;m.emissive.copy(m.color).multiplyScalar(.18);return m
}
function wheel23(root,x,z){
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
 batch(tyre)
 return {hub,tyre,front:z<0}
}
// The local forward axis is -Z for both the camera and every vehicle.
export function auto23(scene,id){
 const shell=group(scene),frame=group(shell),skin=group(frame),m=paint(id),h=fleet[id][4],truck=id===2
 const w=id===0?.86:.974,roof=id===0?1.55:1.86,front=truck?-1.96:-.55,back=truck?-.34:h-.34
 shadow(shell,0,.022,0,2.78,h*2.67)
 box(skin,iron,0,.392,0,w*1.94,.228,h*1.95,.095)
 box(skin,m,0,.727,0,w*2,.55,h*2,.149)
 box(skin,m,0,.998,(front-h)*.5,w*1.95,.063,h+front+.1,.03)
 box(skin,m,0,roof,(front+back)*.5,w*1.81,.11,back-front,.061)
 const seat=front+.9
 for(let d of [-1,1]){
  box(skin,rubber,d*.443,1,seat,.61,.72,.16,.059).rotation.x=.135
  box(skin,rubber,d*.443,1.42,seat+.08,.34,.25,.16,.05)
  box(skin,glass,d*(w-.1),(roof+.94)*.5,(back+front)*.5,.024,roof-.94,back-front)
  for(const z of [front,back]){
   beam(skin,m,[d*(w-.077),roof,z],[d*(w-.038),.96,z+(z===front?-.32:.175)],.061,8)
  }
  if(!truck){
   box(skin,iron,d*(w-.1),(roof+.95)*.5,seat+.18,.072,roof-.98,.092)
   box(skin,iron,d*(w-.18),roof+.076,(front+back)*.5,.075,.08,back-front)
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
  box(skin,rubber,.202,1.091,back+.163,.543,.028,.037).rotation.z=.11
  for(const d of [-1,1]){
   box(skin,trim,d*.55,.604,h+.016,.421,.027,.028)
   box(skin,'metal:8c271e',d*(w-.12),1.075,back+.168,.135,.148,.051,.023)
  }
  for(const n of [-1,1])box(skin,iron,0,roof+.132,(front+back)*.5+n*.61,w*1.77,.059,.077)
 }
 if(truck){
  box(skin,iron,0,1.014,.965,w*1.91,.04,2.347)
  for(const d of [-1,1])box(skin,m,d*(w-.06),1.19,1,.079,.408,2.53)
  box(skin,m,0,1.19,h-.08,w*1.9,.39,.08)
  for(let j=0;j<2;j++)box(skin,'wood:836448',-.39,1.237,.34+j*.72,.68,.41,.61,.017)
 }
 for(const [z,end] of [[front,-1],[back,1]]){
  const incline=end<0?-.32:.18
  box(skin,glass,0,(roof+.96)*.5,z+incline*.5,1.83*w,Math.hypot(roof-.96,incline),.024).rotation.x=-Math.atan(incline/(roof-.96))
 }
 for(const d of [-1,1]){
  box(skin,iron,0,.484,d*h,w*2,.154,.16,.039)
  box(skin,trim,0,.503,d*(h+.082),w*1.54,.04,.012)
 }
 label(skin,'여수  '+(5023+id*67),0,.681,h+.03,.53,.149,'#c4af78','#1b2223')
 for(let j=0;j<4;j++)box(skin,iron,0,.618+.075*j,-h-.011,.852,.046,.044)
 box(skin,iron,0,1.051,front-.06,1.71*w,.142,.24,.039)
 const steering=mesh(frame,new T.TorusGeometry(.155,.015,6,24),rubber,-.42,1.151,front+.14)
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
  box(skin,red,x,1.127,front+.077,.006,.058,.006).rotation.z=j?.74:-.75
 }
 box(skin,rubber,.055,1.117,front+.007,.315,.168,.093,.012)
 box(skin,'lit:286579',.055,1.117,front+.064,.26,.114,.008)
 for(let j=0;j<4;j++)box(skin,'lit:89c9b3',.027,1.145-j*.021,front+.069,.14+j*.019,.004,.007)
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
 for(let d of [-1,1]){
  box(lights,white,d*(w-.23),.78,-h-.068,.271,.099,.031)
  box(brake,red,d*(w-.23),.78,h+.07,.29,.111,.03)
  box(reverse,white,d*(w-.39),.78,h+.072,.066,.094,.036)
 }
 batch(skin)
 return (v,t,lit,pilot)=>{
  shell.position.set(v.x,0,v.z);shell.rotation.y=-v.yaw
  frame.rotation.x=-v.tilt*.122;frame.rotation.z=-v.steer*v.v*.004
  crack.visible=!!v.glass;steering.rotation.z=-v.steer*1.87
  for(const {hub,tyre,front} of wheels){hub.rotation.y=front?-v.steer*.41:0;tyre.rotation.x=-v.spin}
  lights.visible=lit;brake.visible=!!v.brake;reverse.visible=v.v<-.12
  return {height:Math.min(roof-.19,1.48),z:seat-.17,x:-.42}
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
 mesh(skin,new T.TorusGeometry(.185,.024,6,18),rubber,-.36,1.153,.01)
 box(skin,iron,0,.36,h+.19,.586,1.096,.53,.094)
 box(skin,m,0,.65,h+.19,.597,.115,.535)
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
 const trail=Array.from({length:34},()=>ball(wake,foam,0,0,0,1,1,1,6))
 return (v,t,lit,pilot,reduce)=>{
  const speed=Math.abs(v.v)
  hull.position.set(v.x,-1.27+.071*Math.sin(t*2.2+id),v.z)
  hull.rotation.set(.024*Math.sin(t*1.68+id)+v.v*.004,-v.yaw,.032*Math.cos(2*t+v.x)-v.steer*v.v*.011,'YXZ')
  nav.visible=lit;beacon.visible=lit&&(id!==5||Math.sin(7*t)>0)
  wake.visible=pilot&&speed>.18
  if(wake.visible){
   wake.position.set(v.x,-1.353,v.z);wake.rotation.y=-v.yaw
   trail.forEach((o,n)=>{
    o.visible=!reduce||n<14
    const u=(t*1.1+n*.147)%1,side=n%2?1:-1
    o.position.set(side*(.76+.14*Math.cos(n*9)+u*1.63),.16*Math.sin(u*5+n)*Math.min(1,speed/6),Math.sign(v.v)*(h*.43+u*speed*.64))
    o.scale.set(.09+u*.23,.017+.058*(1-u),.37+.39*u)
   })
  }
  return {height:hull.position.y+1.768,z:.38,x:-.36}
 }
}
