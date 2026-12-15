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
function replay(){
 const main=fs.readFileSync(path.join(folder,'game.js'),'utf8').split("document.addEventListener('click'")[0]
  .replace("import {init} from './view.js'","")
  .replace("import {cameraSetup,studioControls,saveFrame} from './studio.js'","")
  .replace("import * as audio from './sound.js'","const audio=nullNode")
  .replace('Math.floor(Math.random()*65535)','1')
 const prelude=`
 const nullNode=new Proxy(function(){return nullNode},{get(_,k){return k==='length'?0:nullNode},set(){return true}})
 globalThis.document=nullNode
 globalThis.window={}
 const Image=class{},navigator={maxTouchPoints:0},matchMedia=()=>({matches:false})
 const store=new Map(),localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)}
 `
 const drive=`
 loading=false;view=nullNode;opts.mute=true
 function steps(n){for(let i=0;i<n;i++)tick()}
 function walk(goalAt,done){
  held={KeyW:1,ShiftLeft:1}
  for(let i=0;i<1800&&!s.finish&&!done();i++){
   faceTarget(goalAt());tick()
  }
  clearKeys()
 }
 module.exports={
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
   Object.assign(s,{area:'F',x:240.46,y:0,z:16.84,enemies:[],yaw:Math.PI})
   cmd('interact')
   const need=action.need;steps(need)
   return [films,need,s.finish]
  },
  interrupt(classic,at,force){
   opts.continuous=classic
   level='normal';cmd('new')
   Object.assign(s,targets.F,{area:'F',started:true,team:['B','E'],enemies:[]})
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
 const code=buildSync({stdin:{contents:prelude+main+drive,resolveDir:folder},bundle:true,platform:'node',write:false,format:'cjs'}).outputFiles[0].text
 const context={};runInNewContext(code,{module:context});return context.exports
}
const game=replay()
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
