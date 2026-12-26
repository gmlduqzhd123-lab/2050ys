import {T,group,cyl,batch} from './art.js'
import {height35} from './street35.js'
import {spots35,spotOpen35} from './spots35.js'
import {trunks35} from './items35.js'
import {jamStage35} from './jamStage35.js'
import {jams35,cleared35Jam,waiting35} from './jam35.js'
import {scenes35,scenesOf35,drop35At,breaker35,live35,landed35,sceneAct35,fall35} from './scenes35.js'
// 길에서 벌어지는 사건 가운데 움직이는 부분만 그린다. 규칙은 scenes35.js가 정한다.
const {clamp,smoothstep}=T.MathUtils
const top={nook:1.15,front:2.95,post:1.35,wreck:3.1,hut:3.35}
// 가까이 있는, 아직 쓰지 않은 자리 셋. 차 트렁크와 들를 곳과 사건을 함께 고른다.
const found=[]
export function marks35(d){
 found.length=0
 const add=(x,z,y,far)=>{if(far<30)found.push({x,z,y,far})}
 for(const [i,c] of trunks35.entries()){const far=Math.hypot(c.x-d.x,c.z-d.z);if(far<30&&!d.road33.cars35?.includes(i))add(c.x,c.z,(c.height||2)+.62,far)}
 for(const [i,q] of spots35.entries()){const far=Math.hypot(q.x-d.x,q.z-d.z);if(far<30&&spotOpen35(d,i)&&(q.kind!=='hut'||d.run24?.health<100))add(q.x+(q.nx||0)*.5,q.z+(q.nz||0)*.5,q.kind==='wreck'?q.height+.62:top[q.kind],far)}
 if(live35(d,'dark'))add(breaker35.x,breaker35.z,2.3,Math.hypot(breaker35.x-d.x,breaker35.z-d.z)*.5)
 const {radio,help}=scenesOf35(d)
 if(live35(d,'radio')&&landed35(d))add(radio.at.x,radio.at.z,1.6,Math.hypot(radio.at.x-d.x,radio.at.z-d.z))
 if(sceneAct35(d)?.[2]==='help')add(help.at.x,help.at.z,2.4,1)
 for(const [k,q] of jams35.entries())if(q.act&&!cleared35Jam(d,k)&&waiting35(d,q))add(q.at.x,q.at.z,1.9,Math.hypot(q.at.x-d.x,q.at.z-d.z)*.5)
 return found.sort((a,b)=>a.far-b.far)
}
export function stage35(scene,crate35){
 const drop=group(scene),box=crate35(drop,'rescue'),sail=group(drop)
 const cloth=new T.Mesh(new T.SphereGeometry(2.1,14,5,0,Math.PI*2,0,Math.PI*.46),new T.MeshStandardMaterial({color:0xd9752e,roughness:.9,side:T.DoubleSide}));cloth.position.y=2.5;sail.add(cloth)
 const cords=group(sail);for(let i=0;i<6;i++){const a=i*Math.PI/3,x=Math.cos(a)*1.05,z=Math.sin(a)*1.05,c=cyl(cords,0xd8d2bf,x,1.72,z,.012,.012,2.4);c.rotation.set(Math.sin(a)*.62,0,-Math.cos(a)*.62)}batch(cords)
 drop.visible=false
 const jams=jamStage35(scene)
 const red=new T.Color(0xff3b2c),green=new T.Color(0x6dffb0),amber=new T.Color(0xffb35a),orange=new T.Color(0xffa060)
 return {
  draw(d,{t,moment,cam,reduced},glow,spot,right,up){
   jams.draw(d,{t,moment,cam,reduced},glow,spot,right,up)
   const l=d.road33?.scenes35;drop.visible=false
   if(!l)return
   const {radio,help}=scenesOf35(d),drop35At=(radio||scenes35.radio).at,{at:door35At,shop:shop35}=help||scenes35.help
   const near=q=>Math.hypot(q.x-cam.position.x,q.z-cam.position.z)
   if(l.radio&&near(drop35At)<150&&!(l.radio.end!==undefined&&near(drop35At)>90)){
    const age=(moment-l.radio.at)/fall35,open=l.radio.end!==undefined,y=height35(drop35At.x,drop35At.z)
    if(age>.12){
     const u=clamp((age-.12)/.88,0,1),left=1-u,k=reduced?0:left
     drop.visible=true;box.visible=!open;drop.position.set(drop35At.x+Math.sin(t*.9)*k*1.1,y+.02+left*36,drop35At.z+Math.cos(t*.7)*k*.8);drop.rotation.set(Math.sin(t*1.1)*.09*k,.4,Math.cos(t*.9)*.09*k)
     // 땅에 닿으면 낙하산이 옆으로 주저앉는다.
     const flat=smoothstep((moment-l.radio.at-fall35)/45,0,1);sail.position.set(1.9*flat,.02*flat,1.1*flat);sail.scale.set(1+.25*flat,1-.93*flat,1+.25*flat);cords.visible=flat<.5
     if(!open){spot(drop35At.x,0,drop35At.z);const p=drop.position.clone();p.y+=.8;glow.put(p,1.2,1.2,orange,.5+.2*Math.sin(t*6),false,right,up)}
    }
   }
   if(l.dark&&near(breaker35)<130){
    const on=l.dark.done,c=on?green:red,beat=on?1:.45+.55*Math.max(0,Math.sin(t*5)),p=spot(breaker35.x,1.62,breaker35.z).clone();p.x+=Math.cos(breaker35.yaw)*-.22;p.z+=Math.sin(breaker35.yaw)*-.22
    glow.put(p,.3,.3,c,.95*beat,false,right,up);glow.put(p,on?1.2:2.6,on?1.2:2.6,c,.36*beat,false,right,up)
   }
   if(l.help&&near(door35At)<60&&!l.help.done){
    // 셔터 틈으로 흔들리는 손전등 불빛.
    const sway=reduced?0:Math.sin(t*2.3)*.5;for(const h of [.5,1.5,2.2]){const p=spot(door35At.x,h,door35At.z).clone();p.x+=-shop35.nz*sway;p.z+=shop35.nx*sway;glow.put(p,.9,.5,amber,.34,false,right,up)}
   }
  }
 }
}
// 도움을 받은 사람이 서 있을 자리. 없으면 null.
let gone35,seen35
export function helped35(d,moment){
 const q=d.road33?.scenes35?.help
 if(!q)return null
 const {at:door35At,shop}=scenesOf35(d).help||scenes35.help,way={x:shop.nx,z:shop.nz}
 // 도착한 뒤에는 학교에 모인 사람들과 함께 그린다. ending35.js
 if(q.done&&d.road33.arrived)return null
 const opening=d.search35?.scene==='help'?clamp((moment-d.search35.at)/scenes35.help.span,0,1):0
 if(!q.done)return opening>.35?{x:door35At.x-way.x*.35,z:door35At.z-way.z*.35,yaw:door35At.yaw,pace:0,wave:false}:null
 // 문을 나와 손을 흔들고 학교 쪽으로 걸어간다. 보고 있는 앞에서 사라지지 않게,
 // 웬만큼 간 뒤 등 뒤에 있거나 멀어졌을 때 감춘다.
 const age=(moment-q.end)/30,p=d.cars[d.seat]||d
 if(gone35===q.end||age>45&&seen35!==q.end)return null
 const out=Math.min(1.5,age*.8)-.35,go=Math.max(0,Math.min(44,(age-2.6)*1.5)),walk=go>0&&go<44
 const x=door35At.x+way.x*out+way.z*go,z=door35At.z+way.z*out-way.x*go,far=Math.hypot(x-p.x,z-p.z)
 if(far>45||go>18&&(far>24||far>4&&(x-p.x)*Math.sin(p.yaw)-(z-p.z)*Math.cos(p.yaw)<0)){gone35=q.end;return null}
 seen35=q.end
 return {x,z,yaw:go>0?Math.atan2(way.z,way.x):door35At.yaw,pace:age<1.9||walk?1.4:0,wave:age>1.9&&go===0||go===44&&far<6}
}
