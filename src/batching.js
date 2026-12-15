import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
// One padded, repeatable PBR atlas for rigid scenery and one for people.
// Store UV derivatives before wrapping, so repeated tiling doesn't blur the seams.
let textile,paint,marks,textures,signs,signCount=0,tiles=new Map(),next=0
const slots='rock stone wall brick rust wood cloth leather roof dirt metal trunk sand road face'.split(' ')
function sheet(size){
 let bitmap=document.createElement('canvas');bitmap.width=bitmap.height=size
 let t=new T.CanvasTexture(bitmap);t.colorSpace=T.SRGBColorSpace;t.anisotropy=2
 return t
}
export function makeSurfaces(t,high){
 textures=t
 const side=high?768:512
 let diffuse=sheet(side*4),normal=sheet(side*4)
 normal.colorSpace=T.NoColorSpace
 for(let [i,k] of slots.entries()){
 for(let [atlas,src] of [[diffuse,t[k]],[normal,t[k+'N']]]){
 const g=atlas.image.getContext('2d'),x=i%4*side,y=Math.floor(i/4)*side
 if(!src){g.fillStyle='rgb(128,128,255)';g.fillRect(x,y,side,side);continue}
 let a=src.image
 g.drawImage(a,x-1,y-1,side+2,side+2)
 }}
 signs=sheet(2048)
 marks=new T.MeshStandardMaterial({map:signs,roughness:.74,emissiveMap:signs,emissive:0x756951})
 let m=new T.MeshStandardMaterial({map:diffuse,normalMap:normal,vertexColors:true,roughness:.78})
 m.onBeforeCompile=shader=>{
 shader.vertexShader='attribute float atlasIndex;varying float texId;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntexId=atlasIndex;')
 let sample='textureGrad(map,sheetUV,du,dv)'
 shader.fragmentShader='varying float texId;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
 float tile=max(0.,floor(texId+.5));
 vec2 sheetUV=(vec2(mod(tile,4.),3.-floor(tile/4.))+.009+.982*fract(vMapUv))*.25;
 vec2 du=dFdx(vMapUv)*.245; vec2 dv=dFdy(vMapUv)*.245;
 if(texId>-.5){ vec3 dye=`+sample+`.rgb;
 diffuseColor.rgb*=dye*(tile==6.?1.34:1.0); }
 `).replace('#include <normal_fragment_maps>',`
 if(texId>-.5){ vec3 n=textureGrad(normalMap,sheetUV,du,dv).rgb*2.-1.;
 n.xy*=tile==6.?.34:.58;normal=normalize(tbn*normalize(n));}
 `).replace('#include <opaque_fragment>',`
 if(texId < -1.5) outgoingLight=diffuseColor.rgb*2.;
 #include <opaque_fragment>`)
 }
 paint=m;textile=m.clone();textile.onBeforeCompile=m.onBeforeCompile
 textile.roughness=.71;textile.side=T.DoubleSide
}
function addSign(g,map){
 if(!tiles.has(map)){
 const cell=next++,x=cell%5*400,y=Math.floor(cell/5)*80
 signs.image.getContext('2d').drawImage(map.image,x,y,400,80)
 tiles.set(map,[x,y]);signs.needsUpdate=true
 }
 let [x,y]=tiles.get(map),u=g.attributes.uv
 for(let i=0;i<u.count;i++)u.setXY(i,(x+2+u.getX(i)*396)/2048,1-(y+78-u.getY(i)*76)/2048)
}
function coat(g,m){
 let id=m.isMeshBasicMaterial?-2:-1
 if(m.map)id=slots.findIndex(k=>textures[k]===m.map)
 let n=g.attributes.position.count,colors=g.attributes.color
 if(!colors){let a=new Float32Array(n*3)
 for(let i=0;i<a.length;i+=3)m.color.toArray(a,i)
 g.setAttribute('color',new T.BufferAttribute(a,3))}
 g.setAttribute('atlasIndex',new T.BufferAttribute(new Float32Array(n).fill(id),1))
 return g
}
export function packScenery(root){
 let bins=[[],[]],remove=[]
 root.updateWorldMatrix(true,true)
 const inv=root.matrixWorld.clone().invert()
 root.traverse(o=>{
 if(!o.isMesh||o.userData.keep)return
 let m=o.material,sign=m.map?.isCanvasTexture&&m.emissiveMap===m.map
 if(m.transparent||m.alphaTest||m.userData.wet||(!sign&&m.map&&!slots.some(k=>textures[k]===m.map)))return
 let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
 g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))
 if(sign)addSign(g,m.map);else coat(g,m)
 bins[+!!sign].push(g);remove.push(o)
 })
 remove.forEach(o=>o.removeFromParent())
 bins.forEach((gs,i)=>{
 if(!gs.length)return
 let o=new T.Mesh(mergeGeometries(gs),i?marks:paint)
 o.castShadow=!i;o.receiveShadow=true;root.add(o)
 })
}
// Bake each joint's local meshes into skinned vertices once. Facial and hair joints
// keep their own transforms, independent of the body pose and the pack.
export function bindActor(root,jaw){
 let bones=[jaw],gs=[],remove=[]
 root.updateMatrixWorld(true)
 root.traverse(o=>{
 if(!o.isMesh||o.material.transparent)return
 let m=o.material
 if(m.map&&!slots.some(k=>textures[k]===m.map))return
 let bone=o.parent
 if(!bones.includes(bone))bones.push(bone)
 let b=bones.indexOf(bone),g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
 g.applyMatrix4(o.matrixWorld);coat(g,m)
 let n=g.attributes.position.count,indices=new Uint16Array(n*4),weights=new Uint8Array(n*4)
 let p=g.attributes.position
 for(let i=0;i<n;i++){
 indices[4*i]=b;weights[4*i]=255
 if(m.map===textures.face&&p.getZ(i)<-.04){
 let f=1-T.MathUtils.smoothstep(p.getY(i),1.482,1.507)
 let w=Math.round(f*255);indices[4*i+1]=0;weights[4*i+1]=w;weights[4*i]=255-w
 }
 }
 g.setAttribute('skinIndex',new T.BufferAttribute(indices,4))
 g.setAttribute('skinWeight',new T.BufferAttribute(weights,4,true))
 gs.push(g);remove.push(o)
 })
 remove.forEach(o=>o.removeFromParent())
 let skin=new T.SkinnedMesh(mergeGeometries(gs),textile)
 root.add(skin);skin.bind(new T.Skeleton(bones));skin.castShadow=true;skin.receiveShadow=true;skin.frustumCulled=false
 return skin
}
export function farModel(chunk){
 let group=new T.Group(),parts=[]
 chunk.updateWorldMatrix(true,true)
 for(let o of chunk.children){
 if(!o.isMesh||o.material.transparent||o.material===marks||o.material.alphaTest)continue
 let g=o.geometry,p=g.attributes.position,col=g.attributes.color,a=[],c=[]
 if(g.index)continue
 for(let i=0;i<p.count;i+=3){
 let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
 let ux=p.getX(i+1)-x,uy=p.getY(i+1)-y,uz=p.getZ(i+1)-z,vx=p.getX(i+2)-x,vy=p.getY(i+2)-y,vz=p.getZ(i+2)-z
 if((uy*vz-uz*vy)**2+(uz*vx-ux*vz)**2+(ux*vy-uy*vx)**2<.015)continue
 let scale=g.attributes.atlasIndex?.getX(i)>=0?.35:.86
 for(let j=i;j<i+3;j++){
 a.push(p.getX(j),p.getY(j),p.getZ(j))
 if(col)c.push(col.getX(j)*scale,col.getY(j)*scale,col.getZ(j)*scale)
 else c.push(.12,.12,.11)
 }
 }
 if(!a.length)continue
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(a,3));geo.setAttribute('color',new T.Float32BufferAttribute(c,3));parts.push(geo)
 }
 if(parts.length)group.add(new T.Mesh(mergeGeometries(parts),new T.MeshBasicMaterial({vertexColors:true})))
 group.position.copy(chunk.position)
 return group
}
