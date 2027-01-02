// 급작스러운 광원 전환과 카메라 효과 없이, 작전의 30 Hz 시계로 빛과 비를 이어 준다.
// 시계가 멎는 일시 정지, 단서 읽기, 화면 회전 중에는 전지도 소모하지 않는다.
export const capacity44=30*180
export const mission44=a=>a?.fourth44&&!a.fourth44.parked&&a.fourth44.step<10?a.fourth44:null
export const percent44=c=>Math.ceil(c.cell*100/capacity44)
const ease=n=>{const f=Math.max(0,Math.min(1,n));return f*f*(3-2*f)}
export function cellTick44(d,c){
 if(c.step===0||c.step>=9||d.seat>=0||d.flight43?.active)return ''
 if(c.free||c.assist){c.cell=capacity44;return ''}
 if(!d.lights){c.cell=Math.min(capacity44,c.cell+5);return ''}
 if(!c.cell)return ''
 c.cell--
 if(!c.cell)return '비상등으로 바뀌었어요. 손전등을 끄면 다시 충전됩니다.'
 if(c.cell===capacity44/5)return '손전등 20% · 꺼 두면 충전돼요.'
 return ''
}
export const torch44=c=>c?.step>0&&c.step<9?.24+.76*ease(c.cell/720):1
export function lighting44(c,zone){
 if(!c||c.step===0)return null
 if(c.step>=9)return 1
 const restored=c.step>=2,grid=c.grid
 if(restored&&zone==='hall'&&grid==='hall'||restored&&zone==='radio'&&grid==='radio')return 1
 if(zone==='gym'&&(grid==='gym'||c.base>=3))return 1
 const night=ease(c.age/63)
 return 1-night*(1-((c.assist||c.free) ? .48 : restored ? .23 : .05))
}
export function skies44(d,base){
 const c=mission44(d.road33)
 if(!c||d.road33.sky35===false||!c.step)return base
 const t=ease(c.age/120),cloud=c.step<7?ease(c.age/840)*.38:c.step===7?.38+.62*ease(c.phase/201):1
 const dawn=c.step===9?ease(c.phase/315):0,night=t*(1-dawn)
 return {...base,sky:base.sky*(1-t)+.91*night+.19*dawn,
  mist:base.mist*(1-t)+(.0015+cloud*((c.assist||c.free) ? .005 : .011))*night+.001*dawn,
  rain:(.08*night+.92*cloud*cloud*night),veil:cloud*night+.15*dawn,
  warm:(1-t)*base.warm+.86*dawn,west:dawn>.5?1:base.west,cut:night>.57&&c.step<=8,soft:true}
}

// 두 이야기를 모두 진행한 경우 이전 무전의 생존자, 안내와 음악이 결말 화면 뒤에 다시 살아난다.
export function present44(a){
 const c=a?.fourth44
 if(!c||c.parked||c.step===10&&(a.cast35!==undefined||a.campus43?.step<10))return null
 return c
}
