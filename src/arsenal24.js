import {wear34} from './field34.js'
import {zone32,shell32} from './hit32.js'
import {floor25} from './blocks25.js'
import {open35,stoop35} from './assault35.js'
export const arms24=[
 {name:'파동 장갑',id:0},
 {name:'쇠파이프',id:4,range:2.21,noise:5,delay:17},
 {name:'권총',id:8,range:23,noise:22,delay:9,cap:9,load:36},
 {name:'산탄총',id:9,range:14,noise:35,delay:25,cap:5,load:49,heavy:true},
 {name:'소방도끼',id:13,range:2.46,noise:9,delay:32,heavy:true},
 {name:'사냥용 소총',id:16,range:39,noise:36,delay:31,cap:5,load:56,heavy:true},
 // 여기부터는 실제 거리 길에서만 찾는 무기다. 앞의 여섯은 예전 기록과 같은 자리를 쓴다.
 {name:'야구 방망이',id:6,range:2.5,noise:7,delay:23,sweep:true,wear:3,hint:'한 번에 적을 최대 3명 밀쳐냅니다'},
 {name:'쇠지렛대',id:12,range:2.3,noise:6,delay:20,wear:2,hint:'차량을 빠르고 조용하게 수색합니다'},
 {name:'식칼',id:11,range:1.75,noise:2,delay:11,wear:4,hint:'빠르고 조용합니다. 뒤에서 공격하면 한 번에 쓰러뜨립니다'},
 {name:'구조 도끼',id:5,range:2.36,noise:10,delay:35,heavy:true,hint:'강한 일격으로 적을 오래 비틀거리게 합니다'},
 {name:'전기 충격봉',id:7,range:2.28,noise:5,delay:26,shock:80,power:1,wear:4,hint:'적을 2.6초간 기절시킵니다'},
 {name:'석궁',id:10,range:26,noise:3,delay:12,cap:1,load:39,heavy:true,wear:3,hint:'소음이 적은 단발 무기입니다'},
 {name:'리볼버',id:14,range:26,noise:27,delay:16,cap:6,load:61,power:3,wear:3,hint:'강력한 탄환을 6발 장전합니다'},
 {name:'기관단총',id:15,range:17,noise:28,delay:4,cap:20,load:43,power:1,wear:1,auto:true,hint:'공격 버튼을 누르고 있으면 연속으로 발사합니다'},
 {name:'작살총',id:17,range:16,noise:5,delay:14,cap:1,load:47,heavy:true,wear:4,pierce:true,hint:'일직선상의 적을 최대 2명 관통합니다'}]
const first24=[0,1,2,3,4,5]
// 가진 무기의 자리 번호. 목록이 없는 예전 기록과 다른 임무는 처음 여섯이다.
export const owned24=d=>d.road33?.map&&d.road33.own35||first24
export function issue24(selected=0){
 return {slot:Math.max(0,arms24.findIndex(q=>q.id===selected)),clip:[0,0,9,5,0,5],reserve:[0,0,18,5,0,5],reload:0}
}
export function ready24(d,id){
 if(d.seat>=0||!arms24[id]||!owned24(d).includes(id))return ''
 d.kit??=issue24()
 d.kit.slot=id;d.kit.reload=0
 return arms24[id].name+' 장착'
}
export function reload24(d){
 const k=d.kit,w=arms24[k?.slot]
 if(d.seat>=0||!w?.cap||k.reload||k.clip[k.slot]>=w.cap)return ''
 if(!k.reserve[k.slot])return '예비 탄약 없음 · 보급함을 찾으세요'
 k.reload=w.load;return w.name+' 재장전'
}
// 탄창도 예비 탄약도 없는 총을 들고 있다.
export const spent24=d=>{const k=d.kit,w=arms24[k?.slot];return !!w?.cap&&!k.reload&&!k.clip[k.slot]&&!k.reserve[k.slot]}
export function charge24(d){
 const k=d.kit
 if(!k?.reload)return
 if(d.seat>=0){k.reload=0;return}
 --k.reload
 if(k.slot===3){
  if(shell32(k.reload,arms24[3].load,arms24[3].cap)&&k.reserve[3]&&k.clip[3]<arms24[3].cap){
   k.clip[3]++;k.reserve[3]--
  }
  if(!k.reserve[3]||k.clip[3]===arms24[3].cap)k.reload=0
  return
 }
 if(k.reload===0){
  const i=k.slot,n=Math.min(k.reserve[i],arms24[i].cap-k.clip[i])
  k.reserve[i]-=n;k.clip[i]+=n
 }
}
export function validKit24(k){
 const many=k?.clip?.length
 return (many===6||many===arms24.length)&&k.slot<many&&Number.isInteger(k?.slot)&&!!arms24[k.slot]&&Number.isInteger(k.reload)&&k.reload>=0&&k.reload<=(arms24[k.slot].load||0)
 &&[k.clip,k.reserve].every((a,i)=>Array.isArray(a)&&a.length===many&&a.every((n,j)=>Number.isInteger(n)&&n>=0&&n<=(i?200:arms24[j].cap||0)))
}
// Shared by the crosshair and the actual shot. Distances use flat road
// coordinates, height uses the same stair profile as the actor rig.
export const muzzleHeight28=(d,pitch,r=.48)=>1.27+(d.high29?.h||0)+(d.road33?0:floor25(d.x,d.z))-(d.cover25?.36:0)+Math.tan(pitch)*r
export function ray27(d,pitch,yaw,limit,obstacle,help=0,melee=false,skip=null){
 const sx=Math.sin(yaw),cz=Math.cos(yaw),slope=Math.tan(pitch)
 const eye=1.27+(d.high29?.h||0)+(d.road33?0:floor25(d.x,d.z))-(d.cover25?.36:0)
 // 탄도에서 최대 판정 반경(.88 m)보다 먼 대상은 처음 한 번만 제외한다.
 // 남은 대상의 순서와 .09 m 간격, 장애물 우선, 신체 부위 판정은 그대로 둔다.
 let near=Infinity,far=-Infinity
 const lane=[]
 for(const q of d.foes){
  if(q.down||skip?.has(q))continue
  const dx=q.x-d.x,dz=q.z-d.z,r=dx*sx-dz*cz
  if(Math.abs(dx*cz+dz*sx)>.89||r<-.89||r>limit+.89)continue
  lane.push(q);near=Math.min(near,r-.89);far=Math.max(far,r+.89)
 }
 for(let r=.18;r<limit;r+=.09){
  const x=d.x+r*sx,z=d.z-r*cz,y=eye+slope*r
  const surface=obstacle?.(x,z,y)
  const floor=d.road33?0:floor25(x,z)
  if(surface||y<floor)return {r,x,z,y:Math.max(floor+.02,y),material:typeof surface==='string'?surface:surface?'metal':'stone'}
  const rad=.63+Math.min(.25,r*.02)
  let e=null,nearest=rad*rad,rel=0,zone
  if(r>=near&&r<=far)for(const q of lane){
   const dx=q.x-x,dz=q.z-z,dist=dx*dx+dz*dz
   if(dist>=nearest)continue
   const h=y-(d.road33?0:floor25(q.x,q.z))
   const part=zone32(q,x,z,h,yaw,r,help,melee)
   if(!part)continue
   if(help&&dist>.066&&obstacle?.((x+q.x)*.5,(z+q.z)*.5,y))continue
   nearest=dist;e=q;rel=h;zone=part
  }
  if(e)return {r,x,y,z,e,rel,zone}
  if(r+.09>=limit)return {r,x,y,z,miss:true}
 }
}
export function range26(d,pitch,obstacle,help=0){
 const w=arms24[d.kit?.slot]
 if(!w?.cap)return 1.8
 const p=ray27(d,pitch,d.yaw,w.range,obstacle,help)
 return p.miss?8:p.r
}
export function strike24(d,pitch,obstruction,help=0,aimYaw){
 const yaw=aimYaw??d.yaw
 const k=d.kit,w=arms24[k.slot],melee=!w.cap
 if(k.reload&&!(w.id===9&&k.clip[k.slot]))return '재장전 중'
 if(!melee&&!k.clip[k.slot])return reload24(d)
 if(!melee&&obstruction(d.x+Math.sin(yaw)*.48,d.z-Math.cos(yaw)*.48,muzzleHeight28(d,pitch)))return '총구 앞 장애물'
 if(!melee){k.reload=0;k.clip[k.slot]--}
 if(d.rain26&&!melee)d.rain26.noise++
 d.ready=d.clock+w.delay
 d.sound24={x:d.x,z:d.z,until:d.clock+18,radius:w.noise}
 const shot=d.shot24={at:d.clock,id:w.id,points:[]}
 let result=''
 const seen=new Set()
 // 발밑을 기는 감염자에게는 총구를 숙여 겨눈다.
 // 숙인 총알이 낮은 가림막이나 상자에 막히면 숙이지 않고 겨눈 대로 쏜다.
 const dip=melee||aimYaw!=null?null:stoop35(d,ray27(d,pitch,d.yaw,w.range,obstruction,help))
 const low=dip&&ray27(d,dip.pitch,dip.yaw,w.range,obstruction,help).e?dip:null
 if(low)pitch=low.pitch
 const facing=low?low.yaw:yaw
 // Sample the whole spread at the same instant. Dropping a target on
 // the first pellet must not open a path for the other four pellets.
 const offsets=w.id===9?[-.126,-.067,0,.067,.126]:w.sweep?[0,.36,-.36]:melee?[0,.28,-.28]:w.pierce?[0,0]:[0]
 const spread=w.id===9?offsets.map(a=>ray27(d,pitch,facing+a,w.range,obstruction,help)):null
 let struck=null
 for(const [n,offset] of offsets.entries()){
  if(w.pierce&&n&&!struck)break
  const yaw=facing+offset
  const ray=spread?spread[n]:ray27(d,pitch,yaw,w.range,obstruction,help,melee,w.pierce||w.sweep?seen:null)
  const {x,y,z,e,zone,material}=ray
  if(material){
   // 넓게 휘두르다 옆의 벽에 스친 것은 이미 맞힌 일을 바꾸지 않는다.
   if(melee&&struck)break
   shot.points.push({x,y,z,material});shot.material=material
   if(melee){
    d.sound24.radius=17
    if(w.id===4&&material==='metal'){
     d.sound24={x,z,until:d.clock+42,radius:19,lure:true}
     result='금속 충격 · 울린 곳으로 감염자 유인'
    }else result=material==='metal'?'금속 충격 · 소음 발생':'충격 · 소음 발생'
   }
  }else if(e){
    const guarded=e.kind25===2&&zone==='chest'&&Math.cos((e.face??yaw+Math.PI)-yaw)<-.32
    shot.points.push({x,y,z,material:guarded?'metal':'body'})
    // Preserve one damage event per target, favouring the sighted pellet.
    if(seen.has(e)||(spread&&n!==2&&spread[2].e===e))continue
    seen.add(e);struck=e
    // 식칼은 등 뒤이거나 다른 데 정신이 팔린 감염자를 한 번에 쓰러뜨린다.
    const sly=w.id===11&&e.crawl35===undefined&&!e.move35&&(!e.target||!!e.target.listen||Math.cos((e.face??0)-yaw)>.35)
    const still=d.road33?.map&&e.stun||0
    e.zone=zone;e.hit=d.clock;e.stun=Math.max(still,d.clock+(w.shock||(w.id===9?19:w.id===5?24:w.sweep?20:w.id===13?16:11)))
    if(zone==='arm')e.arm=true
    if(zone==='leg')e.leg=true
    e.life=(e.life??(d.foes.indexOf(e)===2?4:3))-(zone==='head'||w.heavy||sly?w.power===1&&!w.auto?2:4:zone==='leg'||zone==='arm'?1:w.power??2)*(open35(d,e)?2:1)
    if(guarded){e.life+=w.heavy?3:Math.min(1,(w.power??2)-.5);shot.material='metal'}
    e.push25=yaw
    if(e.life<=0)e.down=1
    // 조용한 무기라도 맞고 버틴 감염자는 쏜 쪽을 알아챈다.
    else if(d.road33?.map&&!e.target){e.notice=d.clock;e.target={x:d.x,z:d.z,until:d.clock+108}}
    if(guarded&&!e.down)result='방호판 명중 · 충격 흡수'
    else if(!result.includes('처치'))result=e.down?sly?'기습 · 감염자 처치':'감염자 처치':w.shock?'감전 · 움직이지 못함':zone==='leg'?'다리 부상 · 감속':zone==='arm'?'팔 부상 · 공격 약화':'명중 · 휘청거림'
  }else shot.points.push({x,y,z,material:'air'})
  if(melee&&result&&!(w.sweep&&!material))break
 }
 const primary=shot.points.find(p=>p.material==='metal')||shot.points.find(p=>p.material!=='body'&&p.material!=='air')
 if(primary)shot.material=primary.material
 wear34(d,melee)
 return result||w.name+(melee?' 휘두르기':' 발사')
}
