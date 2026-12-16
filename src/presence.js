import {T,group,box,beam,cyl,ball} from './art.js'
const {damp,clamp,smoothstep}=T.MathUtils
// Secondary motion remains local to the rig and never advances the simulation.
export function kitMount(pack){
 const frame=group(pack,-.185,-.094,.093)
 cyl(frame,'metal:627779',0,0,0,.039,.038,.169,12)
 cyl(frame,0x373e3d,0,.094,0,.024,.024,.023)
 for(const h of [-.056,.03])cyl(frame,'leather:4b392b',0,h,0,.043,.043,.025)
 const roll=group(pack,0,.188,.079)
 cyl(roll,'cloth:657363',0,0,0,.059,.057,.335,16).rotation.z=Math.PI*.5
 for(const d of [-1,1]){
  cyl(roll,'leather:44312a',d*.092,0,0,.064,.064,.026).rotation.z=Math.PI*.5
  box(roll,0x9c9876,d*.092,0,.062,.033,.026,.005)
  box(roll,0x282e2b,d*.092,0,.066,.019,.015,.004)
 }
 return {frame,roll}
}
export function stitch(body,head,infected,style,curve){
 // Torn seams and high-visibility tape follow the shoulder line.
 if(infected){
  const tint=[0x575344,0x8f7569,0xac8844,0x305658,0x9c8971,0x515642,0x554c37,0x42394b][style]
  for(const d of [-1,1]){
   const n=3+(style*5+d+2)%6
   for(let j=0;j<n;j++){
    const v=j/n,u=.047+v*.159,h=.407-.061*v
    curve(body,tint,[[d*u,h,-.128],[d*(u+.01),h-.012,-.152],[d*(u-.003),h-.013-.036*(.5+.48*Math.sin(j*9+style)),-.165]],.0019)
   }
   if(style===6||style===3){
    curve(body,style===6?0xb4ac78:0x526766,[[d*.19,.29,-.131],[d*.12,.273,-.173],[d*.041,.255,-.18]],.009)
    for(let i=0;i<3;i++)ball(body,0x74634a,d*.129,.27-i*.061,-.17,.006,.007,.004)
   }
  }
  if(style===2||style===4)for(let j=0;j<5;j++){
   const x=.046+j*.004
   curve(head,0x574639,[[x,.14,-.053],[x+.007,.113,-.051],[x+.009,.083,-.048],[x-.002,.061+j*.005,-.05]],.00074)
  }
 }else{
  for(let d of [-1,1])for(let j=0;j<4;j++){
   let y=.035+j*.032
   curve(body,j%2?0x695444:0x846348,[[d*.21,y+.04,-.056],[d*.181,y+.018,-.088],[d*.14,y,-.114]],.0015)
  }
 }
}
export function secondary(p,s,t,phase,m,run,turn,dt){
 const {waist,body,head,bag,blend,parts,faceData}=p
 const accel=clamp(((blend.prev??m)-m)/Math.max(.016,dt),-4,4);blend.prev=m
 const brake=blend.braking=damp(blend.braking||0,accel,9,dt)
 const load=clamp((s.carry||0)+.23,0,1)
 const panic=blend.pant=damp(blend.pant||0,Math.max(run,s.winded||0),run>.1?3:.74,dt)
 const chest=(.0019+.0064*panic)*Math.sin(t*4.7+panic*1.5)
 const look=blend.scan=damp(blend.scan||0,s.listen||0,11,dt)
 if(s.talk==null&&!s.camera){
  body.rotation.x-=brake*.033+chest*2
  head.rotation.x+=.019*brake
  head.rotation.y-=look*.31
  waist.position.y-=Math.max(0,brake)*.012
  for(const {arm,d} of parts){arm.position.y=.382+chest*(1+.13*d);arm.rotation.x+=.053*brake;arm.rotation.z+=d*.062*Math.abs(turn)*m}
 }else for(const {arm} of parts)arm.position.y=.382
 if(bag){
  const v=blend.springV=(blend.springV||0)*Math.exp(-dt*9)-dt*37*(blend.spring||0)+dt*brake
  const inertia=blend.spring=clamp((blend.spring||0)+v*dt,-.06,.06)
  bag.rotation.x+=inertia*(2+load)
  bag.rotation.z+=turn*.032*load
  bag.position.z+=inertia*.39+.007*load
  bag.position.y+=chest-.009*load
  p.kit.roll.scale.setScalar(s.pack?1:.001)
  p.kit.frame.scale.setScalar(s.supplies?1:.001)
  p.kit.frame.rotation.x=inertia*3+.058*m*Math.sin(phase-.52)
 }
 const shift=s.talk==null?look*.00172:.002*(p.hero?1:-1)*(1-(s.down||0))
 for(const eye of faceData.features)eye.position.x+=shift
 if(s.talk!=null){
  let release=smoothstep(s.talk,2.11,2.53)*(1-smoothstep(s.talk,2.61,3.2))
  for(const eye of faceData.features)eye.position.y+=.0034*release
  head.rotation.x+=.064*smoothstep(s.talk,2.44,2.8)
  body.rotation.y+=(p.hero?1:-1)*.055*release
 }
}
export function intent(p,s,t,m,phase){
 if(s.drop)return
 const {head,waist,body,parts,style}=p
 const cue=s.cue||0,scan=s.action==='listen'||s.search,drive=s.action==='pursue'
 const side=style%2?1:-1
 const twitch=Math.sin(t*3.2+style)
 if(scan)head.rotation.y+=Math.sin(t*4.7)*.24
 if(style===0)waist.position.y-=.046*m*Math.max(0,Math.sin(phase-.67))
 if(style===1){body.rotation.x-=.28*cue;waist.position.y-=.128*cue;body.rotation.z+=.21*(s.corner||0)}
 if(style===2){head.rotation.z+=scan?.41:.09*twitch;head.rotation.y+=scan?.27*twitch:0}
 if(style===3){waist.position.y-=.092*m;body.rotation.x-=.23*m}
 if(style===4&&!drive){head.rotation.x+=.096*twitch;body.rotation.z+=.044*Math.sin(t*1.8)}
 if(style===5)body.rotation.y+=.19*Math.sin(phase+(s.seed||0))
 if(style===6){waist.position.y-=.034*m*Math.abs(Math.cos(phase))+.155*(s.stagger||0);body.rotation.z+=.14*m*Math.cos(phase)}
 if(style===7){head.rotation.z+=.31*Math.sin(t*6.12)*Math.max(0,twitch);body.rotation.y+=.29*Math.cos(phase*1.5)}
 for(const {d,arm,elbow,wrist,knee} of parts){
  const catchWeight=(s.braced||0)*(d===side?1:.51)
  arm.rotation.x+=catchWeight*.87-.31*cue
  elbow.rotation.x+=.47*catchWeight
  wrist.rotation.x-=.47*catchWeight
  if(style===1||style===6)knee.rotation.x-=cue*.54+(s.stagger||0)*(d===side?.7:.33)
  if(style===3)wrist.rotation.z+=d*.23*m
 }
}
