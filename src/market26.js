import {T,box,mesh,beam,cyl,ball,label,group,batch} from './art.js'
import {tanks32} from './light32.js'
import {mural28} from './marketScene28.js'
import {fishHall27} from './pier27.js'
import {curve24} from './shore24.js'
const steel='metal:899091',iron='metal:303c40',warm='lit:ffd397',aqua='lit:9bd7cd'

// A single tiled surface. Roughness follows the water collecting around seams.
// A broken reflection of the stall lights keeps the passage readable on low settings.
function tile26(g){
 const canvas=document.createElement('canvas')
 canvas.width=384;canvas.height=512
 const ctx=canvas.getContext('2d'),im=ctx.createImageData(384,512)
 let seed=19
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let j=0;j<512;j++)for(let i=0;i<384;i++){
  const k=4*(i+j*384),x=i/64,y=j/64
  const edge=Math.min(x%1,1-x%1,y%1,1-y%1)
  const stain=Math.sin(x*4.3+Math.cos(y*8))+Math.sin(y*6.1+x*2.7)+.55*Math.cos(x*21+y*14)
  const salt=rand()*22-11
  const n=(edge<.017?46:edge<.032?134:99)+stain*7+salt+Math.sin(Math.floor(x)*13+Math.floor(y)*7)*7
  im.data.set([n*.96,n,n*1.03,255],k)
 }
 ctx.putImageData(im,0,0)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(2,4);map.anisotropy=4
 const m=new T.MeshStandardMaterial({map,roughness:.4,bumpMap:map,bumpScale:.009})
 m.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   vec2 p=vMapUv;
   float seam=sin(17.*p.x+sin(21.*p.y))+cos(11.*p.y+15.*p.x)+sin(p.x*43.+p.y*18.)*.46;
   float wet26=smoothstep(-.64,.32,seam+abs(p.x-1.)*.73-.57);
   roughnessFactor=mix(.78,.18,wet26);
   float shine26=pow(max(0.,cos(6.283*p.x+sin(p.y*187.)*.071)),8.)*wet26;
   diffuseColor.rgb*=1.-.37*wet26;
   float pool27=smoothstep(.27,.95,.5+.5*sin(8.8*p.y+1.3*sin(3.14*p.x)));
   diffuseColor.rgb+=mix(vec3(.031,.122,.117),vec3(.205,.101,.026),pool27)*shine26;
   diffuseColor.rgb*=.61+.39*pool27;
   float wall32=abs(p.x-1.);
   float row32=smoothstep(.28,1.28,p.y);
   float lamp32=exp(-11.*pow(abs(fract(p.y*1.28+.17)-.5),2.));
   float wash32=pow(wall32,2.)*row32;
   float spill32=exp(-5.*abs(p.y-.91));
   vec3 pool32=mix(vec3(.019,.21,.25),vec3(.45,.18,.036),smoothstep(2.,3.6,p.y));
   diffuseColor.rgb*=.69+.37*lamp32;
   diffuseColor.rgb+=pool32*(wash32*(.25+wet26*.84)*lamp32+spill32*wet26*.34);
  `)
 }
 const tile=mesh(g,new T.PlaneGeometry(5.83,15.12),m,0,.009,-19.51)
 tile.rotation.x=-Math.PI/2;tile.receiveShadow=true
}
function arch(g){
 const plastic=new T.MeshStandardMaterial({color:0x98b6bd,emissive:0x26373c,transparent:true,opacity:.71,side:T.DoubleSide,roughness:.47,depthWrite:false})
 const roof=mesh(g,new T.CylinderGeometry(4.38,4.38,15.64,28,1,true,-Math.PI/2,Math.PI),plastic,0,3.29,-19.35)
 roof.rotation.x=-Math.PI/2;roof.scale.z=.58
 for(let n=0;n<6;n++){
  const z=-11.8-n*2.96
  const at=(i,r=0)=>[(4.35-r)*Math.cos(i*Math.PI/18),3.24+(2.47-r)*Math.sin(i*Math.PI/18),z]
  for(let i=0;i<18;i++){
   for(const r of [0,.26])beam(g,steel,at(i,r),at(i+1,r),.038,5)
   beam(g,steel,at(i,i%2*.26),at(i+1,(i+1)%2*.26),.023,4)
   if(!n&&i%2===1)beam(g,iron,at(i),[...at(i).slice(0,2),-27],.029,5)
  }
 }
}
function stall(g,d,j,z){
 const x=d*2.845,edge=d*2.868
 const tint=j%2?0x3c847c:0x336a73
 box(g,iron,edge,.561,z,.063,1.11,2.84)
 box(g,'metal:569eac:.17',x,.77,z,.065,.57,2.68)
 box(g,'metal:405765',x,.238,z,.079,.332,2.64)
 for(let i=0;i<4;i++)box(g,steel,x-d*.048,.151+.049*i,z,.024,.013,2.42)
 for(const y of [.455,1.102])box(g,steel,x-d*.033,y,z,.094,.048,2.78)
 box(g,aqua,x-d*.039,.959,z,.016,.014,2.67)
 for(let k=-1;k<=1;k++){
  box(g,steel,x-d*.044,.783,z+k*1.33,.064,.69,.041)
  for(let n=0;n<2;n++){
   const a=z+k*.87+.29*n,h=.615+.147*n+.048*Math.sin(j+k)
   ball(g,n?0x78908c:0x243f45,x-d*.042,h,a,.018,.063,.185,7)
   ball(g,tint,x-d*.044,h,a-.164,.016,.081,.042,6)
   ball(g,0xeedba8,x-d*.061,h+.013,a+.119,.008,.012,.013,5)
   for(let b=0;b<3;b++)ball(g,0xabccbf,x-d*.048,h+.074+b*.041,a+.102+.021*Math.sin(b+j),.006,.009,.01,5)
  }
 }
 const height=2.78+.217*Math.cos(j*3.42+d)
 for(let i=0;i<12;i++){
  const cloth=i%2?0xe3c894:d>0?0x983629:0x1c6353
  const u=z+(i-5.5)*.243
  box(g,cloth,d*3.41,height,u,2.09,.082,.246).rotation.z=.21*d
  box(g,cloth,d*2.386,height-.275,u,.063,.177,.246)
 }
 const price=['참돔  1kg','멸치  국내산','서대  3마리','돌게  1kg','장어  손질'][j]
 label(g,price,d*2.767,1.216,z+.6,1.02,.238,'#f2e7c8','#382f29',-d*Math.PI/2)
 for(const a of [-1,1]){
  cyl(g,steel,d*3.03,1.94,z+a*1.35,.042,.042,1.87,7)
  box(g,iron,d*2.35,.025,z+a*.639,.258,.02,1.247)
  for(let k=0;k<11;k++)box(g,steel,d*2.35,.036,z+a*(.062+k*.114),.266,.013,.044)
 }
 for(let i=0;i<3;i++){
  const a=z+(i-1)*.72,y=1.65+.093*Math.sin(i+j)
  if((i+j)%3===1)continue
  box(g,'wood:625346',d*4.24,y,a,.059,.769,.525)
  box(g,i===2?0x8c3d28:0xcdb484,d*4.185,y,a,.022,.72,.474)
  for(let k=0;k<4;k++)box(g,0x50352a,d*4.16,y+.241-k*.143,a,.015,.045,.347-.047*k)
 }
 box(g,iron,d*3.24,2.49,z,.155,.119,2.21)
 box(g,j%3?warm:aqua,d*3.24,2.432,z,.106,.046,2.15)
}
export function market26(g){
 tile26(g);arch(g);fishHall27(g)
 for(const d of [-1,1]){
  for(let j=0;j<(d<0?4:5);j++)stall(g,d,j,-13.25-j*2.96)
  for(let j=0;j<4;j++){
   const at=i=>[d*(2.9+j*.094),4.24+.12*j-.56*Math.abs(Math.sin(i*Math.PI/7)),-11.72-i*1.06]
   for(let k=0;k<14;k++)beam(g,iron,at(k),at(k+1),.022,4)
  }
  cyl(g,iron,d*3.75,1.75,-11.79,.094,.094,3.55,8)
  for(let i=0;i<6;i++)box(g,i%2?0x252b2b:0xd49331,d*3.74,.23+i*.209,-11.65,.292,.211,.22)
  for(const z of [-14,-21]){
   box(g,0xb9ae90,d*4,3.61,z,.66,.74,1.18)
   cyl(g,iron,d*3.642,3.61,z,.31,.31,.037,16).rotation.z=1.57
   for(let k=0;k<8;k++)box(g,steel,d*3.604,3.61,z,.022,.013,.64).rotation.x=k*.3927
  }
 }
 for(let i=0;i<43;i++){
  const x=Math.sin(i*31.4+i*.87)*2.19,z=-12.1-i*.33
  box(g,i%5?0x746d52:0xaea890,x,.019,z,i%5?.072:.21,.005,.106).rotation.y=i
 }
 for(let j=0;j<4;j++){
  box(g,iron,-1.1+j*.74,1.02,-26.91,.045,2.13,.079)
  for(let i=0;i<5;i++)box(g,steel,-.736+j*.74,.41+i*.363,-26.92,.715,.029,.061)
 }
 box(g,warm,0,2.012,-26.85,1.32,.071,.11)
}

// Keep close detail in a separate chunk so water and highway views skip it.
export function arcadeDetail26(scene){
 const g=group(scene,-56,0,curve24(-56))
 const update=tanks32(g)
 market26(g);batch(g)
 g.updateMatrix();g.matrix.elements[2]=(curve24(-55)-curve24(-57))/2;g.matrixAutoUpdate=false
 return (x,z,d,t,low,reduced,pumping)=>{
  g.visible=Math.abs(x+56)<44&&z<33
  if(g.visible&&d)update(d,t,low,reduced,pumping)
 }
}

export function stairway26(g,x){
 for(const d of [-1,1]){
  const wall=x+d*3.35
  box(g,'stone:967d63',wall,3.45,-17.69,3.33,6.9,11.35,0,3)
  box(g,'metal:3c5459',wall,1.36,-11.92,2.85,2.72,.19)
  box(g,steel,wall,4.63,-11.9,2.53,1.66,.19)
  for(let i=0;i<3;i++)box(g,i===1&&d===1?warm:0x344853,wall+(i-1)*.79,4.63,-11.79,.73,1.49,.071)
  box(g,'brick:8b7766',x+d*1.71,1.8,-17.87,.13,3.6,11.64,0,2)
  mural28(g,x,d)
  box(g,'stone:598d9a',x+d*1.64,1.76,-17.92,.03,3.47,11.63,0,2)
  // Hand-built shoals follow the stair gradient in both directions.
  for(let i=0;i<9;i++){
   const z=-13.13-i*1.19,h=1.28+Math.min(1,(i+.21)*.41,(9-i)*.414)+.23*Math.sin(i*1.2+d)
   const u=x+d*1.592,c=i%2?0xe3b165:0xbce0cb
   ball(g,c,u,h,z,.018,.119,.266,8)
   ball(g,c,u,h,z+.268,.017,.124,.078,6)
   ball(g,iron,u-d*.016,h+.044,z-.142,.012,.022,.022,6)
  }
  for(let i=0;i<23;i++){
   const z=-12.36-.486*i,h=1.64+.63*Math.sin(i*.425)
   ball(g,i%3?0x34717e:0x63998e,x+d*1.627,h,z,.026,.25,.38,6)
   if(i%4===0)ball(g,0xd2b467,x+d*1.608,h+.46,z,.024,.11,.11,7)
  }
  for(const j of [0,1]){
   const end=j?-24:-12,dir=j?1:-1
   beam(g,steel,[x+d*1.53,.86,end],[x+d*1.53,1.94,end+3.77*dir],.039)
   for(let n=0;n<4;n++)cyl(g,steel,x+d*1.53,.44+.349*n,end+dir*n*1.204,.029,.032,.877)
  }
 }
 label(g,'벽화 계단　↗　시장',x,3.35,-11.86,5.84,.86,'#25646d')
 box(g,warm,x,2.83,-11.92,2.4,.056,.12)
 box(g,'stone:746f62',x+4.3,-.12,-25.16,12.2,.23,3.66)
 box(g,'brick:845f49',x+2.73,1.75,-26.98,8.92,3.5,.22,0,2)
 box(g,'brick:82644c',x-1.77,1.75,-25.14,.22,3.5,3.56)
 label(g,'시장 하역장 →',x,1.93,-26.84,2.6,.65,'#21576b')
 box(g,warm,x,2.37,-26.74,1.43,.051,.14)
 box(g,'stone:777462',x,.53,-18,3.38,1.09,4.53)
 for(let i=0;i<12;i++)for(const side of [-1,1]){
  const z=-18+side*(5.845-i*.31)
  box(g,'stone:c57447',x,i*.09,z,3.39,.166,.32)
  box(g,i%4?0x747473:0xecc164,x,.087+i*.09,z+.116*side,3.24,.012,.047)
 }
}
export function rollingGate26(scene){
 const g=group(scene,-56,0,-15+curve24(-56))
 for(let j=0;j<21;j++){
  box(g,steel,0,.075+j*.147,0,5.74,.134,.074)
  if(j===4||j===13)box(g,0xd7812d,0,.075+j*.147,0,5.74,.065,.084)
 }
 for(const d of [-1,1])label(g,'하역장  02',0,1.49,d*.055,1.49,.38,'#243840','#ffeeba',d===1?0:Math.PI)
 batch(g)
 let last=null
 return (d,dt)=>{
  g.visible=!!d.rain26
  if(!g.visible)return
  const y=d.rain26.closed?0:3.06
  g.position.y=last===d?T.MathUtils.damp(g.position.y,y,13,dt):y
  last=d
 }
}
