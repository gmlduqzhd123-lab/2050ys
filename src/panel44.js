import {afterText44,locks44,outcomes44,leftRecord44} from './aftermath44.js'
import {archiveCount43} from './campus43.js'
import {compass44,meter44,aerial44,noClock44,seconds44,moved44} from './storm44.js'
import {crewAt44,crews44,served44,third44,support44} from './shelter44.js'
import {story44,chapters44,chapter44,circuits44,tag44,helped44,sign44,reply44,trace44,answer44,track44,channel44,crest44,shapes44} from './fourth44.js'
import {mission44,percent44} from './weather44.js'
import {target44} from './guide44.js'

export function invite44(d,b){
 const a=d.road33,c=a.fourth44
 if(d.seat>=0||d.flight43?.active){
  const note='이동 수단에서 내린 뒤 학교 임무를 선택하세요.'
  return mission44(a)?b('resume','이동 수단으로 돌아가기',note,'primary'):'<p>'+note+'</p>'
 }
 if(c?.step===10)return b('signal44:end','네 번째 신호 · 결말 다시 보기','새 이야기로 다시 시작할 수도 있어요.')
 if(c){
  const next=(c.step+1)+'/10 · '+chapter44(c)
  if(c.parked)return b('signal44:back','네 번째 신호 이어하기',next,'primary')
  return b('resume',next,target44(a)?.goal,'primary')+b('signal44:park','다른 임무 보기','지금까지의 단서와 남은 시간을 저장합니다.')
 }
 const image=globalThis.files?.signal44||'assets/signal44.webp'
 return '<div class="brief43 choice44"><img src="'+image+'" alt="">'+b('signal44:info',story44,'새 이야기 · 야간 수색과 헬기 구조','primary')+'</div>'
}
export function opening44(d,b,pane){
 return pane('여수한려초등학교　/　구조 무전',story44,
  '<div class="label43"><small>22시 14분 · 수신 04</small>“여수, 여기는 귀항선. 들리면 불빛으로 답해주세요.”</div>'+
  '<p>도착하기로 한 팀은 셋. 그런데 교정 너머에서 네 번째 신호가 들어옵니다. 정전된 학교에서 단서를 찾고 한려관을 구호소로 바꾸세요.</p>'+
  '<p>10장 · 결말 5개 · 교내 전투 없음<br>기존 임무는 그대로 남습니다. 두 모드 모두 같은 결말을 볼 수 있어요.</p>'+
  '<div class="tiles43 two43">'+b('signal44:start','폭풍 속으로','마지막 구조 작전 90초 · 전지 사용','suggest43')+
  b('signal44:free','천천히 탐험','시간제한 없음 · 밝은 실내 · 전지 무제한')+'</div>'+
  '<div class="bottom43">'+b('result35','돌아가기')+'</div>','task43 chapter44')
}
export function journal44(a){
 const c=a.fourth44,t=target44(a)
 return '<div class="log44"><b>'+story44+'　'+(c.step+1)+'/10</b><p>'+chapter44(c)+' · '+(t?.goal||'')+'</p>'+
  (c.grid?'<p>예비 전력　'+circuits44[c.grid]+' · 전지 '+percent44(c)+'%<br>손전등을 꺼 두면 충전됩니다.</p>':'')+
  (c.supply==='road'?'<p>정문 밖 수송 · '+(moved44(c)?'추가 장비 확보':c.step>6?'도보 수송 완료':'이동 수단으로 '+Math.max(1,Math.ceil(14-c.ride))+' m 더 이동하면 장비 추가')+'</p>':'')+
  (c.step>=5?'<p>한려관　'+c.base+'/3곳 준비 · 구호품 전달　'+served44(c)+'/3팀</p>':'')+
  (c.step>=4?'<p>호출　'+sign44(c)+' → 응답　'+reply44(c)+'</p>':'')+
  (c.assist||c.free?'<small>제한 시간과 전지 소모가 없습니다.</small>':'')+'</div>'
}
const marker=(t,n)=>'<div class="label43"><small>'+t+'</small>'+n+'</div>'
const pulse=(lengths,legend)=>'<div class="morse44" role="img" aria-label="'+legend+' · '+lengths.join(' ')+'">'+lengths.map(x=>'<i class="'+(x==='길게'?'long':'')+'"></i>').join('')+'</div>'
// 교실 녹화는 개인 사진 대신 게임 속 복도 벽화와 수납장을 그린 네 장으로 재생한다.
const reel44=(c,i)=>{
 const shape=crest44(c)[i],x=[16,80,125,46][i]
 return '<svg aria-hidden="true" viewBox="0 0 336 114" class="frame44"><rect width="336" height="114" fill="#16272b"/><path fill="#385259" d="M0 0H336V92L0 79Z"/><path fill="#879590" d="M0 0H266L239 79H0Z"/><g transform="translate('+x+' 0)"><path d="M-25 0H135V64H-25Z" fill="#23404a"/><path fill="#437475" d="M-25 45L53 23L135 42V64H-25Z"/>'+
 ['<path d="M18 57L49 9L80 57Z" fill="#f7c476"/><path d="M68 57L92 24L116 57Z" fill="#d88552"/>','<circle cx="74" cy="34" r="23" fill="#efd696"/>','<path d="M31 13H78V57H31Z" fill="#9ed0c9"/>'][shape]+
 '<path fill="#ab8157" d="M-24 49H26V60H-24ZM-24 66H130V87H-24Z"/><path stroke="#352e27" d="M26 70V87M78 70V87"/><path stroke="#f1dcb4" stroke-width="2" d="M-24 65H130M-4 74H6M48 74H58M98 74H108"/></g>'+
 '<path stroke="#edf7ee" fill="none" d="M9 21V8H24 M309 8H327V22 M327 92V105H312 M9 92V105H24"/><text x="254" y="23" fill="#effff6" font-size="11" font-family="monospace">22:13:4'+i+'</text></svg>'
}
export function runFilm44(layer,c){
 const wrap=layer.querySelector('.film44'),control=wrap?.querySelector('button[data-action]')
 if(!control||c.paused)return
 let i=c.film
 const timer=setInterval(()=>{
  if(!wrap.isConnected){clearInterval(timer);return}
  if(document.hidden)return
  i=(i+1)%4
  wrap.querySelector('.frame44').outerHTML=reel44(c,i)
  wrap.querySelector('small').textContent=(i+1)+' / 4 · '+shapes44[crest44(c)[i]]
  control.dataset.action=tag44(c,'pause'+i)
 },1650)
 return ()=>clearInterval(timer)
}
export function retryPanel44(c,b,pane){
 return pane('마지막 90초　/　'+c.part+'개 점등','안개가 짙어졌어요',
  marker('구조 헬기','“상공에서 한 바퀴 더 돌겠습니다. 켜 둔 불빛은 보여요.”')+
  '<p>이미 켠 유도등과 구호소 준비는 그대로 유지됩니다. 지금 위치에서 남은 유도등을 켜 주세요.</p>'+
  '<div class="tiles43 two43">'+b(tag44(c,'retry'),'다시 도전','90초 다시 시작','suggest43')+b(tag44(c,'untimed'),'천천히 계속','시간제한 해제')+'</div>'+
  '<div class="bottom43">'+b('home','저장 후 제목 화면')+'</div>','task43 chapter44')
}
function evidence44(c,button,d){
 const help=helped44(c),pick=(id,title,description='',yes=false)=>button(tag44(c,id),title,description,yes&&help?'suggest43':'')
 const row=(...actions)=>'<div class="tiles43'+(actions.length===2?' two43':actions.length===1?' single44':'')+'">'+actions.join('')+'</div>'
 const choices=(a,b)=>row(pick(...a),pick(...b))
 const ask=text=>'<div class="question43">'+text+'</div>'
 switch(c.step){
 case 7:{
  if(c.part===1)return marker('시소 앞 · 구조 헬기 대기 중',noClock44(c)?'시간제한 없이 천천히 켜세요.':'구조를 요청한 뒤 90초 안에 유도등을 순서대로 켜세요. 시간 안에 못 켜도 그 자리에서 다시 도전할 수 있어요.')+
   ask('동쪽 골대 → 남은 불빛 두 곳. 바람에 따라 순서가 달라집니다.')+
   (support44(c,1)?'<p>공원팀이 반사판을 달아 멀리서도 불을 켤 수 있습니다.</p>':'')+
   row(pick('launch','구조 요청',noClock44(c)?'시간제한 없음':'90초 시작'))
  if(c.grid==='radio')return marker('중계기 전력 연결','수신기가 가장 강한 신호를 찾아냈습니다. 안테나를 '+compass44[aerial44(c)]+'쪽으로 고정하세요.')+row(pick('fix','자동으로 맞추기','신호 복구'))
  const strong=meter44(c),difference=(aerial44(c)+8-c.dial)%8
  return ask('안테나를 돌려 수신 강도가 100%인 곳에 고정하세요.')+
   '<div class="bearing44"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="39" fill="none" stroke="#81bdba" stroke-width="2" stroke-dasharray="1.2 9.01"/><path fill="#f9d291" d="M50 9L63 59L50 52L37 59Z" transform="rotate('+(c.dial*45)+' 50 50)"/><circle cx="50" cy="50" r="4" fill="#f6f8eb"/></svg><div><b>'+compass44[c.dial]+'　'+strong+'%</b><meter min="0" max="100" value="'+strong+'" aria-label="수신 강도"></meter><small>'+(help?'목표　'+compass44[aerial44(c)]:'버튼 한 번에 45도')+'</small></div></div>'+
   row(pick('ccw','왼쪽','',difference>4),pick('fix','고정','',!difference),pick('cw','오른쪽','',difference>0&&difference<=4))
 }
 case 8:return row(pick('ignite','유도등 켜기',noClock44(c)?'':seconds44(c)+'초 남음'))
 case 9:
  if(c.part===0)return marker('운동장 · 방수 주머니','“한려초에 계신 분께. 우리가 돌아갈 항구를 알려 주세요.” 배의 항해 일지에 마지막 쪽이 접혀 있습니다.')+row(pick('unseal','방수 주머니 열기','한려관에서 마지막 무전 보내기'))
  if(c.trace&&leftRecord44(d.road33)){
   const [,name,detail]=leftRecord44(d.road33)
   return marker(name,detail)+choices(['read','기록 챙기기','물품은 한 번만 받습니다.'],['shelve','추적 중단','무전대로 돌아가기'])
  }
  if(c.decide){
   const yes=['match',reply44(c),'',true],no=['either',sign44(c)]
   return marker('처음 방송실에서 주고받은 부호','귀항선에서 보낸 답신은 무엇이었나요? 지도에서 이전 무전을 확인할 수 있습니다.')+
    (answer44(c)?choices(yes,no):choices(no,yes))+row(pick('cancel','답신 선택으로 돌아가기'))
  }
  return choose44(d,pick)
 case 5:
  if(c.part===0)return marker('한려관 · 첫째 줄','젖은 신발 자국이 무대 쪽으로 이어집니다. 부두에서 온 사람들이 쉴 자리를 먼저 만드세요.')+row(pick('fold','의자 접고 침상 펴기',c.grid==='gym'?'전력이 들어와 구조팀이 무전대도 설치합니다.':'의자 두 줄을 접습니다.'))
  if(c.part===1)return ask('복도에서 가져온 무전기를 이곳에 두고 바다와 연결을 유지하세요.')+row(pick('table','무전대 설치','가운데 통로 비우기'))
  if(c.part===2)return marker('급수대','빈 물통을 가져왔습니다. 빗소리가 지붕을 울립니다.')+row(pick('water','물통 채우기'))
  return marker('대피소 개방 준비','침상과 무전대가 마련됐어요. 배식대를 펴면 한려관으로 세 팀이 들어옵니다.')+row(pick('dinner','배식대 펴기','한려관 열기'))
 case 6:{
  if(c.part===0||c.part===2){
   const list=crews44.map((q,i)=>c.served&(1<<i)?'':pick('call'+i,q.team,c.part?q.name:q.bonus)).filter(Boolean)
   return marker('남은 구호 상자 '+(2-served44(c))+'개',c.part?'다음으로 찾아갈 팀을 정하세요.':'세 팀이 왔는데 구호 상자는 두 개뿐입니다. 먼저 돕는 팀이 폭풍에 대비할 시간을 얻습니다.')+ask(c.part?'누구에게 남은 상자를 가져갈까요?':'어느 팀부터 도울까요?')+row(...list)
  }
  if(c.part===4){
   const q=crews44[third44(c)]
   return marker(q.team+' · '+q.name,'“저희한테 올 상자는 더 없나요?”')+ask('마지막 팀을 어떻게 도울까요?')+
    row(pick('share','지금 나누기','구호품을 나눠 쓰고 한 팀은 더 쉬게 합니다.'),pick('house','본관 수색',q.place+'에서 필요한 물품을 직접 찾아옵니다.'),pick('road','정문 밖 수송',d.road33.stroll35?'감염자 없음 · 차량 이용 시 장비 추가':'감염자 주의 · 차량 이용 시 장비 추가'))
  }
  const q=crewAt44(c)
  if(c.part===5&&c.supply==='road')return marker('수송 지점 · '+q.team,moved44(c)?'이동 수단으로 더 많은 장비를 옮길 수 있어요.':'걸어서도 보급품을 옮길 수 있어요. 가거나 돌아올 때 차나 오토바이로 14 m 이상 달리면 세 팀의 지원을 모두 받습니다.')+row(pick('cargo','구호품 챙기기','한려관으로 돌아가기'))
  if(c.part===5)return marker(q.place,'선반에 남은 구호품을 찾았습니다. 빗줄기가 굵어지기 전에 한려관으로 돌아가세요.')+row(pick('pack',q.item+' 챙기기'))
  return marker(q.team+' · '+q.name,'“'+q.need+'”')+(c.part===6?row(pick('kit'+third44(c),q.item+' 건네기')):
   ask('상자에서 필요한 물품을 꺼내 주세요.')+row(...crews44.map((n,i)=>pick('kit'+i,n.item,'',n===q))))
 }
 case 0:
  return marker('유리문에 비친 불빛','부두, 공원, 고개. 약속한 세 번의 빛이 멎고 한참 뒤, 바다 쪽에서 긴 빛이 한 번 더 번졌다.')+
   pulse(['짧게','짧게','짧게','길게'],'네 번째 신호')+ask('“귀항선입니다. 곧 학교에 불이 꺼집니다. 한려관을 열어주세요.”')+row(pick('receive','무전 수신','손전등 켜기'))
 case 1:
  return marker('남은 전지 1개','전력을 한 곳에만 보낼 수 있어요. 다른 곳은 직접 찾아가 도와야 합니다.')+
   ask('어디에 불을 밝힐까요?')+row(pick('hall','복도등','계단과 복도를 환하게'),pick('radio','무전 중계기','답신 분석과 폭풍 속 수신 지원'),pick('gym','한려관','구조팀의 구호소 준비 지원'))
 case 2:{
  const n=c.film
  return ask('녹화를 멈추고 삼각 무늬가 보이는 장면을 저장하세요.')+'<div class="film44"><div>'+reel44(c,n)+'<small>'+(n+1)+' / 4 · '+shapes44[crest44(c)[n]]+'</small></div>'+
   (c.paused?row(pick('before','이전'),pick('capture','장면 저장','',n===track44(c)),pick('after','다음')):row(pick('pause'+n,'일시 정지','멈춘 뒤 한 장씩 이동 가능')))+'</div>'+
   (c.paused?'<div class="guide44">'+pick('play','다시 재생')+(help?'삼각 무늬는 '+(track44(c)+1)+'번째 장면이에요.':'')+'</div>':'')
 }
 case 3:
  if(!c.part)return marker('복도 · 녹화 속 벤치','나무 틈새로 수첩 한 귀퉁이가 삐져나와 있습니다. 표지에 삼각 무늬와 작은 배가 그려져 있어요.')+row(pick('drawer','밑칸 열기','전파 수첩과 새 전지 챙기기'))
  if(c.part===1)return marker('2층 도서실','창에 우리 손전등과 배의 불빛이 겹칩니다. 블라인드 아래로 들어오는 빛을 맞춰 보세요.')+row(pick('raise','블라인드 걷기'))
  if(c.part===2)return marker('바다 쪽 불빛',trace44(c).join('　·　'))+pulse(trace44(c),'귀항선')+row(pick('trace','수첩에 기록','나무 계단 아래의 수신기 찾기'))
  return marker('전파 수첩',trace44(c).join('　·　'))+ask('두 칸 중 창가에서 본 신호와 같은 쪽을 선택하세요.')+
   choices(...[0,1].map(i=>['slot'+i,(i?'오른쪽':'왼쪽')+' 칸'+pulse(trace44({seed:i*4}),'신호'),trace44({seed:i*4}).join(' '),channel44(c)===i]))
 case 4:
  if(!c.part)return marker('귀항선의 호출 부호 · '+sign44(c),'“이름은 다음 이름으로, 숫자는 하나 더해서.” 수첩에 적힌 약속입니다. 응답은 ‘'+reply44(c)+'’여야 해요.')+row(pick('send','응답 요청',sign44(c)))
  return marker('발신 기록　'+sign44(c),'응답 약속　'+reply44(c)+(c.grid==='radio'?'<br>중계기 분석　'+(answer44(c)===0?'두 번째':'첫 번째')+' 신호는 녹음이 반복되고 있어요.':''))+
   ask('어느 쪽이 배에서 보낸 답신일까요?')+choices(...[0,1].map(i=>['band'+i,(i?'두 번째':'첫 번째')+' 답신','“'+(i===answer44(c)?reply44(c):sign44(c))+'”',i===answer44(c)]))
 }
 return ''
}
export function page44(d,b,pane,feedback){
 const a=d.road33,c=mission44(a),t=target44(a)
 if(!c||!t)return ''
 const body=evidence44(c,b,d)
 if(!body)return ''
 const progress=chapters44.map((_,i)=>'<i class="'+(i<c.step?'done':i===c.step?'next':'')+'"></i>').join('')
 return pane(t.short+'　/　'+(c.step+1)+'장 · 총 10장',chapter44(c),'<div class="stages43" aria-hidden="true">'+progress+'</div>'+body+
  (feedback?.note?'<div role="status" class="feedback43'+(feedback.wrong?' bad':'')+'">'+feedback.note+'</div>':'')+
  '<div class="bottom43">'+b('resume','둘러보기')+(c.assist?'<span>도움 켜짐</span>':b(tag44(c,'aid'),'쉬운 진행 켜기','단서 표시 · 제한 해제'))+'</div>','task43 chapter44')
}

function choose44(d,pick){
 const a=d.road33,n=archiveCount43(a),locked=locks44(a)
 const actions=outcomes44.map(([,label],i)=>locked[i]?i===4?pick('trace','바다 기록 추적',n+'/3 · 남은 단서 위치 안내'):i===2?pick('verify','호출 부호 확인','귀항선과 다시 연결'):'<span class="lock44">'+locked[i]+'</span>':pick('end'+i,label,'답신 보내고 마치기')).join('')
 return marker('마지막 무전','“여기는 귀항선. 이제 어디에 불을 밝힐까요?”')+
  '<div class="tiles43 two43 choose44">'+actions+'</div>'
}
export function epilogue44(d,b,pane,saved=[]){
 const a=d.road33,c=a.fourth44
 if(c?.step!==10)return ''
 const [title,,line]=outcomes44[c.ending]
 const found=outcomes44.map((_,i)=>saved.includes(i)||!!(c.endings&(1<<i)))
 const count=found.filter(Boolean).length
 const elapsed=Math.floor(c.age/30),minutes=Math.floor(elapsed/60)+'분 '+elapsed%60+'초'
 return pane(story44+'　/　결말 '+count+'개 발견',title,
  marker('이튿날 아침 · 여수',line)+'<p>'+afterText44(c)+'</p>'+
  '<dl class="score44"><div><dt>구조팀 지원</dt><dd>'+served44(c)+' / 3</dd></div><div><dt>유도등</dt><dd>3 / 3</dd></div><div><dt>바다 기록</dt><dd>'+archiveCount43(a)+' / 3</dd></div></dl>'+
  '<p>정전 후 활동 '+minutes+' · '+(c.free?'천천히 탐험':c.assist?'쉬운 진행':c.retries?'재도전 '+c.retries+'회':'첫 구조 성공')+'</p>'+
  '<details><summary>발견한 결말　'+count+' / 5</summary><ol>'+found.map((yes,i)=>'<li>'+(yes?outcomes44[i][0]:'아직 받지 못한 답신')+'</li>').join('')+'</ol></details>'+
  '<div class="tiles43 two43">'+b('resume','학교 둘러보기','구호소에 머물기')+b('signal44:info','다른 결말에 도전','시작할 때 단서 순서가 바뀝니다.')+'</div>'+
  '<div class="bottom43">'+b('home','저장 후 제목 화면')+b('result35','학교 임무 결과 보기')+'</div>','task43 chapter44')
}
