import test from 'node:test'
import assert from 'node:assert/strict'
import {phoneProfile39,freeLook43,touchLook39} from '../src/mobileCamera39.js'
import {cameraInput} from '../src/camera23.js'
import {chaseYaw} from '../src/follow25.js'
import {travelGain43,touchSteer43,returnLook43} from '../src/touchRide43.js'
import {startRoad35} from '../src/route35.js'
import {newCoast,prepare25,coastTick} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {at35} from '../src/street35.js'
import {valid20} from '../src/storage20.js'

const rad=Math.PI/180
const near=(a,b,eps=1e-8)=>assert(Math.abs(a-b)<eps,a+' / '+b)
const event=(clientX,timeStamp,pointerId=7,clientY=30)=>({pointerId,pointerType:'touch',button:0,clientX,clientY,timeStamp})
function sweep(px,count,ms,{speed=0,sea=false,reduced=false,locked=false,aim=false,look=freeLook43(),sens=.55}={}){
 const prefs={...phoneProfile39({touchSens39:sens}),reduced}
 let yaw=0,pitch=0
 const add=(x,y)=>{yaw+=x;pitch+=y}
 look.begin(event(0,0),locked)
 for(let i=1;i<=count;i++)look.move(event(px*i/count,ms*i/count),prefs,aim,add,travelGain43(speed,sea))
 look.cancel()
 assert.equal(look.move(event(px+100,ms+20),prefs,false,add),false)
 near(pitch,0)
 return yaw/rad
}

test('43.6.3 한 번 길게 밀면 속도와 터치 빈도에 관계없이 같은 방향과 각도로 회전한다',()=>{
 const expected=sweep(192,28,550)
 assert(expected>56&&expected<65)
 for(const sign of [-1,1]){
  for(const [n,ms] of [[6,110],[12,220],[28,550],[18,600],[36,600],[54,600],[72,600],[144,600]]){
   near(sweep(sign*192,n,ms),sign*expected)
  }
  near(sweep(sign*8,5,116),0)
  near(sweep(sign*18,4,100),sign*10*.0064*.55/rad)
  assert(Math.abs(sweep(sign*500,1,400))<=20.001)
  assert(Math.abs(sweep(sign*500,1,400,{speed:35}))<=6.501)
 }
 near(sweep(96,12,650,{sens:1.1}),2*sweep(96,12,650))
})

test('43.6.3 자동 조준의 작은 보정, 크게 밀어 표적 벗어나기, 공격·투척과 동작 줄이기',()=>{
 near(sweep(18,2,100,{locked:true}),sweep(18,2,100)*.35)
 assert(sweep(192,12,230,{locked:true})>45)
 for(const mode of [{aim:true},{reduced:true},{look:touchLook39(16)},{look:touchLook39()}]){
  assert(sweep(192,12,230,mode)<=105*.23+.001)
 }
 near(sweep(16,4,100,{aim:true,look:touchLook39(16)}),0)
 near(sweep(56,10,300,{reduced:true}),sweep(56,10,300,{look:touchLook39()}))
 assert(sweep(56,10,300,{reduced:true,speed:32})<sweep(56,10,300,{reduced:true})*.5)
})

test('43.6.3 수직 드래그는 가속하지 않고 손을 바꾸거나 취소하면 이전 이동량이 남지 않는다',()=>{
 const look=freeLook43(),prefs=phoneProfile39({})
 let x=0,y=0
 const turn=(a,b)=>{x+=a;y+=b}
 look.begin(event(20,0))
 assert(!look.move(event(220,20,8),prefs,false,turn))
 for(let j=1;j<=10;j++)look.move(event(20,j*30,7,30+j*10),prefs,false,turn)
 near(x,0);near(y,(100-8)*.0064*.55)
 look.cancel()
 assert(!look.move(event(80,380),prefs,false,turn))
 look.begin(event(20,400,11))
 look.move(event(44,400,11),prefs,false,turn)
 assert(x>0)
 const a=x
 look.move(event(44,620,11),prefs,false,turn)
 near(x,a)
 look.begin(event(20,700))
 assert(look.move(event(31,740),prefs,false,turn,1),'고속에서 11px 밀기는 시점을 흔들거나 공격하지 않는다')
 near(x,a)
})

test('43.6.3 정차·저속·고속에 따라 수평 오차를 줄이고 큰 조작과 좌우 대칭을 보존한다',()=>{
 for(const sea of [true,false]){
  let previous=Infinity
  for(let i=0;i<=700;i++){
   const speed=i*.1,fast=travelGain43(speed,sea)
   near(travelGain43(-speed,sea),fast)
   assert(fast>=0&&fast<=1)
   const turn=touchSteer43(.28,1,fast)
   assert(turn<=previous+1e-10);previous=turn
   for(const sign of [-1,1]){
    near(touchSteer43(sign*.28,-1,fast),sign*turn)
    near(touchSteer43(sign,0,fast),sign)
    near(touchSteer43(sign*.85,.35,fast),sign*.85)
   }
  }
  const top=sea?22:50
  near(touchSteer43(.12,.96,travelGain43(top,sea)),0)
  const cruise=sweep(156,14,450,{speed:top,sea}),park=sweep(156,14,450)
  assert(cruise>15&&cruise<park*.43)
  assert(sweep(21,3,110,{speed:top,sea})<.65)
 }
 near(touchSteer43(.25,0,0),.25)
 for(const fast of [0,.5,1]){
  let previous=0
  for(let n=1;n<=1000;n++){
   const a=n/1000,x=touchSteer43(a,1,fast)
   assert(x>=previous&&x<=a+.000001&&x-previous<.003)
   previous=x
  }
 }
})

test('43.6.3 고속 직진 중 엄지의 작은 오차로 경로가 꺾이지 않으며 밟은 만큼 가속한다',()=>{
 const make=kind=>{
  const d=startRoad35(prepare25(nightShift24(newCoast(),8)),0,62623)
  d.road33.stroll35=true;d.seat=0;d.clock=210
  const p=at35(1254,0)
  Object.assign(d.cars[0],{x:p.x,z:p.z,yaw:p.yaw,model34:kind,v:29})
  return d
 }
 for(const kind of ['mini','sport','ares','basilisk']){
  const d=make(kind),ref=structuredClone(d),v=d.cars[0],initial=v.yaw
  for(let n=0;n<30;n++){
   const x=touchSteer43(.1,.995,travelGain43(v.v))
   coastTick(d,x,.995,false,false)
   coastTick(ref,0,.995,false,false)
   near(v.yaw,initial);near(v.steer,0)
   near(v.x,ref.cars[0].x);near(v.z,ref.cars[0].z);near(v.v,ref.cars[0].v)
   assert.equal(v.hp,100)
  }
  assert(v.v>29);assert(valid20('road35',JSON.parse(JSON.stringify(d))))
  coastTick(d,touchSteer43(-1,0,1),0,false,false)
  assert(v.yaw<initial)
 }
})

test('43.6.3 정면 복귀와 탑승 추적은 프레임 간격을 반영하고 각도 경계에서 짧은 쪽으로 돈다',()=>{
 for(const hz of [20,30,60,90,120,144])for(const sign of [-1,1]){
  let a=sign*2.74
  for(let i=0;i<5*hz;i++){
   const next=returnLook43(a,1,1/hz)
   assert(Math.abs(next)<=Math.abs(a)&&next*sign>=0)
   assert(Math.abs(next-a)*hz<=1.200001)
   a=next
  }
  near(a,0)
  for(const sea of [false,true]){
   const start=sign*(Math.PI-.03),v={yaw:-start,v:34,steer:1}
   const chase=chaseYaw(start,v,1/hz,sea,true,1)
   assert((chase-start)*sign>0)
   assert(Math.abs(chase-start)<.06)
   near(chaseYaw(start,v,1/hz,sea,true,0),chaseYaw(start,v,1/hz,sea,true))
  }
 }
})

test('43.6.3 확대 후 남은 손으로 계속 회전하고 취소·중복 해제 때는 새 동작을 만들지 않는다',t=>{
 const previous=globalThis.window
 globalThis.window=new EventTarget()
 t.after(()=>{if(previous===undefined)delete globalThis.window;else globalThis.window=previous})
 const ui={},cam=cameraInput(new EventTarget(),ui,{},()=>true,()=>{})
 const move=event(75,62,1),up={...event(210,75,2),type:'pointerup'}
 cam.down(event(100,0,1));cam.down(event(200,35,2))
 assert(cam.move(move));near(ui.distance23,2)
 const anchor=cam.up(up)
 assert.deepEqual(anchor,{pointerId:1,clientX:75,clientY:30,timeStamp:75})
 assert.equal(cam.up({...up,type:'lostpointercapture'}),undefined)
 const look=freeLook43(),prefs=phoneProfile39({})
 let yaw=0
 look.begin(anchor)
 assert(!look.move(event(80,90,1),prefs,false,x=>yaw+=x))
 near(yaw,0)
 assert(look.move(event(110,115,1),prefs,false,x=>yaw+=x))
 assert(yaw>0);near(ui.distance23,2)
 cam.down(event(55,122,2))
 assert.equal(cam.up({...up,type:'pointercancel'}),undefined)
 cam.cancel();assert.equal(cam.touching(),false)
})
