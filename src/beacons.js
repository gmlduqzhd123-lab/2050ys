import {group,box,cyl,beam,batch,shadow,label,ball,mesh,pi,T} from './art.js'
import {ferry,cabin,correct,goalPost,jobs,posts,ready,ridePoint} from './errands.js'

const steel='metal:788286',hot='lit:ffbf5e',dark=0x1e292c
// The moving cabin and its ground projection share the puzzle's fixed game clock.
export function beacons(g,c){
 const root=group(g),spots=[]
 for(let [i,{x,z}] of posts(c).entries()){
  const p=group(root,x,0,z-.28)
  if(c==='L'){
   cyl(p,steel,0,.301,0,.09,.17,.602)
   ball(p,i===1?0x884835:0xbda464,0,.78,0,.24,.31,.24,10)
   mesh(p,new T.TorusGeometry(.249,.034,6,18),steel,0,.78,0).rotation.x=pi/2
  }else if(c==='J'){
   for(let d of [-1,1])box(p,0xdeae4e,d*1.12,.034,0,.096,.032,1.97)
   for(let d of [-1,1])box(p,0xdeae4e,0,.032,d*.97,2.26,.028,.096)
  }else{
   box(p,steel,0,.48,0,.82,.957,.49,.021)
   box(p,dark,0,.734,.249,.74,.392,.024)
   for(let j=0;j<6;j++)box(p,dark,0,.189+j*.047,.261,.54,.021,.016)
   if(c==='H'){
    for(let j=-1;j<2;j++)for(let k=0;k<2;k++){
     box(p,0x445356,j*.318,1.26+k*.42,0,.302,.405,.51)
     box(p,0xcaa477,j*.318+.08,1.26+k*.42,.266,.046,.042,.04)
    }
   }
   if(c==='P'){
    for(let d of [-1,1])cyl(p,steel,d*.7,1.21,-.17,.035,.035,2.42)
    box(p,'cloth:954134',0,2.41,-.111,1.83,.11,1.74).rotation.x=.1
    box(p,'wood:815243',0,.973,0,1.81,.127,.764)
   }
   if(c==='K'&&i!==1){
    cyl(p,steel,0,1.223,0,.049,.114,.54)
    for(let d of [-1,1])cyl(p,dark,d*.081,1.466,0,.068,.114,.488).rotation.x=pi/2
   }
  }
  label(p,jobs[c][i+1],0,c==='P'?2.16:c==='J'?.25:.73,.323,1.24,.334,'#183334','#f4dbb2')
  shadow(root,x,.044,z,2,1.52)
  const lamp=group(g,x,0,z)
  box(lamp,hot,0,c==='P'?1.922:c==='H'?1.945:1.126,-.26,.634,.058,.169)
  if(c==='P'||c==='G')for(let j=0;j<17;j++)box(lamp,hot,.16*Math.sin(j*33),.057,.14+j*.101,.428*(1-j/20),.012,.014+.019*Math.cos(j)**2)
  if(c==='L')for(let j=0;j<2;j++)mesh(lamp,new T.TorusGeometry(.49+j*.17,.016,5,26),hot,0,.053,0).rotation.x=pi/2
  batch(lamp);spots.push(lamp)
 }
 let car,shade,water,boat,arm
 if(c==='G'){
  water=group(g);box(water,0x385057,4.46,.029,6.1,15.92,.035,2.35)
  for(let j=0;j<17;j++)box(root,'wood:785840',-5.3,.043,4.99+j*.14,2.65,.073,.124)
  for(let j=0;j<64;j++)box(water,0x54757b,3.72+7*Math.sin(j*8.1),.052,6.16+Math.sin(j*17.5),.26+.156*Math.cos(j),.009,.026)
 }
 if(c==='J'){
  for(let d of [-1,1])beam(root,steel,[d*8,7.67,4.1],[d*8,0,4.1],.09)
  beam(root,dark,[-8,7.63,4.1],[8,7.63,4.1],.022)
  car=group(g,0,3.44,4.1)
  for(let d of [-1,1]){
   box(car,0x9f3528,0,d*.7,0,2.26,d>0?.34:.49,1.48,.08)
   box(car,0x752d22,d*.84,-.317,0,.42,.211,1.36,.052)
   box(car,0x314049,d*1.007,-.142,0,.112,.33,1.35)
   box(car,steel,d*.396,.594,0,.036,.061,1.45)
   box(car,steel,d*.396,.363,.036,.025,.457,.024)
   box(car,hot,d*.396,.145,.036,.16,.029,.024)
   for(let i of [-1,1])box(car,steel,d*1.093,.064,i*.69,.081,1.14,.078)
   for(let j of [-1,0,1])box(car,steel,.67*j,.107,d*.705,.047,1.22,.049)
  }
  for(let i=-2;i<=2;i++)box(car,steel,.51*i,.11,.774,.043,1.12,.063)
  cyl(car,steel,0,1.13,0,.042,.107,.69)
  box(car,hot,0,-.915,0,.859,.056,.61)
  for(const d of [-1,1]){
   for(let i=-1;i<=1;i++)box(car,steel,d*1.16,.074,i*.58,.036,1.15,.047)
   box(car,'metal:394549',d*1.166,-.436,0,.043,.067,1.49)
   box(car,hot,d*.783,-.64,.75,.178,.042,.039)
  }
  box(car,dark,0,.911,0,2.04,.094,1.37,.034)
  label(car,'여수　해상　07',0,-.647,.761,.895,.226,'#802b29')
  batch(car)
  arm=cyl(g,steel,0,5.9,4.1,.034,.04,1,7)
  shade=shadow(g,0,.063,4.11,4.1,3.92)
 }
 if(c==='K'){
  boat=group(g,0,1.6,-12)
  box(boat,0x365260,0,0,0,3.4,.68,1.22,.19)
  box(boat,'wall:e7e4d1',.23,.61,0,1.58,.73,.92)
  box(boat,hot,.23,.67,.48,1.19,.29,.042)
  cyl(boat,steel,.19,1.55,0,.033,.04,1.29);ball(boat,hot,.19,2.27,0,.105,.106,.105)
  batch(boat)
 }
 batch(root)
 return s=>{
  const on=s.stamps.includes(c)||ready(s,c)
  const index=on?-1:c==='J'?Math.round(cabin(s.tick)/5)+1:c==='P'||c==='H'?correct(s,c):goalPost(s,c).i
  spots.forEach((p,i)=>{
   p.visible=c==='P'&&on||i===index&&(c!=='H'||!!s.room.help)
   if(c==='L')p.scale.setScalar(.87+.14*Math.sin(s.tick*.17+i))
  })
  if(water)water.visible=!s.drained
  if(boat)boat.position.x=ferry(s.tick)
  if(car){
   const p=s.room.ride?ridePoint(s.room.ride,s.tick):{x:cabin(s.tick),y:3.44,z:4.1}
   arm.scale.y=7.63-p.y-.97;arm.position.set(p.x,p.y+.97+arm.scale.y*.5,p.z)
   car.position.set(p.x,p.y,p.z);shade.position.x=p.x;shade.position.z=p.z
  }
 }
}
