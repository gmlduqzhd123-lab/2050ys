import {place35,wing35} from './street35.js'
import {startRoad35,last35} from './route35.js'
import {begin44,chapter44} from './fourth44.js'
import {mission44} from './weather44.js'

// 공유 링크 전용. 브라우저 저장소와 분리한 탭에서만 호출하고, 본편의 도착 횟수는 만들지 않는다.
export function visitStart44(d,mode,seed){
 if(mode!=='free'&&mode!=='start')return null
 startRoad35(d,seed%4,seed)
 Object.assign(d,place35(wing35,-20.025,10.2),{clock:900,yaw:wing35.yaw})
 Object.assign(d.road33,{stage:last35,arrived:true,arrive35:d.clock,stroll35:true})
 return begin44(d,mode)?d:null
}

export function visitHome44(far,button,controls,cover,publicPage,guest){
 const story=mission44(far),finished=far?.fourth44?.step===10
 const next=story?(story.step+1)+'장 · '+chapter44(story):finished?'결말과 다른 임무 보기':'교정과 남은 단서 둘러보기'
 const options=far?button('resume35',story?'계속하기':'학교 둘러보기',next,'play')+button('log44','학교 임무 보기','진행 기록 · 이야기 선택','play'):
  button('visit44:start','폭풍 속으로','전지 사용 · 마지막 구조 90초','play')+button('visit44:free','천천히 탐험','밝은 실내 · 시간제한 없음','play')
 const leave=publicPage?'<a href="'+(guest?'?guest=1':'?')+'">본편으로 돌아가기</a>':''
 return '<section class="visit44" aria-label="학교 임무 체험">'+
  '<img alt="" src="'+cover+'"><div class="arrival44">'+
  '<header>2050 뒤틀린 여수 <i></i> 학교 임무 체험</header>'+
  '<h1>한려초, <br>네 번째 신호</h1>'+
  '<p>세 팀을 기다리던 밤, 네 번째 무전이 왔다.<br>불이 꺼진 학교에서 마지막 배에 답하라.</p>'+
  '<div>'+options+'</div><small>'+controls+'</small>'+
  '<aside>본편 기록은 그대로 · 새로고침하면 처음부터</aside>'+leave+'</div>'+
  '<footer>여수한려초등학교　 /　 44.7.0</footer></section>'
}
