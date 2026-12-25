import type { Hazard, Platform } from './course.ts'

export function position(p:Platform, time:number){
  return p.x+p.move*Math.sin(time*1.9+p.seed)
}

export function threat({platform:p,kind,seed}:Hazard, time:number){
  const t=time+seed
  const cx=p.x+p.w/2
  const base=p.y
  const phase=t%2.8
  if(['squirrel','snow','drop','flour','book'].includes(kind)){
    const height=Math.max(0,119-103*phase*phase)
    return {x:cx+Math.sin(2*t)*27,y:base-height-8,w:13,h:14,
      action:'fall', active:height>0, warning:phase>2, flip:false}
  }
  if(['sprinkler','fountain','geyser','steam','flame','yarn'].includes(kind)){
    const h=Math.min(39,Math.max(0,Math.sin(t*2.6)*85))
    return {x:cx,y:base-h/2,w:18,h,action:'jet',active:h>6,
      warning:h<6 && Math.cos(t*2.6)>.58, flip:false}
  }
  const range=kind==='snowball'?78:57
  return {x:cx+Math.sin(t*1.62)*range,y:base-10,w:26,h:20,
    action:'patrol',active:true,warning:false,flip:Math.cos(t*1.62)<0}
}
