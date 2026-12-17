import test from 'node:test'
import assert from 'node:assert/strict'
import {makeStore,prefix,readArchive,valid20,archiveLimit} from '../src/storage20.js'
import {filterPhotos} from '../src/album21.js'
import {explorer20,markAnswer,feedback20,worksheet20,lessons} from '../src/explore20.js'
import {logbook} from '../src/rescue.js'
import {setup} from '../src/journey.js'

const raw=(data,format='ys2050-1')=>JSON.stringify({format,data})
const prefs={sens:1,type20:120,inset:5,keys:{KeyB:'KeyK'},radioStop:true}
test('21 · 백업은 원본 버전과 실제 값이 있어야 한다',()=>{
 for(const input of ['', ' ',raw({}),raw({slot:null}),raw({prefs},'ys2050-2'),raw({level:'hard',bad:0}),
  '{"format":"ys2050-1","data":{"level":"hard","level":"free"}}',
  '{"format":"ys2050-1","data":{"prefs":{"keys":{},"k\\u0065ys":{}}}}',
  raw({prefs:{sens:-50}}),raw({restored20:['A','A']}),raw({best:{album:['memory9']}}),
  raw({daily20:{'2026-02-30':12}}),raw({daily20:{'2026-12-17':-1}})])assert.throws(()=>readArchive(input))
 assert.equal(readArchive(raw({slot:null,prefs,level:'free'})).level,'free')
})
test('21 · 백업 용량은 한글을 포함한 실제 UTF-8 바이트 단위로 검사',()=>{
 const payload=raw({prefs:{memo:'가'.repeat(Math.ceil(archiveLimit/3))}})
 assert.throws(()=>readArchive(payload),/size/)
})
test('21 · 감도와 터치, 메뉴 크기 최솟값과 최댓값 및 범위 이탈',()=>{
 for(const [key,[min,max]] of Object.entries({sens:[.35,2.1],opacity:[25,100],type20:[100,140],sub:[85,150],inset:[0,40],buttons:[85,120]})){
  for(const n of [min,max])assert(valid20('prefs',{[key]:n}))
  for(const n of [null,'',min-1,max+1,Infinity])assert(!valid20('prefs',{[key]:n}))
 }
 for(const value of [{weather:'x'},{time:'day'},{quality:1},{mute:'false'},{keys:{KeyB:null}}])assert(!valid20('prefs',value))
})
test('21 · 이전 구조 무전 경로의 정상 복원과 손상된 기록 분리',()=>{
 const record={wins:1,max:2}
 logbook(record,{finish:'escape',trial:true,tick:280,begin:90,exitPath:'dark',callDone:true,callLog:0})
 assert.deepEqual(readArchive(raw({best:record})).best,record)
 assert(!valid20('best',{runs:{'trial/direct/skip':null}}))
 assert(!valid20('best',{calls:'0'}))
 assert(!valid20('best',{wins:-1}))
 assert(!valid20('best',{max:4}))
})
test('21 · 중간 쓰기 실패 시 변경분 역순 복원과 다른 키 보존',()=>{
 const data=new Map([[prefix+'level','"normal"'],[prefix+'intro16','true'],['other','untouched']])
 const disk={getItem:k=>data.get(k)??null,removeItem:k=>data.delete(k),setItem(k,v){
  if(k===prefix+'prefs')throw Error('QuotaExceededError')
  data.set(k,v)
 }}
 const store=makeStore(()=>disk),before=new Map(data)
 assert.equal(store.replace({level:'hard',prefs}),false)
 assert.deepEqual(data,before)
 assert.equal(store.replace({level:'invalid'}),false)
 assert.deepEqual(data,before)
 assert.equal(store.replace({level:'free'}),true)
 assert.deepEqual(data,new Map([[prefix+'level','"free"'],['other','untouched']]))
})
test('21 · 공간 부족 시 탭 안에서만 내보내기 후 재시도',()=>{
 const store=makeStore(()=>{throw Error('SecurityError')})
 assert.equal(store.write('prefs',prefs),false)
 assert.deepEqual(readArchive(store.exportFile()).prefs,prefs)
 assert.equal(store.replace({}),false)
})
test('21 · 이전 정상 저장과 손상된 설정을 독립적으로 다룸',()=>{
 const values={prefs:{sens:-1},slot:{current:setup('normal',11)}}
 const store=makeStore(()=>({getItem:k=>JSON.stringify(values[k.slice(prefix.length)]??null)}))
 const data=readArchive(store.exportFile())
 assert.equal(data.slot.current.seed,11)
 assert.equal(data.prefs,undefined)
 assert(store.bad.has('prefs'))
})
for(const size of [15,100,1000])test('21 · 사진 검색, 복원 필터, 정렬 및 초기화 '+size+'건',()=>{
 const items=Array.from({length:size},(_,id)=>({id,name:(id%2?'시장':'광장')+(size-id),owned:id%2===0}))
 const result=filterPhotos(items,{scope:'owned',q:'  광장  ',order:'name'})
 assert.equal(result.length,Math.ceil(size/2))
 assert.equal(result[0].id,size-(size%2?1:2))
 assert.equal(filterPhotos(items,{q:'<"한글>&'}).length,0)
 assert.equal(filterPhotos(items,{scope:'lost',q:'  '}).length,Math.floor(size/2))
 assert.equal(filterPhotos(items)[0].id,0)
})
test('21 · 오답 재시도 및 정답 반복에도 장소별 완료는 한 번만',()=>{
 const x=explorer20(true,['A','C'])
 for(const k of x.selection){
  x.index=x.selection.indexOf(k)
  assert.equal(markAnswer(x,99),false)
  assert(!markAnswer(x,0));assert(!markAnswer(x,0))
  assert(markAnswer(x,lessons[k][3]));assert(markAnswer(x,lessons[k][3]))
  assert.equal(x.attempts[k],4)
 }
 assert.deepEqual(x.done,['A','C'])
})
test('21 · 다음 학생은 장소만 이어받고 활동지·입력란은 빈 상태',()=>{
 const prior=explorer20(true,['A'])
 prior.notes.A='<b>가상 메모</b>';markAnswer(prior,1)
 assert(worksheet20(prior).includes('&lt;b&gt;가상 메모'))
 const next=explorer20(true,prior.selection)
 assert(!worksheet20(next).includes('가상 메모'))
 assert(!feedback20(next).includes('가상 메모'))
 assert.deepEqual(next.attempts,{})
 assert.deepEqual(next.done,[])
})
