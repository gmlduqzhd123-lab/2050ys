import {T,group,box,ball,beam,cyl,batch,prune,label} from './art.js'
import {gate20,annexName} from './survival20.js'
const steel='metal:506066',ceramic='wall:dad4bf'
export function harbor20(g,k){
 if(k==='C'){
  // Follow the electrical poles and existing stair, clear of the walkable steps.
  for(const [x,z,h] of [[10.18,-4.18,7.8],[13.33,6.43,6.1],[-4,-5.35,7.31]]){
   for(let j=0;j<6;j++)cyl(g,j%2?0x2b2f2c:0xbb8c35,x,.61+.118*j,z,.151,.152,.117,12)
   for(let j=0;j<3;j++)cyl(g,steel,x,h-1.68-j*.21,z,.141,.142,.041,12)
   box(g,steel,x,h-2.24,z+.122,.239,.32,.14)
   label(g,'고소동',x,h-2.2,z+.197,.204,.107,'#2b5261')
  }
  for(let n=0;n<14;n++){
   const z=-.831-.36*n
   box(g,ceramic,8.56,.172*n+.56,z,.285,1.073,.37)
   box(g,'stone:b1ada4',8.56,.172*n+1.117,z,.324,.061,.361)
   if(n%3===1)for(let i=0;i<5;i++)ball(g,i%2?0x477454:0x314a3a,8.63,.172*n+1.13+.039*i,z+.1*Math.sin(i),.135,.042,.074,6).rotation.z=i*.58
  }
 }
 if(k==='A')for(let i=-3;i<=3;i++){
  const x=i*1.94
  box(g,'road:9f9880',x,.014,4.86,.067,.006,1.35).userData.walkSurface=true
 }
 if(k==='D'||k==='F')for(const side of [-1,1])for(let j=0;j<4;j++){
  const b=group(g,side*(22+j*3),-.08,-23-j*4)
  box(b,'metal:576b72',0,0,0,3,.62,1.24)
  box(b,ceramic,.32,.52,0,1.24,.52,.92)
  cyl(b,steel,.26,1.32,0,.027,.034,2.2,6)
  ball(b,'lit:ffa857',.26,2.39,0,.078,.079,.078,6)
 }
}
export function district20(g,c){
 if(c==='G'){
  for(let j=0;j<12;j++){
   box(g,'metal:b8b5a8',-13.77+j*.756,6.67,10.94,.041,1.27,.144)
   box(g,j%2?'cloth:308cb4':'cloth:e6e0c2',-13.83+j*.737,3.44,11.32,.732,.092,.84).rotation.x=.24
  }
  for(let j=0;j<6;j++){
   const p=group(g,-11+j*1.07,0,11.27)
   box(p,'stone:b8c7bf',0,.342,0,.97,.66,.42)
   box(p,'metal:227286',0,.725,0,.94,.114,.4)
   for(let i=0;i<5;i++){
    ball(p,i%2?0x96a5a0:0xa9b9b5,-.35+i*.17,.79,.012,.068,.052,.154,7).rotation.y=.51
    ball(p,0x303839,-.312+i*.17,.827,.097,.011,.011,.011,5)
   }
  }
  label(g,'오늘 경매　새벽 04시',-8.1,3.02,11.34,3.6,.48,'#28425b')
 }
 if(c==='K'||c==='P')for(let i=0;i<32;i++){
  const x=i*2.7-42,h=1.5+2.8*(.5+.5*Math.sin(i*74))
  box(g,i%2?0x80776b:0x777c79,x,h/2-1.6,-47+4*Math.sin(i*.28),2.52,h,3)
  box(g,0x45505b,x,h-1.42,-47+4*Math.sin(i*.28),2.7,.26,3.4)
 }
 if(c==='H'){
  for(let d of [-1,1])for(let j=0;j<8;j++){
   box(g,steel,d*9,.09,21-j*6,.08,.12,6)
   box(g,steel,d*10.43,.09,21-j*6,.08,.12,6)
   for(let i=0;i<7;i++)box(g,0x4d4641,d*9.71,.043,23.6-j*6-i*.85,2.65,.068,.24)
  }
  label(g,'여수EXPO　｜　순천 방면　↑',0,3.71,9,5.67,.59,'#134478')
  for(let d of [-1,1])cyl(g,steel,d*2.39,4.48,9,.026,.026,1.04,6)
 }
 if(c==='J')for(let i=0;i<12;i++)box(g,steel,(i-5.5)*2.26,6.14,-22,.083,3.29,.084)
 if(c==='P')for(let i=0;i<15;i++){
  const z=14-i*1.75
  cyl(g,'lit:f3904d',-8.84,3.72+.29*Math.cos(i*.69),z,.133,.126,.29,10)
  beam(g,steel,[-8.84,3.72+.29*Math.cos(i*.69),z],[-8.84,3.72+.29*Math.cos((i+1)*.69),z-1.75],.012)
 }
 if(c==='L')for(let i=0;i<190;i++){
  const x=11*Math.sin(2.39996*i),z=20*Math.cos(7.27*i)
  ball(g,i%3?0xaa3035:0xc64a46,x,.029,z,.091,.017,.064,5).userData.walkSurface=true
 }
}
export function distress20(g,wide,half,bus,n){
 for(let d of [-1,1]){
  for(let j=0;j<9;j++){
   const z=half*.78*Math.sin(j*13.6+n)
   box(g,j%2?0x433d37:0x766356,d*wide*1.006,.36+.056*(j%4),z,.009,.022,.1+j*.03).rotation.x=j*.067
  }
  if(bus)continue
  for(let j=0;j<3;j++)box(g,'metal:655a4b',.58*d,.33+j*.05,half+.016,.37,.018,.018).rotation.z=d*(.11+j*.043)
 }
}
export function changes20(root,c){
 const door=group(root,gate20.x,0,gate20.z)
 label(door,'↗  '+annexName(c),0,1.75,0,2.36,.48,'#204358')
 const gear=group(root,-2.8,0,21.34)
 const lamps=group(root),rain=group(root)
 for(let d of [-1,1]){
  cyl(gear,steel,d*.28,1.44,0,.036,.04,2.88,8)
  box(gear,'lit:ffe999',d*.28,2.82,0,.46,.22,.14)
  for(let j=0;j<6;j++){
   const z=18-j*7
   box(lamps,'lit:ffe2aa',d*13.97,2.64,z,.38,.17,.39)
   box(lamps,'lit:e6ae6b',d*13.9,1.75,z,.096,1.63,.096)
  }
 }
 const aid=group(root,2.4,0,21.35)
 label(aid,'✚　의무실',0,1.35,0,1.42,.45,'#155441')
 const bench=group(root,-2.54,0,20.45)
 label(bench,'⚙  작업대',0,1.72,0,1.42,.45,'#735832')
 for(let i=0;i<56;i++)ball(rain,0x586463,12*Math.sin(i*37),.018,21*Math.cos(i*7),.12+.006*i,.007,.16+.009*i,8)
 for(const part of [door,gear,lamps,rain,aid,bench]){batch(part);prune(part)}
 return a=>{gear.visible=!!a.base20?.light;aid.visible=!!a.base20?.clinic;bench.visible=!!a.base20?.bench;lamps.visible=!!(a.gridCount||a.powered);rain.visible=a.shift===2}
}
