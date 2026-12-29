import {support38,stops38,wall38} from '../test/measure38.js'
const results=[]
for(const hz of [30,60,90,120]){
 const supports=[.3,.55,.8,.9,1,1.25,-.55,-.8,-1].map(v=>support38(hz,v))
 const stops=[1,-.7].map(v=>stops38(hz,v))
 results.push({hz,supports,stops,wall:wall38(hz)})
}
console.log(JSON.stringify(results,(_,v)=>typeof v==='number'?+v.toFixed(6):v,2))
