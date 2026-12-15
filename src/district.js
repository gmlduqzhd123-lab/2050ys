import {T,group,box,mesh,beam,ball,cyl,label,batch,prune,shadow,pi,flare,rand} from './art.js'
import {packScenery} from './batching.js'
import {places,journalSpot,findBox,doorAt,safeField} from './journey.js'
import {sites} from './rules.js'
const pole=0x39464a,white='wall:dfdace',wood='wood:9d7555',light='lit:ffcc83',metal='rust:737877'
const local=(p,k)=>[p.x-sites[k][0],0,p.z-sites[k][1]]
export function outpost(g,k){
 let a=group(g,...local(doorAt(k),k))
 // Shallow entrance in the plaza, preserving the existing pedestrian lanes.
 for(let d of [-1,1]){
 box(a,metal,d*1.03,1.3,-.35,.16,2.6,.84)
 box(a,wood,.8*d,.41,-.36,.34,.82,.16)
 }
 box(a,wood,0,2.5,-.35,2.6,.15,1.36)
 label(a,'기 록 실',0,2.19,.067,1.93,.48,'#243e45')
 box(a,light,0,2.38,.23,.89,.046,.065)
 for(let d of [-1,1]){
 box(a,'brick:9d8d7e',d*1.69,1.51,-1.18,1.36,3.02,2.47,0,2.32)
 box(a,'metal:544940',d*.51,1.06,-.36,.95,2.13,.112)
 box(a,0x152b34,d*.49,1.47,-.24,.72,.81,.061)
 box(a,metal,d*.131,1,-.13,.052,.35,.072)
 }
 box(a,'roof:766855',0,3.01,-1.01,5.22,.21,3.11,0,1.55)
 let b=group(g,...local(findBox(k),k))
 box(b,'rust:556048',0,.36,0,1.27,.71,.74,.027)
 box(b,'wood:927445',0,.72,0,1.34,.13,.79,.025)
 label(b,'보급품',0,.41,.379,.86,.259,'#405b54')
 for(let d of [-1,1])box(b,pole,d*.48,.41,0,.069,.78,.784)
 shadow(b,0,.041,0,2.3,1.75)
 let h=group(g,...local(safeField(k),k))
 for(let i=0;i<4;i++)box(h,i%2?wood:metal,(i%2-.5)*1.22,.44+Math.floor(i/2)*.79,0,1.2,.78,.76,0,1.55)
 for(let x of [-1.08,-.19,.19,1.08])box(h,pole,x,.81,.39,.067,1.64,.064)
 for(let y of [.15,.78,1.49])box(h,wood,0,y,.41,2.52,.097,.077)
 label(h,'은신처',0,1.03,.46,1.15,.34,'#2b383a')
 for(let i=0;i<9;i++){
 let q=journalSpot(i)
 if(q.k!==k)continue
 let p=group(g,...local(q,k));box(p,wood,0,.36,0,.43,.72,.43)
 box(p,'lit:ffd488',0,.84,0,.22,.23,.22);label(p,'필 름',0,.51,.222,.39,.164)
 }
}
function room(g){
 box(g,'wood:ab8a71',0,-.1,0,10,.2,10,0,2)
 box(g,'wood:6c6b69',0,3.64,0,10,.21,10,0,3)
 for(let d of [-1,1]){
 box(g,'wall:897968',0,1.8,d*4.84,10,3.6,.2,0,2)
 if(d===-1)box(g,'brick:85715c',-4.83,1.8,0,.23,3.6,10,0,2)
 else{
 for(let z of [-3.42,3.42])box(g,white,4.83,1.8,z,.23,3.6,3.2)
 box(g,wood,4.83,.48,0,.25,.96,4);box(g,wood,4.83,3.2,0,.25,1.1,4)
 for(let i=-2;i<=2;i++)box(g,metal,4.87,1.89,i*.91,.11,1.95,.054)
 }
 }
 for(let d of [-1,1]){
 let shelf=group(g,2.74*d,0,-4.23)
 for(let j of [-1,1])box(shelf,wood,j*1.38,1.42,0,.09,2.84,.66)
 for(let y=.13;y<2.87;y+=.54){
 box(shelf,wood,0,y,0,2.8,.065,.66)
 for(let x=-1.2;x<1.3;x+=.16){
 if(rand()>.16)box(shelf,[0x654039,0x3c4c4c,0x75705e,0x5a6550][Math.floor(rand()*4)],x,y+.23,.091,.135,.31+rand()*.111,.37).rotation.z=(rand()-.5)*.085
 }}
 }
 label(g,'여 수   항 구   기 록 원',0,2.26,-4.61,2.45,.52)
 for(let d of [-1,1])for(let z of [-1,1])box(g,metal,d*1.09,.42,z*.4,.093,.84,.093)
 box(g,wood,0,.86,0,2.45,.13,1.12,0,1.9)
 for(let i=0;i<18;i++)box(g,0xb1a788,(rand()-.5)*1.59,.932+i*.003,(rand()-.5)*.4,.392,.003,.25).rotation.y=rand()
 cyl(g,pole,-.84,1.22,0,.025,.035,.65)
 cyl(g,light,-.84,1.53,0,.079,.26,.23);flare(g,-.84,1.36,.18,1.6)
 box(g,wood,0,1.22,4.65,1.55,2.44,.18)
}
function island(g,id){
 let beach=id===2||id===5
 box(g,beach?'sand:b3a993':'stone:aab0aa',0,-.21,5,31,.42,21,0,4)
 label(g,places[id],0,1.21,.2,2.42,.59,'#23454c')
 for(let d of [-1,1])cyl(g,pole,d*.95,.68,0,.043,.062,1.33)
 cyl(g,light,0,1.71,0,.07,.118,.36);flare(g,0,1.79,.13,2.6)
 for(let j=-3;j<=3;j++){
 let x=j*4
 if(id===0){
 box(g,pole,x,3.93,-13,4.09,.45,3)
 for(let d of [-1,1]){
 beam(g,0xbd3d2d,[d*9,-3,-13],[d*9,14,-13],.33)
 beam(g,0xb89b89,[d*9,14,-13],[x,4,-12],.055)
 box(g,light,x,4.23,-11.72,.144,.138,.12)
 }}
 if(id===1){
 if(Math.abs(j)>2)cyl(g,pole,x,4,-10,.18,.47,14)
 beam(g,metal,[-20,9,-11],[20,10,-11],.045)
 if(j%2===0){
 let cab=group(g,x,7.7+x*.025,-11)
 box(cab,j===0?0xb43823:0x255e70,0,0,0,2.37,1.98,1.8,.25)
 box(cab,0x203037,0,.17,.085,2.28,1.12,1.85,.2)
 cyl(cab,metal,0,1.17,0,.07,.07,1.32)}
 }
 if(beach)for(let m=0;m<16;m++){
 let h=rand()*(id===2?3.7:1.22)
 ball(g,'rock:777572',x+rand()*3,-.55,-5.8-rand()*7,1.06+rand(),h,1.7,7)
 if(id===2&&m%2===0)ball(g,0x394835,x+rand()*3,1.88,-8-rand()*6,1.86,1.76,1.92,8)
 }
 if(id===3||id===7||id===6){
 let hut=group(g,x,0,-7.6)
 let market=id!==3
 box(hut,id===3?white:wood,0,market?1.42:3.1,0,4.04,market?2.9:6.2,4)
 box(hut,0x314952,0,market?1.4:2.4,2.05,3.84,market?1.89:4.2,.144)
 if(market){
 box(hut,id===7?'cloth:5896a0':'cloth:e55d32',0,2.75,2.16,4,.13,2.08).rotation.x=.33
 box(hut,wood,0,.49,2.38,3.83,.98,.69)
 for(let d of [-1,0,1]){ball(hut,light,d*1.19,2.19,2.48,.16,.22,.16);cyl(hut,metal,d*1.19,1.05,2.4,.33,.28,.18)}
 }else for(let d of [-1,1])box(hut,pole,d*1.7,2.31,2.26,.19,4.61,.21)
 }
 if(id===8){
 cyl(g,metal,x,3,-12,.45,.76,12+(j%2)*3)
 for(let y=2;y<9;y+=1.17)cyl(g,0xaa4228,x,y,-12,.69,.69,.29)
 box(g,metal,x,2,-8,3.95,3.87,4)
 for(let i=0;i<6;i++)box(g,light,x+i*.62-1.5,3.4,-5.97,.31,.33,.1)
 }
 }
 if(id===4){
 mesh(g,new T.TorusGeometry(7.5,.74,10,48),white,0,6,-18)
 for(let j=0;j<36;j++)ball(g,light,7.51*Math.cos(j*pi/18),6+7.51*Math.sin(j*pi/18),-17.25,.1,.1,.09,6)
 }
 if([3,7,6].includes(id))label(g,places[id],0,id===3?5.39:3.11,-4.35,7.2,1.13,'#273e49')
}
export function makeAnnex(scene){
 const rooms=new Map()
 let lamp=new T.PointLight(0xffc888,0,9,1.55)
 scene.add(lamp)
 return r=>{
 for(let g of rooms.values())g.visible=false
 lamp.visible=!!r
 if(!r)return
 let id=r.trip
 if(!rooms.has(id)){
 let g=group(scene,517,0,-95);if(id<0)room(g);else island(g,id)
 batch(g);packScenery(g);prune(g);rooms.set(id,g)
 }
 rooms.get(id).visible=true
 lamp.position.set(516.3,1.44,-94.7);lamp.intensity=id<0?11:4
 }
}
