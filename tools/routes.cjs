// Play 552 relay scenarios through the game tick function without a DOM or renderer.
// Optionally pass a JSON destination as the first argument.
const fs=require('fs'),es=require('esbuild'),path=require('path')
const src=fs.readFileSync('src/game.js','utf8').replaceAll('\r','').split("document.addEventListener('click'")[0]
.replace('Math.floor(Math.random()*65535)','globalThis.schedule')
.replace("import {init} from './view.js'","")
.replace("import {cameraSetup,studioControls,saveFrame} from './studio.js'","")
.replace("import * as audio from './sound.js'","const audio=blank")
const head=`
 const blank=new Proxy(function(){return blank},{get(t,k){return k==='length'?0:blank},set(){return true}})
 globalThis.document=blank
 globalThis.window={}
 const Image=class{},matchMedia=()=>({matches:false}),localStorage={getItem:()=>null,setItem(){}}
`
const tail=String(function testNow(){
 loading=false;view=blank;opts.mute=true
 const n=x=>+x.toFixed(2)
 globalThis.attempt=(choice,delay=0,mode='trial',wait=false,pace='run',interval=1)=>{
  cmd(mode)
  if(choice==='empty')Object.assign(s,{gear:[],bag:{},quick:null,cells:0,kits:0,films:0,charge:0,lamp:false})
  let state=()=>Object.fromEntries(s.team.map(k=>[k,{...s.party[k]}]))
  const status={mode,choice,delay,pace,interval,wait}
  let min=1e3,near=0,t0=-1,t1=-1,hops=[],chase=0,mis=0,goalD=null,stat={}
  function step(){
   const before=state()
   tick()
   if(danger.alert>0)chase++
   for(const k of s.team){
    let p=s.party[k]
    if(!p||!before[k])continue
    let displacement=dist(before[k],p)
    if(displacement>.5)hops.push({k,sec:n((s.tick-s.begin)/30),d:n(displacement),player:n(dist(before[k],s)),after:n(dist(s,p)),x:n(s.x),z:n(s.z)})
   }
   if(s.listReady&&goalD==null)goalD=n(dist(s.party.E,{x:116.1,z:-3.8}))
  }
  function steps(count){for(let i=0;i<count&&!s.finish;i++)step()}
  steps(delay*30)
  if(wait)cmd('order')
  if(choice==='film'){activate();steps(32);release()}
  if(choice==='sound'){cmd('recorder');steps(21)}
  if(choice==='dark'||choice==='kitchen'){
   cmd('low')
   let i=0
   while(dist(s,switchBox)>1.73&&i++<485&&!s.finish){
    faceTarget(switchBox);held.ArrowUp=1;step()
   }
   held={};cmd('interact')
   if(choice==='kitchen'){
    const paper=s.bag.paper
    cmd('interact')
    if(ui.mode!=='spend31'||!paper||s.bag.paper!==paper)throw Error('비상문 확인 전 인화지 검사 실패')
    cmd('spend31')
    if(!s.room?.secret||(s.bag.paper||0)!==paper-1)throw Error('비상문 진입 또는 인화지 차감 실패')
    held={ArrowUp:1,ShiftLeft:1};steps(55);held={ArrowLeft:1,ShiftLeft:1};steps(24);held={ArrowUp:1,ShiftLeft:1};steps(16)
    clearKeys();cmd('interact')
   }else cmd('low')
  }
  if(globalThis.nav==='manual')pickPin('F')
if(globalThis.nav==='call')cmd('navCall')
if(globalThis.nav==='pier')cmd('navPier')
if(globalThis.boot)cmd('quickUse')
status.nav=globalThis.nav;status.guide=String(s.guideCall);status.boot=!!s.buff.dry;status.lag=globalThis.lag;status.brake=!!globalThis.brake;status.seed=s.seed
  for(let i=0;i<2700&&!s.finish;i++){
   const o=targets.F
   if(s.area==='F'&&dist(s,o)<=1.58){faceTarget(o);break}
   const q=channel(s)
if(q)min=Math.min(min,dist(s,q))
if(q&&contactRadio(s)){near++;if(t0===-1)t0=i;t1=i;if(globalThis.nav!=='pier'&&i===t0+globalThis.lag)cmd('interact')}
if(i%interval===0)faceTarget(waypoint())
   held.ArrowUp=(globalThis.brake&&contactRadio(s)&&!s.callDone)?0:1;held.ShiftLeft=pace==='walk'||choice==='kitchen'&&s.x<218?1:pace==='mix'?+(danger.alert<=0):0;step()
  }
  clearKeys()
  let at=n((s.tick-s.begin)/30)
  if(!s.finish&&canUse('F')){
   cmd('interact')
   if(wait){step();cmd('interact')}
   const trail=[]
   for(let j=0;j<600&&!s.finish;j++){
    if(globalThis.trace&&j%15===0)trail.push([j,ui.mode,s.x.toFixed(2),s.z.toFixed(2),s.hp,(danger.pursuer||0).toFixed(2),s.regroupUntil-s.tick,s.checkedIn].join('/'))
    if(walking()&&s.regroupUntil>s.tick){status.retry=true;
      held={};faceTarget(waypoint())
      if(s.z>15.6){if(j%15===0)cmd('interact')}
      else held={ArrowUp:1}
    }else if(walking()&&j%10===0)cmd('interact')
    step()
   }
   if(globalThis.trace)console.log(trail.join(' '))
  }
  return {min:n(min),near,first:t0,last:t1,called:!!s.callDone,bonus:!!s.bonusSeat,log:JSON.stringify(record.calls),...status,at,time:n((s.tick-s.begin)/30),finish:s.finish||ui.mode,hp:s.hp,films:s.films,kill:s.killLog.length,route:s.hiddenWalk?'kitchen':s.exitPath||'-',siren:!!s.siren,board:boardTime(),chase:n(chase/30),minToDoor:goalD,hops}
 }
}).split('function testNow(){')[1].trim().slice(0,-1)
const js=es.buildSync({stdin:{contents:head+src+'\n'+tail,resolveDir:path.resolve('src')},write:false,bundle:true,platform:'node',target:'node20'}).outputFiles[0].text
new Function(js)()
module.exports=globalThis.attempt
if(require.main!==module)return
let rows=[]
Object.assign(globalThis,{focus:0,brake:false,boot:false,track:false})
function batch(nav,schedule,delay,lag,steps){
 Object.assign(globalThis,{schedule,lag,nav})
 let a=[]
 for(let t of steps)for(let i of [0,1,2])for(let c of ['direct','film','sound','dark']){
  let r=attempt(c,delay,'relay:'+i,false,'run',t)
  if(r.seed!==schedule||r.guide!==String(nav!=='pier'))throw Error('guide mismatch '+r.seed+' '+r.guide)
  delete r.hops;rows.push(r);a.push(r)
 }
 console.log(nav,schedule,lag,a.length,a.filter(x=>x.called).length,a.filter(x=>x.finish==='escape').length)
}
for(let lag of [15,30,45,60])batch('call',1,0,lag,[1,3,6,15,30])
for(let [schedule,delay,lag] of [[17,.7,20],[256,2.1,41],[4819,1.3,29],[30107,3.7,52]])batch('call',schedule,delay,lag,[2,8,12,22])
for(let nav of ['default','pier'])batch(nav,1,0,15,[1,3,6,15,30])
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(rows))
let bad=rows.filter(x=>x.finish!=='escape'||x.called!==(x.nav!=='pier'))
console.log('bad',bad.length,JSON.stringify(bad.slice(0,1)))
if(bad.length)process.exitCode=1
