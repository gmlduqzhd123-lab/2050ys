import test from 'node:test'
import assert from 'node:assert/strict'
import {statSync} from 'node:fs'
import {library43,mixer43} from '../src/mixer43.js'
import {audioDefaults43,track43,audioPanel43} from '../src/listen43.js'
import {effects43} from '../src/effects43.js'
import {voice43} from '../src/voice43.js'
import {messages43,dispatch43,dispatchLog43,validDispatch43} from '../src/dispatch43.js'
import {validPrefs} from '../src/storage20.js'
import {button} from '../src/panels.js'
import {calls35} from '../src/radio35.js'

const road=()=>({seat:-1,cars:[],clock:15,weather:'sun',road33:{map:'yeosu',lots43:[]},run24:{health:100}})
test('43.4 각 장면의 음악, 무전, 효과음 길이와 자막',()=>{
 const music=['dawn','stroll','shelter','beacon','drive','flight','chase','fight']
 for(const k of [...music,'yeop','soundscape'])assert(statSync(new URL('../assets/'+k+'43.mp3',import.meta.url)).size>210000,k)
 for(const [table,max]of [[voice43,49.81],[effects43,69.79]]){
  let end=0
  for(const [k,[a,b]]of Object.entries(table)){assert(a>end&&b>.1&&a+b<max,k);end=a+b}
 }
 assert.equal(Object.keys(voice43).length,24);assert.equal(Object.keys(effects43).length,22)
 assert.deepEqual(Object.keys(messages43).sort(),Object.keys(voice43).sort())
 assert(Object.keys(messages43).length+calls35.length>=30)
 const d=road(),o={...audioDefaults43},get=(v=0)=>track43(d,o,v)
 assert.equal(get(),'dawn');d.clock=490;assert.equal(get(),'stroll')
 assert.equal(get(.16),'chase');assert.equal(get(.79),'fight')
 d.seat=1;assert.equal(get(),'drive');d.seat=-1;d.flight43={active:true};assert.equal(get(),'flight')
 o.station43='off';assert.equal(get(),'');o.station43='stroll';assert.equal(get(),'stroll')
 d.flight43.active=false;d.road33.inside={};assert.equal(get(),'shelter')
 d.road33.inside.cast=true;d.road33.arrived=true;assert.equal(get(),'beacon')
})
test('43.4 이전 기록과 음량 최솟값과 최댓값, 잘못된 조절값',()=>{
 for(const o of [{},{...audioDefaults43},{music43:0,effects43:100,radio43:0,teacher43:false,station43:'off'}])assert(validPrefs(o))
 for(const o of [{music43:NaN},{effects43:101},{radio43:-1},{teacher43:'false'},{station43:'external'},{music43:'1'}])assert(!validPrefs(o))
 const html=audioPanel43({...audioDefaults43},button)
 for(const k of Object.keys(audioDefaults43))assert.equal(html.split('data-setting="'+k+'"').length,2)
})
test('43.4 전투 경고가 먼저, 잠시 놓친 무전은 지도에서 중복 없이 다시 듣기',()=>{
 const d=road(),r=dispatch43(),spoken=[],run=(flag=false)=>r.line(d,flag,v=>spoken.push(v),()=>spoken.push('cut'))
 assert(run().includes('출발'));d.clock+=3;assert(run().includes('출발'))
 assert.equal(run(true),'');assert.deepEqual(spoken,['start','cut']);assert(!r.cue(d,'start'))
 assert(!r.cue(d,'__proto__'));assert(r.cue(d,'change'));d.clock+=45;assert(run().includes('마음에'))
 assert.match(dispatchLog43(d.road33,button),/mix43:start/)
 assert(validDispatch43(d.road33));assert(validDispatch43({map:'yeosu'}))
 for(const signals43 of [null,3,['start','start'],['<b>'],['__proto__']])assert(!validDispatch43({map:'yeosu',signals43}))
 d.road33.map=null;assert(!r.cue(d,'ready'));assert.equal(run(),'')
})
test('43.4 요청 합치기, 실패 복구와 곡 두 개 보관',async()=>{
 const hits=[]
 const q=library43({decodeAudioData:async v=>({length:v.length})},async k=>{hits.push(k);if(k==='bad')throw Error('offline');return k})
 const [a,b]=await Promise.all([q.load('one'),q.load('one')]);assert.equal(a,b);assert.equal(hits.length,1)
 assert.equal(await q.load('bad'),null);assert.equal(await q.load('bad'),null);assert.equal(hits.length,2)
 await q.load('two');await q.load('yeop');await q.load('three')
 assert.equal(q.get('one'),undefined);assert(q.get('two')&&q.get('three')&&q.get('yeop'))
})
const fake=()=>{
 const started=[],sources=[]
 const param=()=>({value:1,setTargetAtTime(v){assert(Number.isFinite(v));this.value=v}})
 const node=()=>({gain:param(),frequency:param(),Q:param(),pan:param(),playbackRate:param(),connect:q=>q,start(at,from,len){started.push({from,len,loop:this.loop})},stop(){this.stopped=true}})
 const ctx={currentTime:1,destination:{},createGain:node,createBiquadFilter:node,createStereoPanner:node,createBufferSource(){const src=node();sources.push(src);return src}}
 const clips={load:async k=>({duration:80,id:k}),get:k=>({duration:80,id:k})}
 return {started,sources,ctx,mix:mixer43(ctx,node(),clips)}
}
test('43.4 배경 전환 중 일시 정지나 음소거 뒤 늦게 도착한 음원 금지',async()=>{
 const {mix,started}=fake(),o={...audioDefaults43},d=road()
 mix.update(d,o,1,1,0);mix.speak('hello')
 const p=mix.preview('yeop','hello',()=>{})
 mix.cut();await p;assert.equal(started.length,0)
 const q=road();mix.update(q,{...o,mute:true},1,1,0);mix.speak('start');await Promise.resolve()
 assert.equal(started.length,0)
})
test('43.4 엔진은 한 번만 열고 가속에 따라 피치와 밝기를 바꾼다',async()=>{
 const {mix,ctx,sources}=fake(),o={...audioDefaults43},d=road(),v={fuel:80,hp:100,v:3,model34:'sport'}
 d.seat=0;d.cars=[v]
 const go=(speed)=>mix.update(d,o,speed,1,0,{open:true,kmh:165,top:46,fuel:.001})
 assert(go(3));await Promise.resolve()
 const motor=sources.find(q=>q.loop&&q.buffer.id==='soundscape'),first=motor.playbackRate.value
 assert(motor);v.v=30
 for(let i=0;i<300;i++){ctx.currentTime+=1/30;d.clock++;go(30)}
 assert(motor.playbackRate.value>first);assert.equal(sources.filter(q=>q.loop&&q.buffer.id==='soundscape').length,1)
 mix.cut();assert(sources.every(q=>q.stopped))
})
test('43.4 정전이나 구조 방송 뒤 이어하기에서 지나간 안내를 쌓아 두지 않는다',()=>{
 const r=dispatch43(),d=road(),spoken=[]
 Object.assign(d.road33,{arrived:true,inside:{power:true,sheet:true,cast:true},campus43:{step:6}})
 function hear(){r.line(d,false,q=>spoken.push(q),()=>spoken.push('cut'))}
 hear();d.clock+=24;d.road33.campus43.step=7;hear()
 assert.deepEqual(spoken,['password','cut','mission'])
 for(let i=1;i<8;i++){d.clock+=55;hear()}
 assert.equal(spoken.length,3)
})
test('43.4 음악 다운로드가 실패하면 즉시 반복하지 않고 재연결 때 다시 읽는다',async()=>{
 const {ctx,sources}=fake(),o={...audioDefaults43},d=road(),hits=[]
 let ok=false
 const clips={load:async k=>{hits.push(k);return ok?{duration:20,id:k}:null},get:()=>null,retry(){ok=true}}
 const mix=mixer43(ctx,ctx.createGain(),clips)
 const tick=async t=>{ctx.currentTime=t;mix.update(d,o,0,0,0);await Promise.resolve()}
 await tick(1);await tick(3)
 assert.deepEqual(hits,['soundscape','yeop','dawn'])
 mix.connected();await tick(4)
 assert.equal(hits.length,6)
 assert.equal(sources.filter(q=>q.loop&&q.buffer.id==='dawn').length,1)
 await tick(7);assert.equal(hits.length,6)
 assert.match(await mix.preview('yeop','missing',()=>{}),/자막/)
 mix.cut()
})

test('44.5 정전·폭풍·헬기·일출과 기존 무전 자막, 실제 조종 음원과의 교대',async()=>{
 const {mix,ctx,started}=fake(),o={...audioDefaults43},d=road()
 d.road33.arrived=true
 const c=d.road33.fourth44={step:2,part:0,phase:22,parked:false}
 assert.equal(track43(d,o,0),'shelter')
 const heard=[],radio=dispatch43(),line=()=>radio.line(d,false,key=>heard.push(key),()=>{})
 assert.match(line(),/TV/);assert.deepEqual(heard,['screen'])
 c.step=8;d.clock+=9
 assert.equal(line(),'');assert.equal(track43(d,o,0),'chase')
 c.step=9;c.phase=134;assert.equal(track43(d,o,0),'flight')
 assert(mix.update(d,o,0,0,0));await Promise.resolve()
 assert.equal(started.filter(v=>v.from===effects43.rotor[0]).length,1)
 ctx.currentTime+=.2;c.phase=370
 assert(mix.update(d,o,0,0,0))
 assert.equal(started.filter(v=>v.from===effects43.rotor[0]).length,1)
 ctx.currentTime+=.2;c.phase=701
 assert(!mix.update(d,o,0,0,0));assert.equal(track43(d,o,0),'dawn')
 c.part=1;c.step=10;assert.equal(track43(d,o,0),'beacon')
 d.seat=0;o.station43='off';assert.equal(track43(d,o,0),'')
})
