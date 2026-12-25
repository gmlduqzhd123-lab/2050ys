import {group,box,cyl,beam,ball,label,mesh,batch,shadow,T} from './art.js'
const metal='metal:b3b8aa',steel='metal:4a5659',rubber=0x232727,tan='leather:533f31',red='lit:ff482c'

export function medicalCab34(g,h){
 const cream='metal:dedecd',orange='metal:b8492b',blue=0x203443
 box(g,cream,0,1.5,1.24,1.96,1.37,1.93,.07)
 for(const side of [-1,1]){
  box(g,orange,side*.985,1.07,1.24,.027,.17,1.82)
  box(g,blue,side*.984,1.76,1.24,.03,.474,1.32,.014)
  label(g,'응급 구조',side*1.003,1.74,1.24,1.24,.31,'#152d33','#fff3db',side*Math.PI/2)
  box(g,blue,side*.436,1.57,h+.012,.756,.67,.026,.013)
  box(g,orange,side*.43,1.03,h+.017,.79,.121,.032)
  for(let j=0;j<4;j++)box(g,j%2?'lit:d49543':'lit:e5d496',side*(.157+j*.159),1.07,h+.04,.095,.137,.012).rotation.z=side*-.53
  box(g,'lit:cf5236',side*.861,1.68,h+.022,.044,.541,.02)
  box(g,steel,side*.058,1.287,h+.035,.046,.08,.05)
  box(g,steel,side*.556,1.96,.174,.43,.07,.32)
  box(g,side===1?red:'lit:91d4fd',side*.556,2.04,.174,.41,.134,.28,.032)
 }
 box(g,steel,0,1.48,h+.025,.025,1.31,.026)
 label(g,'긴급 이송',0,2.024,h+.043,1.27,.224,'#e8e0d5','#823a30')
}

// box를 주면 뒤에 배달통을 실은 오토바이가 된다.
export function bike34(scene,box35=false){
 const body=box35?0xb93a2a:'metal:c37536'
 const root=group(scene),frame=group(root),skin=group(frame),handle=group(frame,0,1.146,-.452)
 shadow(root,0,.025,0,1.06,2.57)
 const wheels=[]
 for(const side of [-1,1]){
  const y=.334,z=side*.824
  const axle=group(root,0,y,z),t=group(axle)
  mesh(t,new T.TorusGeometry(.263,.076,7,24),rubber).rotation.y=Math.PI/2
  mesh(t,new T.TorusGeometry(.184,.027,5,18),metal).rotation.y=Math.PI/2
  cyl(t,steel,0,0,0,.077,.077,.202,10).rotation.z=Math.PI/2
  for(let j=0;j<12;j++){
   const a=Math.PI*j/6
   beam(t,metal,[0,0,0],[0,Math.cos(a)*.18,Math.sin(a)*.18],.008,4)
  }
  for(const s of [-1,1]){
   beam(skin,side<0?metal:steel,[s*.123,y,z],[s*.103,side<0?1.114:.58,side<0?-.47:.15],.032)
   beam(skin,steel,[s*.137,.471,.088],[s*.09,.925,-.52],.029)
   beam(skin,steel,[s*.137,.471,.088],[s*.133,.83,.677],.027)
  }
  batch(t);wheels.push({axle,t})
 }
 ball(skin,body,0,.868,-.248,.215,.193,.321,12)
 cyl(skin,metal,0,1.055,-.231,.051,.046,.018,12)
 box(skin,tan,0,.813,.28,.351,.136,.743,.055)
 box(skin,rubber,0,.78,.81,.42,.184,.371,.043)
 label(skin,box35?'여수 배달 7':'여수 04',0,.739,1.005,.34,.126,'#e7e2bc','#213a37')
 for(let j=0;j<7;j++)box(skin,j%2?rubber:steel,0,.461+j*.041,-.071,.397,.038,.316)
 box(skin,steel,0,.42,-.062,.306,.165,.425,.036)
 for(const s of [-1,1]){
  box(skin,body,s*.275,.731,.682,.227,.419,.51,.05)
  for(const z of [.56,.82])box(skin,tan,s*.275,.735,z,.235,.433,.043)
  beam(skin,metal,[s*.131,.33,-.16],[s*.285,.29,.76],.036)
  beam(skin,steel,[s*.28,.37,.51],[s*.286,.43,1.086],.074)
  beam(skin,rubber,[0,.302,-.16],[s*.32,.302,-.16],.029)
  beam(handle,rubber,[0,0,0],[s*.387,.055,.071],.022)
  beam(handle,metal,[s*.248,.03,.03],[s*.357,.256,-.035],.009)
  ball(handle,steel,s*.363,.256,-.035,.076,.051,.023)
  box(skin,0xe29942,s*.167,.938,-.733,.06,.055,.068)
 }
 cyl(skin,steel,0,.99,-.651,.129,.129,.18,14).rotation.x=1.57
 const lamp=cyl(frame,'lit:fff2cb',0,.99,-.749,.11,.11,.024,14);lamp.rotation.x=1.57
 const brake=box(frame,red,0,.851,1.013,.258,.044,.041)
 const bag=box(frame,0x624330,0,1.039,.768,.378,.251,.32,.027)
 if(box35){
  box(skin,0xe9e2d0,0,1.19,.77,.56,.54,.52,.04);box(skin,body,0,1.455,.77,.585,.05,.545,.02);box(skin,steel,0,1.19,1.034,.1,.05,.02)
  for(const s of [-1,1])label(skin,'오동도 분식',s*.284,1.2,.77,.46,.19,'#e9e2d0','#a5301f',s*Math.PI/2)
  label(skin,'배달',0,1.32,1.036,.3,.15,'#e9e2d0','#a5301f');box(handle,steel,.12,.075,.055,.085,.15,.016,.01).rotation.x=-.5;box(handle,'lit:3c7f92',.12,.08,.064,.07,.13,.008).rotation.x=-.5
 }
 batch(skin);batch(handle)
 const grip=new T.Vector3()
 return (v,t,lights,pilot,reduce)=>{
  root.position.set(v.x,v.y35||0,v.z);root.rotation.set(v.lean35||0,-v.yaw,v.roll35||0,'YXZ')
  handle.rotation.y=-v.steer*.38
  frame.rotation.z=pilot&&!reduce?-v.steer*Math.min(.21,Math.abs(v.v)*.021):0
  frame.rotation.x=reduce?0:v.tilt*.071
  for(const {axle,t} of wheels){axle.rotation.y=axle.position.z<0?-.365*v.steer:0;t.rotation.x=-v.spin}
  lamp.visible=lights;brake.visible=v.brake||lights;bag.visible=!!v.cargo&&!box35
  return {bike:true,wheel:handle,handle:handle.localToWorld(grip.set(-.33,0,.061)),radius:.35,x:0,z:.144,height:1.546,roll:frame.rotation.z,...(box35?{back:-.7,up:-.3}:null)}
 }
}
