// Replay detours and empty-inventory runs using actual commands.
const fs=require('fs'),attempt=require('./routes.cjs')
const rows=[]
for(let [schedule,delay] of [[1,0],[17,.7],[256,2.1],[4819,1.3],[30107,3.7]]){
 Object.assign(globalThis,{schedule,lag:15,nav:'pier',boot:false,brake:false})
 for(let i=0;i<3;i++)for(let step of [1,3,6,15])for(let choice of ['empty','dark','kitchen']){
  const r=attempt(choice,delay,'relay:'+i,false,'run',step)
  delete r.hops
  rows.push(r)
 }
}
const fail=rows.filter(r=>r.finish!=='escape'||r.called||r.route!==({dark:'dark',empty:'-',kitchen:'kitchen'})[r.choice])
for(const c of ['empty','dark','kitchen'])console.log(c,rows.filter(r=>r.choice===c).length,fail.filter(r=>r.choice===c).length)
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(rows))
if(fail.length){console.log(fail[0]);process.exitCode=1}
