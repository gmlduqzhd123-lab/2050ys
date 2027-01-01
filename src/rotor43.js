import {T,group,mesh,box,ball,beam,cyl,batch,label,flare,canvas} from './art.js'
import {paint35,glass23} from './motors23.js'
import {skin43} from './skin43.js'
import {aircraft43} from './flight43.js'
import {height35} from './street35.js'
const frame='metal:242b32:.36',steel='metal:a8a9a0:.32',black=0x22252a,red='lit:ff4430',green='lit:61f6a1',white='lit:fff0cc'
const sides=[-1,1],pi=Math.PI
let blur
function rotor(g,r,arms){
 const head=group(g),blades=group(head),disk=group(head)
 cyl(head,steel,0,0,0,r*.046,r*.064,r*.046,12)
 for(let i=0;i<arms;i++){
  const a=group(blades)
  a.rotation.y=i*2*pi/arms
  box(a,frame,r*.52,0,0,r*.924,r*.009,r*.053,.008)
  box(a,steel,r*.106,0,0,r*.184,r*.019,r*.033)
  box(a,0xf5ac24,r*.958,0,0,r*.056,r*.011,r*.054)
 }
 // 고속 회전할 때는 반투명 원판으로 바꿔 낮은 프레임에서도 깜빡이지 않게 한다.
 blur??=canvas(192,192,c=>{
  const m=c.createRadialGradient(96,96,5,96,96,96)
  for(const [r,shade] of [[0,'#19202570'],[.3,'#19202549'],[.926,'#1b293332'],[.943,'#f8bc6e3c'],[1,'#ffd18208']])m.addColorStop(r,shade)
  c.fillStyle=m;c.fillRect(0,0,192,192)
  c.fillStyle='#0d222b0c'
  for(let i=0;i<4;i++){
   c.beginPath();c.moveTo(96,96);c.arc(96,96,94,i*pi*.5,i*pi*.5+.67);c.fill()
  }
 })
 const plate=mesh(disk,new T.PlaneGeometry(2*r,2*r),new T.MeshBasicMaterial({map:blur,side:T.DoubleSide,depthWrite:false,transparent:true}))
 plate.rotation.x=-pi*.5
 batch(blades);disk.visible=false
 return (rpm,angle,steady)=>{
  blades.visible=rpm<.49;disk.visible=!blades.visible
  head.rotation.y=angle
  plate.material.opacity=steady?.48:.82
 }
}
function gauges43(rig){
 const screen=canvas(768,160,(c,w,h)=>{
  c.fillStyle='#0a1114';c.fillRect(0,0,w,h)
  const dial=(x,v,i)=>{
   c.save();c.translate(x,78);c.lineWidth=3
   c.beginPath();c.arc(0,0,66,0,2*pi)
   c.fillStyle='#34484c';c.fill();c.strokeStyle='#627474';c.stroke()
   c.beginPath();c.arc(0,0,58,0,pi*2);c.clip()
   c.fillStyle=i===1?'#2785ab':'#0c1718';c.fillRect(-62,-62,124,124)
   if(i===1){c.fillStyle='#9e6942';c.fillRect(-63,3,126,62);c.fillStyle='#f7efe2';c.fillRect(-61,1,122,3)}
   for(let j=0;j<32;j++){
    c.fillStyle=i===0&&j>25?'#d97854':'#d0e1d7'
    c.fillRect(-1.4,-57,2.8,j%4===0?11:4);c.rotate(pi/16)
   }
   c.fillStyle='#ffc869';c.fillRect(-29,-1,18,3);c.fillRect(11,-1,18,3)
   c.font='bold 14px monospace';c.textAlign='center';c.fillStyle='#e4eee6';c.fillText(v,0,28);c.restore()
  }
  for(const [j,t]of ['TORQUE','ATT','ALT','VSI'].entries())dial(84+j*149,t,j)
  c.fillStyle='#114c4c';c.fillRect(605,7,155,146)
  for(let i=0;i<4;i++){c.fillStyle=i===3?'#f8c46a':'#91f1cd';c.fillRect(618,20+i*24,94+i%2*32,7)}
  c.font='bold 16px monospace';c.fillText('YS · 2050',624,131)
 })
 const mark=mesh(rig,new T.PlaneGeometry(1.428,.284),new T.MeshBasicMaterial({map:screen}),0,1.243,-1.218)
 mark.rotation.x=-.32
 return mark
}
function pilots(g){
 const two=group(g)
 for(const d of sides){
  const o=group(two,d*.399,0,-.621)
  box(o,'leather:343538',0,.815,0,.55,.196,.673,.052)
  box(o,black,0,1.28,.26,.548,1.08,.175,.045)
  ball(o,0x3d493d,0,1.238,0,.265,.454,.174,10)
  ball(o,0x596049,0,1.746,-.071,.164,.189,.18,12)
  ball(o,0x172b32,0,1.729,-.172,.15,.096,.092)
  for(const j of sides){
   beam(o,0x495647,[j*.181,1.447,0],[j*.266,1.193,-.184],.074)
   beam(o,0x495647,[j*.266,1.193,-.184],[j*.138,1.186,-.414],.061)
   beam(o,frame,[j*.18,1.518,.05],[j*.114,1.143,-.167],.022)
   beam(o,frame,[j*.112,1.187,-.424],[j*.08,.81,-.387],.015)
  }
 }
 batch(two);return two
}
export function helicopter43(scene,kind){
 const q=aircraft43[kind],police=kind===1,rescue=!kind,civil=kind===2,body=paint35(q.paint),trim=paint35(q.stripe)
 const root=group(scene),rig=group(root),g=group(rig),beacon=group(rig),lamp=group(rig)
 const glazing=glass23.clone()
 glazing.opacity=.42
 skin43(g,body,[[-2.97,.358,.85,1.023],[-2.718,.802,.568,1.217],[-2.19,1.039,.478,1.083],[-1.112,1.119,.422,1.057],[-.202,1.123,.421,1.018],[1.394,1.096,.537,1.202],[2.093,.849,.755,1.944],[2.862,.368,1.211,1.712]])
 skin43(g,glazing,[[-2.94,.347,.935,1.083],[-2.654,.843,.953,1.564],[-2.156,1.043,.87,1.967],[-1.229,1.102,.872,2.145],[-.139,1.097,.854,2.127],[1.316,1.056,.879,2.03],[1.9,.912,.951,1.914]])
 skin43(g,trim,[[-2.15,.802,1.892,1.966],[-1.182,.991,1.983,2.215],[.43,1.057,1.984,2.328],[1.744,.989,1.88,2.157],[2.524,.542,1.461,1.927]])
 skin43(g,body,[[.618,1.001,.603,2.06],[1.823,.942,.737,2.041],[2.593,.722,1.184,1.965],[3.557,.376,1.369,1.976],[6.941,.154,1.936,2.264],[7.2,.112,1.971,2.241]])
 for(const d of sides){
  const x=d*1.078
  for(const z of [-1.4,-.338,.814])beam(g,body,[x,.805,z],[d*.96,2.046,z+.092],.062)
  beam(g,frame,[d*.672,1.027,-2.797],[d*.832,1.957,-2.003],.04)
  beam(g,trim,[d*.82,.853,-2.612],[x,.924,-.829],.063)
  beam(g,trim,[x,.925,-.857],[d*1.075,.991,1.432],.057)
  beam(g,trim,[d*1.036,1.005,1.244],[d*.465,1.563,3.315],.053)
  box(g,body,x,.749,.051,.064,.329,2.349,.031)
  box(g,frame,x*1.047,.94,.48,.073,.048,.206)
  box(g,steel,x*1.055,.962,.492,.045,.022,.194)
  label(g,q.call,x*1.032,.718,-.165,1.298,.251,'#172f37','#fcf3da',d*pi*.5)
  for(const z of [-1.046,1.051]){
   beam(g,frame,[d*.645,.544,z],[d*1.086,.096,z+.21],.057)
   beam(g,steel,[d*.643,.541,z],[d*.872,.301,z+.116],.077)
  }
  beam(g,frame,[d*1.08,.079,-1.621],[d*1.08,.079,1.81],.071,9)
  beam(g,frame,[d*1.08,.079,-1.615],[d*1.08,.346,-2.031],.071,9)
  for(const z of [-1.06,.14,1.267])box(g,steel,d*1.079,.09,z,.132,.122,.073)
  // 터빈 덮개, 배기구와 흡기구.
  ball(g,body,d*.462,2.239,.771,.399,.341,1.059,14)
  cyl(g,steel,d*.48,2.296,1.715,.241,.215,.65,14).rotation.x=pi*.5
  cyl(g,0x171d21,d*.48,2.297,2.043,.196,.196,.034,14).rotation.x=pi*.5
  for(let j=0;j<5;j++)box(g,frame,d*.818,2.256,.222+.122*j,.042,.222,.047).rotation.x=-.16
  box(g,trim,d*.658,1.981,5.521,1.314,.081,.489,.04).rotation.z=d*.097
  ball(g,d>0?green:red,d*1.315,2.058,5.522,.073,.049,.096)
  box(g,body,d*1.281,2.223,5.481,.057,.521,.454).rotation.x=.35
 }
 // 조종석과 기체별 외부 장비.
 beam(g,frame,[0,.94,-2.917],[0,1.952,-2.118],.048)
 box(g,frame,0,1.061,-1.645,1.753,.562,.563,.092).rotation.x=.24
 for(let j=0;j<4;j++){
  const x=(j-1.5)*.383
  box(g,0x10191b,x,1.157,-1.344,.345,.206,.028,.012).rotation.x=.284
  for(let i=0;i<4;i++)box(g,i===3?0x9df1cf:'lit:70bfd1',x-.054+i*.031,1.187,-1.33,.017,.051+i*.012,.016)
  box(g,'lit:e7a851',x,1.122,-1.297,.25,.009,.013)
 }
 if(rescue){
  box(g,trim,1.053,1.981,-.221,.841,.172,.222,.045)
  cyl(g,frame,1.391,1.813,-.208,.118,.121,.21)
  beam(g,steel,[1.398,1.786,-.211],[1.402,1.443,-.21],.017)
  mesh(g,new T.TorusGeometry(.074,.016,5,9),0xedb043,1.402,1.401,-.204)
  box(g,body,-1.095,.435,.296,.391,.288,2.133,.117)
  for(const z of [-.281,.482,1.022])box(g,trim,-1.094,.439,z,.401,.301,.091,.036)
 }else if(police){
  ball(g,frame,0,.562,-2.323,.226,.233,.226)
  ball(g,0x82aab7,0,.522,-2.461,.151,.162,.125)
  for(const d of sides)box(g,d===1?'lit:4589f6':red,d*1.099,1.998,.752,.195,.133,.28,.043)
 }else{
  for(const d of sides)box(g,trim,d*1.047,.473,.573,.432,.251,1.85,.119)
 }
 for(let i=0;i<3;i++)beam(g,trim,[0,1.858+i*.039,5.955+i*.237],[0,2.267+i*.038,5.825+i*.227],.071)
 box(g,body,0,2.562,6.869,.176,1.933,.567,.068).rotation.x=.411
 box(g,trim,0,3.314,7.202,.183,.154,.557,.042).rotation.x=.41
 box(g,frame,0,3.494,7.256,.185,.092,.508,.037)
 beam(g,frame,[0,2.028,6.813],[0,1.112,7.695],.045)
 ball(beacon,red,0,3.574,7.269,.071,.054,.077)
 flare(beacon,0,3.609,7.27,.88,0xff4930)
 cyl(g,steel,0,2.583,0,.092,.162,.994)
 for(const d of sides)beam(g,frame,[d*.46,2.352,-.377],[0,2.876,0],.07)
 const main=rotor(group(rig,0,3.085,0),civil?5.1:5.73,civil?3:4)
 const shaft=group(rig,.192,2.423,6.882)
 shaft.rotation.z=-pi*.5
 const tail=rotor(shaft,.924,4)
 const people=pilots(rig),gauges=gauges43(rig)
 ball(lamp,white,.384,.671,-2.595,.172,.123,.125)
 flare(lamp,.384,.687,-2.702,1.24,0xffe9b6)
 batch(g)
 let spin=0
 return {root,rig,pose(rpm,dt,time,inside,lit,still,pitch=0,bank=0){
  spin=(spin+Math.min(dt,.05)*rpm*(rpm<.49?13:still?0:1.14))%(2*pi)
  main(rpm,spin,still);tail(rpm,-spin*2.5,still)
  gauges.visible=inside
  people.visible=!inside&&rpm>0
  rig.rotation.set(pitch,0,bank)
  beacon.visible=!still&&rpm>.1&&time%1.92<.19
  lamp.visible=lit
 }}
}

export function pad43(scene,p,detail=true){
 const base=group(scene,p.x,p.y,p.z),g=group(base)
 g.rotation.y=-p.yaw
 if(p.high){
  cyl(g,'metal:46505a',0,-.284,0,9.36,8.993,.529,16)
  for(let j=0;j<8;j++){
   const side=group(g);side.rotation.y=j*pi*.25
   beam(side,frame,[0,-.24,8],[0,-7,4],.178)
   box(side,steel,0,-10,4,.453,20,.41)
  }
  cyl(g,0x727672,0,-17,0,4.5,5.9,28,8)
 }else cyl(g,0x475754,0,-.052,0,9.14,9.14,.083,32)
 mesh(g,new T.RingGeometry(7.75,8.014,48),0xffd36f,0,.005,0).rotation.x=-pi/2
 mesh(g,new T.RingGeometry(5.394,5.56,48),0xe5e2ce,0,.009,0).rotation.x=-pi/2
 for(const d of sides)box(g,0xf4f4e7,1.321*d,.008,0,.674,.019,4.682)
 box(g,0xf4f4e7,0,.008,0,2.22,.019,.724)
 for(let i=0;i<12;i++){
  const r=group(g);r.rotation.y=pi*i/6
  box(r,i%3?green:white,8.492,.111,0,.215,.156,.51)
 }
 if(detail&&p.high){
  const b=group(g)
  base.updateWorldMatrix(true,true)
  b.position.copy(g.worldToLocal(new T.Vector3(p.gate.x,height35(p.gate.x,p.gate.z),p.gate.z)))
  // 지상의 옥상 호출대는 통행을 막지 않는 바닥 표시로 만든다.
  mesh(b,new T.RingGeometry(1.53,1.67,24),0xf4cd61,0,.075,0).rotation.x=-pi/2
  box(b,white,0,.091,0,.806,.025,.141)
  for(const d of sides)box(b,white,.383*d,.09,0,.152,.025,1.267)
  label(b,'H · 옥상 탑승',0,.139,1.051,1.62,.32,'#173d43','#ffe4ad').rotation.x=-pi*.5
 }
 batch(g)
 return base
}
