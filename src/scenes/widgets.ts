import {ctx,box,ink,panel,rect,cream,gold,coral,oval,line} from '../art/pixel.ts'
import {text} from '../art/type.ts'

export type Button={x:number,y:number,w:number,h:number,action:string,label:string}
export const buttons: Button[]=[]
let active=''
export function begin(id:string){
  active=id
  buttons.length=0
}
export function button(action:string,label:string,cx:number,cy:number,w:number,h=22,primary=false,k=1){
  const x=cx-w/2,y=cy-h/2
  buttons.push({x,y,w,h,action,label})
  const hot=action===active
  const top=y-Number(hot)*2
  if(hot) rect(x-4,top-4,w+8,h+10,cream,9)
  panel(x,top,w,h,primary?gold:hot?'#fffbdc':'#ffe9bd',6)
  if(primary)box(x+6,top+h-3,w-12,3,'#ffab41')
  if(action==='sound'||action==='silent'){
    rect(cx-7,top+9,6,7,ink,1)
    for(let j=0;j<5;j++)box(cx-4+j,top+9-j,1,7+j*2,ink)
    if(action==='sound'){
      box(cx+3,top+10,1,5,ink);box(cx+6,top+8,1,9,ink)
      box(cx+5,top+7,1,1,ink);box(cx+5,top+17,1,1,ink)
    } else {
      line(cx+3,top+10,cx+8,top+15,coral,2);line(cx+8,top+10,cx+3,top+15,coral,2)
    }
  } else if(action==='pause'){
    box(cx-5,top+6,4,12,ink);box(cx+2,top+6,4,12,ink)
  } else {
    const play=action==='play'
    if(play) for(let i=0;i<9;i++)box(cx-39+i,top+h/2-8+i,2,17-2*i,ink)
    text(label,cx+(play?9:0),top+h/2-3.5*k,ink,k)
  }
}

export function heading(s:string,y:number){
  text(s,240,y+2,'#b5735d',2);text(s,240,y,ink,2)
}

export function shade(){
  box(0,0,480,270,'#22162f99')
}

export function paw(x:number,y:number,c:string){
  oval(x,y+2,5,4,c)
  for(const dx of [-6,-2,2,6])oval(x+dx,y-(Math.abs(dx)===2?4:1),2,2,c)
}

export function hit(clientX:number,clientY:number){
  const r=ctx.canvas.getBoundingClientRect()
  const x=(clientX-r.left)*480/r.width,y=(clientY-r.top)*270/r.height
  return buttons.find(b=>x>=b.x-2 && x<=b.x+b.w+2 && y>=b.y-4 && y<=b.y+b.h+3)
}
