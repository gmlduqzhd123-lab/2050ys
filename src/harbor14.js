import {sight,dist,sites,ids,roads,goal,routeTo,passageOpen} from './rules.js'
import {segmentLimit} from './clearance.js'
import {trailItem} from './kit14.js'
import {acquire,earn} from './satchel.js'

export const stations=[
 {x:116.2,y:0,z:2.67,name:'종포 안내소',zone:'D',detail:'대피자 연락처'},
 {x:163,y:0,z:1.97,name:'잔교 위 수신함',zone:'DF',detail:'실종자 좌표'},
 {x:229,y:0,z:-1.8,name:'등대 송신기',zone:'F',detail:'구조 요청'}
]
export const backup15={x:183,y:2,z:-58,name:'전시관 앞 수신기',zone:'E',detail:'예비 구조 좌표'}
export const alternative=s=>!!s.detour15||expiredSignal(s)||s.closed==='DF'
const relay=s=>s.rescueStep===1&&alternative(s)?backup15:stations[s.rescueStep||0]
export function pierStatus(s){
 if(s.closed==='DF'&&s.area!=='DF')return '잔교 통제 · 전시관 경유'
 if(s.area==='DF'||passageOpen(s)||['story','free'].includes(s.mode))return ''
 if(s.tick>=14400)return '잔교 통행 종료 · 전시관 경유'
 const open=(s.early||s.mode==='saga')?Math.min(s.begin+3600,7200):7200
 return '잔교 개방까지 '+Math.ceil((open-s.tick)/30)+'초'
}
export function expiredSignal(s){
 return (s.rescueStep||0)<2&&s.tick>=14400&&!!pierStatus(s)
}
export const signalAt=s=>s?.mayday&&s.started&&!s.room&&!s.hide&&s.mode!=='free'?relay(s):null
export function collectSignal(s){
 const p=signalAt(s)
 if(!p||dist(s,p)>2||!sight(s,p,1.3,1,.08)||segmentLimit(null,{...s,y:s.y+1.32},{...p,y:p.y+.95})!==1)return ''
 if(p===backup15)s.backupRelay=true
 s.rescueStep=(s.rescueStep||0)+1
 earn(s,15)
 if(s.rescueStep===3){s.mayday=false;s.kits++;earn(s,45);return '어선이 응답했습니다 · 표류자 구조 · 구급팩 +1'}
 const item=s.rescueStep===1?'sole':'film'
 const extra=acquire(s,item)?(item==='sole'?'방수 덧신':'필름'):'전지'
 if(extra==='전지')s.cells++
 return p.detail+' 확보 · '+extra+' +1 · 다음은 '+relay(s).name
}
export function dispatchPanel(s){
 if(!s.started||s.mode==='free'||s.drill||s.room)return ''
 if(s.rescueStep===3)return '<p class="trail14">✓ 표류자 구조 완료　·　어선과 교신 성공</p>'
 const stage=s.rescueStep||0,t=relay(s),via=stage===2?s.backupRelay:alternative(s)
 const toggle=stage>=2?'':expiredSignal(s)||s.closed==='DF'?'<p class="trail14">잔교 폐쇄 · 전시관 앞 수신기로 자동 전환</p>':'<button class="dispatch14" data-action="backupRoute">'+(via?'잔교 경유로 변경':'전시관 경유로 변경')+'<em>'+(via?'잔교 개방 시간 확인':'상시 이용 · 입장과 열쇠 불필요')+'</em></button>'
 return '<button data-action="mayday" class="dispatch14">'+(s.mayday?'안내 해제':'구조 요청 추적')+'　·　표류자 '+stage+'/3<em>'+t.name+'　'+Math.ceil(dist(s,t))+' m 직선거리　·　종포 → '+(via?'전시관':'잔교')+' → 등대</em></button>'+toggle
}
export function recordLeg(s){
 if(!s.started||s.mode==='free')return
 const k=s.room?.unit||s.room?.field||s.area
 s.steps14??=[]
 if(!s.steps14.length||s.steps14.at(-1).k!==k){
  s.steps14.push({k,t:s.tick,x:s.x,z:s.z})
  if(s.steps14.length>60)s.steps14.shift()
 }
 if(!s.room&&sites[s.area]&&!s.known14?.includes(s.area))s.known14=[...new Set([...(s.known14||[]),s.area])]
}
export function routeDiagram(s){
 const x=v=>106+v*1.92,y=v=>238+v*1.75
 const list=(s.steps14||[]).filter(a=>Number.isFinite(a.x+a.z+a.t))
 let g='<path stroke="#8eb2b0" opacity=".46" stroke-width="3" d="'+roads.map(r=>'M'+x(r.A.x)+' '+y(r.A.z)+'L'+x(r.B.x)+' '+y(r.B.z)).join('')+'"/>'
 if(list.length)g+='<polyline points="'+[...list,s].map(p=>x(p.x)+','+y(p.z)).join(' ')+'" fill="none" stroke="#ffcf73" stroke-linejoin="round" stroke-width="5"/>'
 for(const k of ids){
  let a=x(sites[k][0]),b=y(sites[k][1])
  g+='<circle cx="'+a+'" cy="'+b+'" r="7" fill="'+(s.known14?.includes(k)?'#a0f3d8':'#678288')+'"/><text x="'+a+'" y="'+(b-17)+'" text-anchor="middle" fill="white" font-size="17">'+sites[k][4]+'</text>'
 }
 const elapsed={}
 for(let [i,p] of list.entries()){
  const k=sites[p.k]?p.k:'road'
  elapsed[k]=(elapsed[k]||0)+((list[i+1]?.t??s.tick)-p.t)/30
 }
 return '<details class="summary14"><summary>이동 경로 · 구역별 시간</summary><svg viewBox="0 0 640 276">'+g+'</svg><p>'+Object.entries(elapsed).map(([k,t])=>(sites[k]?.[4]||'이동·탐색')+' '+Math.round(t)+'초').join(' · ')+'</p><p>복원 '+(s.imprints||0)+'건　·　'+(s.rescueStep===3?'표류자 구조 성공 · '+(s.backupRelay?'전시관':'잔교')+' 경유':'표류자 연락 '+(s.rescueStep||0)+'/3')+(s.wardenRun?s.wardenCleared?' · 파수꾼 처치':' · 파수꾼 잔류':'')+'</p><p>보급처 이용 '+(s.gathered?.length||0)+'곳 · 미개방 샛길 '+(['D','E','F'].filter(k=>!s.doors.includes(k)).map(k=>sites[k][4]).join(' · ')||'없음')+'</p></details>'
}
export function navDetail(s){
 const tag=k=>sites[k]?.[4]||'잔교'
 const route=routeTo(s,goal(s))
 const guide=route.map(k=>tag(k)).join(' → ')
 const pier=s.closed!=='DF'&&(passageOpen(s)||s.area==='DF'||['story','free'].includes(s.mode))
 const unknown=ids.filter(k=>k!==s.area&&!s.known14?.includes(k)&&!s.seen.includes(k)&&!s.team.includes(k)).map(tag)
 return '<div class="trail14"><b>'+guide+'</b><br><small>'+(s.closed?s.closed.split('').map(tag).join('–')+' 도로 통제 · ':'')+(pier?'잔교 개방':pierStatus(s)+' · 전시관 우회 가능')+(s.rescueRun&&s.station===1?' · 해안 침수':'')+'　/　미탐색 '+(unknown.join(' · ')||'없음')+'</small></div>'+trailItem(s)+dispatchPanel(s)
}
