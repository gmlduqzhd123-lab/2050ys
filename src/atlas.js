import {post17} from './operation17.js'
import {signalAt} from './harbor14.js'
import {trailItem,tracked} from './kit14.js'
import {pickups,weapons} from './armory.js'
import {partyDots} from './followRoom.js'
import {detours} from './sideways.js'
import {available,crewJobs,messages} from './rooftops.js'
import {canLight,panelBox} from './tide.js'
import {sites,ids,roads,targets,dist,goal,blocks,passageOpen,clamp} from './rules.js'
import {channel} from './rescue.js'
import {findBox,doorAt,safeField,who,routeInfo} from './journey.js'
import {interiors,layouts} from './city.js'
const ink='#88e6c9',gold='#ffc178'
function point(x,y,name,col=ink,size=4){
 const a=clamp(x,7,353),b=clamp(y,8,224)
 return '<g fill="'+col+'"><circle cx="'+a+'" cy="'+b+'" r="'+size+'"/><text text-anchor="'+(a<53?'start':a>307?'end':'middle')+'" x="'+a+'" y="'+(b<24?b+15:b-8)+'" stroke="#102227" stroke-width="3.7" paint-order="stroke">'+name+'</text></g>'
}
const arrow=(x,y,a)=>'<path d="M0 -10L7 7L0 4L-7 7Z" transform="translate('+x+' '+y+') rotate('+a*180/Math.PI+')" stroke="#122931" stroke-width="1.6" fill="#fff"/>'
function floorPlan(s,r){
 const id=r.unit||s.area
 const X=x=>180+x*19,Z=z=>118+z*19
 let plot='<rect x="87" y="25" width="186" height="186" fill="#213b40" stroke="#acb9af" stroke-width="2"/>'
 plot+='<path d="M168 211h24M274 85v61" stroke="#90dece" stroke-width="5"/>'
 for(const [,x,z] of layouts[id]||[])plot+='<rect x="'+(X(x)-11)+'" y="'+(Z(z)-9)+'" width="22" height="18" fill="#476064"/>'
 if(crewJobs(s).some(k=>messages[k].roof===id&&available(s,k)))plot+=point(X(-2.53),Z(-3.54),'우편함',ink)
 if(r.formation)plot+=partyDots(s,X,Z)
 if(detours[id])plot+=point(180,46,'연결 통로',ink)
 if(id==='C2')plot+=point(X(2.5),Z(-2.76),'골목집',ink)
 if(r.secret)plot+=point(180,40,'비상문 · 잔교',gold)
 const hunt=tracked(s)
 if(r.parent||id.length===1)plot+=point(180,118,hunt?.unit===id?hunt.item:s.gathered.includes('desk'+id)?'소진':'조사대',gold)
 if(!r.parent&&id!=='M')plot+=point(111,118,hunt?.unit?.startsWith(id)&&hunt.unit!==id?hunt.floor:'계단')
 plot+=point(180,202,r.parent?.field?'거리':id==='C3'?'옥상':r.parent?'1층':'출입문')
 plot+=arrow(X(r.x),Z(r.z),s.yaw)
 const prefix=id[0],base=prefix==='M'||r.parent?.field?[]:[prefix,prefix+'0',prefix+'1',prefix+'2']
 const via=routeInfo(s,goal(s))
 const exit=r.parent?.field?'거리':r.parent?(id==='C3'?'옥상':'1층'):'출입문'
 const outside=via.path.map(k=>sites[k][4]).join(' → ')
 const path='<div class="trail14"><b>'+exit+' → '+outside+'</b><br>외부 도보 약 '+via.eta+'초'+(r.secret?' · 비상문으로 잔교 연결':'')+'</div>'
 return wrap(plot)+path+trailItem(s)+'<p class="floorList">'+base.filter(k=>interiors[k]).map(k=>'<span class="'+(k===id?'current':'')+'">'+interiors[k][0]+(s.visits.includes(k)?' ✓':'')+'</span>').join(' ')+'</p><p>흰 화살표는 현재 위치입니다. '+(detours[id]?'가운데 가방을 조사한 뒤 위쪽 연결 통로로 이동하세요.':r.secret?'탁자 오른쪽을 지나 위쪽 비상문으로 이동하세요.':r.parent?'아래쪽 문으로 돌아갑니다.':'왼쪽 계단에서 다른 층으로 이동합니다.')+'</p>'
}
function wrap(plot){return '<svg class="fieldChart" viewBox="0 0 360 235" role="img" aria-label="주변 도면"><rect width="360" height="235" rx="6" fill="#10272c"/>'+plot+'</svg>'}
export function traces(s,key,X,Z){
 let pins=''
 for(const v of Object.values(s.contacts?.[key]||{})){
  const x=X(v.x),z=Z(v.z),age=s.tick-v.at
  if(!Number.isFinite(x+z+age)||x<7||x>353||z<7||z>228||age>900)continue
  pins+='<g opacity="'+clamp(1-age/1000,.2,1)+'">'+(v.seen?'<path stroke="#ff795c" stroke-width="2" fill="#f36c4e" d="M0 -7L4 4L0 2L-4 4Z" transform="translate('+x+' '+z+') rotate('+(v.face*180/Math.PI)+')"/>':'<circle fill="none" cx="'+x+'" cy="'+z+'" r="12" stroke="#fac780" stroke-width="2" stroke-dasharray="3 3"/>')+'</g>'
 }
 return pins
}
export function localPlan(s){
 if(s.room?.unit)return floorPlan(s,s.room)
 const X=x=>180+(x-s.x)*5.36,Z=z=>117+(z-s.z)*5.36
 const within=p=>Math.abs(p.x-s.x)<32&&Math.abs(p.z-s.z)<20
 let plot=''
 for(const r of roads)plot+='<line x1="'+X(r.A.x)+'" y1="'+Z(r.A.z)+'" x2="'+X(r.B.x)+'" y2="'+Z(r.B.z)+'" stroke="'+(s.closed===r.id?'#7c4336':'#29464b')+'" stroke-width="'+r.w*10.72+'"/>'
 for(const k of ids)plot+='<circle cx="'+X(sites[k][0])+'" cy="'+Z(sites[k][1])+'" r="'+sites[k][3]*5.36+'" fill="#29464b"/>'
 for(const b of blocks)if(within(b))plot+='<rect fill="#11282c" stroke="#537076" x="'+X(b.x-b.rx)+'" y="'+Z(b.z-b.rz)+'" width="'+b.rx*10.72+'" height="'+b.rz*10.72+'"/>'
 const dest=targets[goal(s)],call=channel(s)
 const mark=(p,n,col)=>{if(within(p))plot+=point(X(p.x),Z(p.z),n,col)}
 if(s.area.length===1){
  const k=s.area
  if(!s.loot.includes(k))mark(findBox(k),'보급함',gold)
  mark(safeField(k),'은신처','#a1cdeb')
  mark(doorAt(k),s.doors.includes(k)?'열린 문':'입구',ink)
  if(k==='D')mark({x:113.7,z:-3.5},s.hiddenWalk?'통과':s.exitPath==='dark'?'비밀 통로':'소등',gold)
 }
 for(const p of pickups(s))if(dist(s,p)<14||s.revealUntil>s.tick)mark(p,weapons[p.id].name,weapons[p.id].tint)
 const hunt=tracked(s)
 if(hunt)mark(hunt.at,hunt.item+' · '+hunt.floor,'#f6b2e3')
 const mission17=post17(s);if(mission17)mark(mission17,mission17.name,'#ffd895')
 const signal=signalAt(s)
 if(signal)mark(signal,signal.name,'#ff9c72')
 if(call)mark(call,'무전',ink)
 if(canLight(s))mark(panelBox,'전원함',gold)
 for(const k of s.team)if(s.party?.[k]&&dist(s.party[k],s)>4)mark(s.party[k],who(s,k),'#cdd8ff')
 if(s.recorder)mark(s.recorder,'유인음',gold)
 if(dest)mark(dest,'목표',gold)
 if(s.area==='D')mark({x:96,z:11},'쉼터','#c3e2a4')
 plot+=traces(s,'shore',X,Z)+arrow(180,117,s.yaw)
 return wrap(plot)+'<p>'+s.team.filter(k=>s.party?.[k]).map(k=>who(s,k)+' '+Math.round(dist(s,s.party[k]))+'m').join(' · ')+'</p><p>빨간 화살표는 목격 방향, 점선은 들린 기척입니다. 30초가 지나면 사라집니다.</p>'+contextLine(s)
}
export function contextLine(s){
 const c=channel(s),data=s.intel?.[s.area]
 return (c?'<div class="navPick"><button data-action="navCall">'+(s.guideCall!==false?'✓ ':'')+'무전기 먼저</button><button data-action="navPier">'+(s.guideCall===false?'✓ ':'')+'등대 직행</button></div>':'')+'<div class="chartSummary">'+(c?'청록색 무전 · '+c.name+' '+Math.round(dist(c,s))+'m　':'')+
 (s.waiting?'동료 대기 중　':'')+(s.bag.power?'예비 전원 · '+(s.early?'조기 개방 완료':'종포 방송')+' / 횟집 후문 / '+(s.drained?'시장 배수 완료':'시장 냉각기')+'　':'')+
 (s.bag.paper?'인화지 · '+(s.exitPath==='dark'&&passageOpen(s)&&s.closed!=='DF'?'횟집 비밀 통로 가능':'종포 소등 후 뒷문')+' / 잔상 필름　':'')+
 (data?'주변 확인 '+Math.max(0,Math.floor((s.tick-data.at)/30))+'초 전':'')+'</div>'
}
export function overlay(s){
 const X=x=>106+x*1.92,Z=z=>238+z*1.75,c=channel(s)
 let svg=arrow(X(s.x),Z(s.z),s.yaw)
 const hunt=tracked(s)
 if(hunt)svg+='<circle cx="'+X(hunt.at.x)+'" cy="'+Z(hunt.at.z)+'" r="12" fill="none" stroke="#f6b2e3" stroke-width="4"/>'
 const post=signalAt(s)
 if(post)svg+='<circle cx="'+X(post.x)+'" cy="'+Z(post.z)+'" r="10" fill="none" stroke="#ff965c" stroke-width="4"/>'
 if(canLight(s))svg+='<circle cx="'+X(panelBox.x)+'" cy="'+Z(panelBox.z)+'" r="6" fill="#edb055"/>'
 if(s.deliveryPin&&available(s,s.deliveryPin)){
  const site=sites[messages[s.deliveryPin].roof[0]]
  svg+='<circle cx="'+X(site[0])+'" cy="'+Z(site[1])+'" r="26" stroke="#9af0cf" fill="none" stroke-width="3"/>'
 }
 if(c)svg+='<path d="M-9 0L0 -10L9 0L0 10Z" fill="#6eefd9" transform="translate('+X(c.x)+' '+Z(c.z)+')"/>'
 const op=post17(s)
 if(op)svg+='<circle cx="'+X(op.x)+'" cy="'+Z(op.z)+'" r="9" fill="#142128" stroke="#f7c475" stroke-width="3"/><circle cx="'+X(op.x)+'" cy="'+Z(op.z)+'" r="3" fill="#f7c475"/>'
 if(s.op17&&s.cleaned&&(s.tick-s.begin)%540<360)svg+='<path stroke="#79abeb" stroke-width="5" stroke-dasharray="3 3" d="M'+X(138)+' '+Z(1.97)+'H'+X(178)+'"/>'
 if(s.rescueRun&&s.station===1)svg+='<path stroke="#79abeb" stroke-width="4" stroke-dasharray="3 3" d="M400 245h54"/>'
 if(s.waiting)for(const k of s.team)if(s.party?.[k])svg+='<circle cx="'+X(s.party[k].x)+'" cy="'+Z(s.party[k].z)+'" r="6" stroke="white" fill="#79abeb"/>'
 return svg
}
