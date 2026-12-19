import {pane29,frontage29} from './harbor29.js'
import {T,group,mesh,box,beam,cyl,ball,label,flare,shadow} from './art.js'
import {counters27} from './blocks25.js'
const cold='lit:9bc7c6',hot='lit:ffca79',rim='metal:8c978d',dark=0x24343a
function crate(g,x,y,z,c){
 box(g,c,x,y,z,.54,.281,.367)
 for(const h of [-.09,0,.102])box(g,dark,x,y+h,z+.185,.454,.022,.012)
 for(const d of [-1,1])box(g,c,x+d*.149,y,z+.192,.026,.284,.018)
 box(g,0xeee3bd,x,y+.05,z+.204,.109,.066,.004)
}
function hanging(g,x,top,z,w,h,c,phase){
 const geo=new T.PlaneGeometry(w,h,8,7),p=geo.attributes.position
 for(let i=0;i<p.count;i++){
  const a=p.getX(i)/w,b=.5-p.getY(i)/h
  const crease=Math.sin(a*9.2+phase+.5*b)*(.042+.052*b)
  p.setXYZ(i,p.getX(i)+.026*Math.sin(phase)*b,p.getY(i)+.027*Math.sin(a*6+phase)*b*b,crease+.046*b*b)
 }
 geo.computeVertexNormals()
 mesh(g,geo,c,x,top-h*.5,z)
}
function scallop(g,x,y,z,d,colour){
 for(let k=-5;k<=5;k++){
  const t=x+k*.31
  const c=x>0?0xd7ceaa:k%2?colour:0x849080
  box(g,c,t,y,z,.313,.061,d).rotation.x=.213
  for(const a of [-1,1])box(g,x>0?0xb2a582:0xe3bd89,t+.096*a,y+.036,z,.038,.013,d).rotation.x=.213
  box(g,c,t,y-.185-d*.09,z+d*.487,.312,.269,.033)
  cyl(g,c,t,y-.317-d*.09,z+d*.488,.153,.153,.03,10).rotation.x=Math.PI/2
 }
}
export function fishHall27(g){
 // Two offset prep tables let the central path and the western escape stay open.
 for(const [i,[wx,z,w,h]] of counters27.entries()){
  const x=wx+56,d=Math.sign(x)
  box(g,'metal:53625e',x,.51,z,2*w,1.02,2*h)
  box(g,'metal:a4aca7',x,1.026,z,2*w+.028,.09,2*h+.046)
  for(const sign of [-1,1]){
   cyl(g,rim,x+sign*(w-.04),1.46,z-h*.71,.025,.026,2.86)
   for(const j of [0,1])crate(g,x+sign*.36,.191+j*.306,z+h-.155,i?0x257482:0x916032)
  }
  for(let k=0;k<8;k++){
   const xx=x+d*w*(1-(k+.5)*.25)
   const h2=1.42+.127*Math.sin(k*2.83)
   hanging(g,xx,2.78,z-.18,w*.26,h2,k%3?(i?'cloth:32605a':'cloth:983e29'):'cloth:c6af7c',k)
   box(g,0xd9b66d,xx,2.86-h2,z-.152,w*.227,.032,.021)
  }
  label(g,i?'선어 손질':'얼음 판매',x,2.47,z-.114,1.38,.393,i?'#194541':'#792b21')
  for(let n=-1;n<=1;n++){
   const tray=group(g,x+n*.472,1.091,z+.241)
   box(tray,0xc4cec3,0,0,0,.439,.062,.524)
   for(let r=-1;r<=1;r++){
    const tone=n===0?0x92736f:0x677d86
    ball(tray,tone,r*.122,.057,0,.056,.047,.176,8)
    ball(tray,dark,r*.122-.029,.083,.106,.009,.008,.009,5)
    ball(tray,0x485860,r*.122,.07,-.17,.055,.016,.051,5)
   }
  }
  shadow(g,x,.049,z,3.34,2.61)
 }
 for(const d of [-1,1]){
  // Side kiosks, shallow awnings, folded shutters and exposed masonry.
  const x=d*3.89
  box(g,'stone:c7bfa9',x,3.88,-12.38,2.12,7.8,.77)
  box(g,d<0?0x375a5d:0x474e53,x,1.46,-11.95,1.98,2.88,.31)
  for(let j=0;j<3;j++)box(g,j===1?0x45616a:0x263940,x+.61*(j-1),6.4,-11.93,.539,1.96,.18)
  box(g,0xbdb7a0,x,5.28,-11.81,2.12,.134,.44)
  label(g,d<0?'활어 직판':'여수 건어물',x,3.31,-11.66,2.23,.84,d<0?'#175996':'#174774','#ffe991')
  scallop(g,x+d*.61,2.74,-11.33,d>0?1.27:2.04,d>0?0x2e6a97:0x8a3b25)
  for(let i=0;i<6;i++)crate(g,x+d*(.52*(i%3)-.42),.169+.287*Math.floor(i/3),-11.881,i%2?0x476b79:0xd09949)
  for(let k=0;k<4;k++){
   const z=-13.36-k*3.02-.29*d
   const y=2.26+.17*Math.cos(d+k*1.64)
   const u=d*(2.14-.35*Math.cos(k+d))
   cyl(g,dark,u,(y+4.22)*.5,z,.011,.011,4.22-y)
   cyl(g,d===1?0x753620:0x235259,u,y,z,.081,.232,.168,12)
   ball(g,(k+d)%2?hot:cold,u,y-.116,z,.125,.085,.125,7)
   if(k%2)flare(g,u,y-.17,z,.86,d<0?0x99e4dc:0xffac5b)
  }
 }
 // Ventilation duct with flanges under the arch, not in the aiming corridor.
 cyl(g,rim,1.56,3.67,-19.25,.127,.127,14.61).rotation.x=Math.PI/2
 for(let i=0;i<9;i++)cyl(g,dark,1.56,3.67,-12.32-i*1.67,.144,.144,.073).rotation.x=Math.PI/2
 for(const z of [-16.6,-23.06]){
  box(g,dark,0,3.25,z,5.68,.073,.082)
  for(let i=-6;i<=6;i++){
   const h=Math.abs(i)<=1?1.177:.78+.324*Math.abs(Math.sin(i*1.71+z))
   hanging(g,i*.383,3.24,z,.382,h,(i+6)%3?'cloth:354d54':'cloth:995033',i)
   if(i===0)box(g,hot,.02,2.13,z+.109,.27,.028,.041)
  }
 }
}

export function upper27(g,x,h,i){
 frontage29(g,x,h,i)
 for(let j=0;j<8;j++){
  const wire=n=>[x+(n-4)*1.23,6.97-.513*Math.sin(n*.3927),-10.77]
  beam(g,0x1b2324,wire(j),wire(j+1),.017,4)
 }
 for(let j=0;j<4;j++)box(g,j%2?0x626258:0x827b68,x-4.09+j*.116,6.96-.118*j,-11.536,.105,.59+j*.236,.037)
 const tint=[0x557078,0x503f37,0x3c5652,0x58554a][i%4]
 const width=1.37+(i%3)*.38
 for(let n=-1;n<=1;n++){
  const u=x+n*3.1
  box(g,tint,u,5.32,-11.65,width+.16,1.87,.152)
  for(let k=-1;k<=1;k++){
   const pane=(i+n*3+k+7)%7
   pane29(g,u+k*width*.33,5.29,-11.527,width*.308,1.57,pane===0?2:pane===4?3:pane%2)
  }
  box(g,0xb2aca1,u,4.36,-11.535,width+.33,.146,.49)
  if((i+n)%3===0){
   box(g,0xb1b2a0,u+.16,4.86,-11.21,.924,.572,.477)
   cyl(g,0x454947,u+.341,4.86,-10.957,.225,.226,.064,12).rotation.x=Math.PI/2
   for(let j=-2;j<3;j++)box(g,0x7b8178,u+.34,4.86+j*.077,-10.91,.39,.014,.018)
  }
 }
 for(let n=-2;n<=2;n++)box(g,0x404949,x+4.16,4.9+n*.29,-11.43,.54,.033,.31)
 if(i%2)box(g,0x847869,x,h+.33,-13.1,9.68,.56,.22)
}
export function tent27(g,x,z){
 for(let j=-3;j<=3;j++){
  const u=x+j*.42
  const c=j%2?0xbd3926:0x952f25
  box(g,c,u,2.947,z-.66,.427,.061,1.79).rotation.x=.293
  box(g,c,u,2.551,z-1.49,.427,.346,.044)
 }
 for(const d of [-1,1]){
  cyl(g,0x973021,x+.995*d,2.157,z-1.21,.145,.145,.48)
  cyl(g,hot,x+.995*d,2.16,z-1.21,.147,.147,.162)
  for(let j=0;j<3;j++){
   const u=x+d*(.27+j*.197)
   cyl(g,j%2?0x225444:0x77807d,u,1.105,z-.173,.062,.067,.251,7)
   cyl(g,0x285341,u,1.263,z-.173,.034,.038,.114,7)
  }
 }
 label(g,x>0?'돌문어 삼합':'서대회 무침',x,2.555,z-1.524,1.93,.36,'#922b21','#fff5da',Math.PI)
}
