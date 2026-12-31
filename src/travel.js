import {detours,byDoor,backGate,needsSurvey,shortcutOpen,useShortcut} from './sideways.js'
import {gateControl,closed,toggleGate} from './shutters.js'
import {encounter,listJobs,messages} from './rooftops.js'
import {activeEffects,left} from './tide.js'
import {aidLabel} from './rescue.js'
import {localPrompt,jobs,solve,ready,taskHint} from './errands.js'
import {trips,districts,interiors,terminal,town,fieldDoors,objective,transmit,required,explore} from './city.js'
import {earn,skills,acquire,consume,craft,learn,pointsLeft,tiers,goods,recipes,offers,limit,filmLimit,useItem} from './satchel.js'
import {dist,center,sites,passageOpen} from './rules.js'
import {routeInfo} from './journey.js'
const btn=(c,t,n='')=>'<button data-action="'+c+'">'+t+(n?'<em>'+n+'</em>':'')+'</button>'
const info=id=>'<span class="t'+goods[id][1]+'">'+tiers[goods[id][1]]+'</span> · '+goods[id][0]
export function inventory(s){
 const sector=s.room?.field||s.area
 const enabled=s.started&&!s.room?.ride&&sector.length===1
 const stock=Object.entries(s.lockers?.[sector]||{}).filter(([k])=>Object.hasOwn(goods,k))
 const store=enabled?'<details class="stores" '+(stock.length?'open':'')+'><summary>'+(trips[sector]?town(sector):sites[sector][4])+' 보관함 · '+stock.length+'종</summary><small>이 구역에서 다시 꺼낼 수 있습니다.</small>'+stock.map(([id,n])=>btn('retrieve:'+id,goods[id][0]+' × '+n,'1개 꺼내기')).join('')+'</details>':''
 const team=s.started&&s.team.length&&!s.supportUsed&&!s.room&&!s.hide?btn('helpTeam',aidLabel(s),'동료 지원 · 이번 여정 1회'):''
 let items=Object.keys(s.bag).filter(id=>Object.hasOwn(goods,id))
 return '<section class="carry"><h3>잔상 필름 '+s.films+' / '+filmLimit(s)+'　·　처치 '+s.killLog.length+'　·　신호 '+s.stamps.length+' / 6</h3><p>아이템 '+items.length+' / '+limit(s)+'칸　·　발견 '+s.discovered.length+' / '+Object.keys(goods).length+'</p>'+
 (activeEffects(s)?'<p class="timers">'+activeEffects(s)+'</p>':'')+team+store+(s.bag.paper===1?'<p class="trade">마지막 인화지 1장 · 필름을 만들면 주방 비상문과 해진의 추가 보상에 쓸 종이가 남지 않습니다. 인화지 없이도 큰길로 이동할 수 있습니다.</p>':'')+ledger(s)+listJobs(s,btn)+(items.map(id=>'<div class="pair"><b>'+info(id)+' × '+s.bag[id]+'</b><small>'+goods[id][2]+(id==='paper'?' · 종포 소등 후 비밀 통로에 1장 필요':'')+'</small>'+(!['part','power'].includes(goods[id][3])?btn('useItem:'+id,'사용',preview(s,id))+btn('quick:'+id,s.quick===id?'✓ 빠른 사용':'빠른 사용'):'')+(enabled?btn('storeItem:'+id,'보관'):'')+btn('drop:'+id,'1개 버리기')+'</div>').join('')||'<p>길가의 보급함이나 실내 탁자를 살펴보세요. 같은 종류는 한 칸에 보관됩니다.</p>')+
 '<details open><summary>조합</summary>'+recipes.map(([a,b,c],i)=>'<button '+(!(s.bag[a]&&s.bag[b])?'disabled':'')+' data-action="craft:'+i+'">'+goods[c][0]+'<em>'+[a,b].map(id=>goods[id][0]+' '+(s.bag[id]||0)+'→'+Math.max(0,(s.bag[id]||0)-1)).join(' + ')+'　·　'+(c==='film'?(s.films>=filmLimit(s)?'필름 가득 참':'필름 '+s.films+'→'+(s.films+1)+(s.bag.paper===1?' · 마지막 인화지 사용 · 주방 비상문을 열려면 1장 더 필요':'')):goods[c][2])+'</em></button>').join('')+'</details>'+
 '<details open><summary>성장　'+s.xp+' XP　·　남은 포인트 '+pointsLeft(s)+'</summary><p>경험치 50마다 한 가지 능력을 배울 수 있습니다.</p>'+Object.entries(skills).map(([id,[name,desc]])=>'<button '+(s.skills[id]||!pointsLeft(s)?'disabled':'')+' data-action="skill:'+id+'">'+(s.skills[id]?'✓ ':'')+name+'<em>'+desc+'</em></button>').join('')+'</details>'+
 '<h3>장비와 수집 기록</h3>'+[...s.gear,...s.folio].filter(id=>Object.hasOwn(goods,id)).map(id=>'<p>'+info(id)+'　'+goods[id][2]+'</p>').join('')+'</section>'
}
const charted=(s,c)=>!!s.fields[c]||s.mode==='saga'||s.gear.includes('map')||s.gear.includes('piece')||s.area===trips[c][0]||s.history.includes(trips[c][0])
export function connections(s,pts){
 return districts.map(c=>{
  const k=trips[c][0],[x,y]=pts(k),u=Math.max(x,61),v=y-44
  const active=s.job===c,done=s.stamps.includes(c),show=active||done||charted(s,c)
  const color=active?'#ffcd85':done?'#83eec6':show?'#a4d6d8':'#8e999c'
  return '<g data-action="job:'+c+'" style="cursor:pointer"><path d="M'+x+' '+(y-20)+' L'+u+' '+v+'" stroke="'+color+'" stroke-width="2"/><rect x="'+(u-56)+'" y="'+(v-13)+'" rx="3" width="112" height="26" fill="#132428" stroke="'+color+'"/><text x="'+u+'" y="'+(v+5)+'" fill="'+color+'" font-size="14" text-anchor="middle">'+(done?'✓ ':'')+(show?town(c):'미탐색')+'</text></g>'
 }).join('')
}
export function itinerary(s){
 const known=c=>charted(s,c)
 return '<section class="lines"><h3>외곽 신호　'+s.stamps.length+' / 6</h3><p>구역 동쪽의 청록색 정류장을 이용하세요. 현장 임무를 해결하거나 좌우 건물에서 부품을 찾아 중앙 등불을 켜세요. 임무와 수색 중 한 가지만 마치면 됩니다.</p>'+districts.map(c=>{
 const k=trips[c][0],n=required(s,c).length,meta=s.intel[k]
 const status=s.stamps.includes(c)?'복구 완료':s.fields[c]?jobs[c][0]+' · 부품 '+(2-n)+'/2':known(c)?jobs[c][0]:'위치 탐색'
 return btn('job:'+c,(known(c)?k+' · ':'')+town(c),status+'　'+(meta?meta.danger?'최근 위험':'최근 안전':'미확인')+' · '+routeInfo(s,k).eta+'초')
 }).join('')+(s.gear.includes('tide')?'<p>조위표　'+(passageOpen(s)?'잔교 개방':'잔교 통제')+'　·　등대까지 '+routeInfo(s,'F').path.join(' → ')+' 약 '+routeInfo(s,'F').eta+'초</p>':'')+'</section>'
}
export function insidePrompt(s){
 const r=s.room,u=r.unit,c=r.field
 if(r.scan)return ['cancelScan','조사 중 '+(r.scan/30).toFixed(1)+'초 · 취소']
 if(encounter(s))return ['letterbox','동료의 부탁 · 우편함 조사']
 const door=byDoor(r)
 if(!r.ride&&door)return ['visit',detours[door].name+' 들어가기',door]
 if(backGate(r))return ['shortcut',shortcutOpen(s,r)?interiors[detours[u].exit][0]+' 연결 통로':'가운데 가방을 조사해 통로 열기']
 if(gateControl(r))return ['shutter',closed(r)?'셔터 열기 · '+Math.ceil(r.lock/30)+'초':'셔터 내리기 · 추격 차단']
 if(r.ride)return ['riding','해상객차 이동 중']
 if(r.secret)return r.z<-2.27?['walkExit','비상문 · 잔교로 나가기']:['guide',r.z< -1.22?'비상문 쪽 보기':'탁자 오른쪽 길 보기']
 if(c){
  if(!required(s,c).length&&Math.hypot(r.x,r.z)<2.35)return ['signal',s.stamps.includes(c)?'신호 확인':'부품으로 신호 복구']
  const task=localPrompt(s);if(task)return task
  for(let i=0;i<2;i++)if(dist(r,fieldDoors[i])<2.2)return ['visit',interiors[c+(i+1)][0]+' 들어가기',c+(i+1)]
  if(r.z>9.45)return ['returnPort',sites[s.area][4]+' 귀환']
  if(Math.hypot(r.x,r.z)<2.35)return ['signal',s.unclaimed===c?'보상 받기':s.stamps.includes(c)?'신호 확인':'신호 복구']
  return ['guide',objective(s).name+' 방향']
 }
 if(r.trip>=0)return null
 if(u.length>1){
  if(u==='D0'&&r.z< -2.38)return ['passage',s.enemies.some(e=>dist(e,{x:99,z:4})<7)?'후문 열기 · 바깥 위험':'후문 열기 · 근처 조용함']
  if(Math.hypot(r.x,r.z)<2.46)return ['search',interiors[u][1]+(needsSurvey(s)?' 조사 · 1.5초':' 조사')]
  return ['up',r.parent.field?'거리로 나가기':u==='C3'?'옥상으로 돌아가기':'1층으로 이동']
 }
 if(u!=='M'&&r.x< -3&&Math.abs(r.z)<1.02)return ['stairs','층 이동']
 if(Math.hypot(r.x,r.z)<2.4&&s.evidence.includes(u)&&!s.gathered.includes('desk'+u))return ['loot','아이템 고르기']
 return null
}
export function buildingHint(s){
 const r=s.room,u=r.unit
 if(r.ride)return '객차 이동 중 · '+Math.ceil((150-s.tick+r.ride.start)/30)+'초 뒤 도착'
 if(detours[u])return shortcutOpen(s,r)?'안쪽 문 · '+interiors[detours[u].exit][0]+' 또는 입구로 복귀':'가방 조사 1.5초 · 움직이면 취소'
 if(r.secret)return '횟집 주방 · 탁자 오른쪽을 지나 뒷문으로'
 if(r.field){let p=objective(s);if(required(s,r.field).length&&!s.stamps.includes(r.field)&&!ready(s,r.field))return taskHint(s,r.field);return p.name+' '+Math.ceil(dist(p,r))+'m　·　신호 '+s.stamps.length+'/6'}
 if(!u)return ''
 if(s.deliveryPin&&messages[s.deliveryPin]?.roof===u)return '안쪽 왼편 청록색 우편함 조사'
 if(u.length>1)return u==='D0'?'탁자 조사 · 뒤쪽 비상문':interiors[u][1]+'　·　탁자 조사 후 출구'
 return s.evidence.includes(u)?(u==='M'?'탁자 위 아이템 · 뒷문으로 복귀':'왼쪽 계단 · 탁자 위 아이템 · 뒤쪽 표지판'):interiors[u][1]+'　·　탁자 조사'
}
export const boxContents=k=>k==='A'?['kit','cell','water','map']:choices(k)
export const choices=(u)=>{
 if(detours[u])return detours[u].kit
 let k=u[0],shop=trips[k],site=shop?shop[0]:k
 return shop?[offers(site,u[1]==='1'?6:8),offers('M',u[1]==='1'?6:8)].flat().concat('film'):
 u==='C0'?['film','crystal','paper','boots','spool']:u==='D0'?['power','wire','parts']:u==='M'?['sole','rubber','salt','kelp']:
 [...new Set([...offers(site,u.length===1?0:[2,5,9][+u[1]]),...(u.length===1?['film']:[])])]
}
export function operations(s,{menu,pane,say,save,align,sound,success,clear,album,refresh}){
 function loot(key,items,note){
  if(s.gathered.includes(key)){say(note||'이곳의 물품을 이미 챙겼습니다.');save();return}
  const ids=[...new Set(items)]
  s.surveyed15??=[]
  if(!s.surveyed15.includes(key))s.surveyed15.push(key)
  if(s.foundAt&&sites[s.area])for(let id of ids)s.foundAt[id]=s.area
  menu('supply',pane('남은 공간 '+(limit(s)-Object.keys(s.bag).length)+'칸　 /　 필름 '+s.films+'장','한 가지 챙기기','<p>'+(note||'사용하지 않은 물품은 나중에 돌아와서 고를 수 있습니다.')+'</p>'+ids.map(id=>btn('take:'+key+':'+id,info(id),goods[id][2])).join('')+btn('close','나중에')))
 }
 function complete(c,r){
  if(transmit(s,c)){
   album('memory'+r.trip)
   if(!acquire(s,trips[c][5]))s.unclaimed=c
   success();save()
  }else if(s.unclaimed===c&&acquire(s,trips[c][5])){s.unclaimed=null;save()}
  return s.unclaimed===c?'가방이 가득 찼습니다. 중앙 등불에 보상을 맡겼습니다.':goods[trips[c][5]][0]+' · 뒤쪽 표지에서 귀환'
 }
 function enter(u){
  const parent=s.room
  s.room={trip:-1,unit:u,parent,x:0,z:3.26,origin:s.yaw}
  s.yaw=s.facing=0;s.pitch=-.13;clear();sound(130,.3,.2)
  say(interiors[u][0]+'　·　'+buildingHint(s));save()
 }
 function outside(){
  let r=s.room
  s.room=r.parent||null;s.yaw=s.facing=r.origin;s.pitch=-.1;clear();s.trail=[]
  if(!s.room){s.z=terminal(s.area).z+1.1;say(sites[s.area][4]+'에 돌아왔습니다.')}
  else say(s.room.field?town(s.room.field):interiors[s.room.unit][0])
  save()
 }
 return (code,id,value)=>{
  let r=s.room,u=r?.unit,c=r?.field
  switch(code){
   case 'take':
    if(s.gathered.includes(id))return
    if(!acquire(s,value)){menu('play');say('공간 또는 필름이 가득 찼습니다. 가방을 정리하고 다시 오세요.');return}
    s.gathered.push(id);if(id.startsWith('box'))s.loot.push(id[3])
    menu('play');say(goods[value][0]+' 획득　·　'+goods[value][2]);sound(500);save();break
   case 'craft':case 'drop':case 'skill':case 'quick':{
    const ok=code==='craft'?craft(s,+id):code==='skill'?learn(s,id):code==='drop'?consume(s,id):!!(s.quick=id)
    if(ok){refresh();sound(480);save()}else{menu('play');say('재료와 가방의 빈칸, 필름 한도를 확인하세요.')}break}
   case 'useItem':menu('play');say(useItem(s,id));save();break
   case 'box':loot('box'+id,boxContents(id));break
   case 'loot':loot('desk'+u,choices(u));break
   case 'develop':{
    if(s.exitPath!=='dark'||s.area!=='D'||r||s.hiddenWalk||!passageOpen(s)||s.closed==='DF'||!consume(s,'paper'))return
    const parent={unit:'D',trip:-1,origin:s.yaw,x:0,z:3}
    s.room={unit:'D0',trip:-1,secret:true,parent,x:2,z:3.32,origin:0}
    s.crouch=false;s.yaw=s.facing=0;s.pitch=-.12;s.lamp=false;s.noise=0
    sound(330);say('인화지에 남은 화살표 · 주방 뒤 비상문으로 이동하세요.',5);save();break}
   case 'walkExit':
    if(!r?.secret||r.z>=-2.27)return
    s.room=null;Object.assign(s,{x:126.4,z:1.64,y:0,area:'DF',hiddenWalk:true,trail:[],lamp:false,noise:0})
    s.yaw=s.facing=Math.PI/2;s.pitch=-.1;s.buff.hush=Math.max(s.buff.hush||0,s.tick+1450)
    clear();sound(290);say('그늘진 잔교 · 조명을 끄고 걸으세요. 끝의 등불부터 달리세요.',6);save();break
   case 'shortcut':{
    if(useShortcut(s)){clear();sound(345);say('통로 통과 · '+interiors[s.room.unit][0],3.5);save()}
    else say('가운데 가방을 먼저 조사하세요. 항구 열쇠가 있으면 즉시 열립니다.',4)
    break}
   case 'shutter':{
    const msg=toggleGate(s);if(msg){say(msg,3);sound(113,.41,.16);save()}
    break}
   case 'terminal':
    if(!explore(s,id))return
    clear();sound(285,.7,.12);say(town(id)+' · '+taskHint(s,id)+' / 좌우 건물의 부품으로도 복구 가능',6);save();break
   case 'returnPort':case 'up':outside();break
   case 'guide':align();say(buildingHint(s)+'　·　뒤쪽 표지에서 귀환');break
   case 'land':if(ready(s,'J'))say('건너편 승강장 도착 · 기력 회복 · '+complete('J',r),6);break
   case 'task':{
    const message=solve(s,id)
    if(!message)return
    sound(c==='L'?256+id*83:490,.36,.16)
    if(!ready(s,c)){say(message,4);save();return}
    say(message+' · '+complete(c,r),6);break}
   case 'signal':
    if(required(s,c).length&&!ready(s,c)){align();say(taskHint(s,c)+' 또는 양쪽 건물의 부품 확보');return}
    say(trips[c][4]+'　·　'+complete(c,r),6);break
   case 'stairs':menu('stairs',pane('실내 이동',interiors[u][0],[0,1,2].map(i=>btn('floor:'+u+i,interiors[u+i][0],['별실','2층','옥상'][i])).join('')+btn('close','돌아가기')));break
   case 'floor':case 'visit':menu('play')
    if(id==='B2'&&!s.gear.includes('key')){say('여인숙 1층 탁자에서 열쇠를 찾으세요.');return}
    enter(id);break
   case 'search':{
    const outside=!!r.parent.field
    if(!s.visits.includes(u)){s.visits.push(u);earn(s,15);success();save()}
    loot('desk'+u,choices(u),detours[u]?detours[u].clue+' · 안쪽 연결 통로가 열립니다.':outside?interiors[u][1]+' 확보　·　부품 '+(2-required(s,u[0]).length)+'/2':'');break}
   case 'passage':
    if(!(s.passage||s.grid||s.gear.includes('dockkey')||s.gear.includes('pass')||consume(s,'power'))){say('예비 전원이나 항만 출입증을 찾으세요. 은호도 도와줄 수 있습니다.');return}
    s.passage=true;s.room=null;Object.assign(s,center('D'));s.x-=7;s.z+=4;s.trail=[];s.yaw=s.facing=0
    if(!s.doors.includes('D'))s.doors.push('D')
    clear();say('종포 샛길을 열었습니다.');save();break
   case 'broadcast':
    if(consume(s,'power')){s.early=true;success();say('잔교 조기 개방 안내 방송　·　출발 2분 뒤부터 잔교에 진입할 수 있습니다.');save()}break
  }
 }
}
function preview(s,id){
 const [,,,key,n]=goods[id]
 if(!n)return ''
 if(['hp','energy'].includes(key))return '+'+Math.min((key==='hp'&&s.skills.life?115:100)-s[key],Math.ceil(n*(s.skills.care?1.3:1)))
 return (id==='sole'?'방수 '+(left(s,'dry')+n)+'초 · ':'')+left(s,key)+'초 → '+(left(s,key)+n)+'초'
}
function ledger(s){
 const show=s.gear.includes('piece')
 return '<details class="links"><summary>연결 통로　'+(s.links?.length||0)+' / 7</summary><p>외곽의 청록색 표지 또는 고소동 카페 옥상에서 문을 찾으세요. 가방 조사 1.5초 또는 항구 열쇠로 즉시 개방 · 지도 조각으로 출구 확인</p>'+Object.entries(detours).map(([id,p])=>{
 const yes=s.links?.includes(id),seen=show||yes||s.visits.includes(id)
 return '<p>'+(yes?'✓ ':'○ ')+(id==='C3'?'고소동 옥상':town(id[0]))+' · '+p.sign+(seen?' → '+interiors[p.exit][0]:'')+'</p>'}).join('')+'</details>'
}
