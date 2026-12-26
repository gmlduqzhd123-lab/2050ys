import test from 'node:test'
import assert from 'node:assert/strict'
import {newCoast,prepare25,coastTick,walkable,use23,action23,clear23,jumpCoast29} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad35,nests35,plan35} from '../src/route35.js'
import {at35,begin35,where35,clearance35,places35,portal35,rotary35,blocks35,nooks35,post35,huts35,crash35,slide35At,relaxed35} from '../src/street35.js'
import {spots35,spot35,spotSpan35,trap35,fronts35} from '../src/spots35.js'
import {scenes35,sceneAct35,sceneHint35,fall35,door35At,drop35At,crowd35,cleared35,atDoor35} from '../src/scenes35.js'
import {mood35At,fixed35} from '../src/mood35.js'
import {conditions25,hear25} from '../src/tide25.js'
import {trainer34} from '../src/trainer34.js'
import {helped35} from '../src/stage35.js'
import {drawProp35} from '../src/props35.js'
import {Pen35} from '../src/pen35.js'
import {stands35} from '../src/rides35.js'
import {trunks35} from '../src/items35.js'
import {valid20} from '../src/storage20.js'

const copy=d=>JSON.parse(JSON.stringify(d)),gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
const field=(s=begin35+300,u=0)=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8))),q=at35(s,u);d.clock=210;d.ready=0
 d.foes.forEach((e,i)=>{for(const k of ['hide35','target'])delete e[k];const far=at35(Math.max(begin35+4,s-75-i*3),0);Object.assign(e,{x:far.x,z:far.z,down:i<5?30:0,stun:0})})
 for(let i=0;i<3;i++){const c=at35(begin35+60+i*12,1.6);Object.assign(d.cars[i],{x:c.x,z:c.z,yaw:c.yaw})}
 return Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw})
}
const run=(d,n,each=()=>{})=>{const log=[];for(let t=0;t<n;t++){each(t);const m=coastTick(d,0,0,false,false,d.yaw);if(m)log.push(m)}return log}
// 길을 따라 한 걸음씩 옮기며 그 자리에서 벌어질 일을 그대로 겪는다.
const walk=(d,a,b,u=0)=>{const n=Math.ceil(Math.abs(b-a)/.3);return run(d,n,t=>{const p=at35(a+(b-a)*(t+1)/n,u);d.x=p.x;d.z=p.z;d.run24.health=100})}
const reach=(d,ok)=>(q,far=3.6)=>{for(let r=.4;r<far;r+=.15)for(let j=0;j<20;j++){const x=q.x+Math.cos(j*Math.PI/10)*r,z=q.z+Math.sin(j*Math.PI/10)*r;if(!walkable(d,x,z))continue;d.x=x;d.z=z;if(ok())return true}return false}

test('35 구역마다 하늘이 달라 광장은 맑고 고갯길은 비, 터널 뒤는 노을, 학교 앞은 어둑하다',()=>{
 const at=s=>mood35At(s),hill=at(portal35[0]-200),sunset=at(portal35[1]+40),school=at(places35.gate-20)
 assert(at(begin35+80).rain===0&&at(begin35+80).sky<.1);assert(hill.rain>.8&&hill.warm<.05);assert(sunset.warm>.9&&sunset.rain===0);assert(school.sky>.45&&school.sky<.6)
 // 경계에서 갑자기 바뀌지 않는다.
 for(let s=begin35;s<places35.gate;s+=4){const a=at(s),b=at(s+4);for(const k of ['sky','rain','warm'])assert(Math.abs(a[k]-b[k])<.09,s+' '+k)}
 const zones=new Set();for(let s=begin35;s<places35.gate;s+=10)zones.add(at(s).zone);assert.equal(zones.size,7)
 const d=field(portal35[0]-200);run(d,20);assert.equal(d.weather,'rain');assert(conditions25(d).rain>.8)
 const p=at35(portal35[1]+60,0);d.x=p.x;d.z=p.z;run(d,20);assert.equal(d.weather,'sun')
 // 메뉴에서 고른 뒤에는 고른 대로 둔다.
 fixed35(d);d.weather='rain';run(d,40);assert.equal(d.weather,'rain');assert(valid20('road35',copy(d)));assert.equal(conditions25(d).warm,0)
})
test('35 들를 곳 스물아홉 군데는 모두 걸어서 닿고 서로 떨어져 있다',()=>{
 const n=k=>spots35.filter(q=>q.kind===k).length
 assert(n('nook')>=12&&n('nook')<=15);assert.equal(n('front'),10);assert.equal(n('wreck'),2);assert.equal(n('hut'),2);assert.equal(n('post'),1)
 assert.equal(new Set(fronts35.map(q=>q.name)).size,10)
 const d=field();d.run24.health=50
 for(const [i,q] of spots35.entries()){
  assert(reach(d,()=>spot35(d)===i)(q),q.name+' '+i+'에 닿지 못함')
  for(const [j,p] of spots35.entries())assert(i===j||gap(p,q)>9,i+'와 '+j+'가 붙어 있음')
  for(const p of trunks35)assert(gap(p,q)>4,q.name+' 옆에 차 트렁크')
 }
})
test('35 들를 곳은 한 번만 얻고 움직이면 끊기며 소리는 문을 열 때만 난다',()=>{
 for(const kind of ['nook','front','post','wreck','hut']){
  const i=spots35.findIndex(q=>q.kind===kind),q=spots35[i],d=field(q.s);d.run24.health=60;d.foes.forEach(e=>e.down=30)
  assert(reach(d,()=>spot35(d)===i)(q));assert.equal(action23(d)[0],'spot',kind);assert(use23(d));assert(valid20('road35',copy(d)),kind+' 뒤지는 중 저장')
  assert.equal(!!d.sound24?.radius,kind==='front'||kind==='wreck',kind+' 소리')
  coastTick(d,1,0,false,false,d.yaw);assert(!d.search35,kind+' 움직이면 끊김')
  assert(reach(d,()=>spot35(d)===i)(q));use23(d);const before=copy(d);run(d,spotSpan35(d,q)+2)
  assert(d.road33.spots35.includes(i),kind);assert(valid20('road35',copy(d)));assert.notEqual(spot35(d),i)
  if(kind==='hut')assert(d.run24.health>=90);else assert.notDeepEqual([d.field25.pack,d.kit.reserve,d.run24.med,d.run24.food,d.items],[before.field25.pack,before.kit.reserve,before.run24.med,before.run24.food,before.items],kind)
 }
})
test('35 뒤지다가 차에 타면 뒤지기가 끝난다',()=>{
 const i=spots35.findIndex(q=>q.kind==='front'),d=field(spots35[i].s);d.foes.forEach(e=>e.down=30);assert(reach(d,()=>spot35(d)===i)(spots35[i]));use23(d);assert(d.search35)
 d.seat=0;run(d,spotSpan35(d,spots35[i])+4);assert(!d.search35);assert(!d.road33.spots35?.includes(i));assert(valid20('road35',copy(d)))
})
test('35 새로 놓은 물건은 길과 탈것 자리, 감염자 자리를 막지 않고 예전 기록도 살린다',()=>{
 const late=blocks35.filter(q=>q.late);assert(late.length>40)
 for(const p of [...stands35,...nests35])assert(clearance35(p.x,p.z)>=.44,'막힌 자리 '+Math.round(p.s))
 // 어느 곳에서도 차 한 대가 지날 틈이 남는다.
 for(const s of [post35.s-7,post35.s,post35.s+5,post35.s+9,slide35At-3,slide35At,slide35At+3,crash35[0].at,crash35[1].at]){let best=0,open=0;for(let u=-14;u<14;u+=.1){const p=at35(s,u);open=clearance35(p.x,p.z)>.02?open+.1:0;best=Math.max(best,open)}assert(best>4.4,Math.round(s)+'에서 너비 '+best.toFixed(1))}
 for(const q of late){
  const d=field();Object.assign(d,{x:q.x,z:q.z});if(!relaxed35(()=>clearance35(q.x,q.z)>.4))continue
  assert(valid20('road35',copy(d)),q.kind+' 자리의 기록');const g=prepare25(copy(d));assert(walkable(g,g.x,g.z)&&gap(g,q)<9,q.kind)
 }
 const c=field(),q=crash35[0];Object.assign(c.cars[0],{x:q.x,z:q.z,yaw:q.yaw});c.seat=0;assert(valid20('road35',copy(c)));const g=prepare25(copy(c));assert(clear23(g,0,g.cars[0].x,g.cars[0].z,g.cars[0].yaw)&&gap(g.cars[0],q)<9)
})
test('35 수거함 뒤 매복은 큰길에서 다가갈 때 한 번만 자리를 잡는다',()=>{
 const i=nooks35.findIndex(q=>q.trap),q=nooks35[i],d=field(q.s-60);d.clock=216
 const spot=trap35(d,d,where35(d.x,d.z).s,walkable);assert(spot&&nooks35[spot.i].trap)
 walk(d,q.s-62,q.s-34);assert(d.road33.traps35?.length>=1);assert(d.foes.some(e=>e.hide35&&gap(e,nooks35[d.road33.traps35[0]].lair)<.1));assert(valid20('road35',copy(d)))
 const n=d.road33.traps35.length;run(d,60);assert.equal(new Set(d.road33.traps35).size,d.road33.traps35.length);assert(d.road33.traps35.length>=n&&d.foes.length===8)
})
test('35 여섯 사건은 지나가다 한 번씩 벌어지고 감염자는 언제나 여덟 명이다',()=>{
 for(const [k,a,b] of [['alarm',scenes35.alarm.s-40,scenes35.alarm.s-14],['check',post35.s-95,post35.s-52],['dark',portal35[0]+30,portal35[0]+62],['herd',rotary35[1].s-95,rotary35[1].s-56],['radio',rotary35[1].s+24,rotary35[1].s+44],['help',door35At.s-85,door35At.s-46]]){
  const d=field(a),log=walk(d,a,b);assert(d.road33.scenes35?.[k],k+' 시작하지 않음 '+log);assert.equal(d.foes.length,8);assert(valid20('road35',copy(d)),k+' 저장')
  for(const q of crowd35[k]||[])assert(clearance35(q.x,q.z)>.4,k+' 감염자 자리')
  const at=d.road33.scenes35[k].at;run(d,30);assert.equal(d.road33.scenes35[k].at,at)
  const g=prepare25(copy(d));run(g,10);assert(valid20('road35',copy(g)),k+' 이어 하기')
 }
 const old=startRoad35(prepare25(nightShift24(newCoast(),8)));assert.equal(old.road33.scenes35,undefined)
})
test('35 시장 차량 경보는 감염자를 부르고 끄면 멎는다',()=>{
 const q=scenes35.alarm,d=field(q.s-40);walk(d,q.s-40,q.s-14);assert(d.alarm35&&d.sound24.lure);run(d,40);assert(d.alarm35,'끄지 않으면 이어진다')
 d.foes.forEach(e=>e.down=30);assert(reach(d,()=>sceneAct35(d)?.[2]==='alarm')(q.at,6));assert.deepEqual(action23(d).slice(0,3),['scene','경보 끄기','alarm']);use23(d);assert(valid20('road35',copy(d)))
 const cell=d.items.battery;run(d,q.span+2);assert(d.road33.scenes35.alarm.done&&!d.alarm35&&!d.sound24);assert(d.items.battery>cell||d.items.battery>=2);run(d,30);assert(!d.alarm35)
})
test('35 터널 정전은 비상 전원을 켜거나 터널을 나가면 끝난다',()=>{
 const from=portal35[0]+30,d=field(from);walk(d,from,from+30);assert(conditions25(d).cut);assert(sceneHint35(d).includes('비상 전원'))
 d.foes.forEach(e=>e.down=30);assert(reach(d,()=>sceneAct35(d)?.[2]==='dark')(scenes35.dark.at));use23(d);run(d,scenes35.dark.span+2);assert(d.road33.scenes35.dark.done);assert(!conditions25(d).cut)
 const e=field(from);walk(e,from,from+30);const out=at35(portal35[1]+8,0);e.x=out.x;e.z=out.z;run(e,2);assert(e.road33.scenes35.dark.end!==undefined&&!e.road33.scenes35.dark.done);assert(!conditions25(e).cut)
})
test('35 로터리 무리는 길을 따라 돌고 모두 쓰러뜨리면 탄약을 준다',()=>{
 const R=rotary35[1],d=field(R.s-95);walk(d,R.s-95,R.s-60);const herd=d.foes.filter(e=>e.herd35!==undefined);assert(herd.length>=3)
 const was=herd.map(e=>({x:e.x,z:e.z}));run(d,360);assert(herd.filter((e,i)=>gap(e,was[i])>5).length>=herd.length-1,'돌지 않음')
 for(const e of herd)assert(Math.abs(Math.hypot(e.x-R.x,e.z-R.z)-(R.island+R.road)/2)<4.5)
 const had=[...d.kit.reserve];for(const e of herd)e.down=1;const log=run(d,3);assert(d.road33.scenes35.herd.done&&log.some(m=>m.includes('무리를 모두')));assert.notDeepEqual(d.kit.reserve,had)
})
test('35 구조 보급은 12초쯤 뒤에 내려오고 조명탄에 감염자가 모인다',()=>{
 const R=rotary35[1],d=field(R.s+24);walk(d,R.s+24,R.s+44);d.foes.forEach(e=>e.down=30);Object.assign(d,at35(drop35At.s-3,0));d.seat=-1
 assert(!sceneAct35(d),'내려오기 전에는 열 수 없다');run(d,fall35+2);assert(d.areas35.some(q=>q.key==='flash'&&gap(q,drop35At)<2));assert(reach(d,()=>sceneAct35(d)?.[2]==='radio')(drop35At))
 use23(d);run(d,scenes35.radio.span+2);assert(d.road33.scenes35.radio.done);assert(d.field25.pack.aid>=1);assert(valid20('road35',copy(d)))
})
test('35 생존자는 문 앞 감염자를 떼어 내야 도울 수 있다',()=>{
 const s=door35At.s,d=field(s-85);walk(d,s-85,s-46);assert(d.foes.filter(e=>e.door35).length>=2);assert(!cleared35(d))
 const go=reach(d,()=>gap(d,door35At)<1.8);assert(go(door35At));assert(!sceneAct35(d))
 for(const e of d.foes)if(!e.down)e.down=30;assert(reach(d,()=>sceneAct35(d)?.[2]==='help')(door35At));use23(d);const log=run(d,scenes35.help.span+2);assert(d.road33.scenes35.help.done&&log.some(m=>m.includes('학교로 떠났습니다')));assert(valid20('road35',copy(d)))
})
test('35 다른 길과 잘못된 기록에는 새 내용이 들어가지 못한다',()=>{
 const d=field()
 for(const [k,v] of [['spots35',[1,1]],['spots35',[99]],['traps35',['a']],['sky35',2],['scenes35',{fly:{at:1}}],['scenes35',{dark:{at:1e9}}]]){const bad=copy(d);bad.road33[k]=v;assert(!valid20('road35',bad),k+' '+JSON.stringify(v))}
 for(const w of [{scene:'dark',at:1},{spot:true,i:40,at:1},{spot:true,i:1,at:1e9}]){const bad=copy(d);bad.search35=w;assert(!valid20('road35',bad),JSON.stringify(w))}
 const ok=copy(d);ok.road33.sky35=false;ok.road33.spots35=[0,28];ok.road33.traps35=[2];ok.road33.scenes35={dark:{at:1,end:9}};assert(valid20('road35',ok))
 const e=copy(d);e.foes[0].herd35=9;assert(!valid20('road35',e))
})
test('35 로터리 무리를 그냥 지나치면 쓰러뜨렸다고 하지 않고 탄약도 주지 않는다',()=>{
 const R=rotary35[1],d=field(R.s-95),had=[...d.kit.reserve],log=walk(d,R.s-95,R.s+130)
 assert(d.road33.scenes35.herd.end!==undefined,'끝나지 않음');assert(!d.road33.scenes35.herd.done);assert(!log.some(m=>m.includes('무리를 모두')));assert.deepEqual(d.kit.reserve,had);assert(d.foes.every(e=>e.herd35===undefined))
 // 몇 명만 쓰러뜨리고 지나가도 모두 쓰러뜨린 것은 아니다.
 const e=field(R.s-95);walk(e,R.s-95,R.s-60);e.foes.filter(q=>q.herd35!==undefined).slice(0,2).forEach(q=>q.down=1);assert(!walk(e,R.s-60,R.s+130).some(m=>m.includes('무리를 모두')));assert(!e.road33.scenes35.herd.done)
})
test('35 차 위에서 저장한 기록은 차 위에서 이어진다',()=>{
 const d=field(begin35+300,1.6),q=at35(begin35+300,3.4);Object.assign(d.cars[0],{x:q.x,z:q.z,yaw:q.yaw});d.foes.forEach(e=>e.down=30)
 for(let k=0;k<120&&!d.high29;k++){const a=k*Math.PI/12,r=1.7+.25*Math.floor(k/24);d.x=q.x+Math.cos(a)*r;d.z=q.z+Math.sin(a)*r;if(!walkable(d,d.x,d.z))continue;d.yaw=Math.atan2(q.x-d.x,d.z-q.z);jumpCoast29(d);run(d,26)}
 assert(d.high29,'차에 올라가지 못함');const g=prepare25(copy(d));assert(gap(g,d)<.001&&g.high29);assert(valid20('road35',copy(g)))
})
test('35 문 앞에서 떨어진 감염자는 허공을 두드리지 않고 지나쳤다 돌아와도 그대로 있다',()=>{
 const s=door35At.s,d=field(s-85);walk(d,s-85,s-46);const e=d.foes.find(q=>q.door35),at=at35(s-14,0);assert(e)
 e.x=at.x;e.z=at.z;run(d,2);assert(!atDoor35(e),'문에서 멀어지면 두드리지 않는다')
 const n=d.foes.filter(q=>q.door35).length;assert(n>=1);walk(d,s-46,s+88);assert.equal(d.foes.filter(atDoor35).length,n,'지나가도 문 앞에 남는다');assert(!cleared35(d))
 walk(d,s+88,s+170);assert(d.road33.scenes35.help.end!==undefined&&!d.road33.scenes35.help.done);assert(d.foes.every(q=>!q.door35))
 const g=field(s-85);walk(g,s-85,s-46);const h=copy(g);h.road33.scenes35.help.end=h.clock;assert(prepare25(h).foes.every(q=>!q.door35))
})
test('35 문 두드리는 소리는 가까이에서만 매복 소리로 들린다',()=>{
 const s=door35At.s,loud=d=>{let n=0;run(d,1);for(let t=0;t<150;t++){coastTick(d,0,0,false,false,d.yaw);hear25(d,(hz,l,v)=>{if(hz===126)n++})}return n}
 const d=field(s-85);walk(d,s-85,s-46);assert.equal(loud(d),0)
})
test('35 가방이 가득 차면 그 자리의 물건은 구호품이 되고 빈손으로 돌아서지 않는다',()=>{
 const i=spots35.findIndex(q=>q.kind==='nook'&&Object.keys(q.goods).join()==='med'),d=field(spots35[i].s);d.foes.forEach(e=>e.down=30);d.run24.med=5
 assert(reach(d,()=>spot35(d)===i)(spots35[i]));use23(d);const log=run(d,spotSpan35(d,spots35[i])+2);assert(log.some(m=>m.includes('구호품'))&&!log.some(m=>m.includes('가득')));assert(d.road33.spots35.includes(i));assert.notEqual(spot35(d),i)
 assert.equal(d.run24.med,5);assert.equal(d.road33.relief35,spots35[i].goods.med);assert(valid20('road35',copy(d)))
})
test('35 예전 기록에서 고른 밤과 비는 그대로 두고 새 게임은 구역을 따른다',()=>{
 assert.equal(field().road33.sky35,true)
 for(const o of [{night:true},{weather:'rain'}]){const d=field();delete d.road33.sky35;Object.assign(d,o);const g=prepare25(copy(d));run(g,40);assert.equal(g.road33.sky35,false);assert.equal(g.weather,d.weather);assert.equal(g.night,d.night)}
 const d=field();delete d.road33.sky35;assert.equal(prepare25(copy(d)).road33.sky35,true)
})
test('35 사건 안내보다 회복, 장전, 회피, 갈림길 안내가 먼저 나온다',()=>{
 const say=d=>trainer34()(d,plan35(d),{guide34:'normal'},true,false,'','').text
 const d=field(portal35[0]+30);walk(d,portal35[0]+30,portal35[0]+62);d.foes.forEach(e=>e.down=30);assert(say(d).includes('비상 전원'))
 d.run24.health=30;d.run24.med=2;assert(say(d).includes('회복'),say(d));d.run24.health=100;d.kit.slot=2;d.kit.clip[2]=0;assert(say(d).includes('장전'),say(d))
 d.kit.clip[2]=9;d.seat=0;Object.assign(d.cars[0],{x:d.x,z:d.z,yaw:d.yaw,fuel:60,v:0});d.lights=true;assert(say(d).includes('정전')&&!say(d).includes('조명을 켜'),say(d));d.lights=false;assert(say(d).includes('조명을 켜'),say(d));d.cars[0].fuel=5;assert(say(d).includes('연료'),say(d))
})
test('35 구한 사람은 학교 쪽으로 걸어가고 새 차의 바퀴는 바깥이 보인다',()=>{
 const d=field(door35At.s-4);d.road33.scenes35={help:{at:1,end:200,done:true}};let last=0,n=0
 for(let t=200;t<200+30*12;t+=15){const q=helped35(d,t);assert(q,'걷는 도중 사라짐 '+t);const {s}=where35(q.x,q.z);if(last&&t>320){assert(s>last-.02,'거꾸로 감');n+=s-last}last=s;assert(clearance35(q.x,q.z)>.1||t<330,'벽 속 '+t)}
 assert(n>6,'걸은 거리 '+n)
 const pen=new Pen35(),box=new Pen35()
 for(const kind of ['patrol','ambulance','engine']){
  pen.clear();pen.at(0,0,0,0);const tyre=[];const face=pen.face.bind(pen);pen.face=(p,color,...more)=>{if(color===0x202124)tyre.push(p);return face(p,color,...more)}
  drawProp35({kind,seed:1},{solid:pen,sign:box},()=>{},{});delete pen.face
  let out=0;for(const [a,b,c,e] of tyre){const u=b.map((v,i)=>v-a[i]),w=(e[0]===c[0]&&e[2]===c[2]&&e[1]===c[1]?c:e).map((v,i)=>v-a[i]),m=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],side=Math.sign(a[0]),flat=Math.abs(m[0])>Math.hypot(m[1],m[2])
   const same=tyre.filter(q=>Math.sign(q[0][0])===side).flat(),near=same.filter(q=>Math.abs(q[2]-a[2])<1.05),mid=[0,1,2].map(i=>(Math.min(...near.map(q=>q[i]))+Math.max(...near.map(q=>q[i])))/2)
   if(flat?m[0]*side>0:m[1]*((a[1]+b[1])/2-mid[1])+m[2]*((a[2]+b[2])/2-mid[2])>0)out++}
  assert(tyre.length>=40&&out>tyre.length*.97,kind+' 바깥을 보는 면 '+out+'/'+tyre.length)
 }
})
test('35 쉼터에서 쉴 때는 뒤지는 소리가 나지 않고 검문소는 보급함이라고 한다',()=>{
 const sound=k=>{const i=spots35.findIndex(q=>q.kind===k),d=field(spots35[i].s);d.foes.forEach(e=>e.down=30);d.run24.health=60;assert(reach(d,()=>spot35(d)===i)(spots35[i]));const text=use23(d);let n=0;for(let t=0;t<20;t++){coastTick(d,0,0,false,false,d.yaw);hear25(d,(hz,l,v)=>{if(!hz&&l===.11&&v===.06)n++})}return [text,n]}
 assert.equal(sound('hut')[1],0);const [text,n]=sound('post');assert(n>0&&text.includes('보급함'),text)
})
test('35 새 물건 사이에 갇히는 틈이 없다',()=>{
 const step=.12,late=blocks35.filter(q=>q.late),done=[]
 for(const q of late){
  if(done.some(p=>gap(p,q)<2))continue;done.push(q)
  // 새 물건이 없을 때는 바깥으로 이어지던 곳이 막혔는지 본다. 격자 서너 점은 설 수 없는 틈이다.
  const n=Math.ceil(6/step),key=(i,j)=>i*999+j,free=(i,j)=>clearance35(q.x+i*step,q.z+j*step)>=.37
  const flood=(a,b,open,seen)=>{const list=[[a,b]];seen.add(key(a,b));let edge=false;for(let k=0;k<list.length;k++){const [i,j]=list[k];for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]])if(!seen.has(key(i+x,j+y))&&open(i+x,j+y)){if(Math.max(Math.abs(i+x),Math.abs(j+y))>=n){edge=true;continue}seen.add(key(i+x,j+y));list.push([i+x,j+y])}}return {edge,size:list.length*step*step}}
  const seen=new Set()
  for(let i=1-n;i<n;i++)for(let j=1-n;j<n;j++)if(!seen.has(key(i,j))&&free(i,j)){const p=flood(i,j,free,seen);if(!p.edge&&p.size>.05)assert(!relaxed35(()=>flood(i,j,free,new Set())).edge,q.kind+' '+Math.round(where35(q.x,q.z).s)+' 옆에 갇힌 틈 '+p.size.toFixed(2)+' '+(q.x+i*step).toFixed(2)+' '+(q.z+j*step).toFixed(2))}
 }
})
