import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Scene,Vector3} from 'three'
globalThis.document??={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){}})),set:(o,k,v)=>(o[k]=v,true)})})}
const {skySea,rand,sow}=await import('../src/art.js')
const {shower35,veilOf35,edge35}=await import('../src/shower35.js')
const {mood35At}=await import('../src/mood35.js')
const {lightState,lightCycle}=await import('../src/evening.js')
const {at35,height35,portal35,places35,begin35,tunnel35,huts35,indoors35,wing35,place35}=await import('../src/street35.js')
const {entry35}=await import('../src/rooms35.js')
const [P0,P1]=portal35
const stand=(s,back=3)=>{const v=at35(s,0),cam=new PerspectiveCamera(68,509/1101,.055,520),dx=Math.sin(v.yaw),dz=-Math.cos(v.yaw);cam.position.set(v.x-dx*back,height35(v.x,v.z)+1.9,v.z-dz*back);return {v,cam,dx,dz}}
const run=(w,q,rain,{from=10,n=90,dusk=.3,near=1.2,still=false,rows=1101,step=1/60,move}={})=>{let on;for(let i=0;i<n;i++){move?.(q,i);on=w.draw(q.cam,q.v,q.dx,q.dz,from+i*step,rain,dusk,near,still,rows)}return on}
test('34.20 구름은 비보다 먼저 몰려오고 터널을 나서면 걷히며 경계에서 튀지 않는다',()=>{
 assert.equal(mood35At(begin35+80).veil,0);assert.equal(mood35At(P1+40).veil,0);assert(mood35At(P0-200).veil>.98)
 let s=begin35;while(mood35At(s).rain<.02)s++;assert(mood35At(s).veil>.35,'첫 빗방울 때 하늘 '+mood35At(s).veil)
 for(s=begin35;s<places35.gate;s+=4)assert(Math.abs(mood35At(s).veil-mood35At(s+4).veil)<.06,s)
 // 손으로 고른 비에도 구름이 덮이고 맑음을 고르면 없다.
 assert.equal(veilOf35(undefined,.75),1);assert.equal(veilOf35(undefined,0),0);assert.equal(veilOf35(.4,0),.4)
})
test('34.20 빗줄기는 고갯길에서만 보이고 광장, 터널 깊은 곳, 노을 구간에서는 그리지 않는다',()=>{
 for(const [s,seen] of [[begin35+80,0],[1500,1],[P0-30,1],[P0+10,1],[P0+60,0],[P1+60,0],[places35.gate-60,0]]){
  const w=shower35(new Scene(),false),on=run(w,stand(s),mood35At(s).rain);assert.equal(on,!!seen,'길 '+Math.round(s));assert.equal(w.line.visible,!!seen);assert.equal(w.drop.visible,!!seen)
 }
 const w=shower35(new Scene(),false),q=stand(1900);run(w,q,mood35At(1900).rain)
 assert(w.line.geometry.instanceCount<=420&&w.line.geometry.instanceCount>380);assert(w.drop.geometry.instanceCount<=30)
 assert(w.line.material.uniforms.uAlpha.value>.35);assert.equal(w.line.geometry.attributes.seed.version,0,'빗줄기 자료는 다시 올리지 않는다')
})
test('34.20 터널 입구 면은 안쪽을 가리고 바깥을 남긴다',()=>{
 for(const [s,side] of [[P0-12,-1],[P0+12,1],[P1-12,1],[P1+12,-1]]){
  const w=shower35(new Scene(),false),q=stand(s);run(w,q,1,{n:3});const m=w.mouth.value,p=at35(s,0)
  assert.equal(Math.sign((p.x-m.x)*m.z+(p.z-m.y)*m.w),side,'길 '+Math.round(s))
 }
 const w=shower35(new Scene(),false);run(w,stand(1700),1,{n:3});assert.deepEqual(w.mouth.value.toArray(),[0,0,0,0])
})
test('34.20 빗줄기는 걸어가도 세상에 붙어 곧게 떨어지고 화면에서 기울어 보인다',()=>{
 const w=shower35(new Scene(),false),q=stand(1900),u=w.line.material.uniforms,box=[22,13,22],at=k=>['x','y','z'].map((a,i)=>{const n=box[i],r=k[i]*n+u.uShift.value[a];return r-Math.floor(r/n)*n-.5*n+u.uLead.value[a]+q.cam.position[a]})
 const walk=(q,i)=>{q.cam.position.x-=.05;q.cam.position.z-=.02}
 run(w,q,1,{n:30,move:walk});const seeds=[[.1,.2,.3],[.7,.5,.9],[.33,.8,.61]],a=seeds.map(at);run(w,q,1,{from:10.5,n:1,move:walk});const b=seeds.map(at)
 for(const [i,p] of a.entries())for(const [k,v] of [[0,.9],[1,-11.5],[2,-2.9]]){const n=box[k],d=b[i][k]-p[k]-v/60,r=d-Math.round(d/n)*n;assert(Math.abs(r)<1e-3,'어긋남 '+r)}
 const right=new Vector3(-q.dz,0,q.dx),f=u.uStreak.value,tilt=Math.atan2(Math.abs(f.dot(right)),f.y)*57.3;assert(tilt>9&&tilt<20,'기울기 '+tilt);assert(f.length()>.8&&f.length()<=1.35)
})
test('34.20 물방울은 길바닥에 닿아 있고 터널 안이나 물건 속에는 튀지 않는다',()=>{
 const w=shower35(new Scene(),false);let n=0
 for(const s of [1500,1900,P0-10]){run(w,stand(s),1,{n:60});const a=w.drop.geometry.attributes.spot.array;for(let i=0;i<w.drop.geometry.instanceCount;i++){const [x,y,z]=a.slice(i*4,i*4+3);if(y<-900)continue;n++;assert(Math.abs(y-height35(x,z)-.018)<.01);assert.equal(tunnel35(x,z),0)}}
 assert(n>40,'물방울 '+n)
})
test('34.20 흔들림 줄이기에서는 줄기가 절반이고 느리며 눕지 않는다',()=>{
 const w=shower35(new Scene(),false),q=stand(1900),fast=(q)=>{q.cam.position.x-=.3};run(w,q,1,{n:40,still:true,move:fast})
 assert.equal(w.line.geometry.instanceCount,210);const f=w.line.material.uniforms.uStreak.value;assert(Math.abs(f.x/f.y-.9/-11.5)<.01)
 const z=shower35(new Scene(),false),e=stand(1900);run(z,e,1,{n:40,move:fast});const g=z.line.material.uniforms.uStreak.value;assert(Math.abs(g.x/g.y)>.3,'차에서는 눕는다')
})
test('34.20 다른 임무의 하늘과 빗줄기는 예전 그대로다',()=>{
 lightCycle.veil.value=.7;lightState({weather:'rain',mode:'free',tick:0,eventUntil:0},1,false,'day');assert.equal(lightCycle.veil.value,0)
 lightCycle.dusk.value=0
 const scene=new Scene(),sky=skySea(scene,false),cam=new PerspectiveCamera(),line=scene.children.find(o=>o.isLineSegments),s={weather:'rain',harbor23:null,area:'A',grid:true,eventUntil:0,tick:0}
 sky(cam,.03,s,false,null,false,false);assert(line.visible);assert.equal(line.geometry.drawRange.count,1100);assert.equal(scene.fog.density,.017);assert.equal(scene.fog.color.getHexString(),'778c96')
 // 실제 거리 길에서는 예전 빗줄기를 쓰지 않고 하늘빛은 구름에 따라 바뀐다.
 const {sun,sky:dome}=scene.userData.light35;scene.userData.mood35={rain:0,warm:0};sky(cam,.06,{...s,weather:'sun'},false,null,false,false);const bright=sun.intensity
 scene.userData.mood35={rain:1,warm:0};lightCycle.veil.value=1;sky(cam,.09,s,false,null,false,false);assert(!line.visible);assert(sun.intensity<bright*.3);assert.equal(scene.fog.color.getHexString(),'929a9d');assert(sun.shadow.intensity<.4)
 lightCycle.veil.value=0
})
test('34.20 비를 그려도 거리를 짓는 난수의 차례가 바뀌지 않는다',()=>{
 const draw=()=>sow(5,()=>{const w=shower35(new Scene(),false);return w}),w=draw(),q=stand(1900),a=sow(9,()=>[rand(),rand()]),b=sow(9,()=>{const x=rand();run(w,q,1,{n:30});return [x,rand()]});assert.deepEqual(a,b)
})
test('34.20 첫 빗방울은 서서히 짙어지고 쉼터 지붕 아래와 학교 안에는 비가 없다',()=>{
 const strength=rain=>{const w=shower35(new Scene(),false);run(w,stand(1500),rain,{n:3});return w.line.material.uniforms.uAlpha.value}
 assert(strength(.01)<.03);assert(strength(.02)<.05);let last=0;for(const r of [.01,.03,.06,.1,.2,.5,1]){const v=strength(r);assert(v>last,'비 '+r);last=v}
 const h=huts35[0],w=shower35(new Scene(),false),q=stand(h.s-6);run(w,q,1,{n:120});assert.deepEqual(w.roof.value.toArray().map(n=>+n.toFixed(2)),[h.x,h.z,2.2].map(n=>+n.toFixed(2)))
 const a=w.drop.geometry.attributes.spot.array;for(let i=0;i<a.length;i+=4)if(a[i+1]>-900)assert(Math.hypot(a[i]-h.x,a[i+2]-h.z)>2.19)
 run(w,stand(1500),1,{from:20,n:2});assert.equal(w.roof.value.z,0)
 // 손으로 비를 고르고 학교 안에서 이어 하면 첫 화면부터 비가 없다.
 const p=place35(wing35,-20,-3);assert(indoors35(p.x,p.z));const z=shower35(new Scene(),false),cam=new PerspectiveCamera(68,.5,.055,520);cam.position.set(p.x,height35(p.x,p.z)+1.9,p.z)
 for(let i=0;i<4;i++)assert.equal(z.draw(cam,p,0,-1,5+i/60,.8,.3,1.2,false,1101),false);assert.equal(z.line.visible,false)
})
test('34.20 학교 현관 앞에서는 문 안쪽에 비가 내리지 않고 건물 뒤에서는 가리지 않는다',()=>{
 const at=b=>{const p=place35(wing35,entry35.a,b);return edge35(p.x,p.z)},side=(e,b)=>{const p=place35(wing35,entry35.a,b);return (p.x-e.x)*e.z+(p.z-e.y)*e.w}
 const e=at(4);assert(e,'현관 앞');assert(side(e,-3)>.4,'문 안쪽은 지운다');assert(side(e,2)<0,'마당은 남긴다');assert.equal(at(-24),null);const far=at35(1700,0);assert.equal(edge35(far.x,far.z),null)
})
