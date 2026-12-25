import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {fuse,weldMap} from '../src/fuse.js'

globalThis.document??={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){}})),set:(o,k,v)=>(o[k]=v,true)})})}
const {tree}=await import('../src/world.js'),{group,sleepHidden,sow,rand}=await import('../src/art.js')
const seat=(x,y,z,a,s=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(a,a*2,a/3)),new T.Vector3(s,1.4,.7))
test('묶은 덩어리는 점을 줄여도 세모마다 위치, 방향, 무늬 좌표가 예전과 같다',()=>{
 const loose=new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(),new T.Vector3(1,1,0),new T.Vector3(2,0,1)]),8,.1,4).toNonIndexed()
 const parts=[[new T.BoxGeometry(1,2,3),seat(1,2,3,.4)],[loose,seat(-3,.2,9,1.3,2)],[new T.IcosahedronGeometry(1,1),seat(0,5,-2,2.1)],[loose,seat(4,4,4,.1)]]
 const made=fuse(parts.map(([geo,matrix],i)=>({geo,matrix,color:[i/4,.5,1],atlas:i})))
 const old=mergeGeometries(parts.map(([g,m])=>(g.index?g.toNonIndexed():g.clone()).applyMatrix4(m)))
 assert.equal(made.index.count,old.attributes.position.count);assert(made.attributes.position.count<old.attributes.position.count*.7)
 for(const k of ['position','normal','uv']){
  const a=made.attributes[k],b=old.attributes[k];let far=0
  for(let i=0;i<made.index.count;i++)for(let j=0;j<a.itemSize;j++)far=Math.max(far,Math.abs(a.getComponent(made.index.getX(i),j)-b.getComponent(i,j)))
  assert(far<1e-6,k+' 차이 '+far)
 }
 // 색과 무늬 번호는 조각마다 다르므로 서로 다른 조각의 점을 합치지 않는다.
 let at=0;for(const [i,[g]] of parts.entries()){const n=g.index?g.index.count:g.attributes.position.count;for(let j=at;j<at+n;j+=7){const p=made.index.getX(j);assert.equal(made.attributes.atlasIndex.getX(p),i);assert.equal(made.attributes.color.getX(p),i/4)}at+=n}
})
test('무늬 좌표나 방향이 다른 점은 자리가 같아도 합치지 않는다',()=>{
 const g=new T.BoxGeometry(1,1,1).toNonIndexed(),{index,first}=weldMap(g)
 assert.equal(index.length,36);assert.equal(first.length,24)
})
test('거리의 나무는 짓는 순서와 상관없이 늘 같은 모양이다',()=>{
 const shape=()=>{const g=group(null);tree(g,4,-7,5.5);let s='';g.traverse(o=>{if(o.isMesh)s+=o.position.toArray().concat(o.rotation.x,o.rotation.y).map(v=>v.toFixed(5))+'/'});return s}
 const a=shape();rand();rand();tree(group(null),1,1);assert.equal(shape(),a)
 const before=sow(7,()=>[rand(),rand()]);rand();assert.deepEqual(sow(7,()=>[rand(),rand()]),before);assert.notDeepEqual(sow(8,()=>[rand(),rand()]),before)
})
test('숨은 묶음은 계산을 쉬었다가 다시 보일 때 제자리에 놓인다',()=>{
 const root=new T.Group(),g=sleepHidden(new T.Group()),leaf=new T.Object3D();root.add(g);g.add(leaf);leaf.position.x=1
 root.updateMatrixWorld();assert.equal(leaf.matrixWorld.elements[12],1)
 g.visible=false;root.position.x=5;leaf.position.x=2;root.updateMatrixWorld();assert.equal(leaf.matrixWorld.elements[12],1)
 g.visible=true;root.updateMatrixWorld();assert.equal(leaf.matrixWorld.elements[12],7)
})
