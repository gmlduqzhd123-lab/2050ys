import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {subject40} from '../src/wording40.js'
import {selectLayout,assign31,key31,movementKeys31} from '../src/input31.js'
import {button,keyLabels,menu,help,settingsPanel} from '../src/panels.js'
import {coachHint31} from '../src/coach31.js'
import {group20,manage20} from '../src/menus20.js'
import {newCoast,prepare25,use23,action23} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {stores25} from '../src/blocks25.js'
import {consume25,inventory25} from '../src/scavenge25.js'
import {explorer20,feedback20,boardLabel,studentCheck,worksheet20,mapClass20,placeBar20} from '../src/explore20.js'

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8')
const layout=id=>{
 const o={}
 selectLayout(o,keyLabels,id)
 return o
}
test('40.0 공유와 설치 설명의 첫 임무가 시작 화면과 같다',()=>{
 const main=menu(null),tags=read('index.html').match(/<meta [^>]*description"[^>]*>/g)
 assert.equal(tags.length,3)
 for(const text of [main,...tags,JSON.parse(read('manifest.webmanifest')).description]){
  assert.match(text,/이순신광장.*여수한려초등학교/)
 }
 assert.equal(subject40('잠복 해경'),'잠복 해경이')
 assert.equal(subject40('현장 작업자'),'현장 작업자가')
 assert.match(main,/여수 탐험/)
 assert.match(main,/도심 단축 코스<em>8개 구간/)
})

for(const [type,custom,expected] of [['standard',false,'E'],['legacy',false,'S'],['keyboard',false,'S'],['standard',true,'Y'],['touch',false,'']]){
 test('40.0 옥상 재방문·쌍안경·가게 안내와 조작 일치 · '+type+(custom?' 키 변경':''),()=>{
  const o=layout(type==='touch'?'standard':type)
  if(custom)assert(assign31(o,keyLabels,'KeyS','KeyY'))
  const key=type==='touch'?'':key31(o,'KeyS')
  assert.equal(key,expected)
  const d=prepare25(nightShift24(newCoast())),roof=stores25.find(p=>p.kind==='roof')
  Object.assign(d,{x:roof.x,z:roof.z,seat:-1})
  const hint=name=>expected?expected+' · '+name:name+' 버튼'
  assert.equal(action23(d)[0],'search25')
  assert(use23(d,null,key).endsWith(hint('내려가기')))
  assert.equal(action23(d)[1],'내려가기')
  use23(d)
  assert(!d.field25.roof)
  assert.equal(use23(d,null,key),'옥상 정찰 중 · '+hint('내려가기'))
  use23(d)
  assert.equal(consume25(d,'scope',key),'쌍안경 사용 중 · '+hint('쌍안경 닫기'))
  assert.equal(action23(d)[1],'쌍안경 닫기')
  use23(d)
  assert(!d.field25.optic)
  assert(inventory25({seat:-1,field25:{pack:{}}},button,key).includes((key?expected+' 키를':'수색 버튼을')+' 눌러 보급품을 찾으세요'))
 })
}

test('40.0 도움말과 정차 안내는 입력 방식에 맞는 동작과 조사를 쓴다',()=>{
 const o=layout('keyboard')
 assert.match(help(o),/A 키를 눌러 공격하세요/)
 assert(assign31(o,keyLabels,'KeyA','KeyY'))
 assert.match(help(o),/Y 키를 눌러 공격하세요/)
 assert.equal(movementKeys31(o),'방향키')
 const standard=layout('standard')
 assert.equal(movementKeys31(standard),'WASD 키')
 const drive=touch=>coachHint31({harbor23:{seat:0}},standard,touch,{},{}).at(-1)
 assert.match(drive(false),/Space 키로 멈춘 뒤 E 키로 내리세요/)
 assert.match(drive(true),/제동 버튼으로 멈춘 뒤 하차를 누르세요/)
 const mobile=help(standard,true).replace(/<[^>]*>/g,'')
 assert.doesNotMatch(mobile,/\b[A-Z] 키|WASD|Space|숫자키|마우스 왼쪽/)
 assert.match(mobile,/필름 공격 버튼/)
})

test('40.1~40.4 탐험과 사진 복원, 수업 전용 활동을 구별한다',()=>{
 assert.match(group20('exp'),/골목 자유 산책.*사진으로 걷는 여수/)
 assert.match(group20('short'),/1인칭 야간 순찰.*무전으로 구조 요청/)
 const x=explorer20()
 assert.equal(boardLabel(x),'큰 글씨로 보기')
 x.board=true
 assert.equal(boardLabel(x),'기본 크기로 보기')
 assert.match(placeBar20(x,false),/Space/)
 assert.doesNotMatch(placeBar20(x,true),/Space/)
 assert.match(studentCheck(true),/다음 학생이 시작할까요/)
 assert.doesNotMatch(studentCheck(false),/학생/)
 assert.doesNotMatch(mapClass20(x),/학생/)
 x.classroom=true
 assert.match(mapClass20(x),/다음 학생/)
 assert.match(feedback20(x),/관찰 완료/)
 assert.match(feedback20(explorer20(false)),/사진 복원 완료/)
 assert.match(worksheet20(x),/여수 기억 탐험대/)
})

test('40.5 기록 덮어쓰기와 공용 기기 모드의 결과를 먼저 알린다',()=>{
 const game=read('src/game.js')
 assert.match(manage20(false),/공용 기기 모드 시작/)
 assert.match(manage20(true),/기존 기록을 불러오거나 변경하지 않습니다.*공용 기기 모드 종료/)
 assert.match(game,/button\('mine35','이 창의 기록으로 덮어쓰기','다른 창에 저장된 진행 기록이 사라집니다'/)
 assert.match(game,/백업으로 현재 기록을 덮어쓸까요.*백업에 없는 기록.*삭제.*백업으로 덮어쓰기/)
 assert.match(game,/저장 공간이 부족합니다.*탭을 닫으면.*사라집니다/)
})

test('40.6 시작 메뉴의 터치 설정은 인게임과 같은 모바일 시점과 감도를 표시한다',()=>{
 const o={...layout('standard'),quality:'auto',level35:'normal',controls30:'travel',touchSens39:.65,phoneMode39:'soft'}
 const mobile=settingsPanel(o,true)
 assert.match(mobile,/class="pane phone35"/)
 assert.match(mobile,/data-phone39/)
 assert.match(mobile,/value="soft" selected/)
 assert.match(mobile,/data-setting="touchSens39" value="0.65"/)
 assert.doesNotMatch(mobile,/Shift 한 번/)
 const pc=settingsPanel(o,false)
 assert.doesNotMatch(pc,/data-phone39|touchSens39/)
 assert.match(pc,/value="travel" selected/)
 assert.match(pc,/Shift 한 번/)
})
