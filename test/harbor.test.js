import {mergeBindings} from '../src/controls.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {advancePressure,signal,deploy,radioTick,drawnByRadio,sensors,relativeSound} from '../src/listening.js'
import {lightCycle,evening,lightState} from '../src/evening.js'
import {setup,hydrate} from '../src/journey.js'
import {ai,dist,pursuitWaypoint,blocked,sight,roads} from '../src/rules.js'

const start=(mode='normal')=>{let s=setup(mode,0);s.started=true;return s}
test('녹음기 예약, 유인, 충전, 재사용은 시뮬레이션 시계에 맞춘다',()=>{
 let s=start(),pulses=[]
 assert.ok(deploy(s));assert.equal(signal(s).state,'waiting')
 assert.equal(deploy(s),false)
 for(let tick=1;tick<=960;tick++){
 s.tick=tick;radioTick(s,()=>pulses.push(tick))
 if(tick===89||tick===169||tick===701)s=hydrate(JSON.parse(JSON.stringify(s)))
 if(tick===90||tick===299)assert.equal(signal(s).state,'playing')
 if(tick===300||tick===959)assert.equal(signal(s).state,'cool')
 }
 assert.deepEqual(pulses,[90,120,150,180,210,240,270])
 assert.ok(deploy(s))
})
test('보관소와 은신 중, 연습과 자유 탐험에서는 녹음기를 사용하지 않는다',()=>{
 for(let props of [{room:{trip:-1}},{hide:true},{started:false},{mode:'free'},{hop:11}]){
 assert.equal(deploy(Object.assign(start(),props)),false)
 }
})
test('주인공이 바로 앞에 있으면 녹음기보다 추격을 우선한다',()=>{
 let s=start();deploy(s);s.tick=98
 let e={x:s.x+8,z:s.z,kind:0}
 assert.ok(drawnByRadio(s,e,8,true))
 assert.equal(drawnByRadio(s,e,1.21,true),false)
 e.x+=10;assert.equal(drawnByRadio(s,e,18,false),false)
 e.kind=2;assert.ok(drawnByRadio(s,e,18,false))
})
test('감염자가 소리의 위치로 이동하고 재생 종료 후 수색으로 전환한다',()=>{
 let s=start(),r=roads.find(r=>r.id==='AD')
 Object.assign(s,r.point(35),{area:r.id})
 let e=Object.assign(s.enemies[2],r.point(43),{face:Math.PI/2})
 s.enemies=[e];deploy(s)
 Object.assign(s,r.point(22))
 let before=dist(e,s.recorder)
 for(s.tick=90;s.tick<291;s.tick++)ai(s,0,()=>{})
 assert.equal(e.ai,'listen');assert.ok(dist(e,s.recorder)<before-3)
 s.tick=301;ai(s,0,()=>{});assert.equal(e.ai,'search')
})
test('좌우 음향과 방향 표시는 같은 방위각을 사용하고 벽 너머 소리는 작아진다',()=>{
 let s=start(),e={x:6,z:11,y:0,kind:0}
 assert.equal(relativeSound(s,e).pan,1)
 s.yaw=Math.PI;assert.equal(relativeSound(s,e).pan,-1)
 let normal=sensors(s,[e],()=>true)[0],wall=sensors(s,[e],()=>false)[0]
 assert.ok(wall.strength<normal.strength)
 assert.equal(sensors(s,[{...e,x:10}],()=>false).length,0)
 assert.equal(sensors(s,[{...e,kind:3}],()=>true).length,0)
})
test('여럿이 접근하면 가장 가까운 감염자보다 붙잡으려는 감염자를 먼저 알린다',()=>{
 let s=start(),e={x:2,z:11,y:0,kind:0,ai:'walk'}
 let a=sensors(s,[e,{...e,x:2.1,reach:.5},{...e,x:5,ai:'chase'},{...e,x:8}],()=>true)
 assert.equal(a.length,3);assert.equal(a[0].priority,4);assert.equal(a[1].priority,3)
})
test('접근한 감염자는 주인공 안으로 계속 파고들지 않는다',()=>{
 let s=start(),e=s.enemies[2]
 Object.assign(e,{x:0,z:9,y:0,face:Math.PI,ai:'chase',since:0,last:0,tx:0,tz:11})
 s.enemies=[e]
 for(s.tick=1;s.tick<43;s.tick++)ai(s,0,()=>{})
 assert.ok(dist(s,e)>=.76);assert.equal(s.contact,1)
})
test('가려진 추격 목표는 충돌하지 않는 우회 지점을 잡는다',()=>{
 let e={x:-11,z:-6,y:0,ai:'chase'},to={x:9.8,z:-6,y:0}
 assert.equal(sight(e,to),false)
 let p=pursuitWaypoint(e,to)
 assert.notEqual(p,to);assert.ok(!blocked(p.x,p.z)&&sight(e,p,.6,.6,.3))
})
test('오래 추격당한 뒤 회복 시간은 일반 난이도에만 적용한다',()=>{
 for(let mode of ['story','normal','hard','last']){
 let s=start(mode)
 for(let i=0;i<120;i++){s.tick++;advancePressure(s,1,3)}
 for(let i=0;i<160;i++){s.tick++;advancePressure(s,0,12)}
 assert.equal(s.quietUntil>s.tick,['story','normal'].includes(mode))
 }
})
test('자동 노을과 밤 전환은 단조롭고 고정 시간대와 정전을 구분한다',()=>{
 let s=start(),before=-1
 for(let i=0;i<=18000;i+=30){
 s.tick=i;let u=evening(s);assert.ok(u>=before&&u<=1);before=u
 }
 assert.equal(evening(s,false,'sunset'),0);assert.equal(evening(s,false,'night'),1)
 Object.assign(s,{eventId:0,eventUntil:18100})
 lightState(s,1,false,'night');assert.ok(lightCycle.power.value<.1)
 s.tick=18100;lightState(s,2,false,'night');assert.equal(lightCycle.power.value,1)
})
test('달리기와 걷기의 몸통, 목과 양팔 관절 데이터가 순환한다',()=>{
 let clips=JSON.parse(readFileSync('src/stride.json'))
 for(let clip of Object.values(clips)){
 assert.equal(clip.length,48)
 for(let row of clip)assert.ok(row.length===22&&row.every(Number.isFinite))
 for(let j=9;j<22;j++)assert.ok(Math.abs(clip[0][j]-clip[47][j])<.01)
 }
})
test('3.0에서 G를 길 찾기에 할당한 경우 새 유인음이 그 키를 덮어쓰지 않는다',()=>{
 const labels={KeyG:1,KeyW:1,KeyF:1}
 assert.deepEqual(mergeBindings(labels,null),{})
 assert.deepEqual(mergeBindings(labels,{KeyF:'KeyG'}),{KeyF:'KeyG',KeyG:'KeyF'})
 assert.deepEqual(mergeBindings(labels,{KeyG:'KeyI',KeyW:5,KeyF:'KeyH'}),{})
})
