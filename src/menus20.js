import {freeWalk,photoWalk} from './wording40.js'
import {pane,button as b} from './panels.js'
// 제목 화면의 단추는 세 개다. 다른 임무와 기록 · 설정은 여기서 펼치고, 여수 탐험은 바로 연다.
// 같은 항목은 한 곳에만 둔다. 아래 묶음은 '다른 임무'에서 한 번 더 들어간다.
export const groups20={
 exp:['다른 임무',['group20:story','하멜등대 탈출','난이도 · 챕터'],['coast23','여수 해안 구조대','자동차 · 선박'],['operation18','여수 봉쇄선','여섯 구역 수색 · 별도 저장'],['daily20','오늘의 수색','하루 한 곳 · 개인 기록'],['group20:short','짧은 임무','90초 도전 세 가지'],['walkMenu',freeWalk,'감염자와 시간 제한 없음'],['gallery20',photoWalk,'기록 사진과 2050년 풍경 비교']],
 story:['하멜등대 탈출',['new','새로 시작','생존자 구조'],['modes','난이도 선택'],['chapters','챕터 선택']],
 short:['짧은 임무',['operation17','종포 탈출'],['nightRun','1인칭 야간 순찰'],['rescueMenu','무전으로 구조 요청']],
 tools:['기록 · 설정',['settings','환경 설정'],['help','플레이 방법'],['drill','전투 연습'],['record','생존 기록'],['album','여수의 기억'],['data20','저장 관리','백업 · 공용 기기 모드'],['credits','제작진과 출처']]
}
export const parent20=id=>id==='story'||id==='short'?'exp':''
export function group20(id,guest=false){
 const [title,...actions]=groups20[id],up=parent20(id)
 const school=id==='exp'&&!globalThis.files?'<a class="sample44" href="?hallyeo=1'+(guest?'&amp;guest=1':'')+'" target="_blank" rel="noopener">한려초 임무 바로 체험 <small>새 탭 · 저장 안 함 ↗</small></a>':''
 return pane('2050　/　'+(up?groups20[up][0]:'여수'),title,school+actions.map(args=>b(...args)).join('')+b(up?'group20:'+up:'home',up?groups20[up][0]:'제목 화면','ESC','ret'))
}
export function manage20(guest,notice=''){
 return pane('이 브라우저에서만 관리','저장 관리','<p role="status" id="dataStatus21">'+(notice||'진행과 설정은 이 기기의 현재 브라우저에만 저장합니다. 백업 파일은 직접 보관하세요. 계정과 서버 동기화는 없습니다.')+'</p>'+
 (guest?'<p>공용 기기 모드에서는 기존 기록을 불러오거나 변경하지 않습니다. 이 모드를 종료하면 임시 기록이 사라집니다.</p>':
 b('export20','백업 파일 받기','복원할 수 있는 기록만 백업')+'<label class="upload20">백업 불러오기<input id="import20" type="file" accept=".json,application/json"></label>'+b('delete20','이 게임의 저장 기록 지우기'))+
 b('guest20',guest?'공용 기기 모드 종료':'공용 기기 모드 시작')+b('group20:tools','돌아가기'))
}
