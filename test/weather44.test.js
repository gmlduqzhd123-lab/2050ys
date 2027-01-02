import test from 'node:test'
import assert from 'node:assert/strict'
import {lighting44,cellTick44,torch44,capacity44,skies44} from '../src/weather44.js'
const c={step:1,cell:capacity44,age:840,phase:200,grid:''}
test('44.1 방전해도 비상광이 남고 조명을 끈 동안 충전하며 차량과 탐험에서는 보존',()=>{
 const x={...c},d={seat:-1,lights:true}
 for(let i=0;i<capacity44;i++)cellTick44(d,x)
 assert.equal(x.cell,0);assert(torch44(x)>0&&torch44(x)<.4)
 d.lights=false;cellTick44(d,x);assert.equal(x.cell,5)
 d.lights=true;d.seat=0;cellTick44(d,x);assert.equal(x.cell,5)
 d.seat=-1;x.free=true;cellTick44(d,x);assert.equal(x.cell,capacity44)
})
test('44.1 전력 배분과 일출, 날씨를 직접 고른 경우',()=>{
 const x={...c,step:2,grid:'radio'}
 assert(lighting44(x,'radio')>lighting44(x,'gym'))
 x.grid='gym';assert(lighting44(x,'gym')>lighting44(x,'hall'))
 const d={road33:{fourth44:x}},base=Object.freeze({sky:.52,rain:0,mist:0,warm:.46,west:-1})
 const rain=skies44(d,base).rain
 x.step=7;x.phase=210;assert(skies44(d,base).rain>rain)
 x.step=9;x.phase=330;assert.equal(skies44(d,base).rain,0);assert(skies44(d,base).sky<.5)
 d.road33.sky35=false;assert.equal(skies44(d,base),base)
 x.parked=true;delete d.road33.sky35;assert.equal(skies44(d,base),base)
})
