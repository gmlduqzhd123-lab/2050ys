import {balance32,rescueGear32} from './outfit32.js'
import {trail29,wear29} from './wardrobe29.js'
import {fit27,carry27,flex27,profile27} from './anatomy27.js'
import {exposure24,recoil24} from './infected24.js'
import {portrait24,fieldKit,weight24} from './life24.js'
import {tailoring,dynamics} from './performance22.js'
import {skin20,stitching20,motion20} from './motion20.js'
import {balance19,seams19} from './cast19.js'
import {portrait18,outfits18,weight18} from './cast18.js'
import {cargo,details,ageFace} from './portrait17.js'
import {sculpt,costume} from './portrait14.js'
import {express} from './motion14.js'
import {wardrobe,wisps,articulation} from './acting12.js'
import {weightShift} from './motion11.js'
import {gesture} from './gestures.js'
import {kitMount,secondary,intent,stitch} from './presence.js'
import {frameCamera,footwork,expression,infectedWeight,passPrint} from './animation.js'
import {applyActing} from './acting.js'
import {workwear,photoObject} from './performance.js'
import {support,solveLeg,supportArm} from './gait.js'
import {eyelid,hairstyle,hand,complexion} from './anatomy.js'
import {bindActor} from './batching.js'
import stride from './stride.json'
import {activeStep37,upper37} from './legPose37.js'
import heads from './heads.json'
import {sleepHidden,patterns,T,V,pi,box,ball,group,mesh,beam,cyl,batch,shadow,label,mat,prune,textures} from './art.js'
import {clamp} from './rules.js'
// Tailored rings with non-circular cross sections and compressed fabric along seams.
import {detail26,followLoad26,pavement26} from './contact26.js'
function garment(parent,m,rows,fold=.004,count=22,order=2){
 if(rows.length>=8&&fold>=.003){
  // Interpolate along the cut of the garment without inflating the hem.
  const src=rows;rows=[]
  for(let j=0;j<src.length;j++){
   const row=src[j],next=src[j+1];rows.push(row)
   if(!next||next[0]-row[0]<.031)continue
   const t=(row[0]+next[0])*.5,wrinkle=.61*fold*Math.sin(92*t+row[1]*16)
   rows.push([t,(row[1]+next[1])*.5+wrinkle,(row[2]+next[2])*.5-wrinkle*.68,((row[3]||0)+(next[3]||0))*.5,((row[4]||0)+(next[4]||0))*.5])
  }
 }
 let v=[],uv=[],idx=[],power=2/order,s=function(x){return Math.sign(x)*Math.pow(Math.abs(x),power)}
 for(let j=0;j<rows.length;j++){
 let [y,w,d,z=0,x=0]=rows[j]
 for(let i=0;i<=count;i++){
 let a=pi*2*i/count,b=fold*(Math.sin(a*6+y*7)+.72*Math.sin(a*9+y*46)+.5*Math.sin(a*3+y*65)),f=fold*Math.sin(3*a+4*y)
 v.push(x+(w+b)*s(Math.sin(a)),y+f,z+(d+b)*s(Math.cos(a)))
 uv.push(i/count,j/(rows.length-1))
 let k=j*(count+1)+i
 if(j&&i)idx.push(k-count-2,k-count-1,k,k-count-2,k,k-1)
 }}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals()
 let n=g.attributes.normal
 for(let j=0;j<rows.length;j++){
 let i=j*(count+1),a=new V().fromBufferAttribute(n,i).add(new V().fromBufferAttribute(n,i+count)).normalize();n.setXYZ(i,a.x,a.y,a.z);n.setXYZ(i+count,a.x,a.y,a.z)}
 return mesh(parent,g,m)
}
// 휴대폰 화질에서는 화소 하나보다 가는 실밥과 솔기를 성기게 만든다. 굵은 끈은 그대로 둔다.
let fine=true
function curve(p,m,pts,w){
 const line=new T.CatmullRomCurve3(pts.map(a=>new V(...a)));line.arcLengthDivisions=50
 const thin=!fine&&w<.006
 mesh(p,new T.TubeGeometry(line,thin?w<.0025?6:8:10,w,thin?3:4),m)
}
const dark=0x172023,steel=0x777c77,web=0x2b302c,pack='leather:ac926e',zip=0xb5a482,strap=0x493e2c
function backpack(root){
 let p=group(root,0,.23,.143)
 garment(p,pack,[[-.261,.005,.01,.079],[-.25,.145,.072,.079],[-.21,.18,.096,.085],[-.188,.176,.103,.085],[-.122,.17,.098,.088],[.08,.178,.108,.067],[.144,.17,.097,.053],[.204,.16,.072,.047],[.22,.126,.053,.04],[.226,.018,.01,.042]],.005,32,3.6)
 box(p,'cloth:878977',0,-.101,.183,.285,.217,.09,.034)
 box(p,'leather:534631',0,-.046,.231,.283,.076,.019,.01)
 for(let y of [-.187,-.153,-.114])box(p,strap,0,y,.23,.266,.018,.005)
 for(let d of [-1,1]){
 let x=d*.137
 curve(p,web,[[x,-.212,.16],[x*1.19,-.058,.148],[x*1.17,.121,.099],[x,.21,.089],[x,.231,.03],[x,.223,-.14]],.016)
 box(p,web,.093*d,.013,.201,.029,.32,.02,.007).rotation.x=-.21
 box(p,steel,d*.093,.016,.216,.041,.044,.023,.005)
 box(p,dark,d*.093,.013,.227,.026,.024,.01)
 box(p,strap,d*.093,-.052,.247,.027,.105,.009,.003)
 cyl(p,steel,d*.093,-.068,.254,.006,.006,.01).rotation.x=pi*.5
 box(p,'leather:594e41',.17*d,-.115,.096,.084,.211,.142,.032)
 box(p,web,.174*d,-.127,.096,.088,.041,.147,.017)
 }
 curve(p,dark,[[-.07,.214,.056],[-.054,.262,.053],[.054,.262,.053],[.07,.214,.056]],.011)
 box(p,'leather:6b624a',0,.116,.175,.327,.139,.093,.04)
 box(p,web,0,.115,.222,.276,.063,.013,.006)
 label(p,'여 수   /   04',0,.113,.23,.17,.046,'#603620','#ffe1a9')
 for(let i of [-1,1]){
 box(p,strap,i*.124,.118,.216,.026,.118,.018,.006)
 box(p,zip,i*.124,.111,.228,.026,.018,.007,.003)
 }
 cyl(p,0x404d4c,.179,-.012,.096,.033,.033,.167)
 cyl(p,0x94907d,.179,.077,.096,.023,.031,.029)
 cyl(p,0x232a29,.179,.097,.096,.024,.024,.024)
 box(p,dark,-.183,.023,.104,.061,.142,.092,.014)
 cyl(p,web,-.185,.19,.13,.006,.009,.24)
 for(let i=0;i<4;i++)box(p,steel,-.184,.026+i*.013,.153,.036,.002,.002)
 box(p,'lit:ff9754',-.19,.081,.15,.009,.004,.008)
 curve(p,web,[[.141,.2,.155],[.226,.147,.115],[.22,.059,.131],[.173,.024,.135]],.005)
 for(let side of [-1,1]){
 let x=.143*side
 curve(p,0x897455,[[x,.16,.209],[x*.98,.12,.223],[x*.9,.085,.21],[x*.78,.04,.198]],.0022)
 for(let j=0;j<16;j++)box(p,0xb2a37c,side*.131,-.192+j*.0096,.228,.0017,.005,.0014)
 }
 for(let j=0;j<28;j++)box(p,0x85847a,-.13+j*.0093,.029,.203,.005,.012,.004)
 curve(p,0x3f4d49,[[-.09,.234,.11],[-.058,.262,.133],[.006,.263,.145],[.065,.251,.13],[.101,.212,.121]],.006)
 cargo(p,curve)
 batch(p);prune(p);return p
}
function face(p,infected,k,style=0){
 const cut=infected?['short','bob','short','bun','bob','short','short','bun'][style]:({hero:'braid',B:'bob',D:'short',E:'bun'})[k]
 const sex=cut==='short'?'male':'female',skin=infected?0x736659:0xb17e68,hair=infected?0x302722:k==='E'?0x382219:0x1e1815
 const base=new T.BufferGeometry(),uv=new T.Float32BufferAttribute(heads.uv.map(v=>v/10000),2)
 let pos=new T.Float32BufferAttribute(heads[sex].map(v=>v/10000),3)
 base.setAttribute('position',pos);base.setAttribute('uv',uv);base.setIndex(heads.index);base.computeVertexNormals()
 if(patterns[sex])base.copy(patterns[sex])
 const groupHead=group(p,0,-.016,-.021)
 complexion(base,heads[sex+'Eye'],infected,style,({hero:0,B:1,D:2,E:3})[k]||0)
 // Age and face structure vary independently of the scalp and eye pivots.
 const attrs=base.attributes.position
 for(let i=0;i<attrs.count;i++){
  let x=attrs.getX(i),y=attrs.getY(i),z=attrs.getZ(i),front=1-T.MathUtils.smoothstep(z,-.057,-.018)
  let jaw=front*Math.exp(-(((y-.048)/.034)**2)),cheek=front*Math.exp(-(((y-.09)/.019)**2))
  const shape=infected?[.36,-.41,.73,-.7,.14,.07,1,-1][style]:({B:-.73,D:.93,E:.54}[k]||0)
  attrs.setXYZ(i,x*(1+.125*jaw*shape+.025*cheek*shape),y+shape*jaw*.003,z+.004*shape*cheek-.004*shape*jaw)
 }
 sculpt(base,heads[sex+'Eye'],infected,style)
 ageFace(base,infected,style);portrait18(base,infected,style);skin20(base,heads[sex+'Eye'],infected,style)
 portrait24(base,infected,style)
 if(k==='hero'||infected)profile27(base,sex==='male',infected)
 base.computeVertexNormals()
 let m=new T.MeshStandardMaterial({map:sex==='male'?textures.male:textures.face,vertexColors:true,roughness:.84})
 mesh(groupHead,base,m)
 garment(p,skin,[[-.09,.074,.071,.011],[-.038,.061,.063,.009],[.024,.05,.057,.011],[.05,.06,.058,.008],[.078,.067,.071,.009]],.001,23)
 if(infected||k==='hero'){
  // Sternomastoid on each side, disappearing under the high collar.
  for(const d of [-1,1]){
   curve(p,infected?0x5f5144:0x976857,[[d*.061,.059,.002],[d*.052,.033,-.02],[d*.035,.011,-.035],[d*.016,-.03,-.049]],.0042)
   curve(p,infected?0x463937:0x704839,[[d*.047,.039,-.024],[d*.034,.023,-.037],[d*.018,.017,-.043],[0,.014,-.046]],.0021)
  }
 }
 let [ex,ey,ez]=heads[sex+'Eye']
 let features=[],lids=[],brows=[]
 for(let d of [-1,1]){
 let fx=ex*d
 for(let i=0;i<2;i++){
  const pts=[]
  for(let j=-4;j<=4;j++){
   const u=j/4
   pts.push([fx+u*.012,ey-.0048+.0039*u*u-.0013*i,ez-.0129+.0064*u*u+.00055*i])
  }
  curve(groupHead,i?infected?0x493832:0x95645b:infected?0xa19372:0xe1baa7,pts,i?.00066:.00032)
 }
 lids.push(eyelid(groupHead,infected,fx,ey,ez))
 for(let i=-6;i<=6;i++){
  const a=i/6,y=ey+.0042*(1-a*a),z=ez-.0133+.0054*a*a
  beam(groupHead,infected?0x31251b:0x211718,[fx+a*.011,y,z],[fx+a*.012,y+.0017+.00091*Math.cos(i*1.17),z-.00165],.0002,3)
 }
 ball(groupHead,infected?0xa99675:0xb4a89c,fx,ey,ez,.0134,.0123,.0134)
 // Shadow along the upper lid, lower waterline and iris border.
 curve(groupHead,infected?0x4c3b2d:0x644137,[[fx-.012,ey,ez-.005],[fx-.007,ey+.0045,ez-.011],[fx,ey+.005,ez-.0137],[fx+.008,ey+.004,ez-.011],[fx+.012,ey,ez-.004]],.00079)
 curve(groupHead,infected?0x685748:0xb77d68,[[fx-.011,ey-.001,ez-.005],[fx-.006,ey-.005,ez-.0107],[fx,ey-.0056,ez-.0121],[fx+.008,ey-.004,ez-.009]],.00062)
 let eye=group(groupHead,fx,ey,ez-.0125)
 ball(eye,0x2a211e,0,-.00035,.00035,.00653,.00584,.0011)
 eye.userData.origin=eye.position.clone()
 features.push(eye)
 ball(eye,infected?[0x9d7045,0xbb7534,0x896847,0x9aa787,0x8b7b5c,'lit:70401a',0xc29257,'lit:946535'][style]:0x5e3f2e,0,-.00035,0,.0059,.0052,.00149)
 // Short radial strokes on the iris remain attached to the eye joint.
 for(let j=0;j<14;j++){
  const q=j*2.39996,r=.00375+.00029*Math.sin(j*19)
  ball(eye,infected?0x655744:j%3?0x38241e:0x80583f,r*Math.cos(q),-.00035+r*Math.sin(q),-.00112,.00094,.00021,.00021,5).rotation.z=q
 }
 if(infected&&d===(style%2?1:-1))ball(eye,0xacae9e,0,-.0001,-.00167,.0051,.0047,.00053)
 ball(eye,0x111416,0,-.00035,-.00135,.0026,.0026,.00071)
 ball(eye,infected?'lit:b58968':'lit:fcf3e1',.00174,.00104,-.00204,.00112,.00087,.00038)
 ball(eye,0xb4b7a3,-.0021,-.00173,-.00183,.0005,.00043,.00025,5)
 const brow=group(groupHead)
 brows.push(brow)
 for(let i=0;i<7;i++){
 let h=i*.00046
 curve(brow,i%2?0x533b2c:0x473226,[[d*(.011+i*.00031),ey+.011+h*.73,ez-(sex==='male'?.026:.022)],[d*.029,ey+.014+h,ez-(sex==='male'?.025:.019)],[d*.042,ey+.015+h*.87,ez-(sex==='male'?.022:.016)],[d*(.05+i*.00029),ey+.011+h*.18,ez-(sex==='male'?.018:.011)]],.00042)
 }

 }
 // Fine flyaways on the silhouette and a shadowed hair line at the temple.
 for(let d of [-1,1])for(let j=0;j<(infected?12:20);j++){
  const u=.5+.5*Math.sin(j*3.97),x=d*(.062+.013*u)
  const trail=infected?.062:.089
  curve(groupHead,j%4?hair:0x51372b,[[x*.76,.182,-.041],[x,.147,-.048+.008*u],[x*1.06,.11,-.039+.016*u],[x*(.97+.1*u),.105-trail*u,-.022+.028*u]],.00033+.00012*u)
 }
 // Narrow scalp cap under the individual strands.
 let cap=base.clone(),cp=cap.attributes.position,idx=[]
 for(let i=0;i<pos.count;i++)cp.setXYZ(i,pos.getX(i)*1.012,pos.getY(i)+.001,pos.getZ(i)*1.012)
 for(let i=0;i<heads.index.length;i+=3){
 let a=heads.index.slice(i,i+3)
 if(a.every(j=>cp.getY(j)>.146-.85*cp.getZ(j)))idx.push(...a)
 }
 cap.deleteAttribute('color');cap.setIndex(idx);cap.computeVertexNormals();mesh(groupHead,cap,hair)
 if(k==='hero'||cut==='bob'||cut==='bun')for(let j=0;j<(k==='hero'?46:17);j++){
 let d=j%2?-1:1,u=(Math.sin(j*3.07)+1)/2
 curve(groupHead,j%3?hair:0x412c1f,[[d*.03,.213,-.039],[d*.066,.182,-.049],[d*(.073+.014*u),.129,-.048+.018*u],[d*(.064+.027*u),.076,-.042+.022*u],[d*(.063+.021*u),.021+.046*u,-.038+.032*u]],.00051)
 }
 if(!infected)wisps(groupHead,cut,curve)
 for(const d of [-1,1]){
  const x=ex*d
  curve(groupHead,infected?0x93634d:0xd8967d,[[x-.009,ey-.003,ez-.0113],[x,ey-.0053,ez-.0134],[x+.009,ey-.003,ez-.0113]],.00066)
  if(!infected)ball(groupHead,0xfce2ca,x+d*.006,ey-.0042,ez-.013,.0019,.00043,.00042,6)
  for(let j=0;j<(infected?5:10);j++){
   let u=Math.sin(d+j*17),z=.011+.003*j
   curve(groupHead,j%3?hair:0x4b3226,[[d*.045,.196,z],[d*(.071+.006*u),.134,z+.016],[d*(.082+.007*u),.086,z+.022],[d*(.067+.012*u),.029+.016*u,z+.012],[d*(.055+.011*u),.003+.026*u,z+.018]],.00052)
  }
 }
 for(let e of [...features,...lids,...brows]){batch(e);e.removeFromParent()}
 batch(p);for(let e of [...features,...lids,...brows])groupHead.add(e)
 let sway=hairstyle(groupHead,cut,infected,textures)
 return {features,lids,sway,brows}
}

import {outfitting34,settle34} from './portrait34.js'
export function actor(kind,high=true,style=0){
 fine=high
 const hero=kind==='hero',dead=kind==='dead',rig=group(null),waist=group(rig,0,.925,0),body=group(waist),head=group(body,0,.514,-.014),parts=[]
 let coat=hero?'cloth:da9c5a':dead?['cloth:b9a68a','leather:ac654f','cloth:e2b36e','cloth:779b91','cloth:c8b7ab','leather:687369','cloth:807467','cloth:464941'][style]:kind==='B'?'cloth:ffc6ac':kind==='D'?'cloth:8cb3b6':'cloth:cad4a9'
 let trim=hero?'cloth:ca8c50':coat,pants=dead?style%2?'cloth:68645d':'cloth:455453':'cloth:3a464a',glove=dead?0x70665a:0x312d27
 let faceData;let shade=shadow(rig,0,.033,.05,1.2,1.36)
 if(patterns.shell){const g=mesh(body,drape(patterns.shell,dead?style+3:hero?0:kind==='D'?2:1,false),coat);if(dead)g.scale.set(.91,1,.87)}
 else garment(body,coat,[[-.117,.218,.151],[-.104,.221,.155],[-.067,.211,.147],[-.03,.191,.127],[.006,.185,.139],[.039,.187,.13],[.082,.176,.115],[.148,.172,.118],[.234,.178,.141],[.31,.212,.151],[.365,.225,.133],[.416,.219,.117],[.45,.147,.104],[.48,.093,.093],[.491,.071,.079]],.005)
 if(!dead)for(let j=0;j<3;j++){
 let y=-.078+j*.044,r=.14-j*.005
 curve(body,coat,[[-.17,y,-r*.53],[-.104,y+.025,-r*.88],[-.026,y+.009,-r],[.074,y-.013,-r*.95],[.166,y+.012,-r*.54]],.0038)
 }
 if(hero){
 garment(body,'cloth:394243',[[.398,.131,.118],[.415,.127,.13],[.43,.129,.126],[.451,.126,.12],[.465,.119,.121],[.491,.106,.107],[.509,.107,.101],[.512,.09,.084],[.497,.071,.066]],.0028,36)
 for(let j=0;j<3;j++)curve(body,'cloth:454c49',[[-.105,.446+j*.021,-.057],[-.081,.424+j*.021,-.099],[0,.426+j*.023,-.128],[.087,.467+j*.018,-.09],[.11,.489+j*.012,-.018]],.006)
 // Collapsed rain hood with bound edges, seam cords and creases
 garment(body,trim,[[.29,.097,.074,.121],[.335,.158,.079,.116],[.38,.177,.106,.088],[.407,.19,.126,.083],[.418,.177,.131,.075],[.453,.176,.136,.074],[.465,.165,.132,.072],[.478,.16,.117,.074],[.49,.136,.119,.075],[.513,.119,.109,.081],[.521,.089,.083,.061]],.008,42)
 faceData=face(head,false,'hero')
 for(let d of [-1,1]){
  curve(body,strap,[[d*.04,.518,.164],[d*.129,.495,.126],[d*.16,.464,.039],[d*.117,.433,-.085]],.005)
  curve(body,dark,[[d*.149,.382,.144],[d*.169,.443,.077],[d*.159,.436,-.089],[d*.146,.283,-.129],[d*.18,.074,-.064]],.028)
  box(body,steel,d*.14,.308,-.149,.044,.04,.021,.005)
  box(body,0x252825,d*.14,.308,-.163,.033,.022,.009)
  curve(body,strap,[[d*.094,.454,-.086],[d*.082,.399,-.14],[d*.069,.353,-.154],[d*.073,.318,-.158]],.003)
  cyl(body,steel,d*.073,.304,-.158,.006,.006,.028,7)
 }
 }else faceData=face(head,dead,kind,style)
 if(dead){
 // Worn workwear, reflective tape and asymmetrical, frayed hems
 let vest=['leather:695d43','cloth:934632','leather:92481c','cloth:61898b','cloth:967852','cloth:727956','leather:504137','cloth:2c4444'][style]
 garment(body,vest,[[-.081,.213,.142],[-.058,.21,.145],[.007,.197,.151],[.075,.19,.139],[.161,.18,.13],[.27,.21,.16],[.36,.233,.143],[.416,.216,.128],[.44,.18,.115],[.486,.087,.091]],.008,30)
 for(let d of [-1,1]){
 curve(body,web,[[d*.02,-.074,-.147],[d*.013,.14,-.141],[d*.029,.29,-.169],[d*.066,.415,-.12],[d*.069,.475,-.072]],.008)
 box(body,vest,d*.109,.242,-.138,.115,.135,.034,.012).rotation.y=-d*.38
 box(body,strap,d*.114,.287,-.16,.109,.03,.014).rotation.y=-d*.38
 if(style===2||style===3||style===5)curve(body,style===3?0x557c73:0xb4aa8b,[[d*.144,.19,-.11],[d*.108,.313,-.155],[d*.153,.438,-.089],[d*.146,.462,.045],[d*.129,.214,.115]],.019)
 }
 if(style===2||style===3)garment(body,0xb8b19a,[[.1,.197,.146],[.137,.198,.147]],.004)
 if(style===3){
 for(let d of [-1,1]){
 garment(body,'cloth:de773c',[[.028,.071,.031,-.131,.098*d],[.122,.084,.054,-.146,.1*d],[.264,.081,.052,-.157,.112*d],[.387,.079,.046,-.128,.117*d],[.468,.063,.035,-.069,.102*d],[.486,.051,.028,.02,.11*d]],.006,17,3)
 box(body,0xa6a68f,.112*d,.314,-.205,.092,.061,.011).rotation.z=d*.046
 }
 for(let y of [.094,.167]){box(body,web,0,y,-.204,.32,.031,.018);box(body,steel,0,y,-.216,.064,.041,.021)}
 }
 if(style>=6){
  if(style===6){
   for(let d of [-1,1]){
    ball(body,'leather:684633',d*.183,.373,.007,.11,.085,.145,14)
    for(let j=0;j<3;j++)box(body,'cloth:ab8f60',d*.198,.409-.026*j,-.148,.128,.015,.018).rotation.z=d*.2
   }
   for(let y of [.08,.27])garment(body,'leather:393a34',[[y,.225,.174],[y+.04,.227,.171]],.004)
  }else{
   for(let i=0;i<29;i++){
    const a=i*2.4,h=.023+.046*(.5+.5*Math.sin(i*.82))
    ball(body,i%3?'rock:62584b':'rock:9c956e',.15+.071*Math.sin(a),.195+i*.009,.119*Math.cos(a),h*.84,h*1.36,h,11).rotation.z=-.4
   }
   for(let i=0;i<8;i++)curve(body,0x779285,[[.19,.324,-.087],[.116,.24,-.168],[.07+.021*i,.102,-.181],[.063+i*.013,-.055+.05*Math.sin(i),-.165]],.003)
  }
 }
 if(style===6){
  for(let d of [-1,1]){
   curve(body,0x49483f,[[d*.136,.445,.07],[d*.159,.407,-.079],[d*.12,.241,-.161],[d*.166,.04,-.132]],.023)
   box(body,'leather:534735',d*.103,.108,-.162,.143,.17,.059,.02)
   box(body,0x716346,d*.103,.148,-.196,.14,.055,.009)
  }
 }
 if(style===7){
  garment(body,'cloth:615e52',[[.29,.184,.141],[.348,.227,.16],[.382,.248,.159],[.41,.228,.155],[.448,.194,.141],[.47,.168,.134]],.011)
  for(let d of [-1,1])curve(body,'cloth:71665b',[[d*.086,.434,-.108],[d*.079,.29,-.179],[d*.048,.221,-.173],[d*.082,.11,-.149]],.009)
 }
 if(style===5){
 curve(body,strap,[[-.19,.354,-.096],[-.062,.257,-.171],[.083,.103,-.15],[.192,.032,-.089]],.016)
 box(body,'leather:817258',.136,.037,-.135,.145,.143,.073,.021).rotation.y=-.42
 }
 if(style===1||style===4)garment(body,'cloth:5c5248',[[.391,.19,.142],[.435,.165,.149],[.475,.146,.13],[.488,.116,.118],[.509,.093,.092]],.008)
 for(let i=0;i<24;i++){
 let a=i*pi/12,b=a+.28,drop=.078+.11*(.5+.5*Math.sin(12.1*i+style))**2
 let pts=[.21*Math.sin(a),-.048,.153*Math.cos(a),.21*Math.sin(b),-.044,.153*Math.cos(b),.225*Math.sin(a+.091),-drop,.162*Math.cos(a+.09)]
 let rag=new T.BufferGeometry();rag.setAttribute('position',new T.Float32BufferAttribute(pts,3));rag.setAttribute('uv',new T.Float32BufferAttribute([0,0,.24,0,.07,.41],2));rag.computeVertexNormals()
 mesh(body,rag,i%3?vest:'rust:875943')
 }
 }else {
 let zipper=[[-.012,-.106,-.161],[-.015,.061,-.135],[.002,.143,-.132],[.01,.316,-.165],[0,.417,-.13]]
 curve(body,web,zipper,.008)
 curve(body,0x907e5b,zipper.map(([x,y,z])=>[x+.004,y,z-.006]),.002)
 for(let d of [-1,1]){
 box(body,trim,.086*d,.199,-.136,.112,.133,.031,.009).rotation.y=-.35*d
 box(body,trim,.082*d,.259,-.148,.117,.046,.021,.009).rotation.y=-.35*d
 cyl(body,0x655640,.084*d,.251,-.163,.006,.006,.008).rotation.x=pi/2
 }
 }
 if(!dead&&!hero){
 const band=kind==='B'?'cloth:7e493d':kind==='D'?'cloth:303f47':'cloth:405353'
 garment(body,band,[[.394,.11,.105],[.428,.12,.117],[.461,.104,.109],[.507,.086,.093],[.518,.075,.081]],.003,26)
 for(const d of [-1,1]){
  curve(body,band,[[d*.08,.44,.02],[d*.13,.421,-.075],[d*.071,.37,-.159],[d*.021,.273,-.187]],.009)
  curve(body,band,[[d*.19,.072,-.091],[d*.141,.055,-.127],[d*.079,.004,-.143]],.007)
  curve(body,coat,[[d*.107,.456,.047],[d*.176,.419,.049],[d*.204,.364,.052],[d*.211,.287,.054]],.005)
 }
 let id=kind==='B'?'기 록 팀':kind==='D'?'무 대 팀':'안 내 팀'
 curve(body,kind==='B'?0x663f37:0x354b54,[[-.075,.467,-.065],[-.056,.37,-.141],[0,.283,-.18],[.054,.375,-.148],[.064,.466,-.074]],.006)
 box(body,0x585e54,0,.233,-.178,.094,.115,.012,.005)
 box(body,0xe4dcc4,0,.235,-.187,.08,.096,.005)
 label(body,id,0,.228,-.191,.076,.025,'#2e4348','#ede3ce',pi)
 if(kind==='D')for(let d of [-1,1]){
 ball(body,web,d*.12,.453,-.063,.04,.052,.064,11)
 ball(body,0x695d48,d*.152,.457,-.063,.022,.037,.043,10)
 }
 if(kind==='B')curve(body,0x573c30,[[.158,.437,-.049],[.098,.311,-.166],[-.113,.066,-.142],[-.18,-.082,-.084]],.014)
 }
 workwear(head,body,kind,style)
 details(body,null,kind,style,curve)
 if(dead){
  // Each costume carries an uneven salt line, loose threads and a damaged side seam.
  const wet=style===3,edge=wet?0x4a3529:0x332822
  for(let i=0;i<13;i++){
   const f=i/12,u=-.158+.316*f,z=-.155*Math.sqrt(1-u*u/.045),y=-.061+.022*Math.sin(style+f*11)
   const tail=.015+.041*(.5+.5*Math.cos(i*5.63+style))
   curve(body,i%4===1?coat:edge,[[u,y,z],[u+.008,y-tail*.67,z-.002],[u-.002,y-tail,z+.003]],i%3?.001:.0025)
  }
  const d=style%2?1:-1
  for(let i=0;i<6;i++){
   let x=d*(.057+.012*i),y=.31-.024*i,z=-.139+.021*i/6
   curve(body,i%2?0x43302b:0x5c433a,[[x-.021,y,z],[x,y+.012,z-.009],[x+.016,y+.014,z]],.0025)
  }
 }
 // Reinforced collar edge, uneven rain seams and a recessed sleeve placket.
 if(!dead){
  for(const side of [-1,1]){
   const seam=[[.067,.473,.073],[.127,.442,.09],[.185,.418,.069],[.211,.38,.036]]
   curve(body,hero?0x795032:0x544a42,seam.map(([x,y,z])=>[side*x,y,z]),.0045)
   curve(body,hero?0xc59367:0xa59e87,seam.map(([x,y,z])=>[side*x,y+.004,z+.002]),.0014)
   for(let j=0;j<5;j++){
    const y=.025+.031*j
    curve(body,hero?0x805335:0x6f6860,[[side*.163,y,.042],[side*.157,y+.011,.069],[side*.139,y+.019,.082]],.0016)
   }
  }
 }
 stitch(body,head,dead,style,curve)
 head.removeFromParent()
 batch(body);body.add(head)
 let bag=hero?backpack(body):null
 const kit=bag?kitMount(bag):null
 let tag=group(bag||body,.078,.068,.24)
 if(bag){
  box(tag,0x8c6f50,0,-.031,0,.018,.06,.007,.002)
  box(tag,0xbeb396,0,-.066,0,.021,.02,.005,.003)
 }
 if(!dead&&!hero)rig.scale.setScalar(kind==='D'?1.053:kind==='B'?.967:1.012)
 for(let d of [-1,1]){
 let hip=group(waist,d*.103,0,0),knee=group(hip,0,-.435,0),ankle=group(knee,0,-.394,0)
 let arm=group(body,d*(hero?.199:dead?.194:.19),.382,0),elbow=group(arm,0,-.302,0)
 garment(ankle,'leather:312d2b',[[-.09,.07,.14,-.049],[-.056,.076,.143,-.052],[-.02,.072,.132,-.045],[.018,.061,.08,.01],[.076,.067,.064,.01]],.002,10)
 box(ankle,0x191c1b,0,-.076,-.04,.146,.04,.289,.015)
 for(let i=0;i<4;i++)beam(ankle,0x75634d,[-.041,-.017+i*.014,-.115+i*.017],[.041,-.004+i*.014,-.107+i*.017],.003,4)
 for(const s of [-1,1]){
  curve(ankle,0x8e7e63,[[s*.067,-.058,.036],[s*.074,-.058,-.041],[s*.06,-.057,-.12]],.0025)
  for(let j=0;j<4;j++)box(ankle,0x302b26,s*.071,-.078,-.126+j*.056,.009,.023,.029)
 }
 batch(ankle);ankle.removeFromParent()
 let lowerLeg=[[-.376,.065,.067],[-.339,.082,.083],[-.316,.069,.075],[-.252,.079,.087],[-.186,.081,.098,.02],[-.113,.09,.094],[-.06,.078,.09],[-.025,.087,.099],[.023,.082,.084],[.056,.065,.077]]
 knee.add(ankle);knee.removeFromParent()
 if(patterns.trousers)mesh(hip,patterns.trousers,pants)
 else garment(hip,pants,[...lowerLeg.slice(0,7).map(([y,w,h,z])=>[y-.435,w,h,z]),[-.463,.081,.098],[-.436,.092,.095],[-.405,.094,.101],[-.384,.092,.099],[-.319,.095,.115],[-.189,.103,.13],[-.09,.105,.118],[-.027,.086,.082],[.028,.069,.064]],.004,16)
 box(hip,pants,d*.094,-.212,.002,.041,.151,.143,.017)
 box(hip,web,d*.117,-.162,.002,.01,.032,.144)
 cyl(hip,strap,0,-.32,0,.098,.096,.021,16)
 batch(hip);hip.add(knee);hip.scale.set(.89,1,1)
 let sleeve=[[-.261,.052,.049],[-.244,.058,.064],[-.225,.069,.061],[-.208,.069,.07],[-.181,.069,.071],[-.132,.077,.075],[-.076,.083,.087],[-.032,.078,.081],[.014,.084,.085],[.047,.069,.065]]
 cyl(elbow,web,0,-.248,0,.064,.061,.032)
 if(hero||dead){
  cyl(elbow,0x2e2621,0,-.265,0,.062,.056,.008,15)
  cyl(elbow,trim,0,-.235,0,.065,.064,.004,15)
 }
 for(let j=0;j<5;j++){
 let y=-.191+.027*j
 curve(elbow,coat,[[d*.054,y-.024,.027],[d*.073,y+.004,.012],[d*.07,y+.012,-.027],[d*.032,y+.015,-.061]],.004)
 }
 batch(elbow);elbow.removeFromParent()
 let wrist=hand(elbow,d,dead,'leather:564939')
 arm.userData.bend={target:elbow,y:1.001}
 hip.userData.bend={target:knee,y:.49}
 if(patterns.sleeve)mesh(arm,drape(patterns.sleeve,dead?style+3:hero?0:1,true),coat)
 else garment(arm,coat,[...sleeve.slice(0,8).map(([y,w,h])=>[y-.302,w,h]),[-.317,.082,.08],[-.304,.088,.081],[-.263,.082,.093],[-.242,.086,.091],[-.209,.082,.094],[-.139,.086,.101],[-.052,.1,.111],[.002,.091,.104],[.043,.073,.095],[.068,.041,.053],[.077,.001,.001]],.004,18)
 if(dead){
  const loose=style%2?1:-1
  if(d===loose){
   for(let i=0;i<7;i++){
    const v=i/6,fall=.008+.036*(1+Math.sin(57*i+style))
    curve(arm,i%3?trim:0x524034,[[d*.072,-.198,-.046+.088*v],[d*.094,-.211,-.045+.084*v],[d*(.094+fall*.24),-.214-fall,-.044+.082*v]],.0017)
   }
  }
 }
 if(dead&&[2,3,5].includes(style)){
 for(let y of [-.156,-.215])cyl(arm,style===3?'cloth:dd9e4c':'cloth:c6bf91',0,y,0,.097,.095,.026,16)
 }
 if(hero){
 cyl(arm,'leather:393b38',0,-.089,0,.114,.112,.064,22)
 cyl(arm,0xc0b59b,0,-.127,0,.111,.11,.014)
 cyl(arm,0xa88e66,0,-.161,0,.093,.093,.01)
 }
 curve(arm,trim,[[d*.027,.071,.021],[d*.099,-.033,.022],[d*.082,-.19,.031],[d*.073,-.27,.03]],.004)
 batch(arm);arm.add(elbow)
 arm.scale.set(dead?.77:.82,1,dead?.76:.82)
 wrist.scale.set(1.23,1,1.23)
 parts.push({d,hip,knee,ankle,arm,elbow,wrist})
 }
 let jaw=group(head)
 jaw.userData.lips=[group(head),group(head)]
 jaw.userData.cheeks=[group(head),group(head)]
 jaw.userData.forehead=[group(head),group(head)]
 wardrobe(body,head,parts,kind,style,bag,curve)
 outfits18(body,head,parts,kind,style,curve)
 seams19(parts,body,kind,style,curve);stitching20(parts,body,head,kind,style,curve)
 const tag14=costume(body,head,parts,kind,style,bag,curve)
 tailoring(kind,style,head,body,parts,curve)
 if(dead)exposure24(style,body,head,parts,curve)
 if(hero){fieldKit(body,head,parts,curve);detail26(head,bag,parts,curve)}
 if(hero){trail29(bag,body,parts,curve);rescueGear32(body,bag,parts,curve)}
 if(dead)wear29(style,body,parts,curve)
 if(hero||dead)fit27(parts,bag,curve)
 if(hero||dead)outfitting34({body,bag,parts,head,style},curve)
 let skin=bindActor(rig,jaw);sleepHidden(rig)
 if(hero)bag.userData.harness27.drum.scale.setScalar(.0001)
 let cheap=group(rig),proxy=[],simple=dead?[0x514b38,0x643732,0x826034,0x3c5152,0x67533f,0x353e39,0x51402c,0x38403a][style]:0x594937
 let chest=group(cheap,0,.91,0)
 ball(chest,simple,0,.18,0,.232,.356,.151,8)
 ball(chest,dead?0x977560:0x574839,0,.633,-.067,.108,.142,.111,8)
 if(dead){
  // 원거리에서도 조끼와 띠, 장갑, 머리 윤곽을 근거리 복장과 맞춘다.
  // 모든 부속은 기존 관절에 합치고 별도의 드로 호출을 추가하지 않는다.
  const vest=[0x6c5b3f,0x953c2f,0xbd7226,0x417b77,0x998163,0x59695a,0x554333,0x424b48][style]
  cyl(chest,vest,0,.16,0,.238,.195,.46,7)
  cyl(chest,0x403e32,0,-.061,0,.2,.202,.06,7)
  cyl(chest,0x786250,0,.503,-.04,.075,.094,.15,6)
  ball(chest,style===2?0xc08029:0x3a302a,0,.703,-.053,.118,.094,.118,7)
  box(chest,0x402f29,0,.633,-.164,.158,.036,.02)
  for(const d of [-1,1]){
   box(chest,style===3?0xcc5e26:0x4c4436,d*.104,.228,-.172,style===3?.091:.037,.42,.04).rotation.z=-d*.19
   box(chest,0xbab39c,d*.13,.274,-.205,.092,.031,.015)
  }
  if(style===2||style===3)box(chest,0xc1b99f,0,.09,-.204,.315,.044,.026)
 }
 batch(chest)
 for(let d of [-1,1]){
 let a=group(chest,d*.209,.375,0),leg=group(cheap,d*.1,.91,0)
 cyl(leg,0x303235,0,-.432,0,.094,.064,.88,6)
 box(leg,0x25292b,0,-.847,-.036,.136,.118,.235)
 cyl(a,simple,0,-.312,0,.076,.046,.65,6)
 if(dead){
  cyl(a,0x48413a,0,-.628,-.014,.054,.049,.144,6)
  cyl(a,style===3?0x8fbaaf:0x736449,0,-.31,0,.069,.06,.09,6)
 }
 proxy.push({a,leg,d})
 }
 let simpleSkin=bindActor(cheap,group(cheap))
 cheap.visible=false
 function lod(d,high,budget=false){
 let far=!hero&&d>(budget?9:high?24:14)+(cheap.visible?-1.4:1.4)
 cheap.visible=simpleSkin.visible=far;waist.visible=skin.visible=!far;shade.visible=!far
 }
 const photo=hero?photoObject(parts[1].wrist,false,body):null
 const puppet={body,head,waist,parts,dead,hero,style,jaw,faceData,bag,kit,blend:{}}
 // 기존 발밑 그림자 한 장에 두 신발의 실제 접지점을 합성한다.
 if(hero){
  for(const leg of parts)leg.sole42=new T.Vector3()
  shade.material=shade.material.clone()
  shade.material.onBeforeCompile=s=>{
   s.uniforms.left42={value:parts[0].sole42};s.uniforms.right42={value:parts[1].sole42}
   s.fragmentShader='uniform vec3 left42,right42;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec2 floor42=(vMapUv-.5)*vec2(1.2,-1.36)+vec2(0.,.05);
    vec2 a42=(floor42-left42.xy)*vec2(7.4,4.1),b42=(floor42-right42.xy)*vec2(7.4,4.1);
    float contact42=max((1.-smoothstep(.01,1.,dot(a42,a42)))*left42.z,(1.-smoothstep(.01,1.,dot(b42,b42)))*right42.z);
    diffuseColor.a=mix(diffuseColor.a*.77,.92,contact42);
   `)
  }
 }
 let previous=null,motion=0,pace=0,extend=0,turn=0
 function pose(t,step,speed,low,look,reach=0,vault=0,state={}){
 const dt=previous!==null&&t>=previous?clamp(t-previous,0,.12):.14;previous=t
 const damp=(a,b,k)=>T.MathUtils.damp(a,b,k,dt)
 const gait=activeStep37(state,low)
 puppet.blend.pull38=gait?gait.pull:0
 motion=damp(motion,gait?gait.weight:clamp(speed*1.23,0,1),gait?20:13)
 pace=damp(pace,gait?gait.run:clamp((speed-2.15)/2,0,1),gait?15:9)
 extend=damp(extend,reach,reach>extend?13:5);turn=damp(turn,clamp(look,-.79,.79),state.lead25?19:9)
 let m=motion,run=pace,b=low*.82,phase=dead?step+[.19,.08,.3,.23,.17,.12,.35,.44][style]*Math.sin(step+style):step
 let walk=Math.sin(phase),tilt=dead?[.24,-.026,-.197,.087,-.25,.132,.024,-.33][style]:0
 let twitch=dead?Math.sin(t*8+style)*Math.max(0,Math.cos(t*3.25+style))**8:0
 let lean=-(dead?[.36,.54,.28,.44,.48,.32,.37,.54][style]:.04)-b*.57-run*.2-m*.077-.31*vault
 if(cheap.visible){
 const limp=dead?(state.limp18?.42:.12+style*.032):0
 chest.rotation.set(lean,-.09*walk*m,tilt*.48+limp*walk*.14*m)
 for(let {a,leg,d} of proxy){
  const weak=d===(style%2?1:-1)
  leg.rotation.x=d*walk*.5*m*(weak?1-limp:1)
  a.rotation.set(-d*walk*.29*m+(dead?.61+tilt*d-.08*Math.sin(t*2.9+style+d):0)+extend*.68,0,d*.19)
 }
 cheap.position.y=.024*Math.cos(phase*2)*m-.18*b;return
 }
 let frame=((phase/(pi*2))%1+1)%1*48,i=frame|0,j=(i+1)%48
 const sample37=gait&&upper37(gait,stride,frame,run)
 let capture=sample37?k=>sample37[k]:k=>T.MathUtils.lerp(T.MathUtils.lerp(stride.walk[i][k],stride.walk[j][k],frame-i),T.MathUtils.lerp(stride.run[i][k],stride.run[j][k],frame-i),run)
 let breath=Math.sin(t*(dead?3.11:2.32)+style),settle=Math.sin(t*1.32+style)*(1-m)
 waist.position.y=.919-.266*b-.024*m+capture(0)*m+.004*breath
 waist.position.x=.023*walk*m+.009*settle
 waist.rotation.set(0,capture(2)*m,capture(1)*m)
 jaw.position.y=-(dead?.011+.005*breath+.009*extend:!hero&&extend>.2?.006+.004*Math.cos(t*12)+.002*Math.sin(t*33):.0003)
 jaw.position.z=-jaw.position.y*.31
 faceData.sway(t,phase,m,turn,gait?gait.pull:0)
 if(bag){
  tag.rotation.x=-.32-.29*m*Math.cos(phase*2-.65)
  tag.rotation.z=.16*Math.sin(phase+.53)*m+.08*turn
 }
 const gaze=t*(kind==='B'?1.073:kind==='D'?.924:1)+kind.charCodeAt(0)*.79+style
 const glance=.0016*Math.tanh(3*Math.sin(gaze*1.14)+.77*Math.sin(3.19*gaze))
 const blink=dead?0:Math.pow(Math.max(0,Math.cos(1.71*gaze+.56*Math.sin(.89*gaze))),86)
 for(let lid of faceData.lids)lid.rotation.x=dead?-.024:-.067-.792*blink-.047*run-.016*breath
 for(let eye of faceData.features){
  eye.position.x=eye.userData.origin.x+glance-.0022*turn
  eye.position.y=eye.userData.origin.y+.00037*Math.sin(gaze*.81)-.0021*(state.down||0)-.0014*(state.hurt25?1:0)
  eye.scale.y=1-.98*blink
 }
 body.rotation.set(lean+.01*breath,-.125*m*Math.cos(phase)+(dead?.146*Math.sin(t*3):turn*.19),dead?tilt*.43+.072*Math.cos(phase):.037*m*walk)
 head.rotation.set(-lean*(dead?.53:.82)+.024*breath+(dead?.147*twitch-.088*extend:.033*extend),turn+(dead?.169*Math.sin(phase*.5)+.22*twitch:.045*breath),tilt+.061*extend*Math.cos(3*t)+.088*twitch)
 if(bag){bag.position.x=bag.rotation.y=0;bag.position.z=.143;bag.rotation.x=.041*Math.cos(2*phase+.42)*m;bag.rotation.z=.051*m*walk;bag.position.y=.24+.016*m*Math.cos(2*phase-.76)}
 if(!dead){
 body.rotation.x+=m*.7*capture(10)
 body.rotation.y+=m*(.82*capture(9)+.087*Math.cos(phase))
 body.rotation.z-=.67*m*capture(11)
 head.rotation.x+=.74*m*capture(12)
 head.rotation.y+=.68*m*capture(13)-.06*settle
 }else{
 body.rotation.x+=.093*Math.sin(phase+style)*m+.043*breath
 head.rotation.x+=.082*Math.cos(phase*2+style)*m
 }
 const slope=state.grade||0,twist=state.twist||0,winded=state.winded||0
 if(!dead){
  body.rotation.y+=.18*twist;waist.rotation.y+=.066*twist
  body.rotation.z+=.096*twist*m
  body.rotation.x-=.57*slope+.076*winded+.023*winded*Math.cos(t*8)
  head.rotation.x+=.4*slope+.081*winded
  waist.position.z=-.019*winded-.018*m*run
  if(bag){bag.rotation.y=.08*twist+.035*walk*m;bag.position.z=.149+.014*run*Math.sin(2*phase-.7)}
 }else{
  const jolt=Math.max(0,Math.sin(t*3.2+style*.7))**5
  body.rotation.y+=.124*Math.sin(phase+style)+.08*twitch
  body.rotation.x-=.09*extend*jolt
  head.rotation.y+=.17*jolt*(style%2?-1:1)
  waist.position.x+=.022*m*Math.cos(phase+style)
 }
 let floor=0,anchors=[]
 for(let {d,hip,knee,ankle,arm,elbow,wrist} of parts){
 let at=d===-1?3:6
 let limp=dead&&d===(style%2?-1:1)?[.69,.94,.79,.6,.74,.91,.82,.58][style]:1
 hip.rotation.x=b+m*(.17+capture(at)+run*.13)*(.99-.42*b)*limp+vault*(d>0?1.52:1.13)
 knee.rotation.x=-1.71*b-.044+m*(capture(at+1)+.12)*(1-.66*b)*limp-vault*(d>0?1.94:2.06)
 ankle.rotation.x=-(hip.rotation.x+knee.rotation.x)*.81+m*capture(at+2)*.19
 hip.rotation.z=ankle.rotation.z=ankle.rotation.y=0;elbow.scale.y=1
 let angle=hip.rotation.x+knee.rotation.x,toe=angle+ankle.rotation.x
 let sole=.435*Math.cos(hip.rotation.x)+.394*Math.cos(angle)+.095*Math.cos(toe)+Math.max(.09*Math.sin(toe),-.19*Math.sin(toe))
 floor=Math.max(floor,sole-d*.102*waist.rotation.z)
 if(!gait&&m>.02&&vault<.1){
  const target=support(phase,d,run,low)
  if(target.weight>0)anchors.push({d,hip,knee,ankle,...target,weight:target.weight*(dead?.48*limp:1)})
 }
 let counter=(capture(at)*1.88+.08)*m,side=d>0
 arm.rotation.z=d*(.137+.031*Math.sin(t*2+d)+.19*vault+(dead?.015+.063*Math.cos(phase+d+style):0))
 arm.rotation.x=-lean*.35-(.42+.29*run)*counter-.137+(dead?.23+.145*d+.91*extend+.106*Math.cos(phase*.5+d+style):side?extend*.43:0)+.6*vault*d
 elbow.rotation.y=elbow.rotation.z=0
 elbow.rotation.x=.29+m*.28+run*.71+b*.47+(dead?.082+.21*Math.sin(phase+d)+.11*twitch:side?extend*.92:0)
 let channel=d<0?14:18
 if(!dead){
 let mix=m*(1-extend*.7)*(1-vault)
 arm.rotation.x=T.MathUtils.lerp(arm.rotation.x,capture(channel)-lean*.49-.055,mix*.82)
 arm.rotation.z+=d*Math.abs(capture(channel+2))*.51*mix
 arm.rotation.y=d*(.055+.21*run)+capture(channel+3)*.18*mix
 elbow.rotation.x=T.MathUtils.lerp(elbow.rotation.x,capture(channel+1)*.94+b*.46,mix*.87)
 elbow.rotation.z=-capture(channel+3)*.13*mix
 }else{
 let drag=[.91,.32,.71,.77,.86,.55,.91,.62][style]
 arm.rotation.y=d*(.145+.107*Math.cos(phase+.7*d))*drag
 arm.rotation.x+=.23*Math.sin(phase-.47*d+style)*drag-.18*extend
 elbow.rotation.x+=.128*Math.sin(phase*1.5+d)*drag
 }
 if(dead){
  const sidePull=d*Math.sin(t*2.37+style)
  arm.rotation.x+=extend*(.25+.23*sidePull)+.08*twitch
  elbow.rotation.x+=.12*extend*(1-sidePull)
  arm.rotation.z+=d*.067*extend
 }else if(side){
  arm.rotation.x+=.24*extend+.29*vault
 }else if(vault>0)elbow.rotation.x+=.26*vault
 wrist.userData.bend.target.rotation.z=-d*(dead?.31+.17*breath+.29*extend:.23+run*.47+.36*extend)
 wrist.rotation.set(dead?-.31+Math.sin(phase*2+d)*.19:.035-.27*extend,-d*(dead?.39:.081),d*(dead?.25+.13*twitch:.037))
 }
 if(hero&&vault>.02&&state.rail!==undefined){
  const contact=vault*(1-T.MathUtils.smoothstep(Math.abs(state.rail),.21,.81))
  const pose=supportArm(state.rail-.145,clamp(state.drop-.31,.16,.51))
  for(const {arm,elbow,wrist,d} of parts){
   const mix=contact*(d===1?1:.67)
   arm.rotation.x=T.MathUtils.lerp(arm.rotation.x,pose.shoulder-body.rotation.x,mix)
   arm.rotation.z=T.MathUtils.lerp(arm.rotation.z,.13*d,mix)
   elbow.rotation.x=T.MathUtils.lerp(elbow.rotation.x,pose.elbow,mix)
   wrist.rotation.x=T.MathUtils.lerp(wrist.rotation.x,pose.palm,mix)
  }
 }
 // Keep a planted sole at pavement height; leave flight phases in the run clip.
 waist.position.y=T.MathUtils.lerp(floor,waist.position.y,Math.max(run*.82,vault))+.002*breath-.31*vault
 for(let {d,hip,knee,ankle,weight,forward} of anchors){
 let goal=forward-d*.103*Math.sin(waist.rotation.y)
 let weightNow=weight*m*(1-vault)
 let limit=Math.sqrt(Math.max(.1,.828**2-goal**2))+.095-d*.103*waist.rotation.z
 waist.position.y+=Math.min(0,limit-waist.position.y)*weightNow
 }
 for(let {d,hip,knee,ankle,weight,forward} of anchors){
 let leg=solveLeg(forward-d*.103*Math.sin(waist.rotation.y),waist.position.y-.095+d*.103*waist.rotation.z-slope*forward)
 let blend=weight*m*(1-vault)
 hip.rotation.x=T.MathUtils.lerp(hip.rotation.x,leg.hip,blend)
 knee.rotation.x=T.MathUtils.lerp(knee.rotation.x,leg.knee,blend)
 ankle.rotation.x=T.MathUtils.lerp(ankle.rotation.x,-leg.hip-leg.knee+slope,blend)
 }
 applyActing(puppet,state,t,phase,run,low,m,dt)
 expression(puppet,state,t,dt,run)
 if(!dead)secondary(puppet,state,t,phase,m,run,turn,dt)
 else intent(puppet,state,t,m,phase)
 gesture(puppet,state,t,m,phase,turn,dt)
 weightShift(puppet,state,t,m,phase,turn,dt)
 if(hero&&state.camera)photo(null,true,frameCamera(puppet,state))
 if(dead)infectedWeight(puppet,state,low,t)
 else if(state.talk!=null)passPrint(puppet,rig,state.talk)
 articulation(puppet,state,t,phase,m,run,dt)
 express(puppet,state,t,phase,m,dt)
 weight18(puppet,state,t,phase,m,dt)
 balance19(puppet,state,t,m,dt);motion20(puppet,state,t,m,phase,dt)
 dynamics(puppet,state,t,speed,phase,dt)
 if(dead)recoil24(puppet,state,t,phase)
 else weight24(puppet,state,speed,t,dt)
 if(hero&&state.talk==null){
  // The eyes lead the chest, then the pelvis and the loaded foot.
  const lead=damp(puppet.blend.lead25||0,state.lead25?turn:0,11)
  puppet.blend.lead25=lead
  body.rotation.y+=lead*.34;head.rotation.y-=lead*.24
  waist.rotation.y+=lead*.13
  body.rotation.z+=lead*.098*run
  followLoad26(puppet,turn+twist*.54,dt,m,phase)
  carry27(puppet,state,dt,m,phase,turn+twist*.4,run)
  // Let weight transfer across both feet before the free leg changes sides.
  const side=state.walk37?.side??damp(puppet.blend.side25||0,state.side25||0,12)
  const back=state.walk37?.back??damp(puppet.blend.back30||0,state.reverse30?1:0,12)
  puppet.blend.side25=side;puppet.blend.back30=back
  if(!vault&&!state.air29){
   const weight=m*Math.min(1,Math.abs(side)+back)
   waist.position.y-=.023*weight
   body.rotation.x+=m*(.077*back+.042*Math.abs(side))
   body.rotation.z-=m*.046*side
   head.rotation.z+=m*.031*side
   if(gait){
    const lag=gait.load-gait.pull
    body.rotation.x-=.115*gait.load
    head.rotation.x+=.09*gait.load
    bag.rotation.x+=.12*lag
    bag.position.z+=.023*gait.pull
    const lean=state.steady42?0:gait.transfer42||0,drag=state.steady42?0:gait.swing42||0
    body.rotation.z-=.088*lean
    head.rotation.z+=.068*lean
    bag.rotation.z+=.12*(lean-drag)
    bag.position.x+=.024*drag
    bag.position.y+=.003*breath*(1-m)-.011*Math.abs(lag)
   }
   if(!gait)for(const {d,hip,knee,ankle} of parts){
    const load=.5+.5*d*Math.cos(phase-.4)
    const flex=weight*(.12+.12*load)
    hip.rotation.x+=flex*.49
    knee.rotation.x-=flex
    ankle.rotation.x+=flex*.51
    hip.rotation.z+=d*.058*weight
    ankle.rotation.y-=.105*side*m
   }
  }
  if(Math.abs(side)>.001&&m>.01&&!vault){
   waist.rotation.y-=side*.16*m
   if(!gait)for(const {d,hip,ankle} of parts){
    const reach=side*m*(.052*d+.21*d*Math.sin(phase-.63))
    hip.rotation.z+=reach;ankle.rotation.z-=reach
    hip.rotation.x*=1-.55*Math.abs(side)
   }
  }
 }
 if(hero){
  shade.position.y=.033-(state.shadowDrop||0)
  if(state.air29){
   if(!gait)puppet.blend.grounded37=false
   const {arc,u,load,land}=state.air29,bend=.83*load+land
   if(!gait)waist.position.y-=.115*bend
   bag.rotation.x+=.12*arc*(1-2*u)-.09*land
   bag.position.y+=.022*(arc-land)
   body.rotation.x-=.24*bend+.14*arc
   head.rotation.x+=.12*bend+.09*arc
   body.rotation.z+=.055*arc
   for(const part of parts){
    const {d,arm,elbow,hip,knee,ankle}=part
    const lead=d<0
    if(!gait){
     part.stance=part.lock=null;part.replant=0
     const tuck=arc*(lead?1.44-.54*u:.23+.26*u)
     hip.rotation.z+=d*.16*arc
     hip.rotation.x=hip.rotation.x*(1-arc)+.58*bend+tuck
     knee.rotation.x=knee.rotation.x*(1-arc)-1.14*bend-(lead?1.17:1.57)*arc
     ankle.rotation.x=ankle.rotation.x*(1-arc)+.56*bend+(lead?.11:.5)*arc
    }
    arm.rotation.z+=d*(.28*arc+.09*bend)
    if(!state.aimReady||lead){
     arm.rotation.x+=d*.6*arc-.22*load+.2*land
     elbow.rotation.x+=.28*arc
    }
   }
  }
 }
 if(hero&&!gait)for(const leg of parts)leg.sole42.z=0
 if(hero||dead)settle34(puppet,state,dt,m,phase,t)
 if(hero)balance32(puppet,state,m,run,phase,turn,dt)
 if(!dead&&(!state.air29||gait)&&state.talk==null&&state.world)footwork(puppet,rig,state,m,run,low,phase,dt,state.field19?pavement26:null)
 if(hero&&state.air29?.arc>0)for(const leg of parts)leg.sole42.z=0
 if(!dead){
  const stress=state.hurt25?1:run*.68
  const breath28=stress*Math.sin(t*4.12+style)
  body.rotation.x+=.013*breath28
  head.rotation.x-=.008*breath28
  jaw.position.y-=.0015*stress*(1+Math.sin(t*4.12))
  for(const {arm,d} of parts)arm.rotation.z+=d*.014*breath28
  for(const lid of faceData.lids)lid.rotation.x-=stress*.073
 }
 if(hero||dead)flex27(parts)
 tag14.rotation.set(.17+.16*m*Math.sin(phase*2-.34)-.17*(state.grip?Math.sin(state.grip.age*.18):0),dead?-.28:.23,(dead?.28:.014)+.093*m*Math.sin(phase-.28)-turn*.09)
 }
 return {rig,pose,puppet,shade,lod,skin,photo,hand:parts[1].wrist}
}
// Fold amplitudes remain in model space so creases deform with elbow skin weights.
const clothCache=new WeakMap()
function drape(source,id,sleeve){
 let variants=clothCache.get(source)
 if(!variants)clothCache.set(source,variants=new Map())
 if(variants.has(id))return variants.get(id)
 const g=source.clone(),p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  const a=Math.atan2(x,z)
  const w=sleeve?Math.exp(-((y+.307)**2)/.0052):Math.exp(-((y-.087)**2)/.0144)
  const pull=sleeve?0:Math.exp(-((Math.abs(x)-.144)**2)/.0006)*T.MathUtils.smoothstep(y,.09,.39)
  const compression=.0051*w*Math.sin(91*y+2.4*Math.sin(a*3.7-id)+a+id)
  const f=compression+.0039*w*Math.sin(y*114+a*2+id+.65*Math.sin(5*a+y*27))+.0019*Math.sin(y*56+4*a+id)-.0047*pull
  const compress=sleeve?1:1-(id===1?.086:.029)*w
  p.setXYZ(i,(x+Math.sin(a)*f)*compress,y+.0013*w*Math.cos(a*6+id),z+Math.cos(a)*f)
 }
 g.computeVertexNormals()
 variants.set(id,g)
 return g
}
