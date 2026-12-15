import {T,group,box,shadow,beam,cyl,ball,mesh,label,pi,batch,flare} from './art.js'
import {berth} from './rules.js'
const iron='rust:6c7576',lime='wall:dedad0',edge='stone:9d9992',slate=0x28363a
const curve=(p,c,points,w)=>{
 const line=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
 mesh(p,new T.TubeGeometry(line,18,w,5),c)
}
function serviceWall(g,x,z,y=0){
 const a=group(g,x,y,z)
 box(a,'metal:aba99f',0,2.41,.25,.992,.64,.44)
 box(a,slate,0,2.41,.485,.93,.591,.02)
 for(let i=0;i<14;i++)box(a,0x92958b,0,2.19+.035*i,.501,.915,.013,.019)
 for(let d of [-1,1]){
  box(a,iron,.321*d,2.048,.25,.031,.06,.595)
  beam(a,iron,[.321*d,1.78,0],[.321*d,2.03,.43],.02)
 }
 curve(a,0x48453b,[[.49,2.42,.29],[.65,2.31,.23],[.6,1.3,.1],[.75,.54,.12],[1.15,.19,.17]],.024)
 for(let j=0;j<2;j++)curve(a,j?iron:slate,[[-.49,2.25+j*.086,.26],[-.81,2.25,.1],[-.91,2.48,.096],[-.98,3.12,.09],[-1.16,3.28,.068]],j?.013:.023)
 for(let j=0;j<7;j++){
  let h=.15+.51*(.5+.5*Math.cos(342*j))
  box(a,'rust:736859',-.44+j*.148,2.1-h*.5,.018,.017+j*.004,h,.008)
 }
}
function grating(g,x,z,rotation){
 let p=group(g,x,.032,z);p.rotation.y=rotation
 box(p,0x282b29,0,0,0,.77,.017,.424)
 for(let j=-7;j<=7;j++)box(p,iron,j*.05,.015,0,.024,.017,.396)
 for(let d of [-1,1])box(p,iron,0,.019,d*.173,.77,.02,.028)
}
// Extend the active coastal walkway through the market, with a service window.
function kitchen(g){
 const p=group(g,7.6,0,-4.94)
 box(p,'brick:928579',0,1.91,-1.47,4.66,3.82,2.93,0,1.1)
 box(p,edge,0,.47,.083,4.72,.94,.18)
 box(p,0x253b41,0,1.69,.08,4.39,1.5,.086)
 for(let i=-3;i<4;i++){
  box(p,slate,.689*i,1.69,.3,.061,1.51,.39)
  if(i%2)box(p,slate,.689*i,1.86,.18,.077,1.17,.1).rotation.z=-.19
 }
 for(let y of [.99,1.67,2.39])box(p,0x61665f,0,y,.264,4.54,.061,.49)
 for(let j=-7;j<=7;j++){
  box(p,j%3?'cloth:633735':'cloth:ebdcc0',.31*j,2.665,.472,.31,.081,1.027).rotation.x=.26
  box(p,j%3?'cloth:573630':'cloth:e7dec8',.31*j,2.418,.954,.31,.247,.04)
  cyl(p,'metal:94958c',.278*j,1.081,.25,.107,.077,.176)
 }
 box(p,slate,0,3.204,.065,4.56,.73,.14)
 label(p,'종포 수산　·　활어 직판장',0,3.2,.15,4.21,.56,'#183839','#ebd9aa')
 serviceWall(p,-.79,0,1.66)
 box(p,'wall:aba598',0,4.6,-1.63,4.568,1.62,3.22)
 box(p,0x41474a,0,5.47,-1.59,4.77,.16,3.5)
 box(p,0xa49373,.1,.96,.51,.37,.55,.224)
 label(p,'전 원',.1,1,.648,.324,.142,'#23282b')
 grating(g,8.3,-3.11,0)
 shadow(g,7.6,.049,-4.3,7,2.4)
}
function jongpo(g,tree){
 kitchen(g)
 for(let i=0;i<40;i++){
  const x=i*.835-16.5,z=4+3.33*Math.cos(x*.19)
  const tilt=Math.atan(.633*Math.sin(x*.19))
  const p=group(g,x,.014,z);p.rotation.y=tilt
  const span=.863/Math.cos(tilt)
  for(let j of [-1,1]){
   box(p,'stone:c1b298',0,.011,1.28*j,span,.039,.117)
   box(p,'brick:914734',0,.007,j*.73,span,.037,.985)
  }
  box(p,'stone:a18262',0,.016,0,span,.042,.435)
  if(i%8===0)grating(g,x,z+1.66,tilt)
 }
 for(let x of [-13,-9,10,14]){
  const z=7.48+1.56*Math.cos(x*.19)
  tree(g,x,z,5.2+Math.cos(x))
  cyl(g,'stone:c9c6bb',x,.12,z,.886,.91,.24,14)
  cyl(g,'dirt:614a31',x,.252,z,.751,.776,.05,14)
  for(let i=0;i<11;i++)ball(g,[0x475c34,0x37492b,0x475133][i%3],x+.637*Math.cos(i*2.4),.35,z+.617*Math.sin(i*2.4),.21,.18+.13*Math.sin(i),.234,6)
 }
 for(let j=0;j<3;j++)curve(g,0x302d26,[[1.16,3.39,-4.21],[4.13,3.07-j*.21,-4.51],[5.75,3.68,-4.61]],.015)
}
export function poweredWindow(scene){
 const glow=group(scene,113.6,0,-4.79)
 for(let i=-3;i<3;i++)box(glow,i%3?'lit:ae7540':'lit:e3b284',.69*i+.345,2.024,.006,.605,.614,.018)
 box(glow,'lit:6bd4bb',.1,1.11,.498,.181,.047,.045)
 batch(glow)
 const door=group(scene,116.84,0,-5.96)
 box(door,'wood:76624f',.575,1.07,0,1.15,2.14,.078)
 box(door,0x35474a,.57,1.58,.047,.938,.71,.025)
 box(door,iron,1.019,1.13,.1,.22,.069,.139)
 batch(door)
 return s=>{
  glow.visible=!s.room&&s.exitPath!=='dark'&&Math.abs(s.x-114)<43
  door.visible=!s.room&&Math.abs(s.x-116)<43
  door.rotation.y=s.passage?-1.27*T.MathUtils.smoothstep(s.tick-(s.pathAt??s.tick-90),70,109):0
 }
}
function eaves(g){
 for(let d of [-1,1]){
  for(let i=0;i<6;i++){
   const x=d*(.94+i*1.928)
   box(g,'wood:522f25',x,5.19,-4.17,1.921,.24,2.44)
   for(let j=-2;j<=2;j++){
    const r=x+j*.338
    cyl(g,'wood:4c7264',r,5.103,-3.58,.104,.111,1.866,9).rotation.x=1.72
    cyl(g,j%2?0x89392a:0xc79348,r,5.246,-2.64,.085,.086,.042,10).rotation.x=pi/2
   }
  }
  for(let i=0;i<4;i++){
   box(g,'stone:928779',d*(2.02+i*2.56),.262,-3.95,2.531,.526,.084)
   box(g,0x454338,d*(2.02+i*2.56),.464,-3.86,2.49,.035,.162)
  }
 }
 shadow(g,0,.039,-3.97,29,4.1)
}
function windowBay(g){
 for(const d of [-1,1]){
  let p=group(g,-1.76+d*1.72,0,-4.37);p.rotation.y=-d*.47
  box(p,'stone:99968c',0,3,-.28,1.1,6,.53)
  for(let i=0;i<12;i++)box(p,0x626962,0,.26+i*.5,.004,1.11,.014,.018)
  box(p,slate,0,2,.04,.763,3.38,.07)
  for(let j=-2;j<3;j++)box(p,j===0?0x672f27:0x35474c,j*.133,2.08,.085,.108,2.99,.026)
 }
 for(let j=0;j<7;j++)box(g,0x696c68,3.11+j*.64,1.92,-4.46,.064,3.84,.306).rotation.y=-.36
 for(let i=0;i<4;i++)beam(g,'metal:888a84',[3.5+i*1.13,3.53,-4.71],[3.5+i*1.13,2.82,-3.18],.029)
 box(g,0x556367,5,2.8,-3.87,5.63,.086,1.42)
 shadow(g,5,.041,-4,8,2.41)
}
function portLight(g){
 for(let d of [-1,1]){
  for(let j=0;j<5;j++){
   let x=d*(.88+j*1.63)
   box(g,iron,x,.22,-2.01,.38,.069,.417)
   box(g,'lit:ffc26b',x,.278,-2.01,.29,.04,.26)
   if(j%2===1)flare(g,x,.336,-2.05,.97)
  }
  grating(g,d*8.72,-1,.34*d)
 }
}
// The seaward paving and both rails follow the same taper as the walkable area.
function jetty(g){
 const white='metal:e4e6db'
 for(let d of [-1,1]){
  for(let j=0;j<6;j++){
   const z=9.2+j*1.45,x=berth(z,d),z2=z+1.45,x2=berth(z2,d)
   cyl(g,white,x,.592,z,.039,.057,1.184)
   cyl(g,iron,x,.064,z,.099,.105,.128)
   for(let h of [.33,.71,1.13])beam(g,white,[x,h,z],[x2,h,z2],h>1?.043:.023)
   beam(g,white,[x,.34,z],[x2,.71,z2],.02)
   if(j===0||j===5)box(g,'lit:ffcb77',x,1.23,z,.126,.213,.126)
  }
  const start=berth(9.2,d)
  const span=12.93-d*start
  for(let j=0;j<=6;j++)cyl(g,white,start+d*j*span/6,.51,9.2,.031,.044,1.05)
  for(let h of [.32,.73,1.04])beam(g,white,[start,h,9.2],[d*12.93,h,9.2],.032)
 }
 for(let j=0;j<30;j++){
  const z=9.29+j*.293,l=berth(z,-1),r=berth(z,1)
  box(g,'stone:b5aea2',(l+r)/2,-.263,z,r-l+.22,.525,.297)
  if(j%4===1)for(let x of [l,r])box(g,iron,x,-.883,z,.248,1.73,.286)
 }
}
export function shapePort(g,k,tree){
 if(k==='A')portLight(g)
 if(k==='B')eaves(g)
 if(k==='C'){
  serviceWall(g,4.36,-5.62,3.1)
  for(let j=0;j<7;j++){
   const x=-7.99-j*.63,z=-4.995+j*.299+.08*j*j,h=3.58-j*.315
   let p=group(g,x,0,z);p.rotation.y=.59+j*.071
   box(p,lime,0,h*.5,0,1.45,h,.59)
   box(p,'roof:526c74',0,h+.055,0,1.52,.122,.69)
   if(j%2)box(p,'brick:9f6952',.62,h*.5,.11,.193,h,.59)
  }
  grating(g,8.94,-.46,0)
 }
 if(k==='D')jongpo(g,tree)
 if(k==='E')windowBay(g)
 if(k==='F')jetty(g)
}
export function descent(road,L,W){
 for(const d of [-1,1])for(let i=0;i<18;i++){
  const x=L-1.86-i*2.16,h=.67+.13*Math.sin(i*.9)+.044*i,z=d*(W-.26+.17*Math.sin(i*.72))
  const p=group(road,x,0,z)
  p.rotation.y=d*.044*Math.cos(i*.72)
  box(p,lime,0,h*.5,0,2.204,h,.32)
  box(p,'roof:535951',0,h,0,2.22,.076,.4)
  if(i%4===1)cyl(p,iron,0,h+.23,0,.033,.043,.496)
  if(i%4===0)grating(road,x,-d*.44,pi/2)
 }
}
