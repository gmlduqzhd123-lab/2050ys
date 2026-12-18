import {deploy22,used22} from './passage22.js'
// Weapon indices 0–10 are shared with earlier v3 saves.
export const blades=[4,5,6,7,11,12,13]
export const melee=id=>blades.includes(id)
export const ranged=id=>id>=8&&!melee(id)
export const salvage=[
 ['부엌칼','#e3d8ba',1.52,10,2,1,.68,2,.33,'아주 조용한 찌르기 · 좁은 골목용'],
 ['쇠지렛대','#eca371',2.35,22,2,2,1.14,8,1.45,'잠긴 출입구와 물자함을 연다'],
 ['소방도끼','#f58a64',2.72,38,5,2,1.11,16,2.66,'무거운 내려치기 · 잠금 파괴'],
 ['리볼버','#d1bd94',24,22,4,1,.37,27,1.17,'6발 고위력 단발 · 긴 재장전',6,61],
 ['기관단총','#b2d4ce',15,5,1,1,.61,28,2.4,'버튼을 길게 눌러 연사 · 20발',20,43],
 ['사냥용 소총','#ddbc96',39,34,5,1,.24,35,3.6,'정밀 단발 · 5발 탄창',5,58],
 ['작살총','#71d3d3',14,33,5,1,.41,5,2.8,'조용한 관통 사격 · 명중한 작살 회수',1,48]
].map(([name,tint,range,delay,power,max,arc,sound,kg,detail,cap=0,load=0],i)=>({name,tint,range,delay,power,max,arc,sound,kg,detail,cap,load,shape:['M5 20 19 3Q22 11 12 16L8 22Z','M4 19l14-16 3 4M4 19l4 2','M5 21 16 4M8 3l11 6 3-5L10 1Z','M2 6h20v4H11l-4 10H3l3-10H2Z','M2 5h20v5H13l-1 10H9V10H6L4 16H2Z','M2 16 9 9h13v2H11l-7 8ZM12 6h6','M2 16 20 4l-2 6M20 4H13M6 14l2 6'][i]}))
export const contactTick=id=>({4:5,5:8,6:6,7:4,11:3,12:6,13:9})[id]||0
export const recoil19=id=>({8:.7,9:1.29,10:.38,14:1.04,15:.43,16:1.17,17:.52})[id]||0
export const attackTicks=[21,12,24,16,26,19,33,15]
export const icons19={'부엌칼':'칼','쇠지렛대':'지렛대','소방도끼':'소방도끼','리볼버':'리볼버','기관단총':'기관단총','사냥용 소총':'소총','작살총':'작살총'}
export const starter19=[4,9,10,8,6,5]
export const loot19={G:[11,7],K:[15,12],L:[16,2],H:[14,1],P:[13,3],J:[17,7]}
export const supplyNames={lamp:'휴대용 조명',rail:'바리케이드',rope:'구조용 밧줄',rag:'붕대',water:'생수',meal:'식량',armor:'방탄복',helmet:'안전모',radio:'무전기',bait:'소리 미끼',key:'비상 키',tool:'수리 도구'}
export const prize19={G:['rag','key'],K:['armor','tool'],L:['water','bait'],H:['radio','helmet'],P:['meal','bait'],J:['tool','armor']}
export const specialNames={G:'시장 관리실',K:'교량 검문소',L:'숲길 전망대',H:'역무실',P:'해변 무대',J:'정비실'}
export function instant19(s){
 return [12,13,5].find(id=>s.loadout.owned.includes(id)&&s.stock[id]?.wear>=10)
}
export function kit19(s){
 const a=s.expedition18
 if(!a)return
 a.case19??={}
 a.items??={rag:1,water:1,bait:1}
 a.found??=[]
 a.visited??=[]
}
export function use19(s,id){
 const a=s.expedition18,o=a.items
 if(['lamp','rail','rope'].includes(id))return deploy22(s,id)
 if(!o[id])return ''
 if(id==='rag'){
  if(s.hp>=100)return '체력이 충분합니다.'
  s.hp=Math.min(100,s.hp+28)
 }else if(id==='water'){s.energy=100;s.tired=false;s.buff.stamina=s.tick+240}
 else if(id==='meal'){s.hp=Math.min(100,s.hp+16);s.energy=100;a.infection=Math.max(0,a.infection-20)}
 else if(id==='armor'||id==='helmet'){a.plate=(a.plate||0)+(id==='armor'?2:1)}
 else if(id==='radio'){a.scan=s.tick+450}
 else if(id==='tool'){s.parts18+=3}
 else if(id==='bait'){
  const p=s.room
  if(s.room.front&&a.c==='G')a.divert22=true
  a.lure={x:p.x,z:p.z,until:s.tick+210}
 }else return ''
 o[id]--;used22(a,id)
 return supplyNames[id]+' 사용 · '+({rag:'체력 회복',water:'8초간 달리기 강화',meal:'감염 감소',armor:'두 번 피해 완화',helmet:'한 번 피해 완화',radio:'15초간 지도에 감염자 표시',bait:'이 위치로 7초간 유인',tool:'부품 +3'})[id]
}
export function stow19(s,id,back=false){
 const a=s.expedition18
 if(!a||id<=0||!Number.isInteger(id)||Math.hypot(s.room.x,s.room.z-21)>=2.65)return false
 if(back){
  if(!Object.hasOwn(a.case19,id)||s.loadout.owned.includes(id))return false
  if(id>=4)s.stock[id]=a.case19[id]
  s.loadout.owned.push(id);delete a.case19[id]
 }else{
  if(!s.loadout.owned.includes(id)||s.swing19||s.loading18)return false
  a.case19[id]=s.stock[id]||true
  s.loadout.owned=s.loadout.owned.filter(k=>k!==id)
  delete s.stock[id]
  if(s.loadout.selected===id)s.loadout.selected=0
  s.slots=s.slots.filter(k=>k!==id)
 }
 return true
}
