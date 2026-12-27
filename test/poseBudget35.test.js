import test from 'node:test'
import assert from 'node:assert/strict'
import {poseRate35,poseDue35} from '../src/poseBudget35.js'
test('거리별 관절 갱신은 높은 주사율에서도 일정하고 가까운 동작이 우선이다',()=>{
 for(const [range,load,back,hz] of [[2,true,true,60],[10,false,false,60],[15,false,false,30],[25,true,false,30],[20,true,true,10],[37,false,false,15],[27,true,false,10],[50,false,false,0]]){
  const who={},state={},rate=poseRate35(range,load,back)
  let n=0
  for(let j=0;j<240;j++)if(poseDue35(state,who,0,j/120,rate,true))n++
  assert.equal(n,Math.max(1,hz*2))
 }
})
test('피격·급습·재배치·거리 단계·기어가기·감은 시간은 대기 없이 자세를 맞춘다',()=>{
 const e={},state={}
 const go=(who=e,t=1,full=false,hit=3,act=2,down=0,crawl)=>poseDue35(state,who,3,t,10,full,hit,act,down,crawl)
 assert(go());assert(!go());assert(go(e,1,true));assert(go(e,1,true,4))
 assert(go(e,1,true,4,5));assert(go(e,1,true,4,5,0,8));assert(go(e,1,true,4,5,30,8))
 assert(!go(e,6,true,4,5,30,8));assert(go(e,7,false,4,5,30,8));assert(go({},7,false,4,5,30,8))
 assert(go(e,8));assert(go(e,4))
})
test('30Hz 장면을 매 프레임 그려도 가까운 적의 관절은 생략하지 않는다',()=>{
 const e={},state={}
 for(let j=0;j<90;j++)assert(poseDue35(state,e,2,j/30,60,true))
})
