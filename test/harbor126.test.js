import {move,blocked} from '../src/rules.js'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {setup,hydrate} from '../src/journey.js'
import {explore} from '../src/city.js'
import {order} from '../src/crossing.js'
import {followRoom,indoorAlly} from '../src/followRoom.js'
import {toggleGate,closed} from '../src/shutters.js'
import {detours,needsSurvey,shortcutOpen,survey,useShortcut} from '../src/sideways.js'
import {insidePrompt,operations} from '../src/travel.js'
import {acquire} from '../src/satchel.js'
import {channel,setChannel,logbook} from '../src/rescue.js'
import {pauseAtRadio,guidance} from '../src/approach.js'
import {beginExposure,evasion,shutter} from '../src/exposure.js'

const save=s=>hydrate(JSON.parse(JSON.stringify(s)))
function atRadio(i){
 const s=setup('normal',1,'D')
 setChannel(s,i)
 const p=channel(s)
 Object.assign(s,{x:p.x-1.25,z:p.z,area:'DF',yaw:1.57})
 return s
}
for(let i=0;i<3;i++)test('12.0 · 무전 '+i+'의 자동 정지 15틱과 방향 입력 해제, 직행 무개입',()=>{
 let s=atRadio(i)
 assert.equal(pauseAtRadio(s,false,0,1),false)
 assert.match(guidance(s,{},false,'J'),/J/)
 for(let j=0;j<50;j++,s.tick++)assert.equal(pauseAtRadio(s,true,0,1),j<15)
 assert.equal(s.callDone||false,false)
 s=atRadio(i)
 assert.ok(pauseAtRadio(s,true,0,1))
 assert.equal(pauseAtRadio(s,true,-.25,1),false)
 assert.equal(pauseAtRadio(s,true,0,1),false)
 s.guideCall=false
 for(let j=0;j<90;j++,s.tick++)assert.equal(pauseAtRadio(s,true,0,1),false)
})

test('12.1 · 동료가 셔터 아래에 있으면 보류하고 대열과 대기 명령을 양측에서 복원',()=>{
 const s=setup('normal',1,'A')
 s.started=true;explore(s,'G')
 s.team=['B','E'];s.waiting=false
 s.room.z=-1.78;s.fields.G=[]
 for(let i=0;i<28;i++){s.room.z-=.08;followRoom(s)}
 assert.match(toggleGate(s),/동료/)
 assert.ok(!closed(s.room))
 for(let i=0;i<5;i++){s.room.z-=.08;followRoom(s)}
 assert.match(toggleGate(s),/내렸/)
 order(s);followRoom(s)
 const t=save(s)
 assert.ok(t.waiting&&closed(t.room))
 assert.deepEqual(t.room.formation,s.room.formation)
 assert.ok(indoorAlly(t,0));assert.equal(indoorAlly(t,1),null)
 const start=t.room.formation.people[1].z
 for(let i=0;i<8;i++){t.room.z-=.08;followRoom(t)}
 assert.equal(t.room.formation.people[1].z,start)
 order(t)
 for(let i=0;i<18;i++)followRoom(t)
 const paused=t.room.formation.people[1]
 assert.equal(paused.pace,0)
 assert.ok(paused.z>=-3.16+.34)
 t.room.lock=0
 for(let j=0;j<15;j++)followRoom(t)
 assert.ok(indoorAlly(t,1).z< -3.16)
 const back=save(t)
 assert.ok(!back.waiting)
 assert.deepEqual(back.room.formation,t.room.formation)
})

test('12.3 · 회피 직후 초점을 고정하면 반격 한 번당 기력 12 회복',()=>{
 const s=setup('normal',1,'D')
 Object.assign(s,{yaw:0,pitch:0,energy:60,films:1})
 s.enemies=[{x:s.x,y:s.y,z:s.z-1.33,kind:1,reach:.65}]
 assert.equal(evasion(s,false),null)
 const stamina=s.energy
 assert.equal(beginExposure(s),'')
 assert.ok(s.exposure.rapid&&s.exposure.need<30)
 for(let j=0;j<38;j++){s.tick++;shutter(s,()=>{})}
 assert.equal(s.counters,1);assert.equal(s.energy,stamina+12)
 assert.equal(s.films,0);assert.equal(s.killLog.length,1)
})
const noop=()=>{}
const search=s=>operations(s,{menu:noop,pane:noop,save:noop,say:noop,sound:noop,success:noop,align:noop,clear:noop,album:noop})('search')
for(const [id,p] of Object.entries(detours))test('12.5 · '+p.sign+' 정보, 즉시 개방, 취소와 무료 개방',()=>{
 const s=setup('normal',0,'D')
 s.room={unit:id,x:0,z:1.25,parent:{unit:'A',trip:-1},trip:-1}
 acquire(s,'piece')
 assert.ok(needsSurvey(s));assert.equal(shortcutOpen(s,s.room),false)
 acquire(s,'dockkey')
 assert.ok(shortcutOpen(s,s.room))
 s.gear=[];s.bag={};s.films=0
 s.room.scan=45
 assert.equal(insidePrompt(s)[0],'cancelScan')
 assert.equal(survey(s,true),'cancel')
 assert.ok(needsSurvey(s))
 s.room.scan=45
 for(let j=0;j<44;j++)assert.equal(survey(s,false),'busy')
 assert.equal(survey(s,false),'open');search(s)
 assert.ok(shortcutOpen(s,s.room))
 s.room.z=-3.03
 assert.ok(useShortcut(s))
 assert.equal(s.room.unit,p.exit)
})
test('12.5 · 주방 소등과 비밀 통로, 야간 순찰은 기록을 구분',()=>{
 let r={},s=atRadio(2)
 Object.assign(s,{finish:'escape',exitPath:'dark',trial:true})
 logbook(r,s)
 s.hiddenWalk=true;logbook(r,s)
 s.nightRun=true;logbook(r,s)
 assert.deepEqual(Object.keys(r.runs),['relay2/dark/skip','relay2/kitchen/skip','night/kitchen/skip'])
})
test('12.4 · 고소동 계단은 입구부터 올라갈 수 있고 벽화와 정상 주택은 통과하지 않는다',()=>{
 const s=setup('free',1,'C')
 Object.assign(s,{x:42.03,y:9,z:-82.5})
 for(let i=0;i<160;i++)move(s,0,-.075)
 assert.ok(s.y>11.4&&s.z>=-90.8)
 assert.ok(blocked(40.94,-86)&&blocked(43.07,-86))
 for(let i=0;i<102;i++)move(s,0,.075)
 assert.ok(s.y===9&&s.z> -84)
})
