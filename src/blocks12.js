import {box,group,ball,beam,cyl,mesh,T,label,pi,canvas,textures} from './art.js'
const white='wall:d8d6cc',steel='metal:7f8e91',tin='metal:4d5f61',coal=0x233038,light='lit:ffe3ae'
function balcony(g,w){
 box(g,'stone:b7ada0',0,-.17,.33,w+.26,.17,1.03)
 for(let y of [.06,.78,.92])box(g,tin,0,y,.77,w,.036,.035)
 for(let n=0;n<=9;n++)box(g,steel,w*(n/9-.5),.43,.77,.027,.94,.034)
 for(let d of [-1,1])box(g,tin,w*d*.5,.92,.39,.036,.038,.77)
}
function outsideUnit(g,x,y,z,i){
 const p=group(g,x,y,z)
 box(p,'metal:c1c1b6',0,0,0,.78,.47,.324,.023)
 cyl(p,coal,-.117,0,.168,.193,.193,.019,12).rotation.x=pi/2
 for(let k=-3;k<=3;k++)box(p,steel,-.117,k*.048,.188,.37,.012,.017)
 for(let k=0;k<4;k++)box(p,tin,.19+k*.035,0,.168,.014,.31,.014)
 beam(p,steel,[.34,0,-.073],[.56,.05,-.146],.021)
 box(p,tin,.57,.62,-.153,.044,1.22,.055)
}
export function roofWorks(p,width,i){
 if(i%3===0){
  for(let d of [-1,1])box(p,i%2?'roof:65706d':'roof:596b77',0,3.76,d*1.16,width+.55,.123,2.62,0,1.5).rotation.x=d*.334
  box(p,'brick:685347',0,3.55,0,width,.52,2.8,0,1.1)
  box(p,tin,0,4.22,0,width+.67,.125,.14)
 }else{
  const pole=i%3===1?-1:1
  box(p,white,-.74,3.57,1.96,2.39,.6,.126)
  box(p,tin,1.61*pole,4.48,1.53,.048,2.59,.056)
  for(let j=0;j<3;j++)box(p,steel,1.61*pole,5.37+.155*j,1.53,1.18-j*.22,.032,.034)
 }
 if(i%4!==2)balcony(group(p,0,.84,2.07),width-.18)
 if(i%2)outsideUnit(p,1.29,.43,2.36,i)
 for(let d of [-1,1])for(let j=0;j<3;j++){
  const x=d*(.63+.12*j)
  box(p,j===0?0x695a50:0x475158,x,1.67,2.257,.09,1.171,.018)
 }
 if(i%5===2){
  const frame=group(p,0,2.65,2.49)
  box(frame,0x586457,0,.089,.17,width,.06,1.33).rotation.x=.18
  for(let j=0;j<7;j++)box(frame,j%2?0xa88773:0x796253,(j-3)*width/7,-.09,.81,width/7,.255,.046)
 }
}
let paint
function wallArt(g){
 if(!paint){
  const map=canvas(1536,480,(ctx,w,h)=>{
   const bg=ctx.createLinearGradient(0,0,0,h)
   bg.addColorStop(0,'#acc8cd');bg.addColorStop(.52,'#95c6d0');bg.addColorStop(1,'#468393')
   ctx.fillStyle=bg;ctx.fillRect(0,0,w,h)
   for(let i=0;i<160;i++){
    let x=(i*417)%w
    ctx.strokeStyle=i%2?'#447359':'#79a26c';ctx.lineWidth=3+i%7;ctx.beginPath();ctx.moveTo(x,h)
    ctx.quadraticCurveTo(x+60*Math.cos(i),h-66,x+17*Math.sin(13*i),h-40-i%11*10);ctx.stroke()
   }
   for(let i=0;i<6;i++){
    ctx.save();ctx.translate(118+i*257,168+Math.sin(2.1*i)*46);ctx.rotate(.11*Math.cos(i))
    ctx.fillStyle=i%2?'#d99047':'#e9bc61';ctx.strokeStyle='#976531';ctx.lineWidth=5
    ctx.beginPath();ctx.moveTo(34,-49);ctx.bezierCurveTo(-98,-102,-88,60,-17,72);ctx.bezierCurveTo(58,117,-26,174,-22,121)
    ctx.bezierCurveTo(-66,179,75,174,29,73);ctx.quadraticCurveTo(-3,19,29,-13)
    ctx.lineTo(61,-22);ctx.lineTo(62,-38);ctx.closePath();ctx.fill();ctx.stroke()
    ctx.fillStyle='#363326';ctx.beginPath();ctx.arc(9,-33,6,0,pi*2);ctx.fill()
    ctx.strokeStyle='#fae1ab';ctx.lineWidth=7
    for(let k=0;k<5;k++){ctx.beginPath();ctx.moveTo(-53+k*6,8+k*14);ctx.lineTo(-24+k*6,-6+k*15);ctx.stroke()}
    ctx.restore()
   }
   let a=99,R=()=>((a=48271*a%2147483647)/2147483647)
   for(let j=0;j<42000;j++){ctx.fillStyle=j%3?'#e7e8df36':'#16263329';ctx.fillRect(R()*w,R()*h,R()*5,R()*7)}
   for(let j=0;j<13;j++){ctx.fillStyle='#434d4a31';ctx.fillRect(126*j,0,2.7,h)}
  })
  paint=new T.MeshStandardMaterial({map,normalMap:textures.wallN,roughness:.93,side:T.DoubleSide})
  paint.normalScale.setScalar(.32)
 }
 for(let d of [-1,1]){
  const side=group(g,8.95+d*.993,0,-.87)
  side.rotation.y=d===1?-pi/2:pi/2
  for(let n=0;n<16;n++){
   const x=-d*(n*.36+.18),y=.172*n
   box(side,'wall:b0b1a7',x,y+.76,-.095,.361,2.96,.136,0,1.2)
   const geo=new T.PlaneGeometry(.361,1.76),uv=geo.attributes.uv
   for(let j=0;j<4;j++)uv.setX(j,((d===1?15-n:n)+uv.getX(j))/16)
   mesh(side,geo,paint,x,y+.85,.003)
   box(side,tin,x,y+2.26,-.08,.363,.074,.251)
   box(side,'stone:7e7770',x,y+.014,.09,.36,.089,.156)
  }
 }
}
function cord(g,x,l,y,z,n){
 let prev
 for(let i=0;i<=n;i++){
  const u=i/n,p=[x+l*u,y-.47*Math.sin(u*pi),z-.082*Math.sin(u*pi)]
  if(prev)beam(g,coal,prev,p,.016,5)
  if(i%2){cyl(g,coal,p[0],p[1]-.069,p[2],.035,.041,.162,6);ball(g,light,p[0],p[1]-.21,p[2],.068,.091,.068,8)}
  prev=p
 }
}
export function blockDetail(g,k){
 if(k==='C'){
  wallArt(g)
  for(let i=0;i<3;i++)outsideUnit(g,2.27+2.38*i,3.97,-6.38,i)
  cord(g,-6.4,13.6,5.3,-3.72,14)
  for(let i=0;i<3;i++){
   const x=5.73+.59*i
   box(g,'stone:807e72',x,.38,-.21,.47,.63,.43)
   cyl(g,'metal:95866b',x,.79,-.21,.12,.17,.22,9)
   for(let j=0;j<5;j++)ball(g,j%2?0x4a5c34:0x60704e,x+.106*Math.cos(j*2.4),.96+.07*Math.sin(j),-.19+.082*Math.sin(j*2.4),.13,.21,.09)
  }
 }
 if(k==='A'){
  for(let i=0;i<12;i++)box(g,'stone:d4caba',-6.29+i*1.12,.036,10.03,.63,.015,3.01,0,1.1)
  for(let d of [-1,1]){
   const p=group(g,d*7.3,0,10.9)
   cyl(p,tin,0,1.74,0,.055,.084,3.48,9)
   box(p,coal,0,2.9,0,.342,.72,.192)
   for(let i of [0,1])cyl(p,i?'lit:cf562f':0x1d3732,0,2.73+.316*i,.104,.109,.107,.024).rotation.x=pi/2
   label(p,'이순신광장',0,3.71,0,1.84,.39,'#285774')
  }
 }
 if(k==='D'){
  for(let i=0;i<5;i++){
   let q=group(g,-12.72+i*4.44,0,-6.45)
   outsideUnit(q,1.18,3.65,.29,i)
   for(let y of [4.36,6.61])box(q,'wall:b5ac99',0,y,-.41,4.39,.15,1.55)
   if(i%2)balcony(group(q,0,4.52,-.45),3.94)
   for(let j=0;j<4;j++)box(q,0x695144,-1.23+j*.82,.278,.054,.72,.5,.41)
   for(let d of [-1,1])box(q,tin,1.91*d,3.27,.045,.072,6.56,.067)
  }
  for(let i=0;i<3;i++){
   const p=group(g,-13+i*3.2,0,10.28)
   box(p,'stone:797b74',0,.15,0,3.16,.26,.49)
   for(let k=0;k<15;k++)box(p,'stone:daaf54',-1.5+k*.211,.299,0,.17,.034,.24)
  }
  for(let i=0;i<13;i++){
   const x=i*1.86-11
   box(g,'metal:65645e',x,.042,7.47,1.83,.039,.18)
   for(let j=0;j<9;j++)box(g,coal,x-.81+.2*j,.065,7.47,.069,.014,.137)
  }
 }
 if(k==='F'){
  for(let d of [-1,1])for(let j=0;j<5;j++){
   const z=4.91-j*.91
   for(let s of [-1,1])beam(g,white,[d*2.61,.14,z-(s===1?.91:0)],[d*2.61,.79,z-(s===1?0:.91)],.023)
  }
  const p=group(g,0,0,-4)
  for(let i=0;i<18;i++)box(p,'metal:b93428',0,1.27+i*.395,-2.4+i*.036,.55,.038,.047)
  for(let d of [-1,1])beam(p,'metal:97271b',[.26*d,.64,-2.46],[.26*d,9.9,-1.62],.03)
  for(let i=0;i<5;i++)cyl(p,'metal:ad3428',0,1.06+i*1.83,0,2.322-i*.181,2.326-i*.181,.045,8).rotation.y=pi/8
 }
}
export function fieldDetail(g,c){
 if(c==='K'){
  for(let d of [-1,1]){
   for(let n=0;n<2;n++)beam(g,'metal:b34032',[d*(9+n*.22),-.44,-11.9],[d*9,14.4,-12.82],.119)
   for(let j=0;j<12;j++){
    const x=d*(1.17+j*1.35)
    beam(g,steel,[x,4.09,-11.42],[x,4.74,-11.42],.023)
    box(g,'lit:e99f5b',x,4.22,-11.49,.7,.059,.078)
   }
   box(g,light,d*9,14.19,-12.6,.46,.28,.29)
   label(g,'돌산대교',d*9,2,-11.27,1.89,.47,'#244665')
   for(let n=0;n<7;n++)beam(g,'metal:bcc1c2',[d*9,13.81-n*.38,-12.63],[d*(7.92-n*1.11),4.18,-11.64],.027)
  }
  for(let y of [4.29,4.76])box(g,tin,0,y,-11.48,28.5,.056,.067)
  box(g,'metal:983a30',0,3.54,-11.79,28.4,.51,.55)
 }
 if(c==='P'){
  const p=group(g,-6.12,0,-2.47)
  for(let i=0;i<48;i++){
   const loc=j=>{let t=2*pi*j/48
    return [Math.pow(Math.sin(t),3)*1.46,1.85+.087*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)),0]}
   beam(p,i%12===0?'lit:ef8c83':'metal:b82734',loc(i),loc(i+1),.109,7)
  }
  label(p,'낭만포차',0,.46,.17,2.37,.59,'#46232a')
  for(let j=0;j<3;j++)cord(g,-4.7,9.4,3.59,2.58+j*3,16)
 }
 if(c==='G'){
  for(let depth of [-2.54,-5.8,-8.76]){
   for(let j=0;j<18;j++){
    const point=i=>[2.27*Math.cos(i*pi/18),3.09+1.49*Math.sin(i*pi/18),depth]
    beam(g,steel,point(j),point(j+1),.064)
    if(depth===-2.54)box(g,light,...point(j),.048,.063,.072)
   }
  }
  for(let d of [-1,1]){
   let q=group(g,d*3.26,0,-2.45)
   label(q,d>0?'건어물　·　젓갈':'활어　·　경매',0,2.28,.28,2.33,.51,d>0?'#335491':'#954832')
   for(let m=0;m<3;m++){
    box(q,'metal:abbcb3',0,.26+m*.57,0,2.34,.079,.41)
    for(let i=0;i<8;i++){
     cyl(q,i%2?0x824132:0x935930,(i-3.5)*.258,.503+m*.57,.096,.095,.106,.335,8)
     cyl(q,0xcec9a1,(i-3.5)*.258,.668+m*.57,.096,.104,.096,.036,8)
    }
   }
  }
 }
 if(c==='H'){
  for(let j=0;j<17;j++){
   const x=-13.86+j*.49
   const y=6.43+1.37*Math.sin(j*pi/16)
   box(g,white,x,y,-6.28,.49,.21,.47).rotation.z=.48*Math.cos(j*pi/16)
   box(g,'metal:2b6380',x,(y+4.28)/2,-6.55,.462,y-4.28,.051)
  }
  for(let d of [-1,1])for(let j=0;j<6;j++)box(g,0xe0d7bd,d*(6.1+.62*j),.027,7.6,.246,.016,1.98)
  for(let j=0;j<3;j++){
   const p=group(g,-11.14,0,6.18+j*.88)
   box(p,tin,0,.49,0,.45,.75,.43,.07)
   box(p,0xc3c5b2,0,.27,0,.472,.041,.451)
   beam(p,tin,[-.14,.67,0],[-.14,1.17,0],.021)
   beam(p,tin,[.14,.67,0],[.14,1.17,0],.021)
   box(p,coal,0,1.14,0,.31,.059,.053)
  }
 }
}
export function counter(g,u){
 const dock=u==='G3'||u==='K3',mart=u==='P3',rx=u==='L3'
 if(!(dock||mart||rx))return false
 const color=dock?'metal:7c8d8a':rx?'wall:c6cbbd':'metal:9d8461'
 box(g,color,0,.46,0,2.39,.74,1.06,.031)
 box(g,steel,0,.88,0,2.43,.088,1.08,.013)
 for(let d of [-1,1]){
  for(let i of [-1,1])cyl(g,coal,1.04*d,.106,.405*i,.101,.101,.082).rotation.x=pi/2
  if(dock){
   for(let x of [-1.13,1.13])beam(g,steel,[x,.17,d*.49],[x,1.06,d*.49],.026)
   box(g,tin,0,1.06,.49*d,2.34,.046,.043)
   for(let i=0;i<4;i++)box(g,0xce9d46,-1.06+i*.081,.6,d*.54,.047,.27,.018).rotation.z=-.38
  }else{
   for(let n=0;n<3;n++)box(g,rx?0x2d635a:0x843f36,d*.62,.271+n*.211,.544,1.116,.043,.038)
  }
 }
 box(g,'cloth:675a3b',0,1.043,-.025,.68,.22,.431,.046)
 for(let d of [-1,1])box(g,coal,d*.184,1.056,.013,.04,.226,.371)
 if(dock){
  label(g,u==='K3'?'선착장　/　수리':'새벽 경매　/　출하',0,.47,.558,1.28,.31,'#234250')
  for(let d of [-1,1])for(let j=0;j<6;j++)box(g,'metal:4e7477',d*.8,.952+.04*j,-.071,.54,.029,.48)
  for(let j=0;j<4;j++)box(g,0x9f852d,-1.1+.69*j,.023,2.17,.41,.016,.107)
 }else{
  box(g,0x243239,-.78,1.24,0,.594,.367,.065)
  box(g,'lit:6c8f82',-.78,1.24,.038,.52,.306,.021)
  box(g,steel,-.78,1.105,0,.063,.37,.051)
  for(let j=0;j<4;j++)cyl(g,j%2?0xa14f31:0xa8b2a8,.51+j*.144,1.05,.13,.046,.051,.227,10)
  label(g,rx?'조제 · 접수':'계산대',0,2.6,.08,1.79,.45,rx?'#2a695f':'#146455')
  for(let x of [-.66,.66])cyl(g,tin,x,3.12,.08,.013,.013,1.01)
 }
 return true
}
