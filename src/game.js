import {sites,center,targets,roads,ids,dist,angle,delta,clamp,goal,approach,routeTo,move,ai,echoTick,rescue,echo,arrival,fresh,actionTicks,resolve,pierOpen,clock,surface,sight,blocked,around} from './rules.js'
import {$,pane,button,menu,help,settingsPanel,bindings,creditPanel,mapPanel,endPane,people,keyLabels,displayKeys} from './panels.js'
import {init} from './view.js'
import * as audio from './sound.js'
const prefix='ys2050.v3.',touch=matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>0
if(touch)document.body.classList.add('touch')
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(prefix+k))??d}catch{return d}}
let storage=true
function save(k,v){try{localStorage.setItem(prefix+k,JSON.stringify(v))}catch{if(storage)say('저장 공간을 사용할 수 없어 이번 판만 기억합니다.',6);storage=false}}
let s=fresh(),safe=null,loading=true,view,ui={mode:'home',photo:false,zoom:false,reduced:false},held={},drag=null,stick={x:0,z:0},binding='',runLock=false
let opts=Object.assign({mute:false,reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,sens:1,quality:'auto',guidance:true,read:false,voice:false,keys:{}},get('prefs',{})),record=get('best',{wins:0,max:0})
let active='A',speed=0,last=0,acc=0,backStack=[],danger={near:99,alert:0},prompt='',action=null,talk=0,captionTime=0,caption='',flash=0,hint=0,checkpointCountdown=0,footTime=0,nextMoan=0,wrong='',lastSave=0
const archive=Object.fromEntries(ids.map(k=>{
 const img=new Image();img.src=window.files?.[k]||'assets/'+k+'.webp'
 return [k,img]
}))
const layer=$('layer'),hud=$('hud'),photo=$('photo'),viewEl=$('world'),snap=()=>JSON.parse(JSON.stringify(s)),gtime=()=>s.tick/30
const key=c=>held[c]||0
function text(k,v){if($(k).textContent!==v)$(k).textContent=v}
function say(line,seconds=3.9,read=false){
 caption=line;captionTime=seconds
 if(read)audio.voiceover(line)
}
function clearKeys(){held={};stick={x:0,z:0};drag=null;runLock=false;$('stick').firstElementChild.style.transform=''}
function walking(){return ui.mode==='play'}
function timed(){return ['play','act','map','inspect','choose','pass'].includes(ui.mode)&&!(opts.read&&ui.zoom)}
function valid(v){return v?.version===3&&v.tick>=0&&v.tick<18000&&!v.finish&&!v.contact&&Array.isArray(v.enemies)&&surface(v.x,v.z)}
function previous(){let slot=get('slot',null);return valid(slot?.current)?slot:null}
function checkpoint(){
 if(!s.started||s.finish)return
 safe=snap();safe.trail=safe.trail.slice(0,36);save('slot',{safe,current:safe});checkpointCountdown=0
}
function suspend(){
 if(s.started&&!s.finish)save('slot',{safe,current:snap()})
}
function photoSet(show){
 ui.photo=!!show;ui.zoom=false
 photo.hidden=!show;photo.classList.remove('expanded')
 if(!show)return
 captionTime=0
 let k=s.area.length===1?s.area:goal(s)
 const frame=archive[k]
 if(frame.complete&&!frame.naturalWidth)frame.src=window.files?.[k]||'assets/'+k+'.webp'
 if(!s.history.includes(k))s.history.push(k)
 photo.innerHTML='<p>'+sites[k][4]+'　·　'+(s.seen.includes(k)?sites[k][5]:'기록 사진')+'</p>'+button('photo','접기')+button('zoom','확대')
 frame.alt=sites[k][4]+' 기록'
 frame.onerror=()=>{frame.alt='사진을 불러오지 못했습니다. 다시 열어 주세요.'}
 photo.prepend(frame)
 audio.note(0,.24,.13,0,2700)
}
function menuOpen(mode,html){
 ui.mode=mode
 if(mode!=='play'){clearKeys();photoSet(false)}
 layer.hidden=mode==='play';hud.hidden=!['play'].includes(mode)
 layer.className=mode==='map'?'mapView':mode;layer.innerHTML=html||''
 if(!timed()&&mode!=='talk'&&mode!=='end')audio.stop()
 if(walking()){audio.volume(1);hint=0;prompt='';$('cue').innerHTML=''}
 if(mode==='play'){document.querySelectorAll('#tools kbd').forEach((e,i)=>e.textContent=displayKeys(opts,i===0?'KeyQ':'KeyM'))}
 if(!layer.hidden&&mode!=='home')layer.querySelector('button')?.focus({preventScroll:true})
}
function home(){backStack=[];active='A';s=fresh();ui.photo=false;action=null;menuOpen('home',menu(previous()));speed=0}
function pause(){
 if(ui.mode==='end'||ui.mode==='home')return
 suspend();action=null;backStack=[]
 menuOpen('pause',pane('항구 기록　 /　 '+clock(s.tick),'일시 정지','<p>'+sites[goal(s)][4]+' 방면　·　동행 '+s.team.length+'명</p>'+button('resume','계속하기','ESC','primary')+button('help','플레이 방법')+button('settings','환경 설정')+(safe?button('retry','안전 지점부터','기록 '+clock(safe.tick)):'')+button('home','제목 화면으로',s.started&&storage?'진행 저장':'연습 종료')))
}
function start(slot=null){
 $('lens').style.boxShadow=''
 audio.sound(opts);clearKeys()
 s=slot?JSON.parse(JSON.stringify(slot.current)):fresh()
 safe=slot&&valid(slot.safe)?slot.safe:null
 if(!slot)save('slot',null)
 speed=0;action=null;hint=0;danger={near:99,alert:0};flash=0;lastSave=s.tick;nextMoan=0;checkpointCountdown=0
 active=s.area.length===1?s.area:goal(s)
 menuOpen('play');say(s.started?'기록을 불러왔습니다. '+sites[goal(s)][4]+' 쪽으로 가세요.':'윤슬　“사진이랑 지금 풍경이 달라. 저 등불부터 살펴보자.”',6,true)
 if(!slot)audio.horn()
}
function back(){
 if(binding){binding='';menuOpen('rebind',bindings(opts));return}
 let m=backStack.pop()||'home'
 if(m==='home')home();else if(m==='pause')pause();else if(m==='settings')menuOpen(m,settingsPanel(opts));else menuOpen('play')
}
const questions={
 A:['거북선 앞에서 물에 비치지 않는 것은?',['등불','나무 기둥','밧줄'],0],
 B:['진남관에서 그림자가 사라진 것은?',['지붕','세 번째 기둥','현판'],1],
 C:['벽화에서 혼자 거꾸로 날아가는 것은?',['갈매기','잠자리','나비'],2],
 D:['물결을 거슬러 빛나는 것은?',['흰 조명','붉은 간판','가로수'],0],
 E:['등대가 비친 곳은?',['지붕','작은 창','외벽'],1]
}
function canUse(k){
 let f=approach(s,k)
 return f.visible&&f.d<=2.25&&f.aim
}
function interact(){
 if(!walking())return
 if(ui.zoom){cmd('zoom');return}
 let k=s.area.length===1?s.area:null
 if(k&&canUse(k)){
  active=k
  if(k==='F'){
   if(s.team.length<2){say('두 명과 함께 와야 합니다. 지도를 열어 동행할 사람을 찾으세요.');return}
   begin('board');return
  }
  if(s.team.includes(k)||k==='C'&&s.seen.includes('C')){say(sites[k][6]);return}
  if(!s.history.includes(k)){photoSet(true);say('주변 풍경을 기억하고 다시 조사하세요.');return}
  if(!s.seen.includes(k)){wrong='';inspect();return}
  if(k==='A'&&!s.started){leave();return}
  if(k==='A'){say('출항은 20시 50분, 합류할 사람은 지도에서 찾을 수 있습니다.');return}
  choose();return
 }
 if(doorNear()){door();return}
 if(k&&approach(s,k).d<3.3){faceTarget(targets[k]);say('조사할 물건을 바라보고 조금 더 가까이 가세요.',2)}
 else align()
}
function inspect(){
 let [q,options]=questions[active]
 menuOpen('inspect',pane(sites[active][4]+'　 /　 사진 대조',q,'<p>'+ (wrong||'사진을 꺼내기 전의 풍경을 떠올려 보자.')+'</p>'+options.map((x,i)=>button('guess:'+i,x,String(i+1))).join('')+button('close','다시 살피기','ESC')))
}
function leave(){
 menuOpen('choose',pane('광장 연습 완료　 /　 20:40','열 분 뒤에 배가 떠난다','<p>세 사람 중 둘 이상을 찾아 하멜등대에서 탑승하세요. 탑승은 8초가 걸립니다. 지도에서 첫 목적지를 바꿀 수 있습니다.</p><p>몸을 낮추면 좀비가 발소리를 듣기 어렵습니다. 발각되면 달려서 거리를 벌리세요.</p>'+button('depart','출발하기','10분 시작','primary')+button('close','조금 더 둘러보기')))
}
function choose(){
 let k=active
 menuOpen('choose',pane(sites[k][4]+'　 /　 '+sites[k][8],people[k]+'과 동행','<p>“'+sites[k][9]+'”</p>'+button('quiet','조용히 합류','24초 · 메아리 없음','primary')+button('radio','방송으로 부르기','8초 · '+sites[echo[k]][4]+'에 메아리')+'<p>방송이 끝나고 45초 뒤에 해당 구역으로 좀비가 모입니다. 집결은 20초간 이어집니다.</p><p id="desttime"></p>'+button('close','물러서기','ESC')))
}
function begin(type){
 if(danger.alert&&danger.near<10){menuOpen('play');say('먼저 추격에서 벗어나세요.');return}
 action={type,elapsed:0,need:actionTicks(type)}
 menuOpen('act','<div id="line"><b id="actionClock"></b><h3>'+(type==='board'?'배에 올라타는 중':people[active]+(type==='quiet'?'에게 손을 내미는 중':'의 이름을 방송하는 중'))+'</h3><progress value="0" max="'+action.need+'"></progress>'+button('cancelAct','중단하기　 ESC')+'</div>')
}
function greet(k){
 talk=4.9
 menuOpen('talk','<div id="line"><b>'+people[k]+'　 /　 '+s.team.length+'명 합류</b><h3>“'+sites[k][10]+'”</h3>'+button('skip','계속 걷기　 ↵')+'</div>')
 audio.success();audio.voiceover(sites[k][10])
}
function doorNear(){
 if(s.area.length!==1||!'DEF'.includes(s.area)||(!s.shortcut&&!s.doors.includes(s.area)))return false
 let p=center(s.area);return dist(s,{x:p.x-7,z:p.z+4})<2.5
}
function door(){
 let k=s.area
 menuOpen('pass',pane('벽화골목의 기억','샛길로 이동','<p>가까운 통로를 따라 '+sites[k][4]+'의 조사 지점으로 향합니다. '+(s.doors.includes(k)?'이미 열어 둔 문입니다.':'통과하면 우회 기회 1회를 사용합니다.')+'</p>'+button('openDoor','통과하기','','primary')+button('close','돌아가기')))
}
function end(result){
 if(s.finish)return
 s.finish=result;action=null;speed=0;clearKeys()
 if(result==='escape'){
 record.wins++;record.max=Math.max(record.max,s.team.length);save('best',record);save('slot',null)
 audio.horn();audio.success()
 }else{if(safe)save('slot',{safe,current:safe});audio.danger()}
 menuOpen('end',endPane(s))
 audio.voiceover($('finaltext').textContent)
}
function faceTarget(p){s.yaw=angle(p.x-s.x,p.z-s.z);s.pitch=-.078;s.facing=s.yaw}
function waypoint(){return around(s,baseWaypoint())}
function baseWaypoint(){
 let dest=goal(s),path=routeTo(s,dest)
 if(s.area==='A'&&dest!=='A'&&s.z> -11&&Math.abs(s.x)<9.5&&dest!=='D'&&routeTo(s,dest)[1]!=='D'){
 let side=routeTo(s,dest)[1]==='B'?-1:1
 if(s.z> -1.39)return {x:side*10.3,z:-.43,y:0}
 return {x:side*10.3,z:-12,y:0}
 }
 if(s.area===dest)return targets[dest]
 if(s.area.length===2){
 let r=roads.find(r=>r.id===s.area),l=r.project(s.x,s.z).t,dir=path[0]===r.a?-1:1
 let stop=dir<0?r.ra:r.L-r.rb
 if(Math.abs(stop-l)<9)return center(path[0])
 return r.point(l+dir*Math.min(16,Math.abs(stop-l)))
 }
 let r=roads.find(r=>r.id.includes(s.area)&&r.id.includes(path[1]))
 if(!r)return targets[dest]
 return r.point(r.a===s.area?r.ra+4:r.L-r.rb-4)
}
function align(){
 let p=waypoint();faceTarget(p)
 if(!sight(s,p))say('앞이 막히면 건물 옆으로 돌아가세요.',2.7)
}
function pickPin(k){
 if(!s.started&&k!=='A'&&k!==null){menuOpen('play');say('광장에서 출발한 후 목적지를 정할 수 있습니다.');return}
 s.pin=k;menuOpen('play');align();say(sites[goal(s)][4]+' 방면을 안내합니다.',2.3)
}
function cmd(c){
 if(loading)return
 if(c==='new')start()
 if(c==='newAsk'){menuOpen('ask',pane('새 게임','지금 기록을 비울까요?','<p>이전 판을 이어 할 수 없게 됩니다. 탈출 기록은 보존됩니다.</p>'+button('new','처음부터 시작','','primary')+button('home','돌아가기')));return}
 if(c==='continue')start(previous())
 if(c==='retry'&&safe)start({current:safe,safe})
 if(c==='home')home()
 if(c==='pause')pause()
 if(c==='resume'||c==='close'||c==='skip'){menuOpen('play');if(c==='skip'){say(s.team.length>=2?'등대로 가거나 지도를 열어 남은 사람을 찾으세요.':'지도에서 다음 목적지를 정하세요.',3);align()}}
 if(c==='back')back()
 if(['help','credits','settings','rebind'].includes(c)){
  backStack.push(ui.mode);menuOpen(c,c==='help'?help(opts):c==='settings'?settingsPanel(opts):c==='credits'?creditPanel(record):bindings(opts))
 }
 if(c.startsWith('bind:')){binding=c.slice(5);text('keyNote','사용할 영문 키를 누르세요. Esc로 취소합니다.');$('keyNote').scrollIntoView({block:'nearest'})}
 if(c==='clearKeys'){binding='';opts.keys={};save('prefs',opts);menuOpen('rebind',bindings(opts))}
 if(c==='cancelAct'){action=null;menuOpen('play');say('중단했습니다. 다시 시작하면 처음부터 진행합니다.')}
 if(c==='depart'){
 s.started=true;s.pin=null;menuOpen('play');align();checkpoint();audio.horn();say('항구 방송　“해진, 은호, 소라. 마지막 배는 20시 50분입니다.”',5,true)
 }
 if(c.startsWith('guess:')){
 let k=active
 if(+c.slice(-1)!==questions[k][2]){wrong='다시 살펴보자. 단서는 '+sites[k][5]+'.';inspect();return}
 if(!s.seen.includes(k))s.seen.push(k)
 audio.note(420);audio.note(635,.7,.064,.16)
 if(k==='A')leave()
 else if(k==='C'){s.shortcut=true;if(s.pin==='C')s.pin=null;menuOpen('play');checkpoint();say('샛길을 찾았습니다. 종포·전시관·등대의 우회문 중 한 곳을 열 수 있습니다.',6)}
 else choose()
 }
 if(c==='quiet'||c==='radio')begin(c)
 if(c==='openDoor'&&doorNear()){
 if(!s.doors.includes(s.area)){s.shortcut=false;s.doors.push(s.area)}
 let p=targets[s.area];s.x=p.x;s.z=p.z+1.54;faceTarget(p);s.trail=[];menuOpen('play');say('샛길을 통과했습니다.')
 }
 if(c==='map'){if(walking())menuOpen('map',mapPanel(s));else if(ui.mode==='map')menuOpen('play')}
 if(c==='auto')pickPin(null)
 if(c.startsWith('pin:'))pickPin(c.slice(-1))
 if(!walking())return
 if(c==='photo')photoSet(!ui.photo)
 if(c==='zoom'&&ui.photo){ui.zoom=!ui.zoom;photo.classList.toggle('expanded',ui.zoom);photo.querySelector('[data-action=zoom]').textContent=ui.zoom?'축소':'확대'}
 if(c==='interact')interact()
 if(c==='low'){s.crouch=!s.crouch;runLock=false}
 if(c==='light')s.lamp=!s.lamp
 if(c==='align')align()
}



function gameEvent(type,x){
 if(type==='warn'){say(sites[x][4]+'에 5초 뒤 목소리가 울립니다.');audio.danger()}
 if(type==='echo'){say('메아리　·　'+sites[x][4]+'에 좀비가 모입니다.');audio.horn()}
 if(type==='chase'){say('뒤를 돌아보지 말고 달리세요.',2.4);audio.danger()}
 if(type==='reach'){flash=.8;audio.danger()}
}
function tick(){
 if(!timed())return
 let lateral=key('KeyD')-key('KeyA')+stick.x,fw=key('KeyW')-key('KeyS')-stick.z
 let size=Math.hypot(lateral,fw),shift=opts.toggle?runLock:(key('ShiftLeft')||key('ShiftRight'))
 if(walking()){
  s.yaw+=(key('ArrowRight')-key('ArrowLeft'))*opts.sens*.061
  s.pitch=clamp(s.pitch+(key('ArrowUp')-key('ArrowDown'))*.042*(opts.invert?-1:1),-.61,.61)
  if(size>.11){
   let run=shift||Math.hypot(stick.x,stick.z)>.84,v=(s.crouch?1.05:run?4.3:2.25)*Math.min(1,size*1.35)
   let a=s.yaw+Math.atan2(lateral,fw),x=s.x,z=s.z,old=s.area
   s.facing+=clamp(delta(a,s.facing),-.21,.21)
   let gate=move(s,Math.sin(a)*v/30,-Math.cos(a)*v/30,gtime())
   if(!s.started&&s.area!=='A'){s.x=x;s.z=z;s.area='A';s.y=0;say('광장 등불에서 사진을 대조한 뒤 출발하세요.',2)}
   if(gate)say(gtime()<240?'잔교가 잠겨 있습니다. 20:44에 열립니다.':'잔교가 닫혔습니다. 전시관 쪽으로 돌아가세요.',2)
   speed=Math.hypot(s.x-x,s.z-z)*30
   if(speed>0){
    if(!s.trail.length||dist(s,s.trail[0])>=.16){s.trail.unshift({x:s.x,z:s.z,y:s.y});s.trail.length=Math.min(56,s.trail.length)}
    if(footTime<=0){audio.note(0,.213,s.crouch?.062:.145,0,450+speed*91);audio.note(100,.12,s.crouch?.015:.041,0,41);footTime=s.crouch?.62:run?.304:.43}
   }
   if(old!==s.area){
    hint=0;photoSet(false)
    if(s.area.length===1){
     if(s.started){checkpointCountdown=90;say(sites[s.area][4]+'에 도착했습니다.',2.5)}
    }else if(s.team.length&&!s.spoken.includes(s.area)){
     s.spoken.push(s.area);let k=s.team.at(-1)
     let line=s.team.includes('B')&&s.team.includes('D')?'해진　“은호 씨, 이 녹음 날짜가 내일이에요.”':people[k]+'　“'+sites[k][10]+'”'
     say(line,4,true)
    }
   }
  }else speed=Math.max(0,speed-.48)
  if(s.area.length===1&&dist(s,targets[s.area])<10)hint+=1/30
 }else speed=0
 footTime-=1/30
 if(!s.started)return
 s.tick++
 echoTick(s,gameEvent)
 danger=ai(s,speed,gameEvent)
 if(danger.near<13&&s.tick>=nextMoan){
  let e=danger.which,pan=Math.sin(angle(e.x-s.x,e.z-s.z)-s.yaw)
  audio.note(123,.74,.062,0,63,pan);audio.note(0,.39,.147,.04,620,pan)
  nextMoan=s.tick+75
 }
 if(danger.alert&&danger.near<10&&!walking()&&ui.mode!=='map'){action=null;menuOpen('play');say('추격을 피한 후 다시 시도하세요.',2.5)}
 let complete=null
 if(ui.mode==='act'&&action){
  action.elapsed++
  if(action.elapsed>=action.need){
   complete=action.type;action=null
   if(complete!=='board'){
    arrival(s,active,complete==='radio');checkpoint();greet(active)
   }
  }
 }
 let outcome=resolve(s,complete)
 if(outcome){end(outcome);return}
 if(checkpointCountdown>0&&s.area.length===1&&danger.near>9&&walking()&&--checkpointCountdown===0)checkpoint()
 if(walking()&&s.tick-lastSave>=360){lastSave=s.tick;suspend()}
}
function hudUpdate(){
 let k=s.area,at=k.length===1?k:null,target=goal(s),go=waypoint()
 if(ui.mode==='map'){
 textMap();return
 }
 if(ui.mode==='act'&&action){
 text('actionClock',clock(s.tick)+'　·　'+Math.ceil((action.need-action.elapsed)/30)+'초 남음')
 layer.querySelector('progress').value=action.elapsed;return
 }
 if(ui.mode==='choose'&&$('desttime'))text('desttime',clock(s.tick)+'　 /　 지금 방송하면 '+clock(s.tick+53*30)+'부터 집결')
 if(!walking())return
 text('chapter',s.started?'여수 구항　 /　 '+(at?'구역 '+at:'연결로'):'출발 전　 /　 연습')
 text('area',at?sites[k][4]:sites[k[0]][4]+' – '+sites[k[1]][4])
 let close=at&&approach(s,k),usable=at&&canUse(k),needed=at&&!s.team.includes(k)&&!s.seen.includes(k)
 let purpose=!s.started?'거북선 앞 등불에서 기록 사진 대조':(s.team.length>=2?'등대에서 탑승 또는 한 명 더 구조':people[target]?people[target]+' 찾기　·　'+sites[target][4]:'두 사람과 함께 등대로 이동')
 if(at&&needed&&close.d<12&&s.started)purpose=hint>=12?sites[k][5]:k==='F'?'승선대로 이동':'기록 사진과 현장 비교'
 text('mission',purpose)
 text('clock',clock(s.tick))
 text('remaining',s.started?'출항까지 '+Math.ceil((18000-s.tick)/30)+'초':'출항 20:50')
 let html=Object.keys(people).map(k=>s.team.includes(k)?'<b>✓ '+people[k]+'</b>':'<span>· '+people[k]+'</span>').join('')
 if($('names').innerHTML!==html)$('names').innerHTML=html
 let e=s.echoes[0]
 text('echo',e?'　'+sites[e.room][4]+(e.born?' 집결 중 ':' 메아리까지 ')+Math.ceil(((e.born?e.end:e.start)-s.tick)/30)+'초　':'')
 let rel=delta(angle(go.x-s.x,go.z-s.z),s.yaw)
 let dest=goal(s)
 if(opts.guidance){
 let nav=$('direction');if(!nav.firstElementChild)nav.innerHTML='<i></i><span></span>'
 nav.firstElementChild.style.transform='rotate('+rel+'rad)'
 nav.lastElementChild.textContent=sites[dest][4]+'　'+Math.round(dist(s,targets[dest]))+' m'
 }
 $('direction').hidden=!opts.guidance||!!(at===dest&&close.d<3.2)
 let mark=$('mark');mark.hidden=true
 if(opts.guidance&&at){
 let nearbyDoor='DEF'.includes(k)&&(s.shortcut||s.doors.includes(k))&&dist(s,{x:sites[k][0]-7,z:sites[k][1]+4})<5
 let p=nearbyDoor?{x:sites[k][0]-7,y:sites[k][2],z:sites[k][1]+4}:targets[k]
 let o=view.project(p.x,p.y+1.87,p.z)
 if(o.inside&&(nearbyDoor||needed||k==='F'||rescue.includes(k)&&!s.team.includes(k)||!s.started)&&sight(s,p)){
  mark.hidden=false;mark.style.left=o.left+'%';mark.style.top=o.top+'%';mark.className=usable?'ready':''
  text('mark',nearbyDoor?'샛길':(k==='F'?'승선대':hint>=25?sites[k][5]:sites[k][7]||'조사')+'　'+Math.ceil(dist(s,p))+' m')
 }}
 let label='',code='interact',hk='KeyE'
 if(doorNear())label='샛길로 이동'
 else if(usable){
 if(k==='F')label=s.team.length>=2?'탑승하기 · 8초':'탑승 조건 확인'
 else if(!s.started&&s.seen.includes('A'))label='출발하기'
 else if(!s.history.includes(k)){label='기록 사진 꺼내기';code='photo';hk='KeyQ'}
 else if(!s.seen.includes(k))label='현장 조사'
 else if(rescue.includes(k)&&!s.team.includes(k))label=people[k]+'과 합류'
 }else if(close&&close.d<2.6&&!close.aim&&(needed||!s.started||k==='F'||rescue.includes(k)&&!s.team.includes(k))){label='대상 바라보기';code='look';hk='KeyE'}
 else if(!s.started&&!ui.photo){label='등불까지 앞으로 이동';code='walkGuide';hk='KeyW'}
 let cue=$('cue')
 let tag=label+code+ui.photo
 if(tag!==prompt){
 prompt=tag;cue.innerHTML=label?button(code,(touch?'':'<kbd>'+displayKeys(opts,hk)+'</kbd>　')+label):''
 }
 text('caption',captionTime>0?caption:'')
 let threat=''
 if(danger.which&&danger.near<12){
 let a=delta(angle(danger.which.x-s.x,danger.which.z-s.z),s.yaw)
 let region=Math.abs(a)>2.36?'뒤':Math.abs(a)<.7?'앞':a<0?'왼쪽':'오른쪽'
 threat=region+'　·　'+(danger.which.reach?'지금 달리세요':danger.alert?'추격 중':danger.which.suspicion?'기척을 들었다':'젖은 발소리')
 }
 text('threat',threat)
 text('posture',(s.crouch?'웅크리기':speed>3?'달리는 중':'')+(s.lamp?'　조명 켬':'')+(s.shortcut?'　샛길 1회':''))
 text('keys',['W','A','S','D'].map(k=>displayKeys(opts,'Key'+k)).join('')+' 이동　 Shift 달리기　 '+displayKeys(opts,'KeyC')+' 자세　 '+displayKeys(opts,'KeyF')+' 방향　 '+displayKeys(opts,'KeyL')+' 조명')
 $('lens').style.boxShadow=flash>0?'inset 0 0 14vw #8e2019d9':''
}
function textMap(){
 let on=pierOpen(gtime())
 text('tide','잔교 '+(on?'통행 가능':gtime()<240?'20:44 개방':'통행 종료')+'　·　'+clock(s.tick)+(danger.alert?'　·　추격 중!':'')+(s.echoes.length?'　·　'+sites[s.echoes[0].room][4]+' 메아리':''))
}
function cancel(){
 let m=ui.mode
 if(walking()){if(ui.photo)photoSet(false);else pause()}
 else if(m==='pause')cmd('resume')
 else if(m==='talk')cmd('skip')
 else if(m==='act')cmd('cancelAct')
 else if(['choose','inspect','map','pass'].includes(m))cmd('close')
 else if(!['home','end'].includes(m))back()
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-action],[data-pin]')
 if(!b||loading)return
 if(b.dataset.pin){pickPin(b.dataset.pin);return}
 let c=b.dataset.action
 if(c==='look'){faceTarget(targets[s.area]);return}
 if(c==='walkGuide'){align();say(touch?'왼쪽 원을 위로 밀어 등불에 다가가세요.':'앞으로 이동하려면 '+displayKeys(opts,'KeyW')+' 키를 누르세요.');return}
 cmd(c)
})
document.addEventListener('input',e=>{
 let k=e.target.dataset.setting
 if(!k)return
 opts[k]=e.target.type==='checkbox'?e.target.checked:k==='sens'?+e.target.value:e.target.value
 save('prefs',opts);if(opts.mute)audio.stop()
})
function remapped(c){
 for(let k in keyLabels)if((opts.keys[k]||k)===c)return k
 return c in keyLabels?'':c
}
addEventListener('keydown',e=>{
 if(loading||e.ctrlKey||e.metaKey||e.altKey)return
 if(e.code==='Escape'){if(!e.repeat)cancel();e.preventDefault();return}
 if(binding){
  if(!/^Key[A-Z]$/.test(e.code))return
  let used=Object.keys(keyLabels).find(k=>(opts.keys[k]||k)===e.code)
  if(used)opts.keys[used]=opts.keys[binding]||binding
  opts.keys[binding]=e.code;binding='';save('prefs',opts);menuOpen('rebind',bindings(opts));return
 }
 let c=remapped(e.code);if(!c||e.repeat)return
 if(c==='KeyP'){if(ui.mode==='pause')cmd('resume');else if(timed())pause();return}
 if(c==='KeyM'&&(walking()||ui.mode==='map')){cmd('map');return}
 if(['inspect','choose','pass','pause','help','settings','home','end','ask'].includes(ui.mode)&&['ArrowUp','ArrowDown'].includes(c)&&e.target.tagName!=='INPUT'&&e.target.tagName!=='SELECT'){
  let buttons=[...layer.querySelectorAll('button:not(:disabled)')],i=buttons.indexOf(document.activeElement)
  buttons[(i<0?0:(i+(c==='ArrowDown'?1:-1)+buttons.length)%buttons.length)]?.focus()
  e.preventDefault();return
 }
 if(ui.mode==='inspect'&&/^Digit[123]$/.test(c)){cmd('guess:'+(Number(c.slice(-1))-1));return}
 if(ui.mode==='act'&&['KeyA','KeyW','KeyS','KeyD'].includes(c)){cmd('cancelAct');return}
 if(!walking())return
 held[c]=1
 if(c==='ShiftLeft'||c==='ShiftRight')runLock=!runLock
 if(['KeyE','KeyC','KeyQ','KeyL','KeyF','Equal','Minus'].includes(c)){
 e.preventDefault()
 cmd(({KeyE:'interact',KeyC:'low',KeyQ:'photo',KeyF:'align',KeyL:'light',Equal:ui.zoom?'':'zoom',Minus:ui.zoom?'zoom':''})[c])
 }
})
addEventListener('keyup',e=>{held[remapped(e.code)]=0})
addEventListener('blur',()=>{clearKeys();if(timed()||ui.mode==='talk')pause()})
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(timed()||ui.mode==='talk')pause();audio.stop()}last=0})
addEventListener('pagehide',suspend)
viewEl.onpointerdown=e=>{if(!walking()||drag)return;viewEl.setPointerCapture(e.pointerId);drag=e}
viewEl.onpointermove=e=>{
 if(e.pointerId===drag?.pointerId){
 let mx=e.clientX-drag.clientX,my=e.clientY-drag.clientY
 let rate=(touch?.0064:.0047)*opts.sens
 s.yaw+=mx*rate;s.pitch=clamp(s.pitch-my*rate*(opts.invert?-1:1),-.61,.61);drag=e
 }}
viewEl.onlostpointercapture=viewEl.onpointercancel=viewEl.onpointerup=e=>{if(e.pointerId===drag?.pointerId)drag=null}
let joy=$('stick')
function stickInput(e){
 let r=joy.getBoundingClientRect(),xx=e.clientX-r.x-r.width/2,zz=e.clientY-r.y-r.height/2,l=Math.max(1,Math.hypot(xx,zz)/(r.width*.41))
 let x=xx/l,z=zz/l;stick={x:x/(r.width*.41),z:z/(r.width*.41)}
 joy.firstElementChild.style.transform='translate('+x+'px,'+z+'px)'
}
joy.onpointerdown=e=>{joy.setPointerCapture(e.pointerId);stickInput(e)}
joy.onpointermove=e=>{if(joy.hasPointerCapture(e.pointerId))stickInput(e)}
joy.onlostpointercapture=joy.onpointerup=joy.onpointercancel=()=>{stick={x:0,z:0};joy.firstElementChild.style.transform=''}
addEventListener('wheel',e=>{if(walking()&&ui.photo&&((e.deltaY<0)!==ui.zoom))cmd('zoom')})
function loop(now){
 let dt=last?Math.min(.5,(now-last)/1e3):.016;last=now
 if(document.hidden){requestAnimationFrame(loop);return}
 if(timed()){acc+=dt;while(acc>=1/30){tick();acc-=1/30}}
 else acc=0
 if(ui.mode==='talk'){talk-=dt;if(talk<=0)cmd('skip')}
 if(walking()){captionTime-=dt;flash-=dt}
 if(['home','play','act','talk','end','map','choose','pass','inspect'].includes(ui.mode)){
 ui.reduced=opts.reduced
 view.draw(s,ui,dt,speed)
 hudUpdate()
 }
 requestAnimationFrame(loop)
}
function fail(message){
 $('alert').hidden=false
 $('alert').innerHTML='<div><h2>장면을 열 수 없습니다</h2><p>'+message+'</p><br><button id="reload">다시 불러오기 ↻</button></div>'
 $('reload').onclick=()=>location.reload()
}
viewEl.addEventListener('webglcontextlost',e=>{e.preventDefault();suspend();loading=true;fail('그래픽 연결이 중단되었습니다. 다시 불러온 뒤 이어하기를 선택하세요.')})
viewEl.addEventListener('webglcontextrestored',()=>location.reload())
async function boot(){
 let c=document.createElement('canvas');c.width=c.height=180;let ctx=c.getContext('2d');let buf=ctx.createImageData(180,180)
 for(let i=0;i<buf.data.length;i+=4){let a=Math.random()*255;buf.data.set([a,a,a,255],i)}
 ctx.putImageData(buf,0,0);$('grain').style.backgroundImage='url('+c.toDataURL()+')'
 let high=opts.quality==='high'||(opts.quality==='auto'&&!touch)
 await document.fonts.load('36px harbor')
 view=await init(viewEl,high,x=>{$('track').firstElementChild.style.width=Math.round(x*93)+'%';if(x>.85)text('loadstatus','구항의 여섯 장소를 연결하는 중')})
 if(window.speechSynthesis)window.speechSynthesis.getVoices()
 loading=false;home();$('loading').hidden=true;requestAnimationFrame(loop)
}
boot().catch(e=>{console.error(e);fail('WebGL 2와 하드웨어 가속을 지원하는 브라우저에서 인터넷 연결을 확인한 뒤 다시 시도하세요.')})

