import {T,ball,beam,box,cyl,group} from './art.js'
const smooth=T.MathUtils.smoothstep
const fall=(a,r)=>Math.exp(-(a*a)/(r*r))
// Sculpt in local face coordinates, anchored at the original eye centres.
export function sculpt(g,eye,ill,i){
 const {position:p,color:c}=g.attributes
 const vx=Math.abs(eye[0]),ey=eye[1]
 const a=ill?[.72,1,.68,.88,.64,.81,.47,1][i]:.18
 const sign=i%2?1:-1
 for(let n=0;n<p.count;n++){
  const x=p.getX(n),y=p.getY(n),z=p.getZ(n),v=y-ey
  const f=1-smooth(z,-.053,-.018)
  if(!f)continue
  const dx=Math.abs(x)-vx
  const orbit=fall(dx,.017)*fall(v+.004,.011),ridge=fall(dx,.022)*fall(v-.014,.008)
  const bone=fall(dx-.013,.016)*fall(v+.022,.013),hollow=fall(dx-.013,.017)*fall(v+.043,.022)
  const nose=fall(x,.012)*fall(v+.017,.026)
  const sneer=fall(x-sign*.017,.014)*fall(v+.06,.013)
  const crease=fall(Math.abs(x)-.019+(v+.054)*.34,.0028)*fall(v+.05,.014)
  p.setXYZ(n,x-f*a*.004*hollow*Math.sign(x),y+f*.003*sneer*a,z+f*(a*(.002*orbit+.005*hollow-.003*bone-.0028*ridge)+.00095*crease-.0015*nose))
  if(!c)continue
  const flush=(.5+.5*Math.sin(186*x+Math.sin(y*321)*1.4)*Math.cos(y*169+x*62))
  const patch=ill?fall(x-sign*.041,.028)*fall(v+.031,.041)*(.48+.52*flush):0
  const shadow=1-f*(orbit*.24+crease*.22+hollow*.13+patch*.29)
  c.setXYZ(n,c.getX(n)*shadow*(1+f*(.08*bone+.045*flush-.11*patch)),c.getY(n)*shadow*(1-.07*patch),c.getZ(n)*shadow*(1+.09*orbit+.14*patch))
 }
}

export function costume(body,head,parts,kind,i,bag,curve){
 const ill=kind==='dead',hero=kind==='hero',d=ill&&i%2?-1:1
 const textile=ill?'cloth:534e42':'cloth:573e30',alloy='metal:867c69'
 // A loose double-layer lapel, stitched ID carrier and a pendulous badge.
 const tab=group(body,d*.104,.357,-.134)
 box(tab,textile,0,-.048,0,.081,.108,.007,.003)
 box(tab,ill?0x776951:0xc9b582,0,-.046,-.005,.071,.082,.004)
 box(tab,hero?0x196c68:ill?0x67392b:0x385e69,0,-.018,-.008,.07,.014,.003)
 box(tab,0x423d32,-.017,-.046,-.008,.024,.029,.002)
 for(let j=0;j<5;j++)box(tab,0x544d40,.015,-.037-.0054*j,-.008,.022+(j%2)*.006,.0021,.002)
 for(let j=0;j<10;j++)box(tab,0x2f3938,-.023+.005*j,-.075,-.008,.001+j%3*.00056,.011,.002)
 for(let s of [-1,1]){
  curve(body,textile,[[s*.075,.466,-.071],[s*.096,.445,-.102],[s*.088,.393,-.146],[s*.046,.323,-.161],[s*.026,.288,-.171]],.0041)
  for(let j=0;j<6;j++){
   const h=.025+j*.048,ax=.175-.017*Math.sin(j*.69)
   curve(body,ill?'cloth:433d32':'cloth:956134',[[s*ax,h-.017,-.078],[s*(ax-.033),h,-.117],[s*(ax-.075),h+.008,-.144]],.0017)
  }
 }
 box(tab,alloy,0,0,-.005,.031,.014,.012,.003)
 if(hero){
  // Rolled blue-grey poncho strapped below the rescue bag.
  const p=group(bag,0,-.197,.126);p.rotation.z=-.045
  cyl(p,'cloth:364c50',0,0,0,.053,.057,.342,22).rotation.z=Math.PI/2
  for(const s of [-1,1]){
   cyl(p,'leather:48382d',s*.104,0,0,.059,.06,.023,16).rotation.z=Math.PI/2
   box(p,alloy,s*.104,.004,.057,.022,.019,.005)
   for(let j=1;j<5;j++)cyl(p,j%2?'cloth:577076':'cloth:33454b',s*(.17+j*.001),0,0,.053-j*.009,.053-j*.009,.004,16).rotation.z=Math.PI/2
   for(let j=0;j<8;j++){
    const x=s*(.069+.0017*j),v=.071-.003*Math.sin(3*j)
    curve(head,j%2?0x36251e:0x221918,[[x,.184,-.023],[x*1.04,.147,-.053],[x*.97,.102,-.076],[x*.99,v,-.086],[x*.91,v-j*.006,-.08]],.00055)
   }
  }
 }
 if(ill){
  const left=parts[i%2],arm=left.arm
  const band=['cloth:837758','cloth:b4522d','cloth:b09c60','cloth:39575b','cloth:565749','cloth:886648','cloth:f2a540','cloth:756578'][i]
  cyl(arm,band,0,-.159,0,.091,.09,.055,18)
  if(i===6||i===2||i===5){
   // Weathered harbour shoulder yoke.
   for(const s of [-1,1]){
    ball(body,band,s*.162,.395,0,.114,.079,.131,14)
    for(let j=0;j<2;j++)curve(body,'cloth:b2af8f',[[s*(.073+j*.022),.398,-.123],[s*(.104+j*.022),.463,-.064],[s*(.113+j*.022),.479,.031],[s*(.099+j*.022),.38,.118]],.006)
   }
  }
  for(let k=0;k<9;k++){
   let q=(k-4)*.011
   beam(arm,k%2?0x665342:0x392d24,[left.d*.082,-.178,q],[left.d*.085,-.202-.043*Math.sin(k*6.1+i)**2,q-.01],.0015)
  }
 }
 return tab
}
