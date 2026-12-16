// The same crossing test applies to the player, AI, sight and focus.
export const railZ=-3.16
export const closed=r=>r?.field==='G'&&r.lock>0
export const separated=(r,a,b)=>closed(r)&&(a.z-railZ)*(b.z-railZ)<=0
export function gateControl(r){
 return r?.field==='G'&&Math.abs(r.z-railZ)<1.37&&Math.abs(r.x)<2.05
}
export function toggleGate(s){
 const r=s.room
 if(!gateControl(r))return ''
 if(closed(r)){r.lock=0;return '수산시장 셔터를 올렸습니다.'}
 if([r,...(s.fields.G||[])].some(q=>Math.abs(q.z-railZ)<.33&&Math.abs(q.x)<2.14))return '셔터에서 조금 더 떨어져 주세요.'
 r.lock=s.gear.includes('grip')?330:240
 s.noise=12;s.exposure=null
 return '셔터를 내렸습니다. '+r.lock/30+'초 뒤 열립니다.'
}
