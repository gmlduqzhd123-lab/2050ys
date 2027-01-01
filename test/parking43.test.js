import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import {silhouette43} from '../src/parking43.js'

test('43.6 주차 모형은 상위 변환을 빼고 보이는 부분만 합치며, 근거리의 원본은 그대로 둔다',()=>{
 const scene=new T.Scene(),root=new T.Group(),g=new T.Group()
 scene.position.set(100,7,8);scene.add(root);root.add(g)
 root.position.set(-1037,11,-750);root.rotation.y=.94;g.position.set(2,.5,3)
 const body=new T.Mesh(new T.BoxGeometry(6,1,2),new T.MeshStandardMaterial({color:0x3366ee}))
 const glass=new T.Mesh(body.geometry,new T.MeshStandardMaterial({transparent:true,color:0x3188e9,opacity:.5}))
 const pilot=new T.Mesh(body.geometry,body.material),trim=body.clone()
 pilot.position.y=74;pilot.visible=false;glass.position.y=1;trim.position.set(-1,1,2)
 g.add(body,pilot,glass,trim);root.visible=false
 const far=silhouette43(root)
 assert.equal(root.visible,false)
 assert.equal(g.children.length,4)
 assert.equal(pilot.visible,false)
 const geo=far.geometry
 assert.equal(geo.index.count,body.geometry.index.count*3)
 assert.deepEqual(geo.attributes.color.array.slice(0,3),Float32Array.from(body.material.color.toArray()))
 assert(geo.attributes.position.array.every(Number.isFinite))
 geo.computeBoundingBox()
 assert(geo.boundingBox.min.distanceTo(new T.Vector3(-2,0,2))<1e-4)
 assert(geo.boundingBox.max.distanceTo(new T.Vector3(5,2,6))<1e-4)
 assert.equal(geo.getAttribute('uv'),undefined)
 assert.equal(body.geometry.hasAttribute('uv'),true)
 assert(far.clone().geometry===geo)
})

test('43.6 원경에서 겹친 타이어의 점은 합치되 원래 반경과 근거리의 법선·도장은 유지한다',()=>{
 const bike=new T.Group()
 const tire=new T.Mesh(new T.TorusGeometry(.27,.064,9,32),new T.MeshLambertMaterial({color:0x202122}))
 tire.position.set(0,.334,-.805)
 tire.rotation.y=Math.PI/2
 bike.add(tire)
 const p=tire.geometry.attributes.position.array.slice(),r=tire.geometry.index.array.slice()
 const near=silhouette43(bike).geometry,far=silhouette43(bike,.084).geometry
 assert(far.index.count>36&&far.index.count<near.index.count*.8)
 assert.equal(far.index.count%3,0)
 for(let j=0;j<far.index.count;j+=3){
  const point=n=>new T.Vector3().fromBufferAttribute(far.attributes.position,far.index.getX(j+n))
  const a=point(0),b=point(1),c=point(2)
  assert(!a.equals(b)&&!b.equals(c)&&!c.equals(a))
 }
 for(const g of [near,far])g.computeBoundingBox()
 for(const edge of ['min','max'])assert(near.boundingBox[edge].distanceTo(far.boundingBox[edge])<.084)
 assert.deepEqual(far.attributes.normal.array,near.attributes.normal.array)
 assert.deepEqual(far.attributes.color.array,near.attributes.color.array)
 assert.deepEqual(tire.geometry.attributes.position.array,p)
 assert.deepEqual(tire.geometry.index.array,r)
})
