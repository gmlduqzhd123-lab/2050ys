import test from 'node:test'
import assert from 'node:assert/strict'
import {prepare25,newCoast,action23} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {wing35,place35} from '../src/street35.js'
import {startRoad35,route35,plan35} from '../src/route35.js'
import {startRoad33,goal33} from '../src/route33.js'
import {streetPlan34,miniMap34,lightsLabel44} from '../src/guideMap34.js'
import {trainer34,guidanceLevel34} from '../src/trainer34.js'
import {visitStart44} from '../src/visit44.js'
import {sites44,target44} from '../src/guide44.js'
import {respond44,tag44,track44,park44,begin44} from '../src/fourth44.js'
import {newCampus43} from '../src/campus43.js'
import {roadPanel33} from '../src/roadPanels33.js'
import {button} from '../src/panels.js'
import {guided44,missionLine44,objective44,landmark44,secondary44} from '../src/missionHint44.js'
import {valid20} from '../src/storage20.js'

const base=()=>prepare25(nightShift24(newCoast(),8))
const school=()=>visitStart44(base(),'start',44081)
const move=(d,t)=>Object.assign(d,{x:t.x,z:t.z})
function read(d,guide=trainer34(),opts={},touch=false,mini=true,aim=false){
 const plan=streetPlan34(d),[actionId,action,reason]=action23(d),wait=actionId==='wait'?reason:''
 const tip=guide(d,plan,opts,touch,aim,actionId,'')
 if(!guided44(d,plan,guidanceLevel34(opts)))return null
 return missionLine44(d,plan,tip,{actionId,action,wait},touch,opts,mini)
}
function complete(d,key){
 const a=d.road33
 move(d,target44(a))
 assert.equal(action23(d)[0],'signal44')
 assert(respond44(d,tag44(a.fourth44,key)))
}

test('지도 유무와 무관하게 한려초까지 안내한다. 해안과 최소 안내의 원래 목표는 보존한다',()=>{
 for(const d of [startRoad35(base(),1,601),startRoad33(base())]){
  const fresh=read(d),noMap=read(d,trainer34(),{},true,false)
  assert.match(fresh.order,/한려초/);assert(fresh.way);assert.equal(fresh.range,'')
  assert.match(noMap.order,/한려초/);assert.match(noMap.range,/\d+ m/)
  assert.equal(read(d,trainer34(),{guide34:'survival'}),null)
  assert.equal(read(d,trainer34(),{coach:false}),null)
  assert.equal(read(d,trainer34(),{guide34:'normal'}).order,fresh.order)
 }
 assert(!guided44(base(),null,'friendly'))
})

test('학교로 가는 동안에는 긴 무전 기록이나 지도 그림보다 다음 경유지가 먼저 보인다',()=>{
 for(const d of [startRoad35(base(),1,601),startRoad33(base())]){
  for(const touch of [true,false]){
   const panel=roadPanel33(d,button,true,{},touch),goal=goal33(d)
   assert(panel.includes('다음 목적지</strong><span>'+goal+'</span>'))
   assert(panel.indexOf(goal)<panel.indexOf('class="road33'))
   assert.equal(panel.split(goal).length,2)
   assert.doesNotMatch(panel,/undefined|NaN/)
  }
 }
})

test('목표마다 장소와 행동이 있고, 진행 중인 임무의 안내가 멈추거나 사라지지 않는다',()=>{
 for(const t of Object.values(sites44)){
  const label=objective44(t)
  assert(label.length>=7&&label.length<=22,t.id+' '+label)
  assert(!/undefined|정답|null/.test(label))
 }
 const d=school(),guide=trainer34()
 for(const dt of [0,90,149,230,500,1250,5200]){
  d.clock=900+dt
  const view=read(d,guide)
  assert.match(view.order,/유리문 살피기/)
  assert.equal(view.ready,false)
  assert.match(view.way,/^[↑↗→↘↓↙←↖]$/)
 }
 assert(valid20('road35',d))
})

test('실제로 조사할 수 있을 때만 화살표가 현재 키나 터치 버튼 안내로 바뀐다',()=>{
 const d=school(),guide=trainer34()
 assert(!read(d,guide).ready)
 move(d,sites44.glass)
 for(const k of ['S','E','U']){
  const view=read(d,guide,{keys:{KeyS:'Key'+k}})
  assert(view.ready);assert.equal(view.order,action23(d)[1]);assert.equal(view.way,k)
 }
 const touch=read(d,guide,{},true)
 assert(touch.ready);assert.equal(touch.way,'');assert(touch.order.includes(action23(d)[1]))
 assert.equal(read(d,guide,{hints43:false}).way,'')
 d.jump25=4;assert(!read(d,guide).ready);delete d.jump25
 complete(d,'receive')
 assert.match(read(d,guide).order,/전기실/)
 assert(!read(d,guide).ready)
})

test('같은 틱과 같은 장 안에서 목표가 바뀌어도 지도와 목표 줄이 곧바로 일치한다',()=>{
 const d=school(),c=d.road33.fourth44,guide=trainer34()
 for(const k of ['receive','radio','pause'+track44(c),'capture'])complete(d,k)
 move(d,sites44.bench)
 const map=miniMap34(()=>({getContext:()=>null}),()=>{})
 assert.equal(map(d,{map34:false}).task,sites44.bench)
 assert(read(d,guide).ready)
 complete(d,'drawer')
 assert.equal(map(d,{map34:false}).task,sites44.blinds)
 const view=read(d,guide,{},false,false)
 assert.match(view.order,/2층 도서실/);assert.equal(view.way,plan35(d).arrow)
 assert.match(view.range,/m.*4\/10/)
 complete(d,'raise')
 assert.match(read(d,guide).order,/불빛 기록/)
})

test('막힘 힌트는 진행 시계로 8초와 20초에만 잠시 표시하며 회전이나 제자리걸음에는 초기화하지 않는다',()=>{
 const d=school(),guide=trainer34()
 const at=t=>{d.clock=900+t;return read(d,guide,{keys:{KeyM:'KeyJ'}}).hint}
 assert.equal(at(0),'')
 for(let i=4;i<240;i+=4){
  d.yaw+=.28;d.x+=i%8?.25:-.25
  assert.equal(at(i),'')
 }
 assert(at(240));assert.equal(at(240),at(240));assert(at(389));assert.equal(at(390),'')
 assert.equal(at(599),'');assert.match(at(600),/J 키로 지도/)
 assert.equal(at(751),'');assert.equal(at(9000),'')
 assert.equal(at(0),'')
 assert(at(249));move(d,place35(wing35,-20.025,6))
 assert.equal(at(250),'')
 assert.equal(at(460),'')
 read(d,guide,{},false,true,true)
 assert.equal(at(550),'')
 assert.equal(read(d,guide,{guide34:'normal'}).hint,'')
})

test('현재 층과 목적지, 한려관 안팎에 맞는 힌트만 표시하고 정답은 알려 주지 않는다',()=>{
 const d=school()
 move(d,sites44.bench);assert.match(landmark44(d,sites44.blinds),/계단.*2층/)
 move(d,place35(wing35,25,-8.65));assert.match(landmark44(d,sites44.fuse),/1층/)
 move(d,sites44.blinds);assert.match(landmark44(d,sites44.loft),/나무 계단/)
 move(d,sites44.beds);assert.match(landmark44(d,sites44.medic),/나가세요/)
 move(d,sites44.goal);assert.match(landmark44(d,sites44.beds),/한려관/)
})

test('이전 임무와 새 임무 전환, 저장 후 재개에서 이전 목표와 힌트가 남지 않는다',()=>{
 const d=school(),guide=trainer34()
 assert.match(read(d,guide).order,/유리문/)
 assert(park44(d));assert.match(read(d,guide).order,/발전기/)
 assert(newCampus43(d));assert.match(read(d,guide).order,/안내대/)
 assert(begin44(d,'back'));assert.match(read(d,guide).order,/유리문/)
 const saved=JSON.stringify(d),resumed=JSON.parse(saved)
 assert(valid20('road35',resumed));assert.match(read(resumed,guide).order,/유리문/)
 assert.equal(JSON.stringify(resumed),saved)
})

test('정문에서 차가 움직일 때는 제동을, 멈춘 뒤에는 걸어서 들어가도록 안내한다',()=>{
 const d=startRoad35(base(),0,506)
 d.seat=0;d.road33.stage=route35.length-2
 move(d.cars[0],route35.at(-1))
 d.cars[0].v=3
 assert.match(read(d).order,/멈추기/)
 assert.match(read(d,trainer34(),{},true).order,/제동/)
 d.cars[0].v=0
 assert.match(read(d).order,/내려서|내릴 수/)
})

test('보조 줄은 목표를 중복하지 않고, 전투와 무전 및 실제 조사 결과에 양보한다',()=>{
 const t=sites44.glass,g={hint:'문 안으로 들어가세요',way:'↑'}
 const note=(attrs={},line='',fight=false)=>secondary44(g,{onFoot:true,text:line,...attrs},t,{},line,fight)
 assert.equal(note({text:'화살표를 따라가세요'}),g.hint)
 assert.equal(note({},t.goal),'')
 assert.equal(note({text:'이동'},'',true),'')
 assert.equal(note({},'전지를 연결했어요',true),'전지를 연결했어요')
 for(const k of ['cue','jam','now','help'])assert.equal(note({text:'위험',[k]:true},'',true),'위험')
 assert.equal(secondary44(null,null,null,{},'해안 무전',false),'해안 무전')
 assert.equal(secondary44(g,{text:'↑ 앞으로 이동'},null,{},'',false),'앞으로 이동')
 assert.equal(secondary44(g,{text:'앞으로 이동',cruising:true},null,{},'',false),'')
})

test('지도 맨 위에도 현재 방에 맞는 다음 행동과 사용 중인 키를 보여 준다',()=>{
 const d=school(),opts={keys:{KeyS:'KeyU'}}
 const page=(touch=false)=>roadPanel33(d,button,true,opts,touch)
 const open=page()
 assert(open.includes('nextMove44')&&open.indexOf('nextMove44')<open.indexOf('inner35'))
 assert.match(open,/유리문 살피기/);assert.doesNotMatch(open,/학교 정문까지 약 0.0 km/)
 move(d,sites44.glass)
 assert.match(page(),/U 키를 누르세요/)
 assert.match(page(true),/‘유리문 살피기’ 버튼/)
 complete(d,'receive')
 assert.match(page(),/1층 전기실에서 전지 연결하기/)
 assert.doesNotMatch(page(),/U 키를 누르세요/)
})

test('유도등 막판과 상자 착지 대기·시간제한을 푼 재도전을 구분한다',()=>{
 const d=school(),c=d.road33.fourth44
 const info=(mini,actionId='none',wait='')=>missionLine44(d,plan35(d),{delay:1},{actionId,wait,action:''},true,{},mini)
 Object.assign(c,{step:8,part:1,remaining:301})
 let g=info(true)
 assert(!g.urgent);assert.equal(g.range,'');assert.match(lightsLabel44(c),/11초 · 1\/3/)
 c.remaining=299
 g=info(true)
 assert(g.urgent);assert.match(g.range,/10초 · 1\/3/);assert(!g.hint)
 assert.match(lightsLabel44(c),/^(북풍|서풍)$/)
 c.assist=true;assert.match(lightsLabel44(c),/풍 · 1\/3/);assert(!info(false).urgent);assert.doesNotMatch(info(false).range,/초/)
 Object.assign(c,{step:9,part:0,phase:0})
 move(d,sites44.drop)
 const wait=action23(d)
 assert.equal(wait[0],'wait')
 for(const mini of [false,true]){
  const timer=info(mini,wait[0],wait[2])
  assert(timer.ready&&!timer.way&&!timer.hint);assert.match(timer.range,/착지까지 14초/)
 }
 c.phase=420
 assert.match(read(d,trainer34(),{},true).order,/‘상자 열기’를 누르세요/)
})

test('도우미가 꺼져 있거나 캠페인이 끝난 뒤 할 일이 없으면 목표 줄을 억지로 만들지 않는다',()=>{
 const d=school()
 const a=d.road33
 assert(park44(d));a.inside={power:true,sheet:true,cast:true,taken:[],seen:[]}
 assert.equal(plan35(d).task,undefined)
 assert.equal(read(d),null)
 const pure=startRoad35(base(),1,2200)
 pure.field25.optic=true
 assert.equal(read(pure),null)
})
