import test from 'node:test'
import assert from 'node:assert/strict'
import {newCoast,prepare25,coastTick,walkable,use23,action23,clear23,hull23,barrier27} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad35,plan35,route35,nests35,nestsOf35} from '../src/route35.js'
import {at35,begin35,where35,clearance35,supplies35,stops35,places35} from '../src/street35.js'
import {rides35,stands35,standsOf35,ride35,slim35,flank35} from '../src/rides35.js'
import {trunks35} from '../src/items35.js'
import {spots35} from '../src/spots35.js'
import {scenes35,table35} from '../src/scenes35.js'
import {valid20,makeStore} from '../src/storage20.js'
import {trainer34} from '../src/trainer34.js'
import {jams35,solved35,cleared35Jam,jamGap35,jamFree35,jamHint35,jamExit35,shove35Need,pushing35,validJams35} from '../src/jam35.js'

const copy=d=>JSON.parse(JSON.stringify(d)),gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
const [gate,lorry,bus,queue]=jams35
const field=(kind,s=begin35+300,u=1.6)=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8))),q=at35(s,u);d.ready=0;d.clock=210
 d.foes.forEach((e,i)=>{for(const k of ['hide35','target'])delete e[k];const far=at35(s>2000?begin35+900+i*6:begin35+2500+i*6,0);Object.assign(e,{x:far.x,z:far.z,down:0,stun:0})})
 for(const [i,k] of [[1,900],[2,930]]){const far=at35(s>1500?begin35+k-600:begin35+k+600,1.6);Object.assign(d.cars[i],{x:far.x,z:far.z,yaw:far.yaw,locked:false})}
 let i=0;while(route35[i+1]&&route35[i+1].s<=s)i++;d.road33.stage=Math.min(i,route35.length-2)
 let n=8;while(nests35[n]?.s<s-40)n++;d.road33.nest=Math.min(nests35.length,n+8)
 Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw});delete d.field25.pack.armor
 if(kind){const v=d.cars[0];if(kind!=='mini')v.model34=kind;Object.assign(v,{x:q.x,z:q.z,yaw:q.yaw,v:0,locked:false,flat:false});d.seat=0}
 return d
}
const shape=(d,p,r)=>Math.min(clearance35(p.x,p.z),jamGap35(d,p.x,p.z))>=r
// 막힌 자리 앞에서 뒤까지, 반지름 r인 것이 이어서 지나갈 수 있는지 길 좌표로 채워 본다.
function passes(d,q,r,left=-9,right=9){
 const h=.2,a=-7,b=9,seen=new Set(),Q=[];const ok=(i,j)=>shape(d,at35(q.s+i*h,j*h),r)
 for(let j=Math.ceil(left/h);j*h<=right;j++)if(ok(a/h,j)){Q.push([a/h,j]);seen.add(a/h+'/'+j)}
 while(Q.length){const [i,j]=Q.pop();if(i*h>=b)return true;for(const [m,n] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=i+m,y=j+n,k=x+'/'+y;if(x*h<a||y*h<left||y*h>right||seen.has(k)||!ok(x,y))continue;seen.add(k);Q.push([x,y])}}
 return false
}
const shut=k=>({road33:{map:'yeosu'}}),open=()=>({road33:{map:'yeosu',jam35:solved35}})

test('35 길막이 네 곳은 걷는 사람과 두 바퀴는 지나가고 차만 막는다',()=>{
 assert.deepEqual(jams35.map(q=>q.key),['gate','lorry','bus','queue'])
 for(const [i,q] of jams35.entries())if(i)assert(q.s-jams35[i-1].s>300)
 for(const q of jams35){
  // 1.2 m 넘는 틈. 오토바이 반지름은 .51이다.
  assert(passes(shut(),q,.62,-7,6.2),q.key+' 걷는 틈');assert(passes(shut(),q,rides35.moto.radius+.05,-7,6.2),q.key+' 두 바퀴 틈')
  assert(!passes(shut(),q,.92,-7,6.2),q.key+' 차가 새어 나감')
 }
 for(const q of [gate,bus,queue])assert(passes(open(),q,rides35.bus.radius+.1),q.key+' 열린 뒤')
 // 화물차는 치우지 못하고 로터리 반대쪽이 비어 있다.
 assert(!lorry.act&&!lorry.push&&!lorry.open.length)
})

test('35 길막이 둘레에는 상자, 탈것, 뒤질 곳, 감염자 자리가 끼이지 않는다',()=>{
 for(const [name,list,r] of [['상자',supplies35,1.4],['탈것',stands35,1.6],['뒤질 곳',spots35,1.2],['버려진 차',trunks35,.9],['감염자',nests35,.45],['들르는 곳',stops35.map(q=>at35(q[1],1.6)),.6],['사건',Object.values(scenes35).map(q=>q.at),1.2]])
  for(const p of list)if(Number.isFinite(p.x))assert(jamFree35(p.x,p.z,r),name+' '+Math.round(p.s??where35(p.x,p.z).s))
 for(const q of stands35){const d=field(null,q.s-60);Object.assign(d.cars[0],{x:q.x,z:q.z,yaw:q.yaw,model34:q.kind});assert(clear23(d,0,q.x,q.z,q.yaw),q.kind+' '+q.s)}
 assert(jams35.at(-1).s<places35.gate-185-60)
 for(const q of jams35)for(const p of q.crowd)assert(jamFree35(p.x,p.z,.45)&&clearance35(p.x,p.z)>.5,q.key)
})

test('35 새 게임마다 달라지는 자리도 길막이에 끼이지 않는다',()=>{
 for(const l of Object.values(table35))for(const q of l)for(const p of [q.at,...(q.crowd||[])])assert(jamFree35(p.x,p.z,.8),q.name+' '+Math.round(q.s))
 for(let i=0;i<120;i++){
  const seed=1+i*547%65535,d=startRoad35(prepare25(nightShift24(newCoast(),8)),seed%4,seed)
  for(const p of nestsOf35(d))assert(jamFree35(p.x,p.z,.45),seed+' 감염자 '+Math.round(p.s))
  for(const q of standsOf35(d)){assert(jamFree35(q.x,q.z,1.6),seed+' '+q.kind+' '+q.s);assert(jams35.every(j=>Math.abs(j.s-q.s)>=16),seed+' '+q.kind+' '+q.s)}
  for(let k=0;k<3;k++)assert(clear23(d,k,d.cars[k].x,d.cars[k].z,d.cars[k].yaw),seed+' '+k)
 }
})

test('35 걷기만 하는 사람은 어디서 다가와도 안내를 따라 그대로 지나간다',()=>{
 for(const q of jams35)for(const from of [-22,-6])for(const u of [-6,-3,0,1.6,4,6]){
  const d=field(null,q.s+from,u);if(!walkable(d,d.x,d.z)||clearance35(d.x,d.z)<.42||jamGap35(d,d.x,d.z)<.42)continue
  let t=0;for(;t<420&&where35(d.x,d.z).s<q.s+14;t++){
   d.foes.forEach(e=>{e.x=d.x+300;e.z=d.z})
   const g=plan35(d).path.find((p,i,l)=>i&&(i===l.length-1||gap(p,d)>.6));d.yaw=Math.atan2(g.x-d.x,d.z-g.z);coastTick(d,0,1,false,false,d.yaw);assert.equal(jamHint35(d),'');assert(!['jam'].includes(action23(d)[0]))}
  assert(t<420,q.key+' '+from+' '+u);assert.equal(d.road33.jam35,undefined)
 }
 // 막힌 자리에서 먼 곳의 안내 줄은 그대로다.
 const d=field(null,begin35+1200);assert(plan35(d).path.every(p=>jamGap35(d,p.x,p.z)>2))
})

const still=(d,n=1,up=0,turn=0,brake=false)=>{let msg='';for(let i=0;i<n;i++)msg=coastTick(d,turn,up,brake,false,d.yaw)||msg;return msg}
const steer=(d,goal)=>{const v=d.cars[d.seat],a=Math.atan2(goal.x-v.x,v.z-goal.z)-v.yaw;return Math.max(-1,Math.min(1,Math.atan2(Math.sin(a),Math.cos(a))*2.6))}
// 안내 줄만 보고 천천히 모는 사람.
const follow=(d,until,most=1500,cap=5)=>{let t=0;for(;t<most;t++){const v=d.cars[d.seat];if(!v||where35(v.x,v.z).s>until)break;const g=plan35(d).path.find((p,i,l)=>i&&(i===l.length-1||gap(p,v)>3.4));coastTick(d,steer(d,g),v.v<cap?1:0,false,false)}return t}

test('35 차단기는 내려서 손잡이를 3초 돌리면 올라가고 움직이면 멈춘다',()=>{
 const d=field('mini',gate.s-42,0);assert.equal(jamExit35(d),'')
 // 다가오는 동안 감염자가 한 번만 모인다.
 let msg='';for(let i=0;i<400&&gap(d.cars[0],gate)>9.5;i++)msg=coastTick(d,steer(d,at35(where35(d.cars[0].x,d.cars[0].z).s+7,0)),d.cars[0].v<8?1:0,false,false)||msg
 assert.equal(d.foes.length,8);assert.equal(d.road33.jam35,1<<4);assert(d.foes.filter(e=>gap(e,gate)<18).length>=3);assert(d.foes.every(e=>e.down||gap(e,d.cars[0])>3))
 still(d,60,0,0,true);assert.equal(d.cars[0].v,0);assert.deepEqual(action23(d),['exit','내려서 차단기 열기']);assert.match(jamHint35(d),/내려서 손잡이를 돌리세요/);assert(valid20('road35',copy(d)))
 // 그대로 밀고 갈 수는 없다.
 {const c=copy(d);c.foes.forEach(e=>{e.down=1});for(let i=0;i<160;i++)coastTick(c,0,1,false,false);assert(where35(c.cars[0].x,c.cars[0].z).s<gate.s);assert.equal(c.road33.jam35,1<<4)}
 d.foes.forEach((e,i)=>{const far=at35(begin35+2500+i*6,0);Object.assign(e,{x:far.x,z:far.z,down:0});delete e.target})
 const near=at35(gate.s-1.2,2.4);use23(d);assert.equal(d.seat,-1);Object.assign(d,{x:near.x,z:near.z});still(d,31);assert(walkable(d,d.x,d.z))
 assert.deepEqual(action23(d).slice(0,3),['jam','차단기 열기',0]);assert.match(use23(d),/손잡이/);assert.deepEqual(d.search35,{jam:0,at:d.clock});assert(valid20('road35',copy(d)))
 still(d,40);assert(d.search35&&d.sound24.until>d.clock,'소리');still(d,2,1);assert.equal(d.search35,undefined);assert(!cleared35Jam(d,0))
 Object.assign(d,{x:near.x,z:near.z});use23(d);assert.equal(still(d,92),'차단기가 올라갔습니다 · 차로 돌아가세요');assert(cleared35Jam(d,0));assert(d.jamGo35);assert(valid20('road35',copy(d)))
 assert.notEqual(action23(d)[0],'jam');still(d,100);assert.equal(d.jamGo35,undefined)
 d.seat=0;Object.assign(d,{x:d.cars[0].x,z:d.cars[0].z});const hp=d.cars[0].hp;d.foes.forEach(e=>{e.down=1});follow(d,gate.s+12);assert(where35(d.cars[0].x,d.cars[0].z).s>gate.s+12);assert(d.cars[0].hp>=hp-3);assert.equal(d.foes.length,8)
})

test('35 멈춘 버스는 제동을 풀면 옆으로 굴러 내려가고 어떤 차도 지나간다',()=>{
 for(const kind of ['mini','truck','bus']){
  const d=field(kind,bus.s-14,0);assert.equal(jamExit35(d),'내려서 버스 치우기')
  use23(d);assert.equal(d.seat,-1,kind);Object.assign(d,{x:bus.at.x,z:bus.at.z});assert(walkable(d,d.x,d.z))
  assert.deepEqual(action23(d).slice(0,3),['jam','버스 브레이크 풀기',2]);use23(d)
  // 굴러 내려갈 자리에 감염자가 서 있어도 끼이지 않는다.
  const e=d.foes[0];Object.assign(e,{x:bus.open[0].x,z:bus.open[0].z,down:0,stun:1e9})
  assert.match(still(d,77),/길이 열렸습니다/);assert(cleared35Jam(d,2));assert(walkable(d,d.x,d.z));assert(jamGap35(d,e.x,e.z)>=.37);assert(valid20('road35',copy(d)))
  d.seat=0;Object.assign(d,{x:d.cars[0].x,z:d.cars[0].z});d.foes.forEach(e=>{e.down=1});follow(d,bus.s+26);assert(where35(d.cars[0].x,d.cars[0].z).s>bus.s+26,kind+' '+where35(d.cars[0].x,d.cars[0].z).s)
 }
})

test('35 쓰러진 화물차 앞에서는 로터리 오른쪽으로 돌아가도록 안내한다',()=>{
 for(const kind of ['mini','bus']){
  const d=field(kind,lorry.s-40,0);assert.match(jamHint35(d),/오른쪽/)
  const path=plan35(d).path;for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],n=Math.ceil(gap(a,b)/.4);for(let j=0;j<=n;j++)assert(jamGap35(d,a.x+(b.x-a.x)*j/n,a.z+(b.z-a.z)*j/n)>1.2,kind)}
  d.foes.forEach(e=>{e.down=1});follow(d,lorry.s+34,2400,4.5);assert(where35(d.cars[0].x,d.cars[0].z).s>lorry.s+34,kind);assert(cleared35Jam(d,1));assert.equal(jamHint35(d),'')
  // 되돌아와도 길은 다시 오른쪽이다.
  {const q=at35(lorry.s-40,0);Object.assign(d.cars[0],{x:q.x,z:q.z,yaw:q.yaw,v:0});d.road33.stage--;assert.match(jamHint35(d),/오른쪽/)}
 }
 const walk=field(null,lorry.s-40);assert(plan35(walk).path.every(p=>jamGap35(walk,p.x,p.z)>.6))
})

test('35 멈춘 차들은 작은 차를 밀어내야 지나가고 두 바퀴는 밀지 못한다',()=>{
 for(const kind of ['mini','suv','taxi','police','medic','truck','bus']){
  const d=field(kind,queue.s-8,-.7),v=d.cars[0];let seen=0
  for(let i=0;i<260&&!cleared35Jam(d,3);i++){coastTick(d,0,v.v<2.4?1:.4,false,false);d.foes.forEach(e=>{e.x=v.x+300;e.z=v.z});if(d.push35){seen++;assert(valid20('road35',copy(d)));assert.match(jamHint35(d),/계속/)}}
  assert(cleared35Jam(d,3),kind);assert(seen>=shove35Need(d,v)-1);assert(v.hp<100&&v.hp>70,kind+' '+v.hp);assert.equal(d.push35,undefined)
  d.foes.forEach(e=>{e.down=1});follow(d,queue.s+20);assert(where35(v.x,v.z).s>queue.s+20,kind)
 }
 // 왼쪽 승합차에 먼저 닿아 멈춘 채 비스듬히 밀어도 된다.
 {const d=field('mini',queue.s-8,-2.5);for(let i=0;i<260&&!cleared35Jam(d,3);i++){coastTick(d,0,1,false,false);d.foes.forEach(e=>{e.x=d.x+300;e.z=d.z})}assert(cleared35Jam(d,3),'비스듬히')}
 const c=field('mini',queue.s-8,-.7);for(let i=0;i<200&&!(c.push35>5);i++)coastTick(c,0,1,false,false);assert(c.push35>5);still(c,12);assert.equal(c.push35,undefined);assert(!cleared35Jam(c,3))
 const m=field('moto',queue.s-8,-.7);for(let i=0;i<200;i++)coastTick(m,0,1,false,false);assert(!cleared35Jam(m,3)&&!m.push35)
})

test('35 두 바퀴 탈것은 네 곳의 틈을 안내대로 빠져나간다',()=>{
 for(const kind of ['moto','bike','cycle','kick'])for(const q of jams35){
  const d=field(kind,q.s-24,1);assert(slim35(d.cars[0]));assert(jamHint35(d).includes('틈'),q.key);assert.equal(jamExit35(d),'')
  d.foes.forEach(e=>{e.down=1});follow(d,q.s+16,900,3.4);assert(where35(d.cars[0].x,d.cars[0].z).s>q.s+16,kind+' '+q.key);assert(d.cars[0].hp>85,kind+' '+q.key+' '+d.cars[0].hp)
 }
})

test('35 길막이 기록은 옛 기록을 그대로 받고 잘못된 값만 거른다',()=>{
 const d=field('mini',gate.s-30);assert.equal(d.road33.jam35,undefined);assert(valid20('road35',copy(d)))
 for(const n of [1,15,16,255]){const c=copy(d);c.road33.jam35=n;assert(valid20('road35',c),n)}
 for(const n of [0,-1,256,1.5,'1',null,true]){const c=copy(d);c.road33.jam35=n;assert(!valid20('road35',c),String(n))}
 for(const more of [{push35:-1},{push35:61},{push35:.5},{jamGo35:{k:0,at:1}},{jamGo35:{k:9,at:1}},{search35:{jam:1,at:1}},{search35:{jam:0,at:1e9}},{search35:{jam:7,at:1}}])assert(!valid20('road35',{...copy(d),...more}),JSON.stringify(more))
 {const c=copy(d);c.road33.jam35=1;c.jamGo35={k:0,at:c.clock};assert(valid20('road35',c));prepare25(c);assert.equal(c.jamGo35,undefined);c.push35=4;c.search35={jam:2,at:1};prepare25(c);assert.equal(c.push35,undefined);assert.equal(c.search35,undefined)}
 // 다른 길에는 길막이가 없다.
 const old=copy(d);old.road33.map='hanjae';assert(validJams35({...old,road33:{map:'hanjae'}}));assert(!validJams35({...old,road33:{map:'hanjae',jam35:1}}));assert.equal(jamGap35({road33:{map:'hanjae'}},gate.x,gate.z),99)
})

test('35 길막이 안에서 저장한 옛 기록도 잃지 않고, 차와 사람이 빠져나온다',()=>{
 for(const [k,q] of jams35.entries())for(const p of [...q.solid,...q.shut])for(const turn of [0,Math.PI/2])for(const seat of [0,-1]){
  const d=field('mini',q.s-30);Object.assign(d.cars[0],{x:p.x,z:p.z,yaw:at35(q.s,0).yaw+turn});Object.assign(d,{x:p.x,z:p.z,seat})
  if(seat<0){const far=at35(q.s-30,0);Object.assign(d.cars[0],{x:far.x,z:far.z,yaw:far.yaw})}
  // 처음부터 건물에 걸린 자리는 옛 기록에도 없다.
  const was=copy(d),name=q.key+' '+p.kind+' '+seat
  if(hull23({...d.cars[0]},0).some(h=>clearance35(h.x,h.z)<h.r)||clearance35(p.x,p.z)<.37)continue
  assert(valid20('road35',copy(was)),name+' 기록');const raw=JSON.stringify(was),r=makeStore(()=>({getItem:()=>raw})).get('road35');assert(r,name);prepare25(r)
  const v=r.cars[0];assert(clear23(r,0,v.x,v.z,v.yaw),name+' 차');assert(gap(v,p)<24||seat<0,name+' 멀리');assert(gap(r,p)<24,name)
  if(seat<0)assert(walkable(r,r.x,r.z),name+' 사람');assert(valid20('road35',copy(r)),name+' 다시 저장')
  // 앞으로든 뒤로든 움직일 수 있다.
  if(seat===0){let far=0;for(const up of [1,-1]){const c=copy(r),a={x:v.x,z:v.z};c.foes.forEach(e=>{e.down=1});for(let i=0;i<130;i++)coastTick(c,0,up,false,false);far=Math.max(far,gap(c.cars[0],a))}assert(far>1.5,name+' 끼임 '+far)}
 }
})

test('35 낮은 차단기 위로는 겨눌 수 있고 화물차는 총알을 막는다',()=>{
 const d=field(null,gate.s-10);assert.equal(barrier27(d,gate.shut[0].x,gate.shut[0].z,1.5),false);assert.equal(barrier27(d,gate.shut[0].x,gate.shut[0].z,1),'metal');assert.equal(barrier27(d,gate.shut[0].x,gate.shut[0].z,.4),false)
 assert.equal(barrier27(d,lorry.solid[0].x,lorry.solid[0].z,1.5),'metal');assert.equal(barrier27(d,lorry.solid[0].x,lorry.solid[0].z,3.2),false)
 d.road33.jam35=1;assert.equal(barrier27(d,gate.shut[0].x,gate.shut[0].z,1),false)
 // 안내 줄은 한 줄로 짧다.
 const m=field('mini',gate.s-20);for(const touch of [true,false]){const text=trainer34({mode:'play',harbor23:m,ui:{}},touch,{action:'E'})?.text;if(text)assert(text.length<40)}
})

test('35 틈에서 고장 난 차는 길막이를 밀어내고, 내린 사람은 걸어서 지나간다',()=>{
 for(const [q,s,u] of [[gate,-1.8,1.5],[bus,-3.9,1.6]])for(const [name,hurt] of [['고장',v=>{v.hp=0}],['연료',v=>{v.fuel=0}]])for(const from of ['차 안','다시 연 기록']){
  const d=field('mini',q.s-20),v=d.cars[0],k=q.id;let p;for(let i=0;i<20;i++){p=at35(q.s+s-i*.1,u);if(clear23(d,0,p.x,p.z,p.yaw))break}
  Object.assign(v,{x:p.x,z:p.z,yaw:p.yaw,used35:true});Object.assign(d,{x:p.x,z:p.z});d.foes.forEach(e=>{e.down=1})
  still(d,5);assert(!cleared35Jam(d,k),'멀쩡한 차는 그대로');hurt(v)
  if(from==='차 안'){assert.match(still(d),/내려서 걸어가세요/,name);assert.match(jamHint35(d),/길이 열렸습니다/);use23(d)}else{use23(d);assert.equal(d.seat,-1);assert.match(still(d),/걸어서 지나가세요/,name)}
  assert(cleared35Jam(d,k));assert(valid20('road35',copy(d)));if(name==='고장')assert.notEqual(jamHint35(d),'차로 돌아가 지나가세요')
  const seen=new Set(),Q=[[0,0]];let out=false;while(Q.length&&!out){const [i,j]=Q.pop(),x=d.x+i*.15,z=d.z+j*.15;out=where35(x,z).s>q.s+8;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=(i+a)+'/'+(j+b);if(seen.has(n)||Math.hypot(i+a,j+b)>160||!walkable(d,d.x+(i+a)*.15,d.z+(j+b)*.15))continue;seen.add(n);Q.push([i+a,j+b])}}
  assert(out,q.key+' '+name+' '+from)
 }
 // 옆 틈이 트인 채 멀찍이 고장 나면 길막이는 그대로다.
 const d=field('mini',gate.s-12);d.cars[0].hp=0;still(d,5);assert(!cleared35Jam(d,0))
})

test('35 틈에서 고장 난 차에서는 갇히지 않는 쪽으로 내리고 안내도 그 차를 비켜 간다',()=>{
 let n=0
 for(const q of [gate,bus,queue])for(const kind of ['mini','bus','moto'])for(const u of [.3,1.2,1.5,1.8,2.4])for(const turn of [-.35,0]){
  const d=field(kind,q.s-20),v=d.cars[0];d.foes.forEach(e=>{e.down=1});let s=null
  for(let t=q.s-12;t<q.s+3;t+=.1){const p=at35(t,u);if(!clear23(d,0,p.x,p.z,p.yaw+turn))break;s=t}
  if(s===null)continue
  const p=at35(s,u);Object.assign(v,{x:p.x,z:p.z,yaw:p.yaw+turn,hp:0,used35:true});Object.assign(d,{x:p.x,z:p.z});still(d,2);use23(d);assert.equal(d.seat,-1);still(d,2)
  const seen=new Set(),Q=[[0,0]];let out=false;while(Q.length&&!out){const [i,j]=Q.pop();out=where35(d.x+i*.25,d.z+j*.25).s>q.s+8;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=(i+a)+'/'+(j+b);if(seen.has(k)||Math.hypot(i+a,j+b)>110||!walkable(d,d.x+(i+a)*.25,d.z+(j+b)*.25))continue;seen.add(k);Q.push([i+a,j+b])}}
  assert(out,q.key+' '+kind+' '+u+' '+turn);n++
  // 뒤에서 다시 걸어오면 안내 줄이 고장 난 차와 겹치지 않는다.
  if(cleared35Jam(d,q.id)&&kind!=='moto'){Object.assign(d,at35(q.s-24,1.6));const path=plan35(d).path;for(let i=1;i<path.length;i++)for(let k=0;k<=1;k+=.05){const x=path[i-1].x+(path[i].x-path[i-1].x)*k,z=path[i-1].z+(path[i].z-path[i-1].z)*k;assert(flank35(v,0,{x,z}).r>.3,q.key+' '+kind+' '+u+' '+turn+' 안내 '+flank35(v,0,{x,z}).r.toFixed(2))}}
 }
 assert(n>60)
})
test('35 고장 난 차 곁에서도 걷는 안내는 뒤로 돌려보내지 않고 끝까지 이끈다',()=>{
 const walk=(d,to,most=1500)=>{let t=0;for(;t<most&&where35(d.x,d.z).s<to;t++){d.foes.forEach(e=>{e.down=1});const g=plan35(d).path.find((p,i,l)=>i&&(i===l.length-1||gap(p,d)>.6));d.yaw=Math.atan2(g.x-d.x,d.z-g.z);coastTick(d,0,1,false,false,d.yaw)}return t<most}
 // 버스를 막 지난 자리에 고장 난 오토바이가 서 있다.
 const d=field('moto',bus.s+6.3,.9),v=d.cars[0];Object.assign(v,{hp:0,used35:true});d.seat=-1;Object.assign(d,at35(bus.s+3.5,.6));d.foes.forEach(e=>{e.down=1})
 still(d,1);const ahead=plan35(d).path[1];assert(where35(ahead.x,ahead.z).s>bus.s+3.4,'앞을 가리킨다')
 // 화물차 틈에서 고장 난 차 뒤에서는 로터리를 돌아간다.
 for(const u of [-.4,.2,.8]){const c=field('mini',lorry.s-14,u),w=c.cars[0];let s=null;for(let t=lorry.s-14;t<lorry.s+2;t+=.1){const p=at35(t,u);if(!clear23(c,0,p.x,p.z,p.yaw))break;s=t}
  Object.assign(w,at35(s,u),{hp:0,used35:true});Object.assign(c,{x:w.x,z:w.z});still(c,1);use23(c);assert.equal(c.seat,-1);assert(walk(c,lorry.s+30),'화물차 '+u+' '+where35(c.x,c.z).s.toFixed(1))}
 // 연료가 떨어져 열린 차단기 앞에서 그 차로 돌아가라고 하지 않는다.
 const e=field('mini',gate.s-20),m=e.cars[0];let p;for(let i=0;i<20;i++){p=at35(gate.s-1.8-i*.1,1.5);if(clear23(e,0,p.x,p.z,p.yaw))break}
 Object.assign(m,{x:p.x,z:p.z,yaw:p.yaw,fuel:0,used35:true});Object.assign(e,{x:p.x,z:p.z});e.foes.forEach(q=>{q.down=1});still(e);assert(cleared35Jam(e,0));use23(e);for(let i=0;i<90;i++){still(e);assert.notEqual(jamHint35(e),'차로 돌아가 지나가세요')}
})
