import {lightCycle} from './evening.js'
import {T,V,pi,group,mesh,cyl,beam,box,ball,flare,canvas,shadow,textures,batch,prune} from './art.js'

// Surveyed silhouettes in source image pixels, with the bottom edge at the seawall.
// The shoreline sits behind the moving cable cars and the modelled bridge.
export function horizon(scene,high){
 let root=group(scene),cars=[]
 function strip(image,x,z,w,yaw,points,base,scale=1){
 let verts=[],uv=[],index=[]
 let outline=[]
 for(let i=1;i<points.length;i++){
 let [x,y]=points[i-1],[u,v]=points[i],n=Math.ceil((u-x)/5)
 for(let j=0;j<n;j++)outline.push([x+(u-x)*j/n,y+(v-y)*j/n+Math.sin(i*511+j*2)*.9])
 }
 outline.push(points.at(-1))
 for(let [i,[a,b]] of outline.entries()){
 let u=(a-43)/579,v=(b+1)/386
 let top=(base-b)*w/579*scale*T.MathUtils.smoothstep(Math.min(u,1-u),0,.169)
 for(let y of [-5,top])verts.push((.5-u)*w,y-1.47,0)
 uv.push(u,1-(base+5)/386,u,1-v)
 if(i){let k=2*i;index.push(k-2,k-1,k,k-1,k+1,k)}
 }
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(index)
 let m=new T.MeshBasicMaterial({map:textures[image],color:0xc4b3a7,side:T.DoubleSide,fog:false})
 m.onBeforeCompile=s=>{s.uniforms.night=lightCycle.dusk;s.uniforms.grid=lightCycle.power;s.fragmentShader='uniform float night,grid;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 float air=smoothstep(40.,300.,gl_FragCoord.z/gl_FragCoord.w);
 outgoingLight=mix(outgoingLight,vec3(.247,.236,.223),.03+air*.55);
 float urban=pow(max(0.,diffuseColor.r-.31),1.1);
 float lamp=step(.84,fract(172.39*sin(dot(floor(vMapUv*vec2(351.,206.)),vec2(13.31,37.62)))));
 outgoingLight=mix(outgoingLight,outgoingLight*vec3(.068,.137,.23)+vec3(.006,.009,.018)+grid*lamp*urban*vec3(2.8,1.64,.57),night);
 #include <opaque_fragment>`)}
 mesh(root,g,m,x,0,z).rotation.y=yaw
 }
 let flats=[[43,178],[60,181],[104,175],[157,192],[184,190],[209,201],[248,212],[253,202],[274,202],[284,194],[294,193],[295,184],[302,183],[302,170],[311,170],[311,166],[325,167],[325,174],[328,161],[345,161],[347,158],[356,158],[357,165],[363,165],[364,144],[375,146],[375,141],[393,141],[393,147],[400,147],[401,159],[409,159],[410,140],[419,136],[419,129],[438,133],[440,126],[450,129],[455,129],[456,122],[466,124],[467,118],[478,119],[479,143],[489,144],[490,162],[496,162],[497,175],[528,160],[550,155],[608,166],[622,170]]
 let port=[[43,142],[63,144],[65,154],[72,154],[76,135],[86,135],[87,123],[94,125],[94,129],[119,123],[120,126],[141,117],[151,118],[151,143],[160,143],[161,162],[166,163],[167,175],[191,165],[217,159],[290,179],[317,177],[342,186],[373,203],[399,204],[403,168],[433,165],[434,173],[449,161],[468,161],[469,169],[478,170],[481,192],[532,188],[562,175],[615,165],[622,164]]
 let island=[[43,194],[104,217],[146,231],[174,228],[196,233],[197,211],[231,211],[248,223],[309,212],[357,223],[384,234],[416,218],[451,217],[486,206],[518,207],[546,196],[591,197],[622,194]]
 strip('skyline',188,149,177,0,flats,254,.85)
 strip('quay',22,149,156,0,port,261,.88)
 strip('dolsan',-112,149,113,0,island,352,.84)
 strip('dolsan',327,41,222,pi/2,island,352,.39)
 strip('quay',327,-156,177,pi/2,port,262,.85)
 strip('skyline',-125,-7,310,-pi/2,flats,258,.76)
 strip('plaza',21,-156,261,pi,[[43,152],[84,124],[119,117],[139,124],[207,135],[239,124],[280,107],[313,115],[369,136],[420,128],[476,87],[513,75],[528,78],[599,114],[622,127]],177,.63)
 // Hae-sang cableway with twin track ropes and cabins traversing the bay.
 let c=group(root),p=t=>new V(41+172*t,36-13*Math.sin(t*pi),-49+188*t)
 for(let n=0;n<2;n++){
 for(let j=0;j<28;j++){
 let a=p(j/28),b=p((j+1)/28)
 a.x+=n*5;b.x+=n*5;beam(c,0x302f2d,a.toArray(),b.toArray(),.035,4)
 }
 for(let j=0;j<5;j++){
 let q=group(root),col=j%2?0x793725:0x30525b
 box(q,col,0,-1.29,0,2.17,.49,1.89,.13)
 box(q,0x203138,0,-.51,0,2.11,1.16,1.79,.19)
 box(q,col,0,.109,0,2.13,.16,1.84)
 for(let a of [-1,1])for(let b of [-1,1])box(q,col,1.027*a,-.54,.866*b,.081,1.12,.08)
 beam(q,0x252a2a,[0,.17,0],[0,1.34,0],.069)
 box(q,'lit:fff3c7',0,-1.19,.96,.36,.07,.05)
 batch(q);prune(q);cars.push({q,n,j})
 }}
 batch(c);prune(c)
 return (t,room)=>{
 root.visible=!room
 for(let {q,n,j} of cars){
 let u=(.066+j*.2+t*.004)%1
 q.position.copy(p(n?1-u:u));q.position.x+=n*5;q.position.y-=1.34;q.rotation.y=.75;q.rotation.z=Math.sin(t*.83+j)*.029
 }
 }
}

let palmMat
export function palm(g,x,z,h){
 let trunk=group(g,x,0,z),crown=group(trunk,-.21,h,0)
 for(let n=0;n<6;n++){
 let r=.176-.013*n
 cyl(trunk,'trunk:96826b',-.036*n,h*(n+.5)/6,0,r-.021,r,h/6+.033,8).rotation.z=.043
 }
 if(!palmMat){
 let t=canvas(256,512,ctx=>{
 ctx.fillStyle='#847448';ctx.fillRect(126,0,4,512)
 for(let i=0;i<69;i++)for(let d of [-1,1]){
 let y=i*6.7+8,l=Math.sin((i+6)*pi/78)**.55*(100+12*Math.cos(i*1.61))
 ctx.fillStyle=['#768047','#4b5b2e','#606e33','#848144','#455732'][i%5]
 ctx.beginPath();ctx.moveTo(128,y)
 ctx.quadraticCurveTo(128+d*l*.77,y+10,128+d*l,y+41+11*Math.sin(i*1.12))
 ctx.lineTo(128,y+8.6);ctx.fill()
 }})
 palmMat=new T.MeshStandardMaterial({map:t,side:T.DoubleSide,alphaTest:.43,roughness:.86})
 }
 for(let j=0;j<20;j++){
 let f=group(crown),w=1.6+.42*Math.sin(j*13.7)
 let geom=new T.PlaneGeometry(1,1,2,6),p=geom.attributes.position
 for(let i=0;i<p.count;i++){
 let a=.5-p.getY(i)
 p.setXYZ(i,p.getX(i)*.95,Math.sin(a*2.46)*.84-(j%4)*a*a*.61-Math.abs(p.getX(i))*.26,a*w)
 }
 geom.computeVertexNormals()
 mesh(f,geom,palmMat);f.rotation.y=2.4*j;f.rotation.x=-.65+.056*j
 }
 shadow(trunk,0,.032,0,2,1.9)
}
export function shoreRail(g,x,z,length){
 let white=0xd4d5c9,blue=0x54747c
 let n=Math.ceil(length/2.8),w=length/n
 for(let y of [.156,1.05])box(g,white,x,y,z,length,.055,.054)
 for(let i=0;i<=n;i++){
 let u=x-length/2+w*i
 box(g,white,u,.544,z,.108,1.088,.11)
 box(g,0x9b9e93,u,.145,z,.165,.29,.175)
 cyl(g,white,u,1.083,z,.087,.11,.055,7)
 if(i===n)break
 let last
 for(let j=0;j<=12;j++){
 let a=u+w*j/12,b=.625+.199*Math.sin((i+j/12)*pi)
 if(j>0&&j<12)box(g,white,a,(b+.142)/2,z,.027,b-.142,.033)
 if(last)beam(g,blue,last,[a,b,z],.034,5)
 last=[a,b,z]
 }
 }
}
export function promenade(g,L,W){
 for(let x=6;x<L-1;x+=8.8){
 let z=W-.41
 for(let i=0;i<6;i++){
 let y=i+.5
 let r=box(g,0xb8b3a4,x,y,z-.019*y*y,.24,1.021,.39-.019*y)
 r.rotation.x=-.038*y
 for(let a of [-1,1])box(g,i===1?'lit:fbddd1':'lit:ae99f0',x+.137*a,y,z-.019*y*y,.036,.081,.079)
 }
 flare(g,x-.11,4.5,z-.48,.69,0x967cfc)
 }
 for(let x=3.5;x<L-2;x+=12.5){
 palm(g,x,-W+.12,4.5+.74*Math.sin(x))
 let b=group(g,x+1.9,0,-W+.08)
 for(let j=0;j<6;j++){
 box(b,'wood:be7952',0,.493+j*.087,-.21-j*.013,2,.073,.052)
 box(b,'wood:be7952',0,.423,-.19+.08*j,2,.043,.071)
 }
 for(let d of [-1,1]){
 box(b,0x2e3532,d*.79,.274,0,.057,.537,.45)
 box(b,0x2e3532,d*.79,.687,-.265,.046,.51,.05).rotation.x=-.13
 }shadow(b,0,.03,0,2.59,1.22)
 }
}
