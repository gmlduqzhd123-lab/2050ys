import test from 'node:test'
import assert from 'node:assert/strict'
import {Raycaster,Scene,Texture,Vector3} from 'three'
import {textures} from '../src/art.js'
import {buildTown33} from '../src/town33.js'
import {shops34} from '../src/services34.js'
import {route33} from '../src/route33.js'

// No GPU in Node. Skip painting label pixels only. Intersect the same merged
// triangle buffers, local transforms and materials the browser renders.
test('33.6 광장부터 정문까지의 주행로와 서시장 뒤 샛길은 3D 건물을 통과하지 않는다',t=>{
 const old=globalThis.document
 const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>({addColorStop(){}}))})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>{if(old===undefined)delete globalThis.document;else globalThis.document=old})
 const materials='rock stone wall brick rust wood cloth leather roof dirt metal trunk sand road'.split(' ')
 for(const k of materials)textures[k]=new Texture()
 t.after(()=>{for(const k of materials){textures[k].dispose();delete textures[k]}})
 const scene=new Scene()
 for(const _ of buildTown33(scene)){/* build every block */}
 scene.updateMatrixWorld(true)
 const surfaces=[]
 scene.traverse(o=>{if(o.isMesh)surfaces.push(o)})
 assert(surfaces.length>100)
 for(const q of shops34)for(const h of [.42,1.36,1.83]){
  const ray=new Raycaster(new Vector3(q.x-q.side*2,h,q.z),new Vector3(q.side,0,0),0,8.5)
  const wall=ray.intersectObjects(surfaces,false)[0]
  assert(wall&&wall.distance>7&&wall.distance<7.65,q.name+'의 통로와 후면 벽 '+wall?.distance)
 }
 const main=route33.map(p=>[p.x,p.z])
 const side=[[-18,-68],[-18,-84],[-69,-84],[-69,-68]]
 for(const path of [main,side])for(let i=1;i<path.length;i++){
  for(const h of [.42,1.36,1.83])for(const direction of [-1,1]){
   const [x,z]=path[direction>0?i-1:i],[u,v]=path[direction>0?i:i-1]
   const origin=new Vector3(x,h,z),vec=new Vector3(u-x,0,v-z),length=vec.length()
   const ray=new Raycaster(origin,vec.normalize(),0,length)
   const hit=ray.intersectObjects(surfaces,false)[0]
   assert(!hit,'통로와 건물이 겹침 '+hit?.point.toArray().join(', '))
  }
 }
})
