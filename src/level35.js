// 실제 거리 길의 난이도와 파동 장갑의 충전. 길 안내와는 따로 고른다.
// 싸움 규칙에 넘기는 값은 예전처럼 참(쉬움)과 거짓(보통)이고 어려움만 'hard'다. 그래서 규칙의
// 표는 모두 [보통, 쉬움, 어려움] 차례로 적는다. 1초는 30틱이다.
export const levels35=['easy','normal','hard'],names35=['쉬움','보통','어려움']
const lines=['파동 장갑을 충전 없이 사용합니다. 적을 한 방에 쓰러뜨리고 받는 피해도 줄어듭니다.','파동 장갑은 6발마다 자동 충전됩니다. 적의 공격을 피할 시간이 짧아집니다.','감염자가 멀리서도 알아채고 강하게 공격합니다. 파동 장갑 충전도 느려집니다.']
export const pick35=(list,easy)=>list[easy==='hard'?2:easy?1:0]
// 난이도를 고른 적이 없으면 예전 규칙에서 한 번만 옮긴다. 친절한 안내는 쉬움, 나머지는 보통이었다.
const former=guide=>guide==='friendly'?0:1
export function adopt35(o,guide){o.level35??=levels35[former(guide)]}
export const rank35=o=>Math.max(0,levels35.indexOf(o.level35))
export const rule35=o=>[true,false,'hard'][rank35(o)]
export const chooser35=(o,live)=>'<fieldset class="level35"><legend>'+(live||'난이도')+'</legend>'+levels35.map((k,i)=>'<label><input type="radio" name="level35" '+(live?'data-setting="level35" ':'')+'value="'+k+'"'+(rank35(o)===i?' checked':'')+'><b>'+names35[i]+'</b><span>'+lines[i]+'</span></label>').join('')+'</fieldset>'
export const levelName35=d=>names35[d.road33?.level35]

// ── 여정에 남기는 난이도 ──
// 도착할 때까지 쓴 것 가운데 가장 쉬운 난이도. 예전 버전에서 하던 길에는 어려움이 없었으므로
// 그때의 규칙보다 높게 적지 않는다.
export function begin35Level(d,o,guide,fresh){
 const a=d.road33
 if(a?.map!=='yeosu'||a.arrived||a.level35!==undefined)return
 a.level35=fresh?rank35(o):Math.min(rank35(o),former(guide))
}
// ── 파동 장갑 ──
export const full35=6
const rest=[75,75,90]
// 남은 충전. 재지 않을 때(쉬움, 다른 임무)는 undefined 다.
export const charge35=(d,easy)=>easy===true||d.road33?.map!=='yeosu'?undefined:d.road33.palm35?.n??full35
export const palmLabel35=(d,easy,plain)=>{const n=charge35(d,easy);return n===undefined?plain:'충전 '+n+' / '+full35}
export function spend35(d,easy){
 if(easy===true)return true
 const a=d.road33,p=a.palm35??={n:full35,wait:pick35(rest,easy)}
 if(p.n<1)return false
 p.n--;return true
}
// 걷거나 차에 타고 있어도 한 칸씩 찬다. 가득 차면 적어 두지 않는다.
export function levelTick35(d,easy){
 const a=d.road33,p=a.palm35,n=easy==='hard'?2:easy?0:1
 if(!a.arrived&&a.level35>n)a.level35=n
 if(!p||--p.wait>0)return
 p.wait=pick35(rest,easy)
 if(++p.n>=full35)delete a.palm35
}
const int=(v,l,h)=>Number.isInteger(v)&&v>=l&&v<=h
export function validLevel35(a){
 const p=a.palm35
 if(a.map!=='yeosu')return p===undefined&&a.level35===undefined
 return (a.level35===undefined||int(a.level35,0,2))&&(p===undefined||!!p&&typeof p==='object'&&int(p.n,0,full35-1)&&int(p.wait,1,600))
}
// 난이도마다 도착한 횟수.
export const validArrivals35=(list,n)=>list===undefined||Array.isArray(list)&&list.length===3&&list.every(v=>int(v,0,1e9))&&list[0]+list[1]+list[2]<=n
export const arrivals35=list=>names35.map((name,i)=>list?.[i]?name+' '+list[i]:'').filter(Boolean).join(' · ')
