import test from 'node:test'
import assert from 'node:assert/strict'
import {distance23,stepZoom23} from '../src/camera23.js'
import {validPrefs} from '../src/storage20.js'
test('카메라 범위, 방향, 저장값 검증',()=>{
 assert.equal(distance23(NaN),2.5)
 assert.equal(distance23(12),6);assert.equal(distance23(0),.8)
 assert(stepZoom23(2.5,-100)<2.5&&stepZoom23(2.5,100)>2.5)
 assert(validPrefs({}));assert(!validPrefs({distance23:8}))
})

import {newCoast,board23,leave23,drive23,clear23,walkable} from '../src/drive23.js'
test('경차 탑승, 주행, 충돌과 감속 후 하차',()=>{
 const d=newCoast();assert(board23(d,0));const v=d.cars[0]
 for(let n=0;n<66;n++)drive23(d,1,0,false)
 assert(v.v>5&&v.fuel<100);leave23(d);assert.equal(d.seat,0)
 for(let n=0;n<160;n++)drive23(d,1,0,false)
 assert(v.x< -103&&v.hp<100);assert(clear23(d,0,v.x,v.z,v.yaw))
 leave23(d);assert.equal(d.seat,-1);assert(walkable(d,d.x,d.z))
})
test('비가 오면 자동차 제동 거리가 늘어난다',()=>{
 const stop=wet=>{const d=newCoast();board23(d,0);d.cars[0].v=10
 for(let j=0;j<60;j++)drive23(d,0,0,true,wet)
 return d.cars[0].x}
 assert(stop(true)>stop(false))
})

import {docks,seaWork,seaJob,salvage23,tow23} from '../src/drive23.js'
test('항해 중 하선 불가, 긴급 귀환 뒤 선착장에만 하선',()=>{
 const d=newCoast();Object.assign(d,{x:docks[0],z:16});board23(d,3)
 assert.equal(d.seat,3)
 for(let i=0;i<120;i++)drive23(d,1,0,false)
 const v=d.cars[3];assert(v.z>36);v.v=v.fuel=0
 leave23(d);assert.equal(d.seat,3)
 assert(!clear23(d,3,v.x,0,0))
 tow23(d);assert(v.fuel>0);leave23(d);assert.equal(d.seat,-1);assert(walkable(d,d.x,d.z))
})
test('해상 임무 3종, 조명탄과 1회 보상',()=>{
 const d=newCoast();d.seat=4
 for(const [k,,p] of seaWork){
  Object.assign(d.cars[4],p);d.cars[4].x+=k==='폐선'?8:0
  assert(seaJob(d));salvage23(d);if(k==='폐선')salvage23(d)
  assert.equal(salvage23(d),'')
 }
 assert.equal(d.done.length,3);assert.equal(d.items.fuel,3)
})

import {coastTick,use23,validCoast,item23,walk23} from '../src/drive23.js'
import {readArchive} from '../src/storage20.js'
import {Group,Scene,Texture} from 'three'
import {textures} from '../src/art.js'
import {prop18} from '../src/models18.js'
import {device23} from '../src/finish23.js'
import {auto23,boat23} from '../src/motors23.js'
function steer(d){
 const v=d.cars[d.seat]
 function sail(x,z,stop=true,rad=2){
  for(let k=0;k<980;k++){
   const diff=Math.atan2(x-v.x,v.z-z)-v.yaw
   const turn=Math.atan2(Math.sin(diff),Math.cos(diff))
   const dist=Math.hypot(x-v.x,z-v.z)
   if(dist<rad&&(!stop||v.v<.24))return
   const slow=stop&&dist<rad*.72+v.v*v.v/11.2
   coastTick(d,Math.min(1,Math.max(-1,turn*2.72)),slow?0:1,slow,false)
  }
  throw Error('접근 실패 '+JSON.stringify([x,z,v.x,v.z,v.yaw,v.v,v.hp]))
 }
 sail(-112,53,true,4.5);use23(d)
 sail(-111,92,false,7);sail(19,111,true,4.6);use23(d)
 sail(103,98,true,3);use23(d);use23(d)
 sail(131,85,false,6);sail(179,62,false,7)
 sail(186,16,true,1.05);use23(d)
 return d
}
test('이순신광장부터 표류자·화물·감염선을 거쳐 하멜등대까지 조향으로 완주',()=>{
 const d=newCoast()
 d.x=-131;d.z=16
 assert(use23(d));steer(d)
 assert.equal(d.seat,-1);assert.equal(d.finish,true)
 assert.deepEqual(d.done,['구조','화물','폐선']);assert(validCoast(d))
 assert.equal(d.cars[3].hp,100)
})
test('연료와 적재량, 열쇠와 배터리 1회 사용, 기존 저장 호환',()=>{
 const d=newCoast()
 for(const [i,key] of [[1,'key'],[2,'battery']]){
  d.x=docks[i];d.z=3.15
  assert(board23(d,i));assert.equal(d.seat,i)
  assert.equal(d.items[key],0);assert(item23(d,'stow'))
  assert(item23(d,'cargo'));assert(!item23(d,'cargo'))
  leave23(d)
 }
 const file=()=>JSON.stringify({format:'ys2050-1',data:{harbor23:d}})
 assert.deepEqual(readArchive(file()).harbor23,d)
 d.seat=43;assert.throws(()=>readArchive(file()))
 d.seat=-1;d.cars[3].fuel=-1;assert.throws(()=>readArchive(file()))
 d.cars[3].fuel=0;d.cars[3].z=-7;assert.throws(()=>readArchive(file()))
})
test('6종 운전 범위와 카메라 전환 중 무한값 방지',()=>{
 const d=newCoast()
 for(let i=0;i<6;i++){
  d.seat=i
  for(let k=0;k<650;k++){
   coastTick(d,Math.sin(k*.054),k%140<100?1:-1,k%120===0,k%2)
   assert(validCoast(d))
  }
 }
})
test('보행 중 차체 및 선착장 가장자리 통과 금지',()=>{
 const d=newCoast()
 for(let j=0;j<180;j++)walk23(d,0,.15)
 assert(walkable(d,d.x,d.z));assert(d.z<20)
})
test('전체 18종 장비 및 6종 탈것의 렌더링 구성과 가동부',()=>{
 const prev=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop(){}}),fillRect(){},drawImage(){},fillText(){},strokeRect(){}})})}
 try{
  for(const k of ['metal','cloth','leather','wood','rock','rust'])textures[k]=new Texture()
  const scene=new Scene()
  for(let i=0;i<18;i++){
   const g=i<4?device23(scene,i):prop18(scene,i,1,true)
   if(i>=4)for(const age of [0,1,8,19])g.mechanism.update(age,.5,40,true,false)
   assert(g.children.length)
  }
  const d=newCoast()
  d.cars.forEach((v,i)=>{
   const update=i<3?auto23(scene,i):boat23(scene,i)
   assert(Number.isFinite(update(v,3,true,true,false).height))
  })
  scene.updateMatrixWorld(true)
  scene.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
 }finally{globalThis.document=prev}
})

import {deck23, engineUI} from '../src/bridge23.js'
test('보행, 운전, 항해 중 지도와 정비 메뉴의 구분',()=>{
 const d=newCoast()
 for(let k=-1;k<6;k++){
  d.seat=k
  const html=deck23(d,(key,text)=>' '+key+' '+text+' ')
  assert.equal(html.includes('fuel23'),k>=0)
  assert.equal(html.includes('flare23'),k>=3)
  assert(html.includes('resume'))
  assert(engineUI(d,false).info.includes(k<0?'도보':'km/h'))
 }
})

import {wave23} from '../src/drive23.js'
import {makeStore} from '../src/storage20.js'
test('차량이 공격을 가로막고 충격은 수리할 수 있다',()=>{
 const d=newCoast(),v=d.cars[0]
 d.x=v.x;d.yaw=0;d.z=3.1
 Object.assign(d.foes[0],{x:v.x,z:-2})
 assert.match(wave23(d),/유리/);assert.equal(v.glass,true)
 assert.equal(wave23(d),'');assert.equal(d.foes[0].down,0)
 assert(board23(d,0));assert(item23(d,'repair'));assert.equal(v.glass,false)
 assert.equal(v.hp,100);assert.equal(d.items.repair,0)
 assert.equal(wave23(d),'')
})
test('터치 제동을 짧게 눌러도 정지하고 새 방향 입력으로 다시 출발',()=>{
 const d=newCoast();board23(d,0)
 for(let n=0;n<50;n++)drive23(d,1,0,false)
 drive23(d,0,0,true)
 for(let n=0;n<22;n++)drive23(d,0,0,false)
 assert.equal(d.cars[0].v,0)
 drive23(d,1,0,false);assert(d.cars[0].v>0)
})
test('임무 기록은 로컬 저장, 내보내기 및 다시 불러오기 뒤에도 동일하다',()=>{
 const data=new Map(),store=makeStore(()=>({getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}))
 const d=newCoast();d.x=-131;d.z=16;use23(d);steer(d)
 store.write('harbor23',d);store.write('prefs',{distance23:4})
 const archive=store.exportFile()
 assert.deepEqual(readArchive(archive).harbor23,d)
 assert(store.replace({}))
 assert.equal(store.get('harbor23'),null)
 assert(store.replace(readArchive(archive)))
 assert.equal(store.get('harbor23').finish,true)
 assert.equal(store.get('prefs').distance23,4)
 assert(!store.replace({harbor23:{...d,seat:6}}))
 assert.deepEqual(store.get('harbor23'),d)
})

import {onWater} from '../src/drive23.js'
test('교량 양 끝과 교각은 피해 가고 중앙 수로로 통과',()=>{
 assert(!onWater(53,78,1.32));assert(!onWater(108,73.4,1.32))
 assert(!onWater(193,82.6,1.32));assert(onWater(134,78,1.32))
})
