import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

// 첫 화면의 불러오기 지연 알림. 문서와 시계를 흉내 내어 실행한다.
const code=readFileSync('index.html','utf8').match(/<script>\n([\s\S]*?)<\/script>\n<script src="\.\/game\.js">/)[1]
function boot(){
 const node=hidden=>({hidden,innerHTML:'',focus(){}}),loading=node(false),alert=node(true),reload=node(false)
 let timer,seen,files=3
 vm.runInNewContext(code,{performance:{getEntriesByType:()=>({length:files})},document:{getElementById:id=>({loading,alert,reload})[id]},addEventListener(){},location:{},setTimeout:f=>{timer=f},MutationObserver:class{constructor(f){seen=f}observe(){}}})
 return {alert,wait:()=>timer(),more:()=>{files++},show:hidden=>{loading.hidden=hidden;seen()}}
}
test('34.8 불러오기 지연 알림은 첫 화면이 늦을 때만 뜨고 화면이 뜨면 사라진다',()=>{
 // 30초에 한 번 보고, 그 뒤 20초 동안 받은 파일이 늘지 않았을 때만 알린다.
 let g=boot();g.wait();assert(g.alert.hidden);g.wait();assert(!g.alert.hidden);assert.match(g.alert.innerHTML,/지연/);g.show(true);assert(g.alert.hidden)
 // 느려도 파일이 계속 들어오는 중이면 가리지 않는다.
 g=boot();g.wait();g.more();g.wait();assert(g.alert.hidden);g.more();g.wait();assert(g.alert.hidden);g.wait();assert(!g.alert.hidden)
 // 놀이 중에 다른 지도를 불러오는 순간과 겹쳐도 뜨지 않는다.
 g=boot();g.show(true);g.show(false);g.wait();g.wait();assert(g.alert.hidden)
})
