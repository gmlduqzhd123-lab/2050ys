import test from 'node:test'
import assert from 'node:assert/strict'
import {sameGrip42,resizeQueue42} from '../src/viewport42.js'
import {poseRate42,crowd42,simple42} from '../src/poseBudget35.js'
import {detail42,suggest42} from '../src/detail42.js'
import {gpuSample42,frameBudget35} from '../src/frameBudget35.js'
import {switch42,current42,remember42,floatZone42} from '../src/profile42.js'
import {validPrefs} from '../src/storage20.js'
import {steps37} from '../src/locomotion37.js'
import {movementStick} from '../src/stick317.js'

test('42.0 주소 표시줄 변화 100회 동안 전진과 후진을 유지하고 실제 회전은 해제한다',()=>{
 const stick=movementStick()
 assert(stick.begin(7));assert(!stick.begin(11))
 for(let i=0;i<100;i++){
  const h=i%2?390:418
  assert(sameGrip42(844,h,844,808-h))
  const z=i%2?1:-1
  stick.move(7,.02,z,true);stick.tick()
  assert.equal(Math.sign(stick.z),z)
  assert(!stick.release(11));assert(stick.running)
 }
 assert(!sameGrip42(844,390,390,844))
 assert(!sameGrip42(1180,820,600,820))
 assert(stick.release(7));assert.equal(stick.z,0)
})
test('42.1 연속 크기 변경 시 버퍼 재할당은 한 번, 화면 회전은 즉시 반영',()=>{
 const q=resizeQueue42(844,390)
 for(let i=1;i<=48;i++){q.request(844,390+i,i*12);assert(!q.ready(i*12+10))}
 assert(q.ready(700));assert(!q.ready(710))
 q.request(438,844,730);assert(q.ready(730));assert(!q.pending)
})
test('42.1 GPU 미지원·비동기 결과·시간 측정 무효를 구별한다',()=>{
 let ready=false,disjoint=false,reads=0,queries=0
 const gl={getExtension:()=>({}),getQuery:()=>null,createQuery:()=>++queries,
  beginQuery(){},endQuery(){},deleteQuery(){},QUERY_RESULT_AVAILABLE:1,QUERY_RESULT:2,
  getParameter:()=>disjoint,getQueryParameter:(q,v)=>v===1?ready:(reads++,12300000)}
 const m=gpuSample42(gl)
 assert(!m.start(false));assert(m.start(true));m.finish()
 assert(!m.start(true));assert.equal(reads,0)
 ready=true;m.start(true);assert.equal(m.ms,12.3)
 for(let i=0;i<30;i++)if(m.start(true))m.finish()
 disjoint=true;m.start(true);assert.equal(m.ms,null)
 assert(!gpuSample42({getExtension:()=>null}).start(true))
})
test('42.1 화면 간격 상위 지연·100ms 이상 횟수·버퍼 변경 및 프레임별 비용',()=>{
 const m=frameBudget35(),o={}
 let t=0
 for(let i=0;i<=200;i++){
  t+=i%40===0?111:16.7;m.start(t,o,60);m.end(0,2,9,10,{stream42:1,gpu42:3,allocations42:i>65?2:1})
 }
 const v=m.read()
 assert.deepEqual(v.parts,[2,7,1,1]);assert.equal(v.gpu,3);assert.equal(v.p95,17)
 assert.equal(v.p99,111);assert.equal(v.freezes,5);assert.equal(v.buffers,1)
 assert.equal(suggest42(v,'auto',60).key,undefined)
 assert.equal(suggest42({...v,fps:37},'tablet',60).key,'mobile')
 assert.equal(suggest42({...v,count:4},'auto',60),null)
})
test('42.2 20분 가상 프레임의 작업 지연·표시 지연·회복·메뉴 전환',()=>{
 const a=detail42();let time=0
 function tick(n,dt,work,goal=60){
  for(let i=0;i<n;i++)a.tick(time+=dt,goal,work)
 }
 tick(360,33,24);assert.equal(a.level,3);assert.equal(a.step,0)
 tick(360,33,4);assert(a.step>=1)
 const before=a.step
 a.pause();tick(2,10000,1);assert.equal(a.step,before)
 tick(2400,1000/60,7);assert.equal(a.level,0)
 tick(72000,1000/60,8);assert.equal(a.level,0)
 tick(300,1000/30,11,30);assert.equal(a.level,0)
})
test('42.3 보행·전환·재등장 시 장비 관성 초기화와 표적 및 근접 동작 우선',()=>{
 const g={}
 steps37(g,0,0,0,1/60,true)
 for(let i=0;i<12;i++)steps37(g,.06,0,0,1/60)
 assert(g.transfer42>g.swing42&&g.swing42>0)
 for(let i=0;i<130;i++)steps37(g,0,0,0,1/60)
 assert(Math.abs(g.swing42)<.00001)
 steps37(g,2,2,0,.12);assert.equal(g.transfer42,0)
 assert.equal(poseRate42(8,true,2,false),60)
 assert.equal(poseRate42(22,true,2,true),60)
 assert.equal(poseRate42(21,true,2,false),6)
 assert.equal(poseRate42(16,false,2,false),24)
})
test('42.5 구버전 설정을 이어받고 자동 전환과 직접 선택·다시 열기 후 별도 유지',()=>{
 const o={left:true,stick25:103,control:'x',touchSens39:.8,quality:'auto',pads41:{wideL:{stick:[.8,.6,1]}}}
 assert(switch42(o,844,390));assert.equal(current42(o),'phone')
 o.left=false;o.touchSens39=.55;delete o.pads41
 assert(!switch42(o,390,844));assert(switch42(o,1180,820))
 assert(o.left&&o.pads41);assert.equal(o.touchSens39,.8)
 o.lock42=95;o.float42=true;o.still42=true;remember42(o)
 const saved=JSON.parse(JSON.stringify(o))
 assert(validPrefs(saved));assert(switch42(saved,844,390))
 assert(!saved.left&&!saved.pads41);assert.equal(saved.touchSens39,.55)
 saved.profile42='tablet';assert(switch42(saved,844,390));assert.equal(saved.lock42,95)
 assert(saved.float42&&saved.still42&&saved.pads41)
 for(const item of [{lock42:101},{stick25:0},{float42:4},{profiles42:{}},{pads41:{bad:{}}},{voice:true}]){
  assert(!validPrefs({...saved,profiles42:{phone:item,tablet:{}}}))
 }
 assert(!floatZone42(400,300,844,390,false))
 assert(floatZone42(633,300,844,390,true))
 assert(!floatZone42(633,110,844,390,true))
})

test('42.3 감염자 수 변화와 거리 경계에서 원경 갱신이 반복 전환되지 않는다',()=>{
 const group=crowd42(),d={x:0,z:0,foes:[1,2,3,4].map(x=>({x,z:0}))}
 assert(group(d,0));d.foes[0].down=1;assert(group(d,.2));assert(!group(d,2.1))
 assert(!simple42(13,true,false,true,0))
 assert(simple42(13,false,false,true,0))
 assert(!simple42(10,false,false,true,2))
 assert(!group({...d},0))
})
