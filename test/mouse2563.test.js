import test from 'node:test'
import assert from 'node:assert/strict'
import {cameraInput} from '../src/camera23.js'
import {validPrefs} from '../src/storage20.js'

function setup(t){
 const original=globalThis.window
 globalThis.window=new EventTarget()
 t.after(()=>{if(original===undefined)delete globalThis.window;else globalThis.window=original})
 const el=new EventTarget(),opts={},ui={}
 let active=true
 const input=cameraInput(el,ui,opts,()=>active,()=>{})
 const point=(x,more={})=>({pointerId:1,pointerType:'mouse',clientX:x,clientY:90,buttons:0,...more})
 const hover=(x,more)=>input.hover(point(x,more))
 const cross=(type,x)=>el.dispatchEvent(Object.assign(new Event(type),point(x)))
 return {hover,opts,ui,input,point,cross,play:value=>{active=value}}
}

test('버튼 없이 좌우 이동만 반영하고 화면 밖에서 돌아올 때는 시점이 튀지 않는다',t=>{
 const {hover,cross,play,input}=setup(t)
 cross('pointerenter',220)
 assert.equal(hover(360),140)
 assert.equal(hover(360,{clientY:240}),0)
 assert.equal(hover(200),-160)
 cross('pointerleave',201);cross('pointerenter',980)
 assert.equal(hover(980,{movementX:779}),0)
 assert.equal(hover(975),-5)
 play(false);assert.equal(hover(314),0)
 input.cancel();play(true)
 assert.equal(hover(675,{movementX:0}),0)
 assert.equal(hover(685),10)
})

test('Ctrl, 비활성화, 터치와 드래그는 마우스 이동으로 중복 처리하지 않는다',t=>{
 const {hover,opts,ui,input,point}=setup(t)
 assert.equal(hover(180,{movementX:12}),12)
 assert.equal(hover(650,{ctrlKey:true}),0)
 assert.equal(hover(656),6)
 assert.equal(hover(720,{metaKey:true}),0)
 assert.equal(hover(710,{buttons:1}),0)
 opts.mouseLook=false
 assert.equal(hover(710),0);assert.equal(hover(900),0)
 opts.mouseLook=true
 assert.equal(hover(901),1)
 assert.equal(hover(359,{pointerType:'pen'}),0)
 assert.equal(hover(360,{pointerType:'touch'}),0)
 assert.equal(hover(907),6)
 const touch=point(140,{pointerId:3,pointerType:'touch'})
 input.down(touch)
 assert.equal(hover(514),0)
 input.up(touch)
 assert.equal(hover(516),2)
 input.down(point(502,{button:2,buttons:2}));assert.equal(ui.aim23,true)
 assert.equal(hover(550,{buttons:2}),0)
 input.up(point(610,{button:2}));assert.equal(ui.aim23,false)
 assert.equal(hover(616),6)
})

test('기존 설정을 읽고 좌우 보기 옵션은 불리언만 허용한다',()=>{
 assert(validPrefs({sens:1}))
 assert(validPrefs({sens:1,mouseLook:false}))
 assert(validPrefs({mouseLook:true}))
 assert.equal(validPrefs({mouseLook:'false'}),false)
})
