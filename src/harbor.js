import {T,V,pi,group,mesh,cyl,beam,box,ball,flare,canvas,shadow,label,textures,batch,prune} from './art.js'
import {lightCycle} from './evening.js'
const iron=0x434849,white=0xb9b9aa,warm='lit:ffc16d',cyan='lit:94ddfc'
const pipe=(g,c,p,r,n=20)=>mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new V(...q))),n,r,5),c)
let pattern
export function dancheong(p){
 if(!pattern){
 let t=canvas(1024,148,c=>{
 let line=(x0,y0,x1,y1,r,col)=>{c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.strokeStyle=col;c.lineWidth=r;c.stroke()}
 c.fillStyle='#244b41';c.fillRect(0,0,1024,148)
 for(let [j,col] of ['#a0442d','#f7d086','#247973','#94ab87','#b96736'].entries())
 for(let d of [-1,1])line(0,74+d*(49+j*5),1024,74+d*(49+j*5),4,col)
 for(let i=0;i<16;i++){
 c.save();c.translate(i*64,74)
 for(let d of [-1,1]){
 c.beginPath();c.moveTo(0,-47);c.quadraticCurveTo(d*62,-20,0,46);c.strokeStyle='#d69e67';c.lineWidth=4;c.stroke()
 }
 for(let j=0;j<8;j++){
 c.rotate(pi/4);c.fillStyle=i%2?'#80bba2':'#c05738'
 c.beginPath();c.ellipse(0,13,6,19,0,0,pi*2);c.fill()
 c.strokeStyle='#362f30';c.lineWidth=1.8;c.stroke()
 }
 c.beginPath();c.fillStyle='#e8b855';c.arc(0,0,8,0,pi*2);c.fill();c.restore()
 }
 });t.wrapS=T.RepeatWrapping;t.repeat.x=5
 pattern=new T.MeshStandardMaterial({map:t,roughness:.78,emissiveMap:t,emissive:0x342715})
 pattern.userData.wet=true
 }
 mesh(p,new T.PlaneGeometry(22.29,.442),pattern,0,5.06,5.007)
 for(let i=-5;i<=5;i++){
 let x=i*2
 box(p,'wood:874438',x,4.68,3.12,.19,.29,3.96)
 for(let d of [-1,1]){
 box(p,0x344f48,x+.29*d,4.75,4.93,.56,.106,.349)
 box(p,0xb87c43,x+.332*d,4.812,5.078,.43,.056,.069)
 }
 }
 for(let i=-3;i<=3;i++){
 let x=i*3.31
 box(p,0x625941,x,.566,4.546,.278,.058,.187)
 box(p,warm,x,.604,4.58,.218,.039,.152)
 }
}
function stall(g,x,z,id,market){
 let p=group(g,x,0,z),w=3.65
 let canopy=market?['cloth:52aabe','cloth:5c98b7','cloth:4383bd'][id%3]:['cloth:df3122','cloth:f95a34','cloth:d93328','cloth:226eab'][id%4]
 let base=market?.3:0
 box(p,0x363a34,0,1.46,-.632,w,2.93,1.44)
 let tent=group(p,0,base,0)
 for(let d of [-1,1]){
 cyl(tent,iron,1.67*d,1.19,1.84,.032,.036,2.41,7)
 beam(tent,white,[1.67*d,2.42,1.84],[0,3.47,.32],.034)
 }
 let top=cyl(tent,canopy,0,2.919,.28,.17,2.56,1,4);top.rotation.y=pi/4
 box(tent,canopy,0,2.377,2.034,w,.252,.089)
 box(tent,0x242822,0,2.21,1.852,w-.17,.061,.1)
 box(tent,'lit:ffdfad',0,2.156,1.854,2.7,.048,.061)
 for(let i=0;i<7;i++)box(tent,canopy,-1.56+i*.52,2.211,2.074,.513,.101,.074)
 let name=market?['여수 건어물','돌산 갓김치','남해 활어','여수 돌게장','멸치 · 새우','서시장 수산','여수 굴비'][id]:['해풍 포차','돌문어','바다 한 접시','밤바다 포차','종포 야식','낙지 · 전복','동백 포차'][id]
 label(tent,name,0,2.644,2.08,2.21,.483,market?'#225988':'#a12722','#ffecd3')
 box(p,'wood:a58a69',0,.45,1.022,3.43,.89,1.02)
 box(p,0x959287,0,.928,1.041,3.58,.078,1.15)
 for(let i=0;i<4;i++){
 let x=-1.28+.86*i
 box(p,market?0x347795:0x7a3224,x,.993,1.098,.779,.117,.72)
 box(p,0x222426,x,1.06,1.104,.687,.037,.63)
 for(let j=0;j<5;j++)ball(p,[0x986345,0xa07957,0x71675d,0x90624a][(i+id)%4],x-.26+j*.129,1.104,1.109,.051,.056,.238,6).rotation.y=.17
 }
 box(p,0x404e4d,0,1.36,.269,3.29,.076,.41)
 for(let j=-6;j<=6;j++){
 let x=j*.247,h=.191+.031*(j%4)
 cyl(p,j%3?0x26504b:0xad8765,x,1.409+h*.5,.26,.042,.066,h,7)
 cyl(p,0x677f73,x,1.432+h,.26,.027,.041,.116,6)
 }
 for(let d of [-1,1]){
 let q=group(p,d*1.517,2.016+base,1.529)
 ball(q,d>0?warm:cyan,0,0,0,.147,.203,.147,9)
 for(let y of [-.177,.177])cyl(q,iron,0,y,0,.1,.1,.037)
 }
 shadow(p,0,.017,1.33,4.58,3.11)
}
export function pierMarket(g,id){
 const market=id===7
 for(let i=0;i<7;i++){
 if(market&&i===3)continue
 let a=group(g,(i-3)*3.78,0,-7.06)
 stall(a,0,0,i,market)
 if(market){
 for(let d of [-1,1]){
 let arc=Array.from({length:13},(_,j)=>[(i-3)*3.78+1.89*d,3.32+1.37*Math.sin(pi*j/12),-7.21+3*Math.cos(pi*j/12)])
 pipe(g,white,arc,.062,14)
 }
 box(a,0xc2bda8,0,4.55,0,3.78,.139,1.69)
 for(let d of [-1,1])box(a,0x899b98,0,3.98,d*1.92,3.78,.1,2.57).rotation.x=.519*d
 }
 }
 let col=market?'#2a5982':'#772d21'
 if(market){
 for(let j of [-1,1])for(let n=0;n<2;n++)cyl(g,white,j*4.29,2.71,-4.34-n*1.2,.105,.166,5.42)
 for(let y of [5.16,5.45]){
 let arc=Array.from({length:24},(_,j)=>[4.32*Math.cos(pi*j/23),y+1.89*Math.sin(pi*j/23),-4.35])
 pipe(g,white,arc,.122,29)
 }
 }else{
 for(let j of [-1,1]){
 let x=j*2.98,y=3.68
 pipe(g,'lit:dc3621',[[0,4.98,-4.41],[x*.59,6.47,-4.41],[x,5.69,-4.41],[x*.93,y,-4.41],[0,2.98,-4.41]],.132)
 }
 }
 label(g,market?'여 수 수 산 시 장':'여 수 낭 만 포 차',0,market?5.08:4.52,market?-2.94:-4.18,7.03,1.17,col)
 for(let i=0;i<3;i++){
 let z=-4.17-i*2.31
 pipe(g,iron,[[-13,4.21,z],[-7,3.95,z],[0,5.05,z],[7,3.95,z],[13,4.21,z]],.02,28)
 for(let j=-15;j<=15;j++){
 let x=j*.843
 ball(g,i!==1?warm:cyan,x,4.42+.53*Math.cos(x*.452),z,.043,.072,.044,6)
 }
 }
}
export function fishBoats(scene){
 let fleet=group(scene)
 function skiff(x,z,a,s){
 let p=group(fleet,x,0,z)
 p.rotation.y=a;p.scale.setScalar(s)
 for(let i=0;i<6;i++){
 let ring=cyl(p,i<3?0x21606d:i===3?0x9c472b:0xc5c1ae,0,i*.185-.224,0,1.18+i*.063,1.11+i*.063,.216,12)
 ring.scale.z=3.14
 }
 box(p,0xd2d3c3,0,1.26,.87,2.07,1.13,2.49)
 box(p,0x273e44,0,1.521,.87,2.14,.538,2.55)
 for(let d of [-1,1])for(let j of [-1.17,0,1.17])box(p,white,d*1.074,1.5,.87+j,.049,.57,.092)
 box(p,0x246a75,0,1.898,.78,2.51,.137,3.15)
 for(let d of [-1,1]){
 beam(p,iron,[d*.94,.691,-2.094],[d*1.49,3.19,-.19],.065)
 for(let j=-2;j<=2;j++){
 let tire=mesh(p,new T.TorusGeometry(.246,.071,5,12),0x282c2b,d*(1.48-.064*j*j),.473,j*1.295)
 tire.rotation.y=pi/2
 }
 }
 box(p,white,0,3.11,-.15,4.48,.093,.11)
 for(let j=-5;j<=5;j++)cyl(p,j%3?warm:cyan,j*.396,2.948,-.15,.088,.065,.21,6)
 beam(p,iron,[0,1.8,1.66],[0,4.618,1.66],.05)
 box(p,warm,0,4.636,1.66,.107,.13,.107)
 for(let d of [-1,1])beam(p,0x353632,[0,4.56,1.66],[d*1.04,.76,3.01],.013,4)
 }
 for(let [x,z,a,s] of [[18,22,.36,.85],[46,17,.62,.82],[93,37,.61,1.04],[122,36,.2,.93],[154,24,1.1,1.06],[160,27,1.33,.95],[204,42,.48,.84],[258,29,.78,.87]])skiff(x,z,a,s)
 // Each hull bobs around its own waterline using a shared shader-free group.
 for(let ship of fleet.children){batch(ship);prune(ship)}
 return (t,cam,room)=>{
 fleet.visible=!room
 if(!fleet.visible)return
 for(let [j,ship] of fleet.children.entries()){
 ship.visible=ship.position.distanceToSquared(cam.position)<88*88
 ship.position.y=-1.471+.069*Math.sin(t*.97+j*2.65)
 ship.rotation.z=.033*Math.sin(t*1.17+j*1.2)
 ship.rotation.x=.014*Math.cos(t*1.3+j*1.89)
 }
 }
}
export function lighthouseBeam(scene){
 let arm=group(scene,238,12.15,-4),u={energy:{value:0}}
 let geo=new T.CylinderGeometry(4.3,.13,65,16,1,true)
 let m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.BackSide,uniforms:u,
 vertexShader:'varying float strength;varying vec3 n,p;void main(){strength=1.-uv.y;vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}',
 fragmentShader:'uniform float energy;varying vec3 n,p;varying float strength;void main(){float k=abs(dot(normalize(n),normalize(p)));gl_FragColor=vec4(1.,.83,.51,k*k*energy*pow(strength,1.85));}'})
 mesh(arm,geo,m,32.48,0,0).rotation.z=-pi/2
 return (t,cam,room,beacon,rewind)=>{
 arm.visible=!room&&Math.abs(cam.position.x-238)<125
 arm.rotation.y=t*(rewind?-.78:.616);arm.rotation.z=-.024
 u.energy.value=(beacon?.127:0)+(rewind?.17:0)+(.016+.081*lightCycle.dusk.value+.038*lightCycle.wet.value)*lightCycle.power.value
 }
}
