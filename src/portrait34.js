import {T,box,beam,ball,cyl} from './art.js'

// These are bound once with the rest of the skin, before bindActor.
export function outfitting34({body,bag,parts,head,style},curve){
 const tape=0xe6dcc2,strap='cloth:343d3b',metal=0x919d94
 if(bag){
  // Side-mounted field flask with a retaining band and a loop cap.
  const x=.175,z=.131
  cyl(bag,0x395654,x,-.074,z,.045,.044,.182)
  cyl(bag,metal,x,.026,z,.026,.045,.022)
  cyl(bag,0x22282a,x,.049,z,.026,.027,.026)
  for(const y of [-.13,-.03])cyl(bag,strap,x,y,z,.047,.047,.032)
  curve(bag,metal,[[x-.023,.045,z],[x-.031,.078,z],[x,.088,z],[x+.026,.078,z],[x+.023,.045,z]],.004)
  // Patch sewn onto the outside pocket, three strips of reflective rescue tape.
  box(bag,strap,0,-.134,.242,.115,.067,.007)
  for(const d of [-1,0,1])box(bag,d?0xd8793b:tape,.028*d,-.134,.247,.018,.047,.004).rotation.z=-.39
  for(const {d,arm,knee} of parts){
   curve(arm,tape,[[d*.067,-.124,-.043],[d*.091,-.124,.015],[d*.066,-.124,.069],[d*.019,-.135,.095]],.009)
   for(let i=0;i<3;i++)beam(knee,0x786847,[d*.061,-.238-i*.037,.049],[d*.022,-.247-i*.034,.071],.004)
  }
  return
 }
 // Dock workers, couriers, market hands and passengers share one skeleton.
 const role=style%4,cloth=['cloth:396464','cloth:835334','cloth:61564e','cloth:333d4b'][role]
 const side=style<4?-1:1
 if(role===0){
  ball(head,0x6e5d3a,0,.208,.012,.119,.068,.116)
  ball(head,0x826e45,0,.182,-.096,.112,.011,.081)
 }else if(role===1){
  curve(head,0x2c2b28,[[-.107,.09,0],[-.089,.216,.004],[0,.26,0],[.089,.216,.004],[.107,.09,0]],.012)
  for(const dir of [-1,1])ball(head,0x544738,dir*.106,.096,0,.025,.043,.035)
 }
 for(const dir of [-1,1]){
  const x=dir*.116
  curve(body,cloth,[[x,.39,.12],[x,.466,.041],[x,.395,-.111],[x,.254,-.137],[x*.6,.032,-.125]],role===3?.013:.023)
  if(role===0||role===2)beam(body,0xad9f6e,[x,.23,-.155],[x,.34,-.143],.012)
 }
 if(role===2)box(body,cloth,0,.144,-.133,.247,.282,.016)
 else box(body,cloth,side*.11,.14,.111,.125,.188,.086,.014).rotation.z=side*.18
 for(let j=0;j<5;j++){
  const x=side*(.056+j*.016),y=.05+Math.sin(j*3+style)*.016
  beam(body,0x443d34,[x,y,-.141],[x+.014,y-.068-(j%3)*.023,-.152],.005)
 }
 for(const {d,elbow} of parts)if(d===side){
  for(let i=0;i<3;i++)cyl(elbow,i===1?0x726659:0xa8997b,0,-.127-.024*i,0,.066,.064,.023,8).rotation.z=.08*i
 }
}

// Two different response times give an impulse at starts and stops without
// feeding any movement back into the camera or the planted foot solver.
export function settle34(p,state,dt,m,phase,t){
 const {blend,body,bag,head,style,jaw}=p
 if(p.hero&&state.field19){
  const fast=blend.fast34=T.MathUtils.damp(blend.fast34??m,m,19,dt)
  const load=blend.load34=T.MathUtils.damp(blend.load34??m,m,4.6,dt)
  const kick=state.air29?0:fast-load
  body.rotation.x-=kick*.17
  head.rotation.x+=kick*.094
  bag.rotation.x+=kick*.19
  bag.position.z+=kick*.018
  if(state.evade34){
   body.rotation.x-=state.evade34*.4
   head.rotation.x+=state.evade34*.3
   bag.rotation.x-=state.evade34*.11
  }
  const fire=state.kick34||0
  body.rotation.x+=.072*fire
  head.rotation.x-=.049*fire
  bag.rotation.z+=.042*fire
 }
 if(!p.dead)return
 const s=style<4?-1:1,side=style%2?1:-1
 const {wind=0,strike=0,settle=0}=state.lunge26||{}
 const alert=state.notice32==null?0:Math.sin(Math.PI*T.MathUtils.clamp(state.notice32/16,0,1))
 const pain=state.hitAge>=0?Math.max(0,1-state.hitAge/9):0
 const weight=1-(state.fall26||0)
 const drag=Math.sin(phase+style)*m*(state.limp18?.079:.032)
 head.rotation.y+=weight*side*(.22*alert-.18*wind+.095*settle)
 head.rotation.z+=weight*(drag+s*.16*pain)
 body.rotation.y+=weight*s*(.19*wind-.15*strike+.055*settle)
 body.rotation.z+=weight*(drag+.085*wind*s)
 jaw.position.y-=weight*(.009*alert+.012*strike+.004*wind)
 for(const {d,arm,elbow} of p.parts){
  if(d===s){
   arm.rotation.x+=weight*(.29*wind-.19*strike+.03*m*Math.sin(phase+t))
   elbow.rotation.x+=weight*(.32*wind-.13*strike)
  }else arm.rotation.z+=weight*d*.18*wind
 }
}
