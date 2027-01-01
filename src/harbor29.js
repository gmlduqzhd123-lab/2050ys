import {T,box,beam,cyl,canvas,mesh,ball} from './art.js'
import {lightCycle} from './evening.js'

// One atlas for all bay windows. Reflected coastline and indoor blinds
// remain behind the existing mullions, separate from the moving doors.
let windows
function glazing(){
 if(windows)return windows
 const map=canvas(1024,512,c=>{
  for(let i=0;i<4;i++){
   c.save();c.translate(i*256,0)
   c.beginPath();c.rect(0,0,256,512);c.clip()
   const sky=c.createLinearGradient(0,0,0,512)
   sky.addColorStop(0,['#33454e','#425461','#926942','#424849'][i])
   sky.addColorStop(.56,['#a0b5b5','#859595','#ffe5af','#788789'][i])
   sky.addColorStop(1,'#19303b')
   c.fillStyle=sky;c.fillRect(0,0,256,512)
   c.fillStyle='#22323b99'
   for(let x=0;x<256;x+=16){
    const y=303+37*Math.cos((x+i*256)*.018)+24*Math.sin(x*.027+i)
    c.fillRect(x,y,17,512-y)
    if(x%48===0)c.fillRect(x-2,y-27,3,30)
   }
   c.fillStyle='#121b20aa';c.fillRect(0,0,256,28)
   c.fillStyle='#c8c3a2a1'
   if(i)for(let j=0;j<3+i*4;j++)c.fillRect(0,28+j*21,256,11)
   // 창틀 안쪽 그림자, 해안 건너편의 층과 창, 유리 위 상점 조명. 초기화 때 한 번만 그린다.
   for(let j=0;j<8;j++){
    const x=j*34-5,top=331+Math.floor(41*Math.sin(i*5+j*3.3))
    c.fillStyle=j%2?'#14232b8c':'#23343980';c.fillRect(x,top,32,512-top)
    for(let k=0;k<5;k++){
     c.fillStyle=(j+i+k)%6?'#b4ccd429':'#ffd29177'
     c.fillRect(x+6,top+7+k*17,7,7);c.fillRect(x+19,top+7+k*17,7,7)
    }
   }
   const depth=c.createLinearGradient(0,0,256,0)
   depth.addColorStop(0,'#0f1d23d9');depth.addColorStop(.085,'#0d1e2811')
   depth.addColorStop(.89,'#12252a00');depth.addColorStop(1,'#12181a92')
   c.fillStyle=depth;c.fillRect(0,0,256,512)
   if(i===2){c.fillStyle='#fff1b1b0';c.fillRect(27,78,202,5);c.fillRect(54,97,148,3)}
   c.fillStyle='#e4faff30'
   c.transform(1,0,-.38,1,0,0)
   c.fillRect(175,0,41,512);c.fillRect(225,0,6,512)
   c.resetTransform();c.translate(i*256,0)
   for(let n=1;n<95;n++){
    const x=(n*157)%256,y=(n*219)%493
    c.fillStyle=n%4?'#13272d32':'#c7e1d842';c.fillRect(x,y,1+n%3,n%5===2?66:4)
   }
   c.restore()
  }
 })
 map.anisotropy=2
 windows=new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0x505d63,roughness:.26})
 windows.onBeforeCompile=s=>{
  s.uniforms.dusk29=lightCycle.dusk;s.uniforms.grid29=lightCycle.power
  s.fragmentShader='uniform float dusk29,grid29;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   float interior29=step(.50,vMapUv.x)*(1.-step(.75,vMapUv.x));
   float fres29=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
   totalEmissiveRadiance*=.57+1.34*fres29+interior29*grid29*dusk29*vec3(6.,4.5,3.);
  `)
 }
 return windows
}
export const glass35=()=>glazing()
export function pane29(g,x,y,z,w,h,index){
 const geo=new T.PlaneGeometry(w,h),uv=geo.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setX(i,(index+.012+.976*uv.getX(i))*.25)
 mesh(g,geo,glazing(),x,y,z)
}
export function frontage29(g,x,h,i){
 const pipe=x+(i%2?4.52:-4.52)
 cyl(g,0x808277,pipe,h*.5,-11.51,.057,.069,h,6)
 for(let j=1.1;j<h;j+=2.57)box(g,0x414746,pipe,j,-11.56,.16,.065,.33)
 box(g,0x3e4643,x,h-.19,-11.94,9.89,.17,.29)
 if(i%3===1){
  box(g,0x606662,x,4.133,-11.276,7.77,.16,.91)
  for(const y of [4.52,4.98])box(g,0x49514c,x,y,-10.89,7.78,.043,.04)
  for(let k=-8;k<=8;k++)box(g,0x616661,x+k*.48,4.55,-10.91,.032,.88,.032)
 }
 if(i%4===2){
  cyl(g,0x64777c,x-2.4,h+.89,-13.58,.84,.88,1.74,12)
  for(const y of [.34,1.41,1.78])cyl(g,0x34484d,x-2.4,h+y,-13.58,.91,.91,.07,12)
  beam(g,0x576269,[x-1.7,h+1,-13.6],[pipe,h+.154,-12.13],.058)
 }
}

export function catch29(g,d,z,j){
 // Market fish oriented across the ice with paired caudal fins.
 for(let i=0;i<5;i++){
  const x=d*(3.161+.082*Math.sin(i*7+j)),v=z-.94+i*.46,y=1.171
  const tone=(i+j)%3?0x50757e:0x905749
  ball(g,0xc7c3aa,x,y,v,.24,.052,.087,7)
  ball(g,tone,x,y+.021,v-.016,.243,.047,.061,7)
  for(const s of [-1,1])beam(g,tone,[x+d*.191,y,v],[x+d*.315,y+.043,v+s*.075],.026,4)
  ball(g,0x101d20,x-d*.173,y+.05,v+.009,.014,.009,.017,5)
  for(let n=0;n<3;n++)box(g,n%2?0x9ebaba:0xb5ced3,x+d*.04*n,y-.024,v+.103+.03*n,.087,.067,.065).rotation.y=n+i
 }
}
export function paving29(g,j){
 const x=(j*7)%19-9
 cyl(g,0x232c2e,x,.013,2.172,.451,.451,.018,16)
 cyl(g,0x505452,x,.024,2.172,.41,.41,.013,16)
 for(let n=-3;n<=3;n++){
  const l=Math.sqrt(.14-n*n*.01)
  box(g,0x313737,x+n*.1,.033,2.172,.043,.012,l*2)
 }
 for(let k=0;k<15;k++){
  const u=-14+2*k
  box(g,k%4?0x8b8a7b:0x6b746f,u,.023,4.47,1.979,.056,.187)
  if(k%3===1)box(g,0xd3a65e,u,.053,4.47,.44,.013,.187)
  if(k%2)box(g,0xcab973,u,.023,-3,.078,.032,.07)
 }
}

// World-scale aggregate and broken reflections. Reuse the road fetch and
// the sky uniforms, without a reflection pass or another shadow camera.
export function asphalt29(road){
 road.onBeforeCompile=s=>{
  s.uniforms.wet29=lightCycle.wet;s.uniforms.grid29=lightCycle.power;s.uniforms.dusk29=lightCycle.dusk
  s.fragmentShader='uniform float wet29,grid29,dusk29;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   vec2 st29=vMapUv*3.;
   float grain29=texture2D(map,vMapUv*.341+vec2(.3,.17)).r;
   float film29=smoothstep(.028,.21,grain29*.83+diffuseColor.g*.94);
   float tyre29=abs(abs(mod(st29.y,3.42)-1.71)-.77);
   float rut29=1.-smoothstep(.07,.31,tyre29+.1*grain29);
   // 균열은 월드 좌표와 기존 골재 표본을 사용한다. 멀어지면 가는 선부터 없앤다.
   float near42=1.-smoothstep(5.,19.,vViewPosition.z);
   float line42=abs(fract(st29.x*.174+.033*sin(st29.y*4.8)+.14*grain29+.22*st29.y)-.5);
   float crack42=(1.-smoothstep(.001,.006+fwidth(st29.x)*.08,line42))*near42*smoothstep(.062,.16,grain29);
   diffuseColor.rgb*=1.08-.18*rut29-wet29*.19*film29-.28*crack42;
   roughnessFactor=clamp(roughnessFactor+.19-.37*film29*wet29-.09*rut29,.18,.92);
  `).replace('#include <opaque_fragment>',`
   vec3 ray29=reflect(-normalize(vViewPosition),normal);
   float edge29=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
   float gloss29=wet29*(.18+.82*film29)*(.3+.7*edge29);
   float pools29=abs(fract((st29.x+1.9*ray29.x)/10.+.5)-.5);
   float trace29=exp(-pools29*17.)*smoothstep(-6.2,5.9,st29.y);
   vec3 spill29=mix(vec3(.92,.42,.139),vec3(.15,.59,.62),step(0.,sin(st29.x*.32)));
   outgoingLight+=gloss29*(.86+.35*smoothstep(.04,.23,grain29))*(vec3(.067,.096,.13)*(.84-.42*dusk29)+grid29*spill29*trace29*(.11+.39*dusk29));
   #include <opaque_fragment>
  `)
 }
}
