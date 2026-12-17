import test from 'node:test'
import assert from 'node:assert/strict'
import {fieldStatus,fieldTimers,actionText} from '../src/field16.js'
import {setup} from '../src/journey.js'

test('16.0 연습 중에는 생존 계기와 회복을 숨기고 대조 작업만 안내',()=>{
 const s=setup()
 assert.deepEqual(fieldStatus(s,{combat:true,running:true,dark:false,maxHP:100,photo:false}),
  {health:false,stamina:false,battery:false,heal:false,light:false,stance:false})
 assert.equal(actionText('photo','기록 사진 꺼내기'),'사진 대조')
 assert.equal(actionText('collectWeapon','번개 구슬 줍기'),'무기 줍기')
 assert.equal(actionText('interact','탑승하기 · 4초 필요'),'탑승하기')
})

test('16.1 상호작용은 한 개의 짧은 동작으로 유지',()=>{
 for(const [k,v] of Object.entries({supply:'보급함 열기',window:'창문 넘기',hide:'숨기',hop:'넘기',look:'바라보기',memory:'필름 줍기'}))assert.equal(actionText(k,'긴 제목'),v)
 assert.equal(actionText('interact','해진 합류'),'합류')
})

test('16.2 지역과 임무는 변경 시 표시하고 거리 갱신으로 다시 띄우지 않는다',()=>{
 const s=setup(),status=fieldTimers()
 assert.ok(status(s,0,'등대까지 21m',false).arrived)
 assert.ok(!status(s,3.1,'등대까지 18m',false).arrived)
 assert.ok(!status(s,4,'등대까지 17m',false).mission)
 assert.ok(status(s,5,'요청 확인',false).mission)
 s.room={unit:'A'}
 assert.ok(status(s,6,'요청 확인',false).arrived)
 s.team.push('B')
 assert.ok(status(s,7,'이동',false).rescue)
 assert.ok(!status(s,10.1,'이동',false).rescue)
})

test('16.3 전투 후 숨김 지연과 출발 직후 초기화',()=>{
 const s=setup(),status=fieldTimers()
 status(s,5,'연습',true)
 assert.ok(status(s,6,'연습',false).combat)
 assert.ok(!status(s,6.5,'연습',false).combat)
 status(s,7,'연습',true)
 s.started=true
 assert.ok(!status(s,0,'출발',false).combat)
 assert.ok(!status(s,0,'출발',false).rescue)
})

test('16.4 회복, 기력, 조명은 필요한 순간에만 표시',()=>{
 const s=Object.assign(setup(),{started:true,hp:100,kits:1})
 const check=more=>fieldStatus(s,{combat:false,maxHP:100,dark:false,running:false,photo:false,...more})
 assert.equal(check().health,false)
 assert.equal(check({combat:true}).health,true)
 assert.equal(check({running:true}).stamina,true)
 s.hp=25
 assert.ok(check().health&&check().heal)
 assert.equal(check({photo:true}).heal,false)
 s.kits=0
 assert.equal(check().heal,false)
 assert.equal(check({dark:true}).light,true)
 s.lamp=true
 assert.ok(check().light&&check().battery)
})

test('16.5 안내 방송 중 가려진 임무는 방송이 끝난 뒤 확인 가능',()=>{
 const s=setup(),status=fieldTimers()
 for(let i=0;i<=6;i++)status(s,i,'생존자 구조',false,true)
 assert.ok(status(s,7,'생존자 구조',false).mission)
 assert.equal(status(s,10,'생존자 구조',false).mission,false)
})
