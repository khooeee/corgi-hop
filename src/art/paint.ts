export const ink='#422840', cream='#fff6de', gold='#ffca44', coral='#ff685d'
export let ctx:CanvasRenderingContext2D
export type Paint=string|CanvasGradient

export function paintOn(context:CanvasRenderingContext2D,scale=1){
  ctx=context
  ctx.setTransform(scale,0,0,scale,0,0)
  ctx.lineCap='round'
  ctx.lineJoin='round'
}

function stops(gradient:CanvasGradient,colors:string[]){
  colors.forEach((color,i)=>gradient.addColorStop(i/(colors.length-1),color))
  return gradient
}

export function ramp(top:number,bottom:number,...colors:string[]){
  return stops(ctx.createLinearGradient(0,top,0,bottom),colors)
}

export function across(left:number,right:number,...colors:string[]){
  return stops(ctx.createLinearGradient(left,0,right,0),colors)
}

export function glow(x:number,y:number,r:number,...colors:string[]){
  return stops(ctx.createRadialGradient(x,y,0,x,y,r),colors)
}

function finish(fill?:Paint,edge?:Paint,width=1){
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(edge){
    ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke()
  }
}

export function box(x:number,y:number,w:number,h:number,c:Paint){
  ctx.fillStyle=c
  ctx.fillRect(x,y,w,h)
}

export function rect(x:number,y:number,w:number,h:number,c:Paint,r=2,edge?:Paint,width=1){
  ctx.beginPath()
  ctx.roundRect(x,y,w,h,r)
  finish(c,edge,width)
}

export function oval(x:number,y:number,rx:number,ry:number,c:Paint,angle=0,edge?:Paint,width=1){
  ctx.beginPath()
  ctx.ellipse(x,y,rx,ry,angle,0,Math.PI*2)
  finish(c,edge,width)
}

export function line(x1:number,y1:number,x2:number,y2:number,c:Paint,w=1){
  ctx.beginPath()
  ctx.moveTo(x1,y1)
  ctx.lineTo(x2,y2)
  finish(undefined,c,w)
}

// Control points followed by an endpoint. Supports lines, quadratics and cubics.
type Segment=[number,number]|[number,number,number,number]|[number,number,number,number,number,number]
export function path(x:number,y:number,segments:Segment[],fill?:Paint,edge?:Paint,w=1){
  ctx.beginPath()
  ctx.moveTo(x,y)
  for(const s of segments){
    if(s.length===2)ctx.lineTo(...s)
    else if(s.length===4)ctx.quadraticCurveTo(...s)
    else ctx.bezierCurveTo(...s)
  }
  if(fill)ctx.closePath()
  finish(fill,edge,w)
}

export function orb(x:number,y:number,r:number,light:string,base:string,dark:string){
  oval(x,y,r,r,glow(x-r*.36,y-r*.51,r*1.6,light,base,dark))
}

export function shadow(x:number,y:number,w:number,h:number,c='#37214380'){
  ctx.save()
  ctx.translate(x,y)
  ctx.scale(w,h)
  oval(0,0,1,1,glow(0,0,1,c,'#28152d00'))
  ctx.restore()
}

export function sparkle(x:number,y:number,r:number,c=cream){
  const d=r*.15
  path(x,y-r,[[x+d,y-d,x+r,y],[x+d,y+d,x,y+r],[x-d,y+d,x-r,y],[x-d,y-d,x,y-r]],c)
}

export function place(x:number,y:number,draw:()=>void,s=1,flip=false){
  ctx.save()
  ctx.translate(x,y)
  ctx.scale(flip?-s:s,s)
  draw()
  ctx.restore()
}

export function panel(x:number,y:number,w:number,h:number,c=cream,r=9){
  const warm=c===gold
  rect(x-1,y+2,w+2,h+2,'#491d4859',r+1)
  rect(x,y,w,h+2.2,ramp(y,y+h,c,warm?'#c15c1b':'#be8265'),r,'#673442',1.25)
  rect(x+.2,y,w-.4,h,ramp(y,y+h,warm?'#fff49a':'#fffdfa',c,warm?'#ffac22':'#ffdfa9'),r)
  line(x+r,y+1.4,x+w-r,y+1.4,'#ffffffb3',1.3)
}

export function noise(i:number){
  const n=Math.sin(i*156.831)*3791.15
  return n-Math.floor(n)
}
