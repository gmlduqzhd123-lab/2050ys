// 게임용 한려관. 본관의 다층 구조와 독립된 한 층이고, 정면 출입구 하나만 운동장과 잇는다.
// 방과 복도를 이루는 두 사각형의 합집합까지 남은 거리. 음수인 곳에는 들어갈 수 없다.
export const court43={w:13.68,h:7.28,door:1.45,half:1.22,edge:11.12,level:.104,canopy:13.4}
export function clearance43(a,b){
 const {w,h,door,half,edge}=court43,gate=half-Math.abs(a-door),rim=w-Math.abs(a)
 if(b>edge)return Math.min(gate,edge+1.2-b)
 if(b>h)return gate
 return Math.min(rim,h+b,gate<0?h-b:Math.hypot(gate,h-b))
}
export const tables43=[
 // 양쪽 농구대 아래 쿠션, 관람석, 급수대. w와 h는 절반 너비다.
 [-13.39,0,.29,1.51,1.92],[13.39,0,.29,1.51,1.92],
 ...[-7,0,7].map(x=>[x,-6.513,2.144,.752,.92]),
 [-8.3,6.865,1.36,.415,1.18]
]
export const drinks43=(a,b)=>Math.abs(a+8.3)<1.74&&b>5.04&&b<7
