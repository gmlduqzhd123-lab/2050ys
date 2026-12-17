import {T,group,box,beam,cyl,ball} from './art.js'
const strap='leather:473e32',iron='metal:69665c',seal='leather:282a27',tape=0xcfc5a5
const bell=(x,r)=>Math.exp(-x*x/(r*r))
// Refine the face in its authored coordinates before welding the weighted skin.
export function portrait18(mesh,infected,i){
 const {color,position}=mesh.attributes
 if(!color)return
 for(let n=0;n<position.count;n++){
  let x=position.getX(n),y=position.getY(n),z=position.getZ(n)
  const f=1-T.MathUtils.smoothstep(-.065,-.023,z)
  if(f<=0)continue
  const u=Math.abs(x),jaw=bell(y-.051,.042),line=bell(u-.031+(y-.072)*.38,.003)*bell(y-.064,.021)
  const brow=bell(u-.031,.025)*bell(y-.121,.009),eye=bell(u-.032,.019)*bell(y-.098,.012)
  const lip=bell(y-.05,.0048)*bell(x,.024),scar=bell(x+.023*Math.cos(i*2)+.38*(y-.071),.0012)*bell(y-.077,.019)
  const nose=bell(x,.013)*bell(y-.092,.024),fold=bell(y-.072,.019)*bell(u-.048,.021)
  const asym=Math.sin(i*1.86),v=infected?1:.16
  position.setXYZ(n,x+f*v*jaw*(.0039*asym+x*.082*Math.cos(i)),y-.003*asym*eye*f,
   z+f*(.0021*line+.0047*v*eye-.0022*brow-.0018*nose-.0022*fold-.001*lip))
  const freckles=Math.max(0,Math.sin(x*1293+y*396)*Math.cos(y*1331-x*216)-.79)*fold
  const muted=1-f*(.18*line+.12*eye+.32*scar*v+.21*lip+.69*freckles)
  color.setXYZ(n,color.getX(n)*(muted+f*(.055*fold+.081*lip)),color.getY(n)*muted,color.getZ(n)*(muted+.052*eye))
 }
}
function radio(body,x,y,z){
 const p=group(body,x,y,z)
 box(p,seal,0,0,0,.071,.114,.039,.008)
 cyl(p,seal,.021,.106,.001,.004,.006,.113,8)
 box(p,'lit:7ab497',0,.025,-.022,.053,.017,.005)
 for(let j=0;j<5;j++)box(p,iron,0,-.005-.007*j,-.022,.055,.002,.005)
}
export function outfits18(body,head,parts,kind,i,curve){
 const dead=kind==='dead',hero=kind==='hero'
 if(dead){
  const oilskin=['cloth:314a49','cloth:9d4633','cloth:9f7137','cloth:263746','cloth:806343','cloth:a24921','cloth:77723d','cloth:687369'][i]
  if(i===0||i===2){
   for(let d of [-1,1]){
    curve(body,strap,[[d*.092,.302,-.142],[d*.115,.437,-.107],[d*.112,.47,0],[d*.091,.347,.116]],.014)
    box(body,iron,d*.105,.343,-.139,.042,.057,.012,.006)
   }
   box(body,oilskin,.012,.149,-.128,.235,.189,.044,.026)
   for(let j=-2;j<=2;j++)box(body,0x747166,.012+.037*j,.221,-.153,.013,.007,.006)
  }
  if(i===1){
   curve(body,'cloth:52362c',[[-.082,.421,-.096],[0,.275,-.155],[.062,.203,-.149],[.145,.037,-.078]],.021)
   box(body,'leather:705146',.093,.108,-.126,.142,.101,.063,.017).rotation.z=.36
  }
  if([3,5,6,7].includes(i)){
   for(let d of [-1,1]){
    const panel=group(body,d*.092,.288,-.102)
    panel.rotation.y=-d*.19
    box(panel,oilskin,0,0,0,.137,.264,.07,.022)
    for(let y of [-.073,.07])box(panel,i===3?0xa9c5ce:tape,0,y,-.038,.127,.024,.006)
    box(panel,seal,0,-.019,-.04,.137,.035,.012)
   }
   radio(body,-.098,.352,-.159)
  }
  if([4,6,7].includes(i)){
   const g=group(head,.005,.204,.008)
   g.rotation.z=(i-5)*.053
   const c=i===7?'metal:506370':i===6?'metal:976c32':'metal:c1872c'
   ball(g,c,0,-.013,-.009,.121,.057,.137,15)
   ball(g,c,0,-.039,-.042,.129,.009,.162,16)
   box(g,tape,0,.038,0,.033,.013,.15,.005)
   if(i===7)for(let d of [-1,1])ball(head,seal,d*.043,.099,-.103,.044,.029,.017,9)
  }
  if(i===2||i===5){
   for(let d of [-1,1])for(let n=0;n<4;n++){
    curve(head,0x332621,[[d*(.06+.005*n),.171,-.051],[d*.089,.126,-.053],[d*(.082+.003*n),.072-.011*n,-.074+n*.012]],.0014)
   }
  }
 }else{
  if(hero)radio(body,-.143,.337,-.12)
  for(const d of [-1,1]){
   const q=d*.099
   curve(body,strap,[[q,.46,.021],[d*.147,.443,-.069],[d*.131,.304,-.124],[d*.122,.147,-.123]],.007)
   for(let j=0;j<8;j++)box(body,tape,d*(.122+.0011*j),.177+.013*j,-.13,.003,.006,.002)
  }
 }
 for(let {arm,elbow,wrist,d} of parts){
  if(!dead||i===4||i===6){
   for(let n=0;n<3;n++)curve(elbow,n===1?0x9e9278:strap,[[d*.059,-.192-n*.007,.031],[d*.069,-.193-n*.007,-.013],[d*.051,-.18-n*.007,-.048]],.0023)
   for(let j=-1;j<3;j++)ball(wrist,dead?0x685842:0x68584c,.021*d,-.079,(j-.5)*.018,.008,.011,.008,6)
  }
  if(!dead&&d===-1){
   cyl(elbow,seal,0,-.214,0,.069,.065,.033,10)
   box(elbow,iron,-.061,-.212,0,.022,.056,.051,.007)
   box(elbow,'metal:315053',-.074,-.212,0,.009,.039,.035)
  }
  if(dead&&[3,4,5,6].includes(i))for(let h of [-.108,-.149])cyl(arm,tape,0,h,0,.11,.11,.02,14)
 }
}
export function weight18(p,state,t,phase,m,dt){
 const {parts,body,waist,head,dead,blend,bag}=p
 const damp=(k,v,l)=>blend[k]=T.MathUtils.damp(blend[k]||0,v,l,dt)
 const sprint=damp('acc',m,6),load=damp('lag18',sprint,4)
 const heave=(sprint-load)*.38
 const breath=Math.sin(t*(2.23+1.24*(state.winded||0)))
 if(dead){
  const sway=(1-(state.drop||0))*(state.limp18?1:.13)
  body.rotation.z+=sway*.174*Math.sin(phase)
  if(state.weakArm18){parts[0].arm.rotation.x*=.62;parts[0].elbow.rotation.z+=.35*sway}
  if(state.zone==='head'&&state.hitAge<9)head.rotation.x+=.49*Math.sin(Math.PI*(1+state.hitAge)/10)
  return
 }
 const relax=state.talk!=null||state.flash||state.slide||state.camera
 const brace=damp('brace18',!relax&&state.wall18?1:0,14)
 const limp=state.injury||0,loadArm=state.reload18||0,gun=state.ranged18&&!relax
 const aim=damp('hold18',gun?.8:0,13)
 const [l,r]=parts
 body.rotation.x+=-.52*heave+.043*limp+.015*breath*(state.winded||0)
 waist.rotation.z+=limp*m*.069*Math.sin(phase-.52)
 head.rotation.x+=heave*.32-.037*limp
 body.rotation.y+=brace*.28+.19*loadArm-.074*aim
 head.rotation.y-=brace*.19
 l.arm.rotation.x+=brace*.67+.71*loadArm+aim*.55
 l.elbow.rotation.x+=brace*1.18+.74*loadArm+aim*.69
 l.wrist.rotation.x-=.64*brace;l.arm.rotation.z-=.18*brace
 r.arm.rotation.x+=aim*.71-.36*loadArm;r.elbow.rotation.x+=.6*aim+.55*loadArm
 r.wrist.rotation.z-=.33*loadArm
 if(bag){bag.rotation.x+=heave*.56;bag.rotation.z+=.042*limp*Math.sin(phase-.26)}
}
