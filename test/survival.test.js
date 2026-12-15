import test from 'node:test'
import assert from 'node:assert/strict'
import {sites,ids,roads,targets,around,center,move,routeTo,pierOpen,arrival,resolve,ai,echoTick,actionTicks,clock,surface,dist,approach,fresh,blocked} from '../src/rules.js'
test('10분과 탑승 마감 경계',()=>{
 const s=fresh();assert.equal(clock(0),'20:40:00');assert.equal(clock(18000),'20:50:00')
 assert.equal(actionTicks('board'),240)
 s.tick=18000;s.team=['D'];assert.equal(resolve(s,'board'),'late')
 s.team.push('B');assert.equal(resolve(s,'board'),'escape')
 s.tick++;assert.equal(resolve(s,'board'),'late')
})
test('합류 1회와 메아리 시각의 일치',()=>{
 let s=fresh();s.tick=8100;arrival(s,'D',true);arrival(s,'D',true);arrival(s,'B',false)
 assert.deepEqual(s.team,['D','B']);assert.equal(s.echoes.length,1)
 let events=[];for(;s.tick<10051;s.tick++)echoTick(s,(type,k)=>events.push([type,k,clock(s.tick)]))
 assert.deepEqual(events,[['warn','E','20:45:10'],['echo','E','20:45:15']]);assert.equal(s.echoes.length,0)
 assert.equal(actionTicks('radio'),240);assert.equal(actionTicks('quiet'),720)
})
test('통행 조건과 잔교 마감 후 통과',()=>{
 assert.deepEqual([239,240,479,480].map(pierOpen),[false,true,true,false])
 let p={...center('D'),area:'D',tick:60}
 assert.deepEqual(routeTo(p,'F'),['D','E','F'])
 p.tick=240*30;assert.deepEqual(routeTo(p,'F'),['D','F'])
 for(let i=0;i<220;i++)move(p,.1,0,239)
 assert.equal(p.area,'D');for(let i=0;i<20;i++)move(p,.1,0,479)
 assert.equal(p.area,'DF')
 for(let i=0;i<1100;i++)move(p,.1,0,480)
 assert.equal(p.area,'F')
})
test('여섯 구역의 조사 범위와 시선',()=>{
 for(let k of ids){let q={...targets[k],z:targets[k].z+1.56,yaw:0}
 assert.equal(surface(q.x,q.z).area,k);assert(!blocked(q.x,q.z));assert(approach(q,k).visible);assert(approach(q,k).aim)
 q.yaw=Math.PI;assert.equal(approach(q,k).aim,false)}
})
test('아홉 도로의 중앙은 양방향 보행 가능',()=>{
 assert.equal(roads.length,9)
 for(let r of roads)for(let dir of [-1,1]){
 let p=r.point(dir>0?r.ra:r.L-r.rb);p.area=dir>0?r.a:r.b
 let length=r.L-r.ra-r.rb
 for(let i=0;i<length*10;i++)move(p,.1*r.ux*dir,.1*r.uz*dir,310)
 assert.equal(p.area,dir>0?r.b:r.a,r.id)
 }})
test('무대 뒤에서 돌아가는 경로를 찾는다',()=>{
 let p={...center('D'),z:-9,area:'D'}
 for(let n=0;n<300&&dist(p,targets.D)>.3;n++){
 let v=around(p,targets.D),l=dist(p,v);move(p,.1*(v.x-p.x)/l,.1*(v.z-p.z)/l,160)}
 assert(dist(p,targets.D)<.31)
})
test('붙잡힘과 초기화',()=>{
 let s=fresh(),e=s.enemies[0]
 Object.assign(s,{...roads[0].point(50),area:'AB'})
 Object.assign(e,{x:s.x,y:s.y,z:s.z+.72,face:0});let events=[]
 for(let i=0;i<61;i++){s.tick++;ai(s,0,name=>events.push(name))}
 assert(events.includes('chase'));assert(events.includes('reach'));assert.equal(resolve(s,null),'caught');assert.equal(fresh().contact,0)
})
test('복원 뒤 예약이 중복 실행되지 않는다',()=>{
 let s=fresh();arrival(s,'E',true);s.tick=1350;echoTick(s,()=>{})
 let resume=JSON.parse(JSON.stringify(s));let fired=0
 echoTick(resume,()=>fired++);assert.equal(fired,0);assert.equal(resume.enemies.length,12)
 assert.deepEqual(fresh().echoes,[])
})

