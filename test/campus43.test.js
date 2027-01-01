import test from 'node:test'
import assert from 'node:assert/strict'
import {valid20} from '../src/storage20.js'
import {newCoast,prepare25,coastTick,action23,broadcast43} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad35,route35,last35,plan35} from '../src/route35.js'
import {wing35,inFrame35} from '../src/street35.js'
import {planInside35,roomIn35} from '../src/relief35.js'
import {floors35Plan} from '../src/roadPanels33.js'
import {button,pane,menu} from '../src/panels.js'
import {intro43,play43,end43} from '../src/campusPanel43.js'
import {newCampus43,tryCampus43,code43,order43,pattern43,radioCode43,stationNum43,amount43,points43,
 direction43,person43,epilogues43,current43,validCampus43,validEnds43} from '../src/campus43.js'
const copy=d=>JSON.parse(JSON.stringify(d))
function gate(seed=2050,old=false){
 const d=startRoad35(prepare25(nightShift24(newCoast(),8)),seed%4,seed)
 Object.assign(d,{x:route35[last35].x,z:route35[last35].z})
 d.road33.stage=last35;d.road33.arrived=true;d.road33.stroll35=true
 if(old){d.road33.inside={v:1,power:true,sheet:true,cast:true,taken:[2,3,5],seen:[]};d.road33.cast35=0}
 return d
}
function walk(d){
 const mark=current43(d.road33)
 let t=0
 while(t++<1850){
  if(action23(d)[0]==='campus43')return t
  const plan=plan35(d),p=plan.path.find((q,i)=>i&&(i===plan.path.length-1||Math.hypot(q.x-d.x,q.z-d.z)>.5))
  assert(p,mark.id+' 경로')
  coastTick(d,0,1,false,false,Math.atan2(p.x-d.x,d.z-p.z))
  if(t%100===0)assert(valid20('road35',copy(d)),mark.id+' '+t)
 }
 assert.fail(mark.id+'에서 멈춤 '+roomIn35(d)?.id+' '+inFrame35(wing35,d.x,d.z)+' '+JSON.stringify(plan35(d).path.slice(0,4)))
}
function answer(c,k,ending=3){
 const i=c.part
 return [k%3,order43(c)[i],i?amount43(c):'kit',c.priority,pattern43(c)[i],c.dial===stationNum43(c)?'tune':c.dial<stationNum43(c)?'plus':'minus',
  i===3?ending===0?'direct':'network':radioCode43(c)[i],i<3?person43(c).item:0,c.grid===points43(c)[i]?'right':direction43(c.grid,points43(c)[i]),ending][c.step]
}
function attempt(d,choice){
 const c=d.road33.campus43,cmd=code43(c,choice),out=tryCampus43(d,cmd)
 assert(out&&!out.bad,cmd+' '+(out?.note||'없음'))
 if(out.event==='cast')broadcast43(d)
 assert.equal(tryCampus43(d,cmd),null,'중복 입력 차단 '+cmd)
 assert(valid20('road35',copy(d)),cmd+' 저장 불가')
 return out
}
test('43.5 본관 안내만 따라 걸어서 정문부터 열 단계와 방송, 결말까지',()=>{
 let d=gate();const route=[],events=[]
 assert.match(intro43(d,button),/한려초, 마지막 무전/)
 assert(newCampus43(d));assert(!newCampus43(d))
 while(current43(d.road33)){
  const mark=current43(d.road33),cost=walk(d)
  assert.equal(roomIn35(d).id,mark.room)
  route.push(mark.room)
  assert.equal(planInside35(d).task.id,mark.id)
  assert.match(floors35Plan(d),/작전 순서/)
  assert(cost>0)
  let round=0
  do{
   const c=d.road33.campus43,key=answer(c,1)
   const html=play43(d,button,pane)
   assert(html.includes('"'+code43(c,key)+'"'),code43(c,key)+' 조작 누락')
   const out=attempt(d,key);if(out.event)events.push(out.event)
   d=copy(d)
   if(out.advance)break
   assert(++round<50)
  }while(true)
 }
 assert.deepEqual(route,['lobby','power','clinic','cafe','class','library','science','studio','shelter','class','lobby'])
 assert.deepEqual(events,['power','sheet','cast']);assert(d.road33.cast35>0)
 assert.equal(d.road33.campus43.choice,3);assert.match(end43(d,button,'',[3]),/여수의 희망/)
})
test('43.5 다섯 갈래 결말과 기존 방송 기록, 오류 복구 및 선택 항목 잠금',()=>{
 for(let n=0;n<15;n++){
  const d=gate(1+n,true),a=d.road33
  d.weather=n%3===0?'rain':'sun';d.night=n%3===1
  assert(newCampus43(d))
  const c=a.campus43
  let turns=0
  while(c.step<10){
   if(c.step===1&&!c.part){
    const fail=code43(c,(order43(c)[0]+1)%3)
    assert(tryCampus43(d,fail).bad);assert(tryCampus43(d,fail).bad);assert.equal(c.part,0)
    assert.match(play43(d,button,pane),/suggest43/)
   }
   if(c.step===9){
    const save=a.inside.taken;a.inside.taken=[]
    assert(!validEnds43(a)[4]);assert.equal(tryCampus43(d,code43(c,4)),null)
    if(n%5===0)assert(!validEnds43(a)[3])
    a.inside.taken=save
   }
   const out=attempt(d,answer(c,n,n%5))
   assert(!out.event,'이미 마친 세 임무는 중복 기록하지 않는다')
   assert(++turns<60)
  }
  assert.equal(a.cast35,0);assert.equal(c.choice,n%5);assert(end43(d,button,'',[]).includes(epilogues43[n%5][0]))
 }
})
test('43.5 이전 버전 도착 기록, 손상된 차례·번호·중복 수집·지나친 수치',()=>{
 const d=gate()
 assert.equal(current43(d.road33),null);assert(valid20('road35',copy(d)))
 assert(newCampus43(d))
 for(const broken of [{step:11},{step:1,part:3},{grid:-1},{dial:10},{tries:'-1'},{choice:3},{start:1e12},{help:'yes'},{v:2}]){
  const x=copy(d);Object.assign(x.road33.campus43,broken);assert(!validCampus43(x));assert(!valid20('road35',x))
 }
 for(const endings43 of [[0,0],[1,5],['a']])assert(!valid20('best',{endings43}))
 assert(valid20('best',{endings43:[0,1,2,3,4]}))
})

test('43.6 방송 직후에도 작전 이어하기를 우선 표시하고 결말 뒤에만 학교 작전을 다시 연다',()=>{
 const d=gate(521),a=d.road33
 const home=()=>menu(null,'normal','','',{keys:{}},false,null,d)
 assert(!newCampus43(d,true))
 assert(newCampus43(d))
 while(a.campus43.step<7)attempt(d,answer(a.campus43,1))
 assert(a.inside.cast)
 assert.match(home(),/data-action="resume35">구조 작전 이어하기<em>한려초 · 8\/10단계/)
 assert(home().indexOf('data-action="resume35"')<home().indexOf('data-action="route35"'))
 assert(!newCampus43(d,true),'끝내지 않은 작전을 덮어쓰지 않는다')
 while(a.campus43.step<10)attempt(d,answer(a.campus43,1))
 assert.match(end43(d,button,'',[3]),/campusAgain43/)
 const done=copy(d)
 for(const [change,taken] of [[{mode:1},[]],[{choice:4,archive:3},[2,5]],[{},{}],[{},'235']]){
  const invalid=copy(done)
  Object.assign(invalid.road33.campus43,change)
  invalid.road33.inside.taken=taken
  assert(!validCampus43(invalid))
  assert(!valid20('road35',invalid))
 }
 assert(!newCampus43(d))
 const ride=copy(d);ride.seat=0
 assert(!newCampus43(ride,true))
 assert(!end43(ride,button,'',[3]).includes('campusAgain43'))
 assert(newCampus43(d,true));assert(!newCampus43(d,true))
 assert.equal(a.campus43.step,0);assert.notEqual(a.campus43.seed,done.road33.campus43.seed)
 assert(valid20('road35',copy(d)))
 assert.match(home(),/구조 작전 이어하기/)
 delete done.road33.campus43
 const after=copy(d);delete after.road33.campus43
 assert.deepEqual(after,done,'도착 시각과 위치, 방송 기록, 장비와 수집품 보존')
 while(a.campus43.step<10)assert(!attempt(d,answer(a.campus43,1,2)).event)
 assert.equal(a.campus43.choice,2)
 assert.match(end43(d,button,'',[2,3]),/발견한 결말 2\/5/)
 assert.equal(a.cast35,done.road33.cast35)
})

test('43.6.2 도착 직후 도보·탑승 상태와 저장된 단계에 맞는 선택지만 표시한다',()=>{
 const d=gate(),saved=copy(d)
 for(const alt of [{seat:0},{flight43:{active:true}}]){
  const v={...copy(d),...alt}
  assert.doesNotMatch(intro43(v,button),/data-action="campusStart43"/)
  assert.match(intro43(v,button),/내린 뒤/)
  assert.equal(newCampus43(v),false)
 }
 const first=intro43(d,button)
 assert.equal((first.match(/data-action="campusStart43"/g)||[]).length,1)
 assert(first.includes('구조 작전 시작 · 10단계 · 결말 '+epilogues43.length+'개'))
 assert.match(first,/하던 단계부터/)
 assert.deepEqual(copy(d),saved)
 assert(newCampus43(d))
 walk(d)
 attempt(d,1)
 const resumed=copy(d)
 assert(valid20('road35',resumed))
 const again=intro43(resumed,button)
 assert.match(again,/data-action="resume"/)
 assert.match(again,/구조 작전 계속하기 · 2\/10/)
 assert(again.includes(current43(d.road33).goal))
 assert.doesNotMatch(again,/data-action="campusStart43"/)
 assert.equal(newCampus43(resumed),false)
 assert.deepEqual(resumed.road33.campus43,d.road33.campus43)
})
