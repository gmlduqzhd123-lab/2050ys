import test from 'node:test'
import assert from 'node:assert/strict'
import {T} from '../src/art.js'
import {reverseView24} from '../src/cockpit24.js'

function rig(){
 const viewport=new T.Vector4(0,0,844,390),clip=new T.Vector4(1,2,32,32)
 let enabled=false,frames=0
 const mirror={visible:true,material:new T.MeshBasicMaterial()}
 const r={
  domElement:{width:1177,height:544},shadowMap:{needsUpdate:true},getRenderTarget:()=>null,
  getPixelRatio:()=>1.395,getScissorTest:()=>enabled,setScissorTest:v=>enabled=v,
  getViewport:v=>v.copy(viewport),getScissor:v=>v.copy(clip),
  setViewport:(...args)=>args.length===1?viewport.copy(args[0]):viewport.set(...args),
  setScissor:(...args)=>args.length===1?clip.copy(args[0]):clip.set(...args),
  render(scene,cam){
   frames++
   assert(!mirror.visible);assert(!r.shadowMap.needsUpdate);assert(enabled)
   assert.equal(cam.position.z,2);assert.equal(cam.position.x,0)
   assert(viewport.equals(clip))
  },
  copyFramebufferToTexture:t=>{
   assert.equal(t.colorSpace,T.NoColorSpace)
   assert.equal(Math.round(viewport.z*r.getPixelRatio()),t.image.width)
   assert.equal(Math.round(viewport.w*r.getPixelRatio()),t.image.height)
  }
 }
 const render=reverseView24(r,{})
 return {r,mirror,frames:()=>frames,tick:(t,stress=false)=>render(mirror,{x:0,z:0,yaw:0},t,2,stress),
  verify(){
   assert(mirror.visible);assert(r.shadowMap.needsUpdate);assert(!enabled)
   assert.deepEqual(viewport.toArray(),[0,0,844,390]);assert.deepEqual(clip.toArray(),[1,2,32,32])
  }}
}
test('후방 거울은 화면 일부만 쓰고 장면의 그림자와 화면 범위를 복구한다',()=>{
 const a=rig()
 a.tick(0);a.verify()
 const map=a.mirror.material.map
 assert.equal(map.image.width,256);assert.equal(map.repeat.x,-1)
 a.tick(.05);assert.equal(a.frames(),1);a.tick(.11);assert.equal(a.frames(),2)
 a.tick(.23,true);assert.equal(a.frames(),2);a.tick(.27,true);assert.equal(a.frames(),3)
 a.tick(.01);assert.equal(a.frames(),4)
 assert.equal(a.mirror.material.map,map)
 a.r.domElement.width=205;a.tick(.25);assert(a.mirror.material.map.image.width<=205);a.verify()
})
test('거울 복사가 중단되어도 거울과 기존 화면, 그림자 갱신은 보존된다',()=>{
 const a=rig()
 a.r.copyFramebufferToTexture=()=>{throw new Error('복사 실패')}
 assert.throws(()=>a.tick(1),/복사 실패/);a.verify()
})
