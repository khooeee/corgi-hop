import {ctx,paintOn,place} from './paint.ts'

// Render a repeating set of props once at display resolution. Moving layers
// keep independent scroll speeds without redrawing every leaf on every frame.
const tiles=new Map<string,HTMLCanvasElement>()
let scene=''
export function selectScene(id:string){
  if(id===scene)return
  tiles.clear()
  scene=id
}

export function layer(name:string,offset:number,width:number,draw:()=>void){
  const x=-(offset%width)
  if(typeof document==='undefined'){
    place(x,0,draw)
    if(x<0)place(x+width,0,draw)
    return
  }
  const screen=ctx
  const scale=screen.canvas.width/480
  let tile=tiles.get(name)
  if(!tile || tile.width!==width*scale){
    tile=document.createElement('canvas')
    tile.width=width*scale
    tile.height=270*scale
    paintOn(tile.getContext('2d')!,scale)
    draw()
    paintOn(screen,scale)
    tiles.set(name,tile)
  }
  ctx.drawImage(tile,x,0,width,270)
  if(x<0)ctx.drawImage(tile,x+width,0,width,270)
}
