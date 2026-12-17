import {T,group,box,beam,cyl,ball,mesh,label,batch,pi} from './art.js'
const brass='metal:b68a50',iron='metal:404540',steel='metal:92958e',stone='stone:8a8372',gold='lit:ffb55b'
export function portDetails(g,k){
 if(k==='A'){
  // The hull sits above a line of illuminated cross braces.
  for(let i=-7;i<=7;i++){
   const x=i*.923,y=.66+.22*(x/7)**4
   box(g,'wood:513a2b',x,y,-2.403,.089,.881,.16).rotation.x=-.14
   for(let j of [0,1])ball(g,brass,x,y-.17+.412*j,-2.304,.033,.033,.019,6)
   box(g,gold,x+.44,y-.331,-2.411,.764,.025,.088)
  }
  for(let d of [-1,1])for(let j=1;j<=4;j++){
   const x=d*(j*1.66+.14)
   cyl(g,iron,x,.435,-.913,.061,.084,.871,10)
   cyl(g,brass,x,.878,-.913,.082,.082,.058,10)
   if(j===4)continue
   for(let b=0;b<6;b++){
    const anchor=n=>[x+d*1.66*n/6,.79-.227*Math.sin(pi*n/6),-.913]
    beam(g,iron,anchor(b),anchor(b+1),.013,5)
   }
  }
  for(let i=0;i<48;i++){
   const q=group(g);q.rotation.y=pi*i/24
   box(q,0x695948,0,.026,7.83,.851,.006,.037)
  }
 }
 if(k==='B'){
  for(let i=-27;i<=27;i++){
   const x=i*.396,y=4.34+.197*(x/11)**4
   beam(g,'wood:306059',[x,y,-4.421],[x,y+.37,-3.044],.127,9)
   for(let n=0;n<3;n++)cyl(g,[0x6e342b,0xc6b276,0x277364][n],x,y+.371,-3.037+.026*n,.134-.039*n,.134-.039*n,.028,10).rotation.x=pi/2
  }
  for(let i=-2;i<=2;i++){
   for(let n=0;n<3;n++)cyl(g,n===1?0xb8864a:0x6b3525,i*4,3.74+n*.099,-4.434,.297+n*.03,.289+n*.03,.09,14)
  }
 }
 if(k==='C'){
  for(let j=0;j<15;j++){
   const y=(j+1)*.172,z=-.831-.36*j
   box(g,j%4?0x746b58:0xc1975b,8.981,y+.007,z-.107,1.66,.008,.044).userData.walkSurface=true
   if(j%4===1){
    box(g,iron,10.043,y+.47,z,.074,.212,.288)
    box(g,gold,9.999,y+.457,z,.027,.083,.217)
   }
  }
  const p=group(g,10.026,2.55,-5.41);p.rotation.y=-pi*.5
  label(p,'고소동　 천사벽화길',0,.68,0,1.361,.29,'#2a4750')
 }
 if(k==='D'){
  for(let i=0;i<5;i++){
   const x=-12.72+4.44*i
   for(let j=0;j<18;j++){
    const y=3.88-.322*Math.sin(pi*j/18)
    beam(g,iron,[x-2.22+j*.247,y,-5.793],[x-2.22+(j+1)*.247,3.88-.322*Math.sin(pi*(j+1)/18),-5.793],.017,5)
    if(j%3===1)ball(g,j%2?gold:0xb83d28,x-2.22+j*.247,y-.071,-5.793,.049,.087,.049,6)
   }
   box(g,steel,x,2.947,-5.85,4.164,.151,.213)
   box(g,iron,x+1.95,1.551,-5.85,.148,2.969,.201)
  }
 }
 if(k==='E'){
  for(let x of [5.17,6.91,8.65]){
   for(let d of [-1,1])box(g,steel,x+d*.416,5.69,-4.635,.039,.863,.051)
   box(g,iron,x,6.1,-4.619,.858,.06,.052)
  }
  for(let i=0;i<18;i++)box(g,i%4?steel:brass,-7.57+.27*i,1.682,-4.704,.057,3.28,.086).rotation.y=.54
  for(let i=0;i<6;i++)box(g,stone,-1.33,.032,-4.16+i*.28,3.49,.038,.022).userData.walkSurface=true
  label(g,'HAMEL   /   1653 — 1666',-5.124,2.105,-4.538,2.65,.318,'#283a49')
 }
 if(k==='F'){
  for(let d of [-1,1])for(let j=0;j<10;j++){
   const x=d*2.829,z=j*.84+.253
   box(g,stone,x,.117,z,.251,.241,.823)
   box(g,j%3===1?gold:steel,x,.248,z,.181,.025,.18)
   box(g,iron,x-.235*d,.023,z,.113,.014,.794).userData.walkSurface=true
   if(j===4||j===7){
    const ring=mesh(g,new T.TorusGeometry(.292,.074,9,32),0xd74c1e,x,.865,z)
    ring.rotation.y=pi*.5
    for(let a=0;a<4;a++)box(ring,0xf1ddc4,Math.cos(pi*.5*a)*.292,Math.sin(pi*.5*a)*.292,0,.161,.161,.145,.025)
   }
  }
 }
}
export function fishShutter(scene){
 const g=group(scene,110.12,.06,-5.682)
 for(let j=0;j<24;j++){
  const y=.051+.108*j
  box(g,j%2?'metal:908c7a':'metal:89877c',0,y,0,1.59,.114,.083)
  box(g,iron,0,y-.048,.045,1.59,.018,.027)
 }
 box(g,iron,0,.044,.047,1.607,.077,.108)
 label(g,'비상 출입구',0,1.475,.07,1.157,.312,'#863825')
 batch(g)
 return s=>{
  const a=s.op17
  g.visible=!!(a?.route==='shop'&&!a.stage&&!s.room&&Math.abs(s.x-110)<30)
  if(!g.visible)return
  const remain=a.busy?Math.max(.02,(a.busy-s.tick)/(s.cleaned?30:120)):1
  g.scale.y=remain;g.position.y=.061+2.587*(1-remain)
 }
}
