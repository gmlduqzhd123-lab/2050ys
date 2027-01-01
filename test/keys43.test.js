import test from 'node:test'
import assert from 'node:assert/strict'
import {initLayout,assign31,selectLayout,remap31} from '../src/input31.js'
import {keyLabels} from '../src/panels.js'
import {reference43,label43} from '../src/keys43.js'
import {validPrefs} from '../src/storage20.js'

test('43.0 조작표가 표준형, 방향키, 개별 키 교환을 그대로 따라간다',()=>{
 const o={},d={seat:-1,road33:{map:'yeosu'}}
 initLayout(o,keyLabels,false)
 const key=title=>reference43(o,d).find(r=>r[1]===title)[0]
 assert.equal(key('재장전'),'R')
 assert.equal(key('줍기 · 조사 · 탑승'),'E')
 assert(assign31(o,keyLabels,'KeyS','KeyR'))
 assert.equal(key('재장전'),'E')
 assert.equal(key('줍기 · 조사 · 탑승'),'R')
 for(const mode of ['legacy','keyboard','standard']){
  selectLayout(o,keyLabels,mode)
  for(const id of Object.keys(keyLabels))assert.equal(remap31(o,keyLabels,'Key'+label43(o,id)),id)
  assert.equal(key('이동'),mode==='standard'?'W A S D':'↑ ← ↓ →')
 }
 assert.equal(key('재장전'),'E')
 assert(validPrefs({...o,hints43:false}))
 assert(!validPrefs({hints43:17}))
})
test('43.0 운전, 정박, 교내와 사격 조작표는 다른 맥락의 동작을 표시하지 않는다',()=>{
 const o={},list=(seat,flags)=>reference43(o,{seat,cars:[{model34:'police'},0,0,{}]},flags).flat().join(' ')
 initLayout(o,keyLabels,false)
 assert.match(list(0),/제동.*정차 후 하차.*사이렌/)
 assert.match(list(3),/정박 · 하선/)
 assert.doesNotMatch(list(3),/점프|재장전|사이렌/)
 assert.doesNotMatch(list(-1,{safe:true}),/공격|재장전|밀치기/)
 assert.match(list(-1),/공격.*재장전/)
})
