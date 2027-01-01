import {regionalTones} from './climate.js'
import {sheltered34} from './services34.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
export const patterns={}
import {lightCycle} from './evening.js'
import {horizon} from './coast.js'
import {makeSurfaces,packScenery} from './batching.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {fuse} from './fuse.js'
import {sites,roads,center,ids,targets,obstructions,clamp} from './rules.js'
export {T}
// 빛이 닿지 않는 점등과 손전등은 반사 계산을 건너뛴다. 더해지는 값이 0이라 그림은 같다.
{
 const [points,...rest]=T.ShaderChunk.lights_fragment_begin.split('#if ( NUM_DIR_LIGHTS > 0 )')
 T.ShaderChunk.lights_fragment_begin=[points.replaceAll('\t\tRE_Direct(','\t\tif ( directLight.visible ) RE_Direct('),...rest].join('#if ( NUM_DIR_LIGHTS > 0 )')
}
// 보이지 않는 묶음은 안쪽 물체의 위치를 다시 계산하지 않는다. 다시 보이면 한꺼번에 맞춘다.
export function sleepHidden(o){
 o.updateMatrixWorld=function(force){
  if(this.visible)T.Object3D.prototype.updateMatrixWorld.call(this,force)
  else this.matrixWorldNeedsUpdate=true
 }
 return o
}
export function sleepScene(scene){
 scene.traverse(o=>{if(o.isGroup&&o.children.length&&!Object.hasOwn(o,'updateMatrixWorld'))sleepHidden(o)})
}
export const V=T.Vector3,pi=Math.PI
let n=113122
export const rand=()=>((n=16807*n%2147483647)/2147483647),jitter=()=>rand()-.5
// 정해 둔 씨앗으로 만들고 흐름을 되돌린다. 언제 어떤 순서로 지어도 같은 모양이 나온다.
export function sow(seed,make){const kept=n;n=1+Math.abs(Math.round(seed*48271+113122))%2147483645;rand();try{return make()}finally{n=kept}}
export const textures={}
const common=new Map(),geos=new Map()
// 그림을 따로 풀어 두면 처음 그릴 때 화면이 굳지 않는다. 오래된 브라우저와 파일 하나로 된 판은 예전 방식으로 연다.
const unpack={imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}
// 위아래를 뒤집어 푸는 기능을 이름만 받고 무시하는 브라우저가 있어 두 점짜리 그림으로 직접 확인한다.
async function flips(){
 const draw=make=>{const c=document.createElement('canvas');c.width=1;c.height=2;const g=c.getContext('2d',{willReadFrequently:true});make(g);return [c,g]}
 const [c]=draw(g=>{g.fillStyle='#f00';g.fillRect(0,0,1,1);g.fillStyle='#00f';g.fillRect(0,1,1,1)})
 const b=await createImageBitmap(await new Promise(done=>c.toBlob(done)),unpack),[,g]=draw(g=>g.drawImage(b,0,0)),[red,,blue]=g.getImageData(0,0,1,1).data
 b.close();return blue>200&&red<60
}
function pictures(){
 const plain=new T.TextureLoader(),agent=navigator.userAgent
 const safari=/^((?!chrome|android|crios|fxios|edg).)*safari/i.test(agent)&&+(agent.match(/Version\/(\d+)/)||[])[1]||0
 // 아이폰과 아이패드의 브라우저는 이름이 달라도 모두 사파리와 같은 엔진을 쓴다.
 const phone=/iP(hone|ad|od)/.test(agent)&&+(agent.match(/OS (\d+)_/)||[])[1]||0
 const old=safari&&safari<17||phone&&phone<17||+(agent.match(/Firefox\/(\d+)/)||[])[1]<98
 let direct=!window.files&&!old&&typeof createImageBitmap==='function'
 const able=direct?flips().catch(()=>false):null
 return async url=>{
  if(direct&&await able)try{
   const answer=await fetch(url)
   if(!answer.ok)throw new Error(url)
   const t=new T.Texture(await createImageBitmap(await answer.blob(),unpack))
   // 풀 때 이미 위아래를 뒤집었다.
   t.flipY=false;t.needsUpdate=true;return t
  }catch{direct=false}
  return plain.loadAsync(url)
 }
}
export async function loadTextures(quality,progress,prime){
 let loader=pictures(),files=['sky','skyline','quay','dolsan','plaza','face','male','short','braid','bob','bun',...'rock stone wall brick rust wood cloth leather roof dirt metal trunk sand road'.split(' ').flatMap(x=>[x,x+'N'])]
 let count=0
 const primed=new Set(prime?['face','braid','sky','plaza','cloth','clothN','road','roadN']:[])
 const cast=new GLTFLoader().loadAsync(window.files?.cast||'assets/cast.glb').then(d=>{
  d.scene.traverse(o=>{if(o.isMesh)patterns[o.name]=o.geometry})
 })
 await Promise.all([cast,...files.map(async name=>{
  let t=await loader(window.files?.[name]||'assets/'+name+'.webp')
  if(!name.endsWith('N'))t.colorSpace=T.SRGBColorSpace
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=quality?4:2;textures[name]=t
  if(prime&&primed.has(name))prime(t)
  progress(++count/files.length)
 })])
 makeSurfaces(textures,quality)
 // 풀어 둔 그림은 그래픽 장치에 올린 뒤 바로 비운다. 장비 화면이 따로 쓰는 네 가지는 남긴다.
 for(const name of files)if(!textures[name].flipY&&!/^(metal|leather|cloth|wood)N?$/.test(name)){
  const t=textures[name],empty=()=>{t.onUpdate=null;t.image.close()}
  if(primed.has(name))empty();else t.onUpdate=empty
 }
}
// 공통 팔레트로 만든 재질만 색상별 병합에 참여한다. 차량별 발광·젖음 재질은 복제본이다.
const finishes35=new WeakMap()
export const finish35=m=>finishes35.get(m)
export function mat(c){
 if(c?.isMaterial)return c
 if(!common.has(c)){
 let [k,tint,rough]=typeof c==='string'?c.split(':'):['',null],m
 if(k==='lit')m=new T.MeshBasicMaterial({color:'#'+tint})
 else if(k){m=new T.MeshStandardMaterial({map:textures[k],normalMap:textures[k+'N']||null,color:'#'+(tint||'ffffff'),roughness:+rough||.83})
 m.userData.finish=k;m.normalScale.setScalar(k==='cloth'?.36:.75)}
 else m=new T.MeshStandardMaterial({color:c})
 if(k==='lit'||k==='metal'||k==='leather')finishes35.set(m,[k,m.map?.id,m.normalMap?.id,m.roughness].join(':'))
 common.set(c,m)
 }return common.get(c)
}
export function group(parent,x=0,y=0,z=0){let a=new T.Group();parent?.add(a);a.position.set(x,y,z);return a}
export function mesh(p,g,c,x=0,y=0,z=0){let o=new T.Mesh(g,mat(c));o.position.set(x,y,z);p.add(o);return o}
function once(key,fn){if(!geos.has(key))geos.set(key,fn());return geos.get(key)}
export function box(p,c,x,y,z,w,h,d,b=0,tile=0){
 let g=once([w,h,d,b,tile].join('_'),()=>{
 let g=b?new RoundedBoxGeometry(w,h,d,1,b):new T.BoxGeometry(w,h,d)
 if(tile){let {uv,position,normal}=g.attributes
 for(let i=0;i<position.count;i++){
 let u=Math.abs(normal.getX(i))>.5?position.getZ(i):position.getX(i),v=Math.abs(normal.getY(i))>.5?-position.getZ(i):position.getY(i)
 uv.setXY(i,u/tile,v/tile)
 }}return g})
 return mesh(p,g,c,x,y,z)
}
export function ball(p,c,x,y,z,w,h,d,seg=9){
 let m=mesh(p,once('s'+seg,()=>new T.SphereGeometry(1,seg,Math.max(6,seg*.75))),c,x,y,z)
 m.scale.set(w,h,d);return m
}
export function cyl(p,c,x,y,z,rt,rb,h,seg=12){
 let g=once('c'+[rt,rb,h,seg].join(),()=>new T.CylinderGeometry(rt,rb,h,seg))
 return mesh(p,g,c,x,y,z)
}
export function beam(p,c,a,b,w,seg=6){
 let v=new V(...a),d=new V(...b).sub(v),m=mesh(p,once('l'+seg,()=>new T.CylinderGeometry(1,1,1,seg)),c)
 m.position.copy(v.addScaledVector(d,.5));m.scale.set(w,d.length(),w);m.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());return m
}
export function canvas(w,h,fn){
 let c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h)
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
let labels=new Map(),grime=[]
export function label(p,text,x,y,z,w,h,bg='#202e32',ink='#fff2cd',angle=0){
 let key=[text,bg,ink,text.length===1&&w/h<1.6].join('/')
 if(!labels.has(key)){
 let tex=canvas(640,128,g=>{
 g.fillStyle=bg;g.fillRect(0,0,640,128);g.strokeStyle=ink;g.lineWidth=2;g.strokeRect(6,6,628,116)
 g.font='900 79px "Malgun Gothic",sans-serif';g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';if(text.length===1&&w/h<1.6){g.save();g.translate(320,64);g.scale(5,1);g.fillText(text,0,0,110);g.restore()}else g.fillText(text,320,64,585)
 // 때 자국 네 벌을 한 번만 그려 두고 간판마다 돌려 쓴다.
 const n=labels.size%4
 grime[n]??=sow(n+1,()=>canvas(640,128,g=>{for(let i=0;i<1550;i++){g.fillStyle='rgba(20,18,16,'+rand()*.48+')';g.fillRect(rand()*640,rand()*128,rand()*12,rand()*4)}})).image
 g.drawImage(grime[n],0,0)
 })
 labels.set(key,new T.MeshStandardMaterial({map:tex,roughness:.69,emissiveMap:tex,emissive:0x686059}))}
 let m=mesh(p,new T.PlaneGeometry(w,h),labels.get(key),x,y,z);m.rotation.y=angle;return m
}
let lightTexture,smokeTexture
function gradient(glow){return canvas(128,128,g=>{
 let a=g.createRadialGradient(64,64,0,64,64,64)
 for(let [i,c] of (glow?[[0,'#fff9d9'],[.09,'#ffdfb7ab'],[.22,'#ffbc6958'],[.56,'#ff995626'],[1,'#ff6a2b00']]:[[0,'#030716cc'],[.42,'#060c1b99'],[1,'#07112500']]))a.addColorStop(i,c)
 g.fillStyle=a;g.fillRect(0,0,128,128)
})}
export function flare(p,x,y,z,w,color=0xffcf99){
 lightTexture??=gradient(true)
 let m=new T.Sprite(new T.SpriteMaterial({map:lightTexture,color,opacity:.53,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 m.position.set(x,y,z);m.scale.setScalar(w);p.add(m);return m
}
let black
export const softShadow43=material=>material===black
export function shadow(p,x,y,z,w,d){
 smokeTexture??=gradient(false)
 black??=new T.MeshBasicMaterial({map:smokeTexture,transparent:true,depthWrite:false})
 let o=mesh(p,new T.PlaneGeometry(w,d),black,x,y,z);o.rotation.x=-pi/2;return o
}
const colorMats=new Map()
export function batch(p,moving=false,colors=null){
 // One draw per surface and chunk. Preserve local transforms of moving joints.
 p.updateWorldMatrix(true,true)
 let inverse=p.matrixWorld.clone().invert(),batches=new Map(),discard=[]
 p.traverse(o=>{
 if(!o.isMesh||o.userData.keep)return
 let m=o.material
 const part={geo:o.geometry,matrix:new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld)}
 // 무기에서 같은 재질의 색만 다른 부분은 꼭짓점 색으로 한 번에 그린다.
 if(colors&&((m.map&&m.map===colors.metal.map)||m.isMeshBasicMaterial&&!m.map&&!m.transparent)){
  part.color=m.color.toArray();part.paint=true
  m=m.map?colors.metal:colors.light
 }else if(!m.map&&!m.transparent&&m.isMeshStandardMaterial&&!m.emissiveMap&&m.emissive.getHex()===0){
 part.color=m.color.toArray();part.paint=true
 if(!colorMats.has('plain'))colorMats.set('plain',new T.MeshStandardMaterial({vertexColors:true}))
 m=colorMats.get('plain')
 }
 if(!batches.has(m))batches.set(m,[])
 batches.get(m).push(part);discard.push(o)
 })
 for(let o of discard)o.removeFromParent()
 for(let [m,parts] of batches){
 let o=mesh(p,fuse(parts),m)
 if(!m.transparent&&!m.isMeshBasicMaterial){o.castShadow=true;o.receiveShadow=true}
 }
}
export function prune(p){
 for(let c of p.children.slice())if(c.isGroup){prune(c);if(c.children.length===0)p.remove(c)}
}
export function skySea(scene,high){
 scene.background=new T.Color('#9c938b'); scene.fog=new T.FogExp2(0x989994,.0102)
 let sun=new T.DirectionalLight(0xffce98,3.25);sun.position.set(39,22,15)
 sun.castShadow=high;sun.shadow.mapSize.set(1536,1536)
 Object.assign(sun.shadow.camera,{left:-29,right:29,bottom:-29,top:29,near:.5,far:115})
 sun.shadow.normalBias=.028;sun.shadow.bias=-.00032;scene.add(sun,sun.target)
 let skyL=new T.HemisphereLight(0xd2e5ff,0xad9b8f,1.75);scene.add(skyL)
 let back=new T.DirectionalLight(0xffe3d0,.45);back.position.set(-15,7,-22);scene.add(back)
 scene.userData.light35={sun,sky:skyL,back}
 const uniforms={uSky:{value:textures.sky},uTime:lightCycle.time,uDusk:lightCycle.dusk,uWet:lightCycle.wet,uPower:lightCycle.power,uWarm:lightCycle.warm,uWest:lightCycle.west,uVeil:lightCycle.veil}
 const commonGL=`
 uniform sampler2D uSky;uniform float uTime,uDusk,uWet,uPower,uWarm,uWest,uVeil;
 varying vec3 v;
 float hash35(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 float cloud35(vec2 p){
 vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
 return mix(mix(hash35(i),hash35(i+vec2(1.,0.)),f.x),mix(hash35(i+vec2(0.,1.)),hash35(i+1.),f.x),f.y);
 }
 vec3 sky(vec3 dir){
 vec3 p=normalize(dir);
 float u=atan(p.z,p.x)*.15915494+.554;
 float v=.5+asin(clamp(p.y,-1.,1.))*.31831;
 // 정서쪽에서 좌표가 한 바퀴 돌아가는 자리의 세로줄을 없앤다.
 vec2 st=vec2(u+.000122*uTime,v),sx=dFdx(st),sy=dFdy(st);
 sx.x-=floor(sx.x+.5);sy.x-=floor(sy.x+.5);
 vec3 raw=textureGrad(uSky,st,sx,sy).rgb;
 float d=length(p-normalize(vec3(.94*uWest,.139-.201*uDusk-.05*uWarm,.34*uWest)));
 raw=pow(raw,vec3(1.2))*vec3(.84,.78,.82);
 vec3 evening=raw*vec3(.029,.063,.143)+vec3(.003,.006,.017);
 evening+=vec3(.137,.051,.031)*exp(-abs(p.y)*12.)*exp(-d*1.65);
 float stars=fract(sin(dot(floor(vec2(u,v)*vec2(1641.,955.)),vec2(16.0231,31.48)))*63451.1);
 evening+=smoothstep(.9986,1.,stars)*smoothstep(.14,.65,p.y)*(1.-uWet)*.32;
 raw=mix(raw,evening,uDusk);
 // 노을. 지평선은 주황, 그 위는 분홍으로 물든다. 다른 길에서는 uWarm이 0이다.
 raw=mix(raw,raw*vec3(.9,.66,.72)+(vec3(.62,.23,.07)*exp(-abs(p.y)*4.6)+vec3(.2,.07,.15)*exp(-abs(p.y-.28)*3.4))*(.45+.55*exp(-d*.9))*(1.-.45*uDusk),uWarm);
 raw+=vec3(1.,.47,.124)*(.86*exp(-4.*d)+3.*exp(-17.*d)+6.*(1.-smoothstep(.021,.024,d)))*(1.-uDusk)*(1.-smoothstep(.1,.42,uVeil));
 raw=mix(raw,vec3(dot(raw,vec3(.31,.53,.16)))*vec3(.61,.72,.82),uWet*.52);
 vec3 base=mix(vec3(.44,.404,.377),vec3(.037,.036,.065),uDusk);
 // 먹구름. 해와 흰 구름을 모두 덮고 지평선은 안개와 같은 색이 된다. 다른 길에서는 uVeil이 0이다.
 if(uVeil>0.){
  vec3 low=mix(vec3(.217,.240,.248),vec3(.036,.050,.076),uDusk),high=mix(vec3(.118,.137,.147),vec3(.018,.023,.032),uDusk);
  vec2 roll=p.xz/(max(p.y,0.)+.16)+uTime*vec2(.012,.005);
  float lump=.62*cloud35(roll*.9)+.38*cloud35(roll*2.3+vec2(4.,7.));
  vec3 lid=mix(low,high,pow(clamp(p.y/.62,0.,1.),.7))*(1.+.62*(lump-.5)*clamp(p.y*9.,0.,1.));
  raw=mix(raw,lid,uVeil);base=mix(base,low,uVeil);
 }
 return mix(base,raw,smoothstep(-.08,.07,p.y));
 }`
 const vs='varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}'
 const frag=end=>commonGL+'\n'+end+'\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
 let sky=mesh(scene,new T.SphereGeometry(460,48,30),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms,vertexShader:vs.replace('vec4(v,1.);','vec4(v,1.);gl_Position.z=gl_Position.w*.999999;'),fragmentShader:frag('void main(){gl_FragColor=vec4(sky(v-cameraPosition),1.);')}))
 // A pair of deep-water swells displaces the vertices. Finer wave normals
 // are evaluated per fragment, keeping the bright track aligned to the sun.
 const surfaceVS=vs.replace('varying vec3 v;', 'varying vec3 v;uniform float uTime,uWet;').replace('gl_Position=',`
 float a=dot(v.xz,vec2(.12,.27))+uTime*1.76;
 float b=dot(v.xz,vec2(-.41,.13))+uTime*2.05;
 v.y+=(.066*sin(a)+.044*sin(b))*(1.+.68*uWet);
 v.xz+=vec2(.05*cos(a),.038*cos(b));
 gl_Position=`)
 let sea=mesh(scene,new T.PlaneGeometry(850,820,high?150:76,high?136:68),new T.ShaderMaterial({uniforms,vertexShader:surfaceVS,fragmentShader:frag(`
 void main(){
 vec3 p=normalize(v-cameraPosition);vec2 f=v.xz;float t=uTime;
 float ripple=sin(f.y*7.+sin(f.x*3.+t)+t)*.3+sin(f.x*6.+sin(f.y*5.+t)*1.8+t*.77)*.6+sin(f.x*21.+f.y*4.+t*2.)*.39;
 float a=ripple+.24*sin(f.x*1.55+t+sin(f.y*4.4))+.14*cos(f.x*31.+f.y*40.+t*4.);
 float d=length(v-cameraPosition);
 float swell=cos(f.x*.12+f.y*.27+t*1.76)*.022+cos(f.x*-.41+f.y*.13+t*2.05)*.019;
 float micro=.047*(.78+uWet*.4)*(1.-smoothstep(19.,175.,d));
 vec3 n=normalize(vec3(swell+micro*a,1.,swell*.7+micro*(ripple+sin(f.x*3.23-f.y*7.02+t)*.42)));
 vec3 q=reflect(p,n);
 float fresnel=.17+.66*pow(max(.0,1.+p.y),6.);
 vec3 deep=mix(vec3(.026,.067,.083),vec3(.003,.009,.016),uDusk);
 vec3 c=mix(deep,sky(q),fresnel);
 float fine29=1.-smoothstep(.52,1.9,fwidth(ripple));
 float glint=(max(0.,a)*.022+smoothstep(1.2,1.55,a)*.165)*fine29;
 float crest29=smoothstep(1.01,1.51,ripple+.22*sin(t+f.y*4.4))*fine29;
 c+=mix(vec3(.125,.23,.217),vec3(.019,.043,.056),uDusk)*crest29*(.34+uWet);
 c+=vec3(.015,.051,.036)*(1.-uDusk)*(1.-fresnel)*(.5+.45*sin(f.y*.8+f.x*.47+t*.48));
 float spec=pow(max(0.,dot(q,normalize(vec3(.94,.139-.17*uDusk,.34)))),430.);
 c+=vec3(2.91,1.67,.61)*spec*(1.-uDusk);
 c+=glint*mix(vec3(1.),vec3(.11,.25,.37),uDusk);
 // Reproject the bridge lights across the moving wave normal.
 float angle=atan(p.x,p.z)+.008*a;
 float x=cameraPosition.x+(78.-cameraPosition.z)*tan(angle);
 float lights=abs(fract((x-56.)/5.+.5)-.5);
 float gold=exp(-lights*13.)*smoothstep(-.08,.6,a)*(1.-smoothstep(.09,.48,abs(p.y)));
 if(p.z>.02&&x>55.&&x<246.) c+=vec3(1.13,.43,.084)*gold*uDusk*uPower;
 // Fragment-space streaks from the red tower and the cold lamps under its rail.
 if(p.z<-.05&&v.z>10.&&cameraPosition.z>11.){
  float crossing=cameraPosition.x+(9.-cameraPosition.z)*p.x/p.z;
  float ray32=abs(crossing-212.+swell*2.+ripple*.45);
  float strength=exp(-.49*ray32)*smoothstep(-.24,.89,ripple)*uDusk;
  c+=vec3(1.16,.042,.009)*strength;
  c+=vec3(.048,.24,.41)*exp(-.26*abs(crossing-207.+ripple))*gold*uDusk;
 }
 gl_FragColor=vec4(mix(c,mix(vec3(.238,.253,.265),vec3(.024,.04,.065),uDusk),smoothstep(88.,205.,length(v-cameraPosition))),1.);
 `)}),85,-1.46,-10)
 // 하늘과 먼 산은 다른 것을 모두 그린 뒤 빈 곳에만 칠한다. 가려질 화소를 두 번 칠하지 않는다.
 sky.renderOrder=90;sea.rotation.x=-pi/2
 let silhouettes=group(scene),ridge=group(scene),mountains=[]
 for(let layer=0;layer<3;layer++){
 let g=new T.BufferGeometry(),vs=[],idx=[],R=295-layer*40
 for(let i=0;i<=360;i++){
 let a=i*pi/180,h=R*(.064+.018*Math.sin(5*a+layer)+.021*Math.sin(11*a+layer*2)+.005*Math.cos(31*a)+rand()*.005-.015*layer)
 for(let y of [-48,h])vs.push(R*Math.cos(a),y,R*Math.sin(a))
 let k=i*2;if(i)idx.push(k-2,k-1,k,k-1,k+1,k)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setIndex(idx)
 let range=new T.MeshBasicMaterial({color:[0x9a9592,0x7e7a78,0x535b62][layer],side:T.DoubleSide,fog:false,depthWrite:false})
 range.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n gl_Position.z=gl_Position.w*.999999;')}
 mountains.push([range,range.color.clone(),new T.Color([0x293c58,0x1b2c44,0x111e2d][layer])])
 mesh(ridge,g,range).renderOrder=91+layer
 }
 const coast=scene.userData.rescueBay?()=>{}:horizon(scene,high)
 for(let j of [0,1]){
 let x=108+j*85,z=78
 for(let b of [-1,1]){
 beam(silhouettes,0x533b36,[x,-4,z+b*5],[x,28,z+b*.5],.91)
 for(let i=1;i<=13;i++)beam(silhouettes,0xc4b3a9,[x,28-.74*i,z+b*.9],[x+b*i*3.15,7,z],.065)
 }flare(silhouettes,x,28.1,z,4)
 }
 box(silhouettes,0x34343a,150,6.2,78,195,1.5,8)
 for(let x=56;x<245;x+=5)box(silhouettes,'lit:ffce84',x,7.25,74,.4,.21,.28)
 batch(silhouettes);packScenery(silhouettes);prune(silhouettes);for(let o of silhouettes.children)o.castShadow=false
 const dust=new T.BufferGeometry(),pts=[]
 for(let i=0;i<600;i++)pts.push(jitter()*56,rand()*15-4,jitter()*56)
 dust.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 let motes=new T.Points(dust,new T.PointsMaterial({size:.025,color:0xffeacd,opacity:.5,transparent:true,depthWrite:false}))
 scene.add(motes)
 let rainGeo=new T.BufferGeometry(),rainPos=new Float32Array((high?1250:550)*6)
 for(let i=0;i<rainPos.length;i+=6){rainPos[i]=jitter()*31;rainPos[i+1]=rand()*17-7;rainPos[i+2]=jitter()*31}
 rainGeo.setAttribute('position',new T.BufferAttribute(rainPos,3))
 const rain=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0xbfe0ef,transparent:true,opacity:.25,depthWrite:false}));rain.frustumCulled=false;scene.add(rain)
 const ember=new T.Color(0xff7d3c),blush=new T.Color(0xffc3b4),clear35=new T.Color(0x948c84),damp35=new T.Color(0x929a9d),haze35=new T.Color(0xb27a5e),night35=new T.Color(0x233652),grey35=new T.Color(0xc9d3d8),ridge35=new T.Color(0x747a7b)
 let prev=0
 return (cam,time,s,title,room,steady,stressed)=>{
 let wet=s.weather==='rain'||s.weather==='storm',storm=s.weather==='storm',mist=s.weather==='mist'||(s.eventUntil>s.tick&&s.eventId===1),outage=!s.grid&&s.eventUntil>s.tick&&s.eventId===0
 // The field set lives 517 m east, beyond the main water plane.
 sea.position.x=s.room?.trip>=0?517:85
 // 실제 거리 구간은 바다가 북쪽 광장 앞에 있고 산길에서는 보이지 않는다.
 const shore=scene.userData.sea35
 if(shore){sea.position.set(shore.x,shore.y,shore.z);sea.visible=shore.on}
 let dt=clamp(time-prev,0,.1);prev=time
 // 실제 거리 길에서는 구름과 비, 노을이 조금씩 짙어진다. 그 길의 빗줄기는 shower35.js가 그린다.
 const soft=room?null:scene.userData.mood35,shower=soft?soft.rain:0,warm=soft?soft.warm:0,veil=soft?lightCycle.veil.value:0
 let dim=room?.6:storm?.49:soft?1-.38*shower:wet?.62:mist?.82:1
 let night=lightCycle.dusk.value
 for(let [m,a,b] of mountains){m.color.copy(a);if(veil)m.color.lerp(ridge35,veil*.9);m.color.lerp(b,night)}
 let lightning=storm&&time%19.7<.16&&!room&&!steady
 sun.intensity=3.15*dim*(1-night*.902)+(lightning?2.4:0)
 skyL.groundColor.set(room?regionalTones.market:s.area==='B'?regionalTones.hall:s.area==='C'?regionalTones.alley:s.area==='E'?regionalTones.expo:regionalTones.harbour).lerp(new T.Color(regionalTones.night),night)
 sun.color.set(0xffce98).lerp(new T.Color(0xe37d49),night*.86)
 skyL.intensity=(outage?1.12:1.68)*(.7+dim*.3)*(1-.54*night)
 skyL.color.set(0xd2e5ff).lerp(new T.Color(0x8dadde),night)
 back.intensity=.45-.31*night
 if(warm){sun.color.lerp(ember,warm*.8);sun.intensity*=1-.12*warm;skyL.color.lerp(blush,warm*.5);back.intensity+=.22*warm*(1-night)}
 // 구름이 덮으면 해는 옅어지고 하늘 전체가 고르게 밝다. 그림자도 흐려진다.
 if(soft){
  sun.intensity*=1-.62*veil;sun.color.lerp(grey35,veil*.85);skyL.intensity*=1+.34*veil;skyL.color.lerp(grey35,veil*.8);sun.shadow.intensity=1-.65*veil
 }
 scene.fog.density=room?.013:mist?.027:storm?.024:wet?.017:.0107
 scene.fog.color.set(mist?0x9fadb0:wet?0x778c96:0x948c84).lerp(new T.Color(mist?0x475d6f:0x233652),night)
 if(soft){scene.fog.density=.0107+.0063*shower;scene.fog.color.copy(clear35).lerp(damp35,veil).lerp(haze35,warm*.75).lerp(night35,night)}
 rain.visible=!soft&&wet&&!room&&!sheltered34(s.harbor23)
 if(rain.visible){
 rain.position.copy(cam.position)
 rain.material.opacity=s.harbor23?.09+.21*lightCycle.wet.value:storm?.35:.21
 const lines=stressed?(high?480:240):rainPos.length/6
 rainGeo.setDrawRange(0,lines*2)
 for(let i=0;i<lines*6;i+=6){
 let y=rainPos[i+1]-dt*(storm?18:12)
 if(y< -7){y+=17;rainPos[i]=jitter()*31;rainPos[i+2]=jitter()*31}
 rainPos[i+1]=y;rainPos[i+4]=y+(storm?.37:.24);rainPos[i+3]=rainPos[i]-.052;rainPos[i+5]=rainPos[i+2]+.013
 }
 rainGeo.attributes.position.needsUpdate=true
 }
 motes.visible=!room&&!wet;silhouettes.visible=!room

 coast(time,room);uniforms.uTime.value=time;sky.position.copy(cam.position);ridge.position.set(cam.position.x,scene.userData.base35||0,cam.position.z)
 motes.position.set(Math.round(cam.position.x/20)*20+Math.sin(time*.56)*4,cam.position.y+Math.sin(time*.5),Math.round(cam.position.z/20)*20+Math.cos(time*.29)*1.4)
 sun.target.position.copy(cam.position);sun.position.copy(cam.position).add(new V((s.harbor23?39*Math.cos(time*.008):42)*lightCycle.west.value,22-night*12-warm*6*(1-night),(s.harbor23?20+14*Math.sin(time*.008):15)*lightCycle.west.value))
 }
}
