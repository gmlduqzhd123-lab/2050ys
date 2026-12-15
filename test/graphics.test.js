import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {solveLeg,strideLength,advance,support} from '../src/gait.js'

const json=name=>JSON.parse(readFileSync(new URL('../src/'+name+'.json',import.meta.url)))
test('발이 닿은 구간에서는 지면을 기준으로 발이 밀리지 않는다',()=>{
 for(let [run,crouch,speed] of [[0,0,2.25],[1,0,4.3],[0,1,1.05],[.5,0,3.3]])for(let d of [-1,1]){
 let count=0
 for(let j=0;j<120;j++){
 let step=j*Math.PI/60,dt=speed/120
 let a=support(step,d,run,crouch),b=support(step+advance(dt,run,crouch),d,run,crouch)
 if(a.weight===1&&b.weight===1){count++;assert.ok(Math.abs(a.forward-b.forward-dt)<1e-6)}
 }
 assert.ok(count>12)
 }
})
test('두 관절로 발 위치를 맞추며 최대 보폭을 넘겨도 유효한 각도를 반환한다',()=>{
 for(let x of [-.35,-.24,0,.24,.35])for(let y of [.54,.72,.79,.9]){
 let {hip,knee}=solveLeg(x,y)
 assert.ok(Number.isFinite(hip+knee))
 if(Math.hypot(x,y)>.828)continue
 assert.ok(Math.abs(x-.435*Math.sin(hip)-.394*Math.sin(hip+knee))<1e-6)
 assert.ok(Math.abs(y-.435*Math.cos(hip)-.394*Math.cos(hip+knee))<1e-6)
 }
})
test('보행, 달리기, 웅크리기 보폭마다 한 주기를 진행한다',()=>{
 for(let run of [0,.3,1])for(let low of [0,.45,1]){
 assert.ok(Math.abs(advance(strideLength(run,low),run,low)-2*Math.PI)<1e-8)
 assert.equal(advance(0,run,low),0)
 }
})
test('헤어와 손 메시의 모든 면과 텍스처 좌표가 유효하다',()=>{
 let data=json('details')
 for(let k of ['braid','bob','short','bun','hand']){
 let {p,i,uv}=data[k]
 assert.equal(i.length%3,0);assert.equal(p.length/3,uv.length/2)
 assert.ok(i.every(x=>x>=0&&x<p.length/3))
 assert.ok(p.every(Number.isFinite)&&uv.every(Number.isFinite))
 }
})
test('도시 원경과 인물 재질은 외부 요청 없이 서비스 워커에 포함된다',()=>{
 let worker=readFileSync('sw.js','utf8')
 assert.equal(json('credits').views.length,4)
 for(let k of [...json('credits').views.map(r=>r[0]),'male','face','short','bob','bun','braid']){
 let file='assets/'+k+'.webp'
 assert.ok(existsSync(file)&&worker.includes(file),k)
 }
})
