import heads from './heads.json'
import {T,V,pi,box,ball,group,mesh,beam,cyl,batch,shadow,label,mat,prune,textures} from './art.js'
import {clamp} from './rules.js'
// Tailored rings with non-circular cross sections and compressed fabric along seams.
function garment(parent,m,rows,fold=.004,count=22,order=2){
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
function curve(p,m,pts,w){mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new V(...a))),14,w,5),m)}
const dark=0x172023,steel=0x777c77,web=0x2b302c,pack='leather:796e58',zip=0xb5a482,strap=0x352f26
function backpack(root){
 let p=group(root,0,.23,.143)
 garment(p,pack,[[-.261,.005,.01,.079],[-.25,.145,.072,.079],[-.21,.18,.096,.085],[-.188,.176,.103,.085],[-.122,.17,.098,.088],[.08,.178,.108,.067],[.144,.17,.097,.053],[.204,.16,.072,.047],[.22,.126,.053,.04],[.226,.018,.01,.042]],.005,32,3.6)
 box(p,'cloth:49544c',0,-.101,.183,.285,.217,.09,.034)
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
 label(p,'여수  ·  04',0,.113,.23,.17,.046,'#603620','#ffe1a9')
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
 batch(p);prune(p);return p
}
function face(p,infected,k){
 const sex=k==='D'||infected?'male':'female',skin=infected?0x736659:0x996451,hair=infected?0x302722:k==='E'?0x382219:0x1e1815
 const base=new T.BufferGeometry(),uv=new T.Float32BufferAttribute(heads.uv.map(v=>v/10000),2)
 let pos=new T.Float32BufferAttribute(heads[sex].map(v=>v/10000),3)
 base.setAttribute('position',pos);base.setAttribute('uv',uv);base.setIndex(heads.index);base.computeVertexNormals()
 const groupHead=group(p,0,-.016,-.021)
 let m=new T.MeshStandardMaterial({map:textures.face,color:infected?0x98a497:k==='D'?0xcab7a6:0xfff0e1,roughness:.89})
 mesh(groupHead,base,m)
 cyl(p,skin,0,.004,.008,.052,.066,.13)
 let [ex,ey,ez]=heads[sex+'Eye']
 for(let d of [-1,1]){
 let fx=ex*d
 ball(groupHead,infected?0xc3b786:0xa59787,fx,ey,ez,.0136,.0136,.0136)
 ball(groupHead,infected?'lit:ffd497':0x2c2016,fx,ey-.00085,ez-.0125,.0059,.006,.0016)
 ball(groupHead,0x131412,fx,ey-.00085,ez-.014,.003,.003,.0008)
 curve(groupHead,0x422b21,[[d*.012,ey+.018,ez-.013],[d*.032,ey+.021,ez-.013],[d*.051,ey+.018,ez-.007]],.0018)
 }
 let hgeo=base.clone(),xyz=hgeo.attributes.position,idx=[]
 for(let i=0;i<pos.count;i++){
 let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),u=Math.sin(x*286+z*320)*.002
 xyz.setXYZ(i,x*1.09+u,y+.005+u,z*1.09)
 }
 for(let i=0;i<heads.index.length;i+=3){
 let tri=heads.index.slice(i,i+3)
 let ok=tri.every(j=>{
  let x=pos.getX(j),y=pos.getY(j),z=pos.getZ(j)
  return y>.10-z*.89-.013*Math.sin(x*29)&&!(Math.abs(x)>.063&&y<.147&&z<.038)
 })
 if(ok)idx.push(...tri)}
 hgeo.setIndex(idx);hgeo.computeVertexNormals()
 mesh(groupHead,hgeo,hair)
 for(let d of [-1,1])for(let j=0;j<14;j++){
 let a=j*.0017
 curve(groupHead,j%3===0?hair:0x2e221b,[[d*(.018+a),.215,.003],[d*(.051+a*.45),.2,-.031],[d*(.068+a*.37),.167,-.043],[d*.079,.122+a,-.033]],.004)
 }
 if(k!=='D'&&!infected&&k!=='hero'){
 ball(groupHead,hair,.003,.14,.078,.092,.109,.064,18)
 ball(groupHead,hair,.01,.067,.123,.058,.058,.061,15)
 for(let d of [-1,1])ball(groupHead,hair,d*.075,.091,.046,.019,.076,.056)
 }else if(infected){
 for(let i=0;i<12;i++){let a=i*2.4;ball(groupHead,i%3?0x4f3a32:0x6a5b44,.048*Math.sin(a),.108+.056*Math.cos(i*2.7),-.076-.02*Math.cos(a),.013,.018,.019,6)}
 }
}

export function actor(kind){
 const hero=kind==='hero',dead=kind==='dead',rig=group(null),waist=group(rig,0,.925,0),body=group(waist),head=group(body,0,.514,-.014),parts=[]
 let coat=hero?'cloth:ff9c47':dead?'cloth:898b78':kind==='B'?'cloth:ffc6ac':kind==='D'?'cloth:8cb3b6':'cloth:cad4a9'
 let trim=hero?'cloth:d98748':coat,pants=dead?'cloth:444545':'cloth:3a464a',glove=dead?0x70665a:0x312d27
 let shade=shadow(rig,0,.033,.05,1.2,1.36)
 garment(body,coat,[[-.115,.171,.117],[-.1,.208,.135],[-.067,.209,.13],[-.03,.191,.127],[.006,.185,.139],[.039,.187,.13],[.082,.176,.115],[.148,.172,.118],[.234,.178,.141],[.31,.212,.151],[.365,.225,.133],[.416,.219,.117],[.45,.147,.104],[.48,.093,.093],[.491,.071,.079]],.005)
 if(hero){
 garment(body,web,[[.43,.106,.108],[.465,.123,.108],[.505,.105,.11],[.542,.092,.104]],.004)
 let hood=garment(head,trim,[[-.08,.097,.09,.039],[-.049,.16,.122,.047],[-.019,.177,.151,.051],[.022,.148,.155,.049],[.052,.15,.145,.041],[.098,.137,.158,.04],[.142,.142,.144,.03],[.194,.124,.145,.008],[.228,.112,.127,.003],[.246,.093,.087,-.009],[.265,.056,.061,-.021],[.273,.002,.003,-.023]],.0045,36)
 curve(head,strap,[[0,.269,-.02],[0,.234,.107],[0,.169,.169],[0,.091,.203],[0,.022,.206]],.002)
 let idx=hood.geometry.index.array,open=[]
 for(let k=0;k<idx.length;k+=3){let j=idx[k]%37;if(!(j>12&&j<25))open.push(idx[k],idx[k+1],idx[k+2])}
 hood.geometry.setIndex(open);hood.material.side=T.DoubleSide
 face(head,false,'hero')
 let scarf=ball(head,0x22272a,0,.033,-.066,.108,.057,.089)
 for(let d of [-1,1])ball(head,0x211f1c,d*.089,.125,-.043,.03,.113,.081)
 
 for(let d of [-1,1]){
  curve(head,web,[[d*.05,.225,-.099],[d*.093,.171,-.118],[d*.108,.088,-.118],[d*.099,.006,-.101]],.006)
  curve(body,dark,[[d*.149,.382,.144],[d*.169,.443,.077],[d*.169,.436,-.085],[d*.146,.283,-.129],[d*.18,.074,-.064]],.028)
  box(body,steel,d*.14,.308,-.149,.044,.04,.021,.005)
 }
 }else face(head,dead,kind)
 if(dead){
 head.rotation.z=.43
 for(let i=0;i<8;i++){let x=Math.cos(i*3.86)*.16;box(body,'rust:45332b',x,-.1,-.09,.058,.116,.018).rotation.z=.25*Math.sin(i*21)}
 }else {
 box(body,web,0,.182,-.135,.013,.46,.012)
 for(let d of [-1,1])box(body,trim,.097*d,.23,-.118,.109,.124,.018,.008).rotation.y=-.35*d
 }
 batch(head);head.removeFromParent()
 batch(body);body.add(head)
 let bag=hero?backpack(body):null
 for(let d of [-1,1]){
 let hip=group(waist,d*.103,0,0),knee=group(hip,0,-.435,0),ankle=group(knee,0,-.394,0)
 let arm=group(body,d*.21,.378,0),elbow=group(arm,0,-.302,0)
 garment(ankle,'leather:312d2b',[[-.09,.07,.14,-.049],[-.056,.076,.143,-.052],[-.02,.072,.132,-.045],[.018,.061,.08,.01],[.076,.067,.064,.01]],.002,10)
 box(ankle,0x191c1b,0,-.076,-.04,.146,.04,.289,.015)
 batch(ankle);ankle.removeFromParent()
 garment(knee,pants,[[-.376,.065,.067],[-.339,.082,.083],[-.316,.069,.075],[-.252,.079,.087],[-.186,.081,.098,.02],[-.113,.09,.094],[-.06,.078,.09],[-.025,.087,.099],[.023,.082,.084],[.056,.065,.077]],.004,14)
 batch(knee);knee.add(ankle);knee.removeFromParent()
 garment(hip,pants,[[-.49,.056,.073],[-.436,.092,.095],[-.405,.094,.101],[-.384,.092,.099],[-.319,.095,.115],[-.189,.103,.13],[-.09,.11,.136],[0,.096,.12],[.057,.072,.091]],.004,16)
 box(hip,pants,d*.094,-.212,.002,.057,.151,.143,.017)
 batch(hip);hip.add(knee)
 garment(elbow,coat,[[-.261,.052,.049],[-.244,.058,.064],[-.225,.069,.061],[-.208,.069,.07],[-.181,.069,.071],[-.132,.077,.075],[-.076,.083,.087],[-.032,.078,.081],[.014,.084,.085],[.047,.069,.065]],.004,16)
 cyl(elbow,web,0,-.248,0,.064,.061,.032)
 ball(elbow,glove,0,-.3,0,.041,.08,.052)
 for(let i=0;i<4;i++)ball(elbow,glove,-d*.01,-.36-(i%3)*.006,i*.021-.032,.018,.045,.014,7)
 ball(elbow,glove,-d*.024,-.314,-.04,.023,.045,.017)
 batch(elbow);elbow.removeFromParent()
 garment(arm,coat,[[-.354,.054,.062],[-.323,.07,.075],[-.304,.088,.081],[-.263,.082,.093],[-.242,.086,.091],[-.209,.082,.094],[-.139,.086,.101],[-.052,.1,.111],[.002,.091,.104],[.043,.073,.095],[.068,.041,.053],[.077,.001,.001]],.004,18)
 if(hero){
 cyl(arm,'leather:393b38',0,-.089,0,.102,.095,.063,18)
 cyl(arm,0xc0b59b,0,-.127,0,.095,.096,.021)
 cyl(arm,0xa88e66,0,-.161,0,.093,.093,.01)
 }
 batch(arm);arm.add(elbow)
 parts.push({d,hip,knee,ankle,arm,elbow})
 }
 function pose(t,step,speed,low,look,reach=0){
 let run=clamp((speed-2.25)/2,0,1),m=clamp(speed*1.25,0,1),b=low*.82,lean=-(dead?.41:.042)-b*.62-run*.2-m*.083,walk=Math.sin(step)
 waist.position.y=.913-.305*b-.018*m+.026*m*Math.cos(step*2+.35)+.004*Math.sin(2.5*t)
 body.rotation.set(lean,-.125*m*walk+(dead?.13*Math.sin(t*3):0),dead?.123+.06*Math.cos(step):.029*m*walk)
 head.rotation.x=-lean*.76+Math.sin(t*1.84)*.023;head.rotation.y=clamp(look,-.78,.78)
 if(bag){bag.rotation.x=.035*Math.cos(2*step+.42)*m;bag.rotation.z=.044*m*walk;bag.position.y=.24+.013*m*Math.cos(2*step-.76)}
 for(let {d,hip,knee,ankle,arm,elbow} of parts){
 let a=d*walk*m,flex=Math.max(0,d*Math.cos(step))*m
 hip.rotation.x=b+(.47+run*.37)*a+.19*flex+.28*run
 knee.rotation.x=-1.71*b-.044-(.55+.74*run)*flex
 ankle.rotation.x=-(hip.rotation.x+knee.rotation.x)*.63
 arm.rotation.z=d*(.134+.04*Math.sin(t*2+d))
 arm.rotation.x=-lean*.33-(.4+.34*run)*a-.18+(dead?.43+.23*d+.84*reach:0)+(d>0?reach*.43:0)
 elbow.rotation.x=.31+m*.3+run*.78+b*.48+(dead?.12:0)+(d>0?reach*.95:0)
 }}
 return {rig,pose,shade}
}

