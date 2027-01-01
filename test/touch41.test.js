import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {stickName41,viewZone41,runLatch41,phoneTools41} from '../src/touch41.js'
import {place41,slot41,validPads41} from '../src/padLayout41.js'
import {phoneProfile39,touchLook39} from '../src/mobileCamera39.js'
import {validPrefs} from '../src/storage20.js'
import {roomy41,ratio35,plan35,eco35,mobilePace37} from '../src/pace35.js'

test('41.0 스틱을 충분히 밀고 유지한 뒤 직접 뗄 때만 자동 달리기',()=>{
 const latch=runLatch41()
 assert.equal(latch.active,false)
 for(const [x,y,ms] of [[0,-1,600],[.65,-2,600],[0,-2,379]]){
  latch.move(x,y,0);assert.equal(latch.tick(ms),false);assert(!latch.release(true))
 }
 latch.move(0,-2,0);assert(latch.tick(380));assert(!latch.release(false))
 latch.move(0,-2,0);assert(latch.tick(450));latch.move(0,0,460);assert(!latch.release(true))
 latch.move(.01,-1.7,0);assert(latch.tick(390));assert(latch.release(true))
 for(let i=0;i<9;i++)latch.progress(0)
 assert(latch.active);latch.progress(.1)
 for(let i=0;i<10;i++)latch.progress(0)
 assert(!latch.active)
 latch.move(0,-2,0);latch.tick(420);latch.release(true);latch.reset()
 assert(!latch.active);assert(!latch.release(true))
})
test('41.0 조준을 시작할 때만 감도를 고정하고 다른 손가락의 이동은 무시한다',()=>{
 const view=touchLook39(),prefs=phoneProfile39({touchAim39:.32})
 const look=locked=>{
  view.begin({clientX:0,clientY:0,timeStamp:0,pointerId:1},locked)
  let turn=0
  for(let pointerId of [2,1])assert.equal(view.move({clientX:18,clientY:0,timeStamp:24,pointerId},prefs,false,x=>turn+=x),pointerId===1)
  return turn
 }
 const fine=look(true),normal=look(false)
 assert(normal>0&&Math.abs(fine/normal-.32)<1e-6)
 const src=readFileSync(new URL('../src/game.js',import.meta.url),'utf8')
 assert.match(src,/wave.addEventListener\('touchend',e=>\{if\(e.cancelable\)e.preventDefault\(\)\}\)/)
})
test('41.1 배치별 좌표와 크기 범위, 손상된 설정과 이전 설정',()=>{
 const layout={wideL:{wave23:[.3,.7,1.25]},tallR:{stick:[.44,.77,1]}}
 assert.equal(slot41(820,1180,false),'tallR')
 assert.equal(slot41(844,390,true),'wideL')
 assert(validPrefs({left:true,quality:'auto'}))
 assert(validPrefs({pads41:layout,autoRun41:true,fineAim41:false}))
 for(const input of [null,[],{wideX:{}},{wideR:{pause:[.2,.3,1]}},...[[-1,.2,1],[.1,1.1,1],[.7,.3,1.46],[.7,.3,.79],[.5,NaN,1],[.1,.2]].map(stick=>({tallL:{stick}}))]){
  assert(!validPads41(input));assert(!validPrefs({pads41:input}))
 }
 assert(!validPrefs({autoRun41:'false'}));assert(!validPrefs({fineAim41:0}))
})
test('41.1 겹치지 않는 가장 가까운 공간을 쓰고 최소 터치 크기를 지킨다',()=>{
 for(const [w,h] of [[320,568],[640,285],[844,390],[1024,768],[820,1180]]){
  const used=[{x:0,y:0,w,h:53}]
  for(const size of [.8,1,1.45]){
   const p=place41([.9,.03,size],48,48,w,h,used)
   assert(p.w>=44&&p.h>=44&&p.x>=8&&p.y>=57&&p.x+p.w<=w-8&&p.y+p.h<=h-8)
   assert(used.every(b=>p.x>=b.x+b.w+4||p.x+p.w<=b.x-4||p.y>=b.y+b.h+4||p.y+p.h<=b.y-4))
   used.push(p)
  }
 }
 assert.equal(place41([.5,.5,1],80,80,100,90),null)
})
test('41.2 왼손 설정과 이동 스틱 위치에 맞춰 안내한다',()=>{
 assert.equal(stickName41({}),'왼쪽 스틱')
 const o={left:true,pads41:{tallR:{stick:[.25,.68,1]}}}
 assert.equal(stickName41(o),'오른쪽 스틱');assert.equal(viewZone41(o),'왼쪽 화면')
 o.pads41.wideL={stick:[.53,.7,1]}
 assert.equal(stickName41(o),'이동 스틱');assert.equal(viewZone41(o),'빈 화면')
 assert.equal(stickName41(o,false),'오른쪽 스틱')
 assert.match(phoneTools41(o),/data-setting="fineAim41" checked/)
 assert.doesNotMatch(phoneTools41(o),/data-setting="autoRun41" checked/)
})
test('41.5 휴대폰과 PC 예산을 유지하고 태블릿은 회전해도 같은 해상도로 점진 조정한다',()=>{
 const size=(q,w,h,i=0,pc=false)=>Math.round(ratio35(plan35(q,pc),i,w,h,2,true)*Math.max(w,h))
 assert.equal(size('auto',844,390),1101)
 assert.equal(size('auto',1920,1080,0,true),1920)
 assert.equal(size('auto',1180,820),1413)
 const big={hardwareConcurrency:8,deviceMemory:8}
 assert(roomy41(big))
 for(const device of [{},{...big,deviceMemory:4},{...big,hardwareConcurrency:4},{...big,connection:{saveData:true}}]){
  assert(!roomy41(device))
  assert.equal(Math.round(ratio35(plan35('auto',false),0,1180,820,2,roomy41(device))*1180),1101)
 }
 assert.equal(size('tablet',1180,820),1920)
 for(const q of ['auto','tablet'])for(let step=0;step<4;step++){
  assert.equal(size(q,820,1180,step),size(q,1180,820,step))
  if(step)assert(size(q,820,1180,step)<size(q,820,1180,step-1))
 }
 const opts={quality:'tablet'}
 eco35(opts);assert(validPrefs(opts));eco35(opts);assert.equal(opts.quality,'tablet')
 let pace=mobilePace37(),limit
 for(let i=0;i<140;i++)limit=pace(i*40,true,true)
 assert.equal(limit,30)
 for(let i=0;i<720;i++)limit=pace(5600+i*33.33,true,true)
 assert.equal(limit,60)
})
