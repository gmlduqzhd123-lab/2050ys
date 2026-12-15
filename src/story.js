export const venues={
 A:['광장 편의점','마지막 영수증','손님은 한 명인데 생수는 네 병이다. 서명란에 내 이름, 윤슬이 적혀 있다.','#006457'],
 B:['진남 여인숙','객실 열쇠','해진의 열쇠에 걸린 사진. 뒤집어 보니 바다 위로 난 길에 점선이 이어진다.','#643c2d'],
 C:['고소 언덕 카페','빛바랜 엽서','“해가 두 번 지기 전에 선착장으로 와.” 소라의 글씨다. 마지막 문장은 지워져 있다.','#845537'],
 D:['종포 횟집','멈춘 녹음기','파도 소리 뒤로 은호가 속삭인다. “불빛은 배를 부르는 신호가 아니야.”','#324d69'],
 E:['하멜 전시실','유리 원판','등대 사진을 원판에 겹치자 서 있는 사람과 거꾸로 매달린 그림자가 모두 넷이다.','#325557'],
 F:['하멜항 관리소','승선부','오늘 날짜의 출항 기록이 열한 번 반복된다. 마지막 칸의 이름을 누군가 지웠다.','#3c4f5a'],
 M:['수산시장 어판장','젖은 장부','어판장 시계가 멈춘 시간은 20시 40분. 경매 장부에는 내일 새벽의 낙찰가가 적혀 있다.','#23597a']
}
export const powers={B:'해진이 사진 속 단서와 출입문 위치를 알려 줍니다.',D:'은호가 비상 전원을 복구했습니다. 등대 신호기를 쓸 수 있습니다.',E:'소라가 종포·전시관·등대의 샛길을 모두 열었습니다.'}
export function onboard(s){
 const crew=s.team.map(k=>s.cast?.[k]||k)
 s.archivist=crew.includes('B');s.grid=crew.includes('D')
 if(crew.includes('E'))s.doors=[...new Set([...s.doors,'D','E','F'])]
}
export const endings=[
 ['마지막 배','윤슬은 승선부를 접었다. 항구에 남은 한 사람의 자리가 바닷바람에 펄럭인다.','둘과 함께 승선'],
 ['세 사람의 목소리','세 목소리가 하나의 출항 방송으로 이어졌다. 물에 비친 불빛이 처음으로 등대와 나란해졌다.','모두와 함께 승선'],
 ['남겨진 기록','윤슬이 모은 기록이 항구 방송을 타고 흐른다. 대답이 없던 주파수에서 작은 노랫소리가 돌아온다.','기록 3개 이상'],
 ['꺼지지 않는 등대','은호가 연결한 비상 전원으로 등대가 다시 켜졌다. 수평선 위에 다른 배의 불빛이 하나 더 나타났다.','은호와 관리소에서 신호 켜기'],
 ['뒤틀린 여수','일곱 장의 기록을 이어 붙이자 하나의 항공사진이 되었다. 배 아래로 우리가 걸었던 여수가 한 번 더 지나간다.','세 동료와 기록 7개'],
 ['다시 20시 40분','윤슬의 방송이 시간을 거슬러 닿았다. 낯익은 광장. 사진 속의 내가 이번엔 먼저 손을 든다.','기록 7개로 관리소에서 역송신']
]
export function conclusion(s){
 const n=s.evidence?.length||0
 if(n===7&&s.rewind)return 5
 if(n===7&&s.team.length===3)return 4
 if(s.beacon&&s.grid)return 3
 if(n>=3)return 2
 return s.team.length===3?1:0
}
export function backRoom(s){
 const u=s.room.unit
 if(u==='A'||u==='M')return ['through',u==='A'?'어판장으로 이동':'편의점으로 이동']
 if(u==='F'&&s.evidence.length===7)return ['rewind',s.rewind?'역송신 취소':'20시 40분으로 역송신']
 if(u==='F'&&s.grid)return ['beacon',s.beacon?'등대 신호 끄기':'등대 신호 켜기']
 return ['read',u==='F'?'신호기 확인':'기록 읽기']
}
export function fieldNotes(s){
 return '<section id="notes"><h3>윤슬의 현장 수첩　'+s.evidence.length+' / 7</h3><p>'+Object.entries(venues).map(([id,[name,item,note]])=>s.evidence.includes(id)?'<b>'+name+'　·　'+item+'</b><br>'+note:id+'　'+name+(id==='M'?'　광장 편의점 뒷문':'')).join('<br>')+'</p><p>'+s.team.map(k=>powers[s.cast[k]]).join('<br>')+'</p></section>'
}
// Geometry and collision use the same floor plan. The east window stays clear.
export const furnishings={
 A:[['stock',-3.2,-2.65],['stock',2.9,-3.38],['stock',-3.2,1.54]],
 M:[['catch',-3,-2.3],['catch',2.85,-3.21],['catch',-3,1.55]],
 B:[['bed',-3.16,-2.72],['bed',2.98,-2.74],['desk',-3.25,1.34]],
 C:[['coffee',-3,-2.9],['seat',2.87,-3.23],['seat',-3.12,1.58]],
 D:[['catch',-3,-3.34],['dine',2.87,-3.23],['dine',-3.12,1.58]],
 E:[['model',-2.96,-2.62],['tower',2.88,-3.27],['seat',-3.12,1.61]],
 F:[['desk',-3,-2.84],['desk',2.88,-3.27],['stock',-3.3,1.3]]
}
export function canWalkIn(u,x,z,layout=furnishings){
 if(Math.abs(x)<1.46&&Math.abs(z)<.82)return false
 return !layout[u].some(([type,a,b])=>Math.abs(x-a)<1.51&&Math.abs(z-b)<(type==='bed'?1.42:type==='dine'||type==='seat'?1.17:.91))
}
