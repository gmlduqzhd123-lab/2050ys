import {tracked} from './kit14.js'
import {partyDots} from './followRoom.js'
import {detours} from './sideways.js'
import {traces} from './atlas.js'
import {jobs,posts,correct,taskStage,taskHint,furniture,goalPost} from './errands.js'
import {fieldDoors,trips,interiors} from './city.js'
export function fieldBrief(s){
 const c=s.room.field,n=taskStage(s,c)
 return ({
 G:s.drained?'배수 완료 · 중앙 신호등으로':n?'마른 통로 끝 냉각기 가동':'마른 길로 우회하거나 전원함에서 배수',
 H:'막차 방송　“'+jobs.H[correct(s,c)+1]+' 출발” · 유실물 찾기',
 P:'바닥에 전등 빛이 비치는 포차에서 송출',
 L:'파도 '+(n+1)+'/3 · 불이 들어온 부표의 소리를 따라가세요',
 K:n<2?(n?'동쪽':'서쪽')+' 전망대에서 움직이는 배의 불빛 관측':'중앙 송신기에서 구조선 호출',
 J:'승강장 위로 객차가 지나갈 때 탑승'
 })[c]
}
export function districtChart(s){
 const r=s.room,c=r.field,done=s.stamps.includes(c),hint=r.help&&!done
 const X=x=>180+14*x,Z=z=>c==='G'?121+8.6*z:61+14*z
 const point=(p,name,color='#ecdaae')=>'<g transform="translate('+X(p.x)+' '+Z(p.z)+')"><circle r="5" fill="'+color+'"/><text y="-8" text-anchor="middle" fill="'+color+'">'+name+'</text></g>'
 const rect=([x,z,w,h])=>'<rect fill="#344b4b" stroke="#56706e" x="'+X(x-w/2)+'" y="'+Z(z-h/2)+'" width="'+w*14+'" height="' +h*(c==='G'?8.6:14)+'"/>'
 let plot=furniture[c].map(rect).join('')
 if(c==='G')plot+=rect([0,-6.56,4.16,8.76])
 const door=detours[c+'3']
 const charted=s.gear.includes('piece'),opened=s.visits.includes(c+'3')||s.gear.includes('dockkey')||s.mode==='free'
 if(charted&&door)plot+='<path d="M'+X(r.x)+' '+Z(r.z)+' L'+X(door.x)+' '+Z(door.z)+'" fill="none" stroke="#83ead7" stroke-width="2" stroke-dasharray="4 5"/>'
 if(door)plot+=point(door,(opened?'✓ ':'')+door.sign,'#71e3d3')
 if(c==='G')plot+=point({x:0,z:-3.16},r.lock?'닫힘':'셔터','#f5bd7c')
 const hunt=tracked(s)
 for(const [i,p] of fieldDoors.entries()){
  const unit=c+(i+1),on=hunt?.unit===unit
  plot+=point(p,on?hunt.item:s.gathered.includes('desk'+unit)?'소진':i?'별관':'본관',on?'#f6b2e3':'#96c5cc')
 }
 for(const [i,p] of posts(c).entries())plot+=point(p,jobs[c][i+1],hint&&i===goalPost(s,c).i?'#88ffb8':'#ffcf82')
 if(c==='P')for(let d of [-1,1])plot+=rect([d*5.26,7.57,3,7.49])
 plot+=traces(s,c,X,Z)
 if(s.room.formation)plot+=partyDots(s,X,Z)
 plot+=point({x:0,z:0},'신호등')+point({x:0,z:11},'귀환')
 plot+='<path fill="#fff" stroke="#062323" d="M0 -11 L7 7 L0 4 L-7 7Z" transform="translate('+X(r.x)+' '+Z(r.z)+') rotate('+rAngle(s.yaw)+')"/>'
 const info=done?'신호를 전송했습니다. 아래쪽 귀환 표지로 이동하세요.':hint?taskHint(s,c):fieldBrief(s)
 return '<svg class="fieldChart" viewBox="0 0 360 235" role="img" aria-label="현장 지도"><rect x="24" y="17" width="312" height="215" fill="#10272c" stroke="#507375"/>'+plot+'</svg><p>'+info+'</p><small>흰 화살표　현재 위치　 /　빨간 화살표는 적을 발견한 방향, 점선은 소리가 난 방향<br>본관　'+trips[c][2]+'　·　별관　'+trips[c][3]+'<br>연결 통로　'+door.name+(charted||opened?' → '+interiors[door.exit][0]:'')+(opened?' · 개방':' · 가방 조사 1.5초')+(charted?'<br>청록 점선은 입구 방향입니다.':'')+'</small>'
}
const rAngle=a=>a*180/Math.PI
