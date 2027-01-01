import {T,group,mesh,box,cyl,ball,label,beam,batch,shadow} from './art.js'
import {wheel23,paint35,glass23} from './motors23.js'
import {pilotHands} from './cockpit24.js'
import {skin43} from './skin43.js'
import {specials43} from './mobility43.js'
const carbon='metal:21232b:.44',chrome='metal:bcbdba:.27',rubber='leather:22252a',white='lit:fff3d0',red='lit:ff301f',ice='lit:a2faff'
const leftRight=[-1,1],pi=Math.PI
function place(root,v){
 root.position.set(v.x,v.y35||0,v.z)
 root.rotation.set(v.lean35||0,-v.yaw,v.roll35||0,'YXZ')
}
function coupe(scene,kind,spec){
 const ares=kind==='ares',electric=kind==='nebula',track=kind==='basilisk'
 const root=group(scene),frame=group(root),shell=group(frame),lights=group(frame),stop=group(frame),wing=group(frame,0,.924,1.93)
 const paint=paint35(spec.color),stripe=electric?ice:ares?chrome:track?0xfbb544:0x22242a
 const front=ares?-.74:-.96,tail=track?.73:electric?1.17:.97,roof=spec.roof
 shadow(root,0,.021,0,2.83,5.6)
 // 낮은 앞 범퍼에서 뒷바퀴까지 이어지는 곡면.
 skin43(shell,paint,[[-2.255,.712,.18,.426],[-2.17,.892,.146,.535],[-1.88,.946,.147,.62],[-1.45,.908,.216,.715],[-.95,.956,.16,.772],[-.4,.944,.14,.788],[.614,.953,.15,.822],[1.29,.942,.194,.887],[1.83,.964,.186,.867],[2.153,.927,.24,.83],[2.236,.793,.29,.772]])
 // 앞·뒤 유리와 루프를 분리해 실내 시점에서 차체가 시야를 가리지 않게 한다.
 skin43(shell,glass23,[[front,.779,.702,.766],[front+.12,.788,.71,.875],[-.206,.656,.738,roof-.035],[.135,.677,.744,roof],[tail-.32,.666,.786,roof-.03],[tail+.31,.784,.798,.886]])
 skin43(shell,carbon,[[-.215,.63,roof-.055,roof-.026],[.054,.674,roof-.045,roof+.001],[tail-.29,.61,roof-.08,roof-.021]])
 const wheels=[]
 for(const d of leftRight){
  for(const z of [-1.42,1.383]){
   const {tyre,hub,front}=wheel23(root,d*.857,z)
   wheels.push({tyre,hub,front})
   const lip=group(shell,d*.91,0,z)
   for(let i=0;i<10;i++){
    const a=i*pi/10,b=(i+1)*pi/10
    beam(lip,paint,[0,.362+.376*Math.sin(a),.394*Math.cos(a)],[0,.362+.376*Math.sin(b),.394*Math.cos(b)],.046,7)
   }
   box(hub,'metal:b94022',d*.145,.073,-.175,.032,.19,.071,.014)
  }
  beam(shell,paint,[d*.79,.741,front],[d*.603,roof-.044,-.178],.042)
  beam(shell,paint,[d*.635,roof-.071,tail-.365],[d*.815,.809,tail+.372],.089)
  beam(shell,chrome,[d*.797,.794,front+.095],[d*.817,.837,tail],.012)
  box(shell,carbon,d*.93,.187,-.03,.092,.086,2.01,.023)
  beam(shell,stripe,[d*.956,.229,-1.026],[d*.962,.321,.81],.018)
  box(shell,carbon,d*.955,.544,.75,.03,.31,.453,.015).rotation.x=.34
  box(shell,chrome,d*.865,.744,.394,.033,.035,.159,.011)
  beam(shell,carbon,[d*.824,.76,front+.3],[d*.988,.886,front+.293],.026)
  ball(shell,paint,d*1.051,.891,front+.284,.127,.062,.093,12)
  ball(shell,chrome,d*1.048,.888,front+.35,.098,.043,.013)
  box(shell,rubber,d*.411,.881,.402,.522,.593,.153,.07).rotation.x=.265
  box(shell,rubber,d*.411,1.119,.478,.294,.184,.122,.035)
  box(shell,paint,d*.421,.878,.303,.041,.455,.033).rotation.x=.265
  // 주간 주행등과 차폭등, 그릴, 앞 스플리터.
  box(shell,carbon,d*.642,.469,-2.136,.42,.114,.071,.018).rotation.y=d*-.235
  for(let j=0;j<(track?3:2);j++){
   beam(shell,electric?ice:white,[d*(.468+j*.077),.456,-2.201+j*.01],[d*(.548+j*.087),.501,-2.175+j*.013],.015)
   box(lights,white,d*(.571+j*.096),.475,-2.179+j*.012,.078,.045,.018)
  }
  box(shell,carbon,d*.65,.271,-2.189,.36,.131,.065,.017)
  box(shell,carbon,d*.707,.181,-2.109,.418,.042,.304)
  if(ares||track){
   for(const z of [-1.612,1.697])box(shell,stripe,d*.108,z<0?.675:.878,z,.106,.016,z<0?.8:.579).rotation.x=z<0?-.177:.064
  }
  box(shell,carbon,d*.635,.64,2.189,.599,.145,.076,.022)
  if(ares){
   for(const x of [.495,.735])mesh(shell,new T.TorusGeometry(.058,.016,5,18),red,d*x,.647,2.237)
  }else{
   for(let j=0;j<(track?3:1);j++)box(shell,electric?ice:red,d*(track?.48+j*.144:.624),.64,2.231,track?.091:.522,.033,.017,.005).rotation.z=d*(track?-.34:.063)
  }
  box(stop,red,d*.581,.683,2.237,.477,.045,.023)
  if(!electric)for(const x of track?[.142,.337]:[.71]){
   cyl(shell,chrome,d*x,.333,2.214,.083,.094,.151,12).rotation.x=pi*.5
   cyl(shell,0x171718,d*x,.333,2.296,.062,.062,.015,12).rotation.x=pi*.5
  }
  if(track||kind==='veloce'){
   box(wing,carbon,d*.509,.012,-.072,.059,.268,.117,.01).rotation.x=.355
   box(wing,paint,d*.93,.175,0,.044,.158,.404,.02)
  }
 }
 if(electric)box(shell,ice,0,.65,2.245,1.649,.018,.012)
 box(shell,carbon,0,.294,-2.253,.816,.148,.085,.041)
 box(shell,carbon,0,.173,-2.204,1.614,.04,.263,.019)
 box(shell,carbon,0,.274,2.107,1.803,.133,.275,.042)
 for(let j=-3;j<=3;j++)box(shell,carbon,j*.204,.208,2.106,.039,.172,.353).rotation.x=-.144
 label(shell,({ares:'여수 18  2050',veloce:'여수 20  0717',nebula:'여수 19  0430',basilisk:'여수 22  1106'})[kind],0,.495,2.251,.458,.124,electric?'#bce0ed':'#eeead8','#122636')
 box(shell,red,0,.863,tail+.327,.468,.025,.048)
 box(wing,carbon,0,track||kind==='veloce'?.155:-.065,0,1.878,.048,track?.312:.237,.022)
 const steering=mesh(frame,new T.TorusGeometry(.143,.017,6,24),rubber,-.405,.89,-.284),hands=pilotHands(frame,steering,.143)
 box(steering,chrome,0,0,0,.264,.044,.025)
 cyl(steering,carbon,0,0,.016,.067,.061,.041,12).rotation.x=pi*.5
 box(shell,carbon,0,.788,-.481,1.591,.139,.433,.046)
 box(shell,0x102432,-.404,.885,-.452,.343,.13,.117,.02)
 for(let j=0;j<12;j++)box(shell,j>8?red:ice,-.522+j*.021,.902,-.387,.012,.02+j*.003,.014)
 const mirror=mesh(frame,new T.PlaneGeometry(.244,.062),new T.MeshBasicMaterial({color:0x304450}),.046,1.171,-.304)
 const door=group(frame,-.931,.553,-.85)
 box(door,paint,0,-.016,.598,.056,.326,1.203,.021)
 const crack=group(frame)
 for(let i=0;i<7;i++)beam(crack,chrome,[.33,.921,front+.248],[.33+.187*Math.cos(i*1.8),.921+.119*Math.sin(i*1.8),front+.248+.148*Math.sin(i*1.8)],.004)
 batch(shell);batch(stop);batch(lights);batch(wing);batch(crack)
 const grip=new T.Vector3()
 return (v,t,lit,pilot,reduce,cab,rain,entry=1)=>{
  place(root,v)
  const speed=Math.abs(v.v)
  frame.rotation.set(reduce?0:v.tilt*.046,0,reduce?0:-v.steer*Math.min(.063,speed*.003))
  for(const {hub,tyre,front} of wheels){hub.rotation.y=front?-v.steer*.396:0;tyre.rotation.x=-v.spin*.848}
  door.rotation.x=-(ares?.42:.936)*Math.sin(pi*entry)
  steering.rotation.z=-v.steer*1.95
  hands(cab,v.steer)
  stop.visible=!!v.brake;lights.visible=lit;crack.visible=!!v.glass
  wing.rotation.x=(track||electric)&&!reduce?-.07-(v.brake?.292:Math.min(.158,speed*.003)):0
  return {wheel:steering,radius:.143,mirror,handle:door.localToWorld(grip.set(0,.061,.724)),height:1.069,sit:.431,eye:[1.085,.119],x:-.405,z:.194,up:-.26,back:.256}
 }
}

function motorcycle(scene,kind,spec){
 const root=group(scene),frame=group(root),shell=group(frame),bar=group(frame,0,1.094,-.467),light=group(frame),stop=group(frame)
 const sport=kind==='sport'||kind==='hyper',hyper=kind==='hyper',trail=kind==='trail',trike=kind==='trike',glide=kind==='glide',ev=kind==='volt'
 const paint=paint35(spec.color),accent=hyper?0xffc234:ev?ice:0xe7e3cd
 shadow(root,0,.021,0,trike?1.94:1.27,2.65)
 const wheels=[]
 for(const [z,x] of trike?[[-.805,0],[.807,-.534],[.807,.534]]:[[-.805,0],[.807,0]]){
  const front=z<0,hub=group(root,x,.333,z),t=group(hub)
  const w=front?.068:sport||trike?.113:.087
  mesh(t,new T.TorusGeometry(.334-w,w,7,26),rubber).rotation.y=pi*.5
  mesh(t,new T.TorusGeometry(.204,.027,6,22),paint).rotation.y=pi*.5
  for(let j=0;j<(trail?14:7);j++){
   const a=(trail?1:2)*pi*j/7
   beam(t,chrome,[0,.045*Math.cos(a+.4),.045*Math.sin(a+.4)],[0,.197*Math.cos(a),.197*Math.sin(a)],trail?.011:.022)
  }
  if(trail)for(let j=0;j<18;j++){
   const a=pi*j/9
   box(t,carbon,0,.333*Math.cos(a),.333*Math.sin(a),.13,.024,.04).rotation.x=a
  }
  cyl(t,chrome,0,0,0,.053,.053,w*2+.09,12).rotation.z=pi*.5
  cyl(t,carbon,x<0?-.052:.052,0,0,.135,.135,.025,16).rotation.z=pi*.5
  batch(t)
  wheels.push({t,front,hub})
  box(hub,0xbd4d23,.082,.069,-.091,.028,.084,.041,.01)
  if(trike&&!front){
   box(shell,paint,x,.682,z,.287,.099,.63,.042)
   box(shell,red,x,.677,z+.32,.205,.042,.044)
  }
 }
 // 스윙암, 앞 포크와 제동 디스크.
 if(trike)cyl(shell,carbon,0,.326,.807,.053,.053,1.11,9).rotation.z=pi*.5
 box(shell,rubber,0,.794,.305,.352,.149,.662,.053)
 if(!glide)ball(shell,paint,0,.837,-.259,.23,.197,.348,14)
 if(!ev&&!glide){
  for(let j=0;j<6;j++)box(shell,j%2?carbon:chrome,0,.421+j*.044,-.065,.347,.035,.377)
 }else{
  box(shell,carbon,0,.363,.012,.411,.211,.716,.032)
  for(let j=0;j<5;j++)box(shell,ev?ice:chrome,-.208,.386,-.208+j*.091,.019,.065,.038,.005)
 }
 for(const d of leftRight){
  beam(shell,chrome,[d*.128,.33,-.805],[d*.099,1.148,-.434],.031)
  beam(shell,trail?paint:carbon,[d*.132,.333,-.805],[d*.122,.618,-.674],.043)
  beam(shell,carbon,[d*.143,.34,.817],[d*.123,.41,-.234],.031)
  beam(shell,paint,[d*.12,.373,.723],[d*.132,.86,.532],.028)
  beam(shell,carbon,[d*.146,.375,.12],[d*.111,.811,.68],.033)
  beam(shell,chrome,[d*.122,.474,.618],[d*.143,.751,.351],.04)
  for(let j=0;j<6;j++)cyl(shell,accent,d*.142,.494+j*.039,.593-j*.037,.057,.057,.019,9).rotation.x=-.75
  if(!ev&&!glide){
   beam(shell,chrome,[d*.15,.329,-.193],[d*.252,.29,.486],.027)
   if(!trike){
    beam(shell,carbon,[d*.256,.304,.387],[d*.28,sport?.636:.441,1.009],.068)
    beam(shell,chrome,[d*.28,sport?.636:.441,1.009],[d*.285,sport?.668:.452,1.079],.049)
   }
  }
  beam(bar,carbon,[0,0,0],[d*.417,.035,.062],.021)
  beam(bar,rubber,[d*.289,.026,.045],[d*.426,.04,.066],.027)
  beam(bar,chrome,[d*.227,.022,.039],[d*.39,.205,-.053],.011)
  ball(bar,carbon,d*.399,.207,-.048,.079,.052,.025)
  ball(bar,chrome,d*.399,.207,-.035,.064,.046,.018)
  if(sport||ev){
   const side=group(shell,d*.209,0,0)
   skin43(side,paint,[[-.884,.028,.887,.956],[-.622,.066,.546,1.037],[-.36,.069,.29,.881],[.135,.021,.241,.465]])
   beam(side,accent,[d*.062,.918,-.693],[d*.066,.671,-.29],.023)
   for(let j=0;j<3;j++)box(side,carbon,d*.066,.61+j*.074,-.464,.012,.034,.16).rotation.x=.26
  }
  if(trike||glide)box(shell,paint,d*.257,.63,.592,.199,.338,.62,.045)
  box(shell,'lit:ea963e',d*.167,.854,.91,.038,.032,.065)
 }
 skin43(shell,paint,[[.304,.122,.657,.789],[.665,.193,.742,sport?1.023:.893],[1.007,.141,.799,sport?1.045:.92]])
 if(sport||ev){
  skin43(shell,paint,[[-1.007,.123,.835,.979],[-.739,.247,.724,1.068],[-.514,.203,.733,1.017]])
  skin43(shell,glass23,[[-.871,.182,.941,1.064],[-.534,.166,.971,1.227]])
  for(const d of leftRight)beam(shell,ev?ice:white,[d*.026,.889,-1.01],[d*.165,.957,-.953],.025)
 }else if(glide){
  skin43(shell,paint,[[-.89,.185,.722,1.073],[-.646,.259,.319,1.137],[-.462,.201,.292,.923]])
  skin43(shell,glass23,[[-.739,.243,1.08,1.12],[-.536,.25,1.104,1.361]])
  box(shell,white,0,.967,-.897,.291,.097,.065,.029)
 }else{
  box(shell,paint,0,trail?.802:.72,-.889,.196,.061,.533,.027).rotation.x=.084
  cyl(shell,carbon,0,.978,-.739,.126,.126,.146,16).rotation.x=pi*.5
  cyl(shell,white,0,.978,-.821,.101,.101,.021,16).rotation.x=pi*.5
 }
 box(light,white,0,.906,-1.016,.128,.05,.019,.009)
 box(shell,carbon,0,.71,.955,.304,.192,.054,.014)
 label(shell,'여수 '+String(spec.kmh).padStart(3,'0'),0,.737,.985,.272,.104,'#eee7d0','#183040')
 box(shell,red,0,.876,1.018,.214,.026,.027)
 box(stop,red,0,.901,1.022,.241,.039,.036)
 box(bar,carbon,0,.064,-.05,.186,.095,.062,.016)
 box(bar,ice,0,.064,-.008,.113,.038,.019)
 const cargo=box(frame,rubber,0,1.117,.689,.379,.293,.325,.046)
 batch(shell);batch(bar);batch(light);batch(stop)
 const grip=new T.Vector3()
 return (v,t,lit,pilot,reduce)=>{
  place(root,v)
  const roll=pilot&&!reduce?-v.steer*Math.min(trike?.063:sport?.31:.223,Math.abs(v.v)*.024):0
  frame.rotation.set(reduce?0:v.tilt*.066,0,roll)
  bar.rotation.y=-v.steer*.352
  for(const {hub,front,t} of wheels){hub.rotation.y=front?-v.steer*.36:0;t.rotation.x=-v.spin*.897}
  light.visible=lit;stop.visible=!!v.brake;cargo.visible=!!v.cargo
  return {bike:true,wheel:bar,handle:bar.localToWorld(grip.set(-.338,0,.061)),grips:[.355,.043,.06],radius:.34,x:0,z:.146,height:1.539,roll,lean:sport?-.383:glide?-.159:-.285,up:-.26,back:-.53}
 }
}
export const specialModels43=Object.fromEntries(Object.entries(specials43).map(([id,spec])=>[id,scene=>(spec.open?motorcycle:coupe)(scene,id,spec)]))
