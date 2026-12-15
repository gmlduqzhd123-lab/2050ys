import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector3} from 'three'
import {setup} from '../src/journey.js'
import {cameraSetup,cameraPreset,positionCamera,saveFrame,bindTap} from '../src/studio.js'

const start=()=>Object.assign(setup(),{x:0,z:5,y:0,area:'A',started:true,yaw:0,pitch:0,facing:0,enemies:[]})
function shot(q,s,aspect=16/9){
 let cam=new PerspectiveCamera(52,aspect,.045,570)
 let hero={rig:{position:new Vector3(s.x,s.y,s.z),visible:true}},focus=new Vector3()
 let distance=positionCamera(q,s,cam,hero,focus)
 return {cam,focus,visible:hero.rig.visible,distance}
}
test('실내, 벽 뒤, 미각성, 먼 감염자에게는 사진관을 통한 접근을 막는다',()=>{
 let s=start()
 s.enemies=[
 {kind:1,x:0,z:-3,y:0},{kind:3,awake:false,x:0,z:4,y:0},
 {kind:2,x:18,z:5,y:0},{kind:4,x:0,z:6,y:0,awake:false}]
 let q=cameraSetup(s);assert.equal(q.nearest,undefined)
 cameraPreset(q,s,'enemy');assert.equal(q.mode,'scene')
 s.enemies[1].awake=true;assert.equal(cameraSetup(s).nearest,s.enemies[1])
 s.room={};assert.equal(cameraSetup(s).nearest,null)
})
test('인물과 감염자를 촬영할 때 진행 기록, 플레이어 방향, 시계를 보존한다',()=>{
 const s=start()
 s.enemies=[{kind:1,x:1.5,z:4.5,y:0},{kind:2,x:3,z:5,y:0}]
 const before=structuredClone(s),q=cameraSetup(s)
 for(let key of ['wide','portrait','enemy','scene']){
  cameraPreset(q,s,key)
  const {cam,visible,distance,focus}=shot(q,s)
  assert.equal(visible,key!=='scene')
  assert.ok(cam.position.y>.2)
  if(key!=='scene')assert.ok(focus.sub(cam.position).normalize().dot(cam.getWorldDirection(new Vector3()))>.99999)
  if(key==='enemy'||key==='portrait')assert.ok(distance>.5)
 }
 assert.deepEqual(s,before)
})
test('풍경 줌을 당기면 화각이 좁아지고, 전신 구도는 거북선 벽을 통과하지 않는다',()=>{
 let s=start(),q=cameraSetup(s)
 q.distance=5
 const a=shot(q,s).cam.fov
 q.distance=1
 assert.ok(a>shot(q,s).cam.fov)
 s.z=0;cameraPreset(q,s,'wide');q.az=Math.PI
 const {cam}=shot(q,s,.55)
 assert.ok(cam.position.z>-2.17&&cam.position.z<0)
})
test('파일 생성 실패 시 원래 렌더링 해상도를 복원한다',async()=>{
 let old=[globalThis.innerWidth,globalThis.innerHeight]
 globalThis.innerWidth=844;globalThis.innerHeight=390
 try{
 let ratio=.8,ui={studio:{dirty:false}}
 const renderer={getPixelRatio:()=>ratio,setPixelRatio:p=>{ratio=p},domElement:{toBlob:callback=>callback(null)}}
 const view={renderer,draw:()=>assert.ok(ratio>1),maxPhotoEdge:1280,resize:()=>{ratio=.8}}
 await assert.rejects(()=>saveFrame(view,start(),ui,0),/PNG/)
 assert.equal(ratio,.8);assert.equal(ui.studio.dirty,true)
 }finally{[globalThis.innerWidth,globalThis.innerHeight]=old}
})
test('촬영 메뉴에서 짧은 탭만 한 번 작동하고 손가락 이동, 취소와 여러 손가락 입력은 무시한다',()=>{
 let events={},fired=0,cancelled=0
 bindTap({addEventListener:(k,cb)=>{events[k]=cb},click:()=>fired++,getBoundingClientRect:()=>({left:0,right:96,top:0,bottom:48})})
 const point={identifier:2,clientX:15,clientY:20}
 function start(n=1){events.touchstart({touches:Array(n).fill(point)})}
 function end(x,cancelable=true){events.touchend({touches:[],changedTouches:[{...point,clientX:x}],cancelable,preventDefault:()=>cancelled++})}
 start();end(16);end(16)
 assert.equal(fired,1);assert.equal(cancelled,1)
 start();end(60)
 start();end(-1)
 start(2);end(15)
 start();events.touchcancel();end(15)
 start();end(15,false)
 assert.equal(fired,1)
})
