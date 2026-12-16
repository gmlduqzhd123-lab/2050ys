const fs=require('fs'),attempt=require('./routes.cjs')
let rows=[]
for(let [schedule,delay] of [[1,0],[17,.7],[256,2.1],[4819,1.3],[30107,3.7]]){
 Object.assign(globalThis,{schedule,lag:90,nav:"call",boot:false,brake:false})
 for(let i of [0,1,2])for(let t of [3,15,30])for(let c of ['direct','film','sound','dark']){
  let r=attempt(c,delay,'relay:'+i,false,'run',t)
  delete r.hops;rows.push(r)
 }
}
let fail=rows.filter(r=>!r.called||r.finish!=='escape')
console.log(rows.length,fail.length,fail.slice(0,2).map(x=>[x.mode,x.choice,x.first,x.last,x.min,x.finish]))
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(rows))
if(fail.length)process.exitCode=1
