import {pane,button as b} from './panels.js'
const groups={
 story:['하멜등대 탈출',['new','하멜등대 탈출 시작','기존 본편 · 생존자 구조'],['modes','난이도 선택'],['chapters','챕터 선택'],['drill','전투 연습']],
 exp:['특별 임무',['coast23','여수 해안 구조대','하멜등대 야간 인계 · 자동차 · 선박'],['operation18','여수 봉쇄선','여섯 구역 수색 · 별도 저장'],['daily20','오늘의 수색','하루 한 곳 · 개인 기록'],['operation17','종포 탈출'],['nightRun','바디캠 야간 순찰'],['rescueMenu','구조 무전']],
 explore:['여수 탐험',['coast23','여수 해안 구조대','해안도로 드라이브 · 해상 탐험'],['school20','여수 기억 탐험대','사진 관찰 · 전투 없는 교실용'],['walkMenu','골목 탐험'],['gallery20','복원 산책','기록 사진과 미래 비교']],
 logs:['기록과 저장',['record','생존 기록'],['album','여수의 기억'],['data20','저장 관리','내보내기 · 가져오기 · 삭제']],
 tools:['설정과 도움말',['settings','환경 설정'],['help','플레이 방법'],['drill','전투 연습'],['guest20','공용 기기 모드','이 탭에서 기기 저장 끄기'],['credits','제작진과 출처']]
}
export function group20(id){
 const [title,...actions]=groups[id]
 return pane('2050　/　여수',title,actions.map(args=>b(...args)).join('')+b('home','제목 화면','ESC','ret'))
}
export function manage20(guest,notice=''){
 return pane('이 브라우저에서만 관리','저장 관리','<p role="status" id="dataStatus21">'+(notice||'진행과 설정은 이 기기의 현재 브라우저에만 저장합니다. 백업 파일은 직접 보관하세요. 계정과 서버 동기화는 없습니다.')+'</p>'+
 (guest?'<p>공용 기기에서는 기존 자료를 읽거나 변경하지 않습니다. 나가면 임시 기록이 사라집니다.</p>':
 b('export20','백업 파일 받기','복구 가능한 기록만 저장')+'<label class="upload20">백업 불러오기<input id="import20" type="file" accept=".json,application/json"></label>'+b('delete20','이 게임의 저장 기록 지우기'))+
 b('guest20',guest?'공용 모드 종료':'공용 기기로 전환')+b('group20:logs','돌아가기'))
}
