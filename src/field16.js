import {icons19} from './gear19.js'
// Small line icons share a 24-unit view box. Controls always have a text name.
const paths={
 expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
 shrink:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',
 // 첫 세로 화면에서 별도 곡선 그리기 작업이 생기지 않게 기기와 화살표를 한 경로로 그린다.
 rotate:'<path d="M5 11h14l2 2v6l-2 2H5l-2-2v-6z M18 15v2 M5 7l2-2.5L10 3l3-.3 3 1L19 7m0-4v4h-4"/>',
 pin:'<path d="M5 10a7 7 0 1 1 14 0c0 4-7 11-7 11S5 14 5 10Z"/><circle cx="12" cy="10" r="2.4"/>',
 bag:'<path d="M8.5 5.5V4c0-2.5 7-2.5 7 0v1.5"/><rect x="4" y="5" width="16" height="17" rx="5"/><path d="M8 22v-7q0-1 1-1h6q1 0 1 1v7M9 9h6M9 17h6"/>',
 pause:'<path stroke-width="3.4" d="M8 5v14M16 5v14"/>',
 photo:'<path d="M4 7h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2Z"/><circle cx="12" cy="13" r="4"/>',
 map:'<path d="m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2ZM8 3v15m8-12v15"/>',
 align:'<path d="M21 3 3 10l7 3 3 8z"/>',
 light:'<path d="M5 3h14v4l-4 6v8H9v-8L5 7ZM6 7h12m-9 6h6"/>',
 low:'<circle cx="16" cy="4" r="2"/><path d="m19 13-6-5-6 6 8 1 3 6M7 14l5 6H4"/>',
 recorder:'<rect x="3" y="8" width="18" height="13" rx="3"/><path d="m5 8 12-6m-3 11h3m-3 3h3"/><circle cx="8" cy="14.5" r="2.4"/>',
 order:'<circle cx="8" cy="7" r="3"/><path d="M2 20v-3a6 6 0 0 1 12 0v3m0-16a3 3 0 0 1 0 6m2 2a6 6 0 0 1 5 6v2"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
 heal:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z"/>',
 collectWeapon:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
 interact:'<path d="M12 3 3 12l9 9 9-9Z"/><circle cx="12" cy="12" r="1.6"/>',
 switch:'<path d="M4 8h16l-4-4m4 12H4l4 4"/>'
}
export const icon=id=>'<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(paths[id]||paths.interact)+'</svg>'

const short={look:'바라보기',photo:'사진 대조',enter:'들어가기',supply:'보급함 열기',scan:'기억 복원',return:'나가기',memory:'필름 줍기',landing:'암실 이동',maydayRelay:'신호 확인',collectWeapon:'무기 줍기',hop:'넘기',out:'나오기',hide:'숨기',window:'창문 넘기',relayCall:'구조 무전'}
const pickupNames={...icons19,'구조용 갈고리':'갈고리','구조용 도끼':'도끼','전기 충격봉':'충격봉','쇠파이프':'파이프','야구방망이':'방망이','권총':'권총','산탄총':'산탄총','석궁':'석궁'}
export function actionText(code,label){
 const first=label.split(' · ')[0]
 if(code==='collectWeapon'){
  const item=first.replace(/\s*줍기$/,'')
  const name=pickupNames[item]
  if(name)return name+' 줍기'
 }
 if(short[code])return short[code]
 if(first.endsWith(' 합류'))return '합류'
 if(first.startsWith('탑승하기'))return '탑승하기'
 return first.length>12?'조사':first
}

// Transient state belongs to a play session, never the saved character.
// Use play seconds for the practice plaza, where the departure clock is frozen.
export function fieldTimers(){
 let owner,place,task,rescues,last=0,placeEnd=0,taskEnd=0,rescueEnd=0,alertEnd=0
 return (s,now,mission,combat,covered=false)=>{
  // Departing resets the scene clock on the same player object.
  if(now<last)owner=null
  const elapsed=owner===s?now-last:0
  last=now
  const zone=s.room?'room-'+(s.room.unit??s.room.field??s.room.trip):s.area
  // A changing route distance or countdown is not a new objective.
  const key=mission.replace(/\d+(?:\.\d+)?\s*(m|초|명|%)/g,'$1')
  if(owner!==s||place!==zone){
   placeEnd=now+3;task=null;place=zone
  }
  if(owner!==s){owner=s;rescues=s.team.length;rescueEnd=alertEnd=0}
  if(key!==task){task=key;taskEnd=now+3.6}
  else if(covered&&now-elapsed<taskEnd)taskEnd+=elapsed
  if(s.team.length!==rescues){rescues=s.team.length;rescueEnd=now+3}
  if(combat)alertEnd=now+1.25
  return {arrived:now<placeEnd,mission:now<taskEnd,rescue:now<rescueEnd,combat:now<alertEnd}
 }
}
export function fieldStatus(s,{combat,running,dark,maxHP,photo}){
 const live=s.started&&s.mode!=='free'&&!s.room?.ride
 const hurt=s.hp<maxHP
 return {
  health:live&&(hurt||combat),stamina:live&&(running||s.tired||s.energy<25),
  battery:live&&s.lamp,heal:live&&hurt&&s.kits>0&&!photo&&!s.hide,
  light:!photo&&!s.room?.ride&&(s.lamp||dark),
  stance:!photo&&!s.room?.ride&&(s.crouch||s.hide===false&&s.exitPath==='dark'&&s.area==='D')
 }
}
