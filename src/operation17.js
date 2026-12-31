import {acquire,consume,useItem,earn} from './satchel.js'
import {reportSound,prepareWave} from './combat17.js'
import {segmentLimit} from './clearance.js'

// Each route has a physical first objective and shares the last transmitter.
export const corridors={
 pier:{x:163,z:1.97,y:0,area:'DF',title:'잔교',name:'잔교 위 수신함',benefit:'직진 · 물에 잠긴 길, 방수 덧신 권장'},
 shop:{x:110.1,z:-3.85,y:0,area:'D',title:'상가',name:'횟집 셔터',benefit:'주방 통과 · 갈고리로 전원 절약'},
 museum:{x:183,z:-58,y:2,area:'E',title:'전시관',name:'전시관 수신기',benefit:'언덕 우회 · 표류자 신호 추가 확보'}
}
const finalPost={x:229,y:0,z:-1.8,area:'F',name:'등대 송신기'}
export function operation17(s,route){
 if(!Object.hasOwn(corridors,route))return false
 s.live18=true
 s.op17={route,start:route,stage:0,log:[],saved:0}
 for(const key of ['sole','tide','power','solution'])acquire(s,key)
 s.quick='sole';s.pocket='solution'
 s.pin=route==='museum'?'E':route==='shop'?'D':'F'
 prepareWave(s)
 s.siren=false
 return true
}
export function reroute17(s,route){
 const op=s.op17
 if(!op||op.stage||op.busy||s.room||!Object.hasOwn(corridors,route))return false
 op.route=route;s.pin=route==='museum'?'E':route==='shop'?'D':'F'
 return true
}
export function post17(s){
 const op=s.op17
 if(!op||s.room||op.stage===2)return null
 return op.stage===1?finalPost:corridors[op.route]
}
export function near17(s){
 const t=post17(s)
 return !!t&&!s.hide&&Math.hypot(s.x-t.x,s.z-t.z)<2.55&&Math.abs(s.y-t.y)<1.2&&segmentLimit(null,{x:s.x,y:s.y+1.24,z:s.z},{x:t.x,y:t.y+1.1,z:t.z},.06)===1
}
const speedUp=s=>s.cleaned?1:0
const seconds=(s,id)=>id==='manual'?(speedUp(s)?1:4):0
const flood=s=>Math.floor((s.tick-s.begin)/30)%18
export function flooded17(s){
 return s.op17&&!s.room&&s.area==='DF'&&s.x>138&&s.x<178&&s.z>-.1&&flood(s)<12
}
export function hint17(s){
 const o=s.op17
 if(!o)return ''
 if(s.room&&!s.room.secret)return '건물 밖으로 나가 신호 복구 계속하기'
 if(s.room?.secret)return s.room.z<-2.27?'비상문 · 잔교로 나가기':s.room.z< -1.22&&Math.abs(s.room.x)>.65?'선반 앞 · 가운데로 돌아 비상문에 접근':'탁자 오른쪽을 지나 뒤쪽 비상문으로'
 if(o.busy)return '수동 조율 '+Math.ceil((o.busy-s.tick)/30)+'초 · 가까이 대기'
 const p=post17(s)
 if(!p)return o.stage===2?'하멜등대 승선대 · 등불 또는 잔교 끝에서 탑승':''
 return p.name+' · '+Math.ceil(Math.hypot(p.x-s.x,p.z-s.z))+'m'+(flooded17(s)?' · 침수, 왼쪽으로 우회':'')
}
export function routeCard17(s,button){
 const o=s.op17
 if(!o)return ''
 const change=!o.stage&&!s.room&&!o.busy
 const tide=flood(s)
 const next=s.cleaned?(tide<12?'물이 빠지기까지 '+(12-tide)+'초':'안전 통과 '+(18-tide)+'초'):'사진 복원 시 물이 빠지는 시각과 신호 맞추는 법 확인'
 return '<section class="route17"><strong>'+corridors[o.route].title+' 경로　·　'+hint17(s)+'</strong><small>예비 전원 '+(s.bag.power||0)+'개　·　<span id="window17">'+next+'</span></small>'+
 (change?'<div>'+Object.keys(corridors).filter(id=>id!==o.route).map(id=>button('reroute17:'+id,corridors[id].title+' 경유')).join('')+'</div>':'')+
 (s.bag.solution&&!s.cleaned?button('restore17','사진 복원','복원액 1개 · 수동 조율 3초 단축'):'')+'</section>'
}
export function setupCard17(button,back='chapters'){
 return '<p>동료 둘과 함께 90초 안에 신호를 복구하고 탑승하세요. 예비 전원은 한 개입니다. 첫 장치까지 가방이나 지도에서 경로를 변경할 수 있습니다.</p>'+
 Object.entries(corridors).map(([id,p])=>button('run17:'+id,p.title+' 경유',p.benefit)).join('')+button(back,'돌아가기')
}
export function switchCard17(s,button){
 const shop=s.op17.route==='shop'&&!s.op17.stage
 return '<p>예비 전원 '+(s.bag.power||0)+'개　·　'+(shop?'셔터를 열고 주방 안쪽으로 이동합니다.':'신호를 맞추고 구조선으로 전송합니다.')+'</p>'+
 (shop&&s.loadout.owned.includes(3)?button('power17:hook','갈고리로 당기기','소음 없이 전원 절약'):'')+
 (s.bag.power?button('power17:cell','예비 전원 연결','즉시 작동 · 전원 1개 소모'):'')+
 (!shop&&s.loadout.owned.includes(1)&&!s.loadout.cooldown?button('power17:orb','번개 구슬 방전','즉시 작동 · 17m 전기음'):'')+
 button('power17:manual','수동 '+(shop?'개방':'조율'),seconds(s,'manual')+'초간 곁에 머무르세요')+button('close','나가기')
}
export function usePost17(s,id){
 if(!near17(s)||s.op17.busy)return ''
 const o=s.op17,shop=o.route==='shop'&&!o.stage
 if(id==='manual'){
  o.busy=s.tick+seconds(s,id)*30
  return '수동 작업 · 조작대에서 멀어지면 취소됩니다.'
 }
 if(id==='cell'){if(!consume(s,'power'))return ''}
 else if(id==='hook'){if(!shop||!s.loadout.owned.includes(3))return ''}
 else if(id==='orb'){
  if(shop||!s.loadout.owned.includes(1)||s.loadout.cooldown)return ''
  s.recharge=s.loadout.cooldown=30;reportSound(s,17,22)
 }else return ''
 if(shop&&id==='cell')reportSound(s,14,21)
 return finish17(s,id)
}
function finish17(s,method){
 const o=s.op17,first=!o.stage
 o.log.push(post17(s).name+' · '+({orb:'구슬 방전',manual:'수동',cell:'예비 전원',hook:'갈고리'})[method])
 o.saved+=method==='manual'?3*speedUp(s):4
 o.stage++;s.pin='F';earn(s,first?25:40)
 if(first&&o.route==='shop'){
  const parent={unit:'D',trip:-1,origin:s.yaw,x:0,z:3}
  s.room={unit:'D0',trip:-1,secret:true,parent,x:2,z:3.32,origin:0}
  s.crouch=false;s.yaw=s.facing=0;s.pitch=-.12;s.lamp=false;s.passage=true
  return '셔터 개방 · 탁자 오른쪽을 지나 뒷문으로'
 }
 if(first){
  if(o.route==='museum'){o.survivor=true;acquire(s,'tape');s.kits++;earn(s,30)}
  return (o.survivor?'표류자 음성 확보 · 구급팩 +1':'좌표 확보')+' · 등대 송신기로 이동'
 }
 s.callDone=true;s.hornUntil=s.tick+240
 return '구조선 응답 · 하멜등대 앞 승선대로 이동'
}
export function operationTick17(s){
 const o=s.op17
 if(!o?.busy)return ''
 if(!near17(s)){delete o.busy;return '수동 작업 중단 · 장치로 돌아오세요.'}
 if(s.tick<o.busy)return ''
 delete o.busy
 return finish17(s,'manual')
}
export function restorePrint17(s){
 if(!s.op17||!s.bag.solution||s.cleaned)return ''
 useItem(s,'solution')
 return '사진 뒷면 · 18초마다 6초간 물이 빠져요. 수동 작업 4초 → 1초'
}
export function report17(s){
 const o=s.op17
 if(!o)return ''
 return '<section class="route17"><strong>'+corridors[o.route].title+' 경유 · '+(o.stage===2?'송신 완료':'신호 미완료')+'</strong><small>'+o.log.join(' → ')+'</small><small>직접 조작할 때보다 '+o.saved+'초 절약 · 남은 전원 '+(s.bag.power||0)+'개</small><small>'+(o.survivor?'표류자 음성 확보':'놓친 단서 · 전시관의 표류자 음성')+'　/　'+(s.cleaned?'사진 복원 완료':'미복원 · 조위표 사진')+'</small></section>'
}
