import test from 'node:test'
import assert from 'node:assert/strict'
import {newCoast,prepare25,coastTick} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad33} from '../src/route33.js'
import {startRoad35} from '../src/route35.js'
import {at35,portal35,places35} from '../src/street35.js'
import {hear25} from '../src/tide25.js'
import {bed35,score35,threat35} from '../src/score35.js'
import {haven33} from '../src/route33.js'
import {valid20} from '../src/storage20.js'

const copy=d=>JSON.parse(JSON.stringify(d)),[P0,P1]=portal35
const put=s=>{const d=startRoad35(prepare25(nightShift24(newCoast(),8))),q=at35(s,1.6);Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw,clock:14400});d.foes.forEach((e,i)=>{const p=at35(Math.min(3900,s+420)+i*3,1);Object.assign(e,{x:p.x,z:p.z,down:0});delete e.target;delete e.hide35});return d}
const chase=(d,k,r)=>{const e=d.foes[k];Object.assign(e,{x:d.x+Math.sin(k)*r,z:d.z-Math.cos(k)*r,down:0,target:{x:d.x,z:d.z,until:d.clock+900}});return e}

// sound.js와 같은 마디를 숫자로만 계산한다. 1초를 만들어 소리 크기를 데시벨로 잰다.
const SR=24000,TAU=Math.PI*2,hiss=(()=>{let s=7;return new Float32Array(SR*2).map(()=>{s=(s*1664525+1013904223)>>>0;return s/2147483648-1})})()
function pass(x,hz,high=false){const w=TAU*Math.min(hz,SR*.49)/SR,c=Math.cos(w),a=Math.sin(w)/(2*10**.05),n=1+a,b=high?(1+c)/2:(1-c)/2,y=new Float32Array(x.length);let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<x.length;i++){const v=(b*x[i]+(high?-2:2)*b*x1+b*x2+2*c*y1-(1-a)*y2)/n;x2=x1;x1=x[i];y2=y1;y1=v;y[i]=v}return y}
function render(list){const out=new Float32Array(SR*2);for(const [hz,length=.4,loud=.08,off=0,end=hz,,cut=0] of list){const m=Math.min(out.length-Math.round(off*SR),Math.round(length*SR)),x=new Float32Array(Math.max(0,m));let p=0;for(let i=0;i<m;i++){if(hz){x[i]=Math.sin(p);p+=TAU*hz*(end/hz)**(i/SR/length)/SR}else x[i]=hiss[i]}
 const y=pass(x,hz?cut||350:end||510),a=Math.min(.085,length*.23);for(let i=0;i<m;i++){const t=i/SR;out[Math.round(off*SR)+i]+=.55*y[i]*(t<a?.0001*(loud/.0001)**(t/a):loud*(.00001/loud)**((t-a)/(length-a)))}}return out}
const level=x=>{let s=0;for(const v of x)s+=v*v;return 10*Math.log10(s/x.length+1e-14)},small=x=>pass(pass(x,500,true),500,true)
const burst=x=>{let b=-199;for(let i=0;i+SR/8<=x.length;i+=SR/16)b=Math.max(b,level(x.subarray(i,i+SR/8)));return b}
const base=(q,f=x=>x)=>level(f(Float32Array.from(pass(hiss,q.seaHz),(v,i)=>.78*(v*q.sea+pass.w[i]*q.wind))))
const bed=(q,f)=>{pass.w=pass(hiss,q.windHz);return base(q,f)}
const heard=(d,n=1920)=>{const from=d.clock,all=[];for(let t=0;t<n;t++){d.clock=from+t;const l=[];hear25(d,(...a)=>l.push(a),()=>{});if(l.length&&(t%60===8))all.push(l)}d.clock=from;return all}

test('34.20 구역 소리는 어디서나 바탕 소리보다 또렷하고 구역마다 다르다',()=>{
 const seen=new Set()
 for(const s of [120,700,1080,1200,2750,3500,3960]){
  const d=put(s),q={...bed35(d)},floor=bed(q,small),all=heard(d);assert(all.length>=12,s+' '+all.length)
  const loud=all.map(l=>burst(small(render(l)))).sort((a,b)=>a-b);assert(loud.at(-1)>floor+(s===1200?-2:2)&&loud[loud.length>>1]>-56,s+' '+loud.at(-1).toFixed(1)+' '+loud[loud.length>>1].toFixed(1)+' / '+floor.toFixed(1))
  for(const l of all)for(const a of l)assert(a.every(Number.isFinite)&&a[2]>0&&a[4]>0)
  assert(Math.max(...all.map(l=>burst(render(l))))<-22);seen.add(JSON.stringify(all[0]))
 }
 assert.equal(seen.size,7)
})

test('34.20 바닷소리는 바닷가에서만 크고 터널과 학교 안에서는 다르게 들린다',()=>{
 const at=s=>({...bed35(put(s))}),sea=at(80),town=at(800),far=at(3500)
 assert(bed(sea)>bed(town)+8);assert(bed(far)<bed(sea)-14);assert(sea.surf>far.surf)
 const hole=at((P0+P1)/2);assert(hole.seaHz<120&&hole.send>.2&&hole.rain<.001);assert(at(3500).send===.08)
})

test('34.20 빗소리는 비의 세기를 따르고 터널에서 사라지고 차 안에서는 지붕 소리가 난다',()=>{
 const rain=s=>bed35(put(s)).rain;assert.equal(rain(700),0);assert(rain(1340)>.04);assert(rain(1700)>rain(1340));assert(rain(P0-60)>rain(1700));assert(rain(P0-60)>.08)
 assert(rain(P0+3)<.05&&rain(P0+3)>0);assert(rain(P0+60)<.001);assert.equal(rain(P1+60),0)
 const d=put(2000),walk={...bed35(d)};d.seat=0;Object.assign(d.cars[0],{x:d.x,z:d.z});const ride={...bed35(d)};assert(ride.rain<walk.rain*.4&&ride.roof>walk.roof*2)
 // 메뉴에서 고른 날씨도 따른다.
 const c=put(700);c.road33.sky35=false;c.weather='rain';assert(bed35(c).rain>.04)
})

test('34.20 쫓길 때만 긴장되는 소리가 나고 가깝고 많을수록 빨라진다',()=>{
 const run=(d,n)=>{const f=score35(),notes=[],airs=[];for(let t=0;t<n;t++){d.clock++;f(d,(...a)=>notes.push([t,...a]),q=>airs.push({...q}))}return {notes,airs,f}}
 const calm=run(put(700),600);assert.equal(calm.notes.length,0);assert.equal(calm.airs.at(-1).tense,0)
 const one=put(700);chase(one,3,6);const a=threat35(one);chase(one,4,3);chase(one,6,3);const b=threat35(one);assert(a>.3&&a<.5);assert(b>.85&&b<=1)
 const c=put(700);chase(c,3,16);assert.equal(threat35(c),0);chase(c,3,4).target.listen=true;assert.equal(threat35(c),0);chase(c,3,4).hide35=true;assert.equal(threat35(c),0)
 const beats=r=>r.notes.filter(x=>x[1]===92).length;const slow=put(700),fast=put(700);chase(slow,3,5);for(const k of [1,2,3,4])chase(fast,k,2.5)
 const p=beats(run(slow,600)),h=run(fast,600);assert(p>18&&p<34,p);assert(beats(h)>p+6);assert(h.airs.at(-1).tense>.02&&h.airs.at(-1).sea<calm.airs.at(-1).sea)
 // 벗어나면 몇 초에 걸쳐 잦아든다.
 fast.foes.forEach(e=>delete e.target);const out=[];for(let t=0;t<300;t++){fast.clock++;out.push(h.f(fast,()=>{},()=>{}))}assert(out[30]>.4);assert(out[150]<.2);assert.equal(out[299],0)
 // 소리를 듣는 일은 기록을 바꾸지 않는다.
 const w=put(700);chase(w,3,4);const kept=JSON.stringify({...w,clock:0});run(w,200);assert.equal(JSON.stringify({...w,clock:0}),kept);assert(valid20('road35',copy(w)))
})

test('34.20 체력이 30보다 낮으면 심장 소리가 맥박을 대신한다',()=>{
 const run=(health,near,home=false)=>{const d=put(home?places35.gate-10:700),f=score35(),l=[];d.run24.health=health;if(near)for(const k of [1,3,4])chase(d,k,2.5);for(let t=0;t<900;t++){d.clock++;f(d,(...a)=>l.push([t,...a]),()=>{})}return {heart:l.filter(a=>a[1]===66),beat:l.filter(a=>a[1]===92)}}
 assert.equal(run(30,true).heart.length,0);assert(run(30,true).beat.length>40);assert.equal(run(29,false,true).heart.length,0)
 const q=run(29,false);assert(q.heart.length>30&&q.heart.length<36);assert(q.heart.at(-1)[3]<q.heart[0][3]*.6,'쫓기지 않으면 작아진다')
 const r=run(8,true);assert.equal(r.beat.length,0);assert(r.heart.length>45&&r.heart.length<60)
})

test('34.20 공격 예고는 비와 긴장 소리보다 또렷하고 그 순간 둘레 소리가 물러난다',()=>{
 for(const type of ['pounce','grab','crawl','call']){
  const d=put(2150);d.weather='rain';const e=chase(d,1,2.4);d.clock=14401;e.move35={type,at:d.clock,wind:20,angle:0};const l=[];hear25(d,(...a)=>l.push(a),()=>{});assert(burst(small(render(l)))>-46,type+' '+burst(small(render(l))).toFixed(1))
  let q;score35()(d,()=>{},v=>q=v);assert.equal(q.duck,.45)
 }
})

test('34.20 휘두르기만으로는 둘레 소리가 줄지 않고 매달린 감염자는 쫓기는 것으로 센다',()=>{
 const d=put(700);d.clock=14401;chase(d,1,.8).swing26={at:d.clock,delay:12,angle:0};let q;score35()(d,()=>{},v=>q=v);assert(!q||q.duck===1)
 const c=put(700);c.seat=0;Object.assign(c.cars[0],{x:c.x,z:c.z});c.cling35={by:1,car:0,side:1,along:0,at:c.clock,shake:0,pace:3};assert.equal(threat35(c),1)
})

test('34.20 안전지대에 들어서면 바로 뒤에 멈춘 무리가 있어도 맥박과 심장 소리가 그친다',()=>{
 for(const health of [100,20]){
  const d=put(places35.gate-10);d.run24.health=health;assert(haven33(d.x,d.z))
  for(const k of [0,1,2,3,4,5,6,7])chase(d,k,4).target.until=d.clock+108
  assert.equal(threat35(d),0);const f=score35(),l=[];for(let t=0;t<900;t++){d.clock++;f(d,(...a)=>l.push(a),()=>{})}assert.equal(l.length,0)
 }
 // 시한이 지난 표적은 쫓는 것으로 세지 않는다.
 const d=put(700);chase(d,3,4).target.until=d.clock;assert.equal(threat35(d),0)
})

test('34.20 맥박과 심장 소리는 큰비 속 휴대폰 스피커에서도 빗소리 위로 들린다',()=>{
 const thud=(hp,near)=>{const d=put(2150);d.weather='rain';d.run24.health=hp;if(near)for(const k of [1,3,4])chase(d,k,2.5);const f=score35();let l=[],best=[];for(let t=0;t<200;t++){d.clock++;l=[];f(d,(...a)=>l.push(a),()=>{});if(l.length)best=l}return burst(mid(render(best)))}
 const mid=x=>pass(pass(pass(x,480,true),480,true),850),rain=q=>{const x=Float32Array.from(pass(pass(hiss,1100,true),7200),v=>v*q.rain*.35);return level(mid(x))}
 const d=put(2150);d.weather='rain';const calm=rain(bed35(d));assert(thud(100,true)>calm+6,thud(100,true)+' '+calm);assert(thud(12,true)>calm+6);assert(thud(12,false)>calm+3)
})

test('34.20 쫓기지 않은 채 45초가 지나면 심장 소리가 그치고 다시 쫓기면 돌아온다',()=>{
 const d=put(700),f=score35(),l=[];d.run24.health=12;const go=n=>{for(let t=0;t<n;t++){d.clock++;f(d,hz=>{if(hz===66)l.push(d.clock)},()=>{})}}
 go(1340);assert(l.length>50);const n=l.length;go(900);assert(l.length<=n+1);chase(d,3,4);go(60);assert(l.length>n+1)
})

test('34.20 다른 길과 다른 임무의 소리는 예전 그대로다',()=>{
 for(const d of [startRoad33(prepare25(nightShift24(newCoast(),8))),prepare25(nightShift24(newCoast(),8))]){d.run24.health=9;let n=0;const f=score35();for(let t=0;t<200;t++){coastTick(d,0,0);d.run24.health=9;n+=f(d,()=>n++,()=>n++)}assert.equal(n,0)}
})

test('34.20 이어지는 소리는 마디를 한 번만 만들고 다른 게임을 시작하면 처음 값으로 돌아온다',async()=>{
 let made=0,sent=0;const all=[]
 const param=v=>({value:v,setValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(x){assert(Number.isFinite(x));sent++;this.value=x}})
 const node=()=>{made++;const o={gain:param(1),pan:param(0),frequency:param(350),Q:param(1),playbackRate:param(1),delayTime:param(0),connect:q=>q,start(){},stop(){}};all.push(o);return o}
 class Fake{constructor(){return new Proxy({currentTime:1,sampleRate:480,destination:{},state:'running',resume:async()=>{},createBuffer:(a,n)=>({getChannelData:()=>new Float32Array(n)})},{get:(o,k)=>k in o?o[k]:node})}}
 const old=globalThis.window;globalThis.window={AudioContext:Fake};globalThis.AudioContext=Fake
 try{
  const s=await import('../src/sound.js?mix');s.sound({mute:false});const first=made,start=all.map(o=>[o.gain.value,o.frequency.value,o.delayTime.value]);const d=put(2150);s.air35(bed35(d));const built=made-first;assert(built>0&&built<20,built)
  sent=0;for(let t=0;t<900;t++){d.clock++;if(t%6===0)s.air35(bed35(d,.5))}assert.equal(made,first+built,'걷는 동안 새 마디를 만들지 않는다');assert(sent<200,sent)
  s.stop();s.sound({mute:false});assert.equal(made,first+built)
  all.slice(0,first).forEach((o,i)=>{if(i)for(const [k,v] of [['gain',start[i][0]],['frequency',start[i][1]],['delayTime',start[i][2]]])assert(Math.abs(o[k].value-v)<1e-9,i+k)})
 }finally{globalThis.window=old;delete globalThis.AudioContext}
})
