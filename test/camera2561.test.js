import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Mesh,MeshBasicMaterial,Vector3} from 'three'
import {cameraInput,bodyDistance,roomFov,clearPlayerView} from '../src/camera23.js'

test('전신 구도에서 머리와 양발이 화면 안에 들어오고 가까이 보기도 유지된다',()=>{
 for(const neutral of [3.22,3.55,3.85]){
  assert.equal(bodyDistance(.8,neutral),.8)
  assert.equal(bodyDistance(6,neutral),6)
  assert.equal(bodyDistance(2.5,neutral),neutral)
  let prev=0
  for(let step=8;step<=60;step++){
   const next=bodyDistance(step/10,neutral)
   assert(next>prev);prev=next
  }
 }
 // Project a running stride behind the neutral pivot with the narrow landscape lens.
 const lens=2*Math.tan(52*Math.PI/360),depth=bodyDistance(2.5)-.34
 assert(.5+1.14/(lens*depth)<.94)
 assert(.5-(1.85-1.14)/(lens*depth)>.1)
 assert.equal(roomFov(52,3.2,3.2),52)
 assert(roomFov(52,3.2,2.7)>52)
 assert.equal(roomFov(52,3.2,.2),76)
})

test('두 손가락을 벌리고 모으기, 한계에서 되돌리기, 터치 취소 및 설정 복원',t=>{
 const prev=globalThis.window
 globalThis.window=new EventTarget()
 t.after(()=>{if(prev===undefined)delete globalThis.window;else globalThis.window=prev})
 const ui={},opts={distance23:2.5},saved=[]
 const input=cameraInput(new EventTarget(),ui,opts,()=>true,()=>saved.push(opts.distance23))
 const point=(pointerId,clientX)=>({pointerId,pointerType:'touch',clientX,clientY:60,button:0})
 assert.equal(input.down(point(1,90)),false)
 assert.equal(input.down(point(2,190)),true)
 assert.equal(input.move(point(2,290)),true)
 assert.equal(ui.distance23,1.25)
 input.move(point(2,590));assert.equal(ui.distance23,.8)
 input.move(point(2,190));assert.equal(ui.distance23,2.5)
 input.move(point(2,100));assert.equal(ui.distance23,6)
 input.move(point(2,140));assert.equal(ui.distance23,5)
 input.down(point(3,370));input.move(point(3,440))
 assert.equal(ui.distance23,5)
 input.up(point(2,140));input.move(point(3,440))
 assert.equal(ui.distance23,5)
 input.up(point(3,440));assert.equal(input.move(point(1,100)),false)
 input.cancel()
 assert.deepEqual(saved,[5])
 assert.equal(input.move(point(1,0)),false)
 const resumed={}
 const next=cameraInput(new EventTarget(),resumed,opts,()=>true,()=>saved.push(opts.distance23))
 assert.equal(resumed.distance23,5)
 next.key('Digit0');next.cancel();assert.deepEqual(saved,[5,2.5])
})

test('카메라를 막는 후방 감염자만 투명해지고 시점 전환과 이동 후 공유 재질이 복구된다',()=>{
 const player=new Group(),eye=new Vector3(0,1.5,3.2)
 const shared=new MeshBasicMaterial()
 const actors=[1.7,-1.2,4.8].map(z=>{
  const rig=new Group()
  rig.position.z=z
  rig.add(new Mesh(undefined,shared))
  return {rig}
 })
 const material=i=>actors[i].rig.children[0].material
 clearPlayerView(actors,player,eye,true)
 assert.notEqual(material(0),shared)
 assert(material(0).transparent&&material(0).opacity>0&&material(0).opacity<1)
 assert.equal(material(1),shared);assert.equal(material(2),shared)
 assert.equal(shared.opacity,1)
 actors[0].rig.position.x=1
 clearPlayerView(actors,player,eye,true)
 assert.equal(material(0),shared)
 actors[0].rig.position.x=0
 clearPlayerView(actors,player,eye,true)
 clearPlayerView(actors,player,eye,false)
 assert.equal(material(0),shared)
})
