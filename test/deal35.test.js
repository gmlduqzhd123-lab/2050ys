import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {newCoast,prepare25,coastTick,walkable,use23,wave23,clear23,validCoast} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad33} from '../src/route33.js'
import {startRoad35,nests35,nestsOf35,haven35,start35,plan35} from '../src/route35.js'
import {at35,where35,places35,clearance35,trial35,portal35,rotary35,nooks35,alleys35,supplies35} from '../src/street35.js'
import {stands35,standsOf35,rides35,kind35} from '../src/rides35.js'
import {rack35,alarmed35,trunks35} from '../src/items35.js'
import {spots35,goods35,trap35} from '../src/spots35.js'
import {scenes35,scenesOf35,table35,sceneTick35,sceneAct35,live35,cleared35,atDoor35} from '../src/scenes35.js'
import {events35,people35,crewTick35} from '../src/ending35.js'
import {helped35} from '../src/stage35.js'
import {calls35,call35,airtime35} from '../src/radio35.js'
import {valid20} from '../src/storage20.js'
import {seeds35,seedOf35,roll35,shuffle35,remember35,queue35,lair35,sirens35,calm35} from '../src/deal35.js'

const gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z),copy=d=>JSON.parse(JSON.stringify(d)),ok=d=>(x,z)=>!haven35(x,z)&&walkable(d,x,z)
const fresh=(seed,luck=seed%4)=>{const d=prepare25(nightShift24(newCoast(),8));d.field25.sos=7000;return seed===undefined?startRoad35(d):startRoad35(d,luck,seed)}
const list=Array.from({length:40},(_,i)=>1+i*7919%seeds35)
// k 사건이 n번째 자리에서 벌어지는 가장 작은 번호. n이 없으면 그 사건이 쉬는 번호다.
const find=(k,n)=>{for(let seed=1;seed<3000;seed++)if(scenesOf35({road33:{seed35:seed}})[k]===table35[k][n])return seed}
const zones=[0,places35.turn,places35.bridge[0],places35.cross[1],trial35[0],portal35[1],rotary35[1].s,places35.bend,1e9]
const count=(l,b)=>b.slice(1).map((q,i)=>l.filter(p=>p.s>=b[i]&&p.s<q).length)
const walk=(d,s,u=1.6)=>{const q=at35(s,u);Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw});return d}

test('번호가 없는 기록은 자리와 물건이 모두 예전 그대로다',()=>{
 for(const luck of [0,1,2,3]){
  const d=fresh(undefined);d.road33.luck35=luck||undefined
  assert.equal(d.road33.seed35,undefined);assert(!Object.hasOwn(d.road33,'seed35'));assert.equal(seedOf35(d),0)
  assert.equal(nestsOf35(d),nests35);assert.equal(standsOf35(d),stands35);assert.equal(scenesOf35(d),scenes35)
  assert.deepEqual([3,8,14,18].map(i=>rack35(d,'box',i)).sort((a,b)=>a-b),[3,10,12,13]);assert.deepEqual([1,5,11,20].map(i=>rack35(d,'box',i)).sort((a,b)=>a-b),[4,7,9,14]);assert.deepEqual([0,6,11,20].map(i=>rack35(d,'car',i)).sort((a,b)=>a-b),[5,6,8,11])
  for(let i=0;i<spots35.length;i++)assert.equal(goods35(d,i),spots35[i].goods)
  for(let i=0;i<nooks35.length;i++)assert.equal(lair35(0,i,spots35[i].lair),spots35[i].lair)
 }
 const d=fresh(undefined);d.foes.forEach((e,k)=>assert.deepEqual([e.x,e.z,e.kind25],[nests35[k].x,nests35[k].z,k]));assert.deepEqual(queue35(0,57),[0,1,2,3,4,5,6,7])
 assert.deepEqual(scenes35.help.at,table35.help[0].at);for(const k in table35)assert.equal(table35[k][0],scenes35[k])
 // 다른 구역의 새 게임과 34.7.0의 길에는 번호가 없다.
 assert.equal(startRoad33(prepare25(nightShift24(newCoast(),8))).road33.seed35,undefined)
})

test('같은 번호는 언제나 같은 여정이고 다른 번호는 다르다',()=>{
 const seen=new Set()
 for(const seed of list){
  const a=fresh(seed),b=fresh(seed);assert.equal(JSON.stringify(a),JSON.stringify(b));assert.equal(a.road33.seed35,seed)
  assert.equal(nestsOf35(a),nestsOf35(copy(a)),'매 틱 새로 셈하지 않는다')
  seen.add(JSON.stringify([nestsOf35(a).slice(20,40).map(q=>Math.round(q.s)),Object.values(scenesOf35(a)).map(q=>Math.round(q.s)),supplies35.map((_,i)=>rack35(a,'box',i))]))
 }
 assert.equal(seen.size,list.length)
 // 기억해 둔 것이 밀려난 뒤 다시 셈해도 같다.
 const d=fresh(list[0]),old=copy(nestsOf35(d));for(const seed of list)nestsOf35(fresh(seed));assert.deepEqual(copy(nestsOf35(d)),old)
 let made=0;const get=remember35(n=>(made++,{n}));get(3);get(3);assert.equal(made,1);assert.equal(get(4).n,4)
 for(let i=0;i<500;i++){const v=roll35(i*131+1,i%7,i);assert(v>=0&&v<1)}
 assert.deepEqual(shuffle35(9,1,[1,2,3,4]).sort(),[1,2,3,4])
})

test('감염자의 수는 구역마다 그대로이고 모두 걸어 나올 수 있는 자리다',()=>{
 const old=count(nests35,zones),free={foes:[],cars:fresh(undefined).cars.map(v=>({...v,x:0,z:0}))},road={...fresh(undefined),...free}
 const threes=l=>l.filter((q,i)=>i&&i+1<l.length&&gap(q,l[i-1])<6.5&&gap(q,l[i+1])<6.5).length
 for(const seed of list){
  const d=fresh(seed),l=nestsOf35(d);assert.equal(l.length,nests35.length)
  count(l,zones).forEach((n,k)=>assert(Math.abs(n-old[k])<=Math.max(2,old[k]*.15),seed+' '+k+'번째 구역 '+n+'/'+old[k]))
  l.forEach((q,i)=>{assert(clearance35(q.x,q.z)>=.8,seed+' '+q.s);assert(walkable(road,q.x,q.z));assert(!haven35(q.x,q.z));assert(!i||q.s>=l[i-1].s,seed+' 차례');for(let j=i+1;j<Math.min(i+8,l.length);j++)assert(gap(q,l[j])>=1.5,seed+' 간격 '+gap(q,l[j]))})
  assert(l[0].s>start35+30);assert(threes(l)>=15&&threes(l)<=21,seed+' 셋 모임 '+threes(l))
  // 처음 350 m쯤은 혼자 서 있다.
  for(let i=1;i<calm35;i++)assert(gap(l[i],l[i-1])>6)
  // 가장 긴 빈 구간과 가장 촘촘한 40 m.
  for(let i=1;i<l.length;i++)if(l[i].s<places35.gate-180&&(l[i].s<portal35[0]-20||l[i-1].s>portal35[0]))assert(l[i].s-l[i-1].s<140,seed+' 빈 구간 '+l[i].s)
  assert(l.every(q=>l.filter(p=>p.s>=q.s&&p.s<q.s+40).length<=8),seed)
  // 처음 여덟: 차례만 바뀌고 자리마다 한 명, 버릇(kind25)은 자리 번호 그대로다.
  assert.deepEqual(d.foes.slice(0,8).map((e,k)=>e.kind25),[0,1,2,3,4,5,6,7])
  for(let i=0;i<8;i++)assert.equal(d.foes.slice(0,8).filter(e=>gap(e,l[i])<.01).length,1)
  assert(![1,5,7].some(k=>[0,1].some(i=>gap(d.foes[k],l[i])<.01)),'처음 둘은 덮치지 않는다')
  for(let n=0;n<9;n++)assert.deepEqual([...queue35(seed,n*7+n)].sort(),[0,1,2,3,4,5,6,7])
 }
})

test('사건은 네다섯 가지가 서로 떨어진 곳에서 벌어지고 결과의 합계도 맞다',()=>{
 const seen={},size=new Set()
 for(let i=0;i<300;i++){
  const seed=1+i*211%seeds35,d=fresh(seed),s=scenesOf35(d),keys=Object.keys(s),at=Object.values(s).map(q=>q.s).sort((a,b)=>a-b)
  assert(keys.length===4||keys.length===5,seed+' '+keys);size.add(keys.length);assert.deepEqual(events35(d),[0,keys.length+1])
  for(const k of keys){assert(table35[k].includes(s[k]));seen[k+table35[k].indexOf(s[k])]=1}
  at.forEach((q,i)=>assert(!i||q-at[i-1]>150));assert(at[0]<1500&&at.at(-1)>2800&&at.some(q=>q>1500&&q<2800),seed+' '+at)
 }
 assert.deepEqual([...size].sort(),[4,5]);assert.equal(Object.keys(seen).length,Object.values(table35).reduce((a,l)=>a+l.length,0),'모든 자리가 쓰인다')
 // 새 자리의 감염자도 걸을 수 있는 곳에 서고, 사건은 안전지대 안에서 벌어지지 않는다.
 const d=walk(fresh(1),2000);d.cars.forEach(v=>{v.x=v.z=0})
 for(const [k,l] of Object.entries(table35))for(const q of l){assert(!haven35(q.at.x,q.at.z)||k==='herd',k);for(const c of q.crowd||[])assert(ok(d)(c.x,c.z),k+' '+q.s)}
 // 열린 문에서 나온 사람은 학교 쪽으로 간다. 길에 세워 둔 것을 지나지 않는다.
 for(const q of table35.help)for(let go=0;go<=44;go+=2){const x=q.at.x+q.shop.nx*1.15+q.shop.nz*go,z=q.at.z+q.shop.nz*1.15-q.shop.nx*go;assert(clearance35(x,z)>.05,q.s+' '+go);if(go===44)assert(where35(x,z).s>q.s+35)}
})

test('새 자리의 사건도 끝까지 풀 수 있다',()=>{
 // 경보: 어느 차든 다가가면 울리고 꺼진다.
 for(let n=0;n<table35.alarm.length;n++){
  const seed=find('alarm',n),d=fresh(seed),q=trunks35[sirens35[n]];assert(seed);assert(!alarmed35(d,sirens35[n]));assert.equal(rack35(d,'car',sirens35[n]),undefined)
  walk(d,q.s-26,0);d.foes.forEach(e=>{e.down=1});sceneTick35(d,true,ok(d))
  let near=null;for(let r=1.2;r<4&&!near;r+=.2)for(let a=0;a<6.28&&!near;a+=.3){const p={x:q.x+Math.sin(a)*r,z:q.z-Math.cos(a)*r};if(walkable(d,p.x,p.z)){Object.assign(d,p);if(sceneAct35(d)===null)sceneTick35(d,true,ok(d));if(sceneAct35(d)?.[2]==='alarm')near=p}}
  assert(near,q.s+' 차에 다가갈 수 있다');assert.equal(d.alarm35.x,q.x);use23(d);assert.equal(d.search35?.scene,'alarm')
  for(let t=0;t<60&&d.search35;t++){d.foes.forEach(e=>{e.down=1});coastTick(d,0,0,false,false,d.yaw)}
  assert(d.road33.scenes35.alarm.done,q.s+'');assert.equal(d.alarm35,undefined);assert.equal(events35(d)[0],1);assert(validCoast(d))
 }
 // 구조 무전: 앞쪽에 떨어지고 주울 수 있다.
 for(let n=0;n<table35.radio.length;n++){
  const seed=find('radio',n),d=fresh(seed),q=table35.radio[n];assert(seed)
  walk(d,q.s-90);let msg='';for(let t=0;t<40&&!live35(d,'radio');t++){d.clock++;msg=sceneTick35(d,false,ok(d))}
  assert(live35(d,'radio'),q.s+' '+msg)
  d.clock=d.road33.scenes35.radio.at+330;sceneTick35(d,false,ok(d));assert(gap(d.areas35.at(-1),q.at)<1.5,'손 조명탄도 같은 자리다')
  Object.assign(d,{x:q.at.x+1.2,z:q.at.z});assert.equal(sceneAct35(d)?.[2],'radio');use23(d);for(let t=0;t<80&&!d.road33.scenes35.radio.done;t++){d.foes.forEach(e=>{e.down=1});coastTick(d,0,0,false,false,d.yaw)}
  assert(d.road33.scenes35.radio.done,q.s+'');assert(validCoast(d))
 }
 // 생존자: 문 앞 셋을 떼어 내면 나온다.
 for(let n=0;n<table35.help.length;n++){
  const seed=find('help',n),d=fresh(seed),q=table35.help[n];assert(seed)
  walk(d,q.s-55);for(let t=0;t<40&&!live35(d,'help');t++){d.clock++;sceneTick35(d,false,ok(d))}
  assert(live35(d,'help'),q.s+'');assert.equal(d.foes.filter(e=>atDoor35(e)).length,3);assert(!cleared35(d))
  Object.assign(d,{x:q.at.x+q.shop.nx*.9,z:q.at.z+q.shop.nz*.9});d.foes.forEach(e=>{e.down=1});assert(cleared35(d));assert.equal(sceneAct35(d)?.[2],'help');use23(d)
  for(let t=0;t<80&&!d.road33.scenes35.help.done;t++){d.foes.forEach(e=>{e.down=1});coastTick(d,0,0,false,false,d.yaw)}
  assert(d.road33.scenes35.help.done,q.s+'');const p=helped35(d,d.clock+30);assert(p&&gap(p,q.at)<2,'그 문에서 나온다');assert(validCoast(d))
 }
 // 로터리 무리: 다섯이 돌고, 다 쓰러뜨리면 끝난다. 화물차가 쓰러진 첫 로터리에는 나오지 않는다.
 assert(table35.herd.every(q=>q.s===scenes35.herd.s))
 for(let n=0;n<table35.herd.length;n++){
  const seed=find('herd',n),d=fresh(seed),q=table35.herd[n];assert(seed)
  walk(d,q.s-80);for(let t=0;t<40&&!live35(d,'herd');t++){d.clock++;sceneTick35(d,false,ok(d))}
  assert(live35(d,'herd'),q.s+'');const all=d.foes.filter(e=>e.herd35!==undefined);assert.equal(all.length,5);all.forEach(e=>assert(Math.abs(gap(e,q.at)-(q.at.island+q.at.road)/2)<1.3))
  all.forEach(e=>{e.down=1});d.clock++;sceneTick35(d,false,ok(d));assert(d.road33.scenes35.herd.done)
 }
 // 쉬는 사건은 그 자리를 지나도 벌어지지 않는다.
 for(const k of Object.keys(table35)){const seed=find(k),d=fresh(seed);assert(seed,k);for(let s=scenes35[k].s-120;s<scenes35[k].s+60;s+=3){walk(d,s);d.clock+=12;d.foes.forEach(e=>{e.x=0;e.z=0});sceneTick35(d,false,ok(d))}assert.equal(d.road33.scenes35?.[k],undefined,k);assert(!live35(d,k))}
})

test('탈것은 종류의 규칙과 간격을 지키고 처음 120 m 안에 두 대가 있다',()=>{
 const firsts=new Set()
 for(const seed of list){
  const d=fresh(seed),l=standsOf35(d);assert(Math.abs(l.length-stands35.length)<=1);firsts.add(l[0].kind)
  l.forEach((q,i)=>{assert(rides35[q.kind]);assert(!l.slice(Math.max(0,i-3),i).some(p=>p.kind===q.kind));assert(!i||q.s-l[i-1].s>50&&q.s-l[i-1].s<330,seed+' '+q.s)})
  const far=d.cars.slice(0,3).map(v=>where35(v.x,v.z).s-start35);assert(far[0]<=120&&far[2]<=120&&far[1]<280,seed+' '+far)
  assert.deepEqual([kind35(d.cars[0],0),kind35(d.cars[1],1),kind35(d.cars[2],2)],['mini','suv',l[0].kind])
  for(let i=0;i<3;i++){assert(clear23(d,i,d.cars[i].x,d.cars[i].z,d.cars[i].yaw),seed+' '+i);assert(d.foes.every(e=>gap(e,d.cars[i])>3))}
  assert.equal(d.cars[0].locked,false);assert.equal(d.cars[2].locked,false)
 }
 assert(firsts.size>=3)
})

test('무기는 하나씩만 있고 물건의 양은 그대로이며 차례만 바뀐다',()=>{
 const bag=d=>Array.from({length:nooks35.length},(_,i)=>JSON.stringify(goods35(d,i))).sort(),old=bag(fresh(undefined)),strong=[3,5,9,11,12,13],places=new Set()
 for(const seed of list){
  const d=fresh(seed),box=supplies35.map((q,i)=>({s:q.s,slot:rack35(d,'box',i)})),car=trunks35.map((q,i)=>({s:q.s,slot:rack35(d,'car',i)})),all=[...box,...car].filter(q=>q.slot!==undefined).sort((a,b)=>a.s-b.s)
  assert.deepEqual(all.map(q=>q.slot).sort((a,b)=>a-b),[3,4,5,6,7,8,9,10,11,12,13,14]);places.add(all.map(q=>q.slot).join())
  const good=l=>l.filter(q=>strong.includes(q.slot)).length;assert(good(all.slice(0,3))>0&&good(all.slice(0,6))>1&&good(all.slice(8))>0,seed+' '+all.map(q=>q.slot))
  assert(all.filter(q=>q.s<1000).length>=3&&all.at(-1).s<3600)
  // 총은 경찰 보급함에서만 나온다.
  assert.deepEqual([3,8,14,18].map(i=>rack35(d,'box',i)).sort((a,b)=>a-b),[3,10,12,13])
  assert.deepEqual(bag(d),old)
  const loud=trunks35.map((_,i)=>i).filter(i=>alarmed35(d,i));assert.equal(loud.length,5);loud.forEach((i,k)=>{assert.equal(rack35(d,'car',i),undefined);assert(!sirens35.includes(i));assert(!k||i>loud[k-1])})
  const traps=nooks35.map((_,i)=>lair35(seed,i,spots35[i].lair)).flatMap((q,i)=>q?[[i,q]]:[]);assert.equal(traps.length,spots35.filter(q=>q.lair).length)
  for(const [i,q] of traps){assert(i>0&&alleys35[nooks35[i].alley].half>2.4);assert(clearance35(q.x,q.z)>=.4&&!haven35(q.x,q.z),i+' '+clearance35(q.x,q.z));const s=spots35[i].lair;if(s)assert(gap(q,s)<.01&&Math.abs(q.face-s.face)<1e-9,'자리 셈이 street35와 같다')}
 }
 assert(places.size>30)
})

test('저장은 번호 하나만 늘고 잘못된 번호는 받지 않는다',()=>{
 const d=fresh(1234);assert.deepEqual(Object.keys(d.road33).filter(k=>!Object.hasOwn(fresh(undefined).road33,k)&&k!=='luck35'),['seed35'])
 for(const seed of [1,77,seeds35]){const d=fresh(seed);assert(validCoast(copy(d)));assert(valid20('road35',copy(d)))}
 assert(valid20('road35',copy(fresh(undefined))))
 for(const seed of [0,-1,1.5,seeds35+1,'7',null,true,[3]]){const d=copy(fresh(5));d.road33.seed35=seed;assert(!valid20('road35',d),String(seed))}
 const old=startRoad33(prepare25(nightShift24(newCoast(),8)));assert(validCoast(copy(old)));old.road33.seed35=5;assert(!validCoast(copy(old)))
 // 쉬는 사건의 기록이 남아 있어도(나중에 자리를 다시 고르면 그럴 수 있다) 저장을 버리지 않는다.
 const q=fresh(find('radio'));q.road33.scenes35={radio:{at:10}};q.clock=20;assert(validCoast(copy(q)));assert(!live35(q,'radio'));assert.equal(events35(q)[0],0)
})

test('학교 무전과 생존자의 말은 이번 여정의 사건과 맞는다',()=>{
 const there=fresh(find('herd',0)),none=fresh(find('herd'))
 assert.equal(call35(fresh(undefined).road33,6),calls35[6].text);assert.equal(call35(there.road33,6),calls35[6].text)
 assert(!/모여 있/.test(call35(none.road33,6)));assert(call35(none.road33,6).length<=52);assert(airtime35(call35(none.road33,6))>=180)
 for(let i=0;i<calls35.length;i++)if(i!==6)assert.equal(call35(none.road33,i),calls35[i].text)
 // 구해 준 사람은 이번에 갇혀 있던 가게를 말한다.
 for(const [n,shop] of ['문구점','제과점','다방'].entries()){
  const d=fresh(find('help',n));Object.assign(d.road33,{arrived:true,scenes35:{help:{at:1,end:2,done:true}}});d.clock=900
  const {x,z}=people35(d)[0];Object.assign(d,{x:x+1,z});assert.equal(crewTick35(d),'생존자 · “아까 '+shop+'에서 구해 줘서 고마워요. 현관은 저 앞이에요.”')
 }
 assert(table35.help.slice(1).every(q=>q.shop.where.length<=3))
})

test('번호가 다른 여정도 걸어서 다음 구간까지 이어지고 감염자는 여덟이다',()=>{
 for(const seed of list.slice(0,3)){
  const d=fresh(seed);let kills=0,side=0,hold=0
  for(let t=0;t<5400;t++){
   const p=plan35(d).path.find((q,i,l)=>i&&(i===l.length-1||gap(q,d)>.6)),e=d.foes.filter(e=>!e.down&&!e.hide35).sort((a,b)=>gap(a,d)-gap(b,d))[0];let a=Math.atan2(p.x-d.x,d.z-p.z)
   if(e&&gap(e,d)<2.6&&d.clock>=(d.ready||0)){d.yaw=Math.atan2(e.x-d.x,d.z-e.z);wave23(d,0,.7)}
   if(d.held35&&t%5===0)wave23(d,0,.7)
   // 앞이 막히면 옆으로 잠깐 돌아간다.
   const free=b=>[.5,1,1.5,2].every(r=>walkable(d,d.x+Math.sin(b)*r,d.z-Math.cos(b)*r))
   if(hold>0)hold--;else side=0
   if(!free(a+side)){side=[0,.5,-.5,1,-1,1.5,-1.5,2.2,-2.2].find(b=>free(a+b))||0;hold=25}
   coastTick(d,0,1,false,false,a+side)
   if(t%300===0){assert.equal(d.foes.length,8);d.foes.forEach((e,k)=>assert.equal(e.kind25,k));assert(validCoast(copy(d)),seed+' '+t)}
   kills=d.road33.kills
  }
  assert(where35(d.x,d.z).s>600,seed+' '+where35(d.x,d.z).s);assert(d.road33.nest>20&&kills>0)
 }
})

test('새 게임은 번호를 하나 뽑고, 해 본 사람에게만 자리가 달라졌다고 한 번 알린다',()=>{
 const game=readFileSync(new URL('../src/game.js',import.meta.url),'utf8')
 assert(game.includes('startRoad35(h,seed%4,seed)'));assert(game.includes("if(far&&!resume&&(a||get('best')?.road35?.n))say('이번에는 감염자 위치와 사건 발생 장소가 바뀌었습니다',3)"))
 // 규칙은 상태에서만 정해진다. 새 셈에는 시각도 난수도 없다.
 assert(!/Math\.random|Date\.|performance/.test(readFileSync(new URL('../src/deal35.js',import.meta.url),'utf8')))
})
