import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {mouseGesture29} from '../src/mouse29.js'
import {screenButton,screenShortcut} from '../src/display.js'
import {cameraOptions} from '../src/cameraOptions25.js'
import {help} from '../src/panels.js'
import {look31} from '../src/input31.js'

test('39.8 게임 시작과 재개에서 포인터를 고정하거나 별도의 마우스 이동을 연결하지 않는다',()=>{
 const game=readFileSync(new URL('../src/game.js',import.meta.url),'utf8')
 assert.doesNotMatch(game,/requestPointerLock|createPointer31|cameraControls\.hover\(|viewEl\.addEventListener\(['"]mousemove['"]/)
 assert.match(game,/mouse29\.move\(e\)/)
 assert.match(game,/screenShortcut\(e\)/)
})

const point=(timeStamp,x=0,y=0,buttons=1,button=0)=>({timeStamp,clientX:x,clientY:y,buttons,button})

test('39.8 커서를 옮기거나 다른 버튼을 눌러도 시점 조작이나 공격이 시작되지 않는다',()=>{
 const m=mouseGesture29()
 m.start(point(1,10,10,2,2))
 for(const mask of [0,1,2,4])assert.equal(m.move(point(60,300,250,mask)),undefined)
 assert(!m.held()&&!m.turning()&&!m.release(point(90)))
 m.start(point(150))
 assert.equal(m.move(point(182,3,4)),undefined)
 assert(!m.turning()&&m.release(point(212,3,4,0)))
 assert(!m.release(point(220,3,4,0)))
})

test('39.8 조준 중 왼쪽 드래그와 버튼 위에서 끝나는 드래그는 발사되지 않는다',()=>{
 const m=mouseGesture29()
 m.start(point(5,50,70,3))
 assert.deepEqual(m.move(point(50,50,76,3)),{dx:0,dy:6})
 assert(m.turning())
 assert.deepEqual(m.move(point(80,50,70,3)),{dx:0,dy:-6})
 assert(!m.release(point(150,50,70,2)))
 assert(!m.turning()&&!m.held())
 m.start(point(250))
 assert(!m.release(point(310,500,200,0)))
 m.start(point(360,15,15,3))
 assert(m.release(point(410,15,15,2)))
})

test('39.8 연사는 정지 상태에서 한 번만 시작하고 드래그, 취소, 손 떼기에서 끊는다',()=>{
 let stops=0
 const m=mouseGesture29(()=>stops++)
 m.start(point(10))
 assert(!m.beginBurst(309))
 assert(m.beginBurst(310))
 assert(!m.beginBurst(315))
 m.move(point(350,8,3))
 assert.equal(stops,1)
 assert(!m.beginBurst(730)&&!m.release(point(750,8,3,0)))
 m.start(point(800))
 assert(m.beginBurst(1100))
 assert(!m.release(point(1110,0,0,0)))
 assert.equal(stops,2)
 m.start(point(1200))
 assert(m.beginBurst(1500))
 m.cancel();m.cancel()
 assert.equal(stops,3)
 assert(!m.release(point(1520))&&!m.held())
 m.start(point(1600));m.move(point(1630,20))
 assert(!m.beginBurst(2300))
})

test('39.8 F8 단독 입력과 PC 아이콘 및 안내가 일치하고 터치 안내와 분리된다',()=>{
 assert(screenShortcut({code:'F8'}))
 assert(!screenShortcut({code:'F11'}))
 for(const key of ['ctrlKey','metaKey','altKey','shiftKey','isComposing'])
  assert(!screenShortcut({code:'F8',[key]:true}))
 const pc=screenButton(true)
 assert.match(pc,/aria-keyshortcuts="F8"/)
 assert.match(pc,/title="전체화면 \(F8\)"/)
 assert.match(pc,/<kbd[^>]*>F8<\/kbd>/)
 assert.doesNotMatch(screenButton(false),/F8|<kbd/)
 for(const layout31 of ['standard','legacy','keyboard']){
  const opts={layout31,mouseLook:true,keys:{}}
  assert.equal(look31(opts),layout31==='keyboard'?'J · K':'좌클릭 드래그')
  assert.match(help(opts),/F8/)
  assert.doesNotMatch(help(opts,true),/F8|마우스/)
  assert.match(cameraOptions(opts),/F8/)
  const html=cameraOptions(opts)
  assert.doesNotMatch(html,/커서 전환|버튼 없이/)
  // 호환용 설정 이름은 현재 조작을 보여 주는 문단에만 쓰고 입력에는 쓸 수 없다.
  assert.deepEqual(html.match(/<[^>]*data-setting="mouseLook"[^>]*>/g),['<p class="keys35" data-setting="mouseLook">'])
  assert.equal(cameraOptions({...opts,mouseLook:false}),html)
 }
})
