import {harbor22} from './coast22.js'
import {harbor20} from './visual20.js'
import {port19} from './shore19.js'
import {portDetails,fishShutter} from './coast18.js'
import {outskirts} from './scenery18.js'
import {waterfront17} from './yeosu17.js'
import {district14,ties} from './city14.js'
import {registerScenery} from './clearance.js'
import {shapePort,poweredWindow,descent} from './waterfront.js'
import {passageOpen} from './rules.js'
import {steps,harbourEdge,hills,shopName,promenadeLife} from './port.js'
import {soleL,soleR} from './contact.js'
import {fishBoats,lighthouseBeam} from './harbor.js'
import {lightCycle} from './evening.js'
import {frontage,glaze,alley} from './streets.js'
import {coastalLanes} from './lanes.js'
import {plaza,hall,shell,exhibition} from './landmarks.js'
import {coastDetail,tideMarks} from './quayside.js'
import {shoreRail,promenade,palm} from './coast.js'
import {packScenery,farModel} from './batching.js'
import {findBox,doorAt,journalSpot,safeField,unlimited} from './journey.js'
import {outpost,makeAnnex} from './district.js'
import {T,V,pi,mat,mesh,box,group,ball,cyl,beam,flare,shadow,label,batch,prune,rand,jitter,sow,canvas,textures} from './art.js'
import {center,sites,roads,ids,lamps,turtleZ,obstructions,clamp} from './rules.js'
const iron='rust:6c706a',red='rust:d73420',grey='rock:b4b4ae',wood='wood:937152',warm='lit:ffdda0',steel=0x434a49
const frontNames=['바다  슈퍼','동백식당','돌산 민박','파도 세탁','남해 수산','서울 약국','종포 건어물','여수사진관','여객선 매표소','갓김치','구항 상회']
let wetMaterials={}
function wet(k){
 let walk=k==='quay'
 if(wetMaterials[k])return wetMaterials[k]
 let m=mat(walk?'stone:e2d8ca':k).clone()
 m.customProgramCacheKey=()=>walk?'quay':'asphalt'
 m.userData.wet=true;m.roughness=.48;m.normalScale.setScalar(.59)
 m.onBeforeCompile=s=>{
 s.uniforms.reflections=lightCycle.reflections
 s.uniforms.skyWet={value:textures.sky}
 s.uniforms.seconds=lightCycle.sim;s.uniforms.leftSole=soleL;s.uniforms.rightSole=soleR
 s.uniforms.night=lightCycle.dusk;s.uniforms.grid=lightCycle.power;s.uniforms.rain=lightCycle.wet
 if(walk)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec2 p=wpos.xz;
 float r=p.y-.93*sin(p.x*.178),band=abs(r);
 float border=1.-smoothstep(.11,.17,abs(band-3.89));
 float seam=1.-smoothstep(.025,.055,abs(fract((p.x+.56*p.y)/4.2)-.5));
 vec3 body=mix(vec3(1.48,1.58,1.62),vec3(.67,.82,1.03),smoothstep(.031,.046,fract((p.x+.69*p.y)/4.2))*(1.-smoothstep(.36,.38,fract((p.x+.69*p.y)/4.2))));
 vec3 edge=mix(vec3(1.55,.63,.38),vec3(1.83,1.51,.94),smoothstep(4.4,4.43,band));
 diffuseColor.rgb*=mix(body,edge,smoothstep(3.86,3.91,band))*(1.-.75*border-.51*seam);
 `)
 s.vertexShader='varying vec3 wpos;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nwpos=(modelMatrix*vec4(transformed,1.)).xyz;')
 s.fragmentShader=`
 varying vec3 wpos;uniform sampler2D skyWet;uniform float night,grid,rain,seconds,reflections;
 uniform vec4 leftSole,rightSole;
 float footprint(vec4 foot,vec2 uv,float mask){
  float age=seconds-foot.z;
  if(age<0.||age>1.83)return 0.;
  vec2 offset=uv-foot.xy;
  float r=length(offset),c=cos(foot.w),s=sin(foot.w);
  vec2 p=mat2(c,s,-s,c)*offset;
  float d=length(p*vec2(17.1,7.1));
  float tread=(1.-smoothstep(.86,1.1,d))*(.67+.3*cos(p.y*260.))*(1.-age*.546);
  float ridge=r-.024-.51*age;
  float ripple=cos(119.*ridge)*exp(-62.*abs(ridge))*(1.-smoothstep(.0,.79,age));
  return mask*.32*ripple-.19*tread;
 }
 `+s.fragmentShader.replace('#include <opaque_fragment>',[
 'if(wpos.x>87.&&wpos.x<124.&&wpos.z> -7.&&wpos.z<19.){',
  ' vec2 path17=vec2(wpos.x,wpos.z-1.28*sin(wpos.x*.193));',
  ' vec2 b17=path17*vec2(2.6,5.2);b17.x+=.5*mod(floor(b17.y),2.);',
  ' vec2 joint17=abs(fract(b17)-.5);float grout17=1.-smoothstep(.447,.50,max(joint17.x,joint17.y));',
  ' vec3 paving17=mix(vec3(1.09,.82,.63),vec3(.89,.45,.35),smoothstep(.0,.079,abs(path17.y-4.8)-1.61));',
  ' float fade17=1.-smoothstep(11.,27.,distance(wpos,cameraPosition));',
  ' outgoingLight*=mix(vec3(1.),paving17*(.68+.32*grout17),fade17*.79);}',
  'if(reflections>.5){',
 'vec2 q=wpos.xz;float pools=sin(q.x*1.43+sin(q.y*1.76))+sin(q.y*1.07+sin(q.x*1.24))+sin(q.y*3.71+q.x*2.64)*.36;',
 'float mask=smoothstep(1.49-.89*rain,1.78-.84*rain,pools+normal.r*.24);vec3 dir=normalize(wpos-cameraPosition);vec3 rv=reflect(dir,normalize(vec3(normal.x*.052,1.,normal.y*.056)));',
 'vec3 sky=texture2D(skyWet,vec2(atan(rv.z,rv.x)*.159155+.554,.5+asin(clamp(rv.y,-1.,1.))*.3183)).rgb;',
 'float shin=pow(1.-abs(dir.y),3.);float shine=exp(-19.*distance(rv,normalize(vec3(.94,.137,.34))));',
 'outgoingLight=mix(outgoingLight,(sky*.51+vec3(1.,.55,.21)*shine*3.*(1.-night))*mix(vec3(1.),vec3(.062,.117,.224),night),(.084+.6*mask)*(.1+shin*.9));',
 'if(wpos.x>19.&&wpos.x<88.&&abs(wpos.z)<6.3){',
 'vec2 dl=vec2(mod(q.x-18.,20.)-10.,q.y+5.79);float street=exp(-.107*dot(dl,dl));',
 'float led=exp(-1.6*pow(abs(mod(q.x-20.6+.18*normal.x,8.8)-4.4),2.)-.52*pow(abs(q.y-5.39),2.));',
 'outgoingLight+=grid*(.035+night)*(.35+mask)*(.19*street*vec3(1.,.57,.21)+.097*led*vec3(.78,.41,1.));}',
 'if(grid>.01&&night>.1&&wpos.x>88.&&wpos.x<128.){',
 'vec2 d=q-vec2(102.,-1.); float a=exp(-.145*d.x*d.x-.044*d.y*d.y);',
 'outgoingLight+=grid*night*(.13+.76*mask)*vec3(.19,.41,.54)*a;}',
 'if(wpos.x>219.&&wpos.x<250.){float line=pow(max(0.,1.-abs(q.x-238.+normal.x*.34)*.19),4.);',
 'outgoingLight+=line*mask*vec3(.37,.052,.021)*(.14+night)*exp(-.052*abs(q.y+2.));}',
 'if(rv.y>.015&&wpos.x>89.&&wpos.x<127.&&rv.z<-.02){',
 'vec2 projected=vec2(q.x,wpos.y)+rv.xy*((-6.22-q.y)/rv.z);',
 'float cells=abs(mod(projected.x-93.28+2.22,4.44)-2.22);',
 'float lightstrip=(1.-smoothstep(.13,.68,abs(projected.y-2.59)))*(1.-smoothstep(.55,1.51,cells));',
 'outgoingLight+=grid*vec3(.94,.46,.183)*lightstrip*(.07+night)*(.04+mask*.48)*smoothstep(.12,.78,shin);}',
 'if(wpos.x<10.&&wpos.x> -10.&&wpos.z> -2.2){float keel=exp(-.205*abs(q.y+2.1))*(1.-smoothstep(6.6,8.5,abs(q.x)));outgoingLight+=vec3(.83,.353,.078)*grid*keel*(.23+night)*(.19+mask*.47);}',
 'if(rain>.6&&distance(cameraPosition,wpos)<17.){',
 'vec2 p=q*2.7;vec2 cell=floor(p);vec2 d=fract(p)-.5;',
 'float phase=fract(dot(fract(cell*vec2(.116,.317)),cell.yx+13.43));',
 'float age=fract(phase+seconds*1.76);float gap=length(d)-age*.466;',
 'float wave=cos(gap*133.)*exp(-abs(gap)*23.)*(1.-age);',
 'float k=footprint(leftSole,q,mask)+footprint(rightSole,q,mask);',
 'outgoingLight*=1.+min(0.,k);outgoingLight+=vec3(.51,.66,.75)*(.12*mask*wave+max(0.,k))*(1.-night*.61)*(1.-smoothstep(6.,17.,distance(cameraPosition,wpos)));}',
 '}', '#include <opaque_fragment>'].join('\n'))
 }
 wetMaterials[k]=m;return m
}
let leaves,wind={value:0}
export const tree=(p,x,z,h=5)=>sow(x*31.7+z*17.3+h*7.1+p.position.x*3.7+p.position.z*5.3,()=>plant(p,x,z,h))
function plant(p,x,z,h){
 let g=group(p,x,0,z)
 cyl(g,'trunk:6d6853',0,h*.34,0,.09,.19,h*.71,8).rotation.z=.048
 if(!leaves){
 let t=sow(3,()=>canvas(512,512,g=>{g.scale(2,2);for(let i=0;i<1580;i++){
 let a=rand()*2*pi,r=Math.sqrt(rand())*(.88+.12*Math.cos(a*7)),x=Math.sin(a)*r*128,y=Math.cos(a)*r*120
 g.fillStyle=['#4b5233','#777743','#35402b','#797541','#504f30','#242e24'][Math.floor(rand()*6)]
 g.beginPath();g.ellipse(128+x,128+y,rand()*6+1,rand()*2.4+1,a*i,0,pi*2);g.fill()
 }}))
 leaves=new T.MeshStandardMaterial({map:t,side:T.DoubleSide,alphaTest:.43,roughness:1});leaves.onBeforeCompile=q=>{q.uniforms.gust=wind;q.vertexShader='uniform float gust;\\n'.replace('\\n','\n')+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(gust*1.48+position.x*.69+position.z)*.082*uv.y; transformed.z+=.052*cos(gust+position.y)*uv.y;')}
 }
 for(let i=0;i<11;i++){
 let a=i*2.4,bx=Math.sin(a)*h*(.16+.19*rand()),bz=Math.cos(a)*h*(.16+.19*rand()),by=h*(.62+.42*rand())
 beam(g,0x453a32,[-.08,h*.42,0],[bx,by,bz],.056)
 for(let j=0;j<4;j++){
 let m=mesh(g,new T.PlaneGeometry(h*.47,h*.42),leaves,bx+jitter()*.8,by+.35+jitter(),bz+jitter())
 m.rotation.set(jitter()*2.4,rand()*pi,jitter()*1.35)
 }}
 shadow(g,0,.043,0,4,3)
}
function weeds(p,x,z,w=1){
 for(let i=0;i<21;i++){
 let h=rand()**2*.39+.12,a=jitter()*1.34
 let m=mesh(p,new T.PlaneGeometry(rand()*.049+.021,h),i%3?0x565934:0x827147,x+jitter()*w,h*.39,z+jitter()*.46)
 m.rotation.set(jitter()*.97,rand()*6,a)
 }
}
function lamp(p,x,z,h=4.6,bright=true){
 cyl(p,iron,x,h*.5,z,.044,.088,h,8);cyl(p,iron,x,.29,z,.117,.16,.58,8)
 cyl(p,bright?warm:0x9d9781,x,h,z,.155,.11,.5,8)
 cyl(p,iron,x,h+.28,z,.065,.24,.13,8)
 if(bright){flare(p,x,h,z,2.95);let o=ball(p,0xf8c27a,x,.021,z,.12,.012,.13)}
 shadow(p,x,.033,z,.78,.73)
}
function rail(p,x,z,L,side=1){
 for(let h of [.34,.81,1.06])box(p,iron,x,h,z,L,.043,.046,0,2)
 for(let i=-L/2;i<=L/2;i+=2.4){
 cyl(p,iron,x+i,.55,z,.04,.055,1.09,7)
 cyl(p,steel,x+i,.09,z,.089,.1,.18,8)
 if(i<L/2-2.3)for(let d of [1,-1])beam(p,steel,[x+i,d===1?.35:.81,z],[x+i+2.4,d===1?.81:.35,z],.012,4)
 }
}
function store(p,x,z,w,name,side=0){
 let g=group(p,x,0,z);g.rotation.y=side
 let h=5.6+Math.floor(rand()*3)*2.75
 box(g,rand()>.5?'wall:e4dfd3':'brick:9c8c7d',0,h/2-1,-3.6,w-.06,h+2,7,0,3)
 for(let y=3.4;y<h;y+=2.75){
 box(g,grey,0,y,-.02,w,.131,.4,0,2)
 if(y>h-2)continue
 for(let j=-w*.5+1;j<w*.5-.6;j+=2.06){
 box(g,steel,j,y+1.39,0,1.51,1.6,.21)
 if(rand()<.09)box(g,'lit:644521',j,y+1.38,.112,1.32,1.43,.047)
 else glaze(g,j,y+1.38,.112,1.32,1.43,.047)
 box(g,iron,j,y+1.38,.144,.055,1.43,.05)
 box(g,grey,j,y+.61,.21,1.68,.117,.42)
 if(rand()<.19){box(g,grey,j,y+.45,.42,.86,.49,.5);cyl(g,steel,j,y+.45,.682,.18,.18,.033,10).rotation.x=pi/2}
 }}
 box(g,'metal:978d7b',0,1.32,.025,w-.53,2.64,.27)
 for(let i of [-1,1])box(g,iron,i*(w/2-.22),1.36,.156,.18,2.8,.26)
 box(g,iron,0,2.98,.19,w-.12,.88,.46)
 label(g,name,0,2.985,.432,w-.25,.86,['#384640','#88402e','#273a44','#8a794d'][Math.floor(rand()*4)])
 box(g,rand()<.54?'cloth:7d493c':'cloth:45625e',0,2.5,.74,w-.19,.089,1.26).rotation.x=.29
 for(let i=-w*.5+.2;i<=w*.5-.16;i+=.43)box(g,rand()<.5?0x543e35:0x3c4845,i,2.23,1.31,.436,.23+rand()*.08,.044)
 cyl(g,steel,w*.37,h+.7,-1,.042,.042,1.89)
 box(g,grey,-w*.2,h+.42,-2,w*.46,1.15,2)
 if(rand()<.42){
 let panel=group(g,0,1.14,.227);panel.rotation.z=jitter()*.34
 label(panel,'폐 쇄   /   출 입 금 지',-.4,.16,.054,2.2,.42,'#8b4324')
 box(panel,wood,.8,-.36,0,2.57,.193,.09).rotation.z=.24
 }
 if(leaves&&rand()<.52){
 let x=(rand()-.5)*w*.64
 for(let j=0;j<13;j++){
 let a=mesh(g,new T.PlaneGeometry(1.67-j*.074,1.94-j*.059),leaves,x+.66*jitter(),h-.28*j,.41)
 a.rotation.z=jitter()*.44
 }}

 frontage(g,w,h,name,x)
 if(rand()<.47)cyl(g,'rust:72513a',-w*.23,h+1.53,-2,.71,.69,1.46)
 return g
}
function street(p,r){
 let end=r.L-r.rb,L=end-r.ra,off=r.point(r.ra),g=group(p,off.x-r.A.x,off.y-r.A.y,off.z-r.A.z)
 g.rotation.y=Math.atan2(-r.uz,r.ux)
 let road=group(g),slope=(r.B.y-r.A.y)/L,W=r.w
 road.rotation.z=Math.atan(slope);let l=L*Math.sqrt(1+slope*slope),wharf=r.id==='DF'||r.id==='EF',alley=['BC','CE','AC','AB'].includes(r.id),coast=['AD','DF','EF'].includes(r.id)
 // The walkable slope and foundations use surface() instead of vertical walls.
 box(road,wet(r.id==='AD'?'quay':wharf?'rock:b0a690':alley?'stone:aea798':'road:b8b5ad'),l/2,-.314,0,l+.43,.6,W*2+.2,0,wharf?3:r.id==='AD'?3.5:5).userData.walkSurface=true
 ties(road,W,l,r.id)
 if(r.id==='DF')tideMarks(road,l,W)
 if(r.id==='AC')descent(road,l,W)
 if(r.id==='AD'){promenade(road,l,W);promenadeLife(road,l,W)}
 for(let d of [-1,1]){
 box(road,grey,l/2,-.1,d*(W-.18),l,.26,.42,0,1.55)
 if(!coast&&!wharf&&!alley)for(let i=2;i<l-1;i+=4.4)box(road,0x8b7b52,i,.002,d*.144,2.23,.008,.061)
 let shop=!wharf&&(r.id!=='AD'||d===-1)&&!(r.id==='DE'&&d===1)
 if(shop){
 let N=Math.round(L/7.8)
 for(let i=0;i<N;i++){
 let a=L*(i+.5)/N
 if(alley&&i%3!==1){
  let plot=group(g,a,a*slope,d*(W+.64));plot.rotation.y=d===1?pi:0
  hills(plot,L/N,i+(d===1?2:0))
 }else{
  const storey=store(g,a,d*(W+.65),L/N,shopName(r.id,i,d,frontNames[Math.floor(rand()*frontNames.length)]),d===1?pi:0)
  storey.position.y=a*slope
  if(r.id==='AD')harbourEdge(storey,i,L/N)
 }
 }
 }else if(coast)shoreRail(road,l/2,(W-.095)*d,l)
 else rail(road,l/2,(W-.095)*d,l)
 for(let i=4;i<l;i+=7){weeds(road,i,(W-.45)*d,2)
 if(!wharf&&(r.id!=='AD'||d===-1)&&i%2===0&&rand()<.7)tree(road,i,(W-.18)*d,4.2+rand()*3.4)}
 for(let i=9;i<l;i+=20){
  let z=(W-.19)*d
  if(r.id==='AD'&&d===1)continue
  lamp(road,i,z,wharf?3.25:4.95,rand()>.34)
  if(!wharf){
   cyl(road,iron,i,3.98,z,.063,.112,8)
   box(road,steel,i,7.5,z,.11,.15,1.44)
   if(i+20<l)for(let n=0;n<3;n++)for(let part=0;part<5;part++){
    let pt=k=>[i+k*4,7.63-(1+n*.18)*Math.sin(k*pi/5),z+n*.5-.5]
    beam(road,0x242321,pt(part),pt(part+1),.015,4)
   }}
 }}
 for(let i=0;i<l*1.46;i++){
 let a=rand()*l,b=jitter()*W*1.8
 box(road,rand()>.3?0x4c4235:0xa29779,a,.012,b,.04+rand()*.24,.014,.066+rand()*.11).rotation.y=rand()*pi
 }
 if(!wharf){
 for(let j=0;j<15;j++){
 let a=rand()*l,z=(j%2?1:-1)*(W-.57-rand()*.78)
 for(let i=0;i<12;i++){
 let size=.082+rand()**3*.29
 box(road,i%3?'sand:8e887f':'brick:7e6447',a+jitter()*2,.39*size,z+jitter(),size,size*.63,size*.51).rotation.set(jitter(),rand()*pi,jitter())
 }}
 }
 if(wharf)for(let i=4;i<L;i+=8)box(road,grey,i,-2.2,0,1.06,4,W*1.47,0,3).userData.walkSurface=true
 else box(road,'rock:57574c',l/2,-5.4,0,L+2,10.22,W*2+6,0,6).userData.walkSurface=true
}
export function turtle(g){
 let p=group(g,0,.57,turtleZ)
 box(p,grey,0,-.31,0,16.8,.61,7.53,0,2)
 for(let i=-7;i<=7;i+=2.35){
 box(p,'lit:f6b24b',i,.16,3.72,.38,.093,.15)
 flare(p,i,.37,3.69,1.81,0xff9e49)
 }
 for(let x of [-7.8,7.8])for(let d of [-1,1]){
 beam(p,0x8e7851,[x,2.85,d*3],[x*.5,7.75,d*.2],.019)
 beam(p,0x6e573a,[x,2.8,d*2.5],[x*.52,11.45,d*.1],.022)
 }
 for(let i=0;i<10;i++){
  let t=i/9,l=12.4+3.5*Math.sqrt(t),w=4.4+2.4*Math.sqrt(t)
  box(p,wood,0,.157+i*.268,0,l,.267,w,0,2)
  for(let d of [-1,1])box(p,i%3?0x553729:0x9d6f3a,0,.05+i*.268,w*.5*d,l,.044,.055)
 }
 for(let d of [-1,1]){
 for(let i=-7;i<=7;i+=1.42){
  box(p,0x201d19,i,1.86,d*3.315,.58,.49,.14)
  box(p,wood,i,1.86,d*3.405,.46,.42,.18)
  box(p,0x382c24,i,2.39,d*3.36,.097,.58,.09)
 }
 for(let i=0;i<10;i++){
 let a=i*.15
 let r=box(p,'roof:616a68',0,2.74+Math.sin(a)*1.7,d*(3.38*Math.cos(a)),15.49,.18,.58,0,1.66)
 r.rotation.x=d*(1.57-a)
 }
 box(p,0x88592d,0,2.73,d*3.46,16,.21,.18)
 for(let i=-6;i<=6;i+=1.57){
 beam(p,0x7e5033,[i,1.88,d*3.4],[i+.9,.45,d*4.38],.048)
 let tail=box(p,wood,i+.91,.41,d*4.4,.156,.64,.075)
 tail.rotation.z=.53;tail.rotation.x=-.5*d
 }
 }
 for(let x of [-3.92,3.92]){
  cyl(p,wood,x,6.1,0,.087,.156,11.6)
  for(let d of [-1,1]){
  beam(p,0x362d24,[x,11.82,0],[x+2*d,3.21,d*3.24],.026)
  beam(p,0x483829,[x,10.47,0],[x-1.61*d,3.19,d*3.25],.021)}
  box(p,wood,x,10.8,0,3.66,.131,.113)
 }
 let dragon=group(p,7.31,2.78,0)
 for(let i=0;i<8;i++)ball(dragon,wood,.096*i,.161*i,0,.46,.39,.46)
 ball(dragon,0x7c573d,1.08,1.22,0,.6,.37,.43);ball(dragon,wood,1.56,1.28,0,.44,.2,.35)
 for(let d of [-1,1]){beam(dragon,0x9f743a,[.85,1.36,d*.166],[.46,1.98,d*.46],.063);ball(dragon,warm,1.2,1.31,d*.397,.057,.055,.044)}
 label(p,'전라좌수영',2.29,.61,3.31,3.19,.61)
 for(let i=-7;i<=7;i++){
 beam(p,0x564735,[i,2.79,3.436],[i,2.88,3.48],.091,8)
 for(let d of [-1,1])for(let j=0;j<4;j++){
 let a=.36*j+.18
 let x=i+.36*(j%2),y=2.79+Math.sin(a)*1.71,z=3.41*Math.cos(a)
 let spike=cyl(p,0x636665,x,y+.091,d*z,.007,.082,.3,6)
 spike.rotation.x=d*(1.57-a)
 }
 }
 for(let d of [-1,1]){
 box(p,'lit:b47531',0,2.631,d*3.435,15.85,.045,.083)
 for(let i=-7;i<8;i+=1.47){
 box(p,0x926b3b,i,1.82,d*3.473,.58,.61,.088)
 box(p,0x2e2822,i,1.82,d*3.532,.462,.444,.06)
 for(let j=-1;j<=1;j++)box(p,0xad824b,i+j*.119,1.82,d*3.564,.034,.44,.035)
 }
 }
 shadow(g,0,.038,-6,23,12)
}
function mural(g){
 box(g,'wall:e0d6c0',0,2,-5,16,4.1,1,0,2)
 for(let i=-3;i<=3;i++){
 let a=group(g,2.15*i,1.66+Math.cos(i*6)*.55,-4.44);a.rotation.z=i===0?pi:i*.21
 for(let d of [-1,1]){
 let c=[0xa05828,0x256e77,0x883636,0xe1ac34][Math.abs(i)]
 ball(a,c,d*.38,.18,0,.34,.53,.033).rotation.z=-d*.7
 ball(a,c,d*.29,-.31,0,.236,.29,.022).rotation.z=-d*.22
 ball(a,0xe7c889,d*.476,.266,.025,.15,.222,.02)
 beam(a,0x241d19,[0,.23,0],[d*.21,.651,0],.022)
 }ball(a,0x241d19,0,0,.03,.072,.42,.044)
 }
 alley(g)
 tree(g,-5,-6,7.5);tree(g,3,-6,6.5)
}
function tower(g){
 let p=group(g,0,0,-4)
 cyl(p,red,0,.39,0,2.55,2.65,.78,8)
 cyl(p,red,0,5.51,0,1.37,2.32,9.63,8).rotation.y=pi/8
 for(let i=0;i<8;i++){
 let a=i*pi/4+pi/8,x=Math.sin(a),z=Math.cos(a)
 beam(p,red,[x*2.34,.5,z*2.34],[x*1.45,10.01,z*1.45],.11)
 }
 box(p,0x601d17,0,1.69,2.026,1.04,2.22,.29)
 const tex=canvas(170,680,g=>{g.font='bold 127px Malgun Gothic';g.fillStyle='#fff5dc';g.textAlign='center';[...'하멜등대'].forEach((t,i)=>g.fillText(t,85,127+i*171))})
 for(let j=0;j<4;j++){
 let a=group(p);a.rotation.y=j*pi*.5
 let m=mesh(a,new T.PlaneGeometry(1.24,5.62),new T.MeshBasicMaterial({map:tex,transparent:true}),0,6.44,1.683)
 m.rotation.x=-.096
 }
 for(let y of [10,10.27,11.22])cyl(p,red,0,y,0,2.13,2.13,y===10.27?.24:.096,32)
 for(let j=0;j<36;j++)cyl(p,red,Math.cos(j*pi/18)*2.07,10.66,Math.sin(j*pi/18)*2.07,.033,.033,1.17,6)
 cyl(p,red,0,10.9,0,1.14,1.3,1.32)
 cyl(p,warm,0,12.06,0,1.02,1.02,1.5)
 cyl(p,red,0,13.37,0,.19,1.52,1.22)
 cyl(p,iron,0,14.5,0,.027,.05,1.66)
 for(let i=0;i<12;i++)cyl(p,steel,Math.cos(i*pi/6)*1.04,12.06,Math.sin(i*pi/6)*1.04,.043,.043,1.5,6)
 for(let j=0;j<8;j++){
 let a=j*pi/4,x=Math.sin(a),z=Math.cos(a)
 beam(p,red,[x*1.39,8.67,z*1.39],[x*2.01,9.99,z*2.01],.062)
 beam(p,red,[x*1.19,12.86,z*1.19],[x*.145,13.99,z*.145],.04)
 }
 for(let j=0;j<3;j++){
 let r=2.087-j*.093
 cyl(p,red,0,9.93-j*.089,0,r,r-.09,.091,32)
 }
 for(let y of [11.39,12.77,12.94])cyl(p,red,0,y,0,1.19,1.19,.085,24)
 for(let d of [-1,1]){
 box(p,0x3d2922,.565*d,1.807,2.173,.076,2.51,.169)
 for(let j=0;j<3;j++)box(p,0x89291f,.347*d,1.182+.497*j,2.224,.226,.349,.052)
 }
 box(p,red,0,3.11,2.135,1.5,.187,.624)
 for(let i=0;i<4;i++)flare(p,Math.sin(i*pi/2)*1.12,12.06,Math.cos(i*pi/2)*1.12,4.91)
 let boat=group(g,4,-1.17,20.66)
 boat.name='outbound'
 for(let j=0;j<6;j++)box(boat,j<3?0x224149:0xc1b8a0,0,j*.231,0,9+j*.63,.24,3+j*.169)
 box(boat,grey,0,2.46,0,6.3,2.33,3.03)
 box(boat,steel,0,2.64,0,6.41,.82,3.14)
 for(let x=-3;x<=3;x++)box(boat,grey,x,2.67,0,.1,1,3.19)
 box(boat,iron,0,3.81,0,7,.19,3.64)
 cyl(boat,steel,0,5.23,0,.034,.077,3)
 flare(boat,0,6.74,0,2)
 for(let d of [-1,1]){
 box(boat,0x255362,0,.937,1.863*d,11.21,.28,.114)
 label(boat,'여 수  0 4',.5,1.13,1.979*d,2.16,.374,'#263f49','#e8e5cc',d>0?0:pi)
 for(let j=-5;j<=5;j++)cyl(boat,iron,j,1.564,d*1.712,.025,.025,.73,6)
 box(boat,steel,0,1.92,d*1.712,10.24,.05,.05)
 for(let j of [-4,-2,2,4])mesh(boat,new T.TorusGeometry(.296,.078,6,18),0x252729,j,1.086,d*2.01)
 }
 for(let i=-2;i<=2;i++){box(boat,'lit:d7ae70',i,2.67,-1.59,.86,.648,.024)}
 beam(boat,iron,[0,6,0],[4.4,2.1,0],.034)
 beam(boat,iron,[0,6,0],[-4.4,2.1,0],.034)
}



function pad(g,k){
 let R=sites[k][3],h=sites[k][2]
 let ground=new T.CylinderGeometry(R,R,2+h,56)
 let {position:a,uv}=ground.attributes
 for(let j=0;j<a.count;j++){
 if(k==='F')a.setZ(j,Math.min(a.getZ(j),9.28))
 uv.setXY(j,a.getX(j)/4.87,a.getZ(j)/4.87)
 }
 mesh(g,ground,wet(k==='F'?'rock:baa790':k==='B'?'dirt:c5bdb0':'stone:c1b9b0'),0,-1-h*.5,0).userData.walkSurface=true
 let open=a=>roads.some(r=>{
 if(!r.id.includes(k))return false
 let {v,t}=r.project(sites[k][0]+Math.sin(a)*R,sites[k][1]+Math.cos(a)*R)
 return t>=0&&t<=r.L&&Math.abs(v)<r.w+2.5
 })
 for(let j=0;j<24;j++){
 let a=j/24*pi*2
 if(open(a)||k==='F'&&Math.cos(a)>.55)continue
 let m=group(g,(R-.42)*Math.sin(a),0,(R-.42)*Math.cos(a));m.rotation.y=a
 if(k!=='F'&&k!=='D'&&Math.cos(a)<.2&&j%2===0&&k!=='B'){
 const areaSigns={A:['중앙동 약국','여수 건어물','광장 사진관','좌수영 식당'],C:['벽화골목 공방','고소동 책방','바다 다방','마을 슈퍼'],E:['동백 상회','하멜 커피','항구 약국','여수 여행사']}
 const names=areaSigns[k]||frontNames
 store(m,0,1.7,R*.486,names[(j>>1)%names.length],pi)
 }else if(k!=='F'&&j%3===0&&Math.cos(a)<.67)tree(m,0,0,6+rand()*2)
 else if(!(k==='F'&&j===1))('ADF'.includes(k)?shoreRail:rail)(m,0,0,R*.257)
 if(j%4===1)lamp(m,0,-.36,4.55)
 weeds(m,0,-.41,4)
 }
 for(let i=0;i<190;i++){
 let a=rand()*pi*2,r=Math.sqrt(rand())*(R-.2)
 let x=Math.cos(a)*r,z=Math.sin(a)*r
 if(k==='F'&&z>9)continue
 box(g,i%6?0x604f36:0xa19982,x,.012,z,.045+rand()*.135,.014,rand()*.13+.05).rotation.y=rand()*pi
 }
 if('DEF'.includes(k))passage(g,k)
 outpost(g,k)
 if(k==='A'){turtle(g);plaza(g)}
 if(k==='B')hall(g)
 if(k==='C'){mural(g);steps(g)}
 if(k==='D'){shell(g);for(let i=0;i<5;i++)palm(g,10,-13+i*6.5,4.83+i*.35)}
 if(k==='E')exhibition(g)
 if(k==='F')tower(g)
 district14(g,k);waterfront17(g,k);portDetails(g,k);port19(g,k);harbor20(g,k);harbor22(g,k)
 shapePort(g,k,tree);coastDetail(g,k);coastalLanes(g,k)
 if(lamps[k]){
 const p=group(g,lamps[k].x-sites[k][0],0,lamps[k].z-sites[k][1])
 cyl(p,iron,0,.76,0,.064,.11,1.52);box(p,steel,0,1.24,0,.68,.63,.37)
 label(p,k==='F'?'승선':'04',0,1.26,.193,.57,.226)
 cyl(p,k==='D'?'lit:c5fbff':warm,0,1.75,0,.122,.121,.32)
 cyl(p,iron,0,1.98,0,.05,.193,.14)
 flare(p,0,1.75,.13,1.6,k==='D'?0xbfeaff:0xffc378)
 }
}
export function world(scene){
 let fleet=fishBoats(scene),beamSweep=lighthouseBeam(scene)
 const power=poweredWindow(scene)
 const outer=outskirts(scene,tree,wet),shutter=fishShutter(scene)
 let annex=makeAnnex(scene,tree),chunks=[],gates=[],ripple=group(scene,106,.039,1.45)
 let strips=[]
 for(let i=0;i<26;i++){
  let piece=box(ripple,'lit:9bd7e2',0,0,i*.088,.38+.25*Math.cos(i),.004,.021)
  strips.push(piece)
 }

 let pending=[],boat
 function chunk(x,y,z,r,create,mid){
 let c=mid||{x,y,z},seed=pending.length+1
 pending.push({r,c,build:()=>sow(seed,()=>{
 let g=group(scene,x,y,z);create(g)
 let launch=g.getObjectByName('outbound')
 if(launch){
 boat=launch;boat.removeFromParent();batch(boat);packScenery(boat);prune(boat);g.add(boat)
 }
 registerScenery(g)
 batchDistrict(g,launch)
 let far=farModel(g);scene.add(far)
 g.traverse(o=>{if(o.isSprite)dots.push([o,o.getWorldPosition(new V()),o.scale.x])})
 chunks.push({g,r,c,far})
 })})
 }
 function batchDistrict(g,launch){
 if(launch)launch.removeFromParent()
 batch(g);packScenery(g);prune(g)
 if(launch)g.add(launch)
 }
 for(let k of ids){let [x,z,y,r]=sites[k];chunk(x,y,z,r+14,g=>pad(g,k))}
 for(let r of roads){
 let c=r.point(r.L/2)
 chunk(r.A.x,r.A.y,r.A.z,r.L*.5+16,g=>{
 street(g,r)
 for(let a of [1,-1]){
  const shore=['C','D','F'].includes(a===1?r.a:r.b)
  let start=(a===1?r.ra:r.L-r.rb)+(shore?a*5.3:0),P=r.point(start,a*(r.w-.79)),q=group(g,P.x-r.A.x,P.y-r.A.y,P.z-r.A.z)
  q.rotation.y=Math.atan2(-r.ux*a,-r.uz*a)
  cyl(q,steel,0,1.38,0,.047,.068,2.76)
  label(q,sites[a===1?r.b:r.a][4]+' ↑',0,2.44,0,shore?2.21:2.7,shore?.49:.62,'#1a4642')
 }
 },c)
 if(r.id==='DF')for(let t of [r.ra+1.56,r.L-r.rb-1.56]){
 let p=r.point(t),gate=group(scene,p.x,p.y,p.z);box(gate,red,0,.97,0,.14,.31,r.w*1.9)
 for(let d of [-1,1])label(gate,'침수 구간  ·  20:44 개방',d*.09,1,0,4.2,.46,'#952d16','#fff7c6',d*pi/2)
 gates.push(gate)
 }}
 for(let o of obstructions)chunk(o.x,o.y,o.z,2,g=>{
 if(o.kind===0&&o.road!=='DF'&&o.road!=='EF'&&o.road!=='BC'){
 let r=roads.find(r=>r.id===o.road),q=group(g);q.rotation.y=Math.atan2(-r.uz,r.ux)
 let car=group(q);car.rotation.z=Math.atan((r.B.y-r.A.y)/(r.L-r.ra-r.rb));let paint=group(car)
 paint.rotation.y=pi/2+.085;wreck(paint);return
 }
 let c=o.kind===1?'rust:725139':'wood:7e6950'
 box(g,c,0,.556,0,1.75,1.11,1.86,0,1.6)
 for(let d of [-1,1]){
 box(g,iron,d*.72,.55,0,.086,1.17,1.9)
 box(g,iron,0,.55,d*.77,1.83,1.17,.09)
 }
 shadow(g,0,.046,0,3,3)
 })
 let land=group(scene)
 for(let i=0;i<180;i++){
 let x=jitter()*295+63,z=-113-rand()*24,h=rand()*12+9
 if(x>165||x< -57)continue
 box(land,i%2?grey:'brick:796a61',x,h*.5-1,z,7,h,8,0,4)
 for(let y=3;y<h-2;y+=3)for(let j of [-1,0,1])box(land,rand()<.1?'lit:795429':steel,x+2*j,y,z+4,1.6,1.66,.08)
 }
 batch(land);packScenery(land)

 let sprites=[];scene.traverse(o=>{if(o.isSprite)sprites.push(o)})
 scene.updateMatrixWorld(true);let dots=sprites.map(o=>[o,o.getWorldPosition(new V()),o.scale.x])
 // GPU instancing preserves hundreds of individual leaves and roadside weeds.
 const stems=new T.InstancedMesh(new T.PlaneGeometry(.048,.4),new T.MeshStandardMaterial({color:0x99a767,side:T.DoubleSide}),1850)
 const litter=new T.InstancedMesh(new T.PlaneGeometry(.067,.119),new T.MeshStandardMaterial({color:0xf7ca76,side:T.DoubleSide}),1320)
 let obj=new T.Object3D(),tint=new T.Color()
 for(let pool of [stems,litter])for(let j=0;j<pool.count;j++){
 let r=roads[Math.floor(rand()*roads.length)],u=r.ra+rand()*(r.L-r.ra-r.rb)
 let edge=(j%2?1:-1)*(r.w-.25-rand()*(pool===stems?.65:2.81)),p=r.point(u,edge)
 if(pool===litter&&j%3===0){p.x=jitter()*32;p.z=jitter()*15+7;p.y=0}
 let sc=.42+rand()*1.31
 obj.position.set(p.x,p.y+(pool===stems?.12*sc:.024),p.z)
 obj.rotation.set(pool===stems?jitter()*1.2:-pi/2,jitter()*.45,rand()*(pool===stems?1.2:6.2))
 obj.scale.set(sc,sc,sc);obj.updateMatrix();pool.setMatrixAt(j,obj.matrix)
 tint.setHSL(.087+rand()*.18,.12+rand()*.36,.2+rand()*.44);pool.setColorAt(j,tint)
 }
 scene.add(stems,litter)
 let blockades={}
 for(let id of ['AB','AC','BC','CE']){
 let r=roads.find(v=>v.id===id),g=group(scene)
 for(let d of [-1,1]){
 let p=r.point(d>0?r.ra+2:r.L-r.rb-2),a=group(g,p.x,p.y,p.z)
 a.rotation.y=Math.atan2(-r.ux*d,-r.uz*d)
 for(let y of [.49,1.17])box(a,0x9a4229,0,y,0,r.w*1.94,.24,.15)
 label(a,'낙석 위험  ·  우회',0,1.37,.11,3.14,.68,'#982f24')
 }
 batch(g);packScenery(g);blockades[id]=g
 }
 let rays=group(scene)
 for(let i=0;i<4;i++){
 let ray=mesh(rays,new T.ConeGeometry(3.4,11,12,1,true),new T.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:.031,blending:T.AdditiveBlending,color:0xffd691,side:T.DoubleSide}),i*27+21,2.8,-3.6)
 ray.rotation.z=-.8
 }
 let departing=0,rested=0
 const reach=(part,at)=>Math.hypot(part.c.x-at.x,part.c.z-at.z)-part.r
 const furnish=(s,cam,high,t,title,talk)=>{
 power(s);wind.value=t;annex(s.room?.front?null:s.room,t,s);outer(s,t,high);shutter(s);fleet(t,cam,s.room);beamSweep(t,cam,s.room,s.beacon,s.rewind)
 if(!s.room&&pending.length){
 // Stream independent districts from the bundled geometry definitions.
 // Nearby colliders must exist immediately, including after restoring a save.
 // Spread the expensive batching of distant scenery over successive frames.
 let next,nearest=high?116:95
 pending=pending.filter(part=>{
  const eye=reach(part,cam.position),d=Math.min(eye,reach(part,s))
  // 제목 화면은 가까이 보이는 구역만 먼저 만들고, 먼 윤곽은 차림표를 쓰는 동안 하나씩 채운다.
  if(d<18||title&&eye<(high?47:22)){part.build();return false}
  if(d<nearest){nearest=d;next=part}
  return true
 })
 if(next&&(!title||++rested>14)){rested=0;next.build();pending.splice(pending.indexOf(next),1)}
 }
 if(boat){
 if(s.finish!=='escape')departing=0
 else if(!departing)departing=t
 let distance=departing?Math.min(34,(t-departing)*.97):0
 boat.position.set(4+distance*.4,-1.17+.069*Math.sin(t*1.8),20.66+distance)
 boat.rotation.x=.012*Math.sin(t*2.3);boat.rotation.z=.008*Math.sin(t*1.51)
 }
 for(let key in blockades)blockades[key].visible=s.closed===key
 stems.visible=litter.visible=!s.room&&!talk
 rays.visible=high&&lightCycle.dusk.value<.67&&!s.room&&(title||s.area==='AD')
 for(let {far} of chunks){
 if(far.children[0])far.children[0].material.color.setRGB(1-.946*lightCycle.dusk.value,1-.906*lightCycle.dusk.value,1-.824*lightCycle.dusk.value)
 }
 land.visible=!s.room&&cam.position.z< -34
 let dark=!s.grid&&s.eventUntil>s.tick&&s.eventId===0
 for(let [o,p,w] of dots){
 o.visible=!dark&&p.distanceToSquared(cam.position)<(high?1600:650)
 if(o.visible)o.scale.setScalar(w*(1-.17*lightCycle.dusk.value)*(.91+Math.sin(p.x+t*1.5)*.07+(Math.cos(t*3+p.z)>.987?-.41:0)))
 }

 ripple.visible=Math.hypot(cam.position.x-106,cam.position.z)<50
 if(ripple.visible)strips.forEach((m,i)=>{m.position.x=.109*Math.sin(i*1.3+s.tick*.054);m.scale.x=.55+.43*Math.cos(i*1.31+s.tick*.119)})
 for(let gate of gates)gate.visible=!unlimited(s)&&!passageOpen(s)&&s.area!=='DF'
 for(let {g,r,c=g.position,far} of chunks){
 let distance=Math.hypot(c.x-cam.position.x,c.z-cam.position.z)
 g.visible=!s.room&&distance<(talk?11:high?47:22)+r;far.visible=!s.room&&!g.visible&&distance<(talk?45:high?143:99)+r
 }
 }
 // 제목 화면에 바로 보이는 구역을 하나 만든다. 더 없으면 거짓을 준다.
 furnish.title=(eye,s,high)=>{
  const start=performance.now()
  do{
   const i=pending.findIndex(p=>reach(p,eye)<(high?47:22)||reach(p,s)<18)
   if(i<0)return false
   pending.splice(i,1)[0].build()
  }while(performance.now()-start<24)
  return true
 }
 // 첫 장면을 준비하는 동안 둘레 구역을 하나씩 만든다. 남은 것이 있으면 참을 준다. ask 이면 묻기만 한다.
 furnish.fill=(s,high,ask=false)=>{
  // 건물 안에서 이어 해도 문밖 거리를 미리 만든다. 봉쇄 구역의 방만 이 거리로 나오지 않는다.
  if(s.room?.front)return false
  const part=pending.filter(p=>reach(p,s)<(high?116:95)).sort((a,b)=>reach(a,s)-reach(b,s))[0]
  if(!part||ask)return !!part
  pending.splice(pending.indexOf(part),1);part.build()
  return true
 }
 return furnish
}



function wreck(g){
 let rust='rust:968c74'
 box(g,rust,0,.68,0,2.17,.7,4.28,.12)
 box(g,rust,0,1.39,-.29,2.03,1.06,3.54,.113)
 glaze(g,0,1.462,1.48,1.91,.728,.084).rotation.x=-.11
 glaze(g,0,1.423,-2.07,1.78,.585,.08)
 for(let d of [-1,1]){
 for(let j=0;j<3;j++)glaze(g,1.015*d,1.42,.868-j*1.16,.035,.63,1.01)
 box(g,0x332f28,1.04*d,.824,.91,.045,.065,.248)
 box(g,steel,.82*d,.825,2.142,.317,.184,.064)
 box(g,d===1?'lit:dfa85a':0x9f9971,.821*d,.826,2.176,.247,.123,.045)
 box(g,0x873523,.89*d,.904,-2.14,.245,.182,.046)
 box(g,iron,d*1.12,1.27,1.28,.24,.2,.201,.053)
 for(let k of [-1,1]){
 cyl(g,0x24211f,d*1.018,.352,k*1.373,.415,.415,.247,18).rotation.z=pi/2
 cyl(g,iron,d*1.143,.352,k*1.373,.247,.247,.063,14).rotation.z=pi/2
 cyl(g,steel,d*1.184,.352,k*1.373,.094,.094,.052,12).rotation.z=pi/2
 }
 box(g,0x383735,0,.428,d*2.134,2.19,.161,.13)
 }
 for(let i=0;i<4;i++)box(g,0x302f2b,0,.646+i*.061,2.136,1.18,.036,.057)
 box(g,iron,0,1.926,-.42,1.92,.14,2.72)
 for(let i=0;i<5;i++)box(g,steel,0,2.02,i*.47-1.52,1.97,.048,.051)
 for(let i=0;i<9;i++)beam(g,0x969991,[.43,1.47,1.535],[.44+Math.cos(i*6.7)*rand()*.39,1.5+Math.sin(i*6.7)*.29,1.531],.005,4)
 for(let d of [-1,1]){
 box(g,0x373a39,1.047*d,.987,0,.05,.038,4.033)
 for(let j=0;j<3;j++){
 box(g,0x383834,d*1.051,.861,1.39-j*1.17,.032,.053,.231)
 box(g,0x382c26,d*1.043,.684,1.487-j*1.17,.023,.705,.021)
 }
 for(let k of [-1,1])for(let j=0;j<8;j++){
 let a=j*pi/4
 cyl(g,0x4d4a44,d*1.181,.353+.169*Math.sin(a),k*1.373+.169*Math.cos(a),.037,.037,.036,6).rotation.z=pi/2
 }
 beam(g,0x1e2223,[.81*d,1.115,1.586],[.11*d,1.29,1.559],.018)
 }
 box(g,0x868273,0,.444,2.215,.57,.142,.022)
 shadow(g,0,.046,0,3.3,6)
}
function passage(g,k){
 let p=group(g,-7,0,4)
 for(let d of [-1,1])box(p,iron,d*.92,1.26,0,.12,2.54,.15)
 box(p,wood,0,2.54,0,2.08,.51,.216)
 for(let d of [-1,1])label(p,'샛길',0,2.54,d*.131,1.91,.435,'#254b45','#cfedda',d<0?pi:0)
 for(let i=0;i<8;i++){
 let q=group(p,i*.64,0,-i*.37)
 box(q,0xb5a075,0,.027,0,.12,.015,.25).rotation.y=-.44
 }
}
