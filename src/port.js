import {textures,T,group,box,cyl,ball,mesh,label,shadow,beam,pi,canvas} from './art.js'
import {glaze} from './streets.js'
const steel=0x697274,ash=0x343a3b,bone='wall:e6dfce',wood='wood:90704d',red='metal:b94831',light='lit:ffc479'
const names={
 AD:['여수 돌게장','바다사진관','돌산 갓김치','종포 건어물','해양공원 다방','해풍 횟집','방파제 낚시','장어탕','여객선 매표소'],
 AB:['통제영 문구','진남로 여관','오래된 책방','시계 수리','중앙 약국'],
 DE:['하멜 커피','항구 식당','동백 슈퍼','오동도 꽃집','종포 수산']
}
export function shopName(id,i,side,otherwise){
 const a=names[id];return a?a[(i+(side===1?2:0))%a.length]:otherwise
}
function pot(g,x,y,z){
 cyl(g,'brick:aa603f',x,y+.145,z,.169,.123,.31,8)
 for(let i=0;i<8;i++){
  const t=i*2.4
  const m=ball(g,i%2?0x4c5d36:0x344e31,x+.095*Math.cos(t),y+.35+.066*Math.sin(t),z+.09*Math.sin(t),.034,.168,.058,5)
  m.rotation.set(.59*Math.sin(t),0,-.92*Math.cos(t))
 }
}
function stool(g,x,z,c){
 cyl(g,c,x,.436,z,.16,.183,.073,9)
 for(let d of [-1,1])for(let b of [-1,1])beam(g,c,[x+.131*d,0,z+.131*b],[x+.092*d,.415,z+.092*b],.021,4)
}
export function harbourEdge(g,i,w){
 let q=group(g,0,0,.28)
 if(i===3||i===5||i===0){
  for(let j=0;j<3;j++){
   const x=(j-1)*1.243
   box(q,0x727777,x,.329,.3,1.174,.57,.577)
   box(q,0x85a8a0,x,.678,.3,1.186,.129,.587)
   box(q,0x1e4649,x,.737,.3,1.126,.064,.528)
   for(let k=0;k<6;k++){
    let f=group(q,x-.419+.159*k,.78,.3+.035*Math.sin(k*3));f.rotation.y=Math.sin(11*k+i)*.39
    ball(f,k%2?0x91a6ab:0x9c8774,0,0,0,.052,.041,.163,6)
    cyl(f,0x747379,0,0,.165,.012,.05,.054,4).rotation.x=pi/2
   }
  }
 }else if(i===4||i===7){
  for(let x of [-1.74,1.38]){
   cyl(q,steel,x,.36,.57,.034,.081,.74,6)
   cyl(q,0x7b4140,x,.745,.57,.5,.503,.044,14)
   stool(q,x+.62,.7,0x385867);stool(q,x-.62,.55,0x84382b)
   cyl(q,0xc4ae9b,x,.829,.53,.055,.042,.13,7)
  }
 }else{
  for(let j=0;j<3;j++){
   let p=group(q,w*.36,j*.23,.416);p.rotation.y=j*.17
   box(p,j%2?0xae813e:0x3e7777,0,.111,0,.69,.221,.46)
   for(let k=0;k<5;k++)box(p,ash,k*.12-.245,.111,.234,.065,.124,.011)
  }
  pot(q,-w*.32,0,.48)
 }
 if(i%2===0){
  const p=group(q,-w*.39,3.91,.72);p.rotation.y=-pi/2
  box(p,ash,0,0,0,.98,.69,.154)
  label(p,names.AD[i%9],0,0,.079,.926,.518,i===4?'#663024':'#13494e')
  label(p,names.AD[i%9],0,0,-.079,.926,.518,'#60352d','#f7d698',pi)
 }
 box(q,0x313434,0,2.14,.59,w*.86,.066,.15)
 box(q,'lit:e9c481',0,2.122,.658,w*.78,.034,.04)
 for(let d of [-1,1]){
  const x=d*w*.418
  cyl(q,0x817667,x,2.15,.228,.032,.039,4.3,6)
  for(let j=0;j<3;j++)box(q,steel,x,.267+j*1.446,.227,.111,.042,.119)
 }
}
export function hills(g,w,i){
 // Split-level houses at the corner of the painted stair alleys.
 let h=[4.13,5.38,7.82,5.72][i%4],stucco=['wall:d1d1b7','wall:e9bd88','brick:c37b5f','wall:91b8be'][i%4]
 box(g,stucco,0,h/2-.6,-2.5,w,h+1.2,5,0,2.7)
 box(g,'roof:46595d',0,h,-2.5,w+.2,.187,5.36,0,1.77)
 box(g,0x262f31,w*.27,1.02,.041,1.24,2.08,.113)
 for(let k=0;k<8;k++)box(g,0x526263,w*.27-.48+k*.137,1.04,.11,.123,1.927,.053)
 box(g,steel,w*.27-.362,1,.164,.05,.22,.044)
 for(let y=1.46;y<h-.62;y+=2.7){
  for(let x of [-w*.29,0,...(y>2?[w*.28]:[])]){
   box(g,bone,x,y,.036,1.61,1.32,.132)
   glaze(g,x,y,.115,1.43,1.15,.073)
   box(g,ash,x,y,.168,.049,1.15,.06)
   box(g,steel,x,y-.64,.128,1.77,.105,.294)
  }
 }
 if(i%2){
  box(g,0x96958b,0,2.86,.31,w,.193,.893)
  box(g,steel,0,3.78,.736,w,.043,.034)
  for(let x=-w*.5;x<w*.5;x+=.23)box(g,steel,x,3.32,.726,.018,.94,.022)
 }
 for(let j=0;j<3;j++)box(g,'stone:bbb9b1',w*.27,.013+.09*j,.59-.21*j,1.47,.19,.23)
 for(let d of [-1,1])cyl(g,steel,d*(w/2-.15),h*.5,.147,.058,.07,h+.25,7)
 if(i%3===0)pot(g,-.51,.09,.452)
 box(g,'metal:7c9a99',w*.27,2.32,.441,1.88,.14,1.082).rotation.x=.19
 cyl(g,0x879398,-1.9,h+.608,-1,.64,.68,1.14,11)
}
export function promenadeLife(g,L,W){
 for(let i=0;i<5;i++){
  const t=6+i*13
  let x=t,z=W-.63
  for(let j=0;j<6;j++)box(g,wood,x,.444,z-.219+j*.084,1.958,.09,.071)
  for(let d of [-1,1])box(g,ash,x+d*.785,.226,z,.124,.431,.57)
  shadow(g,x,.018,z,2.51,1.24)
  if(i%2){
   let p=group(g,x-.54,.486,z);p.rotation.z=.19
   box(p,'leather:63442a',0,.269,0,.384,.54,.25,.045)
   box(p,steel,0,.589,0,.182,.036,.049)
   for(let d of [-1,1])box(p,ash,d*.077,.548,0,.017,.08,.023)
  }
  for(let d of [-1,1]){
   let y=d*(W-1.05)
   box(g,ash,t,.002,y,.98,.012,.318)
   for(let j=0;j<12;j++)box(g,steel,t-.452+.081*j,.011,y,.031,.019,.31)
  }
 }
 for(let i=0;i<4;i++){
  const t=1+i*17,z=W-.18
  box(g,'stone:989682',t,.177,z,1.832,.423,.742)
  box(g,0x423c2f,t,.392,z,1.71,.018,.68)
  for(let j=0;j<11;j++)ball(g,j%2?0x596537:0x34482c,t-.7+.142*j,.497,z+.09*Math.sin(j*7),.173,.126,.176,5)
 }
}
export function steps(g){
 // Follow the stair pitch on the whitewashed wall. Keep the sea-facing half open.
 const paint=canvas(1536,512,(c,w,h)=>{
  c.fillStyle='#e2ddc9';c.fillRect(0,0,w,h)
  for(let j=0;j<6;j++){
   c.save();c.translate(149+j*250,245+62*Math.sin(j*2));c.rotate(.58*Math.cos(j*2.4))
   for(const d of [1,-1]){
    c.save();c.scale(d,1)
    for(let i=0;i<2;i++){
     c.fillStyle=['#a64436','#345981','#c89b3e','#388682','#8d4a72','#315e9f'][j]
     c.strokeStyle='#263233';c.lineWidth=9;c.beginPath();c.ellipse(46,i?36:-34,i?46:68,i?32:39,i?.74:-.73,0,pi*2);c.fill();c.stroke()
     c.fillStyle='#fff2bc';c.beginPath();c.arc(i?55:66,i?42:-54,11,0,pi*2);c.fill()
    }
    c.restore()
   }
   c.fillStyle='#242d2b';c.fillRect(-6,-44,12,102);c.restore()
  }
  for(let j=0;j<6500;j++){c.fillStyle='#57494020';c.fillRect(j*117.2%w,j*53.7%h,1,3)}
 })
 const side=group(g,9.887,2.17,-3.58);side.rotation.y=-pi/2
 mesh(side,new T.PlaneGeometry(6.03,1.48),new T.MeshStandardMaterial({map:paint,normalMap:textures.wallN,roughness:.91}),0,0,0).rotation.z=-.44
 // Hand-painted seahorse and shoal on the side wall, after municipal photos 0693–0696.
 const sign=canvas(1024,512,c=>{
  let fade=c.createLinearGradient(0,0,0,512);fade.addColorStop(0,'#e0ede6');fade.addColorStop(1,'#17788e');c.fillStyle=fade;c.fillRect(0,0,1024,512)
  for(let j=0;j<11;j++){
   let x=j*91,y=100+Math.sin(j*4.8)*55+14*j
   c.fillStyle=j%3?'#edbc54':'#1a5169';c.beginPath();c.ellipse(x,y,35,17,-.18,0,2*pi);c.fill()
   c.fillStyle='#fff';c.fillRect(x+12,y-4,4,4)
  }
  for(let i=0;i<14;i++){c.strokeStyle=i%2?'#326651':'#83ac48';c.lineWidth=14;c.beginPath();c.moveTo(i*85,510);c.quadraticCurveTo(i*85-80,422,i*85,339-58*Math.sin(i));c.stroke()}
 })
 let p=group(g,10.07,0,-3.9)
 box(p,bone,0,2.32,0,.242,4.75,6.72,0,2)
 mesh(p,new T.PlaneGeometry(6.56,3.073),new T.MeshStandardMaterial({map:sign}),-.13,2.28,0).rotation.y=-pi/2
 for(let i of [0,4,9,14])pot(g,9.582,.171*i+.021,-.99-i*.36)
 hills(group(g,9.34,2.62,-7.06),5.17,1)
}
export function station(g){
 const p=group(g,0,0,-8.24)
 box(p,bone,0,3.65,-2,29,7.3,6,0,3.9)
 for(let j=-7;j<=7;j++){
  let x=j*1.83
  for(let y of [1.59,4.84]){
   glaze(p,x,y,1.17,1.782,2.98,.16)
   box(p,0x15608c,x,y+.36,1.265,1.77,.283,.037)
   box(p,steel,x,y,1.298,.046,3,.041)
  }
  box(p,bone,x-.92,3.28,1.21,.115,6.47,.24)
  box(p,bone,x,3.227,1.21,1.86,.213,.43)
 }
 for(let x of [-12,-8,2,11])cyl(p,0xd3d2cf,x,1.97,3.34,.142,.16,4,10)
 box(p,bone,-.55,4,2.24,26,.24,3.09)
 for(let x of [-11,-9,-7,-5,-3,-1,1])box(p,steel,x,4.156,2.46,.074,.17,3.41)
 for(let x=-14;x<-5;x+=.38){
  let y=6.42+.87*Math.cos((x+9.5)*.33)
  box(p,0x347da0,x,y,1.43,.419,.68,.41)
  box(p,0xd3e0e7,x,y+.32,1.46,.418,.113,.47)
 }
 box(p,red,5,4.59,1.95,1.717,9.2,2.1,0,1.8)
 for(let j=0;j<5;j++)glaze(p,5,.8+j*1.45,3.04,.82,1.31,.14)
 for(let y of [7.04,7.49,7.94])cyl(p,0xe5e1d2,5,y,2.03,1.64,1.59,.137,19)
 cyl(p,bone,5,9.6,2,.062,.186,2.41,8)
 label(p,'여수엑스포역',-.83,7.76,1.63,7.66,1.25,'#e3e0d0','#19537b')
 label(p,'YEOSU EXPO STATION',-.83,6.83,1.63,6.56,.49,'#27537a','#ffffff')
 label(p,'출발　20:50　 운행 중지',-3,3.12,3.92,4.54,.63,'#132629','#dfad5f')
}
