import {lightCycle} from './evening.js'
import {T,V,pi,group,mesh,cyl,beam,box,ball,flare,canvas,shadow,label,textures} from './art.js'

const trim=0x596064,metal=0x495254,slate=0x313035
let glass,shop,art
function glassMaterial(){
 if(glass)return glass
 glass=new T.MeshStandardMaterial({color:0x24343a,roughness:.25,metalness:.19})
 glass.userData.wet=true
 glass.onBeforeCompile=s=>{
 s.uniforms.skybox={value:textures.sky};s.uniforms.night=lightCycle.dusk;s.uniforms.grid=lightCycle.power
 s.vertexShader='varying vec3 pane;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npane=(modelMatrix*vec4(transformed,1.)).xyz;')
 s.fragmentShader='varying vec3 pane;uniform float night,grid;uniform sampler2D skybox;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 d=normalize(pane-cameraPosition);
 vec3 norm=inverseTransformDirection(normal,viewMatrix);
 vec3 r=reflect(d,norm);
 vec3 env=texture2D(skybox,vec2(atan(r.z,r.x)*.15915+.554,.5+asin(clamp(r.y,-1.,1.))*.3183)).rgb;
 float fresnel=pow(1.-abs(dot(norm,d)),3.);
 float line=fract(pane.y*11.8);
 float horizon=.065+.045*sin((pane.x+pane.z)*.94)+.025*sin(3.*(pane.x-pane.z));
 float mask=smoothstep(horizon-.01,horizon+.008,r.y);
 outgoingLight+=mix(vec3(1.),vec3(.11,.22,.37),night)*env*(.16+fresnel*.44)*(.063+.71*mask)*vec3(.84,.92,1.);
 outgoingLight+=grid*vec3(.051,.047,.042)*(1.-smoothstep(.023,.12,line))*(1.-mask);
 float room=fract(sin(dot(floor(pane*.52),vec3(78.11,76.89,34.46)))*367.8);
 outgoingLight+=night*grid*step(.81,room)*vec3(.22,.123,.047)*(1.-.53*line);
 #include <opaque_fragment>`)
 }
 return glass
}
export function glaze(g,x,y,z,w,h,d){return box(g,glassMaterial(),x,y,z,w,h,d)}
function paintedWindows(){
 if(shop)return shop
 let tex=canvas(2048,1024,(c,w,h)=>{
 let seed=37091,r=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let j=0;j<4;j++){
 c.save();c.translate(j*512,0);c.fillStyle=['#1f2a2b','#455053','#453f36','#273439'][j];c.fillRect(0,0,512,1024)
 for(let n=0;n<8;n++){
 c.fillStyle=['#506058','#8c937f','#754132','#9f875d','#394341'][Math.floor(r()*5)]
 c.fillRect(r()*456,678+r()*236,43+r()*106,174)
 }
 for(let i=0;i<5;i++){
 let y=292+98*i
 for(let m=0;m<20;m++){
 c.fillStyle=['#785543','#515345','#768279','#b39156','#56433a','#746354'][Math.floor(r()*6)]
 let H=33+51*r()
 c.fillRect(m*25,y-H,18+r()*7,H)
 }
 c.fillStyle='#191c1b';c.fillRect(0,y,512,17)
 }
 let fill=c.createLinearGradient(0,0,0,h)
 fill.addColorStop(0,'#334547');fill.addColorStop(.27,'#7a838070');fill.addColorStop(.51,'#313d3fb5');fill.addColorStop(1,'#111415bc')
 c.fillStyle=fill;c.fillRect(0,0,512,h)
 if(j===1||j===2){
 c.fillStyle='#d8cdaf';c.fillRect(51,338,259,166)
 c.fillStyle='#762c24';c.font='bold 47px Malgun Gothic';c.fillText(j===1?'임시 휴업':'매주 월요일',66,405,225)
 c.fillStyle='#343938';c.font='bold 22px Malgun Gothic';c.fillText(j===1?'수해 복구 중':'정기 휴일입니다',66,456)
 }
 for(let i=0;i<880;i++){
 c.fillStyle=i%2?'#c6c1ac18':'#1a181727';c.fillRect(r()*512,r()*1024,1+r()*4,2+r()**4*186)
 }
 c.restore()
 }
 })
 shop=new T.MeshStandardMaterial({map:tex,roughness:.37,emissive:0x292926,emissiveMap:tex})
 shop.userData.wet=true
 return shop
}
export function frontage(g,w,h,name,index){
 let style=(Math.abs(Math.round(index*19))+name.charCodeAt(0))%6
 // Recessed storefronts, metal shutters, lintels and weather-stained drip edges.
 let x=w*.5-.227
 for(let side of [-1,1]){
 let u=side*(x-.097)
 cyl(g,style%2?0x827d6b:trim,u,h*.5,.22,.053,.065,h,6)
 for(let j=1;j<h;j+=2.71)cyl(g,slate,u,j,.22,.08,.08,.1,7)
 box(g,slate,u,1.36,.264,.168,.3,.142)
 box(g,0x85806b,u,1.36,.345,.129,.24,.04)
 beam(g,metal,[u,2.48,.24],[u,2.05,1.27],.038)
 }
 if(style!==4&&style!==2){
 let n=Math.max(3,Math.floor(w/1.46)),span=(w-.95)/n
 for(let j=0;j<n;j++){
 let u=span*(j+.5-n/2)
 let geom=new T.PlaneGeometry(span-.037,2.26),uv=geom.attributes.uv
 for(let i=0;i<4;i++)uv.setX(i,((j+style)%4+.008+.984*uv.getX(i))/4)
 mesh(g,geom,paintedWindows(),u,1.21,.173)
 box(g,trim,u-span*.5,1.21,.193,.051,2.36,.087)
 box(g,0x3a3936,u,1.9,.196,span,.067,.073)
 if(j===0||j===n-1)box(g,0x878479,u+span*.39,1.1,.248,.039,.42,.063)
 }
 box(g,slate,0,.083,.214,w-.7,.161,.24)
 }else{
 for(let j=1;j<19;j++)box(g,0x454740,0,.127*j,.172,w-.53,.019,.037)
 }
 for(let j=0;j<5;j++)box(g,0x333533,0,2.646+j*.095,.439,w-.47,.008,.014)
 box(g,trim,0,h+.124,-.16,w,.274,.21)
 box(g,slate,0,h+.263,-.153,w+.013,.06,.39)
 for(let y=3.4;y<h-2;y+=2.75){
 for(let j=-w*.5+1;j<w*.5-.6;j+=2.06){
 box(g,metal,j,y+1.74,.156,1.42,.051,.059)
 if(style===1||style===5){
 for(let d of [-1,1])box(g,slate,j+d*.64,y+.84,.394,.038,.47,.041)
 box(g,trim,j,y+1.07,.393,1.53,.049,.053)
 }
 }}
 if(style!==3){
 let a=group(g,x-.53,4.31,.31)
 box(a,metal,0,.63,.538,.109,.081,1.15)
 box(a,slate,0,0,1.01,.212,1.16,1.72)
 let bg=['#2a4141','#9b4532','#41575c','#34615f','#826a47','#243e4f'][style]
 for(let d of [-1,1])label(a,name,d*.113,0,1.01,1.695,1.095,bg,'#f6e7c5',d*pi/2)
 }
 if(style===0||style===3){
 for(let i=0;i<2;i++){
 let v=x-1.55-i*1.53
 box(g,0x928e7e,v,3.68,.318,1.19,.628,.46)
 box(g,0x413e39,v,3.69,.566,.91,.513,.023)
 for(let k=0;k<7;k++)box(g,0x77726a,v,3.454+k*.077,.588,1.03,.024,.021)
 }}
}
export function alley(g){
 if(!art){
 let t=canvas(2048,512,(c,w,h)=>{
 let sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#e8ddc9');sky.addColorStop(.61,'#b5cfce');sky.addColorStop(1,'#3e8892')
 c.fillStyle=sky;c.fillRect(0,0,w,h)
 for(let n=0;n<4;n++){
 c.beginPath();c.moveTo(0,512)
 for(let j=0;j<=205;j++)c.lineTo(j*10,401+26*n+12*Math.sin(j*.37+n)+14*Math.cos(j*.17+n))
 c.lineTo(w,h);c.fillStyle=['#6ba0a2','#4b8e9a','#378093','#2f606a'][n];c.fill()
 }
 for(let i=0;i<37;i++){
 let x=i*59,y=383+Math.cos(3.17*i)*27
 c.save();c.translate(x,y);c.scale(.34+.17*Math.cos(i),.4)
 c.fillStyle=['#ebac4c','#c85a3f','#f1e5bc'][i%3];c.beginPath();c.ellipse(0,0,46,22,.14,0,pi*2);c.fill()
 c.beginPath();c.moveTo(32,4);c.lineTo(74,-17);c.lineTo(70,34);c.fill()
 c.fillStyle='#18333f';c.beginPath();c.arc(-29,-3,4,0,pi*2);c.fill();c.restore()
 }
 for(let i=0;i<35;i++){
 let x=i*110%w,y=451+Math.sin(i*23.3)*34
 c.save();c.translate(x,y);c.rotate(Math.sin(i)*.38)
 c.fillStyle='#204f43';c.fillRect(-3,0,6,128)
 for(let j=0;j<13;j++){
 c.rotate(2*pi/13);c.fillStyle=i%3?'#dda331':'#c65946'
 c.beginPath();c.ellipse(31,0,22,9,0,0,pi*2);c.fill()
 }
 c.fillStyle='#60462a';c.beginPath();c.arc(0,0,19,0,pi*2);c.fill();c.restore()
 }
 c.fillStyle='#344d57';c.font='bold 34px Malgun Gothic';c.fillText('고소동  천사벽화골목',74,77)
 let seed=123,r=()=>((seed=16807*seed%2147483647)/2147483647)
 for(let j=0;j<55000;j++){
 c.fillStyle=j%2?'#31272123':'#fff9e129';c.fillRect(r()*w,r()*h,1+7*r(),1+6*r())
 }
 for(let i=0;i<55;i++){
 c.fillStyle='#60493318';c.fillRect(r()*w,0,2+11*r(),205*r())
 }
 })
 art=new T.MeshStandardMaterial({map:t,normalMap:textures.wallN,roughness:.93})
 art.normalScale.setScalar(.17)
 }
 mesh(g,new T.PlaneGeometry(15.95,4.02),art,0,2.034,-4.483)
 box(g,0x425657,0,4.067,-4.846,16.1,.112,.94)
 for(let i=-8;i<8;i+=.31)box(g,0x4b6468,i,4.152,-4.817,.289,.087,.98).rotation.x=-.14
 for(let j=0;j<16;j++){
 let y=j*.172,z=-1-j*.36
 box(g,j%5===2?0xc86e42:0xdd8a42,8.95,y-.113,z,1.9,.259,.371)
 box(g,0xe2b264,8.95,y+.025,z+.16,1.92,.044,.05)
 if(j%3===0)cyl(g,0x536365,8.04,y+.482,z,.028,.028,.975,7)
 }
 beam(g,metal,[8.04,.98,-1],[8.04,3.56,-6.4],.043)
 let house=group(g,4.4,0,-8.6)
 box(house,'wall:ebeddf',0,3,0,8,6,4,0,3.4)
 box(house,0x394f5b,0,5.91,0,8.31,.41,4.64).rotation.x=.061
 for(let j of [-2.64,0,2.64]){
 glaze(house,j,4.94,2.025,1.72,1.44,.07)
 box(house,trim,j,4.94,2.074,.049,1.47,.06)
 }
 for(let j=0;j<4;j++)beam(g,slate,[-9,6.22+.084*j,-4],[8,6.94+.21*j,-7],.014,4)
}
