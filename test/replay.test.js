import test from 'node:test'
import assert from 'node:assert/strict'
import {buildSync} from 'esbuild'
import fs from 'node:fs'
import {runInNewContext} from 'node:vm'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

// Run the production fixed-tick simulation and key handlers without WebGL or audio.
// The harness is bundled in memory and never inserted in the shipped game.
const folder=fileURLToPath(new URL('../src/',import.meta.url))
function replay(layout=null){
 const source=fs.readFileSync(path.join(folder,'game.js'),'utf8')
 const keyboard=source.slice(source.indexOf('function remapped('),source.indexOf("$('strike').addEventListener"))
 const main=source.split("document.addEventListener('click'")[0]
  .replace("import {init} from './view.js'","")
  .replace("import {cameraSetup,studioControls,saveFrame} from './studio.js'","")
  .replace("import * as audio from './sound.js'","const audio=nullNode")
  .replace('Math.floor(Math.random()*65535)','1')
 const prelude=`
 const nullNode=new Proxy(function(){return nullNode},{get(o,k){return k==='innerHTML'?o.innerHTML||'':k==='length'?0:nullNode},set(o,k,v){if(k==='innerHTML')o[k]=v;return true}})
 globalThis.document=nullNode
 globalThis.window={}
 const Image=class{},navigator={maxTouchPoints:0},matchMedia=()=>({matches:false})
 const listeners={},addEventListener=(type,callback)=>{listeners[type]=callback}
 const store=new Map(),localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)}
 `
 const drive=`
 loading=false;view=nullNode;opts.mute=true
 if(${JSON.stringify(layout)})selectLayout(opts,keyLabels,${JSON.stringify(layout)})
 function steps(n){for(let i=0;i<n;i++)tick()}
 function walk(goalAt,done){
  held={ArrowUp:1}
  for(let i=0;i<1800&&!s.finish&&!done();i++){
   faceTarget(goalAt());tick()
  }
  clearKeys()
 }
 module.exports={
  replayJoin28(){
   level='normal';start()
   Object.assign(s,targets.B,{area:'B',started:true,seen:['A','B'],enemies:[]})
   active='B';choose();cmd('quiet');steps(149);cmd('cancelAct');steps(2)
   const stopped=ui.mode==='play'&&s.team.length===0
   active='B';choose();cmd('quiet');steps(149)
   const pending=ui.mode==='act'&&s.team.length===0
   steps(2)
   return [stopped,pending,ui.mode,s.team.join(','),s.echoes.length]
  },
  quietJoin(){
   level='normal';start()
   Object.assign(s,targets.B,{area:'B',started:true,seen:['A','B'],enemies:[]})
   active='B';choose()
   const label=layer.innerHTML.includes('5초 · 메아리 없음')
   cmd('quiet');steps(149)
   const pending=ui.mode==='act'&&action.elapsed===149&&s.team.length===0
   steps(1)
   return [label,pending,ui.mode,s.team.join(','),s.echoes.length]
  },
  standard31(){
   const press=code=>{listeners.keydown({code,preventDefault(){}});listeners.keyup({code})}
   level='normal';start()
   const before=s.killLog.length
   press('KeyA');press('KeyS')
   const after=s.killLog.length
   s.z=8.1;s.yaw=-Math.PI/2
   const initial=s.loadout.selected
   press('KeyE')
   const picked=s.loadout.selected
   start(null,'D')
   Object.assign(s,doorAt('D'));s.z+=1
   press('KeyE')
   return [opts.layout31,before,after,initial,picked,s.room?.unit]
  },
  actionKeys(){
   const down=code=>listeners.keydown({code,preventDefault(){}})
   const up=code=>listeners.keyup({code})
   const tap=code=>{down(code);up(code)}
   level='normal';start()
   tap('KeyJ')
   const before=s.killLog.length
   down('KeyA')
   const hit=s.killLog.length,heldAttack=strikeHeld
   steps(16)
   const repeated=s.loadout.cooldown>0
   up('KeyA');steps(20)
   const released=!strikeHeld&&!s.loadout.cooldown
   s.z=8.1;s.yaw=-Math.PI/2
   tap('KeyE')
   const initial=s.loadout.selected
   tap('KeyS')
   const picked=s.loadout.selected
   start(null,'D')
   Object.assign(s,doorAt('D'));s.z+=1
   tap('KeyS')
   return [before,hit,heldAttack,repeated,released,initial,picked,s.room?.unit]
  },
  space29(keys){
   level='normal';start()
   const keydown=code=>listeners.keydown({code,preventDefault(){}})
   keys.forEach(keydown);keydown('Space')
   const x=s.x,z=s.z
   steps(12);const apex=s.air29?.age
   keydown('Space');const held=s.air29?.age
   steps(16)
   const out=[apex,held,!!s.air29,Math.hypot(s.x-x,s.z-z)]
   clearKeys();return out
  },
  startMotion(keys,{toggle=false,axis=0,indoor=false}={}){
   level='normal';start();opts.toggle=toggle
   if(indoor)s.room={trip:0,x:0,z:8,origin:0}
   const p=s.room||s,x=p.x,z=p.z
   stick.z=axis
   let stopped=false
   for(const code of keys){
    listeners.keydown({code,preventDefault(){stopped=true}})
    if(toggle&&code.startsWith('Shift'))listeners.keyup({code})
   }
   steps(15)
   for(const code of keys)listeners.keyup({code})
   stick.z=0
   const dx=p.x-x,dz=p.z-z
   steps(3);opts.toggle=false
   return [dx,dz,stopped,p.x-x===dx&&p.z-z===dz,s.started]
  },
  viaMuseum(late){
   level='normal';start(null,'D')
   s.enemies=[];s.closed=null;s.team=['B','D'];s.films=0;s.gear=[]
   s.tick=late?14401:6350
   cmd('map');cmd(late?'mayday':'backupRoute')
   const visits=[]
   for(let i=0;i<3;i++){
    const relay=signalAt(s)
    if(!relay)break
    walk(waypoint,()=>dist(s,relay)<=1.54)
    if(extraAction()?.[0]!=='maydayRelay')return [s.area,s.x,s.z,s.tick,s.finish]
    visits.push(s.area);cmd('interact')
    if(i===0)start({current:snap(),points:[],training:true})
   }
   return [visits.join(''),s.backupRelay,s.rescueStep,s.kits]
  },
  hunt(){
   level='normal';start(null,'D');s.enemies=[]
   cmd('bag');cmd('kit:3');cmd('watch:1');cmd('supplyRoute:wire')
   const marks=[]
   for(let i=0;i<2;i++){
    const box=tracked(s)
    marks.push(box.key)
    walk(waypoint,()=>dist(s,box.at)<1.68)
    if(i===0){
     cmd('interact');cmd('take:boxD:parts')
     steps(1);start({current:snap(),points:[],training:true})
    }else marks.push(extraAction()?.[0])
   }
   return [s.bag.parts,...marks]
  },
  joinAtHarbor(){
   cmd('trial')
   cmd('order')
   pickPin('F')
   walk(waypoint,()=>s.area==='F'&&dist(s,targets.F)<=1.58)
   faceTarget(targets.F)
   cmd('interact');tick();cmd('interact')
   const early=action===null&&gathering(s)>119
   let max=0
   for(let i=0;i<870;i++){
    const before=s.team.map(k=>({...s.party[k]}))
    tick()
    for(const [j,k] of s.team.entries())max=Math.max(max,dist(before[j],s.party[k]))
    if(i===300)s=hydrate(snap())
   }
   const far=gathering(s)
   cmd('interact');steps(400)
   return [early,max,far,s.finish]
  },
  secret(){
   cmd('trial');Object.assign(s,switchBox,{crouch:true})
   cmd('interact');cmd('interact')
   if(ui.mode!=='spend31'||!s.bag.paper)throw Error('인화지 확인 누락')
   cancel()
   if(ui.mode!=='play'||!s.bag.paper)throw Error('취소 후 인화지 유실')
   cmd('interact');cmd('spend31')
   const secret=s.room?.secret
   held={ArrowUp:1,ShiftLeft:1};steps(55);held={ArrowLeft:1,ShiftLeft:1};steps(24);held={ArrowUp:1,ShiftLeft:1};steps(16)
   clearKeys();cmd('interact')
   const outside=s.area==='DF'&&!s.room&&s.hiddenWalk&&!s.bag.paper
   return [secret,outside,s.x,s.z]
  },
  threat(close,far){
   cmd('trial')
   Object.assign(s,targets.F,{area:'F',trail:[],party:{}})
   s.enemies=[{...s.enemies[0],id:'EF',area:'F',x:239,z:7,face:Math.PI,kind:0,awake:true,ai:'walk',stun:0},
   {...s.enemies[0],id:'EF',area:'F',x:226,z:4,face:1.57,kind:0,awake:true,ai:'chase',last:s.tick/30,since:s.tick/30,tx:239,tz:4,stun:0}].filter((_,i)=>i?far:close)
   tick();cmd('interact')
   return [danger.alert,danger.near,action?.type==='board']
  },
  preserve(how){
   if(previous())cmd('newAsk')
   level='saga';cmd('new');s.started=true;s.seen=['A'];s.history=['A'];steps(90);checkpoint();pause();cmd('home')
   const main=get('slot',null),backup=get('backup',null)
   cmd(how)
   const start=s.films
   if(how==='trial'){
    pickPin('F')
    walk(waypoint,()=>s.area==='F'&&dist(s,targets.F)<=1.58)
    faceTarget(targets.F);cmd('interact');steps(420)
   }else{s.tick=17999;steps(1)}
   const button=layer.innerHTML.includes('data-action="repeat"')&&!layer.innerHTML.includes('data-action="new"')
   const result=s.finish
   cmd('repeat')
   const onceMore=s.trial&&s.films===start
   pause();cmd('home')
   const ok=JSON.stringify(main)===JSON.stringify(get('slot',null))&&JSON.stringify(backup)===JSON.stringify(get('backup',null))
   cmd('continue')
   return [button,result,onceMore,ok,s.mode]
  },
  pier(how){
   cmd('trial')
   if(how==='film'){activate();steps(32);release()}
   if(how==='sound'){cmd('recorder');steps(21)}
   if(how==='dark'){
    s.crouch=true;walk(()=>switchBox,()=>dist(s,switchBox)<1.73)
    cmd('interact');s.crouch=false
   }
   walk(waypoint,()=>s.area==='F'&&dist(s,targets.F)<=1.58)
   faceTarget(targets.F);cmd('interact');steps(240)
   return [s.finish,s.exitPath,s.killLog.length,remaining(s)]
  },
  jetty(){
   cmd('lastPrint')
   const films=s.films
   Object.assign(s,{area:'F',x:240.46,y:0,z:16.84,enemies:[],yaw:Math.PI,party:{},trail:[]});accompany(s)
   cmd('interact')
   const need=action.need;steps(need)
   return [films,need,s.finish]
  },
  interrupt(classic,at,force){
   opts.continuous=classic
   level='normal';if(previous())cmd('newAsk');cmd('new')
   Object.assign(s,targets.F,{area:'F',started:true,team:['B','E'],enemies:[]});accompany(s)
   cmd('interact');steps(at)
   if(force){
    s.enemies.push({id:'EF',kind:0,area:'F',ai:'chase',x:s.x+2,z:s.z,y:0,local:0,dir:1,last:s.tick/30,since:0,face:-1.57,suspicion:1,reach:0})
    steps(1);s.enemies=[];steps(1)
   }else cmd('cancelAct')
   if(ui.mode!=='play')throw Error('승선 중단 실패')
   pause();cmd('home');cmd('continue');cmd('interact')
   const need=action.need
   steps(need-1)
   if(s.finish)throw Error('승선이 미리 끝남')
   steps(1);return [need,s.finish]
  }
 }
 `
 const code=buildSync({stdin:{contents:prelude+main+keyboard+drive,resolveDir:folder},bundle:true,platform:'node',write:false,format:'cjs'}).outputFiles[0].text
 const context={};runInNewContext(code,{module:context});return context.exports
}
const game=replay('legacy')
test('28.1 149틱에서 합류 중단 후 재시도해도 동료는 한 명만 합류',()=>{
 assert.deepEqual([...replay().replayJoin28()],[true,true,'talk','B',0])
})
test('조용히 합류는 5초로 표시되고 150번째 틱에 메아리 없이 완료된다',()=>{
 assert.deepEqual([...replay().quietJoin()],[true,true,'talk','B',0])
})
test('14.6.1 새 게임 첫 0.5초에 방향키만으로 달리고 키를 떼면 멈춘다',()=>{
 for(const [key,x,z] of [['ArrowUp',0,-2.15],['ArrowDown',0,2.15],['ArrowLeft',-2.15,0],['ArrowRight',2.15,0]]){
  const [dx,dz,prevented,stopped,started]=game.startMotion([key])
  assert.ok(Math.hypot(dx-x,dz-z)<1e-6,key)
  assert.ok(prevented&&stopped&&!started)
 }
 const [x,z]=game.startMotion(['ArrowUp','ArrowRight'])
 assert.ok(Math.abs(Math.hypot(x,z)-2.15)<1e-6)
})
test('14.6.1 WASD는 이동하지 않고 양쪽 Shift와 걷기 전환 설정을 지원한다',()=>{
 for(const code of ['KeyW','KeyA','KeyS','KeyD'])assert.deepEqual([...game.startMotion([code])],[0,0,false,true,false])
 for(const shift of ['ShiftLeft','ShiftRight'])for(const toggle of [false,true]){
  const [,z]=game.startMotion([shift,'ArrowUp'],{toggle})
  assert.ok(Math.abs(z+1.125)<1e-6)
 }
 assert.ok(Math.abs(game.startMotion(['ArrowUp'],{toggle:true})[1]+2.15)<1e-6)
})
test('14.6.1 실내와 터치 스틱에서도 달리기 및 느린 이동을 구분한다',()=>{
 const distance=(keys,options)=>-game.startMotion(keys,options)[1]
 assert.ok(Math.abs(distance(['ArrowUp'],{indoor:true})-2.15)<1e-6)
 assert.ok(Math.abs(distance(['ArrowDown'],{indoor:true})+2.15)<1e-6)
 assert.ok(distance(['ShiftLeft','ArrowUp'],{indoor:true})<1.3)
 assert.ok(Math.abs(distance([],{axis:-1})-2.15)<1e-6)
 assert.ok(distance([],{axis:-.65})<1.125)
 assert.ok(Math.abs(distance(['KeyC','ArrowUp'])-.525)<1e-6)
})
test('종포→등대 대기·호출·중간 저장 후 두 동료가 뛰어와야 승선',()=>{
 const [early,max,far,result]=game.joinAtHarbor()
 assert.equal(early,true);assert(max<=.196);assert(far<=6);assert.equal(result,'escape')
})
test('종포에서 인화지로 비상문을 찾아 실제 이동으로 그늘진 잔교 진입',()=>{
 assert.deepEqual([...game.secret()],[true,true,126.4,1.64])
})
test('배회자가 먼 추격자의 승선 차단 거리를 바꾸지 않는다',()=>{
 assert.deepEqual([...game.threat(true,false)],[0,3,true])
 assert.deepEqual([...game.threat(false,true)],[1,13,true])
 assert.deepEqual([...game.threat(true,true)],[1,3,true])
})
for(const [mode,end] of [['trial','escape'],['lastPrint','late']])test('도전 재시작 및 본편 보호 '+mode,()=>{
 assert.deepEqual([...game.preserve(mode)],[true,end,true,true,'saga'])
})
for(const how of ['film','sound','dark'])test('종포 90초에서 '+how+' 경로로 동료 두 명과 탈출',()=>{
 const [finish,choice,kills,time]=game.pier(how)
 assert.equal(choice,how);assert.equal(finish,'escape')
 assert.equal(kills,how==='film'?1:0);assert.ok(time>0)
})
test('마지막 한 장 모드와 선박 앞 보조 승선점',()=>{
 assert.deepEqual([...game.jetty()],[1,240,'escape'])
})
for(const [classic,at,force,need] of [[false,89,false,240],[false,90,true,150],[false,132,false,150],[true,132,true,240]]){
 test('승선 중단 후 저장 복원 '+at+'틱 '+(classic?'연속':'단계별')+(force?' 추격':' 취소'),()=>{
  assert.deepEqual([...game.interrupt(classic,at,force)],[need,'escape'])
 })
}

test('15.5 수동 우회 및 잔교 폐쇄 후 전시관 수신기로 걸어서 구조를 마친다',()=>{
 for(const late of [false,true])assert.deepEqual([...replay().viaMuseum(late)],['DEF',true,3,2])
})
test('15.5 재료 길 안내로 보급함을 쓰고 다른 품목을 챙기면 다음 건물까지 안내한다',()=>{
 assert.deepEqual([...replay().hunt()],[1,'boxD','deskD','enter'])
})

test('15.6.1 A를 누르면 공격하고 떼면 멈추며 S로 무기를 줍고 출입한다',()=>{
 assert.deepEqual([...replay('legacy').actionKeys()],[0,1,true,true,true,0,1,'D'])
})

test('29.1 본편 출발 전에도 Space로 제자리, 걷기, 달리기 도약',()=>{
 const game=replay()
 const jump=keys=>{
  const [age,held,air,length]=game.space29(keys)
  assert.deepEqual([age,held,air],[12,12,false])
  return length
 }
 assert.equal(jump([]),0)
 const slow=jump(['ShiftLeft','ArrowUp'])
 assert(slow>1&&jump(['ArrowUp'])>slow+1)
})

test('31.0 표준형 WASD로 이동하며 A와 S는 공격이나 조사를 실행하지 않고 E로 줍고 입장한다',()=>{
 const fresh=replay()
 assert.deepEqual([...fresh.standard31()],['standard',0,0,0,1,'D'])
 for(const [code,arrow] of [['KeyW','ArrowUp'],['KeyA','ArrowLeft'],['KeyS','ArrowDown'],['KeyD','ArrowRight']]){
  assert.deepEqual([...fresh.startMotion([code])],[...fresh.startMotion([arrow])])
 }
 assert.ok(fresh.space29(['KeyW'])[3]>2)
})

test('31.7 WASD와 방향키로 대각선 이동 중 점프해도 속도가 유지되고 중복 점프가 없다',()=>{
 const pc=replay()
 for(const pair of [['KeyW','KeyD'],['KeyS','KeyA'],['ArrowUp','ArrowLeft'],['ArrowDown','ArrowRight']]){
  const [apex,held,air,dist]=pc.space29(pair)
  assert.deepEqual([apex,held,air],[12,12,false])
  assert(Math.abs(dist-4.3*28/30)<1e-6)
 }
})
