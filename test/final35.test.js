import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {newCoast,prepare25,coastTick} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad35} from '../src/route35.js'
import {at35} from '../src/street35.js'
import {away35,stamps35,earned35,book35,validBest35,validEnding35,style35,kills35} from '../src/ending35.js'
import {calm35,stroll35} from '../src/relief35.js'
import {cardData35,cardSize35} from '../src/card35.js'
import {air35Panel,airLines35,result35} from '../src/roadPanels33.js'
import {menu,stampCard35} from '../src/panels.js'

const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')
const fresh=(stroll=false)=>{const d=startRoad35(prepare25(nightShift24(newCoast(),8)),0,77);d.road33.level35=1;if(stroll)d.road33.stroll35=true;return d}
const arrive=d=>{Object.assign(d.road33,{arrived:true,arrive35:Math.max(9500,d.clock),stage:14});return d}

test('34.25 감염자 없이 걷기에서는 감염자가 길 밖에 서 있고 다치지 않는다',()=>{
 const d=fresh(true)
 assert.equal(stroll35(d),true);assert.equal(calm35(d),true)
 for(const s of [200,900,1500,2600,3500]){
  const q=at35(s,1.6);Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw})
  for(let i=0;i<120;i++){coastTick(d,0,1,false,false,d.yaw,false);assert.ok(d.foes.every(e=>!e.down&&Math.hypot(e.x-d.x,e.z-d.z)>3000),s+' m에서 감염자가 가까이 있다')}
 }
 assert.equal(d.run24.health,100);assert.equal(kills35(d),0)
 assert.equal(d.road33.scenes35,undefined,'사건이 벌어지지 않는다');assert.equal(d.road33.last35,undefined)
 assert.equal(validEnding35(d),true)
 d.road33.stroll35=false;assert.equal(validEnding35(d),false)
})

test('34.25 보통 길에서는 감염자를 치우지 않는다',()=>{
 const d=fresh(),before=JSON.stringify(d.foes)
 assert.equal(away35(d),false);assert.equal(JSON.stringify(d.foes),before);assert.equal(stroll35(d),false)
})

test('34.25 도장은 한 번 받으면 남고, 감염자 없이 걸은 길은 도장만 남긴다',()=>{
 const a=arrive(fresh());a.road33.rode35=0
 let {best,stamps:won}=book35(undefined,a,'gate')
 assert.deepEqual(best.stamps,['arrive','foot','nofall']);assert.equal(best.n,1);assert.ok(won.includes('arrive'))
 assert.equal(validBest35(best),true)
 const b=arrive(fresh(true));b.road33.rode35=0
 const next=book35(best,b,'gate')
 assert.deepEqual(next.best.stamps,['arrive','foot','nofall','calm']);assert.deepEqual(next.stamps,['calm']);assert.deepEqual(next.won,[])
 assert.equal(next.best.n,1,'도착 횟수에 넣지 않는다');assert.equal(next.best.time,best.time);assert.equal(validBest35(next.best),true)
 assert.deepEqual(book35(next.best,b,'gate').stamps,[],'같은 도장을 두 번 알리지 않는다')
 assert.equal(validBest35({...best,stamps:['arrive','arrive']}),false);assert.equal(validBest35({...best,stamps:['nope']}),false);assert.equal(validBest35({...best,stamps:'arrive'}),false)
 assert.equal(validBest35({v:1,n:0,casts:0}),true,'예전 기록도 그대로 읽는다')
})

test('34.25 도장 열 개에는 받는 방법이 적혀 있고 기록 화면에 나온다',()=>{
 assert.equal(stamps35.length,10);assert.equal(new Set(stamps35.map(q=>q[0])).size,10)
 const html=stampCard35({stamps:['arrive','cast']})
 assert.match(html,/도전 과제　2 \/ 10/);assert.equal((html.match(/class="got35"/g)||[]).length,2)
 assert.match(html,/차량으로 이동한 거리가 50 m 미만인 상태로 정문에 도착합니다/)
 assert.match(stampCard35(null),/0 \/ 10/)
 const d=arrive(fresh());d.road33.rode35=3000;d.road33.level35=2;d.road33.falls35=2
 assert.deepEqual(earned35(d,'gate'),['arrive','ride','hard'])
 assert.match(result35(d,['stamp:hard']),/도전 과제 달성 · 어려움 난이도로 학교 도착/)
})

test('34.25 제목 화면에서 감염자 없이 걷기를 고를 수 있다',()=>{
 assert.match(menu(null,'normal','','',{keys:{}},false,null,null,null),/data-action="stroll35"/)
 const g=read('src/game.js')
 assert.match(g,/'stroll35','launchStroll35'/);assert.match(g,/if\(stroll&&far&&!resume\)h\.road33\.stroll35=true/)
 assert.match(g,/classList\.toggle\('quiet35',calm35\(d\)\)/)
 assert.match(read('style.css'),/body\.quiet35 #coastKills31,body\.quiet35 #arms34,body\.quiet35 #throw35\{display:none!important\}/)
 assert.equal(style35(arrive(fresh(true))),'감염자 없는 길을 천천히 걸어 학교까지 왔습니다.')
})

test('34.25 구조 방송은 문장이 차례로 나간 뒤 결과를 보여 주고 건너뛸 수 있다',()=>{
 const d=arrive(fresh());d.road33.inside={v:1,power:true,sheet:true,cast:true,seen:[],taken:[]};d.road33.cast35=d.clock
 const html=air35Panel(d,[],'<i>끝</i>')
 assert.equal(airLines35.length,4);for(const t of airLines35)assert.ok(html.includes(t))
 assert.match(html,/data-action="airSkip35"/);assert.match(html,/<div class="after35">.*<i>끝<\/i><\/div><\/div>$/s)
 const g=read('src/game.js'),css=read('style.css')
 assert.match(g,/if\(opts\.reduced\)scene\.classList\.add\('done35'\)/)
 assert.match(g,/c==='airSkip35'/)
 assert.match(css,/\.air35 \.after35\{display:none\}/);assert.match(css,/\.air35\.done35 \.after35\{display:block\}/)
})

test('34.25 전기를 켜면 밖에서 본관 창에 불이 보인다',()=>{
 assert.match(read('src/school35.js'),/lit\.panel\(/)
 const t=read('src/town35.js')
 assert.match(t,/\['lit',glow\]/);assert.match(t,/o\.userData\.lit35=true;o\.visible=false/)
 assert.match(t,/if\(o\.userData\.lit35\)o\.visible=rooms\.now\.power/)
})

test('34.25 결과 그림에는 길과 기록, 지도 출처만 들어가고 이름은 없다',()=>{
 const d=arrive(fresh()),q=cardData35(d)
 assert.deepEqual(cardSize35,[1080,1350])
 assert.match(q.credit,/OpenStreetMap/)
 assert.ok(q.route.length>100&&q.route.every(([u,v])=>u>=0&&u<=1&&v>=0&&v<=1))
 assert.ok(q.lines.length>=4&&q.lines.every(l=>l.length===2&&l.every(v=>typeof v==='string')))
 assert.deepEqual(Object.keys(q).sort(),['credit','from','head','lines','ratio','route','style','title','to'])
 const calm=cardData35(arrive(fresh(true)))
 assert.equal(calm.head,'감염자 없이 걸은 길');assert.ok(!calm.lines.some(([n])=>n==='처치'))
 const g=read('src/game.js')
 assert.match(g,/a\.download='2050-yeosu-result\.png'/);assert.doesNotMatch(read('src/card35.js'),/prompt\(|name35|nickname/)
})

test('34.25 감염자 없이 걸은 길의 결과에는 처치와 난이도 줄이 없다',()=>{
 const html=result35(arrive(fresh(true)),[])
 assert.doesNotMatch(html,/처치|쓰러진 횟수|난이도|해결한 사건/);assert.match(html,/이동/)
 assert.match(result35(arrive(fresh()),[]),/처치/)
})
