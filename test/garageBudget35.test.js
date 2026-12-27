import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {parkedParts35,pristine35} from '../src/models35.js'

test('근거리 정차 모형은 원래 재질, 그림자, 유리 순서와 부품의 위치를 보존한다',()=>{
 const body=new T.Group(),paint=new T.MeshStandardMaterial({color:0xa09080}),glass=new T.MeshStandardMaterial({transparent:true,opacity:.6})
 const box=new T.BoxGeometry(1,2,3)
 for(let i=0;i<8;i++){
  const o=new T.Mesh(box,i>=6?glass:paint)
  o.castShadow=i!==4;o.receiveShadow=i!==5
  o.position.set(i*2.2,-i*.33,Math.sin(i));o.rotation.y=i*.7;o.updateMatrix()
  o.matrixAutoUpdate=false
  body.add(o)
 }
 const merged=parkedParts35(body)
 assert.equal(body.children.length,8);assert.equal(merged.children.length,5)
 const [a,b,c,d,e]=merged.children
 assert.equal(a.geometry.index.count,box.index.count*4)
 assert.equal(a.material,paint);assert(a.castShadow&&a.receiveShadow)
 assert(!b.castShadow&&b.receiveShadow);assert(c.castShadow&&!c.receiveShadow)
 assert.equal(d.material,glass);assert.equal(e.material,glass)
 assert(d.matrix.equals(body.children[6].matrix));assert(e.matrix.equals(body.children[7].matrix))
 const bounds=o=>new T.Box3().setFromObject(o,true)
 const u=bounds(body),v=bounds(merged)
 assert(u.min.distanceTo(v.min)<1e-5&&u.max.distanceTo(v.max)<1e-5)
})

test('비, 바퀴 각도, 연료나 적재량이 달라지면 근거리 차량은 원래 관절을 쓴다',()=>{
 const v={v:0,hp:100,fuel:100,spin:0,steer:0,tilt:0}
 assert(pristine35(v,false));assert(!pristine35(v,true))
 for(const key of ['v','hp','fuel','spin','steer','tilt','loaded24','cargo','brake','siren35','glass','damage25'])
  assert(!pristine35({...v,[key]:.5},false),key)
})
