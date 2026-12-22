import test from 'node:test'
import assert from 'node:assert/strict'
import {streetPlan34,sensed34} from '../src/guideMap34.js'
import {newCoast,prepare25} from '../src/drive23.js'
import {startRoad33} from '../src/route33.js'
import {nightShift24} from '../src/handover24.js'
import {trainer34} from '../src/trainer34.js'
import {makeStore} from '../src/storage20.js'

const start=()=>startRoad33(prepare25(nightShift24(newCoast(),8)))
test('34.0 지도는 도보, 차량과 되돌아가는 동선을 같은 기준으로 표시한다',()=>{
 const d=start()
 assert.equal(streetPlan34(d).title,'중앙동 46 m')
 d.seat=0;assert(streetPlan34(d).remaining<26)
 d.seat=-1;d.road33.stage=3
 assert.deepEqual(streetPlan34(d).path.at(-1),{x:-86,z:-144,name:'여서동 진입로'})
 assert.equal(streetPlan34(d).path[1].x,0)
 Object.assign(d,{x:-36,z:-84})
 assert.equal(streetPlan34(d).path[1].x,-69)
 d.road33.stage=8;assert.equal(streetPlan34(d).remaining,0)
})
test('34.0 시야 밖에 있는 적과 쓰러진 적은 위치를 드러내지 않는다',()=>{
 const d=start(),e={x:0,z:5,pace:1}
 assert(sensed34(d,e));d.yaw=Math.PI;assert(!sensed34(d,e))
 e.target={};assert(sensed34(d,e));e.down=1;assert(!sensed34(d,e))
})

test('34.1 멈춤 시간에 따라 안내 강화, 조사와 이동 중 취소, 강제 정지 없음',()=>{
 const d=start(),g=trainer34(),opts={keys:{KeyM:'KeyY'},layout31:'standard'}
 const read=()=>g(d,streetPlan34(d),opts,false,false,'photo33','')
 assert.match(read().text,/WASD/)
 for(const step of [1,2,3]){d.clock=step*150;assert.equal(read().level,step)}
 assert(read().trail);d.clock=900
 assert(read().help);assert.match(read().text,/Y/)
 d.z--;d.clock+=6;assert.equal(read().level,0);assert(d.road33.lessons.moved)
 opts.guide34='survival';assert.equal(read().text,'')
 const store=makeStore(()=>null,true)
 assert(store.write('road33',d));assert(store.get('road33').road33.lessons.moved)
})
test('34.1 조작 모드에 맞는 장전, 공격, 치료, 차량 하차 안내',()=>{
 const d=start(),g=trainer34(),opts={layout31:'keyboard',keys:{KeyA:'KeyV',KeyE:'KeyR'}}
 const read=(touch=false)=>g(d,streetPlan34(d),opts,touch,false,'none','').text
 d.kit.clip[2]=0;assert.match(read(),/R/);assert.match(read(true),/장전 버튼/)
 d.kit.clip[2]=4;d.run24.health=40;assert.match(read(),/붕대/)
 d.foes[0].z=3;d.clock+=5;assert.match(read(),/V/)
 d.seat=0;d.cars[0].z=-321;assert.match(read(true),/하차/)
})
