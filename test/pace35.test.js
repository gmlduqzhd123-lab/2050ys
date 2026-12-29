import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {quality35,eco35,gate35,governor35,kinds35,picker35,plan35,rate35,ratio35} from '../src/pace35.js'
import {validPrefs} from '../src/storage20.js'
import {options25} from '../src/hud25.js'

// 화면이 hz 로 부를 때 실제로 그린 시각들
const drawn=(hz,rate,secs=20,shake=0)=>{
 const gate=gate35(),out=[];let seed=3
 for(let i=1;i<hz*secs;i++){seed=seed*16807%2147483647;const t=5000+i*1000/hz+(seed/2147483647-.5)*shake;if(gate(t,rate))out.push(t)}
 return out.slice(5)
}
const gaps=a=>a.slice(1).map((t,i)=>t-a[i]),fps=a=>1000*(a.length-1)/(a.at(-1)-a[0])

test('34.19 휴대폰은 초당 60장까지만 그리고 60~75Hz 화면에서는 한 장도 거르지 않는다',()=>{
 for(const hz of [59.94,60,60.5,61,72,75])for(const shake of [0,1])assert(Math.abs(fps(drawn(hz,60,20,shake))-hz)<.3,hz+'Hz '+fps(drawn(hz,60,20,shake)))
 for(const hz of [90,100,120,144,165,240]){const f=fps(drawn(hz,60,20,.4));assert(f>54&&f<74,hz+'Hz '+f)}
 // 120Hz 에서는 두 번에 한 번씩 고르게 그린다.
 assert(gaps(drawn(120,60)).every(g=>Math.abs(g-1000/60)<.1))
 assert(gaps(drawn(90,60)).every(g=>g<23))
})
test('34.19 절전은 어느 화면에서나 초당 30장이고 고품질과 컴퓨터는 제한하지 않는다',()=>{
 for(const hz of [60,90,120,144]){const f=fps(drawn(hz,rate35('eco',true,false)));assert(f>28.5&&f<31,hz+'Hz '+f)}
 assert.equal(rate35('eco',false,false),30);assert.equal(rate35('auto',true,false),60);assert.equal(rate35('low',true,false),60)
 assert.equal(rate35('high',true,false),0);assert.equal(rate35('auto',false,false),0)
 // 제목 화면은 휴대폰에서 천천히 그린다.
 assert.equal(rate35('auto',true,true),30);assert.equal(rate35('high',true,true),30)
 assert.equal(rate35('auto',false,true),0);assert.equal(rate35('high',false,true),0);assert.equal(rate35('eco',false,true),30)
 assert.equal(fps(drawn(120,0))>119,true)
})
test('34.19 느린 뒤 한 장이 밀려도 곧 제 속도로 돌아온다',()=>{
 const gate=gate35();let t=0;const out=[]
 for(let i=0;i<200;i++){t+=i===50?180:1000/120;if(gate(t,60))out.push(t)}
 const late=gaps(out).slice(30);assert(late.every(g=>g<17),String(Math.max(...late)))
})

// cost(단계) 는 그 단계에서 한 장에 걸리는 시간(ms). 화면은 60Hz 로 부른다.
function play(gov,cost,secs,{goal=1/60,cap=0,spike=0}={}){
 let t=0,changes=[],frames=0
 while(t<secs){
  let ms=Math.max(1000*goal,cap,cost(gov.level));if(spike&&++frames%spike===0)ms=50
  t+=ms/1000
  if(gov.tick(ms/1000,goal))changes.push([Math.round(t),gov.level])
 }
 return changes
}
test('34.19 초당 30~45장으로 끊기면 몇 초 안에 화면 크기를 줄여 빨라진다',()=>{
 for(const first of [22,25,28,33]){
  const plan=plan35('auto',false),gov=governor35(),cost=n=>4+(first-4)*(plan.steps[n]/plan.steps[0])**2
  const log=play(gov,cost,14)
  assert(log.length&&log[0][0]<=4,first+'ms '+JSON.stringify(log))
  assert(cost(gov.level)<20.9||gov.level===3,first+'ms → '+cost(gov.level)+' '+JSON.stringify(log))
 }
})
test('34.19 화면 크기 탓이 아니면 흐리게 두지 않고 되돌린다',()=>{
 // 휴대폰이 스스로 30장으로 묶은 때와 계산이 오래 걸리는 때
 const gov=governor35(),log=play(gov,()=>9,90,{cap:1000/30})
 assert.equal(gov.level,0,JSON.stringify(log));assert(log.length<=4,JSON.stringify(log));assert(log.at(-1)[0]<16)
 // 한 번 헛수고한 뒤에는 점점 드물게 다시 해 본다.
 const long=governor35();assert(play(long,()=>9,3600,{cap:1000/30}).length<=16)
 // 쉬는 동안에도 전보다 훨씬 느려지면 다시 낮춘다.
 const turn=governor35();play(turn,()=>22,30);assert.equal(turn.level,0);play(turn,n=>[40,32,26,20][n],8);assert(turn.level>1)
 const pc=governor35(true);play(pc,()=>30,60);assert.equal(pc.level,1);play(pc,()=>30,60);play(pc,()=>30,60);assert.equal(pc.level,1);assert.equal(pc.step,0)
})
test('34.19 가끔 튀는 것에는 움직이지 않고, 오래 한가하면 한 칸씩 되돌리되 오르내리지 않는다',()=>{
 assert.deepEqual(play(governor35(),()=>14,120,{spike:60}),[])
 const gov=governor35();play(gov,n=>[30,24,19,16][n],8);assert(gov.level>0)
 play(gov,()=>10,200);assert.equal(gov.level,0)
 // 한 칸 차이로 느려지는 기기에서 10분 동안 몇 번만 바뀐다.
 const edge=governor35(),log=play(edge,n=>n?16:23,600);assert(log.length<=8,JSON.stringify(log))
 assert(log.filter(([,n])=>n===0).length<=4)
})
test('34.19 처음 몇 초만 유난히 느렸던 기기도 흐린 채로 남지 않는다',()=>{
 // 3초 동안 42ms, 그 뒤로는 화면 크기와 무관하게 33.4ms
 const gov=governor35();play(gov,()=>42,3);play(gov,()=>33.4,60);assert.equal(gov.level,0)
 // 정말 화면 크기 탓이면 되돌려 보는 일이 드물다.
 const slow=governor35(),log=play(slow,n=>[60,47,36,28][n],600);assert(log.filter(([,n])=>n===0).length<=4,JSON.stringify(log));assert.equal(slow.level,3)
})
test('34.19 한 번 느려졌다가 초당 50장으로 돌아온 휴대폰도 다시 또렷해진다',()=>{
 for(const ms of [18.7,20,20.7]){const gov=governor35();play(gov,()=>30,4);assert(gov.level>0);play(gov,()=>ms,170);assert.equal(gov.level,0,ms+'ms')}
})
test('34.19 자주 지도를 여는 사람의 화면도 되돌아온다',()=>{
 const gov=governor35();play(gov,n=>[30,24,19,16][n],8);assert(gov.level>0)
 for(let i=0;i<16;i++){play(gov,()=>10,14);gov.pause()}
 assert.equal(gov.level,0)
})
test('34.19 줄이면 빨라지는 휴대폰은 가끔 끊겨도 원래 크기로 되돌아가 머물지 않는다',()=>{
 // 처음 크기 31·34·29장, 가장 작은 크기 40·44·38장. 느린 출렁임 5%에 약 28초마다 80ms 끊김.
 for(const [slow,fast] of [[31,40],[34,44],[29,38]])for(let seed=1;seed<=12;seed++){
  let n=seed*7919;const rnd=()=>(n=(n*1103515245+12345)%2147483648)/2147483648
  const gov=governor35();let t=0,drift=0,full=0,next=20+rnd()*16
  while(t<900){
   drift+=(rnd()-.5)*.004-drift*.002;let ms=1000/(slow+(fast-slow)*gov.level/3)*(1+Math.max(-.05,Math.min(.05,drift*6)))
   if(t>next){ms+=80;next=t+20+rnd()*16}
   if(!gov.level)full+=ms/1000;t+=ms/1000;gov.tick(ms/1000,1/60)
  }
  assert(full<900*.3,slow+'→'+fast+' 씨앗 '+seed+' 원래 크기로 있던 시간 '+full.toFixed(0)+'초')
 }
})
test('34.19 메뉴를 열고 닫는 사이의 끊김은 세지 않는다',()=>{
 const gov=governor35()
 for(let i=0;i<40;i++){for(let j=0;j<12;j++)assert(!gov.tick(.05,1/60));gov.pause()}
 assert.equal(gov.level,0)
})
test('34.19 절전에서는 30장을 기준으로 느린지 본다',()=>{
 assert.deepEqual(play(governor35(),()=>20,60,{goal:1/30}),[])
 assert(play(governor35(),n=>n?30:48,10,{goal:1/30}).length)
})
test('34.19 저사양은 휴대폰에서 화소 수를 30% 넘게 줄인다',()=>{
 const size=(q,high,w,h,dpr,step=0)=>{const r=ratio35(plan35(q,high),step,w,h,dpr);return Math.floor(w*r)*Math.floor(h*r)}
 for(const [w,h,dpr] of [[360,800,3],[412,915,2.6],[390,844,3],[844,390,3]]){
  assert(size('low',false,w,h,dpr)<size('auto',false,w,h,dpr)*.71,w+'x'+h)
  assert.equal(size('low',false,w,h,dpr),size('eco',false,w,h,dpr))
  for(let n=1;n<4;n++)assert(size('auto',false,w,h,dpr,n)<size('auto',false,w,h,dpr,n-1))
 }
 assert(size('low',false,1180,820,2)<size('auto',false,1180,820,2)*.8)
 // 컴퓨터의 저사양은 예전과 같다.
 for(const [w,h,dpr] of [[1920,1080,1],[1536,864,1.25],[1440,900,2]])assert.equal(ratio35(plan35('low',true),0,w,h,dpr).toFixed(3),(Math.min(dpr,1.17,1280/w)*.86).toFixed(3))
 // 절전으로 켠 컴퓨터도 자동으로 되돌리면 원래 크기가 된다.
 assert.equal(ratio35(plan35('auto',true),0,1920,1080,1),1);assert(ratio35(plan35('eco',true),0,1920,1080,1)<.5)
 assert.equal(ratio35(plan35('auto',true),0,1920,1080,1),1)
})
test('34.19 화질과 절전은 일시 정지에서 바로 바꿀 수 있고 설정은 저장된다',()=>{
 for(const quality of kinds35){
  const html=options25({quality,keys:{}},()=>'',(a,b,body)=>body)
  assert.match(html,new RegExp('value="'+quality+'" selected'));assert.equal(html.match(/data-setting="quality"/g).length,1)
  assert(validPrefs({quality}))
 }
 assert(!picker35({quality:'auto'}).includes('다음 실행'))
 assert(validPrefs({quality:'eco',before35:'balanced'}));assert(!validPrefs({before35:'eco'}));assert(!validPrefs({quality:'max'}))
})
test('34.19 절전을 끄면 어디서 켰든 바로 전에 고른 화질로 돌아간다',()=>{
 for(const quality of ['auto','high','balanced','low']){
  const o={quality:'auto',before35:'high'}
  quality35(o,quality);quality35(o,'eco');quality35(o,'eco');eco35(o);assert.equal(o.quality,quality)
  eco35(o);assert.equal(o.quality,'eco');eco35(o);assert.equal(o.quality,quality)
  assert(validPrefs({quality:o.quality,before35:o.before35}))
 }
 const old={quality:'eco'};eco35(old);assert.equal(old.quality,'auto')
})
test('34.19 게임이 실제로 장수 제한, 자동 조절, 절전 단추, 미리 만들기를 쓴다',()=>{
 const game=readFileSync(new URL('../src/game.js',import.meta.url),'utf8'),view=readFileSync(new URL('../src/view.js',import.meta.url),'utf8'),panels=readFileSync(new URL('../src/panels.js',import.meta.url),'utf8')
 assert.match(game,/ui\.rate38=autoPlay\?Math\.min\(limit37,hz\):rate35\(opts\.quality,handheld35,ui\.mode==='home'\)/)
 assert.match(game,/!restorePending&&!due35\(now,ui\.rate38\)/)
 assert.match(game,/monitor35\.start\(now,s\.harbor23\|\|s,ui\.rate38\)/)
 assert.match(game,/button\('eco35','절전'/);assert.match(game,/eco35\(opts\);save\('prefs',opts\);view\.setQuality/)
 assert.match(game,/if\(opts\.quality==='eco'&&from35&&from35!=='eco'\)opts\.before35=from35/);assert.match(game,/e\.repeat&&e\.code\.endsWith\('Enter'\)&&e\.target\.dataset\?\.action==='eco35'\)e\.preventDefault\(\)/)
 assert.match(game,/k==='quality'\)view\?\.setQuality/);assert.match(game,/window\.classroom20\|\|schoolLink/)
 // 타고 가다 저장한 길은 탈것이 있는 곳을 준비한다.
 assert.match(game,/ahead35\.spot=ahead35\.far&&!ahead35\.far\.road33\?\.inside\?\.cast\?position23\(ahead35\.far\)/);assert.match(game,/position23\(s\.harbor23\):null\)/)
 assert.match(view,/pace\.tick\(dt,1\/\(ui\.rate38\|\|\(eco\?30:60\)\)\)/);assert.match(view,/plan35\(quality,wide\)/);assert.match(panels,/picker35\(o\)/)
})
