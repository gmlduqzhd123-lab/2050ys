import {finds35,empty35} from './rooms35.js'

// 수색과 항해 일지 추적이 같은 아이템을 가리킨다. 수첩을 다시 읽어도 물품은 늘어나지 않는다.
export function takeInside44(d,id){
 const q=d.road33.inside??=empty35()
 const f=finds35.find(f=>f.id===id),k=d.run24
 if(!f||q.taken.includes(id))return ''
 const {give}=f
 if(give.med)k.med=Math.min(5,k.med+give.med)
 if(give.food)k.food=Math.min(5,k.food+give.food)
 if(give.health)k.health=Math.min(100,k.health+give.health)
 for(const key of ['repair','battery'])if(give[key])d.items[key]=Math.min(100,d.items[key]+give[key])
 q.taken.push(id)
 return f.name+' · '+f.loot+(q.taken.length===finds35.length?' · 학교의 아이템을 모두 찾았습니다':'')
}
