import {group,box,cyl,beam,ball,shadow,label,pi} from './art.js'
import {shrub} from './foliage.js'
import {furniture,posts} from './errands.js'

const iron='metal:607378',trim='metal:bfc5bc',warm='lit:ffcc82',blue='lit:9ee2df',mortar='wall:c6c0a9'
function stool(p,x,z,c=0x9e4834){
 cyl(p,c,x,.408,z,.209,.192,.068)
 for(let i=0;i<4;i++){
  const a=i*pi/2,d=Math.cos(a),e=Math.sin(a)
  beam(p,c,[x+.19*d,.02,z+.19*e],[x+.124*d,.38,z+.124*e],.028)
 }
}
function tank(g,x,z,w,d,h){
 const p=group(g,x,0,z)
 box(p,'metal:526f71',0,h*.24,0,w,h*.48,d)
 box(p,0x326671,0,h*.74,0,w-.04,h*.47,d-.02)
 for(const y of [h*.5,h])box(p,trim,0,y,0,w+.04,.04,d+.042)
 for(const k of [-1,1])for(const e of [-1,1])box(p,trim,k*(w/2-.023),.74*h,e*d/2,.046,.55*h,.047)
 for(let j=0;j<8;j++){
  const t=(j/8-.45)*w
  ball(p,j%2?0x638e87:0x52757b,t,h*(.7+.11*Math.sin(j*4)),d/2,.089,.027,.012,6)
  ball(p,0x93b5ae,t*.76,.92*h,d/2,.013,.018,.012,5)
 }
 box(p,blue,0,h-.04,d/2+.02,w-.072,.029,.018)
 for(let j=0;j<4;j++)box(p,iron,-.26*w,.097+.042*j,d/2+.003,w*.33,.022,.012)
}
function canopy(p,w){
 for(let d of [-1,1]){
  box(p,'cloth:b53a25',0,2.72,d*.63,w,.085,1.41).rotation.x=d*.352
  box(p,'cloth:8e3324',0,2.355,d*1.28,w,.307,.047)
  for(let i of [-1,1])cyl(p,iron,i*w*.473,1.21,d*1.19,.026,.033,2.47,7)
 }
 for(let x=-w*.37;x<w*.47;x+=.69){
  cyl(p,'lit:efb159',x,2.047,1.183,.107,.124,.243,8)
  cyl(p,iron,x,2.19,1.183,.083,.079,.049,8)
 }
 box(p,'wood:865042',0,.923,.375,w*.92,.11,.68)
 box(p,'wood:4e4339',0,.451,.313,w*.897,.89,.59)
 for(let i=0;i<9;i++)cyl(p,i%3===0?0x35775b:0xc2bcad,(i-4)*.176,1.098,.34,.039,.052,.227,7)
}
export function fieldScenery(g,c,tree){
 for(const [x,z,w,d] of furniture[c]){
  const p=group(g,x,0,z)
  if(c==='G'){
   if(w>2)tank(p,0,0,w,d,1.04)
   else for(let j=0;j<3;j++){
    let b=group(p,0,.173+j*.325,0);b.rotation.y=.052*Math.sin(j*7)
    box(b,j===1?0x447681:0xa16b32,0,0,0,w,.312,d)
    for(let i=-2;i<=2;i++)box(b,0x323d39,i*.19,.042,d*.505,.135,.058,.016)
    box(b,trim,0,.16,0,w+.054,.025,d+.052)
   }
  }
  if(c==='H'){
   for(let i=-1;i<=1;i++){
    let a=group(p,i*.696,0,0)
    box(a,0x29516b,0,.426,0,.62,.079,.49,.037)
    box(a,0x416377,0,.68,-.23,.57,.58,.065,.028).rotation.x=-.17
    box(a,trim,0,.219,0,.089,.416,.29)
   }
   box(p,iron,0,.042,0,w,.078,d)
  }
  if(c==='P'){
   if(w>2){
    cyl(p,0x345e72,0,.762,0,.557,.552,.061)
    cyl(p,iron,0,.38,0,.061,.08,.76)
    for(let e of [-1,1])stool(p,e*.79,0)
    for(let k=0;k<4;k++)cyl(p,k===3?0x2a683c:0xc3c3af,Math.sin(k*2)*.27,.834,Math.cos(k*2)*.27,.124,.067,.092)
   }else tank(p,0,0,w,d,.81)
  }
  if(c==='L'){
   cyl(p,'rock:807667',0,.21,0,w*.45,w*.49,.42,10)
   tree(p,0,0,4.6+.49*Math.cos(z))
   for(let j=0;j<11;j++){
    const a=j*2.398,b=Math.cos(a),v=Math.sin(a)
    for(let m=0;m<3;m++)ball(p,m===1?0xa33b37:0xb8453b,b*.67+.081*m,.799+.057*Math.sin(j*m),v*.61,.044,.043,.042,6)
    shrub(p,b*.64,.47,v*.56,.433,j)
   }
  }
  if(c==='K'){
   box(p,'stone:989288',0,.27,0,w,.54,d)
   for(let i=-1;i<=1;i++)cyl(p,trim,i*w*.44,.811,0,.039,.04,.57)
   box(p,trim,0,1.12,0,w,.056,.066)
   for(let j=0;j<5;j++)box(p,j%2?iron:0xcf9b37,j*.48-.96,.31,.226,.46,.14,.013)
  }
  shadow(p,0,.063,0,w*1.96,d*2.8)
 }
 if(c==='P'){
  for(const [i,p] of posts(c).entries()){
   const stall=group(g,p.x,0,p.z-.76)
   for(const d of [-1,1]){
    box(stall,'cloth:b64632',0,2.71,d*.564,2.74,.081,1.29).rotation.x=d*.31
    box(stall,'cloth:9f3829',0,2.45,d*1.17,2.73,.191,.043)
    cyl(stall,iron,d*1.32,1.22,1.16,.022,.031,2.43)
    cyl(stall,'lit:f2a763',d*1.086,2.172,1.11,.089,.11,.259)
   }
  }
 }
 if(c==='G')for(let x of [-6,0,6]){
  if(!x)continue
  box(g,iron,x,3.9,-1.18,6.08,.23,.24)
  box(g,'roof:506a72',x,4.12,-2.4,6.06,.18,4.91,0,2.5).rotation.x=.09
  for(let j=-1;j<=1;j++)box(g,blue,x+j*1.83,3.71,-1.18,1.107,.057,.127)
 }
 if(c==='J')for(let d of [-1,1]){
  beam(g,iron,[d*7.2,.02,-2.69],[d*7.2,7.4,-2.69],.096)
  beam(g,iron,[d*7.2,7.63,-2.69],[d*7.2,7.63,4.1],.028)
  for(let j=0;j<7;j++)box(g,j%2?iron:0xf0be4a,d*5.26+j*.318-.95,.058,-1.45,.306,.054,.22)
 }
 if(c==='L')for(let j=0;j<23;j++){
  const a=j*.15
  box(g,'wood:926c46',-5.4*Math.cos(a),.027,4.24-4.69*Math.sin(a),1.31,.032,.539).rotation.y=-a
 }
 if(c==='H'){
  for(let x of [-6.2,-2.3,2.3,6.2]){
   box(g,iron,x,1.27,-2.56,.078,2.54,.073)
   box(g,0x123144,x,2.37,-2.54,2.46,.52,.088)
   label(g,x<0?'←  전라선  승강장':'출구   ↗   유실물',x,2.37,-2.485,2.32,.43,'#26466a','#d7e8ef')
  }
  for(let i=0;i<16;i++)box(g,'stone:ce9f3c',-6.75+.87*i,.029,5.17,.796,.044,.37)
  for(let x of [-4,4]){
   box(g,iron,x,3.41,-2.7,.23,6.8,.25)
   box(g,'metal:555957',x,4.18,-2.68,8.11,.19,4.22)
   box(g,blue,x,4.017,-.77,6.37,.054,.073)
  }
 }
}
// Local photo references 0515–0517, 0319, 0409, 0414 and 0690, from the Yeosu collection.
export function coastDetail(g,k){
 if(k==='D'){
  for(let i=-3;i<=3;i++){
   const x=i*3.7,z=13.18
   const p=group(g,x,0,z)
   for(const sign of [-1,1])cyl(p,trim,sign*1.85,.568,0,.045,.062,1.09)
   box(p,'metal:997498',0,1.126,0,3.72,.07,.09)
   for(let j=-8;j<=8;j++)box(p,trim,j*.206,.59,0,.024,.89,.027)
   for(let j=-5;j<=5;j++){
    const a=j*.336,b=a+.337
    beam(p,'metal:54819d',[a,.43+.17*a*a,.07],[b,.43+.17*b*b,.07],.042)
   }
   for(let j=0;j<3;j++){
    box(p,j===1?'lit:fff3da':mortar,-1.79,.22+j*.408,.039,.437,.392,.407)
    box(p,trim,-1.79,.416+j*.408,.039,.469,.026,.439)
   }
  }
  for(let j=0;j<3;j++){
   box(g,'stone:59504b',-9.6,.084+j*.158,10.49+j*.48,7.7,.168+j*.316,.49)
   box(g,0xe8b336,-9.6,.173+j*.316,10.26+j*.48,7.68,.028,.044)
  }
  for(let x of [-13.2,-9.71,-6.22])canopy(group(g,x,0,-9.42),3.47)
  for(let j=0;j<6;j++){
   const p=group(g,7.6+(j-2.5)*.702,0,-4.868)
   box(p,'metal:7e9295',0,4.49,0,.691,1.064,.098)
   box(p,j%3?0x46595e:0x957759,0,4.49,.056,.612,.997,.034)
   for(let a=-2;a<3;a++)box(p,iron,0,4.48+.181*a,.092,.62,.015,.023)
  }
  tank(g,6.6,-4.19,1.96,.514,.989)
  for(let x of [5.31,9.8])beam(g,'rust:c8b896',[x,.24,-4.61],[x,5.64,-4.61],.054)
 }
 if(k==='C'){
  const p=group(g,-1.8,0,-4.31)
  for(let j=0;j<4;j++){
   const x=-4.1+2.26*j,h=1.46+.42*Math.cos(j*3)
   for(let a=0;a<15;a++){
    const o=a*2*pi/15
    ball(p,j%2?0xe9b44b:0xe2c47d,x+.41*Math.sin(o),h+.41*Math.cos(o),.042,.11,.23,.03,6).rotation.z=-o
   }
   ball(p,0x724c31,x,h,.095,.235,.21,.045)
   beam(p,0x637b55,[x,.009,.026],[x,h,.032],.036)
  }
 }
 if(k==='F'){
  const p=group(g,0,0,-4)
  for(let i=0;i<8;i++){
   const a=group(p);a.rotation.y=(i+.5)*pi/4
   for(let j=1;j<7;j++){
    const y=.84+j*1.29,z=2.228-y*.092
    box(a,'metal:922924',0,y,z,1.83-y*.076,.043,.036)
    for(let d of [-1,1])ball(a,0xbb6357,.32*d,y,z+.027,.018,.019,.021,5)
   }
  }
  for(let j=0;j<14;j++)box(p,trim,1.94-.053*j,.84+.322*j,.95,.28,.031,.035)
  for(let d of [-1,1])beam(p,iron,[2.03+d*.14,.51,.95],[1.29+d*.14,5.34,.95],.025)
  for(let j=0;j<16;j++){
   const a=j*pi/8
   cyl(p,0x952c24,Math.sin(a)*1.31,12.24,Math.cos(a)*1.31,.031,.03,1.86,6)
  }
 }
}
export function tideMarks(g,length,w){
 for(let i=0;i<length-2;i+=3.4){
  for(let d of [-1,1])box(g,i>length-16?warm:0x88a897,i+.48,.012,d*(w-.48),.948,.034,.061)
  if(i%17<3.4){
   box(g,'rust:706961',i+.23,.015,-1.8,.43,.035,.74)
   for(let j=-3;j<=3;j++)box(g,iron,i+.23+j*.045,.041,-1.8,.017,.022,.706)
  }
 }
}
