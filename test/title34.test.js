import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {menu} from '../src/panels.js'
import {group20,groups20,manage20,parent20} from '../src/menus20.js'

const actions=html=>[...html.matchAll(/data-action="([^"]+)"/g)].map(m=>m[1])
test('제목 화면의 아래 단추는 다른 임무, 기록 · 설정, 교실 탐험 세 개다',()=>{
 for(const [road,far] of [[null,null],[{road33:{stage:4}},{road33:{stage:6},cars:[],seat:-1,x:0,z:0}]]){
  const nav=menu(null,'normal','','',undefined,false,road,far).match(/<nav[\s\S]*<\/nav>/)[0]
  assert.deepEqual(actions(nav),['group20:exp','group20:tools','school20'])
 }
})
test('모든 임무와 기록, 설정은 제목 화면에서 한 곳으로만 들어간다',()=>{
 const reached=[],visit=id=>{for(const [action] of groups20[id].slice(1))action.startsWith('group20:')?visit(action.slice(8)):reached.push(action)}
 visit('exp');visit('tools')
 assert.deepEqual([...reached].sort(),['album','chapters','coast23','credits','daily20','data20','drill','gallery20','help','modes','new','nightRun','operation17','operation18','record','rescueMenu','settings','walkMenu'])
 // 공용 기기 모드는 저장 관리 안에 있고, 저장 관리는 기록 · 설정으로 돌아간다.
 assert.deepEqual(actions(manage20(false)).slice(-2),['guest20','group20:tools']);assert.deepEqual(actions(manage20(true)),['guest20','group20:tools'])
})
test('안쪽 묶음은 다른 임무로, 바깥 묶음은 제목 화면으로 돌아간다',()=>{
 for(const id of Object.keys(groups20))assert.equal(actions(group20(id)).at(-1),parent20(id)?'group20:'+parent20(id):'home')
 assert.deepEqual(['exp','tools','story','short'].map(parent20),['','','exp','exp'])
 // 없어진 묶음으로 가는 단추가 다른 화면에 남아 있지 않다.
 for(const file of ['game','bridge23','menus20','operation17','explore20','panels'])for(const [,id] of readFileSync(new URL('../src/'+file+'.js',import.meta.url),'utf8').matchAll(/'group20:(\w+)'/g))assert(groups20[id],file+' '+id)
})
