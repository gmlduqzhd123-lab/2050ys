import {harborBlock,nightStalls} from './waterline.js'
// Geometry studies from the Yeosu archive: 0517, 0693, 0962 and 0319.
// All distances are local game metres. The shoreline is compressed for play.
import {shrub} from './foliage.js'
import {T,box,group,beam,ball,cyl,label,mesh,shadow,pi,canvas} from './art.js'
const zinc='metal:919797',iron='metal:404747',birch='wood:956f4c',cream='wall:c4bfad'
function drain(g,x,z,l){
 box(g,iron,x,.033,z,.19,.026,l)
 for(let i=0;i<l*6;i++)box(g,0x777973,x,.05,z-l*.5+i/6,.18,.022,.035)
}
function sill(g,x,y,z,w){
 box(g,0x202f32,x,y,z,w,1.27,.071)
 for(let i of [-1,1]){
  box(g,i===1&&x<0?'lit:976e49':0x34414a,x+i*w*.235,y,z+.041,w*.437,1.18,.03)
  box(g,zinc,x+i*w*.493,y,z+.087,.042,1.28,.062)
 }
 box(g,zinc,x,y+.21,z+.08,w,.045,.04)
 box(g,zinc,x,y-.677,z+.077,w+.14,.114,.22)
}
function upper(g,x,y,z,w,seed){
 const floors=1+seed%2
 for(let i=0;i<floors;i++){
  let h=y+i*2.83
  box(g,seed%3===1?'brick:ad8b75':cream,x,h+1.415,z-1.87,w,2.83,3.74,0,2)
  for(let d of [-1,1])sill(g,x+w*.226*d,h+1.36,z+.027,w*.342)
  box(g,zinc,x,h+2.8,z+.06,w+.23,.11,.42)
  cyl(g,'rust:a89f87',x+w*.449,h+1.42,z+.14,.057,.057,2.86,6)
  for(const a of [-.086,.086])box(g,0x898475,x+w*.36+a,h+2.39,z+.021,.085,.76,.026)
 }
 const roof=y+2.83*floors
 box(g,'roof:59635f',x,roof,z-1.78,w+.23,.22,4.15,0,3)
 box(g,cream,x+w*.235,roof+.43,z-1.83,1.33,.92,1.66)
 box(g,0xb7b9ac,x-w*.22,y+.59,z+.254,1.02,.54,.42)
 for(let j=-3;j<=3;j++)box(g,iron,x-w*.22,y+.59+.057*j,z+.477,.83,.017,.022)
 beam(g,iron,[x-.34,roof,z-1.65],[x-.34,roof+2.05,z-1.65],.019)
 for(let j=0;j<4;j++)beam(g,zinc,[x-.74,roof+1.5+j*.104,z-1.65],[x+.06,roof+1.5+j*.104,z-1.65],.011)
}
function festoon(g,x1,z1,x2,z2,height,sag,lights){
 const p=i=>[x1+(x2-x1)*i/14,height-sag*Math.sin(i*pi/14),z1+(z2-z1)*i/14]
 for(let j=0;j<14;j++){
  beam(g,0x211f1b,p(j),p(j+1),.012,4)
  if(lights&&j%2){const [x,y,z]=p(j);cyl(g,iron,x,y-.05,z,.028,.035,.105,6);ball(g,'lit:ffc778',x,y-.14,z,.059,.073,.059,6)}
 }
}
let screen
function screenSheet(){
 if(screen)return screen
 const film=canvas(384,384,(c,w,h)=>{
  const gr=c.createLinearGradient(0,0,w,36)
  for(let i=0;i<=32;i++)gr.addColorStop(i/32,'rgba(230,205,164,'+(.16+.22*Math.sin(i*1.74)**2)+')')
  c.fillStyle=gr;c.fillRect(0,0,w,h)
  for(let j=1;j<580;j++){
   let x=j*177.87%w,y=j*j*17.16%h
   c.fillStyle='#ffedd378';c.fillRect(x,y,1+j%2,2+j%4)
  }
 })
 return screen=new T.MeshStandardMaterial({map:film,transparent:true,side:T.DoubleSide,roughness:.41,depthWrite:false})
}
function counter(g,x,z,dir,i){
 const p=group(g,x,0,z);p.rotation.y=dir
 const cloth=i%4===1?'cloth:9f3626':'cloth:cd5032'
 for(let d of [-1,1]){
  box(p,cloth,0,2.89,d*.72,3.05,.061,1.57,0,2.4).rotation.x=.38*d
  box(p,cloth,0,2.53,d*1.42,3.06,.287,.05)
  beam(p,zinc,[1.45*d,.06,1.33],[1.45*d,2.62,1.33],.028)
  box(p,zinc,0,2.31,d*1.3,2.98,.043,.044)
  box(p,'lit:ffd9a4',0,2.27,d*1.27,1.77,.044,.07)
 }
 box(p,'cloth:6c2f27',0,1.18,-1.38,3,2.54,.055)
 box(p,iron,0,.46,-.37,2.76,.93,1.14)
 box(p,'metal:bcb8a2',0,.955,-.34,2.87,.063,1.28)
 for(let n=0;n<6;n++){
  const u=-1+n*.383
  cyl(p,n%2?0xd8cab2:0x77847b,u,1.057,.11,.152,.09,.146,9)
  cyl(p,n%2?0x865533:0xa57649,u,1.134,.11,.141,.14,.008,9)
  cyl(p,n%2?0x626437:0x27534c,u,1.12,-.61,.044,.05,.28,7)
  cyl(p,0x42634e,u,1.287,-.61,.018,.018,.079,7)
 }
 for(let j=0;j<3;j++){
  const a=j*.842-1.18+(i%3)*.083
  mesh(p,new T.PlaneGeometry(.55,2.03),screenSheet(),a,1.28,1.318).rotation.y=Math.sin(i*5+j)*.25
  box(p,cloth,a,2.24,1.345,.52,.126,.038)
 }
 for(let j=0;j<2;j++){
  cyl(p,0x933c2c,j*.797-.37,.42,.72,.21,.194,.065,10)
  cyl(p,0x74332b,j*.797-.37,.215,.72,.12,.18,.4,7)
 }
 shadow(p,0,.04,0,4.2,3.5)
}
import {districtLife,streetLife} from './streets11.js'
export function fieldLanes(g,c,tree){
 districtLife(g,c)
 nightStalls(g,c)
 if(c==='G'||c==='P'||c==='H'){
  for(const d of [-1,1])upper(g,d*9,3.58,3.22,4.21,c==='G'?2:2+d)
  for(let i=-2;i<=2;i++)if(c!=='G'||i!==0)upper(g,i*4.93,3.86,-6.42,4.94,(i+4)%4)
  for(let j=0;j<3;j++)festoon(g,-10,-3+j*.12,10,-3.84,5.8+j*.29,1.07+j*.27,false)
 }
 if(c==='P'){
  for(let i=0;i<3;i++)for(let d of [-1,1])counter(g,d*5.12,9.6-i*3.08,-d*pi/2,i+(d===1?2:0))
  for(let z of [5.44,8.41,10.88])festoon(g,-4.6,z,4.6,z,3.53,.69,true)
  for(let d of [-1,1])drain(g,d*3.42,7.79,7.43)
  label(g,'낭만포차   ·   해안 통로',0,3.31,10.91,2.73,.48,'#7d3021')
 }
 if(c==='G'){
  for(let d of [-1,1]){
   drain(g,d*1.77+.09,3.65,10.21)
   for(let j=0;j<4;j++){
    if(j===0)continue
    const p=group(g,d*(1.7+j*2.66),0,-3.96)
    box(p,'metal:728883',0,.47,0,2.49,.94,1.42)
    for(let i=0;i<6;i++){
     const q=group(p,i%3*.78-.78,.98,Math.floor(i/3)*.61-.3)
     box(q,0xc0cbc4,0,.015,0,.73,.15,.56)
     box(q,0x356073,0,.103,0,.66,.052,.49)
     for(let m=0;m<3;m++)ball(q,m===2?0x969889:0x758789,.024,.143,m*.13-.12,.19,.055,.066,6).rotation.y=(m-1)*.19
    }
    cyl(p,iron,0,2.77,0,.013,.013,1.37)
    cyl(p,0xc9b497,0,2.09,0,.073,.231,.16,10)
    cyl(p,'lit:fff2ca',0,2,0,.198,.2,.033,9)
   }
  }
  for(let i=0;i<10;i++)box(g,0xd0a747,-5.33,.06,8.91-i*.65,.78,.015,.061)
 }
 if(c==='L'){
  for(let i=0;i<14;i++){
   const d=i%2?1:-1,x=d*(10.74+.39*Math.sin(i)),z=11-i
   if(z>0&&z<5)continue
   tree(g,x,z,4.1+.86*Math.sin(i))
   for(let j=0;j<8;j++){
    let a=j*2.4
    if(j%2===0)shrub(g,x+.84*Math.sin(a),.62+.24*Math.sin(j),z+Math.cos(a),.67,i+j)
    ball(g,0xb33b41,x+1.32*Math.sin(a),.91+.46*Math.sin(j),z+1.23*Math.cos(a),.071,.065,.071,6)
   }
  }
 }
 if(c==='J')for(const d of [-1,1]){
  box(g,iron,d*7,6.28,2.1,3.87,.17,6.21)
  for(let i=0;i<7;i++)box(g,zinc,d*7,6.093,4.9-i*.91,3.87,.126,.103)
  label(g,d<0?'돌산 방면':'자산 방면',d*6.73,5.55,5.19,2.12,.57,'#164546')
 }
}
export function coastalLanes(g,k){
 harborBlock(g,k)
 streetLife(g,k)
 if(k==='D'){
  for(const x of [-11.75,-7.48]){
   for(let j=0;j<5;j++)box(g,birch,x,.516,10.81+j*.135,3.64,.091,.12)
   for(let d of [-1,1])box(g,iron,x+d*1.45,.333,11.06,.108,.44,.58)
   for(let i=0;i<9;i++)shrub(g,x-1.61+i*.41,.78+.08*Math.cos(i),11.87+.24*Math.sin(i*5),.41,i)
  }
  for(let n=0;n<3;n++)upper(g,-12.42+4.19*n,3.38,-8.17,4.2,n)
  for(let j=0;j<3;j++)festoon(g,-13,-5.6,9.53,-5.97,5.64+.16*j,.72+.17*j,false)
 }
 if(k==='C'){
  for(let j=0;j<16;j++){
   const z=-1-j*.36,y=j*.172
   box(g,iron,9.75,y+.03,z,.131,.034,.361)
   for(let q=0;q<3;q++)box(g,0xa09b86,9.75,y+.053,z+q*.104-.11,.11,.012,.024)
   for(let q=0;q<7;q++)box(g,q%2?0xcc733c:0xa08668,8.15+(j*.21+q*.39)%1.46,y+.052,z+.158,.059,.006,.044)
  }
  for(let j=0;j<3;j++)festoon(g,-8,-4.96,10,-5,6.46+.18*j,1.05+j*.21,false)
  box(g,'roof:758781',10.04,4.85,-3.96,.54,.14,6.56)
  for(let i=0;i<9;i++){
   const y=1.73+i*.28
   beam(g,zinc,[9.88,y,-1.48],[9.88,y+.12,-1.72],.024)
  }
 }
 if(k==='F'){
  const p=group(g,0,0,-4)
  for(let d of [-1,1]){
   box(p,'metal:902621',d*1.87,8.55,0,1.59,.14,1.36)
   for(let i=-2;i<=2;i++)cyl(p,0x7e2520,d*2.61,9.05,i*.327,.022,.022,.95,6)
   for(let h of [8.91,9.54])box(p,0x932c23,d*2.61,h,0,.047,.052,1.34)
   for(let j=0;j<5;j++){
    if(d<0&&j<3)continue
    const rail=group(g,d*2.84,0,2.49+j*1.17)
    cyl(rail,zinc,0,.56,0,.04,.06,1.09,8)
    for(let h of [.34,.68,1.08])box(rail,zinc,0,h,.58,.048,.049,1.19)
    beam(rail,zinc,[0,.28,0],[0,.92,1.17],.019)
    beam(rail,zinc,[0,.92,0],[0,.28,1.17],.019)
   }
  }
  for(let j=0;j<24;j++){
   let x=11+j*2.96,z=-61-(j%3)*7,h=6+j*.37+4*Math.sin(j*.75)
   box(g,'rock:666956',x,h*.31-3,z,11,h*.65+5,10,0,3)
   upper(g,x,h*.635-1,z+5,5.83,j%4)
  }
 }
}
export function furnishings(g,u){
 const market=u==='G1'||u==='G2',kitchen=u==='P1'||u==='D0'
 if(!market&&!kitchen)return
 const p=group(g,2.94,0,-3.92)
 box(p,market?'metal:a4bcc0':'metal:aaa597',0,1.21,0,1.37,2.42,.92)
 for(let i of [-1,1]){
  box(p,iron,i*.287,1.33,.473,.548,1.71,.037)
  box(p,market?0x415e64:0x4e5442,i*.287,1.33,.498,.476,1.62,.018)
  for(let j=0;j<5;j++)box(p,zinc,i*.287,.6+j*.31,.524,.454,.029,.048)
 }
 box(p,'lit:ffda95',0,2.29,.47,1.17,.066,.052)
 for(let i=0;i<3;i++)box(g,iron,-1.13+i*.108,3.23,0,.041,.056,9.7)
 if(kitchen){
  box(g,'metal:4c5757',-3,2.38,-3.78,2.56,.43,1.12)
  for(let j=0;j<9;j++)box(g,zinc,-4+j*.25,2.18,-3.23,.139,.04,.71)
  label(g,'후문　↗',.27,2.45,-4.685,1.28,.34,'#205a4a')
 }
}
