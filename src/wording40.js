// 화면에 보이는 공통 명칭만 관리한다. 저장 키와 명령 ID는 그대로 둔다.
export const schoolRoute = '학교 가는 길'
export const shortRoute = '도심 단축 코스'
export const photoWalk = '사진으로 걷는 여수'
export const freeWalk = '골목 자유 산책'
export const adventure = '여수 탐험'
export const interiorNotice = '게임 속 건물 내부는 실제와 다르게 구성했습니다.'
export const classTitle = '여수 기억 탐험대'

// 화면에 표시된 이름의 마지막 글자에 맞춰 조사를 붙인다.
function final40(name) {
 const last = name.charCodeAt(name.length - 1)
 return last >= 0xac00 && last <= 0xd7a3 && (last - 0xac00) % 28 !== 0
}
export function subject40(name) {
 return name + (final40(name) ? '이' : '가')
}
export function object40(name,quoted=false) {
 return (quoted?'‘'+name+'’':name) + (final40(name) ? '을' : '를')
}
