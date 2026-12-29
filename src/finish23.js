import {T,group,box,cyl,beam,ball,mesh,mat,batch} from './art.js'
import {melee} from './gear19.js'
const rim='metal:c0b6a2:.32',dark='metal:394041:.42',bronze='metal:b7834d:.38',grip='leather:302c29',stripe='metal:c6622d'
const axis=(g,c,y,z,r,l,x=0)=>cyl(g,c,x,y,z,r,r,l,16).rotateX(Math.PI/2)
const ring=(g,c,x,y,z,r,w)=>mesh(g,new T.TorusGeometry(r,w,6,20),c,x,y,z)
export function device23(p,i,scale=1){
 const g=group(p);g.scale.setScalar(scale)
 const glow=['lit:84ffdf','lit:ffd164','lit:bfa0ff','lit:f79052'][i]
 ring(g,dark,0,0,0,1,.132);ring(g,bronze,0,0,.079,.924,.05)
 for(let j=0;j<12;j++){
  const k=group(g);k.rotation.z=j*Math.PI/6
  box(k,j%3?rim:bronze,0,.986,0,.18,.29,.32,.036)
  box(k,j%2?dark:glow,0,.86,.164,.086,.24,.04)
 }
 if(i===1){
  mesh(g,new T.IcosahedronGeometry(.53,1),glow)
  for(let d of [-1,1])ring(g,bronze,0,0,0,.71,.054).rotation.y=d*.87
 }else if(i===2){
  for(let j=-1;j<=1;j++)ring(g,glow,0,j*.22,.123,.54,.065).scale.y=.3
 }else for(let i=-2;i<=2;i++)box(g,glow,i*.23,0,.125,.13,1.18-.38*Math.abs(i),.17)
 batch(g);return g
}
const muzzle={8:.199,9:.581,10:.603,14:.313,15:.4,16:.828,17:.81}
export function machine23(g,i){
 const blade=melee(i),accent=i===9||i===16?'wood:b87744':i===17?'metal:508e87':i===15?'metal:ac6332':bronze
 const slides=group(g),wear=group(g)
 if(i===4){
  for(let j=0;j<14;j++)cyl(g,j===11?stripe:grip,0,-.114+j*.015,0,.024,.025,.014,14)
  for(let j=0;j<3;j++)box(g,rim,.023,.322+j*.025,0,.004,.012,.024).rotation.x=.36
 }else if(i===9){
  for(let j=0;j<4;j++){
   const z=-.107+j*.036
   cyl(g,stripe,-.048,.052,z,.013,.013,.076,9)
   cyl(g,bronze,-.048,.089,z,.014,.014,.014,9)
  }
  box(g,grip,-.047,.049,-.053,.038,.029,.153,.004)
 }else if(i===8){
  for(const d of [-1,1]){
   for(let j=0;j<8;j++)box(g,grip,d*.031,-.083+j*.011,.012,.006,.005,.057).rotation.x=.26
   axis(slides,rim,.09,.054,.004,.008,d*.017)
  }
  box(slides,grip,0,.087,.045,.052,.04,.01,.003)
 }
 if(i===8){
  // Bevelled ejection port and luminous rear notch ride on the slide.
  for(const side of [-1,1]){
   box(slides,bronze,.027*side,.109,-.024,.006,.003,.117)
   box(slides,'lit:98eac7',.017*side,.101,.063,.006,.004,.003)
   for(let n=0;n<6;n++)box(slides,dark,side*.035,.084,-.132+.007*n,.003,.03,.003).rotation.x=.26
  }
  box(slides,grip,.009,.109,-.057,.032,.004,.041)
  axis(g,bronze,.11,-.057,.006,.031,.013)
 }else if(i===9){
  for(const z of [-.231,-.419])axis(slides,bronze,.029,z,.048,.009)
  for(const side of [-1,1])box(slides,grip,.042*side,.007,-.331,.009,.025,.163,.004)
  for(let j=0;j<6;j++)box(g,dark,0,.108,-.115+j*.023,.064,.009,.012)
  box(g,'lit:ff6a32',0,.122,-.54,.006,.005,.032)
 }else if(i===16){
  for(let j=0;j<2;j++){
   ring(g,dark,0,.171,-.053-j*.109,.04,.006)
   for(const side of [-1,1])axis(g,rim,.171,-.038-j*.109,.004,.009,.04*side)
  }
  for(let j=0;j<8;j++)axis(g,j%3?grip:bronze,.069,-.66+j*.009,.025,.008)
 }else if(i===13){
  const edge=new T.Shape()
  edge.moveTo(.048,.63);edge.lineTo(.144,.688)
  edge.quadraticCurveTo(.182,.593,.143,.471);edge.lineTo(.057,.528);edge.closePath()
  mesh(g,new T.ExtrudeGeometry(edge,{depth:.052,bevelSegments:1,bevelThickness:.003,bevelSize:.004}),rim,0,0,-.026)
  for(let j=0;j<7;j++)cyl(g,j%2?grip:stripe,0,.452+j*.01,0,.033,.034,.009,10)
 }else if(i===4){
  for(let j=0;j<8;j++)cyl(g,j%3?'cloth:8a6738':grip,0,.148+j*.011,0,.026,.026,.012,10).rotation.z=.117
  for(let j=0;j<4;j++)box(g,bronze,0,.424+j*.011,.026,.028,.004,.004).rotation.z=.35
 }
 if(!blade&&muzzle[i]){
  const length=muzzle[i],radius=i===8?.017:i===9?.029:.021
  for(let j=0;j<3;j++)axis(g,j===1?rim:dark,i===8?.079:.069,-length+.012+j*.009,radius,.006)
  for(const side of [-1,1]){
   for(let n=0;n<5;n++)box(slides,n===4?rim:dark,side*.034,.082,-.006+.009*n,.003,.023,.003).rotation.x=-.29
   beam(g,rim,[side*.028,.094,-.149],[side*.028,.096,-.093],.0013)
  }
 }
 // Worn, blued edges, inset screws and paired sight dots face the player.
 if(i===8||i===9){
  for(const side of [-1,1]){
   box(slides,rim,side*.033,.103,-.043,.002,.002,.15)
   for(const z of [-.106,.012]){
    cyl(g,dark,side*.036,.064,z,.007,.007,.004,10).rotation.z=Math.PI/2
    box(g,rim,side*.039,.064,z,.001,.002,.009).rotation.x=side*.73
   }
   for(let j=0;j<4;j++)box(g,i===9?bronze:rim,.031*side,.073,-.086-j*.011,.003,.008,.004).rotation.x=.29
  }
  if(i===8){
   box(slides,dark,0,.083,.053,.061,.046,.012,.004)
   box(slides,grip,0,.086,.06,.046,.026,.004)
   axis(slides,rim,.086,.064,.007,.003)
   box(slides,grip,0,.086,.067,.009,.002,.001).rotation.z=.46
   box(g,grip,0,-.113,.015,.066,.014,.077,.005)
  }else{
   for(let j=0;j<8;j++)box(g,bronze,0,.1,-.27-j*.032,.009,.016,.012)
   for(const side of [-1,1])beam(g,rim,[.018*side,.083,-.239],[.018*side,.083,-.545],.002)
  }
 }else if(i===4){
  for(let j=0;j<6;j++)cyl(g,j%2?stripe:grip,0,.143+j*.014,0,.025,.025,.013).rotation.z=.19
  for(let j=0;j<5;j++)cyl(g,rim,0,.581+j*.006,0,.0354,.0354,.002)
 }
 const worn=()=>{for(let n=0;n<10;n++){
  const q=(n%5)*.013
  if(blade)box(wear,n%2?rim:stripe,.003,.16+q+(n>4?.18:0),.023,.022,.003,.002).rotation.z=.32
  else box(wear,n%3?rim:stripe,.012-.009*(n%4),.102,-q-(n>4?.048:0),.014,.001,.002).rotation.y=.42*n
 }}
 worn()
 if(blade){
  for(let d of [-1,1]){
   for(let j=0;j<6;j++)box(g,j===0?bronze:'cloth:70594a',0,-.083+j*.027,d*.026,.033,.009,.005,.002).rotation.z=d*.33
   for(let j=0;j<2;j++)axis(g,rim,.033-j*.103,d*.029,.005,.004)
  }
  if(i===4){
   for(let j=0;j<3;j++)cyl(g,j===1?stripe:dark,0,.49-j*.028,0,.031,.031,.025,8)
   for(let j=0;j<7;j++)cyl(g,j%2?bronze:rim,0,.58+.006*j,0,.036,.036,.003)
  }else if(i===7){
   for(let d of [-1,1])cyl(g,'lit:89faff',d*.023,.595,0,.008,.008,.033)
   for(let j=0;j<7;j++)cyl(g,dark,0,.267+j*.021,0,.043,.043,.01)
  }else if(i===6){
   for(let j=0;j<9;j++)cyl(g,j%3?grip:stripe,0,.542-j*.009,0,.042,.042,.006)
  }else if(i===5||i===13){
   for(let d of [-1,1])for(let j=-1;j<=1;j++)axis(g,bronze,.556,d*(i===5?.024:.038),.009,.004,j*.032)
   for(let j=0;j<5;j++)cyl(g,j===2?stripe:dark,0,.38-j*.017,0,.033,.032,.012)
  }else if(i===11)box(g,bronze,0,.099,0,.091,.022,.061,.009)
  else for(let j=0;j<4;j++)cyl(g,stripe,0,.32-j*.036,0,.022,.022,.012)
 }else{
  const end=muzzle[i],pistol=i===8||i===14
  if(i!==10&&i!==17){
   for(let j=0;j<3;j++)axis(g,j===1?accent:dark,.069,-end+j*.017,.026,.016)
   axis(g,0x090e11,.069,-end-.01,.016,.006)
   box(g,dark,0,.107,-end+.029,.019,.035,.014)
   box(g,'lit:ffb947',0,.121,-end+.037,.007,.006,.004)
  }
  if(i!==16){
   for(let d of [-1,1]){
    box(g,dark,d*.023,.116,.034,.015,.03,.024,.003)
    axis(g,'lit:9fffd3',.119,.047,.003,.002,d*.023)
   }
  }
  for(let d of [-1,1]){
   box(g,accent,d*.033,.049,-.053,.005,.013,.069,.002)
   for(let j of [-1,1])cyl(g,rim,d*.036,.049,-.053+j*.029,.004,.004,.004,6).rotation.z=1.571
  }
  const trigger=ring(g,dark,0,-.014,-.066,.036,.005)
  trigger.rotation.y=1.57;trigger.scale.x=1.21
  box(g,bronze,0,-.007,-.052,.012,.047,.008,.003).rotation.x=.24
  if([8,15].includes(i)){
   box(slides,dark,0,.092,-.047,.069,.029,.195,.005)
   box(slides,rim,0,.107,-.058,.054,.003,.05)
   axis(slides,bronze,.104,-.056,.009,.035,.019)
   for(let j=0;j<8;j++)box(slides,0x20272b,0,.095,.028-j*.008,.072,.024,.003).rotation.x=.23
  }
  if(i===14){
   slides.position.set(0,.052,-.085)
   for(let n=0;n<6;n++){const a=n*Math.PI/3;axis(slides,bronze,.048*Math.sin(a),0,.017,.102,.048*Math.cos(a))}
   box(g,dark,0,.122,.037,.024,.052,.024,.005).rotation.x=.48
  }
  if(i===9)for(let j=0;j<12;j++)box(slides,j%4?accent:dark,0,.02,-.245-.015*j,.088,.095,.014,.006)
  if(i===16){
   for(let j=0;j<6;j++)axis(g,j===2?bronze:dark,.171,.058-j*.013,.045,.01)
   axis(g,'metal:40818a:.12',.171,.067,.033,.006)
   ring(g,bronze,0,.171,.071,.033,.0015)
   for(let j=0;j<7;j++)axis(g,'metal:92bcb6:.24',.171+j*.001,.071,.002,.001,-.015+.003*j)
   for(let j=0;j<18;j++){
    const a=j*Math.PI/9
    box(g,j%3?dark:rim,.045*Math.sin(a),.171+.045*Math.cos(a),.051,.003,.004,.022).rotation.z=-a
   }
   cyl(g,dark,0,.219,-.116,.026,.026,.036,16)
   beam(slides,rim,[0,.075,0],[.077,.032,-.014],.009);ball(slides,accent,.077,.032,-.014,.021,.021,.021)
  }
  if(i===17||i===10){
   for(let d of [-1,1]){
    if(i===10){cyl(g,dark,d*.368,.08,-.25,.053,.053,.03,18);cyl(g,bronze,d*.368,.08,-.25,.029,.029,.038,10)}
    else axis(g,'metal:60908a',.03,-.38,.042,.38,.043*d)
   }
   axis(slides,bronze,i===17?.144:.11,-.36,.011,.38)
  }
  for(const d of [-1,1]){
   for(let j=0;j<6;j++)box(g,j%3?dark:rim,.034*d,.068-j*.003,-.038-j*.008,.002,.0016,.011)
   axis(g,rim,.072,-end-.002,.004,.006,.018*d)
  }
  if(!pistol)for(let j=0;j<9;j++)box(g,j===8?accent:dark,0,.106,-.08-j*.016,.057,.013,.008)
 }
 if(i===8||i===9||i===16){
  const length=i===16?.48:i===9?.29:.12
  for(const side of [-1,1]){
   // Polished chamfers and chipped enamel on the sides facing the player.
   beam(slides,rim,[side*.029,.105,.042],[side*.029,.105,-length],.0016)
   for(let j=0;j<9;j++){
    const z=.033-.009*j
    beam(slides,j%3?0x282b2d:0xa8a296,[side*.036,.076,z],[side*.036,.099,z-.007],.0014,4)
   }
  }
  if(i===16){
   const lens=new T.MeshStandardMaterial({color:0x144e5b,roughness:.13,metalness:.52,emissive:0x0a3645})
   axis(g,lens,.171,.071,.027,.002)
   for(let j=0;j<7;j++)axis(g,rim,.171,-.176-j*.003,.041,.0013)
  }
  if(i===9){
   for(let j=0;j<7;j++)box(slides,'wood:865032',0,.015,-.265-j*.019,.078,.055,.014,.005)
  }
 }else if(i===13){
  for(let n=0;n<4;n++)box(g,'metal:c78a4f',.032,.548+n*.018,.039,.052,.003,.003)
  for(let n=0;n<8;n++)box(g,0xbeb3a2,.136,.53+n*.013,.034,.022,.002,.003).rotation.z=.16*n
 }
 // Rescue issue enamel, sling eyes and a stitched leather cheek pad.
 if(i===16||i===9){
  box(g,grip,0,.056,.212,.078,.038,.144,.011).rotation.x=.18
  for(const side of [-1,1]){
   for(let j=0;j<7;j++)box(g,0xba915c,side*.04,.062-.003*j,.165+.016*j,.002,.002,.009)
   ring(g,bronze,side*.041,-.036,.228,.015,.003).rotation.y=Math.PI/2
  }
 }else if(i===8){
  for(const side of [-1,1]){
   box(g,0x283940,side*.035,-.045,.008,.004,.056,.04).rotation.x=.26
   for(let j=-1;j<=1;j++)box(g,j?stripe:rim,side*.038,-.045,.007+.011*j,.003,.025,.005).rotation.x=-.31
  }
 }else if(i===4||i===13){
  ring(g,bronze,0,-.181,0,.025,.004)
  for(const side of [-1,1])beam(g,grip,[side*.018,-.191,0],[0,-.261,.008],.006)
 }
 // 금속색과 조준점의 발광색을 유지한다. 슬라이드와 탄창은 독립적으로 움직인다.
 const steel=mat(dark).clone()
 steel.color.setHex(0xffffff);steel.vertexColors=true
 const colors={metal:steel,light:new T.MeshBasicMaterial({vertexColors:true})}
 for(const piece of [slides,wear]){
  if(piece.children.length)batch(piece,false,colors)
  for(const o of piece.children)o.userData.keep=true
 }
 const mag=g.getObjectByName('magazine19')
 if(mag)mag.userData.keep=true
 batch(g,false,colors)
 const metal=new Map()
 g.traverse(o=>{
  if(!o.isMesh||!o.material.map)return
  const m=o.material
  if(m.map!==mat(dark).map)return
  if(!metal.has(m)){
   const clone=m.clone();clone.metalness=.45;clone.roughness=.43
   clone.emissive.copy(clone.color).multiplyScalar(.25)
   clone.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`
     #include <emissivemap_fragment>
     #ifdef USE_COLOR
      totalEmissiveRadiance*=vColor.rgb;
     #endif
    `).replace('#include <opaque_fragment>',`
     float rim32=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
     vec3 cold32=vec3(.136,.18,.196)*(.54+.46*normal.y);
     outgoingLight+=cold32*(.15+rim32)*(.65+.35*diffuseColor.r);
     #include <opaque_fragment>`)
   }
   metal.set(m,clone)
  }
  o.material=metal.get(m)
 })
 const tip=group(g,0,blade?(i===11?.41:.58):i===17?.144:.069,blade?0:-muzzle[i])
 return {tip,mag,update(age,reload,wearValue,rain,reduced){
  wear.visible=wearValue<65
  const cycle=!reduced&&age>=0&&age<12?age:12
  const recoil=reduced?0:Math.sin(Math.min(1,cycle/5)*Math.PI)
  if(i===14)slides.rotation.z=reload*2.1+recoil*1.04
  else slides.position.z=(i===9?.105*Math.sin(cycle/12*Math.PI):i===16?.068*Math.sin(cycle/12*Math.PI):recoil*.033)+reload*.017
  if(i===16)slides.rotation.z=.34*Math.sin(cycle/12*Math.PI)
  if(mag){
   mag.position.y=mag.userData.high-.179*reload
   mag.position.x=-.043*reload*reload
   mag.rotation.z=.24*reload
  }
  for(const m of metal.values())m.roughness=(rain?.23:.42)+(100-wearValue)*.002
 }}
}
