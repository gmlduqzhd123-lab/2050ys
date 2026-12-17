import test from 'node:test'
import assert from 'node:assert/strict'
import {setup,hydrate} from '../src/journey.js'
import {arm,weaponPanel,collectWeapon} from '../src/armory.js'
import {kitOrder,provision,service,spend} from '../src/supplies18.js'
import {newTrip,arrive,focus18,chart18,expeditionTick} from '../src/campaign18.js'
import {inside18,ids18} from '../src/district18.js'
import {makeStore,readMain,read20,readArchive,prefix,valid20} from '../src/storage20.js'
import {improve20,gate20,goals20,useSide20,today20,meets20,best20,annex20} from '../src/survival20.js'
import {lessons,explorer20,stops,worksheet20} from '../src/explore20.js'
import {bagPanel} from '../src/panels.js'
function expedition(c='G'){
 const s=setup('normal',24,'D')
 arm(s);newTrip(s);arrive(s,c)
 return s
}
const disk=()=>{
 const map=new Map()
 return {setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k),getItem:k=>map.get(k)??null}
}
for(const c of ids18){
 test(c+' 19.6 수색 복구와 무기 단축키',()=>{
  const s=expedition(c),id=s.expedition18.drops[0].id
  s.slots=[0,1,2];s.room.z=17
  assert(collectWeapon(s,id))
  assert.deepEqual(kitOrder(s),[0,id]);assert.match(weaponPanel(s),/1·2으로 교체/)
  assert.equal(read20(structuredClone(s),true).loadout.selected,id)
 })
 test(c+' 별실 출입과 물자 한 번만 지급',()=>{
  const s=expedition(c)
  assert.equal(useSide20(s,'annex20'),'')
  Object.assign(s.room,gate20)
  assert(useSide20(s,'annex20'));assert.equal(s.room.unit,annex20[c])
  s.room.z=1.24;assert(useSide20(s,'cache20'));assert.equal(useSide20(s,'cache20'),'')
  s.room.z=-2.1;assert(useSide20(s,'shortcut20'))
  assert(inside18(c,s.room.x,s.room.z,.44))
  assert(read20(s,true).expedition18.looted20)
 })
 test(c+' 지도 선택과 도착 해제',()=>{
  const s=expedition(c)
  const html=chart18(s)
  for(const [k,p] of goals20(s)){
   assert(html.includes('target20:'+k))
   s.expedition18.pin20=k;assert.deepEqual(focus18(s).goal,p)
  }
  s.expedition18.pin20='gate';Object.assign(s.room,gate20);expeditionTick(s)
  assert.equal(s.expedition18.pin20,undefined)
 })
 test(c+' 봉쇄선 전용 정비 및 임무',()=>{
  const s=expedition(c)
  s.bagTab=3
  const html=bagPanel(s)
  assert.match(html,/경계등/);assert.doesNotMatch(html,/watch:|supplyRoute:|진남관 별실/)
 })
 test(c+' 손상된 적 배열 거부',()=>{
  const s=expedition(c);s.fields[c]=[null]
  assert.equal(read20(s,true),null);assert.equal(hydrate(s),null)
 })
 for(const k of ['drops','crates','crew','record']){
  test(c+' 손상된 '+k+' 거부',()=>{
   const s=expedition(c);s.expedition18[k]=[null];assert.equal(read20(s,true),null)
  })
 }
}
for(const key of stops)test(key+' 학생용 관찰 과제와 활동지',()=>{
 const x=explorer20(true,[key])
 const [,q,answers,i,why]=lessons[key]
 assert(answers[i]);assert.equal(new Set(answers).size,3)
 assert(worksheet20(x).includes(q));assert(!worksheet20(x).includes(why))
 x.done.push(key);x.notes[key]='<script>bad()</script>'
 assert(worksheet20(x).includes(why));assert(!worksheet20(x).includes('<script>'))
})
test('본편은 오류가 있는 필드와 충돌 중인 지점을 걸러낸다',()=>{
 const current=setup('normal',18),bad={...current,fields:{K:[null]}}
 assert.equal(readMain({current:bad}),null)
 assert.deepEqual(readMain({current,points:[bad,null]}).points,[])
})
test('일회용 게임은 기존 저장소를 한 번도 열지 않는다',()=>{
 let calls=0
 const s=makeStore(()=>{calls++},true)
 s.write('level','hard');assert.equal(s.get('level'),'hard');assert.equal(s.replace({}),false);assert.equal(calls,0)
})
test('디스크 불가 시 탭에 계속 유지',()=>{
 const store=makeStore(()=>{throw Error()})
 assert.equal(store.write('level','free'),false)
 assert.equal(store.get('level'),'free');assert(store.failed)
})
test('독립적인 백업 내보내기와 가져오기, 다른 앱 데이터 보존',()=>{
 const d=disk(),s=makeStore(()=>d)
 d.setItem('other','external')
 s.write('slot',{current:setup('normal',77)})
 s.write('outpost18',expedition('L'))
 const data=readArchive(s.exportFile())
 assert.equal(data.slot.current.seed,77);assert.equal(data.outpost18.room.field,'L')
 s.replace({});assert.equal(s.get('slot'),null);assert.equal(d.getItem('other'),'external')
 s.replace(data);assert.equal(s.get('slot').current.seed,77)
})
test('불완전한 백업을 덮어쓰지 않는다',()=>{
 const d=disk(),s=makeStore(()=>d)
 s.write('level','free')
 const put=d.setItem;d.setItem=(k,v)=>{if(v==='"hard"')throw Error();put(k,v)}
 assert.equal(s.replace({level:'hard'}),false);assert.equal(d.getItem(prefix+'level'),'"free"')
 for(const data of [{token:'external'},{level:'<script>'},{prefs:{keys:{KeyS:'X'}}},{slot:null,unknown:1}])assert.throws(()=>readArchive(JSON.stringify({format:'ys2050-1',data})))
 assert(!valid20('best',{album:'A'}))
})
test('한 칸에 무기 개조 한 개, 부품 비용과 정비',()=>{
 const s=expedition()
 s.parts18=5;s.loadout.owned.push(4);s.loadout.selected=4;provision(s,4)
 assert(improve20(s,'bench'));assert(!improve20(s,'bench'));assert(improve20(s,'edge'));spend(s,4)
 assert.equal(s.stock[4].wear,98);assert(improve20(s,'speed'))
 assert.equal(s.expedition18.mods20[4],'speed');assert.equal(s.parts18,1)
 s.stock[4].wear=10;service(s,4,'repair');assert.equal(s.stock[4].wear,95)
 assert(!improve20(s,'light'))
})
test('구조대 지원과 거점 강화가 다음 구역에 유지됨',()=>{
 const s=expedition();s.parts18=4
 assert(improve20(s,'clinic'));assert(improve20(s,'light'))
 s.hp=44;assert(improve20(s,'care'));assert.equal(s.hp,79);assert(!improve20(s,'care'))
 assert(!improve20(s,'aid'));s.expedition18.crew.push('G')
 assert(improve20(s,'aid'));assert(improve20(s,'feed'));assert(!improve20(s,'feed'))
 arrive(s,'K');assert.equal(s.expedition18.cures,2);assert(s.expedition18.base20.light)
})
test('날짜별 고정 과제, 세 조건 모두 검증, 개인 최고만 보존',()=>{
 const d=today20(new Date(2026,11,18,0,1))
 assert.deepEqual(d,today20(new Date(2026,11,18,23,59)))
 assert.notDeepEqual(d,today20(new Date(2026,11,19)))
 const s=expedition(d.c)
 for(let goal=0;goal<3;goal++){
  s.daily20={...d,goal};assert(!meets20(s))
  if(goal===0)s.expedition18.aided=true
  if(goal===1)s.expedition18.crates.forEach(b=>b.used=true)
  if(goal===2)s.expedition18.looted20=true
  assert(meets20(s))
 }
 s.tick=s.begin+510;assert.equal(best20({[d.date]:315},s)[d.date],315)
 assert.equal(best20({},s)[d.date],510)
})
