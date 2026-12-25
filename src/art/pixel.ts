export const ink='#34213c', cream='#fff5d6', gold='#ffd35a', coral='#ff795c'
export let ctx:CanvasRenderingContext2D
export function paintOn(context:CanvasRenderingContext2D){
  ctx=context
  ctx.imageSmoothingEnabled=false
}

export function box(x:number,y:number,w:number,h:number,c:string){
  ctx.fillStyle=c
  ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))
}

// Corners cut in pixel steps, including for very small details.
export function rect(x:number,y:number,w:number,h:number,c:string,r=2){
  r=Math.min(r,Math.floor(Math.min(w,h)/2))
  box(x,y+r,w,h-r*2,c)
  for(let i=0;i<r;i++){
    const n=Math.ceil(r-Math.sqrt(r*r-(r-i-.5)**2))
    box(x+n,y+i,w-2*n,1,c)
    box(x+n,y+h-i-1,w-2*n,1,c)
  }
}

export function oval(x:number,y:number,rx:number,ry:number,c:string){
  for(let i=-ry;i<ry;i++){
    const n=Math.round(rx*Math.sqrt(1-((i+.5)/ry)**2))
    box(x-n,y+i,n*2,1,c)
  }
}

export function line(x1:number,y1:number,x2:number,y2:number,c:string,w=1){
  const n=Math.ceil(Math.max(Math.abs(x2-x1),Math.abs(y2-y1),1))
  for(let i=0;i<=n;i++) box(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,w,w,c)
}

export function sparkle(x:number,y:number,r:number,c=cream){
  for(let i=-r;i<=r;i++){
    const half=Math.floor((r-Math.abs(i))**2/(r*1.9))
    box(x-half,y+i,half*2+1,1,c)
  }
  box(x-r,y,2*r+1,1,c)
}

export function stamp(rows:string[], colors:Record<string,string>,x:number,y:number,s=1){
  rows.forEach((row,i)=>{
    for(let j=0;j<row.length;j++){
      const c=colors[row[j]]
      if(c) box(x+j*s,y+i*s,s,s,c)
    }
  })
}

export function place(x:number,y:number,draw:()=>void,s=1,flip=false){
  ctx.save()
  ctx.translate(Math.round(x),Math.round(y))
  ctx.scale(flip?-s:s,s)
  draw()
  ctx.restore()
}

export function panel(x:number,y:number,w:number,h:number,c=cream,r=6){
  rect(x-2,y-2,w+4,h+6,ink,r+2)
  rect(x,y,w,h+2,'#ad6153',r)
  rect(x,y,w,h,c,r)
  box(x+4,y,w-8,1,'#fffce5')
}

export function noise(i:number){
  const n=Math.sin(i*156.831)*3791.15
  return n-Math.floor(n)
}
