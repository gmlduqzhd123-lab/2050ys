// 화면 조작만 보정한다. 물리 계산과 속도 제한은 drive23 / flight43에서 맡는다.
// m/s 기준으로 정차·접안 중에는 민첩하게, 고속에서는 작은 입력에 둔감하게.
export function travelGain43(speed,sea=false){
 const t=Math.max(0,Math.min(1,(Math.abs(speed)-(sea?2:4))/(sea?12:20)))
 return t*t*(3-2*t)
}

// 가속 중 세로축 근처에서만 엄지의 좌우 오차를 거른다. 큰 회피 조작은
// 그대로 통과시킨다. 스틱을 가만히 유지해도 매 틱 현재 속도로 다시 계산한다.
export function touchSteer43(x,forward,fast){
 const side=Math.abs(x)
 if(side>=.85||!side)return x
 const margin=(.07+.09*fast)*Math.min(1,Math.abs(forward)*2.5)
 const u=Math.max(0,(side-margin)/(1-margin))
 const fine=u*(1-.58*fast*(1-u))
 const t=Math.max(0,(side-.35)/.5)
 return Math.sign(x)*(fine+(side-fine)*t*t*(3-2*t))
}

// 많이 돌려 둔 시점도 한 번에 정면으로 당기지 않는다. 정면에 가까울수록 감속한다.
export function returnLook43(angle,fast,dt){
 const limit=(1.85-.65*fast)*dt
 if(Math.abs(angle)<.0005)return 0
 return angle-Math.sign(angle)*Math.min(limit,Math.abs(angle)*-Math.expm1(-2.5*dt))
}
