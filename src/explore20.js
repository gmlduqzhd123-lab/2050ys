import {button as b,pane} from './panels.js'
import {adventure,photoWalk,classTitle} from './wording40.js'
import {sites} from './rules.js'
export const lessons={
 A:['거북선 주변의 빛과 그림자를 살펴보세요.','사진에서 거북선 아래가 밝은 까닭으로 알맞은 것은?',['밝은 한낮이다','밤에 배 아래쪽을 비추고 있다','눈이 내린다'],1,'검은 하늘과 선체 아래 노란빛이 함께 보여요.','배 주변의 불빛은 길을 찾는 사람에게 어떤 도움이 될까요?'],
 B:['지붕을 받치는 부분을 살펴보세요.','처마 아래에 반복해서 보이는 것은?',['여러 줄의 기둥','솟아오른 돛','유리 진열대'],0,'긴 지붕 아래 기둥이 여러 줄로 늘어서 있어요.','기둥 사이를 지나면 어떤 풍경이 보일지 그려 보세요.'],
 C:['골목 끝과 담장의 그림을 찾아보세요.','사진에서 바다 쪽으로 가려면 어떻게 움직여야 할까요?',['계단을 올라간다','다리를 건넌다','담장을 따라 내려간다'],2,'담장을 따라 내리막길이 이어지고 멀리 바다가 보여요.','길을 모르는 친구에게 나비 그림을 이용해 방향을 알려 주세요.'],
 D:['물과 산책로가 만나는 곳을 관찰하세요.','사진에서 물가의 경계를 표시하는 것은?',['기찻길','하얀 난간','건물의 지붕'],1,'사진 오른쪽 물가를 따라 밝은 난간이 이어져요.','산책로의 나무와 난간이 각각 어떤 역할을 하는지 말해 보세요.'],
 E:['전시관 벽과 창의 모양을 찾아보세요.','사진 속 건물을 구분하는 단서는?',['밝은 벽에 작은 네모 창','붉은 기와와 둥근 기둥','천막과 좌판'],0,'전시관 벽 위쪽에 작은 네모 창이 줄지어 보여요.','건물의 모습을 세 가지 낱말로 표현해 보세요.']
}
export const stops=Object.keys(lessons)
const name=k=>sites[k][4],photo=k=>'<img src="'+(window.files?.[k]||'assets/'+k+'.webp')+'" alt="'+name(k)+' 기록 사진">'
export const clean20=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
export function explorer20(lesson=true,selection=stops,restored=[]){
 return {lesson,selection:[...selection],done:lesson?[]:restored.filter(k=>stops.includes(k)),notes:{},attempts:{},index:0}
}
const moreHelp={
 A:'하늘의 색과 배 아래 노란빛을 비교해 보세요.',
 B:'긴 지붕 바로 아래에서 땅까지 이어지는 모양을 세어 보세요.',
 C:'바다가 보이는 쪽으로 계단이 높아지나요, 낮아지나요?',
 D:'산책로를 따라 이어진 밝은 선의 모양을 살펴보세요.',
 E:'벽의 색과 창문의 모서리를 함께 살펴보세요.'
}
export function markAnswer(x,id){
 const k=x.selection[x.index]
 if(!lessons[k]||!Number.isInteger(id)||!lessons[k][2][id])return false
 x.attempts[k]=(x.attempts[k]||0)+1
 if(id!==lessons[k][3])return false
 if(!x.done.includes(k))x.done.push(k)
 return true
}
export const newStudent=x=>b('student21',x.classroom?'다음 학생':'새로 탐험하기','현재 기록 지우기')
export function studentCheck(classroom=true){
 return pane(classroom?'공용 기기':adventure,classroom?'다음 학생이 시작할까요?':'기록을 지우고 다시 탐험할까요?','<p>선택한 장소와 글자 크기는 그대로 두고, 이번 탐험의 메모와 답변을 모두 지워요. 저장한 활동지 파일과 인쇄물은 직접 챙겨 주세요.</p>'+b('cancelStudent21','돌아가기')+b('clearStudent21','기록 지우고 새로 시작'))
}
export const selectedStops=root=>Array.from(root.querySelectorAll('[data-stop20]:checked'),node=>node.dataset.stop20)
export function refreshStops(root){
 const count=selectedStops(root).length
 const output=root.querySelector('#classLink20')
 if(output){output.hidden=true;output.value=''}
 root.querySelector('#classHelp20').textContent=count?count+'곳 선택 · 풍경을 살펴보고 기록 사진과 비교해 보세요.':'탐험할 장소를 한 곳 이상 골라 주세요.'
 for(const el of root.querySelectorAll('[data-action="tour20"],[data-action="share20"]'))el.disabled=!count
}
export const boardLabel=x=>x.board?'기본 크기로 보기':'큰 글씨로 보기'
export function boardButton(x){
 return '<button data-action="board21" aria-pressed="'+!!x.board+'">'+boardLabel(x)+'</button>'
}
export function teacher20(x,locked){
 const title=x.lesson?(locked?classTitle:adventure):photoWalk
 const intro=x.lesson?'기록 사진을 보고 어떤 단서를 찾았는지 이야기해 보세요. 2050년 여수는 상상으로 그린 모습이에요. 전투와 시간 제한 없이 천천히 둘러보세요.':'기록 사진과 게임 속 2050년 여수를 비교해 보세요. 다섯 곳의 사진을 복원하면 등대 전망 산책이 열립니다.'
 return pane(x.lesson?'① 장소 선택　② 사진 비교　③ 활동지':'여수의 기억',title,'<p>'+intro+'</p><div class="stops20">'+stops.map(k=>'<label>'+photo(k)+'<span><input type="checkbox" data-stop20="'+k+'" '+(x.selection.includes(k)?'checked':'')+'>'+name(k)+'</span></label>').join('')+'</div>'+
 '<p id="classHelp20" role="status">'+(x.lesson?'이름은 적지 마세요. 새로고침하면 기록이 사라지니 활동지를 먼저 저장하세요.':'복원 '+x.done.length+'/5')+'</p>'+b('tour20','선택한 곳 둘러보기','','primary')+
 (!x.lesson&&x.done.length===5?b('secret20','등대 전망 산책 · 열림'):'')+(x.lesson&&!window.files?b('share20','탐험 링크 복사')+'<textarea id="classLink20" aria-label="선택한 장소의 탐험 링크" readonly rows="3" hidden></textarea>':'')+(x.lesson?'<div class="schoolTools21">'+boardButton(x)+b('fullscreen','전체화면 전환')+'</div>'+(x.started?newStudent(x):''):'')+(locked?'':b('exitClass20','제목 화면으로')),'schoolCard20')
}
export function placeBar20(x,touch=false){
 const k=x.selection[x.index],book=x.done.includes(k)
 return '<aside id="tourBar20"><b>'+name(k)+' · '+(x.index+1)+' / '+x.selection.length+'</b><span>'+lessons[k][0]+'</span><nav>'+b('mapClass20','지도')+b('compare20',book?'다시 비교':'사진 비교',touch?'':'Space')+b('sheet20','활동지')+'</nav></aside>'
}
export function mapClass20(x){
 return pane('탐험 순서 · 지도에 표시된 거리는 실제와 달라요.',x.lesson?'여수 탐험 지도':'여수 산책 지도','<div class="trip20">'+x.selection.map((k,i)=>b('site20:'+k,(i+1)+'　'+name(k),x.done.includes(k)?(x.lesson?'✓ 관찰 완료':'✓ 복원 완료'):x.index===i?'현재 위치':'이동')).join('')+'</div>'+b('resumeClass20','풍경 보기')+b('sheet20','활동지')+b('resetClass20',x.lesson?'탐험 장소 다시 선택':'장소 다시 선택')+(x.lesson?boardButton(x)+newStudent(x):''))
}
export function compare20(x,retry=false){
 const k=x.selection[x.index],[look,q,answers]=lessons[k]
 return pane('기록 사진　/　'+name(k),q,'<div class="compare20"><div class="past20"><figure>'+photo(k)+'<figcaption>여수 기록 사진</figcaption></figure>'+(x.frame?'<figure><img src="'+x.frame+'" alt="내가 본 2050년 상상 풍경"><figcaption>2050년 · 상상한 풍경</figcaption></figure>':'')+'</div><div><p role="status">'+(retry?'사진을 한 번 더 살펴보세요. '+(x.attempts[k]>1?moreHelp[k]:look):look)+'</p>'+answers.map((v,i)=>b('answer20:'+i,v)).join('')+b('resumeClass20','2050년 풍경 다시 보기')+'</div></div>','schoolCard20')
}
export function feedback20(x){
 const k=x.selection[x.index],q=lessons[k]
 return pane(name(k)+(x.lesson?'　/　관찰 완료':'　/　사진 복원 완료'),'사진에서 찾은 단서','<p>'+q[4]+'</p><p>'+q[5]+'</p><label class="write20">사진과 2050년 풍경이 다른 점 한 가지<textarea autocomplete="off" maxlength="220" aria-describedby="length21" id="note20" placeholder="이름이나 연락처는 쓰지 마세요.">'+clean20(x.notes[k])+'</textarea></label><small id="length21">'+(x.notes[k]?.length||0)+' / 220자</small>'+
 b('nextClass20',x.selection.some(c=>!x.done.includes(c))?'다음 장소로':'탐험 마무리','','primary')+b('resumeClass20','풍경 다시 보기'))
}
export function worksheet20(x){
 return '<article id="worksheet20"><h2>'+classTitle+'</h2><p>실제 사진과 상상으로 만든 2050년 여수의 차이를 찾아보세요. 사진에서 본 모습과 내 생각을 나누어 설명해 보세요.</p>'+x.selection.map(k=>{
  const [,question,answers,i,why,task]=lessons[k]
  return '<section><h3>'+name(k)+' · '+(x.done.includes(k)?'관찰 완료':'관찰 전')+'</h3><p>'+question+'</p>'+(x.done.includes(k)?'<p>사진에서 확인한 점　'+answers[i]+' — '+why+'</p>':'')+'<p>'+task+'</p><p>달라진 점　'+(clean20(x.notes[k])||'____________________________')+'</p></section>'
 }).join('')+'<p>친구의 설명을 듣고, 사진 어디에서 그 특징을 볼 수 있는지 찾아보세요.</p></article>'
}
export function sheet20(x){
 return pane('이름을 적지 않고 활동지를 기기에 저장할 수 있어요.','탐험 기록',b('print20','인쇄')+b('saveSheet20','활동지 저장')+b('mapClass20','관찰 계속하기')+
 (!x.lesson&&x.done.length===5?b('secret20','등대 전망 산책 · 열림'):'')+b('finishClass20','탐험 끝내기')+(x.lesson?newStudent(x):'')+worksheet20(x),'sheet20')
}
