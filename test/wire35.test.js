// 34.21.0 의 약속 가운데 게임 본문(game.js)과 숫자에만 있는 것
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nightShift24} from '../src/handover24.js'
import {newCoast,coastTick,prepare25} from '../src/drive23.js'
import {startRoad35} from '../src/route35.js'
import {at35} from '../src/street35.js'
import {bag35Max} from '../src/needs35.js'
import {begin35Level} from '../src/level35.js'
import {lair35} from '../src/deal35.js'
import {spots35} from '../src/spots35.js'
const game=readFileSync(new URL('../src/game.js',import.meta.url),'utf8')
test('35 난이도는 길 안내가 아니라 고른 난이도에서만 나온다',()=>{
 assert.match(game,/easy35=\(\)=>wild35\(s\.harbor23\)\?rule35\(opts\)/)
 assert(game.includes('adopt35(opts,guidanceLevel34(opts))'));assert(game.includes('begin35Level(h,opts,guidanceLevel34(opts),!resume)'))
 assert.match(game,/levels35\.includes\(picked\)&&picked!==opts\.level35\)\{opts\.level35=picked;save\('prefs',opts\)\}/)
})
test('35 이어서 하는 길은 자리 번호를 새로 뽑지 않는다',()=>{
 assert.equal(game.match(/seed35/g),null,'번호는 startRoad35 에서만 적는다')
})
test('35 장갑이 달라졌다는 말은 실제 거리 길의 예전 기록에서만 본다',()=>{
 // 해상 보급과 짧은 경로의 기록에는 road33 이나 난이도가 없다.
 assert.match(game,/told35=far&&resume&&h\.road33\.level35===undefined/);assert(game.includes("if(note35){if(caption===note35)"),'다른 알림에 밀려도 다시 띄운다')
})
test('35 어려움은 더 멀리서 알아채고 더 아프다',()=>{
 const run=easy=>{const d=startRoad35(prepare25(nightShift24(newCoast(),8)),1,1234);Object.assign(d,at35(100,0));d.foes.forEach((e,i)=>{const q=at35(i?900+i*9:101.2,0);Object.assign(e,{x:q.x,z:q.z,down:0});for(const k of ['move35','crawl35','target','hide35'])delete e[k]});const h=d.run24.health;let hit=0;for(let i=0;i<240&&!hit;i++){coastTick(d,0,0,false,false,0,easy);if(d.held35)delete d.held35;hit=h-d.run24.health}return hit}
 const [n,h]=[run(false),run('hard')];assert(n>0&&h>n,n+' '+h)
})
test('35 던질 것의 상한과 골목 매복 자리',()=>{
 assert.deepEqual([bag35Max.fire,bag35Max.flash,bag35Max.smoke],[3,2,3])
 const old=spots35.map(q=>q.lair).flatMap((q,i)=>q?[i]:[]).join(),seen=new Set();for(let s=1;s<200;s++)seen.add(spots35.flatMap((q,i)=>lair35(s,i,q.lair)?[i]:[]).join());assert(seen.size>3,seen.size+' '+old)
})
