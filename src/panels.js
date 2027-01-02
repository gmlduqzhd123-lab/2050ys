import {mission44} from './weather44.js'
import {audioPanel43} from './listen43.js'
import {stickName41,viewZone41,phoneTools41} from './touch41.js'
import {cameraOptions} from './cameraOptions25.js'
import {screenKey} from './display.js'
import {picker35,tip35} from './pace35.js'
import {albumForm,mountAlbum} from './album21.js'
import {workshop20} from './survival20.js'
import {fieldBag19 as pouch20} from './missions19.js'
import {weapons as gear20} from './armory.js'
import {fieldInfo18} from './campaign18.js'
import {report17,routeCard17} from './operation17.js'
import {icon} from './field16.js'
import {signal} from './listening.js'
import {navDetail,routeDiagram} from './harbor14.js'
import {kitTabs,gearLab,medicine,makeLab,missionLab} from './kit14.js'
import {weaponPanel} from './armory.js'
import {listJobs,trophies,afterword,awards} from './rooftops.js'
import {overlay,contextLine} from './atlas.js'
import {boardLog,routeReport} from './rescue.js'
import {itinerary,inventory,connections} from './travel.js'
import {passageOpen} from './rules.js'
import {fieldNotes,conclusion,endings,venues} from './story.js'
import {stamp,remaining,duration,unlimited,routeInfo,modes,places,verses,who,homeOf,finales,memories} from './journey.js'
import {ids,sites,roads,targets,goal,routeTo,center,clock} from './rules.js'
import credits from './credits.json' with {type:'json'}
export const $=k=>document.getElementById(k)
export const button=(cmd,title,sub='',c='')=>'<button class="'+c+'" data-action="'+cmd+'">'+title+(sub?'<em>'+sub+'</em>':'')+'</button>'
import {adventure,schoolRoute,shortRoute,freeWalk} from './wording40.js'
export const pane=(head,title,body,extra='')=>'<div class="pane '+extra+'"><div class="over">'+head+'</div><h2>'+title+'</h2>'+body+'</div>'
const ret=button('back','돌아가기','ESC','ret')
export const people={B:'해진',D:'은호',E:'소라'}
const bio='기록원 해진 · 공연 기사 은호 · 안내원 소라'
export const keyLabels={KeyE:'재장전',KeyA:'무기 공격',KeyS:'줍기 · 상호작용',KeyB:'시점 전환',KeyT:'동행 지시 · 투척 아이템 교체',KeyX:'필름 공격 · 보조 아이템 교체',KeyR:'밀치기',KeyZ:'회피',KeyV:'빠른 사용',KeyN:'보조 아이템',KeyU:'뒤돌기',KeyQ:'사진',KeyM:'지도',KeyC:'자세',KeyL:'조명',KeyG:'유인음 · 던지기',KeyP:'정지',KeyF:'길 찾기'}
import {remain35} from './route35.js'
import {help35} from './feel35.js'
import {minutes35,stamps35} from './ending35.js'
import {arrivals35,chooser35,names35,rank35} from './level35.js'
import {key31,move31,movementKeys31,attack31,look31,hint31} from './input31.js'
export const displayKeys=key31
const picture=(k)=>window.files?.[k]||'assets/'+k+'.webp'
export function menu(load,mode='normal',front='',notice='',keys={keys:{}},touch=false,roadSave=null,farSave=null,best35=null){
 const old=load?.current,road=roadSave?.road33||roadSave?.return34?.road33
 const far=farSave?.road33,signal=mission44(far),op=signal||far?.campus43,ongoing=op?.step<10
 const first=signal?'학교 안에서 단서를 모아 귀항선에 답하세요.':far?.arrived&&!ongoing?'여수한려초에서 새로운 무전이 들어왔습니다.':ongoing?'학교에서 끊긴 신호를 찾아 구조 작전을 마치세요.':'감염자를 피해 이순신광장에서 여수한려초등학교까지 가세요.'
 // 첫 단추는 실제 거리로 가는 길이다. 줄인 도심 경로는 기록과 함께 아래 단추에 남긴다.
 // 새 작전에서는 방송 후에도 구호품 배분과 마지막 답장이 남아 있다.
 const over=far?.inside?.cast&&!ongoing,quick=best35?.time?'최고 '+minutes35(best35.time):keys.level35?'학교까지 약 4 km · '+names35[rank35(keys)]:'여수한려초까지 약 4 km'
 const journey=ongoing?button('resume35',signal?'네 번째 신호 이어하기':'구조 작전 이어하기','한려초 · '+(op.step+1)+'/10단계','play resume'):over?button('route35','<i></i>광장에서 다시 시작',quick,'play resume'):far?button('resume35',far.arrived?'학교 둘러보기':schoolRoute+' 이어하기',far.arrived?'여수한려초등학교':'학교 '+remain35(farSave),'play resume'):button('route35','<i></i>새 게임',quick,'play')
 const stick=touch?stickName41(keys):''
 const keysHint=touch?(stick==='이동 스틱'?'스틱':stick)+'으로 이동 · '+viewZone41(keys)+' 밀어 보기':hint31(keys)
 return '<div class="ys-top"><button type="button" data-ys-install><span class="ys-wide">앱 </span>설치</button><button type="button" data-qr aria-label="QR 코드로 접속">QR 코드</button></div><section class="entry21" aria-label="게임 시작"><div class="brand">YEOSU &nbsp; / &nbsp; 2050. 08. 12</div><h1><b>2050</b>뒤틀린 여수</h1><p class="story">'+first+'</p><p class="hint21">'+keysHint+'</p>'+
 notice+journey+(far?.arrived&&!ongoing?button('log44','학교 임무 보기',far.fourth44?'네 번째 신호':'새 이야기 · 네 번째 신호','restart33 log44'):'')+front+(old?button('continue','<img src="'+picture(old.area[0])+'" alt=""> 이어하기',sites[old.area[0]][4]+' · '+duration(remaining(old)),'play resume'):'')+
 (over?button('resume35','학교 둘러보기','','restart33'):far?button('route35','광장에서 다시 시작','','restart33'):'')+
 button('stroll35','감염자 없이 걷기','','restart33 stroll35')+
 button('route33',shortRoute,roadSave?.return34?'해상 보급 중':road?road.arrived?'도착함':'이어하기 '+road.stage+'/8':'8개 구간','restart33 trial35')+
 '<nav class="menu20" aria-label="게임 메뉴">'+button('group20:exp','다른 임무')+button('group20:tools','기록 · 설정')+button('school20',adventure)+'</nav></section><footer>헤드폰 권장　 /　 여수 구항　·　1인 생존 어드벤처　 /　 44.7.0<span class="ys-copy">© 2026 엽쌤. All rights reserved. · <a href="https://gmlduqzhd123-lab.github.io/YScode/">엽쌤의 다른 앱 보기 →</a></span></footer>'
}
export function levels(selected){
 return pane('하멜등대 탈출에 적용','난이도 선택',Object.entries(modes).map(([k,[n,time,d]])=>button('mode:'+k,(k===selected?'✓ ':'')+n,duration(time||Infinity))+'<p>'+d+'</p>').join('')+ret)
}
export function chapters(){
 return pane('챕터 선택','구항의 여섯 밤',button('operation18','여수 봉쇄선','구역별 임무 · 생존자 구조 · 장비 보관')+button('operation17','종포 구조 작전 · 90초','잔교 / 상가 / 전시관　·　갈고리와 예비 전원')+button('view15:D','종포 야경 답사','비 오는 밤 · 같은 자리에서 다시 보기')+button('view15:F','하멜등대 야경 답사','비 오는 밤 · 사진관 이용 가능')+button('wardenRun','방파제 파수꾼　·　90초','폭풍 속에서 중증 감염자를 피하거나 처치하세요')+button('trial','종포 탈출　·　90초','필름 · 유인음 · 잠입 / 동행 2명')+button('walkMenu','일곱 개의 샛길','수산시장 하역장과 골목집을 자유롭게 탐험')+button('lastPrint','마지막 한 장　·　90초','종포 탈출 / 시작 필름 1장')+'<p>각 구역에서 곧장 시작합니다. 마지막 장은 두 사람과 함께 출발합니다. 챕터 연습은 본편 기록과 별도로 진행됩니다.</p><div class="gallery">'+ids.map((k,i)=>button('chapter:'+k,'<img src="'+picture(k)+'" alt=""><b>0'+(i+1)+'　'+sites[k][4]+'</b>')).join('')+'</div><p>바다 건너 아홉 장소는 ‘여수의 기억’에서 걷고 기록할 수 있습니다.</p>'+ret,'wide')
}
// 한려초까지 가는 길의 기록. 새 게임을 시작해도 남는다.
// 해 본 일 도장. 아직 못 받은 것은 무엇을 하면 되는지 적어 둔다.
export const stampCard35=q=>{const got=q?.stamps||[];return '<h3>도전 과제　'+got.length+' / '+stamps35.length+'</h3><ul class="stamps35">'+stamps35.map(([k,name,how])=>'<li'+(got.includes(k)?' class="got35"':'')+'><b>'+name+'</b><span>'+(got.includes(k)?'받음':how)+'</span></li>').join('')+'</ul>'}
const road35=q=>q?'<h3>'+schoolRoute+'</h3>'+[['도착',q.n+'번 · 구조 방송 '+q.casts+'번'],...(arrivals35(q.level)?[['난이도별 도착',arrivals35(q.level)]]:[]),['최단 도착 시간',q.time?minutes35(q.time):'시간 기록 없음'],['도보 최단 시간',q.foot?minutes35(q.foot):'―'],['최다 처치',''+(q.kills||0)],['한 판 최다 구조 인원',(q.people||0)+'명']].map(([k,v])=>'<div class="line"><span>'+k+'</span><b>'+v+'</b></div>').join('')+stampCard35(q)+'<h3>항구 탈출</h3>':stampCard35(null)+'<h3>항구 탈출</h3>'
export function results(r){
 return pane('생존 기록','항구를 떠난 사람들',road35(r.road35)+trophies(r)+boardLog(r)+'<p>탈출 '+r.wins+'회　·　최다 구조 '+r.max+'명　·　기억 '+(r.album||[]).length+' / 15　·　탈출 시 누적 처치 '+(r.kills||0)+'</p>'+['normal','hard','last','saga'].map(m=>'<div class="line"><span>'+modes[m][0]+'　최단 탈출</span><b>'+(r.times?.[m]?duration(r.times[m]):'―')+'</b></div>').join('')+'<p>발견한 결말 '+(r.outcomes||[]).length+' / 6</p>'+endings.map(([name,,hint],i)=>'<div class="line"><span>'+(r.outcomes?.includes(i)?name:'미발견 '+(i+1))+'</span><span>'+hint+'</span></div>').join('')+'<p>함께 탈출한 동료 조합 '+(r.ends||[]).length+' / 4</p>'+['BDE','BD','BE','DE'].map((k,i)=>'<div class="line"><span>'+(['마지막 방송','이름 없는 표','멈춘 녹음기','빈 사진첩'][i])+'</span><span>'+(r.ends?.includes(k)?[...k].map(j=>people[j]).join(' · '):'미발견')+'</span></div>').join('')+ret)
}
const albumIds=ids.concat(places.map((_,i)=>'memory'+i))
export function showPhotos(root,record,state){
 const photos=albumIds.map((k,id)=>({id,name:id<6?sites[k][4]:places[id-6],owned:!!record.album?.includes(k)}))
 mountAlbum(root,photos,({id,name,owned})=>button('card:'+id,'<img loading="lazy" decoding="async" '+(owned?'':'class="faded" ')+'src="'+picture(albumIds[id])+'" alt=""><b>'+(owned?'✓ ':'')+name+'</b>'),state)
}
export function album(r,index){
 const cards=albumIds,owned=r.album||[]
 if(index!==undefined){
 let k=cards[index],i=index-6
 return pane('기록 사진　 /　 '+String(index+1).padStart(2,'0'),i>=0?places[i]:sites[k][4],(owned.includes(k)?'<img class="memory" src="'+picture(k)+'" alt="여수시 기록 사진"><p>'+ (i>=0?verses[i]:memories[k])+'</p>':'<p>현장에서 흔적을 찾아 이 기록을 복원하세요.</p>')+(i>=0?button('trip:'+i,'기억 속으로 걷기','자유 탐험','primary'):'')+button('album','목록으로'))
 }
 return pane('여수의 기억　 /　 '+owned.length+' / 15','남겨진 풍경','<p>구항에서 단서를 조사하고 숨은 필름을 찾으세요. 외곽 9곳은 여기서 직접 산책할 수 있습니다.</p>'+albumForm+ret,'wide')
}
function fieldTools(s){
 const links=[]
 const add=(key,label,on=false)=>links.push('<button data-action="tool:'+key+'" class="'+(on?'lit':'')+'">'+icon(key)+label+'</button>')
 if(!s.room||s.room.field||s.room.unit)add('map','지도')
 if(!s.room)add('photo','사진')
 if(!s.room?.ride){
  add('align','방향')
  add('light',s.lamp?'소등':'조명',s.lamp)
  add('low',s.crouch?'일어서기':'웅크리기',s.crouch)
  if(s.started&&!s.hide){
   if(!s.room&&s.mode!=='free'){
    const a=signal(s)
    add('recorder',a.state==='ready'?'유인음':'유인음 '+a.seconds+'초',a.state!=='ready')
   }
   if(s.team.length)add('order',s.waiting?'따라와':'대기',s.waiting)
  }
 }
 return links.length?'<nav class="fieldTools" aria-label="현장 도구">'+links.join('')+'</nav>':''
}
export function bagPanel(s,settings={keys:{}}){
 const page=s.bagTab||0
 const rack=()=>weaponPanel(s,displayKeys(settings,'KeyS'))
 const rescueCount=s.expedition18?s.expedition18.crew.length+'/6':s.team.length+'/3'
 const wrapper=html=>'<div class="pane pack16"><header><h2>가방</h2><span>체력 '+Math.ceil(s.hp)+'　·　구조 '+rescueCount+'</span><button aria-label="가방 닫기" data-action="close">'+icon('close')+'</button></header>'+kitTabs(s)+html+'</div>'
 if(s.expedition18&&page===0)return wrapper('<div class="packGrid20"><div>'+rack()+'</div><div>'+fieldInfo18(s,button)+'</div></div>'+'<div class="routes18">'+button('tool:light','조명')+button('tool:low','자세')+button('heal','구급팩 × '+s.kits)+button('cell','전지 × '+s.cells)+'</div>')
 if(s.expedition18&&page===4)return wrapper((s.expedition18.c==='G'&&s.mode!=='free'?'<p>냉동창고에서 생존자를 구하세요. 전원을 쓰면 매대 통로, 수동으로 열면 하역장, 구조 전에 소리 미끼를 쓰면 뒷문이 표시됩니다. 임무를 마치면 중앙 출구로도 나갈 수 있습니다. 하역장 고리에 밧줄을 걸고 한 번 더 상호작용하면 지름길로 이동합니다.</p>':'')+'<p>노란 제어 장치와 후속 임무를 마치고 파란 표지에서 탈출하세요. 구조 신호와 보급함은 선택입니다. 감염이 60%가 되면 치료제를 사용하거나 거점에서 치료하세요.</p>')
 if(s.expedition18&&page===3)return wrapper(workshop20(s,button))
 if(s.expedition18&&page===2)return wrapper(pouch20(s,button,gear20)+button('heal','구급팩 × '+s.kits)+button('cell','전지 × '+s.cells))
 if(page===1)return wrapper(gearLab(s))
 if(page===2)return wrapper(button('heal','구급팩 사용 × '+s.kits,'체력 +50')+button('cell','전지 교체 × '+s.cells,'조명 충전')+medicine(s,displayKeys(settings,'KeyV'),displayKeys(settings,'KeyN')))
 if(page===3)return wrapper(makeLab(s))
 if(page===4)return wrapper('<p data-objective></p>'+missionLab(s)+listJobs(s,button)+fieldNotes(s))
 return wrapper('<p data-objective></p>'+fieldTools(s)+routeCard17(s,button)+rack()+
  '<div class="med16">'+button('heal','구급팩 × '+s.kits,'체력 '+Math.ceil(s.hp))+button('cell','전지 × '+s.cells,Math.ceil(s.charge)+'%')+'</div>'+
  '<details class="stash16"><summary>아이템과 기록　·　기력 '+Math.ceil(s.energy)+'</summary><p>보급품 '+s.loot.length+'곳　·　숨은 필름 '+s.notes.length+'장</p>'+inventory(s)+'</details>'+
  s.team.map(k=>button('friend:'+k,who(s,k)+'에게 말 걸기','동행')).join(''))
}
export function help(settings,touch=false){
 const key=k=>key31(settings,'Key'+k)
 const row=(name,keys)=>'<div class="line"><span>'+name+'</span><b>'+keys+'</b></div>'
 const group=(name,html)=>'<details class="guide31"><summary>'+name+'</summary>'+html+'</details>'
 const use=touch?'조사 버튼':key('S')+' 키',attack=touch?'공격 버튼':attack31(settings)
 const move=touch?stickName41(settings):move31(settings),look=touch?viewZone41(settings)+' 밀기':look31(settings)
 const start='<ol class="guide21"><li><b>'+move+'</b> · 이순신광장에서 화살표를 따라가세요.</li><li><b>'+look+'</b> · 위험할 때는 '+(touch?'공격 버튼을 누르세요.':settings.layout31==='standard'?'마우스 왼쪽 버튼을 눌러 공격하세요.':attack+' 키를 눌러 공격하세요.')+'</li><li><b>'+use+'</b> · 차에 타거나 보급함을 여세요. 마지막은 걸어서 학교 정문으로 들어갑니다.</li></ol>'
 const basic=row('이동 · 걷기',move+' · '+(touch?'스틱 살짝':settings.toggle?'Shift 전환':'Shift 유지'))+
  row('이동 중 점프',touch?'스틱을 밀면서 다른 손으로 점프':'이동 키를 누른 채 Space')+row('줍기 · 조사 · 대화',use)+row('대상 전환',touch?'대상 전환 버튼':'여러 대상이 겹칠 때 Tab')+
  row('시점 · 확대',look+' · '+(touch?'두 손가락':'휠'))+
  (touch?'':row('뒤돌기 · 시점 전환',key('U')+' · '+key('B'))+row('가방 · 지도 · 일시 정지','I · '+key('M')+' · Esc / '+key('P')))+
  (touch?'<p>휴대폰은 가로 화면을 권장합니다. 오른쪽 위 네 모서리 아이콘으로 전체화면을 전환합니다.</p>':row('전체화면 전환',screenKey+' · 오른쪽 위 전체화면 버튼'))
 const fight=row('공격',attack)+row('잔상 필름',touch?'필름 공격':key('X'))+
  (touch?'':row('조준 · 재장전','오른쪽 버튼 · '+key('E'))+row('회피 · 밀치기',key('Z')+' · '+key('R'))+row('무기 교체 · 빠른 사용','1–4 · '+key('V')+' / '+key('N')))+
  '<p>감염자에게 시선을 맞추세요. 처치 수는 이번 임무에서 쓰러뜨린 감염자 수입니다. 필름 공격에는 잔상 필름이 필요합니다.</p>'
 const explore=(touch?'':row('길 찾기 · 사진',key('F')+' · '+key('Q'))+row('자세 · 조명 · 유인음',key('C')+' · '+key('L')+' · '+key('G')))+
  '<p>도심에서는 경로 지도의 화살표와 거리를 확인하세요. 광장 사진과 시장 샛길은 선택 사항입니다. 하멜등대 탈출에서는 지도에서 생존자를 찾아 합류한 뒤 하멜등대로 이동하세요. 사진 확대 중에는 사진을 닫아야 주변을 조사할 수 있습니다.</p>'
 const vehicles=row('탑승 · 정차 후 하차',use)+row('가속 · 후진',touch?'스틱 위아래':settings.layout31==='standard'?'W · S':'↑ · ↓')+
  row('제동',touch?'제동 버튼':'Space')+'<p>학교 가는 길에서는 차량을, 해안 임무에서는 차량과 선박을 이용할 수 있습니다. 선박은 부두에 정박한 뒤 내리세요.</p>'
 const more='<h3>봉쇄선</h3><p>지도의 ◆를 따라 장치를 고치고 후속 임무를 마치세요. ↗ 별실에서 보급품을 얻고 탁자 오른쪽 뒷문으로 나갈 수 있습니다. 출발지에서 가방 → 정비로 경계등, 작업대, 의무실을 세우세요. 구조한 뒤 '+(touch?'동료의 지원을 선택하세요.':key('T')+' 키로 지원을 선택하세요.')+'</p><h3>장비와 조준</h3><p>가방 → 장비에서 수리와 탄약 제작, 순서 변경이 가능합니다. 탄약이 없는 총이나 석궁으로 공격하면 재장전합니다.'+(touch?'':' 숫자 키 1~4로 무기를 바꾸고 '+key('E')+' 키로 미리 장전하세요.')+' 다리를 맞히면 이동이 느려지고 팔을 맞히면 공격력이 줄어듭니다.</p><h3>화면과 도구</h3><p>가방에서 지도, 사진, 방향, 자세, 조명과 유인음을 선택하세요. 가까운 아이템은 공격 버튼 위에 표시됩니다. 전투 중에는 무기 아이콘으로 장비를 고르고, 체력이 떨어지면 회복 버튼으로 구급팩을 씁니다.</p><h3>장비 조정과 구조</h3><p>가방 → 장비에서 모형을 끌어 돌리거나 슬롯 두 칸을 눌러 교환합니다. 첫 처치 이후 특성을 선택하세요. 회복 탭에서 빠른 사용 아이템을 지정하고 재료 탭에서 조합 재료를 추적합니다. 포위되면 '+(touch?'후방 표시를':key('U')+' 키를')+' 눌러 뒤를 확인하세요. 정확한 회피 직후 1.2초 이내에 반격하면 추가 피해를 줍니다. 지도에서 표류자 구조를 수락하거나 챕터 선택에서 방파제 파수꾼에 도전하세요.</p><h3>야간 순찰</h3><p>일시 정지 메뉴에서'+(touch?'':' 또는 '+key('B')+' 키로')+' 1인칭 시점과 어깨 너머 시점을 바꿉니다. 화면 흔들림은 설정에서 끌 수 있습니다.</p><h3>무전기와 동료</h3><p>무전기 정지 보조를 켜면 접근할 때 잠시 멈춥니다. 조사로 송신하세요. 방향을 바꾸면 바로 움직일 수 있습니다. 실내에서도 대기와 따라와를 선택할 수 있습니다.</p><h3>'+freeWalk+'</h3><p>외곽 지도에서 청록색 샛길을 따라 새 건물에 들어가세요. 지도 조각은 출구와 입구 방향을 표시합니다. 항구 열쇠가 없으면 가방을 1.5초 동안 조사하세요. 움직이면 취소합니다.</p><h3>반격</h3><p>타이밍에 맞춰 피하거나 감염자를 벽으로 밀면 초록색 원이 나타납니다. 원이 사라지기 전에 잔상 촬영을 시작하면 초점이 빨라지고 성공 시 기력 12를 회복합니다. 수산시장 셔터는 추격을 잠시 차단합니다. 감염자의 경고가 차오를 때 회피하거나 장애물 쪽으로 밀치면 다음 필름 초점이 빨라집니다.</p><h3>무전으로 구조 요청 · 90초</h3><p>지도에서 무전기 먼저 또는 등대 직행을 선택하세요. 청록색 장치 가까이에서 조사한 뒤 승선하면 임무가 완료됩니다. 추격으로 승선이 끊기면 잔교 끝까지 달리세요. 구조정이 한 번 뱃고동을 울립니다.</p><h3>동료의 부탁</h3><p>본편에서 동료와 합류한 뒤 가방에서 부탁을 선택하세요. 옥상 우편함은 안쪽 왼편에 있습니다. 기록만 보내거나 재료를 써서 장비를 추가로 얻을 수 있습니다.</p><h3>마지막 배</h3><p>종포에서 필름으로 길을 열면 동료가 후문과 승선 명단을 확보합니다. 녹음기로 감염자를 유인하거나, 횟집 창가에서 웅크려 불을 끄세요. 스위치를 다시 조사해 인화지를 쓰면 주방 비상문으로 나갈 수 있습니다. 잔교에서는 조명을 끄고 걸으세요. 동료가 모두 6m 안에 들어와야 승선할 수 있습니다. 등대 앞 승선대와 바다 쪽 잔교 끝에서 탑승할 수 있습니다. 승선 확인 3초(경보 시 6초)를 마치면 중단돼도 다음 5초부터 이어집니다. 세 동료가 모두 합류하면 1초, 승선권이 있으면 2초 더 빨리 오릅니다.</p><h3>잔상 필름</h3><p>감염자를 화면 중앙에 맞추고 '+(touch?'필름 공격 버튼을':key('X')+' 키를')+' 길게 누르세요. 가려지거나 손을 떼면 필름이 남습니다. 중증 감염자는 두 장이 필요합니다. 이야기 모드에서는 한 번만 누르세요. 고소동 암실에서 보충할 수 있습니다.</p><p>항구 원정은 40분 동안 세 사람과 신호 여섯 개를 모두 찾아야 합니다. 지도에서 정류장을 선택하세요. 현장에서도 지도'+(touch?'':'('+key('M')+')')+'를 열어 내 위치와 다음 단서를 확인할 수 있습니다. 1층 안쪽 왼쪽에 계단이 있습니다.</p><p>거북선 앞에서 사진을 들고 등불을 바라보세요. 구도 100%가 되면 '+(touch?'기억 복원 버튼을 누르세요.':'기억 복원 버튼을 누르거나 '+key('S')+' 키 또는 Space 키를 누르세요.')+' 현장 조사로도 풀 수 있습니다. 출발 전에는 시간이 흐르지 않습니다. 생존 난이도에서는 두 명 이상과 등대에서 기본 8초간 탑승해야 합니다.</p><p>'+bio+' 중 누구를 먼저 만날지는 지도를 열어 정하세요. 조용히 손을 내밀면 소리 없이 합류합니다. 방송으로 부르면 방송이 끝나고 45초 뒤 다른 구역으로 감염자가 몰립니다.</p><p>사진을 든 채 목표를 바라보고 현장을 조사하세요. 문과 보급함, 은신처, 낮은 장애물에 다가가면 행동이 표시됩니다. 추격 중에는 달려서 거리를 벌리세요. 시야를 벗어나 소리를 내지 않고 3초를 버티면 추격이 끝납니다.</p><p>각 구역 동쪽의 간판이 달린 건물로 들어가세요. 탁자의 기록을 모아 가방에서 읽을 수 있습니다. 광장 편의점 뒷문은 어판장과 연결됩니다. 은호를 구조하면 관리소 뒤쪽에서 등대 신호를 켤 수 있습니다. 기록 7개를 모으면 같은 자리에서 역송신을 선택할 수 있습니다.</p><p>유인음을 누르면 발밑에 둔 녹음기가 3초 후부터 7초 동안 울립니다. 바로 곁의 감염자는 계속 따라오니 미리 놓고 이동하세요. 32초 후에 다시 쓸 수 있습니다. 화면 중앙의 짧은 호는 발소리가 나는 방향입니다.</p><p>일시 정지 메뉴의 여수 사진관에서는 시간을 멈추고 구도를 돌려 PNG 사진을 저장할 수 있습니다. 은신 중에는 사용할 수 없습니다.</p>'
 return pane('플레이 방법','여수한려초등학교까지',start+'<p>기본 설정에서는 '+(touch?'스틱을 아래로 당기면':settings.layout31==='standard'?'S를 누르면':'↓를 누르면')+' 앞을 보며 물러납니다. 앞에서 다가오는 감염자에게 청록색 조준점이 뜨면 물러나면서도 공격할 수 있습니다. 일시 정지의 카메라 설정에서 바꿀 수 있습니다.</p>'+group(schoolRoute+' 안내',help35(touch,settings))+group('기본 조작',basic)+group('전투와 장비',fight)+group('탐험과 조사',explore)+group('자동차와 선박',vehicles)+group('고급 조작과 임무 공략',more)+button('againGuide31','한 줄 안내 다시 보기','플레이하며 표시')+'<p role="status" id="guideNote31"></p>'+ret)
}
export function settingsPanel(o,phone=false){
 let toggles=[['radioStop','무전기에 다가가면 0.5초간 자동 정지'],['coach','상황별 한 줄 안내'],['mute','소리 끄기'],['tap','한 번 눌러 필름 공격'],['continuous','승선이 중단되면 명단 확인부터 다시 시작'],['invert','위아래 시점 조작 반전'],['toggle','Shift 한 번으로 걷기 켜기·끄기'],['reduced','화면 흔들림과 번개 섬광 제거'],['lens','높은 화질에서 접촉 그림자와 빛 번짐'],['stats','평균 FPS · 하위 1% · 렌더링 해상도 표시'],['read','사진 확대 중 시간 정지'],['guidance','길 안내 표시'],['hearing','감염자 방향을 화면에 표시'],['cinema',phone?'시네마틱 모드':'시네마틱 모드 · H로 전환'],['assist','사진 구도 자동 보정'],['left','왼손으로 공격 · 오른손으로 이동'],['swap','조사 버튼을 이동 스틱 쪽에 배치'],['tight','전투 버튼을 화면 아래쪽에 모으기']]
 if(!phone)toggles.unshift(['hints43','버튼에 단축키 표시 · Tab을 길게 눌러 조작법 보기'])
 return pane('환경 설정','화면과 조작',chooser35(o,schoolRoute+' 난이도')+audioPanel43(o,button)+cameraOptions(o,phone)+
 toggles.filter(([k])=>!phone||k!=='toggle').map(([k,n])=>'<label>'+n+'<input data-setting="'+k+'" type="checkbox" '+(o[k]?'checked':'')+'></label>').join('')+
 [['type20','메뉴 글자 크기',100,140],['sub','자막 크기',85,150],['opacity','자막 배경 불투명도',25,100],['buttons','터치 버튼 크기',85,120],['inset','터치 여백',0,40]].map(([k,n,min,max])=>'<label>'+n+'<input type="range" min="'+min+'" max="'+max+'" data-setting="'+k+'" value="'+o[k]+'"></label>').join('')+'<label>날씨 · 새 게임<select data-setting="weather">'+['auto','sun','mist','rain','storm'].map((k,i)=>'<option value="'+k+'" '+(o.weather===k?'selected':'')+'>'+['매번 다르게','노을','바다 안개','비','폭우'][i]+'</option>').join('')+'</select></label>'+
 '<label>시간대<select data-setting="time">'+['auto','sunset','night'].map((k,i)=>'<option value="'+k+'" '+(o.time===k?'selected':'')+'>'+['시간과 구조 인원에 따라 변화','노을 고정','밤바다 고정'][i]+'</option>').join('')+'</select></label>'+
 (phone?phoneTools41(o):'')+picker35(o)+
 (phone?'<p id="qualityTip35" role="status">'+tip35(o.quality)+'</p>':'')+
 button('rebind',phone?'외부 키보드 설정':'키 변경',phone?'':'키보드')+ret,phone?'phone35':'')
}
export function bindings(o){
 return pane('환경 설정','키 변경','<p>'+movementKeys31(o)+'로 이동합니다. Shift 키로 걸을 수 있습니다. 이동 키는 고정입니다. 이미 사용 중인 키를 선택하면 두 동작의 키가 서로 바뀝니다.</p><p id="keyNote" role="status">동작을 선택하고 새 영문 키를 누르세요.</p>'+Object.entries(keyLabels).map(([k,v])=>button('bind:'+k,v,displayKeys(o,k))).join('')+button('clearKeys','기본 키 설정으로 되돌리기')+ret)
}
export function creditPanel(best){
 return pane('기록과 출처','제작진과 자료 출처','<p>탈출 '+best.wins+'회　·　최다 구조 '+best.max+'명</p><p>이 작품은 2050년의 가상 여수에서 벌어지는 이야기입니다. 등장인물과 지리, 통행 조건, 배편은 창작한 설정입니다.</p><div class="credit">사진 제공　여수시 여수관광문화 · <a href="https://www.kogl.or.kr/info/licenseType1.do" target="_blank" rel="noopener">공공누리 제1유형</a><br>기록 사진과 원경 자료는 크기를 조정해 WebP로 변환했습니다. 원경 일부는 산과 해안선을 따라 입체 배경에 배치했습니다.<br>'+[...credits.photos,...credits.views].map(([k,id,title,url])=>'<a target="_blank" rel="noopener" href="'+url+'">'+k+'　'+title+' #'+id+'</a>').join('<br>')+'<p>실제 거리 경로의 도로와 건물 윤곽　<a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">© OpenStreetMap 기여자 · ODbL 1.0</a><br>가공한 자료는 <a target="_blank" rel="noopener" href="https://github.com/gmlduqzhd123-lab/2050ys/blob/main/src/hanjae35.json">src/hanjae35.json</a>에 같은 조건으로 공개합니다.</p><p>표면 질감과 하늘　<a target="_blank" rel="noopener" href="https://polyhaven.com/license">Poly Haven · CC0</a><br>'+credits.materials.map(n=>'<a href="https://polyhaven.com/a/'+n+'" target="_blank" rel="noopener">'+n.replaceAll('_',' ')+'</a>').join(' · ')+'</p>인물 얼굴과 손　<a href="https://static.makehumancommunity.org/about/license.html" target="_blank" rel="noopener">MakeHuman · MPFB</a> / OnlyTheGhosts · CC0<br>머리카락 및 얼굴 질감　<a href="https://static.makehumancommunity.org/assets/assetpacks.html" target="_blank" rel="noopener">MakeHuman Community · hair01 / skins02</a> · Elvs, Cortu, RehmanPolanski, Toigo, OnlyTheGhosts · CC0<br><a href="https://mocap.cs.cmu.edu/" target="_blank" rel="noopener">CMU Graphics Lab Motion Capture Database</a> · NSF #0196217 · 02_01 / 02_03 · Bruce Hahne BVH 변환 · 보행과 달리기 각도 재구성<br>Three.js · MIT　/　Black Han Sans · SIL OFL 1.1</div>'+ret)
}
export function mapPanel(s){
 let pin=goal(s),pts=k=>[sites[k][0]*1.92+106,sites[k][1]*1.75+238],coords=k=>pts(k).join(','),path=routeTo(s,pin)
 let links=roads.map(r=>{
 let on=path.join('').includes(r.id)||path.slice().reverse().join('').includes(r.id),closed=r.id===s.closed||r.id==='DF'&&!unlimited(s)&&!passageOpen(s)&&s.area!=='DF'
 return '<polyline data-edge="'+r.id+'" points="'+coords(r.a)+' '+coords(r.b)+'" stroke="'+(closed?'#d78362':on?'#ffcc8b':'#4f696b')+'" stroke-width="'+(on?4:2)+'" '+(r.id==='DF'?'stroke-dasharray="8 8"':'')+'/>'
 }).join('')
 let nodes=ids.map(k=>{
 let [x,y]=pts(k),c=s.team.includes(k)?'#a1e5cc':pin===k?'#ffc38a':'#d9ded4'
 const visited=s.area===k||s.team.includes(k)||s.known14?.includes(k)||s.seen.includes(k)||pin===k
 let risk=s.echoes.some(e=>e.room===k)||s.intel[k]?.danger&&s.tick-s.intel[k].at<900
 return (risk?'<circle cx="'+x+'" cy="'+y+'" r="26" fill="#e363413d" stroke="#ff7651" stroke-width="3"/>':'')+'<g data-pin="'+k+'" opacity="'+(visited?1:.68)+'" transform="translate('+x+' '+y+')" fill="'+c+'"><circle r="19" fill="#132428" stroke="'+c+'" stroke-width="2"/><text y="6">'+(s.team.includes(k)?'✓':pin===k?'◆':k)+'</text><text y="41" stroke="#0d181a" stroke-width="5" paint-order="stroke">'+sites[k][4]+'</text></g>'
 }).join('')
 return '<div class="pane wide"><header><b id="mapClock">여수 구항　·　'+stamp(s)+'</b>'+button('close','닫기　×','','plain')+'</header><p data-objective></p>'+routeCard17(s,button)+'<div id="chart"><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg"><path d="M0 263 Q85 314 167 266 T371 258 L528 91 L640 240 V300 H0" fill="#173337"/>'+links+'<g text-anchor="middle" font-size="18" font-weight="bold">'+nodes+'</g>'+connections(s,pts)+overlay(s)+'<circle id="here" r="7" fill="#ef6b43" stroke="white" stroke-width="2" cx="'+(106+s.x*1.92)+'" cy="'+(238+s.z*1.75)+'"/></svg></div>'+'<small class="legend20">● 내 위치　◆ 목적지　✓ 합류　점선은 잔교</small><div class="mapModes">'+button('neighbourhood','주변 골목')+button('chart','지도 확대 · 축소')+'</div>'+contextLine(s)+navDetail(s)+'<p>● 현재 위치　 /　 목적지를 선택하면 방향을 안내합니다. '+(s.started?'시간 진행 중 · 붉은 원은 최근 위험':'출발 후 경로를 선택하세요.')+'</p><div id="routes">'+ids.map(k=>button('pin:'+k,k+' '+sites[k][4],(people[k]?(s.team.includes(k)?'합류':who(s,k)):k==='C'?'샛길':k==='F'?'탑승':'시작')+' · '+routeInfo(s,k).eta+'초'+(s.archivist?' · '+(s.evidence.includes(k)?'✓ ':'')+venues[k][0]:''))).join('')+'</div><p id="tide"></p><p id="estimate"></p>'+listJobs(s,button)+itinerary(s)+button('align31','목표 방향으로 보기')+button('auto','가까운 목표 자동 안내','목적지 해제')+'</div>'
}
export function endPane(s,training=false){
 let late=s.finish==='late',win=s.finish==='escape'
 let cast=s.team.map(k=>homeOf(s,k)).sort().join('')
 let title=win?endings[conclusion(s)][0]:late?'배가 떠났다':'붙잡혔다'
 let missing=Object.keys(people).filter(k=>!cast.includes(k)).map(k=>people[k]).join(' · ')
 if(s.rescueRun&&win)title=s.callDone?s.bonusSeat?'명단 대조 · 추가 구조':'구조 무전 성공':'탈출 성공 · 송신 미완료'
 let line=s.drill?'연습에서 처치한 감염자 '+s.killLog.length+'명. 초점을 유지하거나 거리를 벌려 보세요.':win?endings[conclusion(s)][1]:late?'20시 50분. 난간 너머로 마지막 배가 사라졌다. 승선 시간을 남겨 두자.':'발소리가 너무 가까웠다. 다음에는 미리 몸을 낮추거나 달려서 거리를 벌려 보자.'
 if(s.rescueRun&&win)line=s.callDone?'구조 신호를 보낸 뒤 동료와 무사히 탑승했습니다.':'등대에 도착했지만 구조 신호를 보내지 못했습니다. 지도에서 무전기 먼저를 선택하세요.'
 if(win&&missing&&!s.trial)line+=' 항구에 남은 사람은 '+missing+'.'
 if(win&&s.delivery?.length)line+=' '+afterword(s)
 if(win&&s.links?.length)line+=' 윤슬이 지도에 새로 찾은 통로 '+s.links.length+'곳을 그려 다음 배에 남겼다.'
 if(win&&s.cleaned)line+=' 복원한 가족사진 뒤에 새로운 승선 날짜가 적혔다.'
 if(win)line+=' '+s.team.map(k=>finales[homeOf(s,k)]).join(' ')
 return pane('여수 구항　 /　 '+stamp(s)+'　 /　 '+(win?'탈출 성공':'구조 중단'),title,'<p id="finaltext">'+line+'</p>'+(s.won?.length?'<p class="medals">✦ '+s.won.map(k=>awards[k][0]).join('　·　')+'</p>':'')+report17(s)+routeReport(s)+routeDiagram(s)+'<p>처치 '+s.killLog.length+'　·　신호 '+s.stamps.length+' / 6　·　발견 '+s.discovered.length+'종　·　'+s.xp+' XP</p><p>동행　'+(s.team.map(k=>who(s,k)).join(' · ')||'없음')+'　 /　'+s.team.length+'명</p>'+(!win?button('retry','안전 지점에서 재시도','','primary')+button('backups','이전 구역 선택'):'')+(s.rescueRun?button('rescueMenu','다른 구조 신호 선택'):'')+(training?button('repeat',s.trial?'같은 도전 다시 하기':'이 챕터 다시 하기','본편 보존',win?'primary':''):button('newAsk','새 본편 시작','',win?'primary':''))+button('home','제목 화면으로'))
}
