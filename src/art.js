import {makeSurfaces,packScenery} from './batching.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {sites,roads,center,ids,targets,obstructions,clamp} from './rules.js'
export {T}
export const V=T.Vector3,pi=Math.PI
let n=113122
export const rand=()=>((n=16807*n%2147483647)/2147483647),jitter=()=>rand()-.5
export const textures={}
const common=new Map(),geos=new Map()
export async function loadTextures(quality,progress){
 let loader=new T.TextureLoader(),files=['sky','face',...'rock stone wall brick rust wood cloth leather roof dirt metal trunk sand road'.split(' ').flatMap(x=>[x,x+'N'])]
 let count=0
 await Promise.all(files.map(async name=>{
  let t=await loader.loadAsync(window.files?.[name]||'assets/'+name+'.webp')
  if(!name.endsWith('N'))t.colorSpace=T.SRGBColorSpace
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=quality?4:2;textures[name]=t
  progress(++count/files.length)
 }))
 makeSurfaces(textures,quality)
}
export function mat(c){
 if(c?.isMaterial)return c
 if(!common.has(c)){
 let [k,tint,rough]=typeof c==='string'?c.split(':'):['',null],m
 if(k==='lit')m=new T.MeshBasicMaterial({color:'#'+tint})
 else if(k){m=new T.MeshStandardMaterial({map:textures[k],normalMap:textures[k+'N'],color:'#'+(tint||'ffffff'),roughness:+rough||.83})
 m.normalScale.setScalar(k==='cloth'?.36:.75)}
 else m=new T.MeshStandardMaterial({color:c})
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
let labels=new Map()
export function label(p,text,x,y,z,w,h,bg='#202e32',ink='#fff2cd',angle=0){
 let key=[text,bg,ink].join('/')
 if(!labels.has(key)){
 let tex=canvas(640,128,g=>{
 g.fillStyle=bg;g.fillRect(0,0,640,128);g.strokeStyle=ink;g.lineWidth=2;g.strokeRect(6,6,628,116)
 g.font='900 79px "Malgun Gothic",sans-serif';g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.fillText(text,320,64,585)
 for(let i=0;i<1550;i++){g.fillStyle='rgba(20,18,16,'+rand()*.48+')';g.fillRect(rand()*640,rand()*128,rand()*12,rand()*4)}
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
 let m=new T.Sprite(new T.SpriteMaterial({map:lightTexture,color,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 m.position.set(x,y,z);m.scale.setScalar(w);p.add(m);return m
}
let black
export function shadow(p,x,y,z,w,d){
 smokeTexture??=gradient(false)
 black??=new T.MeshBasicMaterial({map:smokeTexture,transparent:true,depthWrite:false})
 let o=mesh(p,new T.PlaneGeometry(w,d),black,x,y,z);o.rotation.x=-pi/2;return o
}
const colorMats=new Map()
export function batch(p,moving=false){
 // One draw per surface and chunk. Preserve local transforms of moving joints.
 p.updateWorldMatrix(true,true)
 let inverse=p.matrixWorld.clone().invert(),batches=new Map(),discard=[]
 p.traverse(o=>{
 if(!o.isMesh||o.userData.keep)return
 let m=o.material
 let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
 g.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld))
 if(!m.map&&!m.transparent&&m.isMeshStandardMaterial&&!m.emissiveMap&&m.emissive.getHex()===0){
 let col=new Float32Array(g.attributes.position.count*3)
 for(let i=0;i<col.length;i+=3)m.color.toArray(col,i)
 g.setAttribute('color',new T.BufferAttribute(col,3))
 if(!colorMats.has('plain'))colorMats.set('plain',new T.MeshStandardMaterial({vertexColors:true}))
 m=colorMats.get('plain')
 }
 if(!batches.has(m))batches.set(m,[])
 batches.get(m).push(g);discard.push(o)
 })
 for(let o of discard)o.removeFromParent()
 for(let [m,gs] of batches){
 let g=gs.length===1?gs[0]:mergeGeometries(gs),o=mesh(p,g,m)
 if(!m.transparent&&!m.isMeshBasicMaterial){o.castShadow=true;o.receiveShadow=true}
 }
}
export function prune(p){
 for(let c of p.children.slice())if(c.isGroup){prune(c);if(c.children.length===0)p.remove(c)}
}
export function skySea(scene,high){
 scene.background=new T.Color('#9c938b'); scene.fog=new T.FogExp2(0x989994,.0102)
 let sun=new T.DirectionalLight(0xffce98,3.25);sun.position.set(39,22,15)
 sun.castShadow=high;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-29,right:29,bottom:-29,top:29,near:.5,far:115})
 sun.shadow.normalBias=.028;sun.shadow.bias=-.00032;scene.add(sun,sun.target)
 let skyL=new T.HemisphereLight(0xd2e5ff,0xad9b8f,1.75);scene.add(skyL)
 let back=new T.DirectionalLight(0xffe3d0,.45);back.position.set(-15,7,-22);scene.add(back)
 const uniforms={uSky:{value:textures.sky},uTime:{value:0}}
 const commonGL='uniform sampler2D uSky;uniform float uTime;varying vec3 v;vec3 sky(vec3 dir){vec3 p=normalize(dir); float u=atan(p.z,p.x)*.15915494+.554;float v=.5+asin(clamp(p.y,-1.,1.))*.31831;vec3 raw=texture2D(uSky,vec2(u,v)).rgb;float d=length(p-normalize(vec3(.94,.137,.34)));raw=pow(raw,vec3(1.2))*vec3(.84,.78,.82); raw+=vec3(1.,.5,.15)*(.65*exp(-4.*d)+3.*exp(-17.*d)+5.*(1.-smoothstep(.021,.024,d)));return mix(vec3(.44,.404,.377),raw,smoothstep(-.08,.07,p.y));}'
 const vs='varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}'
 const frag=end=>commonGL+'\n'+end+'\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
 let sky=mesh(scene,new T.SphereGeometry(460,48,30),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms,vertexShader:vs,fragmentShader:frag('void main(){gl_FragColor=vec4(sky(v-cameraPosition),1.);')}))
 let sea=mesh(scene,new T.PlaneGeometry(850,820),new T.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:frag('void main(){vec3 p=normalize(v-cameraPosition);vec2 f=v.xz;float t=uTime;float a=sin(f.y*7.+sin(f.x*3.+t)+t)*.3+sin(f.x*6.+sin(f.y*5.+t)*1.8+t*.77)*.6+sin(f.x*21.+f.y*4.+t*2.)*.39;vec3 q=normalize(vec3(p.x,-p.y+a*.079,p.z+a*.042));vec3 c=mix(vec3(.026,.067,.083),sky(q),.16+.66*pow(1.+p.y,6.)) + max(0.,a)*.028 + vec3(.3,.45,.44)*smoothstep(1.08,1.28,a)*(.22+.44*sin(t+f.x*.72));gl_FragColor=vec4(mix(c,vec3(.415,.39,.34),smoothstep(74.,205.,length(v-cameraPosition))),1.);')}),85,-1.46,-10)
 sea.rotation.x=-pi/2
 let silhouettes=group(scene),ridge=group(scene)
 for(let layer=0;layer<3;layer++){
 let g=new T.BufferGeometry(),vs=[],idx=[],R=295-layer*40
 for(let i=0;i<=360;i++){
 let a=i*pi/180,h=R*(.064+.018*Math.sin(5*a+layer)+.021*Math.sin(11*a+layer*2)+.005*Math.cos(31*a)+rand()*.005-.015*layer)
 for(let y of [-48,h])vs.push(R*Math.cos(a),y,R*Math.sin(a))
 let k=i*2;if(i)idx.push(k-2,k-1,k,k-1,k+1,k)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setIndex(idx)
 mesh(ridge,g,new T.MeshBasicMaterial({color:[0x9a9592,0x7e7a78,0x535b62][layer],side:T.DoubleSide,fog:false}))
 }
 for(let i=0;i<(high?105:78);i++){
 let x=jitter()*440+105,z=i%2?109+rand()*22:-167-rand()*39,h=rand()**2*29+4
 box(silhouettes,'wall:8a8680',x,h/2-2,z,8,h,9,0,6)
 for(let y=1;y<h-3;y+=2.6)for(let u=-2;u<=2;u+=2){
 let window=mesh(silhouettes,new T.PlaneGeometry(1.15,1.08),rand()<.23?'lit:ffc486':0x384246,x+u,y,z+(i%2?-4.52:4.52))
 if(i%2)window.rotation.y=pi
 }
 }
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
 let prev=0
 return (cam,time,s,title,room)=>{
 let wet=s.weather==='rain'||s.weather==='storm',storm=s.weather==='storm',mist=s.weather==='mist'||(s.eventUntil>s.tick&&s.eventId===1),outage=s.eventUntil>s.tick&&s.eventId===0
 let dt=clamp(time-prev,0,.1);prev=time
 let dim=room?.6:storm?.49:wet?.62:mist?.82:1
 let lightning=storm&&time%19.7<.16
 sun.intensity=3.15*dim+(lightning?3:0);skyL.intensity=(outage?.82:1.51)*(.7+dim*.3)
 scene.fog.density=room?.013:mist?.019:wet?.016:.0118
 scene.fog.color.set(mist?0x9fadb0:wet?0x778c96:0x948c84)
 rain.visible=wet&&!room
 if(rain.visible){
 rain.position.copy(cam.position)
 rain.material.opacity=storm?.35:.21
 for(let i=0;i<rainPos.length;i+=6){
 let y=rainPos[i+1]-dt*(storm?18:12)
 if(y< -7){y+=17;rainPos[i]=jitter()*31;rainPos[i+2]=jitter()*31}
 rainPos[i+1]=y;rainPos[i+4]=y+(storm?.37:.24);rainPos[i+3]=rainPos[i]-.052;rainPos[i+5]=rainPos[i+2]+.013
 }
 rainGeo.attributes.position.needsUpdate=true
 }
 motes.visible=!room&&!wet;silhouettes.visible=!room

 uniforms.uTime.value=time;sky.position.copy(cam.position);ridge.position.set(cam.position.x,0,cam.position.z)
 motes.position.set(Math.round(cam.position.x/20)*20+Math.sin(time*.56)*4,cam.position.y+Math.sin(time*.5),Math.round(cam.position.z/20)*20+Math.cos(time*.29)*1.4)
 sun.target.position.copy(cam.position);sun.position.copy(cam.position).add(new V(42,22,15))
 }
}

