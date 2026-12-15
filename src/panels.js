import {ids,sites,roads,targets,goal,routeTo,center,clock,pierOpen} from './rules.js'
import credits from './credits.json'
export const $=k=>document.getElementById(k)
export const button=(cmd,title,sub='',c='')=>'<button class="'+c+'" data-action="'+cmd+'">'+title+(sub?'<em>'+sub+'</em>':'')+'</button>'
export const pane=(head,title,body,extra='')=>'<div class="pane '+extra+'"><div class="over">'+head+'</div><h2>'+title+'</h2>'+body+'</div>'
const ret=button('back','돌아가기','ESC','ret')
export const people={B:'해진',D:'은호',E:'소라'}
const bio='기록원 해진 · 공연 기사 은호 · 안내원 소라'
export const keyLabels={KeyW:'앞으로',KeyS:'뒤로',KeyA:'왼쪽',KeyD:'오른쪽',KeyQ:'사진',KeyE:'조사',KeyM:'지도',KeyC:'자세',KeyL:'조명',KeyP:'정지',KeyF:'길 찾기'}
export function displayKeys(settings,c){return (settings.keys[c]||c).replace(/^Key/,'').replace('Digit','')}
export function menu(load){
 return '<main><div class="brand">YEOSU &nbsp; / &nbsp; 34°44′ N</div><h1><b>2050</b>뒤틀린 여수</h1><p class="story">마지막 배가 떠나기까지 10분.<br>세 사람의 목소리가 구항에 남아 있다.</p>'+
 (load?button('continue','<i></i>이어하기','','play'):'')+button(load?'newAsk':'new','<i></i>새 게임','','play')+
 '<nav>'+button('help','플레이 방법')+button('settings','환경 설정')+button('credits','기록과 출처')+'</nav></main><footer>여수 구항　 /　 1인용 생존 어드벤처</footer>'
}
export function help(settings){
 return pane('플레이 방법','마지막 배에 오르기','<p>거북선 앞의 등불로 걸어가 사진과 풍경을 비교하세요. 광장에서는 시간이 흐르지 않습니다. 출발 후에는 두 명 이상과 등대에서 8초간 탑승해야 합니다.</p><p>'+bio+' 중 누구를 먼저 만날지는 지도를 열어 정하세요. 방송으로 빨리 부르면 45초 뒤 다른 구역으로 좀비가 몰립니다.</p><p>발소리가 들리면 몸을 낮추거나 달려서 거리를 벌리세요. 시야 밖에서 3초를 버티면 추격이 끝납니다.</p>'+
 [['이동과 달리기','WASD · Shift / 왼쪽 스틱 끝'],['시점','드래그 · 방향키'],['사진과 조사','Q · E'],['목표 방향 정렬','F · 방향 버튼'],['지도와 경유지 지정','M'],['웅크리기 · 손전등','C · L'],['정지 · 뒤로','P · Esc']].map(([a,b])=>'<div class="line"><span>'+a+'</span><span>'+b.replace(/\b[QEFMCLP]\b/g,x=>displayKeys(settings,'Key'+x)).replace('WASD',['W','A','S','D'].map(k=>displayKeys(settings,'Key'+k)).join(''))+'</span></div>').join('')+'<p>상호작용은 한 번 누르면 진행합니다. 움직이거나 취소하면 중단됩니다. 모바일은 가로 화면을 권장합니다.</p>'+ret)
}
export function settingsPanel(o){
 let toggles=[['mute','소리 끄기'],['voice','기기에 설치된 한국어 음성 사용'],['invert','시점 상하 반전'],['toggle','달리기 전환 방식'],['reduced','화면 흔들림 제거'],['read','사진 확대 중 시간 정지'],['guidance','길 안내 표시']]
 return pane('환경 설정','화면과 조작','<label>시점 감도<input data-setting="sens" type="range" min="0.35" max="2.1" step="0.05" value="'+o.sens+'"></label>'+
 toggles.map(([k,n])=>'<label>'+n+'<input data-setting="'+k+'" type="checkbox" '+(o[k]?'checked':'')+'></label>').join('')+
 '<label>화질 · 다음 실행부터<select data-setting="quality"><option value="auto">기기 기준</option><option value="high" '+(o.quality==='high'?'selected':'')+'>높음</option><option value="low" '+(o.quality==='low'?'selected':'')+'>절약</option></select></label>'+
 button('rebind','키 변경','키보드')+ret)
}
export function bindings(o){
 return pane('환경 설정','키 변경','<p id="keyNote">동작을 선택하고 새 영문 키를 누르세요.</p>'+Object.entries(keyLabels).map(([k,v])=>button('bind:'+k,v,displayKeys(o,k))).join('')+button('clearKeys','기본 키 복구')+ret)
}
export function creditPanel(best){
 return pane('기록과 출처','항구에 남은 기록','<p>탈출 '+best.wins+'회　·　최다 구조 '+best.max+'명</p><p>이 작품은 2050년의 가상 여수에서 벌어지는 이야기입니다. 등장인물과 지리, 통행 조건, 배편은 창작한 설정입니다.</p><div class="credit">사진 제공　여수시 여수관광문화 · <a href="https://www.kogl.or.kr/info/licenseType1.do" target="_blank" rel="noopener">공공누리 제1유형</a><br>기록 사진은 화면 크기에 맞춰 축소하고 WebP로 변환했습니다.<br>'+credits.photos.map(([k,id,title,url])=>'<a target="_blank" rel="noopener" href="'+url+'">'+k+'　'+title+' #'+id+'</a>').join('<br>')+'<p>표면 질감과 하늘　<a target="_blank" rel="noopener" href="https://polyhaven.com/license">Poly Haven · CC0</a><br>'+credits.materials.map(n=>'<a href="https://polyhaven.com/a/'+n+'" target="_blank" rel="noopener">'+n.replaceAll('_',' ')+'</a>').join(' · ')+'</p>인물 얼굴　<a href="https://static.makehumancommunity.org/about/license.html" target="_blank" rel="noopener">MakeHuman · MPFB</a> / OnlyTheGhosts · CC0<br>Three.js · MIT　/　Black Han Sans · SIL OFL 1.1</div>'+ret)
}
export function mapPanel(s){
 let pin=goal(s),pts=k=>[sites[k][0]*1.92+106,sites[k][1]*1.75+238],coords=k=>pts(k).join(','),path=routeTo(s,pin)
 let links=roads.map(r=>{
 let on=path.join('').includes(r.id)||path.slice().reverse().join('').includes(r.id),closed=r.id==='DF'&&!pierOpen(s.tick/30)
 return '<polyline points="'+coords(r.a)+' '+coords(r.b)+'" stroke="'+(closed?'#d78362':on?'#ffcc8b':'#4f696b')+'" stroke-width="'+(on?4:2)+'" '+(r.id==='DF'?'stroke-dasharray="8 8"':'')+'/>'
 }).join('')
 let nodes=ids.map(k=>{
 let [x,y]=pts(k),c=s.team.includes(k)?'#a1e5cc':pin===k?'#ffc38a':'#d9ded4'
 return '<g data-pin="'+k+'" transform="translate('+x+' '+y+')" fill="'+c+'"><circle r="19" fill="#132428" stroke="'+c+'" stroke-width="2"/><text y="6">'+(s.team.includes(k)?'✓':k)+'</text><text y="41" stroke="#0d181a" stroke-width="5" paint-order="stroke">'+sites[k][4]+'</text></g>'
 }).join('')
 return '<div class="pane wide"><header><b>여수 구항　·　'+clock(s.tick)+'</b>'+button('close','닫기　×','','plain')+'</header><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg"><path d="M0 263 Q85 314 167 266 T371 258 L528 91 L640 240 V300 H0" fill="#173337"/>'+links+'<g text-anchor="middle" font-size="18" font-weight="bold">'+nodes+'</g><circle id="here" r="7" fill="#ef6b43" stroke="white" stroke-width="2" cx="'+(106+s.x*1.92)+'" cy="'+(238+s.z*1.75)+'"/></svg><p>● 현재 위치　 /　 목적지를 선택하면 방향을 안내합니다. '+(s.started?'지도에서도 시간이 흐릅니다.':'광장 연습 중입니다.')+'</p><div id="routes">'+ids.map(k=>button('pin:'+k,k+' '+sites[k][4],people[k]?(s.team.includes(k)?'합류':people[k]):k==='C'?'샛길':k==='F'?'탑승':'시작')).join('')+'</div><p id="tide"></p>'+button('auto','가까운 목표 자동 안내','목적지 해제')+'</div>'
}
export function endPane(s){
 let late=s.finish==='late',win=s.finish==='escape',perfect=s.team.length===3
 let title=win?(perfect?'마지막 방송':'빈자리'):late?'배가 떠났다':'붙잡혔다'
 let missing=Object.keys(people).filter(k=>!s.team.includes(k)).map(k=>people[k]).join(' · ')
 let line=win?(perfect?'세 목소리가 하나의 출항 방송으로 이어졌다. 물에 비친 불빛이 처음으로 등대와 나란해졌다.':'승선부에 남은 빈칸 하나. '+missing+'의 목소리가 들어갈 자리에서 파도만 들렸다.'):late?'20시 50분. 난간 너머로 마지막 배가 사라졌다. 탑승에도 8초가 필요하다.':'발소리가 너무 가까웠다. 다음에는 미리 몸을 낮추거나 달려서 거리를 벌려 보자.'
 return pane('여수 구항　 /　 '+clock(s.tick)+'　 /　 '+(win?'탈출 성공':'구조 중단'),title,'<p id="finaltext">'+line+'</p><p>동행　'+(s.team.map(k=>people[k]).join(' · ')||'없음')+'　 /　'+s.team.length+'명</p>'+(!win?button('retry','안전 지점에서 재시도','','primary'):'')+button('new','처음부터 다시',win?'새 기록':'',win?'primary':'')+button('home','제목 화면으로'))
}

