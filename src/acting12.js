import {T,box,cyl,ball,beam,group} from './art.js'
import {clamp} from './rules.js'
const ink='cloth:2b3031',rust='leather:865037',tape='cloth:c9c4ae'
export function wisps(h,cut,curve){
 const long=cut==='braid'||cut==='bob'
 for(let sign of [-1,1])for(let i=0;i<(long?22:11);i++){
  let q=i/22,x=sign*(.066+.019*q),length=(long?.096:.038)*(.36+.6*Math.sin(i*19)**2)
  const z=-.054+.086*q
  curve(h,i%7===1?0x513d31:0x241b17,[[x*.76,.188,z],[x*.98,.162,z-.004],[x*1.06,.14-length*.28,z-.008],[x*1.023,.122-length*.65,z-.007],[x*.96,.119-length,z+.004*Math.cos(i)]],.00027+.00032*q)
 }
}
export function wardrobe(body,head,parts,k,i,bag,curve){
 if(k!=='dead'){
  for(const {arm,d,elbow} of parts){
   for(let j=0;j<3;j++){
    const y=-.153-.022*j
    curve(elbow,j===2?ink:k==='hero'?'cloth:a16a37':'cloth:806659',[[.062*d,y+.014,-.028],[.039*d,y,-.061],[.001,y+.004,-.063],[-.044*d,y+.015,-.041]],.0027)
   }
   for(let n=0;n<6;n++)box(arm,0xaa9c80,d*.109,-.126,.009*n-.024,.001,.003,.004)
  }
  if(bag){
   for(let d of [-1,1]){
    for(let i=0;i<9;i++)box(bag,0xb39468,.146*d,-.131+.026*i,.136,.005,.009,.004)
    curve(body,ink,[[d*.103,.39,.149],[d*.163,.433,.114],[d*.16,.423,.018],[d*.161,.349,-.091]],.006)
   }
   for(let j=0;j<5;j++)box(bag,0x8b7651,.067+.009*j,-.039,.215,.006,.012,.003)
  }
  return
 }
 // Garments identify a former job even if the silhouette is backlit.
 if(i===0||i===2){
  const cap=group(head,0,.154,0);cap.rotation.z=i===2?-.22:.127
  const dye=i===2?'cloth:b47329':'cloth:474842'
  ball(cap,dye,0,.013,.004,.105,.073,.119,18)
  ball(cap,dye,0,-.006,-.095,.093,.009,.082,18).rotation.x=-.14
  box(cap,tape,0,.021,-.11,.058,.018,.008)
  cyl(cap,ink,0,.084,0,.009,.009,.008,8)
 }
 if(i===1){
  for(let d of [-1,1]){
   curve(body,'cloth:702c22',[[.085*d,.49,.056],[.137*d,.44,-.082],[.093*d,.33,-.152],[.135*d,.223,-.185]],.027)
   for(let j=0;j<6;j++)beam(body,rust,[.135*d,.23,-.184],[d*(.136+.023*Math.sin(j)),.193-.014*Math.cos(j),-.194],.002,4)
  }
 }
 if(i===3||i===5)for(let side of [-1,1]){
  const color=i===3?'leather:714121':'cloth:6b6c55'
  box(body,color,.16*side,.092,.08,.114,.193,.17,.017)
  box(body,tape,.17*side,.158,.081,.116,.021,.177)
 }
 if(i===4||i===7){
  for(let d of [-1,1])for(let j=0;j<4;j++){
   const x=d*(.143+j*.011)
   curve(body,i===4?'cloth:9c8261':ink,[[x*.55,.501,.038],[x,.415,-.038],[x,.339,-.129],[x*.72,.26-j*.013,-.189]],.012-j*.0016)
  }
 }
 if(i===6)for(let d of [-1,1]){
  ball(body,'cloth:605a44',d*.225,.334,.044,.134,.112,.143,13)
  for(let j=0;j<3;j++)curve(body,j===1?tape:rust,[[d*.19,.41,.14],[d*.303,.36,.123],[d*.33,.339,.01],[d*.301,.365,-.101]],.013)
 }
 for(let d of [-1,1])for(let n=0;n<8;n++){
  const y=.14+n*.03
  beam(body,i%2?rust:ink,[.166*d,y,-.118],[d*(.144+.02*Math.sin(n+i)),y-.046,-.144],.0028,4)
 }
}
export function articulation(p,s,t,phase,m,run,dt){
 const {blend:b,dead,head,parts,body,bag,style:i,waist}=p
 const smooth=T.MathUtils.damp
 const grasp=Math.max(s.camera?1:0,s.talk!=null?Math.sin(Math.min(1,s.talk/4)*Math.PI):0)
 const tense=dead?clamp((s.reach||0)*1.28,0,1):grasp
 for(let {d,wrist} of parts){
  const digits=wrist.userData.bend.digits
  for(let n=0;n<digits.length;n++){
   const bend=dead?.19+.18*Math.sin(phase*.9+n*.61+i)+.19*tense:.084+.065*m+.15*run+.21*grasp
   digits[n].rotation.z=smooth(digits[n].rotation.z,-d*bend*(1.16-.11*n),16,dt)
   digits[n].rotation.x=.032*(n-1.5)*(1-tense)
  }
 }
 if(!dead){
  if(s.talk!=null||s.camera||!s.world)return
  b.breath=smooth(b.breath||0,run,2.7,dt)
  const breath=Math.sin(t*2.3+.88*b.breath*Math.sin(t*3))
  body.rotation.x+=breath*(.009+.018*b.breath)
  head.rotation.x-=breath*.007
  if(bag){
   const carry=clamp((s.mass||0)/8,0,1)
   const lag=smooth(b.packLean||0,Math.cos(phase*2)*m,12,dt)
   b.packLean=lag;bag.position.y+=lag*(.004+.006*carry)-.009*carry
   bag.rotation.x+=.037*lag;body.rotation.x+=.029*carry
  }
  return
 }
 if(s.drop)return
 const prep=Math.sin(tense*Math.PI),sign=i%2?1:-1
 const limp=Math.max(0,Math.cos(phase+sign*.62))*m
 const recovering=s.recovery||0
 const strain=[.59,.08,.44,.82,.9,.39,.68,.24][i]
 waist.position.y-=(.027*limp+.018*prep)*strain
 body.rotation.z+=sign*.089*strain*limp
 head.rotation.z-=sign*.091*strain*limp
 head.rotation.y+=Math.sin(t*(i===2?5.4:1.77)+i)*.11*(1-tense)
 if(i===1){waist.position.y-=.072*prep;body.rotation.x+=.17*prep}
 if(i===4){head.rotation.x-=.14*(1-m);body.rotation.x+=.24*prep}
 if(i===6){waist.rotation.z-=.107*prep;body.rotation.y+=.19*prep}
 for(const {arm,elbow,d,hip,knee} of parts){
  const lead=d===sign
  const cycle=Math.sin(phase-.39*d)
  if(lead){hip.rotation.x+=.123*strain*limp;knee.rotation.x-=.213*strain*limp}
  arm.rotation.x+=.187*cycle*strain*m+prep*(lead?.16:-.23)
  elbow.rotation.x+=.115*cycle*m-.19*prep
  arm.rotation.z+=d*(.096*strain+.16*recovering)
  if(i===3){arm.rotation.x+=.26*cycle;elbow.rotation.x-=.22*Math.abs(cycle)}
  if(i===5&&!lead)arm.rotation.z+=.29*d*prep
 }
}
