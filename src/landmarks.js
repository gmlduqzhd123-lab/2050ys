import {dancheong} from './harbor.js'
import {T,V,pi,group,mesh,cyl,beam,box,ball,flare,canvas,shadow,label,mat} from './art.js'
const green=0x35634f,teal=0x3b766b,clay=0xae4b30,stone='rock:d9d5c9',ash=0x414140,bronze=0x675e4b

// Each patch is a real, curved surface with repeatable texture coordinates.
function patch(g,m,n,k,point,u=1,v=1){
 let p=[],uv=[],idx=[]
 for(let j=0;j<=k;j++)for(let i=0;i<=n;i++){
 let a=i/n,b=j/k
 p.push(...point(a,b));uv.push(u*a,v*b)
 let t=j*(n+1)+i
 if(i&&j)idx.push(t-n-2,t-n-1,t,t-n-2,t,t-1)
 }
 let geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geometry.setIndex(idx);geometry.computeVertexNormals()
 return mesh(g,geometry,m)
}
function pipe(g,m,pts,r,steps=12){
 mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new V(...p))),steps,r,6),m)
}
const samples=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n))
export function plaza(g){
 let tex=canvas(1024,1024,ctx=>{
 ctx.translate(512,512);ctx.fillStyle='#c2b9a6';ctx.fillRect(-512,-512,1024,1024)
 function circle(r,c,w){
 ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.arc(0,0,r,0,2*pi);ctx.stroke()
 }
 for(let i=0;i<12;i++){
 ctx.fillStyle='#5a5755'
 ctx.beginPath();ctx.moveTo(-22,-182);ctx.lineTo(-56,-467);ctx.lineTo(56,-467);ctx.lineTo(22,-182);ctx.fill()
 for(let j=0;j<3;j++){
 ctx.fillStyle=j===0?'#e0d2ae':'#938b7a'
 ctx.fillRect(-23,-397+13*j,46,8)
 }
 ctx.fillStyle='#745d45';ctx.beginPath();ctx.moveTo(-15,-40);ctx.lineTo(0,-154);ctx.lineTo(15,-40);ctx.fill()
 ctx.rotate(pi/6)
 }
 circle(468,'#4b5050',75);circle(427,'#6b665d',9);circle(189,'#70614d',24);circle(141,'#575553',6);circle(65,'#5c5042',26)
 ctx.fillStyle='#c6b186'
 for(let i=0;i<48;i++){ctx.fillRect(-11,-483,22,29);ctx.rotate(pi/24)}
 ctx.globalAlpha=.16
 for(let j=-500;j<512;j+=62){ctx.fillStyle='#41372d';ctx.fillRect(j,-512,2,1024);ctx.fillRect(-512,j,1024,2)}
 })
 let p=mesh(g,new T.CircleGeometry(3.88,72),new T.MeshStandardMaterial({map:tex,roughness:.56}),-.4,.005,6.03)
 p.rotation.x=-pi/2
 for(let r of [8.85,9.01,12.9]){
 let band=mesh(g,new T.RingGeometry(r,r+.105,96),0x756d63,-.4,.004,6.03)
 band.rotation.x=-pi/2
 }
 for(let i=-6;i<9;i++)box(g,0x6c685f,10.16,.004,3+i*1.36,3.73,.007,.69)
}
// Double eaves, lifted corners, repeating painted brackets and round clay tile courses.
export function hall(g){
 let p=group(g,0,0,-8.83)
 box(p,stone,0,.25,0,24.25,.5,9.6,0,2)
 for(let i=-6;i<6;i++)box(p,stone,i*2+1,.304,4.846,1.988,.48,.26,0,1.8)
 for(let d of [-1,1]){
 for(let i=-2;i<=2;i++){
 let x=4*i,z=d*4.23
 let column=cyl(p,'wood:cf5e48',x,2.63,z,.268,.344,4.48,18)
 if(i===0&&d===1){column.userData.keep=true;column.receiveShadow=true;column.castShadow=false}
 cyl(p,stone,x,.448,z,.45,.48,.81)
 cyl(p,0x804032,x,.894,z,.354,.376,.16)
 for(let j=0;j<4;j++){
 let w=.71+j*.61,y=4.27+j*.193
 box(p,j%2?teal:clay,x,y,z,w,.183,.94+j*.33)
 box(p,green,x,y+.01,z+.1*d,.31,.18,1.59+j*.51)
 for(let k of [-1,1])box(p,j%2?0xd3aa68:0xba6242,x+w*.38*k,y,z+(1+j*.33)*.5*d,.21,.129,.091)
 }
 }
 for(let i=-2;i<=2;i++){
 cyl(p,'wood:b05243',i*4,2.64,0,.237,.317,4.52)
 box(p,teal,i*4,4.72,0,.34,.41,10.56)
 }
 for(let j=0;j<4;j++)box(p,[green,clay,0xba9267,teal][j],0,4.891+j*.111,d*4.69,22.33,.12,.61)
 // X and Z grow near the corners of the roof. The ridge stays straight.
 let roof=(t,u,dy=0)=>{
 let a=t*2-1,s=Math.abs(a)**5,l=8.8+4.43*u
 return [a*l,5.47+(1-u)**2*2.89+.94*s*(.41+u*.59)+dy,(6.56+.32*s)*u*d]
 }
 patch(p,'roof:9a9c98',40,10,(a,b)=>roof(d>0?1-a:a,b),9,3)
 patch(p,green,36,8,(a,b)=>roof(d>0?a:1-a,b,-.23),7,3)
 for(let i=0;i<=58;i++){
 let t=i/58,[x,y,z]=roof(t,1)
 pipe(p,0x424747,samples(6,u=>roof(t,u,.04)),.079,8)
 beam(p,i%2?teal:green,roof(t,.677,-.263),[x,y-.24,z],.134,8)
 beam(p,clay,[x,y-.245,z],[x,y-.245,z+.058*d],.125,9)
 beam(p,0xc7a168,[x,y-.245,z+.059*d],[x,y-.245,z+.072*d],.075,8)
 beam(p,0x34393b,[x,y+.014,z],[x,y+.014,z+.025*d],.123,8)
 }
 for(let [y,r,c] of [[-.12,.078,0x813528],[-.398,.084,0x994231],[-.51,.045,teal]]){
 pipe(p,c,samples(23,t=>roof(t,1,y)),r,36)
 }
 for(let t of [0,1])pipe(p,ash,samples(8,u=>roof(t,u,.131)),.144)
 let edge=(a,b)=>[d*(9.1+4.12*b),5.55+(1-b)**2*3.07+.85*Math.abs(a*2-1)**4*b,(2*a-1)*6.84*b]
 patch(p,'roof:787f80',20,8,(a,b)=>edge(d>0?1-a:a,b),5,2)
 for(let i=0;i<24;i++)pipe(p,ash,samples(6,u=>edge(i/23,u)),.06,7)
 }
 pipe(p,ash,[[-9.62,9.22,0],[-8.84,8.84,0],[-5.5,8.59,0],[0,8.54,0],[5.5,8.59,0],[8.84,8.84,0],[9.62,9.22,0]],.202,24)
 dancheong(p)
 label(p,'鎭  南  館',0,4.65,5.81,3.28,.86,'#212523','#d6b77b')
 for(let i of [-2,-1,1,2])shadow(g,i*4,.044,-2.77,1.32,5.69)
}
export function shell(g){
 let p=group(g,-4,0,-5)
 box(p,'wood:b19572',0,.38,0,10.93,.74,4,0,2)
 for(let i=0;i<3;i++)box(p,stone,0,.13+i*.22,1.87-.32*i,10.92,.22,.71,0,1.6)
 let arc=(a,b)=>[(5.58-1.19*b)*Math.cos(pi*a),.66+(5.16-1.9*b)*Math.sin(pi*a),1.82-4.69*b-.36*Math.sin(pi*a)]
 patch(p,0xc7c5ac,36,8,arc)
 patch(p,0xafb39f,36,8,(a,b)=>arc(1-a,b))
 for(let b of [0,.32,.65,1]){
 pipe(p,green,samples(26,a=>arc(a,b)),.102,28)
 pipe(p,teal,samples(26,a=>{let v=arc(a,b);v[1]+=.44;return v}),.066,28)
 for(let i=0;i<24;i++){
 let a=arc(i/24,b),c=arc((i+.5)/24,b),d=arc((i+1)/24,b)
 c[1]+=.426;beam(p,green,a,c,.031);beam(p,green,c,d,.031)
 }}
 for(let i=0;i<17;i++)pipe(p,teal,samples(3,b=>arc(i/16,b)),.046,5)
 box(p,stone,0,1.74,-2.66,8.3,3.28,.55,0,2)
 label(p,'여 수   밤 바 다',0,2.99,-2.36,5.16,.84,'#243732')
 for(let i of [-1,1])for(let y=0;y<3;y++){
 box(p,0x242a2a,i*4.29,1.14+.77*y,1.37,.76,.74,.87)
 cyl(p,0x111615,i*4.29,1.14+.77*y,1.82,.29,.29,.062,16).rotation.x=pi/2
 }
 for(let i=0;i<7;i++){
 let [x,y,z]=arc((i+3)/12,.21)
 cyl(p,'lit:fff5c5',x,y-.122,z,.072,.14,.18)
 flare(p,x,y-.218,z,.93)
 }
}
export function exhibition(g){
 let p=group(g,0,0,-9.4)
 const finish=0xb7b7ae
 function wing(left,right,widen,base,h,z){
 let face=(u,v,depth=0)=>[left+(right-left)*u+widen*v*(u*2-1),base+v*h,z+depth]
 patch(p,finish,1,1,face)
 patch(p,0x888984,1,1,(a,b)=>face(a,1-b,-8))
 patch(p,0x898b86,1,1,(a,b)=>face(a,1,-8*b))
 for(let t of [0,1])patch(p,0x898b86,1,1,(a,b)=>face(t,b,-8*(t?1-a:a)))
 for(let i=0;i<9;i++)beam(p,0x989992,face(0,i/9,.008),face(1,i/9,.008),.013,4)
 for(let i=1;i<(right-left+2*widen)/.93;i++){
 let x=left-widen+i*.93,t=Math.max(0,(left-x)/widen,(x-right)/widen)
 if(t<1)box(p,0x999991,x,base+h*(1+t)/2,z+.011,.014,h*(1-t),.01)
 }
 beam(p,0x737573,face(0,1),face(1,1),.077,6)
 }
 wing(-8.85,-3.25,2.04,0,6.93,4.53)
 wing(.32,8.17,2.29,0,7.83,4.56)
 box(p,0x40515a,-1.643,3.188,2.71,5.67,6.38,1)
 for(let x=-3;x<.21;x+=.77){
 box(p,0x617f8c,x,1.42,3.29,.762,2.74,.1)
 box(p,0xa4a6a1,x,1.42,3.356,.044,2.81,.06)
 }
 box(p,0x2f5f76,-1.58,2.89,3.74,3.58,.41,1.2)
 label(p,'여수시',-1.58,2.89,4.357,1.04,.364,'#205878')
 for(let x=-8;x<=-4;x++){
 box(p,0x445359,x,1.9,4.57,.867,3.71,.21)
 box(p,0x486571,x,1.916,4.685,.71,3.45,.049)
 box(p,0x949b9c,x,2.61,4.726,.728,.06,.04)
 }
 for(let x of [5.17,6.91,8.65]){
 box(p,0x606668,x,5.68,4.58,.754,.706,.09)
 box(p,0x22383c,x,5.68,4.634,.606,.543,.035)
 for(let d of [-1,1]){
  box(p,d<0?0x898782:0xbdb9a9,x+d*.359,5.68,4.757,.072,.804,.321)
  box(p,d<0?0xcac7c1:0x948e81,x,5.68+d*.372,4.757,.797,.062,.321)
 }
 box(p,x>8?'lit:af813f':'metal:424e54',x,5.74,4.662,.53,.372,.021)
 }
 // Gilded lettering mounted directly on the stone panels.
 let text=canvas(1024,278,c=>{
 c.textAlign='center';c.fillStyle='#49331d';c.font='900 144px Malgun Gothic'
 c.fillText('하 멜 전 시 관',522,156);c.fillStyle='#f9bf47';c.fillText('하 멜 전 시 관',512,148)
 c.font='bold 91px Arial';c.fillText('HAMEL  MUSEUM',512,256)
 })
 mesh(p,new T.PlaneGeometry(5.01,1.32),new T.MeshStandardMaterial({map:text,alphaTest:.42,emissive:0x392411}),1.91,5.79,4.642)
 for(let x of [2,6])for(let d of [-1,1])box(p,0x7f807a,x+d*.55,.79,4.59,1.066,1.58,.053)
 box(p,0x325466,0,1.918,4.613,.884,1.23,.081)
 cyl(p,0xb74b32,0,1.741,4.689,.072,.133,.78)
 box(p,'lit:ffe9b4',0,2.218,4.72,.205,.154,.056)
 // Dutch windmill on the west side, beyond the playable courtyard
 let w=group(p,-12,0,.11)
 cyl(w,'brick:e5ada0',0,1.77,0,1.023,1.52,3.65,8)
 cyl(w,'roof:7a7975',0,4.15,0,.29,1.38,1.27,8)
 box(w,ash,0,1,1.31,.77,1.87,.16)
 for(let i=0;i<4;i++){
 let blade=group(w,0,3.61,1.47);blade.rotation.z=.57+i*pi/2
 box(blade,ash,0,1.41,0,.072,2.89,.068)
 box(blade,0xbaad8e,.28,1.76,0,.486,2.222,.047)
 for(let j=0;j<8;j++)box(blade,ash,.26,.66+.31*j,.04,.511,.038,.04)
 }
 for(let b of [-1,1])for(let f of [-1,1])beam(p,0x777b7c,[b*1.87,0,f*1.87],[b*.62,12,f*.62],.116)
 for(let i=0;i<8;i++)for(let b of [-1,1]){
 let r=1.88-.15*i
 beam(p,0x676e71,[b*r,1.5*i,r],[-b*(r-.15),1.5*i+1.5,r-.15],.061)
 }
}
