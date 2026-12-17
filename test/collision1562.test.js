import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,CylinderGeometry,Group,Mesh,Vector3} from 'three'
import {setup,alignClue} from '../src/journey.js'
import {lamps,move,approach,blocked,recoverFooting,turtleZ,targets} from '../src/rules.js'
import {bodyClearance,registerScenery,resetGeometry,clearStep,canStand,cameraLimit} from '../src/clearance.js'

test('등불은 첫 프레임부터 막히고 앞에서 계속 달려도 바로 사진 대조 가능',()=>{
 for(const k of ['A','D','F'])for(const crouch of [true,false]){
  const s=setup('normal',1,k)
  Object.assign(s,{crouch,x:lamps[k].x,z:targets[k].z+4})
  for(let i=0;i<220;i++)move(s,0,crouch?-.035:-4.3/30,0)
  assert.ok(!blocked(s.x,s.z)&&s.z-lamps[k].z>=.85&&s.z-lamps[k].z<1.01,k)
  assert.ok(approach(s,k).aim&&alignClue(s,k))
  const z=s.z
  move(s,0,-3,0)
  assert.equal(s.z,z)
  move(s,0,.15,0)
  assert.ok(s.z>z)
 }
})

test('거북선 양쪽 노와 등불의 측면은 달리기와 큰 변위도 막고 옆으로 빠져나온다',()=>{
 const s=setup()
 for(const sign of [-1,1]){
  Object.assign(s,{x:1.19,z:turtleZ+sign*6})
  move(s,0,-sign*13,0)
  assert.ok(sign*(s.z-turtleZ)>=5&&sign*(s.z-turtleZ)<5.2)
 }
 Object.assign(s,{x:-2,z:lamps.A.z})
 move(s,4,0,0)
 assert.ok(s.x<=-.83&&s.x> -1.02)
 for(let i=0;i<12;i++)move(s,.1,.1,0)
 assert.ok(s.z>.6&&!blocked(s.x,s.z))
})

test('이전 버전에서 구조물 안에 저장한 위치만 이동 경로와 함께 보정',()=>{
 const s=setup()
 s.z=.25
 s.trail=[{x:s.x,z:s.z}]
 assert.ok(blocked(s.x,s.z))
 assert.equal(recoverFooting(s),true)
 assert.ok(!blocked(s.x,s.z)&&s.z<.6&&alignClue(s,'A'))
 assert.deepEqual(s.trail,[])
 const z=s.z
 assert.equal(recoverFooting(s),false)
 assert.equal(s.z,z)
})

test('회전과 크기가 적용된 노는 실제 위치만 막고 카메라가 관통하지 않는다',t=>{
 resetGeometry();t.after(resetGeometry)
 const g=new Group(),a=new Vector3(.28,2.45,-2.6),b=new Vector3(1.18,1.02,-1.62)
 const v=b.clone().sub(a),o=new Mesh(new CylinderGeometry(1,1,1,6))
 o.quaternion.setFromUnitVectors(new Vector3(0,1,0),v.clone().normalize())
 o.scale.set(.048,v.length(),.048)
 o.position.copy(a).lerp(b,.5)
 g.add(o);registerScenery(g)
 assert.ok(bodyClearance(null,b.x,b.z,0)>0)
 assert.equal(bodyClearance(null,0,lamps.A.z,0),0)
 assert.equal(bodyClearance(null,1.19,-.4,0),0)
 assert.ok(cameraLimit(null,{x:.73,y:1.73,z:0},{x:.73,y:1.73,z:-3})<.75)
})

test('머리 아래 보급함과 얇은 난간, 회전된 벽은 막되 낮은 턱과 도로는 통과',t=>{
 resetGeometry();t.after(resetGeometry)
 const g=new Group(),s=setup()
 function add(x,y,w,h,d){
  const o=new Mesh(new BoxGeometry(w,h,d))
  o.position.set(x,y,7);g.add(o);return o
 }
 add(0,.36,1.27,.71,.74)
 add(3,.96,2,.08,.08)
 add(-3,.1,1.6,.2,.7)
 add(6,1.05,1,1,1).userData.walkSurface=true
 const panel=add(-6,.5,2,1,.08)
 panel.rotation.y=Math.PI/4;panel.scale.set(2,1.5,.8)
 registerScenery(g)
 for(const crouch of [false,true]){
  s.crouch=crouch
  for(const x of [0,3])assert.equal(clearStep(s,x,7,0),false)
  for(const x of [-3,6])assert.equal(clearStep(s,x,7,0),true)
  assert.equal(clearStep(s,-4.8,5.8,0),false)
  assert.equal(clearStep(s,-4.8,7,0),true)
 }
 move(s,0,-7,0)
 assert.ok(s.z>=7.76&&s.z<8)
 assert.equal(cameraLimit(null,{x:0,y:1.55,z:9},{x:0,y:1.55,z:5}),1)
})

test('낮은 천장에서는 일어서지 못하고 밖으로 나가면 다시 설 수 있다',t=>{
 resetGeometry();t.after(resetGeometry)
 const roof=new Mesh(new BoxGeometry(2,.45,1))
 roof.position.set(0,1.94,6)
 registerScenery(roof)
 const s=Object.assign(setup(),{z:6,crouch:true})
 assert.equal(canStand(s),false)
 assert.equal(clearStep(s,0,6.1,0),true)
 move(s,0,1.4,0)
 assert.equal(canStand(s),true)
})

test('감염자의 경로 제한 예외로도 광장 보급함을 통과할 수 없다',t=>{
 resetGeometry();t.after(resetGeometry)
 const chest=new Mesh(new BoxGeometry(1.27,.71,.74))
 chest.position.set(-7,.36,8)
 registerScenery(chest)
 const e={x:-7,y:0,z:10,room:'A',area:'A'}
 move(e,0,-5,0,true)
 assert.ok(e.z>8.67&&e.z<8.87)
})
