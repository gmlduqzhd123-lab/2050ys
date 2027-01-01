import {arms24,ray27,muzzleHeight28} from './arsenal24.js'
import {floor25} from './blocks25.js'
import {haven33} from './route33.js'
import {calm35} from './relief35.js'
import {veiled35} from './items35.js'

export const controlDefaults36=touch=>({
 backstep36:true,autoAim36:true,switch36:true,strength36:touch?85:65
})
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const chest=e=>e.crawl35!=null?.31:e.kind25===4?.74:1.15

// 입력 보조의 강도는 대상을 찾는 폭에만 적용한다. 탄환 크기나 피해량은 그대로다.
function candidate(d,e,w,index,previous,strength,pitch,aspect,first,keep=.5){
 if(e.down||e.hide35||e.life<=0)return
 const dx=e.x-d.x,dz=d.z-e.z,r=Math.hypot(dx,dz)
 if(r<.04||r>Math.min(w.range||9,15))return
 const attack=e.swing26||e.move35&&e.move35.type!=='call'
 const chasing=e.target&&!e.target.listen&&!(e.target.until<d.clock)
 const yaw=Math.atan2(dx,dz),angle=Math.abs(wrap(yaw-d.yaw))
 const closing=e.pace>.2&&Math.cos(e.face-yaw)<-.35
 if(!attack&&!chasing&&!closing&&r>2&&!(previous&&e.stun>d.clock))return
 const near=r<=2,mid=r<=5
 const cone=(near?.68:mid?.48:r<=10?.35:.24)*(.48+strength)+(previous?.14*keep:0)
 const field=Math.atan(Math.max(.4,aspect)*(aspect<1?.66:.51))*(first?1:1+2.4/r)
 if(angle>Math.min(cone,field,1.16))return
 const y=d.road33?chest(e):floor25(e.x,e.z)+chest(e)
 const aimPitch=Math.atan2(y-muzzleHeight28(d,0,0),r)
 if(Math.abs(pitch-aimPitch)>(first?.58:.48+1.65/r)||veiled35(d,e,d,r))return
 const runner=e.kind25===1||e.pace>3||index===7
 const score=(attack?32:0)+(near?17:mid?5:0)+(runner?2:0)+(previous?4.8*keep:0)-r-angle*5
 return {e,slot:d.kit?.slot||0,range:r,yaw,pitch:aimPitch,y,score}
}

// 시점과 별개인 짧은 수명의 조준 정보. 저장 데이터에 감염자 참조를 넣지 않는다.
export function tracker36(block,pulse){
 let owner,current,until=0,waitRelease=false
 const choices=[],obstacle=(x,z,y)=>block(owner,x,z,y)
 const order=(a,b)=>b.score-a.score
 function reset(d){
  choices.length=0
  owner=d;current=null;until=0;waitRelease=false
 }
 function manual(d){
  reset(d);until=d.clock+10
 }
 function update(d,opt,pitch=0,hold=false,firing=false,aspect=1.78,first=false,keep=.5){
  if(owner!==d)reset(d)
  const slot=d.kit?.slot||0,w=arms24[slot]
  if(!opt.autoAim36||!(opt.strength36>0)||!w||hold||d.clock<until||
    d.seat!==-1||d.air29||d.jump25||d.held35||d.road33?.evade||d.field25?.optic||
    d.field25?.roof||d.search35||d.hoist24||calm35(d)||
    d.road33&&haven33(d.x,d.z)){
   current=null;waitRelease=false
   return null
  }
  if(!firing||opt.switch36)waitRelease=false
  if(waitRelease)return null
  const prior=current?.slot===slot?current.e:null
  choices.length=0
  for(let i=0;i<d.foes.length;i++){
   const e=d.foes[i]
   const c=candidate(d,e,w,i,e===prior,opt.strength36/100,pitch,aspect,first,keep)
   if(c)choices.push(c)
  }
  if(choices.length>1)choices.sort(order)
  let blocked=false
  for(const c of choices){
   if(prior&&!opt.switch36&&c.e!==prior)continue
   // 겨눈 몸통까지 실제 무기와 같은 판정 순서로 검사한다. 다른 적에 가려도 잠그지 않는다.
   const sx=Math.sin(c.yaw),cz=Math.cos(c.yaw)
   if(w.cap&&obstacle(d.x+.48*sx,d.z-.48*cz,muzzleHeight28(d,c.pitch))){
    blocked=true;continue
   }
   const lane=slot?ray27(d,c.pitch,c.yaw,Math.min(w.range,c.range+.5),obstacle,(opt.assist32||0)/100,!w.cap):pulse(d,c.yaw)
   if(lane?.e===c.e)return current=c
   blocked||=!!lane?.material
  }
  waitRelease=!!(prior&&!opt.switch36&&firing)
  current=null
  return blocked?{blocked:true}:null
 }
 return {update,manual,reset}
}
