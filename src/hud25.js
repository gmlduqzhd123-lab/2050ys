import {campusLabel44} from './guide44.js'
import {audioPanel43} from './listen43.js'
import {phoneTools41} from './touch41.js'
import {guidanceLevel34} from './trainer34.js'
import {course33} from './route33.js'
import {area32} from './signal32.js'
import {speed28} from './hoist28.js'
import {cameraOptions} from './cameraOptions25.js'
import {arms24,owned24} from './arsenal24.js'
import {throws35,remedies35,stock35,quick35} from './items35.js'
import {names25} from './scavenge25.js'
import {towns,nearestDock} from './drive23.js'
import {ride35,seated35} from './rides35.js'
import {picker35,tip35} from './pace35.js'
import {charge35,full35,palmLabel35,chooser35} from './level35.js'
// 조준점과 3D 장면은 매 장면 갱신한다. 같은 게임 틱의 HUD 문구와 지도 계산은 한 번만 한다.
export function hudClock35(){
 let last,tick,mode,seat,slot,shot,aim,tip,ready,hp,stage,lock,reload,air,held
 return {
  invalidate(){last=null},
  due(d,ui,caption){
   if(last===d&&mode===ui.mode&&seat===d.seat&&slot===d.kit?.slot&&
    shot===d.shot24&&aim===ui.aim23&&tip===caption&&ready===ui.throw35&&
    hp===d.run24?.health&&stage===d.road33?.stage&&lock===ui.sight36?.e&&reload===d.kit?.reload&&air===d.air29&&held===d.held35){
    if(tick===d.clock)return false
    // 혼잡할 때 평상시 도보 안내만 한 틱 양보한다. 사격·체력·조준·점프는 즉시 반영한다.
    if(ui.pressure35&&d.road33?.map&&d.clock===tick+1&&seat<0&&!shot&&!aim&&!lock&&!tip&&
     !d.held35&&!d.air29&&!d.jump25&&!d.swing35&&!d.road33.evade&&!d.search35&&!d.road33.palm35)return false
   }
   air=d.air29;held=d.held35
   hp=d.run24?.health;stage=d.road33?.stage;lock=ui.sight36?.e;reload=d.kit?.reload
   last=d;tick=d.clock;mode=ui.mode;seat=d.seat;slot=d.kit?.slot
   shot=d.shot24;aim=ui.aim23;tip=caption;ready=ui.throw35
   return true
  }
 }
}
export function hidden35(el,hidden){
 if(el.hidden!==hidden)el.hidden=hidden
}
export function drawHud25(d,o,$,text,easy=true,mini=false){
 const foot=d.seat<0,k=d.kit,w=arms24[k?.slot||0],a=d.run24
 const hud=$('deck23'),v=$('vitals25'),hit=$('hurt25')
 hud.classList.toggle('pilot25',!foot)
 const school=!mini&&campusLabel44(d)
 text('area',school||(d.road33?course33(d).route[d.road33.stage].name:foot?area32(d,nearestDock(d),towns):o.where))
 const total=d.foes.reduce((n,e)=>n+(e.down||e.crawl35!==undefined?1:0),d.road33?.kills||0)
 hidden35($('coastKills31'),!foot||!!(d.field25.roof||d.field25.optic)||(!total&&!a))
 if(!$('coastKills31').hidden)text('coastKills31','처치  '+total)
 text('use23',o.action)
 hidden35($('use23'),!o.action)
 hidden35($('meters23'),foot)
 // 두 바퀴 탈것에서는 탄 사람이 다치므로 속도 옆에 체력을 함께 보여 준다.
 const bare=!!a&&seated35(d)&&(!!ride35(d.cars[d.seat],d.seat).open||a.health<70||a.hurt+60>d.clock)
 if(!foot){
  const car=d.cars[d.seat],speed=d.seat>=3?speed28(car.v):Math.round(Math.abs(car.v)*3.6)
  const q=seated35(d)?ride35(car,d.seat):null
  text('meters23',(car.v<-.1?'후진 ':'')+speed+' km/h'+(bare?'  체력 '+Math.ceil(a.health):'')+(q?.fuel!==0&&(car.fuel<30||speed<1)?(q?.power35?'  배터리 ':'  연료 ')+Math.ceil(car.fuel)+'%':'')+(car.hp<55||speed<1&&!q?.open?'  내구 '+car.hp+'%':''))
  $('meters23').classList.toggle('warn25',bare&&a.health<30)
 }
 hidden35(v,!a||!foot)
 if(!v.hidden){
  const life=v.children[1],energy=v.children[3]
  text('coastHP31',String(Math.ceil(a.health)))
  if(life.value!==a.health)life.value=a.health
  const e=Math.round(d.stamina25??100)
  if(energy.value!==e)energy.value=e
  v.classList.toggle('safe25',a.health>65&&e>=98&&!d.moving24&&!(a.hurt>d.clock))
  v.classList.toggle('warn25',a.health<30)
  v.classList.toggle('low31',a.health>=30&&a.health<70)
 }
 hidden35(hit,!foot&&!bare||!(a?.hurt>d.clock))
 if(!hit.hidden)hit.style.transform='rotate('+((d.incoming25||0)-(d.cars[d.seat]||d).yaw)+'rad)'
 const mark=$('confirm25')
 hidden35(mark,!(d.marker25>d.clock)&&!(d.shot24?.at>d.clock-4))
 if(!mark.hidden)mark.className=d.marker25>d.clock?d.kill25?'down25':'hit25':'fire25'
 const survey=d.field25.roof||d.field25.optic
 hidden35($('weapon25'),!foot||!!survey)
 hidden35($('stick'),!!survey)
 hidden35($('load25'),!!survey||!foot||!w.cap||!!k.reload||k.clip[k.slot]===w.cap||!k.reserve[k.slot])
 const left=foot&&!w.id?charge35(d,easy):undefined,dots=left===undefined?'':'●'.repeat(left)+'○'.repeat(full35-left),wave=$('wave23')
 if((wave.dataset?.charge35||'')!==dots)wave.dataset.charge35=dots
 if(foot){
  const label=w.name+(left!==undefined?'  '+left+' / '+full35:w.cap?k.reload?' · 장전 중'+(w.id===9?' '+k.clip[k.slot]+' / '+k.reserve[k.slot]:''):'  '+k.clip[k.slot]+' / '+k.reserve[k.slot]:'')
  const worn=d.road33?.condition?.[k.slot]<=25
  text('weapon25',label)
  const el=$('weapon25'),name=(left===undefined?label:w.name+' '+palmLabel35(d,easy))+(worn?' · 정비 필요':'')+' · 무기 선택'
  el.classList.toggle('worn34',worn)
  if(el.getAttribute('aria-label')!==name)el.setAttribute('aria-label',name)
  el.classList.toggle('empty25',!!w.cap&&!k.clip[k.slot]||left===0)
 }
}
export function options25(o,b,pane,wild=false,touch=false,reading='',phone=false,data=null,pick=null){
 const advice=phone&&data?'<div class="advice42"><p>'+(pick?.note||'잠시 더 이동한 뒤 다시 열면 화질을 추천해 드려요.')+'</p>'+
  (pick?.key?'<button data-action="tune42">'+pick.label+' 적용</button>':'')+
  '<details><summary>최근 프레임 상세 정보</summary><p>게임 진행 '+data.parts[0]+'ms · 장면 '+data.parts[1]+'ms (거리 준비 '+data.parts[3]+'ms 포함) · 안내 '+data.parts[2]+'ms</p>'+
  '<p>GPU '+(data.gpu!=null&&o.stats?data.gpu+'ms':o.stats?'측정값 없음':'성능 표시를 켜면 지원 기기에서 측정')+' · 100ms 이상 지연 '+data.freezes+'회 · 화면 버퍼 변경 '+data.buffers+'회</p>'+
  (data.turn[0]?'<p>마지막 회전 직후 · 최장 프레임 '+data.turn[0]+'ms · 최장 계산 '+data.turn[1]+'ms</p>':'')+'</details></div>':''
 const camera=cameraOptions(o,phone)
 const performance='<section class="performance35" aria-label="그래픽 설정">'+picker35(o)+
  '<label class="meter35"><input type="checkbox" data-setting="stats" '+(o.stats?'checked':'')+'>게임 성능 표시</label>'+
  '<p id="qualityTip35" role="status">'+tip35(o.quality)+'</p>'+
  (reading?'<small>직전 플레이　'+reading+'</small>':'')+advice+'</section>'
 const slider=(key,name,min,max)=>'<label>'+name+'<input type="range" min="'+min+'" max="'+max+'" data-setting="'+key+'" value="'+o[key]+'"></label>'
 const toggle=(key,name)=>'<label class="tick35"><input type="checkbox" data-setting="'+key+'" '+(o[key]?'checked':'')+'><span>'+name+'</span></label>'
 // 긴 설정을 끝까지 내리지 않아도 위에서 닫을 수 있다.
 return pane(wild?'난이도 · 조작 · 그래픽':'조작 · 그래픽 설정','플레이 설정','<button type="button" class="close35" data-action="resume" aria-label="설정 닫고 게임으로 돌아가기">닫기 ✕</button>'+(phone?camera+phoneTools41(o):'')+performance+(wild?chooser35(o,'난이도')+'<p class="note35Level">바꾸면 바로 적용됩니다. 도착 기록에는 이번 길에서 고른 것 가운데 가장 쉬운 난이도가 남습니다.</p>':'')+'<div class="controls25">'+
  slider('stick25','이동 스틱 크기',80,135)+slider('rise25','스틱 높이',0,65)+slider('alpha25','버튼 불투명도',50,100)+slider('buttons','터치 버튼 크기',85,120)+
  '<label>길 안내<select data-setting="guide34"'+(wild?' aria-describedby="guideNote44"':'')+'>'+[['friendly','초보자 안내'],['normal','기본 안내'],['survival','최소 안내']].map(([key,name])=>'<option value="'+key+'" '+(guidanceLevel34(o)===key?'selected':'')+'>'+name+'</option>').join('')+'</select></label>'+toggle('map34','실시간 미니맵')+toggle('left','왼손으로 공격')+toggle('reduced','흔들림 줄이기')+toggle('haptic35','피해를 받으면 진동')+toggle('slow25','무기를 고르는 동안 시간이 느려짐')+toggle('mute','소리 끄기')+'</div>'+(wild?'<p id="guideNote44">초보자 안내와 기본 안내에서는 지금 할 일이 계속 보여요. 초보자 안내를 고르면 막힐 때 힌트도 나와요. 최소 안내에서는 미니맵을 켜면 목표 줄이 사라져요.</p>':'')+(phone||touch?'':'<label class="binding43"><input type="checkbox" data-setting="hints43" '+(o.hints43!==false?'checked':'')+'><span>버튼에 단축키 표시 · <kbd>Tab</kbd>을 길게 눌러 조작법 보기</span></label>')+audioPanel43(o,b)+(phone?'':camera)+
  b('resume','게임으로 돌아가기','','primary')+b('pause','일시 정지 메뉴'),touch?'set35 phone35':'set35')
}

export function wheel25(d,b,slow,easy=true){
 const k=d.kit,slot=k?.slot||0,own=owned24(d),wide=!!d.road33?.map
 // 실제 거리 길에서는 무기가 늘어나므로 바둑판으로 놓고 빠른 단추에 넣을 물건도 함께 고른다.
 const chips=(all,which)=>all.filter(k=>stock35(d,k)).map(k=>b('pick35:'+k,names25[k]+' '+stock35(d,k),'',quick35(d,which)===k?'chosen25':'')).join('')
 const bag=wide?chips(throws35,0)+chips(remedies35,1):''
 return '<div class="ring25'+(wide?' grid25':'')+'" role="group" aria-label="무기 선택">'+own.map((i,n)=>{
  const w=arms24[i]
  const count=w.cap?(k?k.clip[i]+' / '+k.reserve[i]:'기본 탄약'):i?'근접':wide?palmLabel35(d,easy,'무제한'):'밀치기'
  return b('kit24:'+i,(n<9?n+1+' ':'')+w.name,i===slot?'장착 · '+count:count,i===slot?'chosen25':'')
 }).join('')+(bag?'<p>빠른 사용 아이템 선택</p>'+bag:'')+b('resume','닫기',slow?'시간이 느려집니다':'일시 정지')+'</div>'
}
