import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {newCoast,prepare25} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad35} from '../src/route35.js'
import {options25} from '../src/hud25.js'
import {help35} from '../src/feel35.js'
import {help,button,pane} from '../src/panels.js'
import {roadPanel33} from '../src/roadPanels33.js'
import {jams35} from '../src/jam35.js'

const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')
const game=read('src/game.js')

test('34.23.0 일시 정지는 아홉 항목이고 나머지는 화면과 날씨에 모은다',()=>{
 const a=game.indexOf("menuOpen('pause',pane(head,'일시 정지',"),b=game.indexOf("if(c==='view35'&&ui.mode==='pause')"),c=game.indexOf("if(c==='help35'&&ui.mode==='pause')")
 assert(a>0&&b>a&&c>b)
 const main=game.slice(a,b),more=game.slice(b,c),names=t=>[...t.matchAll(/button\('([a-zA-Z0-9]+)'/g)].map(m=>m[1])
 // 도착한 뒤에만 나오는 결과 보기를 빼면 아홉 가지다.
 assert.deepEqual(names(main).filter(k=>k!=='result35'),['resume','map','bag','controls25','controls25','view35','eco35','help35','tow23','home'])
 assert.match(main,/'menu35'\)\);return/)
 for(const k of ['shoulder25','cover25','perspective','light','change23','steady24','zone35','auto25','time23','fullscreen','pause'])assert(names(more).includes(k),k)
 // 옮긴 것이 일시 정지에 남아 있지 않다.
 for(const k of ['light','change23','time23','auto25','steady24','fullscreen'])assert(!names(main).includes(k),k)
 assert.match(read('style.css'),/\.pane\.menu35\{display:grid;grid-template-columns:1fr 1fr/)
})

test('34.23.0 설정은 위에서 닫고, 휴대폰에서는 키보드 항목을 숨기며, 글자는 네모 바로 옆에 둔다',()=>{
 const o={quality:'auto',keys:{},level35:'normal'}
 const phone=options25(o,button,pane,true,true),pc=options25(o,button,pane,true,false)
 assert.match(phone,/class="pane set35 phone35"/);assert.match(pc,/class="pane set35"/)
 for(const html of [phone,pc]){
  assert(html.indexOf('class="close35" data-action="resume"')<html.indexOf('data-setting='),'닫기 단추가 맨 위에 있다')
  assert.equal(html.match(/class="tick35"><input type="checkbox"[^>]*><span>/g).length,6)
 }
 // PC 조작 고르기, 마우스 설명, 마우스 세로 감도, 키로 뒤돌기는 휴대폰에서 가린다.
 assert.equal(phone.match(/class="keys35"/g).length,6)
 const css=read('style.css')
 assert.match(css,/\.phone35 \.keys35\{display:none!important\}/);assert.match(css,/\.pane input\[type=range\]\{touch-action:pan-y\}/)
 // 넘기다 닿은 막대는 닿기 전 값으로 돌린다.
 assert.match(game,/document\.addEventListener\('pointercancel',undo35,true\)/);assert.match(game,/q\.el\.value=q\.was;q\.el\.dispatchEvent\(new Event\('input',\{bubbles:true\}\)\)/)
})

test('34.23.0 짧은 도움말은 지금 규칙을 적고, 휴대폰에서는 키 이름을 쓰지 않는다',()=>{
 const phone=help35(true),pc=help35(false)
 for(const word of ['파동 장갑','6발마다 자동 충전','구호품','약 45 m','차단기','멈춘 버스','넘어진 화물차','구조 방송'])assert(phone.includes(word),word)
 assert(!/[A-Z] ?키|Shift|마우스/.test(phone),'휴대폰 설명에 키보드 말이 없다');assert.match(pc,/마우스/)
 assert.equal(phone.match(/<dt>/g).length,9)
 // 제목 화면의 플레이 방법에도 같은 내용이 맨 앞에 있다.
 const all=help({keys:{},layout31:'standard'},true);assert(all.includes('학교 가는 길 안내'));assert(all.indexOf('학교 가는 길 안내')<all.indexOf('기본 조작'));assert(all.includes('구호품'))
 assert.match(game,/if\(c==='help35'&&ui\.mode==='pause'\)/)
})

test('34.23.0 큰 지도에 차가 막히는 네 곳이 나오고 치운 곳은 사라진다',()=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8)),0,3),marks=h=>(h.match(/stroke="#ff9a6b" stroke-width="9"/g)||[]).length
 assert.equal(jams35.length,4);assert.equal(marks(roadPanel33(d,button,true,{},true)),4)
 d.road33.jam35=0b0101;const html=roadPanel33(d,button,true,{},true);assert.equal(marks(html),2);assert.match(html,/✕ 차량 통행이 막힌 곳/)
 d.road33.jam35=15;assert.equal(marks(roadPanel33(d,button,true,{},true)),0)
})

test('34.23.0 뒤로 가기는 창만 닫고, 같은 파일을 두 번 받지 않으며, 잘 받는 중에는 지연 알림을 띄우지 않는다',()=>{
 assert.match(game,/addEventListener\('popstate',\(\)=>\{\n if\(ui\.mode==='home'\)return\n try\{cancel\(\)\}/)
 assert.match(game,/if\(ui\.mode!=='home'&&history\.state\?\.ys35!==1\)history\.pushState\(\{ys35:1\},''\)/)
 const worker=read('src/cache-worker.txt'),built=read('sw.js')
 for(const t of [worker,built]){assert.match(t,/\{cache:'no-cache'\}/);assert(!t.includes("cache:'reload'"))}
 // 세 파일이 같은 빌드인지 보는 검사는 그대로다.
 assert.match(worker,/Inconsistent release/)
 const page=read('index.html');assert.match(page,/if\(n!==seen\)\{seen=n;setTimeout\(slow,20000\);return\}/);assert.match(page,/setTimeout\(slow,30000\)/);assert(!page.includes('setTimeout(retry,30000)'))
})
