import {T,box,cyl,beam,ball,group,mesh,label,shadow} from './art.js'

const tin='metal:889496',brass='metal:b19363',rope='cloth:b29b74'
export function harbor22(g,k){
 if(k==='A'){
  // Deck ropes and iron plugs follow the changing beam of the hull.
  for(let d of [-1,1]){
   for(let i=2;i<10;i++){
    const f=Math.sqrt(i/9),z=-6+d*(2.2+1.2*f+.035)
    for(let j=-3;j<=3;j++)cyl(g,'metal:423427',j*1.98,.74+.268*i,z,.026,.028,.027,6).rotation.x=Math.PI/2
   }
   for(let x of [-7.35,7.35]){
    const p=group(g,x,.73,-6+d*3.26)
    for(let j=0;j<4;j++)mesh(p,new T.TorusGeometry(.186-.013*j,.028,5,18),rope,0,j*.053,0).rotation.x=Math.PI/2
    beam(p,rope,[0,.09,0],[-Math.sign(x)*.6,1.7,d*.01],.028)
   }
  }
  for(let i=0;i<44;i++){
   const u=Math.PI*i/43
   const band=box(g,i%6?'stone:b59c77':brass,10.24*Math.cos(u),.023,-4.8+8.64*Math.sin(u),.62,.012,.138)
   band.rotation.y=Math.atan2(.844*Math.cos(u),Math.sin(u))
  }
 }
 if(k==='B'){
  for(let j=-2;j<=2;j++){
   const x=j*4
   // The missing shadow of the centre column is a clue in the original story.
   if(j)shadow(g,x,.553,-4.77,2.29,1.56)
   for(const side of [-1,1])for(let i=0;i<5;i++){
    const a=side*(i+1)*.28
    box(g,i%2?0xa77448:0x1e564d,x+a,4.06+.18*Math.abs(a),-4.07,.23,.11,.118).rotation.z=side*.2
    cyl(g,brass,x+a,4.05+.18*Math.abs(a),-3.996,.029,.029,.04,6).rotation.x=1.571
   }
   for(let n=0;n<4;n++)beam(g,'wood:8d482d',[x-.22+n*.15,.93,-4.34],[x-.21+n*.15,3.88,-4.39],.006)
  }
 }
 if(k==='C'){
  for(let i=0;i<14;i++){
   const z=-.831-.36*i,y=i*.172
   box(g,i%3?'stone:ae9672':'stone:acae90',9.14,y+.022,z+.093,.79,.014,.042).userData.walkSurface=true
   if(i%4===0)cyl(g,tin,8.74,y+.7,z,.029,.032,1.18,8)
   if(i%3===1)for(let d of [-1,1])ball(g,[0xcd643e,0x397a87,0xd39a47][i%3],8.711,y+.65,z+.071*d,.014,.126,.064,7).rotation.x=-d*.42
  }
  beam(g,'metal:5d8176',[8.74,1.25,-.831],[8.74,3.48,-5.51],.043)
  for(let i=0;i<3;i++){
   const x=10.24+.23*Math.sin(i*2.3)
   beam(g,'metal:67726f',[x,5.22,-4.2],[x+.4,5.37,1.74],.011)
  }
 }
 if(k==='D'){
  for(let i=0;i<40;i++){
   const x=i*.835-16.5,z=4+3.33*Math.cos(x*.19)
   const b=group(g,x,.044,z);b.rotation.y=Math.atan(.633*Math.sin(x*.19))
   for(let d of [-1,1]){
    box(b,'stone:d6bd91',0,0,d*1.13,.81,.009,.09)
    for(let n=0;n<3;n++)box(b,'brick:bc795d',(n-1)*.27,.002,.74*d,.25,.008,.28)
   }
  }
  for(let x of [-13,-9,10,14])shadow(g,x,.055,7.48+1.56*Math.cos(x*.19),3.56,2.84)
 }
}

export function arcade22(g){
 // A double-shell canopy lets the low sun through the upper ribs.
 const p=group(g,-1.01,3.72,11.28)
 for(let i=0;i<24;i++){
  const point=t=>[4.19*Math.cos(Math.PI*t/24),2.59*Math.sin(Math.PI*t/24),0]
  const [x,y]=point(i+.5)
  beam(p,i%4?0xd6d6c6:tin,point(i),point(i+1),.138)
  beam(p,0x426673,[x,y,-.14],[x,y,-2.47],.042)
  if(i%3===1)ball(p,'lit:e6d0a8',x,y-.18,.04,.069,.069,.069,6)
 }
 for(let j=0;j<16;j++){
  const x=-11.46+j*.431
  const m=j%2?'cloth:b54034':'cloth:efdebb'
  box(g,m,x,3.11,11.64,.429,.054,.935).rotation.x=.37
  box(g,m,x,2.861,12.075,.43,.196,.062,.025)
 }
 for(let j=0;j<6;j++){
  const x=3.2+j*1.22
  box(g,'metal:2f615e',x,.48,9.46,1.137,.78,.052)
  for(let n=0;n<7;n++)box(g,tin,x,.18+.098*n,9.50,1.116,.021,.036)
  for(let n=0;n<8;n++)box(g,n%3?0xcfe6e4:0x829d9c,x+.396*Math.sin(n*37),1.35+.028*Math.cos(n),9.32-.21*Math.sin(n),.117,.083,.105).rotation.y=n*.6
 }
 label(g,'냉동 보관실',6.88,3.06,-9.02,3.4,.55,'#295167')
 label(g,'하역장　→',10.87,3.31,-14.6,2.51,.53,'#2c5650')
 for(let j=0;j<6;j++){
  box(g,'metal:a8b4aa',4.46+j*.963,2.831,-9.12,.957,.163,.33)
  box(g,'lit:bce9ff',4.46+j*.963,2.73,-9.085,.806,.026,.09)
 }
 for(let z of [12.5,5.5,-7.05,-15.02])for(let j=0;j<26;j++)box(g,tin,j*.51-6.4,.032,z,.433,.012,.069)
}
export function coldMist(root){
 const mist=group(root,6.89,.056,-9.35)
 const geo=new T.BufferGeometry(),buf=[]
 for(let i=0;i<114;i++)buf.push(2.43*Math.sin(i*54),.31+.24*Math.cos(i*13.8),.71*Math.sin(i*31.2))
 geo.setAttribute('position',new T.Float32BufferAttribute(buf,3))
 const mat=new T.PointsMaterial({color:0xc8e6ed,transparent:true,opacity:.11,size:.46,depthWrite:false})
 mat.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a*=1.-smoothstep(.0,.48,length(gl_PointCoord-vec2(.5)));\n#include <opaque_fragment>')}
 mist.add(new T.Points(geo,mat))
 return (s,t,high)=>{
  mist.visible=high&&s.expedition18.cleared&&Math.abs(s.room.z+9)<13
  mist.position.x=6.89+.29*Math.sin(.74*t)
  mist.position.z=-9.35+.42*Math.sin(t*.48)
 }
}
