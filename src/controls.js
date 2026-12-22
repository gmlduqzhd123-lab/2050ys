// Keep a previously assigned G (or any other user binding) when adding actions.
// Defaults only get a substitute if an older preference occupies their key.
export function mergeBindings(labels,saved,reserved=[]){
 let keys={},used=new Set(['KeyI','KeyH',...reserved])
 const actions=Object.keys(labels)
 for(let k of actions){
  let code=saved?.[k]
  if(typeof code==='string'&&/^Key[A-Z]$/.test(code)&&!used.has(code)){
   keys[k]=code;used.add(code)
  }
 }
 for(let k of actions){
  if(!keys[k]&&!used.has(k)){keys[k]=k;used.add(k)}
 }
 for(let k of actions)if(!keys[k]){
  const free=[...actions,...[...'RTVBNUYZXJOAKWESLPMDCGQF'].map(c=>'Key'+c)].find(x=>!used.has(x))
  keys[k]=free;used.add(free)
 }
 return Object.fromEntries(Object.entries(keys).filter(([k,v])=>v!==k))
}
