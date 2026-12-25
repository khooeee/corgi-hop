import {ctx,ink} from './paint.ts'

export const family='Fredoka, "Arial Rounded MT Bold", sans-serif'

export function measure(s:string,k=1){
  ctx.font='700 100px '+family
  return ctx.measureText(s).width*.103*k
}

export function text(s:string,x:number,y:number,color=ink,k=1,align:'left'|'center'|'right'='center',limit=Infinity){
  ctx.save()
  const width=measure(s,k)
  ctx.translate(x,y+3.5*k)
  ctx.scale(.103*k*Math.min(1,limit/width),.103*k)
  ctx.textAlign=align
  ctx.textBaseline='middle'
  ctx.fillStyle=color
  ctx.fillText(s,0,0)
  ctx.restore()
}
