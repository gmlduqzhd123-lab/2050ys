// Shared by signs, floor plans, interactions and the field journal.
export const detours={
 G3:{name:'수산시장 하역장',sign:'하역장',x:0,z:-10.6,kit:['drybag','dockkey','ration'],look:'stock',exit:'A0',clue:'바깥에 세워 둔 화물차에서 빈 물류 상자가 하나둘 흔들린다.'},
 H3:{name:'역사 대합실 · 대피소',sign:'대피소',x:3.8,z:-1.73,kit:['pocket','ration','piece'],look:'seat',exit:'B0',clue:'대피 방송 사이로 진남관의 기둥 수를 세는 목소리가 들린다.'},
 J3:{name:'고소동 옥상 주택',sign:'옥상집',x:-3.1,z:-1.72,kit:['diffuser','solution','piece'],look:'bed',exit:'C2',clue:'장독대 너머로 카페의 청록색 우편함이 보인다.'},
 P3:{name:'포차 뒷골목 · 편의점',sign:'편의점',x:3.27,z:-1.78,kit:['grip','ration','power'],look:'stock',exit:'D0',clue:'금이 간 냉장고 유리에 횟집 주방의 불빛이 비친다.'},
 L3:{name:'부두 약국',sign:'약국',x:2.37,z:-1.79,kit:['solution','kit','diffuser'],look:'desk',exit:'E0',clue:'선착장에서 발견한 사진 뒷면에 희미한 서명이 남아 있다.'},
 K3:{name:'선착장 수리 창고',sign:'수리 창고',x:-2.41,z:-1.71,kit:['dockkey','grip','pocket'],look:'stock',exit:'F0',clue:'선원들이 등대 장비실로 옮긴 밧줄이 이어진다.'},
 C3:{name:'고소동 골목집',sign:'골목집',x:2.5,z:-2.76,kit:['piece','solution','pocket'],look:'coffee',exit:'C0',clue:'사진관으로 이어지는 계단에 마른 동백잎이 수북하다.'}
}
export const detourId=r=>r.field?r.field+'3':r.unit==='C2'?'C3':null
export function byDoor(r){
 const id=detourId(r),p=detours[id]
 return p&&Math.hypot(r.x-p.x,r.z-p.z)<1.34?id:null
}
export const deepMarket=(x,z)=>z< -2.24&&z>=-10.96&&Math.abs(x)<1.87
export const backGate=r=>!!detours[r?.unit]&&r.z<-2.45&&Math.abs(r.x)<1.87
export function shortcutOpen(s,room){
 return !!(s.gear.includes('dockkey')||s.visits.includes(room.unit)||s.mode==='free')
}
export function needsSurvey(s){
 const r=s.room
 return !!(r&&detours[r.unit]&&!shortcutOpen(s,r))
}
export function survey(s,moving){
 const r=s.room
 if(!r?.scan)return ''
 if(moving||Math.hypot(r.x,r.z)>=2.46||!needsSurvey(s)){
  delete r.scan
  return 'cancel'
 }
 if(--r.scan>0)return 'busy'
 delete r.scan
 return 'open'
}
export function useShortcut(s){
 const room=s.room
 if(!backGate(room)||!shortcutOpen(s,room))return false
 const {exit}=detours[room.unit]
 const base=exit[0],parent={unit:base,trip:-1,origin:room.origin,x:0,z:3.25}
 s.detourTour=false
 s.room={unit:exit,trip:-1,origin:0,parent,x:0,z:3.19}
 s.yaw=s.facing=0;s.pitch=-.11;s.crouch=false;s.trail=[]
 s.links??=[];if(!s.links.includes(room.unit))s.links.push(room.unit)
 return true
}
