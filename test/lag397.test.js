import test from 'node:test'
import assert from 'node:assert/strict'
import {T,mat,textures} from '../src/art.js'
import {parkedParts35} from '../src/models35.js'
import {main35,where35} from '../src/street35.js'
import {berth35,ride35} from '../src/rides35.js'
import {newCoast,prepare25} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad33} from '../src/route33.js'
import {engineUI} from '../src/bridge23.js'

// 격자를 거치지 않고 모든 선분과 대조한다. 도로 양 끝만 바깥으로 연장한다.
function reference(x,z){
 let best=Infinity,s,u
 const a=main35.seg
 for(let i=0;i<a.length;i++){
  const q=a[i],dx=x-q.x,dz=z-q.z
  const t=Math.max(i?0:-Infinity,Math.min(i===a.length-1?Infinity:q.n,dx*q.tx+dz*q.tz))
  const ex=dx-q.tx*t,ez=dz-q.tz*t,d=ex*ex+ez*ez
  if(d<best){
   best=d;s=q.s+t
   u=(ez*q.tx-ex*q.tz<0?-1:1)*Math.sqrt(d)
  }
 }
 return {s,u}
}

test('행선지 양 끝, 굽은 길과 격자 경계에서 빠른 도로 조회가 전체 탐색과 같다',()=>{
 const check=({x,z})=>assert.deepEqual(where35(x,z),reference(x,z))
 for(let s=-12;s<main35.length+12;s+=7.3){
  for(const u of [-14,-1.55,0,1.55,14])check(main35.at(s,u))
  const p=main35.at(s),x=Math.round(p.x/4)*4,z=Math.round(p.z/4)*4
  for(const e of [-1e-7,0,1e-7])check({x:x+e,z:z-e})
 }
 for(const point of main35.seg)check(point)
 check(main35.at(main35.length+15))
 check(main35.at(-15))
})

test('차의 위치, 회전, 차종과 기본 차량 번호가 바뀌면 즉시 충돌 모양도 바뀐다',()=>{
 const v={x:0,z:0,yaw:0}
 for(const change of [{},{x:3},{z:-4},{yaw:.42},{model34:'bus'},{yaw:-1.3},{model34:'mini'},{model34:null}]){
  Object.assign(v,change)
  for(const i of [0,1,2]){
   const q=ride35(v,i)
   for(const [x,z] of [[0,0],[2,1],[-3,-4],[1,5]]){
    const expected=Math.min(...(q.steps||[-1,0,1]).map(t=>{
     const a=v.x+Math.sin(v.yaw)*(q.half-q.radius)*t,b=v.z-Math.cos(v.yaw)*(q.half-q.radius)*t
     return Math.hypot(a-x,b-z)-q.radius
    }))
    assert.equal(berth35(v,i,x,z),expected)
   }
  }
 }
})

test('주차 차량의 색과 법선은 보존하고 거칠기, 개별 도장과 그림자가 다르면 따로 그린다',t=>{
 const old=textures.metal
 textures.metal=new T.Texture()
 t.after(()=>{if(old)textures.metal=old;else delete textures.metal})
 const one=mat('metal:ab3e21'),two=mat('metal:1234ff'),trim=mat('metal:1234ff:.28'),custom=one.clone()
 const g=new T.Group(),geo=new T.BoxGeometry()
 custom.emissive.set(0x502411)
 for(const [i,m] of [one,two,trim,custom,two].entries()){
  const o=new T.Mesh(geo,m)
  o.position.x=i;o.castShadow=i===4;o.updateMatrix();g.add(o)
 }
 const parked=parkedParts35(g)
 assert.equal(parked.children.length,4)
 const [joined,glossy,own,shadow]=parked.children
 assert.equal(glossy.material,trim);assert.equal(own.material,custom);assert(shadow.castShadow)
 assert(joined.material.vertexColors);assert(!one.vertexColors&&!two.vertexColors)
 assert.equal(joined.material.map,one.map)
 assert.equal(joined.material.color.getHex(),0xffffff)
 const {color,normal}=joined.geometry.attributes
 assert.equal(color.count,2*geo.attributes.position.count)
 for(let i=0;i<color.count;i++){
  const m=i<color.count/2?one:two
  assert.deepEqual([color.getX(i),color.getY(i),color.getZ(i)],m.color.toArray().map(Math.fround))
  assert.equal(normal.getX(i),geo.attributes.normal.getX(i%geo.attributes.normal.count))
 }
})

test('숨긴 임무 문구만 건너뛰고 지도를 끄면 최신 임무와 조작 안내를 표시한다',()=>{
 const d=startRoad33(prepare25(nightShift24(newCoast(),8)))
 const read=show=>engineUI(d,true,{},undefined,show)
 const before=read(true)
 assert(before.goal)
 assert.deepEqual(read(false),{...before,goal:null})
 d.road33.stage++
 const after=read()
 assert(after.goal&&after.goal!==before.goal)
 assert.deepEqual(read(true),after)
})
