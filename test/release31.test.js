import test from 'node:test'
import assert from 'node:assert/strict'
import {keyLabels as labels,help} from '../src/panels.js'
import {selectLayout,initLayout,assign31,remap31,hint31} from '../src/input31.js'
import {createPointer31,pointerDelta31} from '../src/pointer31.js'
import {choices31} from '../src/context31.js'
import {coachHint31} from '../src/coach31.js'
import {validPrefs,readArchive} from '../src/storage20.js'
import {newCoast,prepare25,action23,use23,validCoast,docks} from '../src/drive23.js'
import {engineUI} from '../src/bridge23.js'
import {cameraOptions} from '../src/cameraOptions25.js'

function fresh(){
 const o={keys:{}}
 initLayout(o,labels,false)
 return o
}
const bind=(o,k)=>remap31(o,labels,'Key'+k)
test('31.0 표준형 키 분리 및 교실 모드의 원래 입력',()=>{
 const o=fresh()
 assert.deepEqual([...'WASD'].map(k=>bind(o,k)),['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'])
 assert.deepEqual([...'ERFJK'].map(k=>bind(o,k)),['KeyS','KeyE','KeyR','KeyF','KeyA'])
 assert.equal(remap31(o,labels,'KeyS',true),'KeyS')
 for(const key of 'WASDIH')assert.equal(assign31(o,labels,'KeyE','Key'+key),false)
 assert.equal(assign31(o,labels,'KeyS','KeyR'),true)
 assert.equal(bind(o,'R'),'KeyS')
 assert.equal(bind(o,'E'),'KeyE')
 assert.equal(new Set(Object.keys(labels).map(k=>o.keys[k]||k)).size,Object.keys(labels).length)
})
test('31.0 기존 조작 보존 및 세 방식 사이의 개별 설정과 백업 복원',()=>{
 const o={keys:{KeyB:'KeyW'},sens:1.5,controls30:'fixed'}
 initLayout(o,labels,true)
 assert.equal(o.layout31,'legacy');assert.equal(bind(o,'W'),'KeyB')
 selectLayout(o,labels,'standard')
 assert(assign31(o,labels,'KeyS','KeyY'))
 selectLayout(o,labels,'keyboard')
 assert.equal(bind(o,'J'),'BracketLeft');assert.equal(bind(o,'K'),'BracketRight')
 assert.equal(bind(o,'A'),'KeyA');assert.equal(bind(o,'S'),'KeyS')
 assert(!assign31(o,labels,'KeyA','KeyJ'))
 const saved=readArchive(JSON.stringify({format:'ys2050-1',data:{prefs:o}})).prefs
 initLayout(saved,labels,true)
 selectLayout(saved,labels,'standard');assert.equal(bind(saved,'Y'),'KeyS')
 selectLayout(saved,labels,'legacy');assert.equal(bind(saved,'W'),'KeyB')
 assert.equal(saved.sens,1.5)
 selectLayout(saved,labels,'standard',true);assert.equal(bind(saved,'E'),'KeyS')
})
test('31.1 커서 고정 전환과 ESC, 메뉴 위 지연 응답, 고정 실패',()=>{
 const handlers={}
 let leaves=0,notices=0,play=true
 const doc={pointerLockElement:null,hasFocus:()=>true,exitPointerLock(){doc.pointerLockElement=null;handlers.pointerlockchange()},addEventListener(k,v){handlers[k]=v}}
 const canvas={requestPointerLock(){}}
 const lock=createPointer31(canvas,()=>true,()=>play,()=>leaves++,()=>notices++,doc)
 const done=()=>{doc.pointerLockElement=canvas;handlers.pointerlockchange()}
 lock.capture();done();assert(lock.locked())
 assert(!lock.accept(300,600));assert(lock.accept(3,2))
 doc.exitPointerLock();assert.equal(leaves,1)
 lock.capture();lock.release();play=false;done()
 assert(!lock.locked());assert.equal(leaves,1)
 play=true;lock.capture();handlers.pointerlockerror();handlers.pointerlockerror()
 assert.equal(notices,1);assert(!lock.pending())
})
test('31.1 가로, 세로, 조준 감도와 반전은 독립적으로 적용',()=>{
 const o={sens:1,aim31:.5,vertical31:2}
 const [x,y]=pointerDelta31(30,30,o,false)
 assert.equal(y,2*x)
 assert.deepEqual(pointerDelta31(30,30,{...o,invert:true},true),[x/2,-y/2])
})
test('31.2 가까운 전방 대상 선택, 대상 전환, 범위를 벗어나면 선택 해제',()=>{
 const who={x:0,z:0,yaw:0},choice=choices31()
 const front=['box','보급함',1,{x:0,z:-1.5}],back=['board','차량',2,{x:0,z:1}]
 assert.equal(choice.choose(who,[back,front]),front)
 assert(choice.cycle());assert.equal(choice.choose(who,[front,back]),back)
 assert.equal(choice.choose(who,[front]),front);assert(!choice.multiple)
 assert.equal(choice.choose(who,[]),undefined);assert(!choice.cycle())
})
for(const boat of [false,true])test('31.2 '+(boat?'선박':'자동차')+' 승하차 30회, 이동 중 하차 차단, 저장 상태 검사',()=>{
 const o=fresh(),d=prepare25(newCoast()),choice=choices31(),id=boat?3:0
 if(boat)Object.assign(d,{x:docks[0]+1.12,z:16})
 for(let i=0;i<30;i++){
  assert.equal(action23(d,choice)[0],'board')
  assert.match(engineUI(d,false,o,choice).action,/^E/)
  use23(d,choice);assert.equal(d.seat,id)
  d.cars[id].v=1;use23(d,choice);assert.equal(d.seat,id)
  d.cars[id].v=0;use23(d,choice);assert.equal(d.seat,-1)
  assert(validCoast(d))
 }
})
test('31.3 처음 안내와 도움말의 키 이름은 선택한 배치를 따른다',()=>{
 const o=fresh()
 assert.match(hint31(o),/WASD.*왼쪽 클릭.*E/)
 assert.equal(help(o).match(/<details/g).length,5)
 const s={started:true,hp:99,films:2,kits:1,killLog:[],enemies:[{}],loadout:{selected:0}}
 const tip=seen=>coachHint31(s,o,false,{near:4},seen)
 assert.match(tip({})[1],/왼쪽 클릭/);assert(!tip({attack31:true}))
 s.stock={0:{ammo:0,spare:5}}
 assert.match(tip({})[1],/^R/)
 assign31(o,labels,'KeyE','KeyY')
 assert.match(tip({})[1],/^Y/)
 assert.match(help(o),/오른쪽 버튼 · Y/)
})
test('31.4 HUD 확대와 입력 설정 경계 검증',()=>{
 for(const hud31 of [85,100,135]){
  assert(validPrefs({hud31}))
  assert(cameraOptions({...fresh(),hud31}).includes('value="'+hud31+'" data-setting="hud31"'))
 }
 for(const v of [{layout31:'x'},{hud31:84},{hud31:136},{vertical31:4},{aim31:0},{legacyKeys31:{KeyA:'<a>'}}])assert(!validPrefs(v))
})

test('31.1 포인터 고정 알림보다 먼저 정지 후 재개해도 이전 해제 알림이 새 요청을 지우지 않는다',()=>{
 const events={}
 const doc={pointerLockElement:null,hidden:false,hasFocus:()=>true,exitPointerLock(){doc.pointerLockElement=null},addEventListener(k,v){events[k]=v}}
 let n=0,pauses=0
 const canvas={requestPointerLock(){n++}}
 let now=0
 const pointer=createPointer31(canvas,()=>true,()=>true,()=>pauses++,()=>{},doc,()=>now+=3500)
 for(let i=0;i<50;i++){
  pointer.capture();doc.pointerLockElement=canvas
  pointer.release();pointer.capture()
  events.pointerlockchange();events.pointerlockchange()
  assert(pointer.pending())
  doc.pointerLockElement=canvas;events.pointerlockchange()
  assert(pointer.locked())
  pointer.release();events.pointerlockchange()
 }
 assert.equal(n,100);assert.equal(pauses,0)
})

test('31.1 빠른 연속 재개는 고정 요청을 합치고 메뉴에서는 예약된 요청을 취소',()=>{
 let count=0
 const doc={addEventListener(){},exitPointerLock(){doc.pointerLockElement=null}}
 const canvas={requestPointerLock(){count++;doc.pointerLockElement=canvas}}
 const pointer=createPointer31(canvas,()=>true,()=>true,()=>{},()=>{},doc,()=>100)
 for(let i=0;i<50;i++){
  pointer.capture()
  pointer.release()
 }
 assert.equal(count,3)
 assert.equal(pointer.pending(),false)
})
