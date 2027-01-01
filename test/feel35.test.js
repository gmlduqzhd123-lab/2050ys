import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {newCoast,prepare25,coastTick,walkable,wave23,tow23,validCoast} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad33,haven33} from '../src/route33.js'
import {startRoad35,plan35,remain35,left35Way,route35} from '../src/route35.js'
import {at35,where35,begin35,clearance35,blocks35} from '../src/street35.js'
import {arms24} from '../src/arsenal24.js'
import {dodge34} from '../src/field34.js'
import {trainer34,progress34,cue35} from '../src/trainer34.js'
import {about35,clear35,stoop35} from '../src/assault35.js'
import {before35,after35,slip35,feelSound35,buzz35,fallCard35} from '../src/feel35.js'
import {valid20,validPrefs} from '../src/storage20.js'
import {button} from '../src/panels.js'

const copy=d=>JSON.parse(JSON.stringify(d)),gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
// 넓은 길 위에 주인공을 세우고 감염자는 모두 멀리 둔다.
const field=(s=begin35+60)=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8))),q=at35(s,1.6);Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw});d.road33.own35=[...arms24.keys()];d.clock=400
 d.foes.forEach((e,i)=>{const p=at35(s+420+i*12,1);Object.assign(e,{x:p.x,z:p.z,down:0});delete e.hide35;delete e.target});return d
}
const foe=(d,k,ahead,side=0,more={})=>{const e=d.foes[k],a=d.yaw;Object.assign(e,{x:d.x+Math.sin(a)*ahead+Math.cos(a)*side,z:d.z-Math.cos(a)*ahead+Math.sin(a)*side,down:0,kind25:k,notice:d.clock-40,target:{x:d.x,z:d.z,until:d.clock+900}},more);e.face=Math.atan2(d.x-e.x,e.z-d.z);return e}
const until=(d,done,max,up=0)=>{for(let t=0;t<max;t++){if(done())return true;coastTick(d,0,up,false,false,d.yaw,false)}return done()}

test('34.18 총은 화면을 기울이지 않아도 발밑의 감염자를 맞힌다',()=>{
 for(const [slot,w] of arms24.entries())if(w.cap)for(const [r,side] of [[.9,0],[1.7,.35],[2.8,-.6],[4,.3]]){
  const d=field();Object.assign(d.kit,{slot,reload:0});d.kit.clip[slot]=w.cap;const e=foe(d,3,r,side,{crawl35:d.clock,life:4})
  wave23(d);assert(e.down||e.life<4,[w.name,r,side].join(' '))
 }
 // 앞에 선 감염자가 더 가까우면 그대로 쏘고, 옆이나 먼 곳의 감염자에게는 총구가 끌려가지 않는다.
 const d=field();d.kit.slot=2;d.kit.clip[2]=9;const near=foe(d,3,2,0,{life:4}),low=foe(d,4,3.4,0,{life:4,crawl35:d.clock});wave23(d);assert(near.life<4);assert.equal(low.life,4)
 for(const [r,side] of [[1.2,1.2],[6,0],[-1.4,0]]){const c=field();foe(c,3,r,side,{crawl35:c.clock});assert.equal(stoop35(c,null),null,r+' '+side)}
 // 다른 길에서는 예전 그대로다.
 const city=startRoad33(prepare25(nightShift24(newCoast(),8)));foe(city,3,1.2,0,{crawl35:1});assert.equal(stoop35(city,null),null)
})

test('34.18 뒤돌기는 화면 밖의 가까운 감염자 쪽으로, 없으면 뒤로 돈다',()=>{
 const d=field();assert.equal(about35(d),Math.PI)
 foe(d,3,0,-4);assert(Math.abs(about35(d)+Math.PI/2)<.01);foe(d,4,-2,.5);assert(Math.abs(about35(d))>2.6,'더 가까운 쪽이 먼저다')
 const c=field();foe(c,3,4);assert.equal(about35(c),Math.PI,'앞에 있는 감염자는 이미 보인다')
})

test('34.18 쓰러진 뒤 다시 일어나는 자리 둘레에는 감염자가 없고 언제나 저장된다',()=>{
 for(const [i,q] of route35.entries())if(i&&i<route35.length-1){
  const d=field(q.s+2);d.road33.stage=i;for(let k=0;k<8;k++)foe(d,k,3+k%3,k%2?2:-2);d.foes.forEach(e=>{if(!walkable(d,e.x,e.z))Object.assign(e,{x:d.x+.8,z:d.z})})
  tow23(d);assert(walkable(d,d.x,d.z));for(const e of d.foes){assert(e.down||gap(e,d)>=12,q.name+' '+gap(e,d).toFixed(1));assert(walkable(d,e.x,e.z)&&!haven33(e.x,e.z)&&!e.target)}
  assert(valid20('road35',copy(d)),q.name)
 }
 // 쓰러져 있던 감염자가 곁에서 다시 기어 오지 않는다.
 const d=field();const e=foe(d,3,2,0,{again35:true});e.down=30;clear35(d,()=>true);assert(!e.again35)
})

test('34.18 달리기만으로는 회피할 기력까지 쓰지 않고, 써 버려도 달리면서 다시 찬다',()=>{
 const run=(d,n)=>{const q={x:d.x,z:d.z};for(let t=0;t<n;t++){coastTick(d,0,1,false,false,d.yaw,true);d.run24.health=100;Object.assign(d,q);d.foes.forEach(e=>delete e.target)}}
 const d=field();run(d,30*180);assert(d.stamina25>=24&&d.stamina25<27,d.stamina25);assert.equal(dodge34(d,1,0,d.yaw),'회피');assert(d.stamina25<4)
 let t=0;while(d.stamina25<24&&t++<900)run(d,1);assert(t>150&&t<420,'다시 회피하기까지 '+t);assert(d.stamina25<=27)
 // 도심 경로의 기력은 예전 그대로 바닥까지 준다.
 const city=startRoad33(prepare25(nightShift24(newCoast(),8)));city.foes.forEach(e=>e.down=30);for(let i=0;i<2600;i++){coastTick(city,0,1,false,false,0);Object.assign(city,{x:0,z:4});city.run24.health=100}assert(city.stamina25<1)
})

test('34.18 맞고 붙잡히고 쓰러진 틱을 놓치지 않는다',()=>{
 const seen=[],step=(d,n=1)=>{for(let t=0;t<n;t++){const was=before35(d),msg=coastTick(d,0,0,false,false,d.yaw,false),e=after35(d,was,msg);if(e)seen.push(e)}}
 const d=field();foe(d,3,.7);step(d,60);assert.equal(seen[0]?.type,'hit');assert.equal(seen[0].harm,22);assert(!seen[0].soft)
 seen.length=0;const h=field();foe(h,0,1.5);step(h,150);assert(seen.some(e=>e.type==='held'));assert(seen.some(e=>e.type==='hit'&&e.soft));assert(seen.some(e=>e.type==='free'))
 seen.length=0;const g=field();g.field25.pack.armor=2;foe(g,3,.7);step(g,40);assert(seen[0].guard&&seen[0].harm===7)
 // 쓰러지면 몇 m 뒤로 갔는지 함께 알린다. 기록에 남은 횟수가 끝까지 찼어도 알아챈다.
 for(const deaths of [0,99]){
  seen.length=0;const f=field(route35[2].s+120);f.road33.stage=2;progress34(f).deaths=deaths;f.run24.health=10;foe(f,3,.7);step(f,40)
  const e=seen.find(e=>e.type==='fell');assert(e);assert(e.back>=43&&e.back<60,e.back);assert.equal(f.run24.health,65);assert(valid20('road35',copy(f)))
  const card=fallCard35(f,e,button);assert.match(card,/쓰러진 곳에서 약 (45|50) m 뒤/);assert.match(card,/학교까지 \d\.\d km/);assert.equal(/assist34/.test(card),deaths>0);assert.doesNotMatch(card,/undefined|NaN/)
 }
 assert.equal(before35(startRoad33(prepare25(nightShift24(newCoast(),8)))),null,'다른 길에서는 쓰지 않는다')
})

test('34.18 빗나간 공격은 한 번만 알리고 모든 소리와 진동은 올바른 값이다',()=>{
 const d=field(),e=foe(d,1,.1,3.2),seen=new WeakMap();assert(until(d,()=>e.move35?.type==='pounce',90));d.stamina25=100
 for(let t=0;t<14;t++)coastTick(d,0,0,false,false,d.yaw,false);dodge34(d,0,1,d.yaw);let n=0;for(let t=0;t<90;t++){coastTick(d,0,0,false,false,d.yaw,false);if(slip35(d,seen))n++}
 assert.equal(n,1)
 for(const q of [{type:'hit',harm:22},{type:'hit',harm:4,soft:true},{type:'hit',harm:7,guard:true},{type:'fell'},{type:'kill'},{type:'slip'},{type:'free'},{type:'held'}]){
  feelSound35((hz,len,loud,off=0,end=hz,pan=0)=>assert([hz,len,loud,off,end,pan].every(Number.isFinite)&&len>0&&loud>.01&&loud<=.35&&(hz===0||end>0)),q,.5)
  const beat=buzz35(q);assert(beat===null||beat.every(v=>v>0&&v<=200)&&beat.length%2===1)
 }
})

test('34.18 위험 표시는 단추 이름을 그대로 쓰고 위쪽 안내는 한 줄을 1.5초 넘게 보여 준다',()=>{
 const d=field(),guide=trainer34(),o={guide34:'friendly'},read=(more={})=>guide(d,plan35(d),{...o,...more},true,false,'','')
 const e=foe(d,1,.1,3.2);until(d,()=>e.move35?.type==='pounce',60);let g=read();assert.equal(g.cue.word,'뒤로 회피');assert(Math.abs(g.cue.turn-Math.PI/2)<.6);assert.match(g.text,/뒤로 회피/)
 // 보통 공격도 표시하고, 기력이 없거나 장전 중이면 회피 대신 할 수 있는 일을 적는다.
 const s=field(),w=foe(s,3,.7);until(s,()=>w.swing26,30);assert.equal(cue35(s,o,true).word,'회피');assert.equal(cue35(s,{},false).word,'Z 회피');s.stamina25=3;assert.equal(cue35(s,o,true).word,'물러나기')
 const c=field();foe(c,3,2,0,{crawl35:c.clock});assert.equal(cue35(c,o,true).word,'발밑 공격');assert.equal(cue35(field(),o,true),null)
 // 걷는 6분 동안 안내가 바뀌는 횟수
 const walk=field();walk.road33.stage=1;const tell=trainer34();let last='',n=0,short=0,since=0,back=0,turn=1.2,still=0
 for(let t=0;t<30*240;t++){
  const q=plan35(walk).path[1]||route35.at(-1);walk.yaw=Math.atan2(q.x-walk.x,walk.z-q.z)+(back>0?(back--,turn):0);const {x,z}=walk;coastTick(walk,0,1,false,false,walk.yaw,true);walk.run24.health=100
  still=Math.hypot(walk.x-x,walk.z-z)<.03?still+1:0;if(still>6&&!back){back=20;turn=-turn;still=0}
  if(t%2)continue
  const text=tell(walk,plan35(walk),o,true,false,'','').text.replace(/^\S /,'');if(text!==last){if(last&&walk.clock-since<30)short++;last=text;since=walk.clock;n++}
 }
 assert(n<4*30,'4분에 '+n+'번');assert(short<n*.3,short+'/'+n)
})

test('34.18 위험 표시를 따르면 맞지 않고, 할 수 없는 일을 시키지 않는다',()=>{
 const o={guide34:'normal'}
 // 어느 쪽에서 덮쳐도 표시대로 회피하면 빗나간다. 회피 방향은 스틱 방향이다.
 for(let a=0;a<6.2;a+=.4)for(const late of [2,8,14]){
  const d=field(),r=3.2,e=foe(d,1,Math.cos(a)*r,Math.sin(a)*r);if(!until(d,()=>e.move35?.type==='pounce',90))continue
  d.stamina25=100;let word='';for(let t=0;t<late;t++){word=cue35(d,o,true)?.word||word;coastTick(d,0,0,false,false,d.yaw,true)}
  assert.match(word,/^(뒤로|옆으로) 회피$/);const health=d.run24.health;dodge34(d,word[0]==='뒤'?0:1,word[0]==='뒤'?-1:0,d.yaw);for(let t=0;t<50;t++)coastTick(d,0,0,false,false,d.yaw,true)
  assert.equal(d.run24.health,health,a.toFixed(1)+' '+late+' '+word)
 }
 // 등 뒤에서 붙잡으려 하면 앞으로, 앞이면 뒤로 물러난다. 움직이라는 말에는 화살표가 없다.
 const b=field(),g=foe(b,0,-1.6);until(b,()=>g.move35?.type==='grab',90);assert.equal(cue35(b,o,true).word,'앞으로 벗어나기')
 const f=field(),h=foe(f,0,1.6);until(f,()=>h.move35?.type==='grab',90);assert.equal(cue35(f,o,true).word,'물러나기')
 // 빈 총, 닿지 않는 무기, 뛸 수 없는 기력
 const c=field(),low=foe(c,3,2,0,{crawl35:c.clock});c.kit.slot=2;c.kit.clip[2]=0;c.kit.reserve[2]=9;assert.equal(cue35(c,o,true).word,'발밑 조심')
 // 탄약이 다 떨어졌으면 공격할 때 장갑으로 바뀌므로 공격하라고 한다.
 c.kit.reserve[2]=0;assert.equal(cue35(c,o,true).word,'발밑 공격')
 c.kit.clip[2]=5;assert.equal(cue35(c,o,true).word,'발밑 공격');low.move35={type:'crawl',at:c.clock,wind:14};c.stamina25=3;assert.doesNotMatch(cue35(c,o,true).word,/점프/);c.stamina25=60;assert.match(cue35(c,o,true).word,/점프/)
 // 안전지대에 들어서면 싸움 표시가 바로 꺼진다.
 const s=field(),end=route35.at(-1);Object.assign(s,{x:end.x,z:end.z});assert(haven33(s.x,s.z));foe(s,3,2,0,{crawl35:s.clock});assert.equal(cue35(s,o,true),null)
})

test('34.18 숙인 총알이 가림막에 막히면 겨눈 대로 쏘고, 화면을 숙여도 발밑을 맞힌다',()=>{
 let walls=0
 for(const b of blocks35.filter(b=>['barrier','supply'].includes(b.kind)&&b.w<=.8||b.kind==='barrier'&&b.h<=.8)){
  const c=Math.cos(b.yaw||0),s=Math.sin(b.yaw||0)
  for(const axis of [0,1])for(const way of [-1,1]){
   const half=axis?b.h:b.w,dx=(axis?-s:c)*way,dz=(axis?c:s)*way;if(half>.8)continue
   const at=r=>({x:b.x+dx*r,z:b.z+dz*r}),me=at(half+.5),lie=at(-half-1.1),stand=at(-half-4)
   if(![me,lie,stand].every(p=>walkable(field(),p.x,p.z)))continue
   const shoot=crawler=>{
    const d=field();Object.assign(d,me,{yaw:Math.atan2(-dx,dz)});d.kit.slot=2;d.kit.clip[2]=9;const two=[foe(d,4,gap(me,stand),0,{life:4})];if(crawler)two.push(foe(d,3,gap(me,lie),0,{crawl35:d.clock,life:4}))
    wave23(d);return two.some(e=>e.down||e.life<4)
   }
   // 기는 감염자가 없을 때 맞던 총알은 있을 때도 누군가를 맞힌다.
   if(shoot(false)){walls++;assert(shoot(true),b.kind+' '+b.x.toFixed(1)+' '+b.z.toFixed(1))}
  }
 }
 assert(walls>3,'낮은 가림막 자리 '+walls)
 for(const pitch of [.1,-.2,-.36])for(const r of [1.2,2.5,3.8,4.6]){const d=field();d.kit.slot=2;d.kit.clip[2]=9;const e=foe(d,3,r,0,{crawl35:d.clock,life:4});wave23(d,pitch,.7);assert(e.life<4||e.down,pitch+' '+r)}
})

test('34.18 뒤돌기는 숨은 감염자보다 등 뒤의 감염자를 먼저 보고, 쓰러지면 총소리를 잊는다',()=>{
 const d=field();foe(d,3,0,-4);d.foes[3].hide35=true;d.foes[3].knock35=d.clock;const back=foe(d,4,-2.4,.2);assert(Math.abs(about35(d))>2.6)
 back.down=30;const f=field(route35[2].s+1);f.road33.stage=2;f.run24.health=8;f.kit.slot=2;f.kit.clip[2]=9;const e=foe(f,3,.7);wave23(f)
 let msg='';for(let t=0;t<40&&!/긴급/.test(msg);t++)msg=coastTick(f,0,0,false,false,f.yaw,false)||'';assert.match(msg,/긴급/);assert(!e.target);for(let t=0;t<30;t++)coastTick(f,0,0,false,false,f.yaw,false);assert(f.foes.every(q=>q.down||!q.target||gap(q,f)>8))
})

test('34.18 쓰러진 까닭과 도착한 뒤의 카드가 맞고, 다시 일어나면 앞의 안내를 잊는다',()=>{
 const d=field(route35[2].s+100);d.road33.stage=2;d.run24.health=5;const e=foe(d,1,3.2);let got=null
 for(let t=0;t<160&&!got;t++){const was=before35(d),m=coastTick(d,0,0,false,false,d.yaw,false),q=after35(d,was,m);if(q?.type==='fell')got=q}
 assert.equal(got?.by,'pounce');assert.match(fallCard35(d,got,button),/덮치기는/);d.road33.arrived=true;assert.doesNotMatch(fallCard35(d,got,button),/학교까지/)
 const h=field(),guide=trainer34(),o={guide34:'friendly'},read=()=>guide(h,plan35(h),o,true,false,'','');foe(h,3,.7);until(h,()=>h.foes[3].swing26,30);assert(read().cue)
 h.foes[3].x+=300;delete h.foes[3].swing26;guide.clear();const g=read();assert.equal(g.cue,null);assert.doesNotMatch(g.text,/회피/)
 // 이미 돌아섰으면 돌라는 안내를 붙들지 않는다. 차에 타면 걷는 안내가 바로 사라진다.
 const w=field();w.road33.stage=1;w.yaw+=Math.PI;const turn=trainer34(),line=()=>turn(w,plan35(w),o,true,false,'','').text;assert.match(line(),/이전 경유지로 돌아가세요/);w.clock+=10;w.yaw-=Math.PI;assert.doesNotMatch(line(),/이전 경유지로 돌아가세요/)
})

test('34.18 처음에는 목표를, 기력이 줄면 까닭을 알려 주고 공격하라는 말은 되풀이하지 않는다',()=>{
 const d=field();d.clock=1;const guide=trainer34(),o={guide34:'friendly'},read=(q=d,g=guide,touch=true)=>g(q,plan35(q),o,touch,false,'','').text
 assert.match(read(),/여수한려초등학교까지 약 4 km/);d.clock=120;assert.doesNotMatch(read(),/목표/)
 const t=field(),g=trainer34();read(t,g);t.stamina25=35;t.moving24=true;t.clock+=60;assert.match(read(t,g),/스틱을 조금만/)
 const pc=field(),h=trainer34();read(pc,h,false);pc.stamina25=35;pc.moving24=true;pc.clock+=60;assert.match(read(pc,h,false),/잠깐 멈추면/)
 // 파동 장갑으로 공격해도 공격을 해 본 것으로 친다.
 const p=field();p.kit.slot=0;foe(p,3,4);const m=trainer34();p.clock+=8;assert.match(read(p,m),/공격을 누르세요/);wave23(p,0,0,true);read(p,m);assert(progress34(p).attacked)
})

test('34.18 학교까지 남은 거리는 갈수록 줄고 경유지를 지날 때도 알려 준다',()=>{
 let last=1e9;for(const q of route35.slice(0,-1)){const d=field(q.s);assert(left35Way(d)<last);last=left35Way(d);assert.match(remain35(d),/^\d\.\d km$|^\d{2,3} m$/)}
 const d=field(route35[3].s-2);d.road33.stage=2;let said='';for(let t=0;t<40&&!said;t++)said=/통과/.exec(coastTick(d,0,1,false,false,d.yaw)||'')?.input||'';assert.match(said,/통과 · 학교까지 \d\.\d km/)
})

test('34.18 화면에 필요한 칸이 모두 있고 진동 설정은 저장된다',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8'),css=readFileSync(new URL('../style.css',import.meta.url),'utf8')
 for(const id of ['sting35','arc35','omen35','about35','left35'])assert.equal(html.split('id="'+id+'"').length,2,id)
 // 뒤돌기는 읽어 주는 기능과 키보드로도 눌리고, 조사 단추의 손짓이 그 자리에 열린 카드까지 누르지 않는다.
 const game=readFileSync(new URL('../src/game.js',import.meta.url),'utf8');assert.match(html,/id="about35" data-action="about35"/);assert.match(html,/id="omen35" aria-hidden="true"/);assert.match(game,/'touchend',e=>\{if\(e\.cancelable&&e\.timeStamp-done<700\)e\.preventDefault\(\)/)
 assert.match(css,/#confirm25\{translate:var\(--aim30/);assert(validPrefs({haptic35:false}));assert(!validPrefs({haptic35:'x'}))
 const d=field();for(let t=0;t<200;t++)coastTick(d,0,1,false,false);assert(validCoast(d)&&clearance35(d.x,d.z)>0&&where35(d.x,d.z).s>begin35)
})
