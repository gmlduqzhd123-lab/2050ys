// Road coordinates are shared by rendering, walking, aiming and the chart.
export const stores25=[
 [-106,'중앙 파출소','순찰 장비','police'],
 [-76,'중앙동 계단길','옥상 정찰','roof'],
 [-46,'수산시장 선구점','구조 장비','tackle'],
 [-16,'여수항 약국','의약품','drug'],
 [4,'해안 주유소','연료','fuel'],
 [24,'밤바다 편의점','식량','mart'],
 [64,'오동 정비소','수리 공구','shop'],
 [134,'항만 창고','방호 장비','armor'],
 [174,'등대 구호소','응급 물자','aid']
].map(([x,name,label,kind],id)=>({x,name,label,kind,id,z:-16.65}))
export function shopAt25(x,z,r=0){
 if(z>=-11.98||z< -19.48+r)return
 return stores25.find(p=>Math.abs(x-p.x)<(z> -12.45?1.79:2.96)-r&&(p.kind==='roof'||z> -18.41+r))
}
export const rubble25=[
 [-116,6.8,1.42,.66],[-89,-9.9,1.97,.97],[-63,-9.34,1.29,.56],
 [13,6.91,1.77,.64],[48,-9.4,1.94,.89],[87,6.81,1.25,.6],
 [157,-9.2,1.92,.91],[181,6.7,1.34,.57]
]
// World coordinates also used for rendering and ballistic cover.
export const counters27=[[-54.12,-17.43,.94,.58],[-57.99,-21.6,.81,.67]]
export const inCounters27=(x,z,r=.37)=>z< -16&&Math.abs(x+56)<4&&counters27.some(([cx,cz,w,h])=>Math.abs(x-cx)<w+r&&Math.abs(z-cz)<h+r)
export function floor25(x,z){
 if(Math.abs(x+66)<1.85&&z< -12)return Math.max(0,Math.min(1.08,(-z-12)*.29,(24+z)*.29))
 return Math.abs(x+76)<2.2&&z< -16.9?Math.max(0,Math.min(1.58,(-16.9-z)*.572)):0
}
