import {detours} from './sideways.js'
import {group,box,ball,cyl,beam,label,shadow,flare,rand,pi} from './art.js'
import {interiors as venues,layouts as furnishings} from './city.js'
const wood='wood:a27552',dark='wood:514338',steel='metal:676e6b',white=0xebe5cf,lit='lit:ffda91'
const goods=[0xb5995e,0x435744,0x98352e,0x244d58,0xb9b29e,0xd38639]
function bottles(g,y,z,n=13){
 for(let i=0;i<n;i++){
  let x=(i-n/2)*.142,h=.18+rand()*.09,c=goods[(i+Math.round(y*10))%goods.length]
  if(rand()<.23)continue
  if(i%4===1)box(g,c,x,y+.14,z,.128,.28,.18)
  else{
   cyl(g,c,x,y+h/2,z,.05,.063,h,7);cyl(g,c,x,y+h+.026,z,.022,.042,.067,7)
   cyl(g,white,x,y+.116,z,.061,.063,.078,7)
  }
 }
}
function table(g,h=.78){
 box(g,wood,0,h,0,2.3,.1,1.03,.03)
 for(let d of [-1,1])for(let k of [-1,1])box(g,dark,d*.98,h/2,k*.39,.088,h,.091)
}
function furnishing(g,type,u){
 shadow(g,0,.015,0,3.46,2.22)
 if(type==='stock'){
  box(g,steel,0,1.03,-.35,2.32,2.06,.085)
  for(let d of [-1,1])box(g,steel,d*1.12,1,0,.08,2,.7)
  for(let i=0;i<5;i++){
   box(g,white,0,.13+i*.4,0,2.26,.06,.78)
   bottles(g,.16+i*.4,0)
   for(let j of [-.8,0,.8])box(g,0xffb224,j,.12+i*.4,.4,.19,.062,.02)
  }
  box(g,lit,0,2.12,.38,2.32,.079,.1)
  label(g,u==='A'?'음료　·　생수':u==='P3'?'음료　·　간편식':u==='G3'?'경매　/　출하 대기':u==='K3'?'소모품 보관':'해상 구호 물품',0,2.32,.33,2.31,.39,venues[u][3]);return
 }
 if(type==='bed'){
  box(g,dark,0,.23,0,2.31,.44,2.14,.079);box(g,'cloth:d4c7af',0,.49,0,2.3,.26,2.15,.085)
  box(g,'cloth:624a3c',0,.64,.32,2.3,.19,1.45,.084)
  for(let d of [-1,1])box(g,'cloth:f2e8d5',d*.55,.7,-.73,.88,.25,.47,.11).rotation.y=.09*d
  box(g,wood,0,.69,-1.09,2.38,1.38,.084);return
 }
 table(g)
 if(type==='catch'){
  for(let d of [-1,1]){
   box(g,0x0b7184,d*.54,.945,0,1.04,.24,.96,.044)
   box(g,0xbdd5d4,d*.54,1.069,0,.95,.028,.86)
   for(let i=-2;i<=2;i++){
    let fish=group(g,d*.54+i*.176,1.135,rand()*.14-.066)
    fish.rotation.y=-.15+rand()*.3
    ball(fish,0x53676b,0,0,0,.088,.075,.298);ball(fish,0xc7cac0,.021,-.028,0,.085,.06,.28)
    ball(fish,0x454e4c,0,.004,-.29,.108,.02,.083);ball(fish,0x101a1f,.043,.024,.224,.014,.014,.014)
   }
  }
  label(g,'금일 입하　│　참돔　고등어',0,.77,.526,1.85,.31,'#27536b')
 }else if(type==='coffee'){
  box(g,steel,0,1.21,-.11,1,.77,.55,.054)
  box(g,0x261e1b,0,1.1,.17,.9,.42,.155)
  for(let d of [-1,1]){
   cyl(g,white,d*.24,.944,.332,.1,.07,.19);cyl(g,steel,d*.24,1.27,.31,.046,.028,.16)
   for(let j=0;j<6;j++)cyl(g,0xd8c5ac,d*.81,.92+j*.069,.1,.124,.079,.16)
  }
  label(g,'핸드 드립　│　오늘의 커피',0,2.23,-.48,2,.51,'#392a21')
 }else if(type==='seat'||type==='dine'){
  for(let d of [-1,1]){
   box(g,dark,0,.45,d*.77,1.89,.084,.38)
   for(let k of [-1,1])box(g,dark,k*.74,.22,d*.77,.084,.44,.084)
   cyl(g,white,d*.55,.93,0,.09,.074,.19);cyl(g,0x35261d,d*.55,1.026,0,.08,.08,.005)
   if(type==='dine'){
    cyl(g,white,d*.21,.89,.12,.19,.144,.116)
    cyl(g,0x95341f,d*.21,.95,.12,.171,.15,.021)
    cyl(g,0x22623c,d*.91,1,.03,.057,.061,.31);cyl(g,0x20603a,d*.91,1.185,.03,.019,.048,.084);cyl(g,white,d*.91,1,.03,.061,.062,.099)
   }
  }
 }else if(type==='desk'){
  box(g,0x1c2223,0,1.38,-.16,1.03,.64,.085,.024);box(g,steel,0,1,-.18,.15,.4,.094)
  label(g,u==='F'?'VHF　16　│　20 : 40':'객실 예약 현황',0,1.37,-.115,.966,.269,'#16404d')
  box(g,steel,0,.865,.29,.79,.059,.29)
  for(let i=0;i<8;i++)box(g,goods[i%5],-.84,.86+.042*i,-.09,.42,.042,.32).rotation.y=i*.082
 }else if(type==='tower'){
  cyl(g,0xa53425,0,1.54,0,.19,.38,1.42,16)
  for(let y of [2.18,2.49])cyl(g,0x763125,0,y,0,.36,.36,.081)
  cyl(g,lit,0,2.34,0,.134,.134,.26);flare(g,0,2.34,.14,.81)
 }else if(type==='model'){
  ball(g,dark,0,1.09,0,.96,.241,.343)
  for(let d of [-1,1]){
   cyl(g,wood,d*.39,1.76,0,.017,.033,1.42)
   for(let i=0;i<3;i++)box(g,'cloth:e2ceb5',d*.39,1.5+i*.336,0,.68-i*.083,.31,.04).rotation.y=d*.25
   beam(g,dark,[d*.39,2.46,0],[d*.98,1.14,0],.009)
  }
 }
}
export function detailRoom(g,u){
 const [name,item,,color]=venues[u]
 for(let [type,x,z] of furnishings[u])furnishing(group(g,x,0,z),type,u)
 for(let d of [-1,1]){
  box(g,dark,d*2.81,.43,-4.675,3.89,.85,.079)
  box(g,dark,d*2.81,2.96,-4.65,3.89,.126,.145)
  box(g,wood,d*.94,1.32,-4.527,.122,2.64,.21)
  box(g,steel,d*2.44,3.33,0,.075,.135,9.5)
  for(let z of [-2.33,1.14]){
   cyl(g,steel,d*2.46,3.12,z,.017,.02,.73)
   cyl(g,0x493831,d*2.46,2.74,z,.082,.36,.25)
   cyl(g,lit,d*2.46,2.611,z,.313,.32,.023)
   flare(g,d*2.46,2.56,z,.95)
  }
  const x=d*2.73
  box(g,dark,x,2.08,-4.587,2.8,1.52,.066)
  box(g,['B','C','E'].includes(u)?'dolsan:ffffff':'quay:ffffff',x,2.08,-4.54,2.68,1.41,.029)
 }
 if(u==='B'||u==='C'){
  for(let i=-4;i<=4;i++)box(g,wood,-4.66,1.79,i*1.08,.14,3.57,.077)
  for(let y of [.29,.96,2.25])box(g,wood,-4.59,y,0,.144,.065,9.47)
 }else if(u==='M'||u==='A'){
  for(let j=-3;j<=3;j++){
   box(g,steel,0,3.385,j*1.37,9.42,.133,.13)
   box(g,'lit:d1ebef',0,3.291,j*1.37,2.21,.066,.107)
  }
 }
 if(u==='F'||u==='E'){
  for(let i=-1;i<2;i++){
   box(g,dark,-4.64,1.77,i*2.74,.16,1.87,2.23)
   box(g,['quay:ffffff','plaza:ffffff','dolsan:ffffff'][i+1],-4.55,1.77,i*2.74,.056,1.69,2.12)
  }
 }
 box(g,0x263032,0,1.21,-4.59,1.81,2.42,.118)
 if(u==='F'){
  for(let x of [-.46,0,.46])for(let j=0;j<6;j++)box(g,(j%2?'lit:c09c55':steel),x,.54+j*.244,-4.49,.31,.095,.12)
 }else box(g,wood,0,1.17,-4.5,1.62,2.34,.063)
 if(!detours[u])label(g,name,0,2.68,-4.31,2.76,.595,color)
 if(!detours[u])label(g,u==='A'?'수산시장　→':u==='M'?'광장 편의점　→':u==='F'?'등대 신호기':'기록 열람',0,1.68,-4.36,1.51,.34,color)
 label(g,item,0,.797,.584,1.24,.25,color)
 box(g,0x273a3d,.63,1.004,.15,.42,.093,.26,.012).rotation.y=-.39
 box(g,'lit:e5c998',.63,1.053,.15,.32,.005,.181).rotation.y=-.39
 shadow(g,0,.014,0,3.8,2.26)
}
export function swingDoor(g){
 const pivot=group(g,-.79,0,4.56)
 box(pivot,wood,.78,1.22,0,1.56,2.44,.15)
 box(pivot,0x344448,.78,1.66,-.081,1.24,1.05,.024)
 box(pivot,steel,1.37,1.01,-.131,.052,.346,.067)
 label(pivot,'←　출구',.78,1.61,-.107,1.11,.32,'#21564b','#eef9e3',pi)
 return pivot
}

// A door stays at the navigation anchor even when the building type changes.
export function facade(g,u){
 const c=Number.parseInt(venues[u][3].slice(1),16)
 const hotel=u==='B',loft=u==='C'||hotel,port=u==='F'
 for(let d of [-1,1]){
  const x=d*1.72
  box(g,c,x,1.35,.074,1.2,1.52,.1)
  box(g,0x2a3d45,x,1.35,.14,1.09,1.36,.045)
  for(let h of [.93,1.69])box(g,steel,x,h,.184,1.113,.044,.06)
  for(let j=0;j<4;j++)box(g,j%2?c:0xb3ac91,x-.46+j*.306,1.13+j*.041,.185,.212,.335+j*.074,.019)
  if(loft){
   box(g,'brick:a28774',x*.71,4.51,-1.24,2.412,2.79,2.88,0,2)
   box(g,0x2e3f49,x*.73,4.55,.23,1.88,1.56,.075)
   for(let j=-2;j<=2;j++)box(g,hotel?wood:steel,x*.73+.414*j,4.53,.286,.04,1.57,.05)
   box(g,wood,x*.73,4.66,.28,1.93,.073,.064)
   box(g,white,x*.73,3.71,.36,2.04,.112,.37)
  }
 }
 if(loft)box(g,'roof:484846',0,5.97,-1,5.44,.22,3.91)
 if(port){
  cyl(g,steel,1.69,4.37,-1,.023,.046,2.71)
  for(let j=0;j<3;j++)box(g,steel,1.69,5.05+.24*j,-1,.95-.21*j,.04,.041)
  cyl(g,'lit:ff5922',-1.54,3.24,-.27,.105,.122,.247)
 }
 if('ACD'.includes(u)){
  for(let i=-8;i<=8;i++){
   const cloth=i%3?c:0xdfd2b4
   box(g,cloth,i*.3,2.747,.56,.301,.068,1.21).rotation.x=.29
   box(g,cloth,i*.3,2.456,1.12,.3,.25,.072)
  }
 }
 if(u==='E'){
  for(let i=-2;i<=2;i++)box(g,0x829497,i,2.85,.14,.95,.36,.19)
 }
 label(g,venues[u][0],0,2.177,.294,1.98,.42,venues[u][3])
}
