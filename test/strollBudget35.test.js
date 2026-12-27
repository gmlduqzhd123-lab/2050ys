import test from 'node:test'
import assert from 'node:assert/strict'
import {newCoast,prepare25,coastTick} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad35} from '../src/route35.js'
import {away35,parkedFoes35} from '../src/ending35.js'
import {valid20} from '../src/storage20.js'

const copy=o=>JSON.parse(JSON.stringify(o))
test('산책에서 감염자를 숨긴 뒤에도 중간 저장과 다시 걷기가 가능하다',()=>{
 for(const seed of [1,77,62623,65535]){
  const d=startRoad35(prepare25(nightShift24(newCoast(),8)),0,seed)
  d.road33.stroll35=true
  assert(valid20('road35',copy(d)))
  away35(d);assert(parkedFoes35(d))
  const foes=d.foes.slice()
  for(let i=0;i<120;i++)coastTick(d,0,1,false,false,d.yaw)
  assert(d.foes.every((e,i)=>foes[i]===e))
  assert(valid20('road35',copy(d)))
  const saved=copy(d)
  for(const e of saved.foes)e.pace=0
  assert(valid20('road35',saved))
  const live=prepare25(copy(saved))
  coastTick(live,0,.4,false,false,live.yaw);assert(valid20('road35',copy(live)))
  for(const mutate of [o=>delete o.road33.stroll35,o=>o.foes[0].z++,o=>o.foes[1].down=1,o=>o.foes[0].x=Infinity,o=>o.foes[3].kind25=0,o=>o.foes.reverse(),o=>o.foes[0]=null]){
   const bad=copy(saved);mutate(bad);assert(!valid20('road35',bad))
  }
 }
})
