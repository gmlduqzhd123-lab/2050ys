import test from 'node:test'
import assert from 'node:assert/strict'
import {buildSync} from 'esbuild'

// Run the production model builders and skinning code in Node. Only texture
// painting is stubbed here. GPU shader tests still require the browser.
test('주인공, 동료 3명, 감염자 8종의 눈과 입꼬리, 손 관절, 정점 가중치가 유지된다',()=>{
 const data=buildSync({
  stdin:{contents:"export {actor} from './src/actors.js'; export {textures,T} from './src/art.js'; export {makeSurfaces} from './src/batching.js'",resolveDir:process.cwd()},
  bundle:true,write:false,format:'cjs',platform:'node'
 })
 const mock={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},drawImage(){},fillText(){},createRadialGradient(){return {addColorStop(){}}}})})}
 const mod={exports:{}}
 new Function('document','module','exports',data.outputFiles[0].text)(mock,mod,mod.exports)
 const {actor,textures,T,makeSurfaces}=mod.exports
 for(let k of 'cloth leather face male bob braid bun short rust metal rock wood dirt stone sand wall'.split(' '))textures[k]=textures[k+'N']=new T.Texture({})
 makeSurfaces(textures,true)
 for(let k=0;k<12;k++){
  const a=actor(['hero','B','D','E'][k]||'dead',true,Math.max(k-4,0))
  let eyes=[],wrist=[]
  a.rig.traverse(b=>{
   if(b.userData.origin)eyes.push(b)
   if(b.userData.bend?.soft===.039)wrist.push(b)
  })
  assert.equal(eyes.length,2);assert.equal(wrist.length,2)
  // 붕대나 소품이 몸 밖으로 길게 뻗지 않는다.
  a.rig.updateMatrixWorld(true)
  let top=0;const at=new T.Vector3()
  for(let i=0;i<a.skin.geometry.attributes.position.count;i+=5)top=Math.max(top,a.skin.localToWorld(a.skin.getVertexPosition(i,at)).y)
  assert.ok(top>1&&top<2.4,'인물 '+k+' 높이 '+top)
  const {skinIndex,skinWeight,uv,position}=a.skin.geometry.attributes
  assert.equal(position.count,uv.count)
  const bones=a.skin.skeleton.bones,used=new Set()
  for(let i=0;i<position.count;i++){
   assert.ok(Math.abs(skinWeight.getX(i)+skinWeight.getY(i)+skinWeight.getZ(i)+skinWeight.getW(i)-1)<1e-5)
   if(skinWeight.getY(i)>.5)used.add(bones[skinIndex.getY(i)])
   if(skinWeight.getZ(i)>.01)used.add(bones[skinIndex.getZ(i)])
  }
  const lips=bones[0].userData.lips
  assert.ok(lips?.length===2)
  a.pose(0,0,0,0,0,0,0,{talk:1.12,action:'reach'})
  const mouth=lips[0].position.clone()
  a.pose(.24,0,0,0,0,0,0,{injury:1,action:'rest'})
  assert.ok(mouth.distanceTo(lips[0].position)>.00001)
  for(let w of wrist){
    const {target,digits}=w.userData.bend
    assert.ok(used.has(target))
    assert.equal(digits.length,4)
    for(const digit of digits)assert.ok(used.has(digit))
   }
  if(a.puppet.hero||a.puppet.dead){
   for(const {arm,elbow} of a.puppet.parts){
    const {mid}=arm.userData.bend
    assert.ok(used.has(mid),'소매 정점이 팔꿈치의 중간 관절을 따라야 한다')
    const target=new T.Quaternion().slerp(elbow.quaternion,.5)
    assert.ok(target.angleTo(mid.quaternion)<1e-6)
   }
  }
  if(a.puppet.hero){
   const {bag,blend}=a.puppet,{drum}=bag.userData.harness27
   assert.ok(drum.scale.x<.001)
   a.pose(.28,1,4,0,0,0,0,{carry27:true})
   assert.equal(drum.scale.x,1)
   a.pose(.32,2,0,0,0,0,0,{carry27:true})
   assert.ok(blend.brake27>0&&blend.mass27>0)
   a.pose(.36,2,0,0,0)
   assert.ok(drum.scale.x<.001)
  }
  for(let i=0;i<=96;i++){
   let phase=i/24
   a.pose(phase,phase*8,i<24?0:i<58?2.25:4.3,i>70?1:0,Math.sin(phase),i>=40?.8:0)
   a.rig.updateMatrixWorld(true)
   for(let b of bones)assert.ok(b.matrixWorld.elements.every(Number.isFinite))
   for(let e of eyes)assert.ok(e.position.distanceTo(e.userData.origin)<.004)
   assert.ok(Math.abs(eyes[0].position.x-eyes[1].position.x)>.049)
  }
 }
})
