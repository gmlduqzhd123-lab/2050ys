import {fixtures22} from './fixtures22.js'
import {arcade22,coldMist} from './coast22.js'
import {district20,changes20,distress20} from './visual20.js'
import {skyline19,wear19} from './shore19.js'
import {T,group,box,beam,mesh,cyl,ball,label,pi,shadow,batch,prune} from './art.js'
import {sectors,station18,exit18,rescue18,base18} from './district18.js'
import {registerScenery,unloadDistrict} from './clearance.js'
const iron='metal:454c4e',silver='metal:a9b5b4',tire='leather:282728',glass=0x293c49,bulb='lit:ffd095',amber='lit:f9aa5c',red='lit:e94b36'
function vehicle(p,w,d,kind,n){
 const bus=kind==='bus'||kind==='train',train=kind==='train'
 const g=group(p);g.scale.set(w/(bus?2.86:2.23),1,d/(bus?8.9:4.87))
 const paint=train?'metal:d4d7d2':['metal:8c9496','metal:cabdb2','metal:555a5e','metal:5c7782'][n%4]
 const half=bus?4.33:2.31,wide=bus?1.35:1.06,h=bus?3:1.62
 distress20(g,wide,half,bus,n)
 for(const a of [-1,1]){
  if(bus){
   for(let j=0;j<6;j++){
    const z=-3.54+1.35*j
    box(g,paint,wide*.985*a,2.13,z,.085,1.36,1.334)
    const door=j===1||j===5
    box(g,door?iron:glass,wide*1.022*a,door?1.52:2.04,z,.068,door?2.37:.831,1.131,.033)
    box(g,door?0x869ca2:j%3?0x4a646e:0x97805d,wide*1.048*a,2.047,z,.027,.631,.98)
    box(g,j%2?silver:bulb,wide*1.065*a,2.312,z,.016,.022,.814)
    if(door)box(g,iron,wide*1.066*a,1.55,z,.015,2.34,.052)
   }
   label(g,train?'여수엑스포　→　순천':'여수시내　 68',a*1.428,1.03,-.76,1.65,.202,'#203b58','#fff7e6',a*pi*.5)
  }else{
   box(g,paint,wide*a,.871,.28,.064,.632,3.41,.031)
   box(g,iron,wide*1.036*a,1.028,.32,.032,1.12,.032)
   box(g,paint,a*1.145,1.323,.86,.295,.144,.177,.048)
   beam(g,paint,[a*1.015,1.207,1.69],[a*.896,1.682,.81],.066)
   beam(g,paint,[a*.926,1.68,-1.23],[a*.959,1.234,-1.85],.08)
   for(let j=-2;j<=2;j++)box(g,j%2?iron:silver,0,.896+j*.069,a*half,.915,.053,.064)
   for(let j of [-1,1])box(g,silver,wide*1.05*a,1.12,j*.666,.036,.047,.237)
  }
 }
 box(g,paint,0,.81,0,wide*2,1.03,half*2,.155)
 box(g,glass,0,bus?1.97:1.35,-.16,wide*1.94,bus?1.57:.67,bus?8.58:2.69,.165)
 box(g,paint,0,bus?2.84:1.694,-.16,wide*1.94,.126,bus?8.62:2.48,.055)
 for(let a of [-1,1]){
  for(let j=0;j<(bus?7:3);j++){
   const z=bus?-4.19+j*1.35:-1.39+j*1.23
   box(g,iron,a*wide*.959,h*.788,z,.073,bus?1.131:.651,.096)
   if(j%2===1)box(g,silver,a*wide,.99,z+.38,.048,.036,.215)
  }
  for(let k of [-1,1]){
   const q=group(g,wide*a,.432,k*half*.65);q.rotation.z=pi/2
   cyl(q,tire,0,0,0,.42,.42,.196,16)
   cyl(q,iron,0,0,0,.251,.251,.215,14)
   cyl(q,silver,0,0,0,.103,.103,.22,8)
  }
  box(g,iron,0,.413,half*a,wide*1.94,.21,.19,.043)
  for(const k of [-1,1])box(g,a<0?red:n%3?0xe4d8c2:bulb,k*wide*.72,.899,half*a,.48,.158,.087,.021)
  box(g,0xe0d4be,0,.7,half*a,.52,.124,.058)
  if(bus)box(g,train?0x205389:0x5c9781,wide*a,1.206,0,.044,.247,8.31)
 }
 if(bus)label(g,train?'여수EXPO　 02':'여수시내　 68',0,2.46,4.149,1.86,.32,'#171f22','#f9c966')
}
function stall(g,w,d,n,kind){
 const market=kind==='fish'
 const fabric=market?'cloth:395a5d':'cloth:af3725'
 for(let x of [-1,1])for(let z of [-1,1])cyl(g,silver,x*(w*.5-.12),1.26,z*(d*.5-.11),.043,.048,2.57)
 for(let a of [-1,1]){
  box(g,fabric,a*w*.25,2.946,0,w*.54,.126,d).rotation.z=-a*.35
  box(g,fabric,a*(w*.5-.07),2.372,0,.097,.444,d)
  box(g,fabric,0,2.49,a*(d*.5-.05),w,.43,.079)
  box(g,bulb,0,2.2,a*(d*.5-.29),w*.58,.051,.079)
 }
 const rim=market?'cloth:74a2a1':'cloth:e59763'
 for(const a of [-1,1]){
  const z=a*(d*.5-.045)
  for(let i=0;i<12;i++){
   const x=w*((i+.5)/12-.5)
   box(g,i%2?fabric:rim,x,2.202+Math.cos(i*3.7)*.023,z,w/12,.173,.068,.023)
  }
  box(g,silver,0,.22,z-a*.024,w-.212,.053,.064)
  for(let i=1;i<9;i++)box(g,iron,w*(i-4.5)/9,.564,z-a*.029,.037,.941,.052)
  for(let side of [-1,1]){
   const x=side*(w/2-.151)
   beam(g,iron,[x,1.72,z],[x-side*.61,2.43,z],.021)
   box(g,market?0xf1e6be:0xae3626,x-side*.247,1.77,z-a*.16,.334,.69,.038)
  }
 }
 label(g,market?'오늘의 경매　 /　 선어':'돌문어 삼합　　해물전',-.17*w,.69,d*.5-.029,w*.415,.381,market?'#174c65':'#62241d')
 box(g,0x817063,0,.516,0,w-.217,1.03,d-.189)
 box(g,'metal:8a857b',0,1.075,0,w-.118,.108,d-.083)
 label(g,market?['활어 경매','돌산 갓김치','남해 선어'][n%3]:'낭만포차　'+(n+1)+'호',0,2.51,d*.5+.03,w*.726,.465,market?'#195460':'#81251b')
 for(let i=0;i<6;i++){
  const x=(i-2.5)*w/6.64,z=d*.5-.37
  if(market){
   box(g,i%2?0xb5dedc:0x508a8a,x,1.21,z,w*.132,.16,.539)
   for(let j of [-1,1]){
    const q=group(g,x+j*.101,1.301,z);q.rotation.y=j*.23
    ball(q,i%2?0xb6c6c9:0xb67b68,0,0,0,.079,.06,.182,8)
    ball(q,0x3e5056,0,.039,0,.055,.026,.139,8)
    ball(q,iron,.038,.028,.122,.012,.013,.013,6)
    cyl(q,0x4e6a72,0,.005,-.183,.07,.016,.101,3).rotation.x=-pi*.5
   }
  }else{
   cyl(g,i%2?0x234333:0x895330,x,1.275,z,.04,.092,.275)
   cyl(g,0xdabd8d,x,1.415,z,.043,.033,.086)
   cyl(g,amber,x,2.067,z,.091,.156,.226)
  }
 }
}
function sceneBlock(p,b,n,tree){
 const [x,z,w,d,kind]=b,g=group(p,x,0,z)
 shadow(g,0,.031,0,w*1.23,d*1.21)
 if(kind==='cold'){
  box(g,'metal:c1c9c8',0,1.68,0,w,3.36,d,0,1)
  box(g,'metal:456975',0,.66,0,w+.02,.824,d+.02)
  if(w<1){
   for(let n=-2;n<=2;n++)box(g,iron,0,1.69,n,.321,3.32,.036)
  }else{
   box(g,'metal:a6b8be',0,3.39,2.58,6.27,.182,5.57)
   box(g,'lit:ebffff',0,3.26,2.55,2.9,.056,.15)
   label(g,'저온 창고　 02',0,3.01,5.46,3.61,.651,'#173d52')
  }
 }else if(['bus','car','train'].includes(kind))vehicle(g,w,d,kind,n)
 else if(['tent','fish'].includes(kind))stall(g,w,d,n,kind)
 else if(kind==='grove'){
  box(g,'rock:686854',0,.41,0,w,.799,d,.26,1.2)
  for(let i=-1;i<=1;i++){
   tree(g,i*w*.243,i*.817,5.5+Math.sin(n+i)*1.16)
   for(let j=0;j<7;j++)ball(g,j%3?0x435b2c:0x747e4d,i*.85+.29*Math.sin(j),.96,d*.36-.265*j,.49,.55,.58,7)
  }
 }else if(kind==='cabin'){
  box(g,'metal:b84533',0,.96,0,3.43,1.18,3.25,.33)
  box(g,glass,0,2.11,0,3.46,1.2,3.13,.21)
  for(let d of [-1,1]){
   for(let x of [-1,0,1])box(g,iron,x*1.51,2.09,d*1.55,.089,1.27,.111)
   beam(g,iron,[0,3.09,0],[0,5.18,1.8*d],.096)
  }
  box(g,silver,0,2.85,0,3.51,.341,3.4,.128)
  label(g,'여수　 /　 '+(n+12),0,1.23,1.674,1.39,.31,'#983725')
 }else{
  const h=kind==='mast'?7:1.74
  box(g,kind==='mast'?silver:'wood:765035',0,h/2,0,w-.17,h,d-.13,.054,1.7)
  for(let d1 of [-1,1]){
   for(let j=0;j<4;j++)box(g,iron,(j-1.5)*(w-.28)/3,h*.5,d1*(d*.5-.047),.077,h,.064)
   box(g,iron,0,h*.65,d1*(d*.5-.025),w-.1,.081,.047)
  }
  if(kind==='beer')for(let j=0;j<5;j++)cyl(g,'metal:7f867f',-.98+j*.48,h+.285,.811,.199,.217,.574)
 }
}
function backdrop(p,c,tree,wet){
 const k=sectors[c],bridge=c==='K',station=c==='H',forest=c==='L',strip=c==='P'
 const road=bridge
 box(p,forest?'dirt:786347':wet(road?'road:676460':'stone:9a9288'),0,-.242,0,28.495,.49,49,0,4.8).userData.walkSurface=true
 box(p,0x36515b,0,-3.18,0,168,.18,144).userData.walkSurface=true
 for(let d of [-1,1]){
  for(let n=-5;n<=5;n++){
   const x=14.09*d,z=n*4.55
   if(forest){tree(p,x+.3*d,z,7.55+2*Math.cos(n));tree(p,x+4*d,z+1.6,9.7)}
   if(bridge||strip&&d===1||c==='J'||forest){
    box(p,iron,x,.644,z,.139,1.39,.145)
    for(let h of [.38,.84,1.23])box(p,silver,x,h,z,.092,.087,4.56)
   }else{
    const h=5.9+1.6*Math.sin(n*3.69)
    box(p,n%3?'wall:bdbaa6':'brick:906952',x+2*d,h/2,z,4,h,4.47,0,3)
    for(let j=0;j<3;j++)box(p,j===1&&n%2?'lit:cc9e66':glass,x-.039*d,3.69,z+(j-1)*1.32,.179,1.3,1.17)
    box(p,iron,x,.98,z,.15,2.086,3.47)
    label(p,station?'여수EXPO역':strip?'해안식당':n%2?'싱싱수산':'돌산건어물',x-.127*d,2.46,z,3.7,.693,'#244043','#fef3d2',-d*pi/2)
   }
   if(station){
    box(p,0xc9a448,d*5.17,.014,z,.386,.012,4.55)
    box(p,0xefe8da,d*5.63,.018,z,.074,.012,4.55)
    for(let j=0;j<12;j++)box(p,0x786243,d*5.17,.026,z-2.1+.38*j,.286,.008,.015)
   }else if(road)box(p,0xd1ba83,d*1.71,.019,z,.088,.011,2.6)
   if(n%2===0){
    cyl(p,iron,x,2.7,z,.055,.097,5.4)
    box(p,iron,x-.53*d,5.369,z,1.22,.097,.116)
    box(p,bulb,x-d,5.268,z,.62,.096,.34)
   }

  }

  if(bridge||strip&&d<0||c==='J'&&d<0)for(let n=0;n<11;n++){
   const h=3.56+Math.cos(n*7.93)*3
   box(p,'wall:767671',d*(31+n%4),h/2-1,n*5-26,5,h+2,4.4)
   for(let j=0;j<3;j++)box(p,j%2?glass:bulb,d*(28.41+n%4),h-1,n*5-27+j,.135,.47,.64)
  }
 }
 if(bridge||station){
  for(let i=-4;i<=4;i++)for(let j of [-1,1]){
   box(p,iron,j*4.9,.017,i*5.4,9.62,.012,.054)
   if(bridge)box(p,0xd9d6c7,j*11.78,.027,i*5.4,.124,.021,5.4)
  }
 }
 if(station)for(let i of [-1]){
  const g=group(p,0,0,i*10)
  label(g,'여수EXPO　│　나가는 곳　↑',0,3.77,0,5.18,.862,'#16385b')
  for(let j of [-1,1])box(g,iron,j*1.92,6,0,.065,4.54,.071)
 }

 if(station||c==='G'){
  for(let a of [-1,1]){
   box(p,'metal:767d76',a*7.36,8.4,-7,15,.19,34).rotation.z=-a*.18
   for(let j=-3;j<=1;j++){
    box(p,iron,a*7.36,8.21,j*7,15,.29,.134).rotation.z=-a*.18
    box(p,bulb,a*5,7.11,j*7,3,.061,.206)
   }
  }
 }
 if(c==='J')for(let n of [-9,2,10])for(let d of [-.34,.34])box(p,iron,n+d,5.13,0,.036,.038,82)
 if(strip)for(let z=-18;z<=18;z+=9){
  for(let j=-12;j<=12;j++){
   const h=4.75+j*j*.008
   beam(p,tire,[j,h,z],[j+1,4.75+(j+1)**2*.008,z],.012)
   ball(p,j%3?amber:bulb,j,h-.116,z,.076,.094,.076,6)
  }
 }
 for(let sign of [-1,1]){
  for(let d of [-1,1])box(p,iron,d*3.8,2.32,sign*23.49,.212,4.64,.242)
  label(p,sign===1?'안전지대':k.name+'　 /　 탈출',0,4.14,sign*23.49,7.83,1.23,sign===1?'#266448':'#1a526a','#ffead7',sign===1?pi:0)
  for(let i=-3;i<=3;i++)box(p,iron,i*4,.623,sign*24.23,3.98,1.236,.18)
 }
}
function beacon(p,v,color,title){
 const g=group(p,v.x,0,v.z)
 const ring=mesh(g,new T.TorusGeometry(.78,.026,6,36),color,0,.052,0);ring.rotation.x=pi/2
 box(g,iron,0,.53,0,.51,1.03,.37,.033);box(g,color,0,1,0,.558,.125,.412)
 label(g,title,0,1.44,.11,1.531,.337,'#253638')
 return g
}
export function outskirts(scene,tree,wet){
 let active=null
 function build(c){
  const root=group(scene,517,0,-95),fixed=group(root)
  backdrop(fixed,c,tree,wet)
  skyline19(fixed,c);district20(fixed,c)
  if(c==='G')arcade22(fixed)
  sectors[c].blocks.forEach((b,i)=>sceneBlock(fixed,b,i,tree))
  registerScenery(fixed,'18'+c)
  batch(fixed);prune(fixed)
  const detail=group(root);wear19(detail,c);batch(detail);prune(detail)
  const panel=beacon(root,station18(c),'lit:ffcf54','제어 장치')
  const exit=beacon(root,exit18,'lit:6be3ff','탈출')
  const home=beacon(root,{...base18,x:-1.89},'lit:84edad','안전지대')
  const rescue=beacon(root,rescue18,'lit:ff9853','구조 신호')
  const crates=[0,1].map(()=>beacon(root,{x:0,z:0},'lit:d4a7ed','보급'))
  const shutter=group(root,6.88,0,-9.14)
  if(c==='G'){
   for(let j=0;j<13;j++)box(shutter,j===5?0xd18e38:'metal:65777c',0,.125+j*.207,0,5.49,.192,.109)
   box(shutter,iron,0,.071,0,5.53,.124,.154)
   label(shutter,'비상 전원 필요',0,1.57,.07,2.43,.467,'#742e20')
   batch(shutter);prune(shutter)
  }
  return {fixtures:fixtures22(root,c),mist:c==='G'?coldMist(root):null,update20:changes20(root,c),root,panel,exit,home,rescue,crates,c,detail,shutter}
 }
 return (s,t,high)=>{
  const a=s.room?.front?s.expedition18:null
  if(active&&active.c!==a?.c){
   active.root.removeFromParent()
   active.root.traverse(o=>{if(o.isPoints){o.material.dispose();o.geometry.dispose()}if(o.isMesh&&!o.userData.keep)o.geometry.dispose()})
   unloadDistrict(active.c);active=null
  }
  if(!a)return
  const q=active??=build(a.c)
  q.fixtures(a,q);q.mist?.(s,t,high);q.update20(a);q.detail.visible=high||a.c==='L';q.root.visible=true;q.panel.visible=!a.cleared;q.rescue.visible=!a.aided
  q.shutter.visible=!!a.cold19&&(!a.cleared||!!a.task19)
   q.exit.visible=a.cleared&&!a.task19
   q.panel.visible=!a.cleared||!!a.task19
   const p=a.task19||station18(a.c)
   q.panel.position.set(p.x,0,p.z)
  q.crates.forEach((g,i)=>{const p=a.crates[i];g.visible=!p.used;g.position.set(p.x,0,p.z)})
 }
}
