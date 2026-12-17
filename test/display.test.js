import test from 'node:test'
import assert from 'node:assert/strict'
import {screenAPI} from '../src/display.js'

function fixture(){
 const log=[]
 const doc={fullscreenEnabled:true,documentElement:{
  async requestFullscreen(options){log.push('enter');doc.fullscreenElement=this}
 },async exitFullscreen(){log.push('exit');doc.fullscreenElement=null}}
 const orientation={async lock(kind){log.push(kind)},unlock(){log.push('release')}}
 const api=screenAPI(doc,orientation)
 return {log,api,doc,orientation}
}
test('전체화면은 요청할 때만 열고 기본 회전 설정을 유지한다',async()=>{
 const {api,log,doc}=fixture()
 assert.equal(api.active(),false)
 assert.deepEqual(log,[])
 assert.equal(await api.toggle(),'')
 assert.equal(doc.fullscreenElement,doc.documentElement)
 assert.equal(await api.toggle(),'')
 assert.equal(api.active(),false)
 assert.deepEqual(log,['enter','exit'])
})
test('가로 전체화면을 명시한 경우에만 방향을 지정하고 종료하면 해제한다',async()=>{
 const {api,log}=fixture()
 assert(api.canRotate)
 await api.toggle(true);await api.toggle();api.release()
 assert.deepEqual(log,['enter','landscape','exit','release'])
})
test('시스템에서 전체화면을 닫아도 가로 고정을 해제한다',async()=>{
 const {api,doc,log}=fixture()
 await api.toggle(true)
 doc.fullscreenElement=null
 if(!api.active())api.release()
 assert.deepEqual(log,['enter','landscape','release'])
})
test('회전 제한 시 전체화면은 유지하고 직접 돌리는 방법을 알린다',async()=>{
 const {api,orientation}=fixture()
 orientation.lock=async()=>{throw Error('NotSupportedError')}
 assert.match(await api.toggle(true),/가로로 돌려/)
 assert(api.active())
 await api.toggle()
 assert(!api.active())
})
test('전체화면 거부 후에도 요청을 다시 시도할 수 있다',async()=>{
 const {api,doc}=fixture()
 doc.fullscreenEnabled=false
 assert.match(await api.toggle(),/기본 브라우저/)
 doc.fullscreenEnabled=true
 await api.toggle()
 assert(api.active())
})
test('전체화면이 없는 브라우저와 사용 권한 거부를 처리한다',async()=>{
 const api=screenAPI({documentElement:{}})
 assert(!api.canRotate);assert(!api.available());assert.match(await api.toggle(),/지원하지/)
 const denied=screenAPI({documentElement:{requestFullscreen:()=>Promise.reject(Error())},exitFullscreen(){}})
 assert.match(await denied.toggle(),/설정/)
 assert(!denied.active())
})
test('WebKit 전체화면 요청과 해제가 동작한다',async()=>{
 const doc={documentElement:{webkitRequestFullscreen(){doc.webkitFullscreenElement=this}},webkitExitFullscreen(){doc.webkitFullscreenElement=null}}
 const api=screenAPI(doc)
 await api.toggle();assert(api.active())
 await api.toggle();assert(!api.active())
})
test('빠르게 두 번 눌러도 첫 화면 전환만 처리한다',async()=>{
 const {api,log}=fixture()
 await Promise.all([api.toggle(),api.toggle()])
 assert(api.active())
 assert.deepEqual(log,['enter'])
})
