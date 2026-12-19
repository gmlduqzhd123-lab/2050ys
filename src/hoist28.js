// Simulation speed is in metres per second. Round up on the HUD near the
// threshold so a boat just over the limit never displays an eligible speed.
export const within28=speed=>Math.abs(speed)<=2
export const speed28=speed=>Math.ceil(Math.abs(speed)*36)/10
export const limit28='7.2 km/h 이하'
export function duration28(d,key='구조',boat=d.seat){
 if(key==='폐선')return 90
 const base=boat>=3&&d.run24?.winch===boat?38:boat===5?68:124
 const ticks=d.field25?.pack.vest?Math.ceil(base*.75):base
 return d.rain26&&d.flare>0?Math.ceil(ticks*.55):ticks
}
