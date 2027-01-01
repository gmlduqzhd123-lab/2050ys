import test from 'node:test'
import assert from 'node:assert/strict'
import {at35,facade35,footprint35,field35,wall35,height35,clearance35,halls35,place35,blocks35} from '../src/street35.js'
import {gardens43,furniture43} from '../src/garden43.js'
import {ferries43,safeFloor43,ground43,rooflines43} from '../src/airspace43.js'
import {jets43} from '../src/waterjets43.js'
import {Scene} from 'three'

test('43.6 여문문화의 거리와 공원은 보도에서 이어지고, 분수와 정자는 통과하되 담장과 구조물은 막힌다',()=>{
 const near=(s,u)=>{const {x,z}=at35(s,u);return clearance35(x,z)}
 for(const q of gardens43){
  for(let s=q.a+.65;s<q.b-.5;s+=.46){
   for(const u of [-39,-40]){
    const {x,z}=at35(s,u)
    assert(field35(x,z)<0,'마당 뒤 담장 '+s)
   }
  }
  for(const s of [q.a-.53,q.b+.6])for(let u=-15;u>-37;u-=.63)assert(near(s,u)<0,'옆 담장 '+s)
 }
 for(const s of [3774.35,3810]){
  let prev=null
  for(let u=-9.6;u>=-28;u-=.08){
   const {x,z}=at35(s,u),y=height35(x,z)
   assert(near(s,u)>.54,s+' / '+u)
   if(prev!==null)assert(Math.abs(y-prev)<.04,'턱')
   prev=y
  }
 }
 for(let u=-18;u>-26;u-=.15)assert(near(3805.2,u)>.6,'정자 가운데')
 for(const [s,u,w,h,t,kind]of furniture43){
  const {x,z}=at35(s,u)
  assert(wall35(x,z,.26,Math.min(1,t-.05)),kind)
 }
 assert.equal(blocks35.filter(v=>v.kind==='garden43').length,furniture43.length)
})
test('43.6 실내 보행 거리와 바깥 시설을 놓는 건물 윤곽을 구분한다',()=>{
 const {box}=halls35.hall
 assert(footprint35(box.x,box.z)<-7)
 assert(facade35(box.x,box.z)>5-1e-6)
 for(const [a,b]of [[0,-8],[14.21,0],[-14.21,0],[4,8],[0,8]]){
  const {x,z}=place35(box,a,b)
  assert(facade35(x,z)<0,a+' / '+b)
  assert(wall35(x,z,.36))
 }
})
test('43.6 바닥 분수의 1회 준비, 원거리 정지, 동작 줄이기, 재진입과 버퍼 재사용',()=>{
 const scene=new Scene(),update=jets43(scene)
 update(2500,1,false,false);assert.equal(scene.children.length,0)
 update(3772,2,false,false)
 const obj=scene.children[0],v=obj.geometry.attributes.position,data=v.array
 assert(data.every(Number.isFinite));assert(obj.visible)
 update(3775,12,true,true);const n=v.version
 update(3775,14,true,true);assert.equal(v.version,n)
 update(3814,15,false,true);assert(!obj.visible)
 update(3775,16,false,true);assert(obj.visible);assert.equal(n+1,v.version)
 assert.equal(v.array,data);assert.equal(scene.children.length,1)
 obj.material.dispose();obj.geometry.dispose()
})
test('43.6 두 층 터미널과 안테나, 잔교와 세 여객선의 안전 비행 고도를 확보한다',()=>{
 const q=rooflines43()[144]
 assert.equal(q.floors,2);assert(q.top>q.floor+12.4)
 assert(safeFloor43(q.box.x,q.box.z)>q.top)
 for(const {p,v} of ferries43){
  assert(safeFloor43(v.x,v.z)>16)
  assert(safeFloor43(p.x,p.z)>5)
 }
 for(let z=-1090;z<=-890;z+=2)assert(Math.abs(ground43(-2640,z)-ground43(-2640,z+2))<2)
})
