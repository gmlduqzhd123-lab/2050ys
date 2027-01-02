import {T,canvas,flare,shadow,mesh,group,beam,cyl,box} from './art.js'
import {helicopter43} from './rotor43.js'
import {pitch35,height35} from './street35.js'
import {sites44,target44} from './guide44.js'
import {lowered44} from './storm44.js'
import {mount44,batch44} from './kits44.js'

const amber=0xffc162,mint=0xa5ffdb,red=0xdd6032,metal=0x555e62
const clamp=t=>Math.max(0,Math.min(1,t))
const ease=t=>{const f=clamp(t);return f*f*(3-2*f)}
const floor=t=>height35(t.x,t.z)
let shaftTexture
function shaftMaterial(color,opacity){
 shaftTexture??=canvas(8,96,g=>{
  const light=g.createLinearGradient(0,0,0,96)
  light.addColorStop(0,'rgba(255,255,255,0)');light.addColorStop(.5,'rgba(255,255,255,.32)');light.addColorStop(1,'white')
  g.fillStyle=light;g.fillRect(0,0,8,96)
 })
 return new T.MeshBasicMaterial({color,map:shaftTexture,transparent:true,opacity,blending:T.AdditiveBlending,depthWrite:false})
}
function cargo(root){
 batch44(root,plate=>{
  plate(0x536353,0,.452,0,1.164,.825,.946)
  plate(0x829377,0,.878,0,1.198,.124,.986)
  for(const e of [-1,1]){
   plate(0x242d30,0,e*.379+.43,0,1.213,.045,1.023)
   plate(0xf7b458,e*.382,.496,0,.067,.942,1.028)
   plate(metal,0,.459,e*.49,.269,.066,.053)
   // 어느 쪽에서 다가와도 금속 손잡이와 고정 띠가 보인다.
   plate(0x293734,.587*e,.584,0,.024,.411,.55)
   plate(0xe1e1cd,.605*e,.59,0,.018,.077,.267)
   plate(0xe1e1cd,.606*e,.59,0,.018,.282,.075)
   plate(0x233634,.588*e,.257,0,.033,.104,.302)
   plate(0xacafa1,.609*e,.253,0,.025,.047,.226)
   for(const side of [-1,1]){
    plate(0xeba548,.601*e,.481,.364*side,.031,.918,.046)
    plate(0x4d4e49,.601*e,.45,.442*side,.058,.745,.041)
    plate(metal,.61*e,.199,.359*side,.044,.076,.069)
    plate(0x30382f,.518*side,.423,e*.474,.076,.697,.046)
    plate(0x8b784a,.382*side,.253,e*.516,.09,.109,.023)
   }
   plate(0xe2e0c9,0,.633,.514*e,.372,.115,.02)
   plate(0xe2e0c9,0,.633,.515*e,.115,.379,.02)
  }
  plate(0x265851,0,.943,0,.485,.043,.362)
  plate(metal,0,.982,0,.106,.12,.11)
  plate(0xf4b258,0,.054,0,.069,.039,.938)
 })
}
function stop44(scene){
 const root=mount44(scene,sites44.depot,floor(sites44.depot)+.045)
 // 수송차가 올라서도 통행에 걸리지 않는 납작한 집하 표시.
 const ring=mesh(root,new T.RingGeometry(1.53,1.64,48),new T.MeshBasicMaterial({color:amber,side:T.DoubleSide}),0,.02,0)
 ring.rotation.x=-Math.PI/2
 batch44(root,plate=>{
  plate(amber,0,.024,0,1.34,.015,.272)
  plate(amber,0,.025,0,.272,.016,1.34)
  for(let j=0;j<4;j++)plate(amber,j%2?0:j<2?-1.3:1.3,.022,j%2?j<2?-1.3:1.3:0,.187,.014,.193)
 },true)
 const halo=flare(root,0,1.19,0,2.12,amber)
 halo.material.opacity=.5
 return root
}
function relay44(root){
 const t=sites44.mast,g=group(root,t.a,floor(t),t.b),antenna=group(g,0,2.43,0)
 shadow(g,0,.052,0,2.17,1.99)
 box(g,0x574f46,0,.228,0,.846,.416,.585,.067)
 box(g,0xd58237,0,.466,0,.864,.135,.652,.015)
 cyl(g,metal,0,1.631,0,.035,.077,2.358,10)
 for(let k=0;k<3;k++){
  const angle=2.0944*k
  beam(g,0x8d8e86,[0,1.13,0],[Math.cos(angle)*.794,.016,Math.sin(angle)*.794],.047)
 }
 box(antenna,0xc7cac1,0,0,0,.055,.057,1.304)
 for(let k=0;k<5;k++)box(antenna,metal,0,.04,k*.291-.61,1.17-.088*k,.031,.031)
 const led=flare(g,0,2.865,0,1.3,amber)
 return c=>{antenna.rotation.y=-c.dial*Math.PI/4;led.material.color.setHex(c.step>7||c.part===1?mint:amber)}
}
function lamp44(root,t,mask){
 const g=group(root,t.a,floor(t)+.014,t.b)
 const lens=new T.MeshBasicMaterial({color:amber,toneMapped:false})
 shadow(g,0,.035,0,1.83,1.52)
 cyl(g,0x343939,0,.104,0,.235,.302,.187,10)
 cyl(g,red,0,.24,0,.218,.228,.163,10)
 cyl(g,metal,0,.552,0,.04,.083,.538,8)
 cyl(g,lens,0,.863,0,.13,.125,.3,12)
 cyl(g,0x243639,0,1.023,0,.135,.126,.055,12)
 const shine=flare(g,0,.872,0,1.9,amber)
 const ring=mesh(g,new T.RingGeometry(.655,.742,36),lens,0,.046,0)
 ring.rotation.x=-Math.PI/2
 const grating=group(g,0,1.51,0)
 for(let j=0;j<4;j++)box(grating,lens,Math.cos(j*1.5708)*.14,Math.sin(j*1.5708)*.14,0,.23,.044,.043,0).rotation.z=j*1.5708+Math.PI/2
 grating.rotation.z=Math.PI/4
 const shaft=mesh(g,new T.CylinderGeometry(.94,.075,9,12,1,true),shaftMaterial(mint,.14),0,5.37,0)
 return (c,active,view,time,reduce)=>{
  const on=!!(c.lights&mask)
  lens.color.setHex(on?mint:active?amber:0xbd9172)
  ring.visible=on||active
  shine.visible=shaft.visible=active||on
  if(shine.visible){
   shine.material.color.copy(lens.color);shine.material.opacity=on?.89:.56
   shine.scale.setScalar(on?3.25:2.54+(reduce?0:.32*Math.sin(time*2.25)))
   shaft.material.color.copy(lens.color);shaft.material.opacity=on?.084:.143
  }
  grating.visible=active
  if(active){grating.rotation.y=pitch35.yaw-view;grating.position.y=1.617+(reduce?0:.087*Math.sin(time*2.45))}
 }
}
// 낮은 호버링 상태에서 윈치로 상자를 내린 뒤 철수한다. 위치와 수령 시점은 동일한 게임 시계를 쓴다.
export function deliveryPose44(t){
 const arrive=ease(t/7.2),rise=ease((t-16.5)/6.8)
 const h=6.86+17*(1-arrive)+23*rise
 const crate=Math.max(.018,(h-1.93)*(1-ease((t-7.2)/(lowered44/30-7.2))))
 return {x:sites44.drop.a-59*(1-arrive)-74*rise,z:sites44.drop.b+33*(1-arrive)-49*rise,h,crate,
  cable:(h-crate-1.03)*(1-ease((t-14)/2.65)),wash:arrive*(1-rise),leave:rise}
}
function aircraft(root){
 const ship=helicopter43(root,0),base=floor(sites44.drop),origin=group(root,0,base,0),crate=group(origin)
 cargo(crate)
 const top=group(origin),wire=cyl(top,0x323b3a,0,0,0,.019,.019,1,6)
 const silhouette=shadow(origin,0,.053,0,9.7,6.18),under=shadow(origin,0,.068,0,2.85,2.6)
 const shaft=mesh(origin,new T.CylinderGeometry(.068,2.866,1,18,1,true),new T.MeshBasicMaterial({color:0xffefc4,opacity:.08,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),0,0,0)
 const star=flare(origin,0,.062,0,3.45,0xffe1a1)
 const spray=new T.BufferGeometry(),drops=new Float32Array(162*3)
 spray.setAttribute('position',new T.BufferAttribute(drops,3).setUsage(T.DynamicDrawUsage))
 const soft=canvas(32,32,g=>{
  const color=g.createRadialGradient(16,16,.8,16,16,15.6)
  color.addColorStop(0,'#fff');color.addColorStop(.32,'#ffffff88');color.addColorStop(1,'#ffffff00')
  g.fillStyle=color;g.fillRect(0,0,32,32)
 })
 const mist=new T.Points(spray,new T.PointsMaterial({map:soft,color:0xeee6d5,opacity:.48,size:.132,transparent:true,depthWrite:false}))
 mist.frustumCulled=false;origin.add(mist)
 let prev=0
 return (c,reduced)=>{
  const time=c.phase/30,shown=c.step===9&&!c.part
  origin.visible=shown
  ship.root.visible=shown&&time<23.3
  if(!shown)return
  const {x,z,h,crate:y,cable,wash,leave}=deliveryPose44(time)
  // 하강이 끝난 뒤 상자와 접지 그림자는 이륙하는 헬기에서 분리한다.
  const onGround=c.phase>=lowered44,cx=onGround?sites44.drop.a:x,cz=onGround?sites44.drop.b:z
  crate.position.set(cx,y,cz)
  crate.rotation.y=onGround?.76:.5+.26*wash
  under.position.set(cx,.046,cz);under.scale.setScalar(.15+1.01*(1-clamp(y/3)))
  const flying=ship.root.visible
  silhouette.visible=shaft.visible=star.visible=flying
  mist.visible=flying&&wash>.2&&!reduced
  top.visible=cable>.021
  if(!flying)return
  const yaw=-1.02-1.1*leave
  ship.root.position.set(x,base+h,z)
  ship.root.rotation.y=yaw
  ship.pose(.895,clamp(time-prev),time,false,true,reduced,.02+leave*.098,reduced?0:.026*Math.sin(time*.77))
  top.position.set(x,h,z);wire.position.y=-cable/2;wire.scale.y=Math.max(.01,cable)
  silhouette.position.set(x+.66,.054,z+.57);silhouette.rotation.z=yaw
  silhouette.scale.setScalar(wash)
  shaft.position.set(x+.34,h*.5,z);shaft.scale.y=h
  star.position.set(x+.56,.38,z);star.material.opacity=.42*wash
  if(mist.visible){
   for(let i=0;i<drops.length;i+=3){
    const k=(time*.84+i*.17141)%1,angle=i*2.365+k*.73,r=1.55+5.82*k
    drops[i]=x+r*Math.cos(angle);drops[i+1]=.17+Math.sin(k*Math.PI)*(.31+.64*(i%7)/7);drops[i+2]=z+r*Math.sin(angle)
   }
   spray.attributes.position.needsUpdate=true
   mist.material.opacity=.4*wash
  }
  prev=time
 }
}
const marks44=['goal','north','west']
function field44(scene){
 const root=mount44(scene,pitch35,0),mast=relay44(root),lights=marks44.map((k,i)=>lamp44(root,sites44[k],1<<i))
 let heli
 return (c,v,look,reduced)=>{
  root.visible=!!c&&c.step>=7&&Math.hypot(v.x-pitch35.x,v.z-pitch35.z)<126
  if(!root.visible)return
  mast(c)
  const here=target44({fourth44:c})
  for(let i=0;i<3;i++)lights[i](c,here?.id===marks44[i],v.yaw+look,c.phase/30,reduced)
  if(!heli&&(c.step===8&&c.part>0||c.step===9))heli=aircraft(root)
  heli?.(c,reduced)
 }
}
export function rescueScene44(scene){
 let field,depot
 return (d,c,v,reduced)=>{
  if(c?.step>=7&&!field)field=field44(scene)
  field?.(c,v,d.look||0,reduced)
  const cargo=c?.step===6&&c.part===5&&c.supply==='road'
  if(cargo&&!depot)depot=stop44(scene)
  if(depot)depot.visible=cargo
 }
}
