import test from 'node:test'
import assert from 'node:assert/strict'
import {hydrate,setup} from '../src/journey.js'
import {calls,setChannel,relay,aid,aidLabel,logbook,contactRadio,boardLog} from '../src/rescue.js'
import {startTrial,accompany} from '../src/crossing.js'
import {activeEffects,left,guideStation,launchSignal,illuminate,panelBox} from '../src/tide.js'
import {acquire,useItem} from '../src/satchel.js'
import {flooded,crossingWater} from '../src/errands.js'
import {beginExposure,obstruction,prepare,clearFrame} from '../src/exposure.js'
import {messages,available,encounter,finishRequest,ribbons} from '../src/rooftops.js'
import {warning,tells} from '../src/gestures.js'
import {ai,blocked,surface} from '../src/rules.js'
function play(n=0){
 let s=setup('normal',1,'D')
 startTrial(s);setChannel(s,n)
 return s
}
for(const [i,p] of calls.entries())test('10.0 '+p.name+' 송신과 경로 선택, 같은 기록의 중복 방지',()=>{
 let s=play(i)
 assert(guideStation(s,p))
 s.guideCall=false;assert(!guideStation(s,p))
 Object.assign(s,{x:p.x,y:0,z:0,area:'DF'})
 assert.equal(surface(p.x,p.z).area,'DF')
 assert(!blocked(p.x,p.z));assert(contactRadio(s))
 assert(relay(s));assert(!relay(s))
 s.finish='escape';s.tick+=1330
 const r={wake:{film:1303}}
 logbook(r,s)
 assert.deepEqual(r.calls,[i]);assert.deepEqual(r.missions,[i])
 assert.equal(r.runs['relay'+i+'/direct/sent'].best,1330)
 assert.match(boardLog(r),/9.6까지/)
})
test('10.0 일반 탈출, 송신 생략, 송신 성공은 다른 기록',()=>{
 let r={wake:{film:1421}},s=play(0)
 Object.assign(s,{exitPath:'film',callDone:true,callLog:0,rescueRun:false,finish:'escape',tick:s.begin+1207})
 logbook(r,s)
 assert(!r.missions);assert.deepEqual(r.calls,[0])
 s.rescueRun=true;s.callDone=false;s.tick=s.begin+1171;logbook(r,s)
 assert(!r.missions)
 s.callDone=true;s.tick=s.begin+1350;logbook(r,s)
 assert.equal(r.runs['relay0/film/skip'].best,1171)
 assert.equal(r.runs['relay0/film/sent'].best,1350)
 assert.equal(r.runs['trial/film/sent'].best,1207)
 assert.equal(r.wake.film,1421)
})
test('10.1 향낭과 소라의 기척 감소는 방수에 영향을 주지 않는다',()=>{
 for(const herb of [true,false]){
  let s=play(1)
  if(herb){acquire(s,'scent');useItem(s,'scent')}else aid(s)
  s.room={field:'G',x:0,z:6}
  assert(left(s,'hush')>0);assert(flooded(s));assert(crossingWater(s,1)<1)
  useItem(s,'sole');assert(!flooded(s));assert.equal(crossingWater(s,1),1)
  assert.match(activeEffects(s),/방수 45초/)
  s.tick+=1350;assert(flooded(s))
 }
})
test('10.1 긴 보상 중에는 지원 횟수를 쓰지 않고 전송도 시간을 단축하지 않음',()=>{
 const s=play(1);useItem(s,'sole')
 aid(s);assert(!s.supportUsed);assert.equal(left(s,'hush'),45)
 Object.assign(s,{x:calls[1].x,y:0,z:0,area:'DF'})
 assert(relay(s));assert.equal(left(s,'hush'),45)
 s.tick+=1200;assert(aid(s));assert.equal(left(s,'hush'),14);assert(s.supportUsed)
 let saved=hydrate(JSON.parse(JSON.stringify(s)))
 assert.equal(left(saved,'dry'),5);assert(saved.supportUsed);assert(!aid(saved))
})
test('10.3 동료가 가려도 필름은 유지되고 대기 명령이 없을 때 비켜 준다',()=>{
 let s=play()
 Object.assign(s,{x:106,y:0,z:10,yaw:0,pitch:0,facing:0,team:['B'],trail:[]})
 const a={x:106,z:8,y:0,pace:0,face:0}
 const e={x:106,y:0,z:5,kind:0,awake:true,life:1}
 s.enemies=[e];s.party={B:a};prepare(s)
 assert.match(obstruction(s,e),/동료/);s.waiting=true
 assert.match(beginExposure(s),/대기/);assert(!a.yieldUntil)
 s.waiting=false;assert.match(beginExposure(s),/동료/);assert(a.yieldUntil>s.tick)
 for(let j=0;j<12;j++){s.tick++;accompany(s);assert(!blocked(a.x,a.z,.18))}
 assert(clearFrame(s,e));assert.equal(s.films,2);assert.equal(beginExposure(s),'')
})
test('10.3 본편과 외곽 경고 시점 환산',()=>{
 assert.equal(new Set(tells).size,8)
 assert.equal(warning({reach:.8},false),1);assert.equal(warning({reach:17},true),1)
 assert.equal(warning({reach:.4},false),.5)
 assert.equal(warning({},true),0)
})
test('10.5 정전 간판은 현장에서 한 번만 복구',()=>{
 let s=play(0);assert(!illuminate(s));Object.assign(s,panelBox)
 assert(!blocked(s.x,s.z));assert(illuminate(s));assert(s.grid);assert(!illuminate(s))
 let copy=hydrate(JSON.parse(JSON.stringify(s)))
 assert(copy.restored&&copy.grid)
})
test('10.5 잔교 끝의 답신은 송신하고 승선이 중단됐을 때 한 번만 나온다',()=>{
 let s=play(1)
 Object.assign(s,{area:'F',x:239,z:13,y:0,regroupUntil:s.tick+80})
 assert(!launchSignal(s));s.callDone=true
 assert(launchSignal(s));assert(!launchSignal(s))
 const e=s.enemies[0];Object.assign(e,{area:'F',x:239,y:0,z:7,ai:'chase',stun:0,awake:true})
 ai(s,1,()=>{});assert.equal(e.ai,'listen')
 s.tick+=241;assert(!launchSignal(s))
})
for(let k of ['B','D','E'])test('10.5 '+messages[k].name+' 옥상 의뢰, 재료와 보상 중복 방지',()=>{
 let s=setup('normal',11,messages[k].roof[0])
 s.team=[k];s.started=true;s.room={trip:-1,unit:messages[k].roof,parent:{unit:messages[k].roof[0],trip:-1},x:-2.45,z:-2.9}
 assert(available(s,k));assert.equal(encounter(s),k)
 assert(!finishRequest(s,k,true))
 const {item,reward}=messages[k];acquire(s,item);assert(finishRequest(s,k,true));assert(!s.bag[item])
 assert(s.gear.includes(reward));assert(!finishRequest(s,k,false))
 let saved=hydrate(JSON.parse(JSON.stringify(s)))
 assert(saved);assert(!available(saved,k))
})
test('10.5 미완료 임무에서는 도전 과제가 지급되지 않음',()=>{
 const s=play(0);s.restored=true;s.callDone=true
 assert.deepEqual(ribbons(s),[]);s.finish='escape';assert.deepEqual(ribbons(s),['radio','quiet','power'])
})
test('10.5 악몽에서 합류 지점이 바뀌어도 실제 동료와 배낭 지원이 일치한다',()=>{
 const s=setup('hard',4,'D')
 Object.assign(s,{cast:{B:'E',E:'B',D:'D'},team:['B'],started:true,films:0,hp:95})
 assert.match(aidLabel(s),/소라/)
 assert.match(aid(s),/소라/)
 assert.equal(s.films,0)
 s.supportUsed=false;s.team=['E']
 assert.match(aidLabel(s),/해진/)
 assert.match(aid(s),/해진/)
 assert.equal(s.films,1)
})
