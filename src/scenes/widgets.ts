import {ctx,box,ink,panel,rect,cream,gold,coral,oval,line,path,ramp} from '../art/paint.ts'
import {text,measure} from '../art/type.ts'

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
  const top=y-Number(hot)*1.5
  if(hot)rect(x-3,top-3,w+6,h+8,cream,h/2+3)
  panel(x,top,w,h,primary?gold:'#fff1d7',h/2)
  const mid=top+h/2
  if(action==='sound'||action==='silent'){
    path(cx-8,mid-3,[[cx-5,mid-3],[cx,mid-7],[cx,mid+7],[cx-5,mid+3],[cx-8,mid+3]],ink,ink,.6)
    if(action==='sound'){
      for(const d of [3,6])path(cx+d,mid-d*.77,[[cx+d*1.7,mid,cx+d,mid+d*.77]],undefined,ink,1.65)
    } else {
      line(cx+3,mid-2.6,cx+8,mid+2.6,coral,2);line(cx+8,mid-2.6,cx+3,mid+2.6,coral,2)
    }
  }else if(action==='music'||action==='noMusic'){
    for(const d of [-4,4]){
      const y=mid+3-d*.25
      oval(cx+d-1.6,y,3,2.35,ink,-.38)
      line(cx+d+1,y,cx+d+1,y-8.5,ink,1.5)
    }
    line(cx-3,mid-4.5,cx+5,mid-6.5,ink,2.6)
    if(action==='noMusic'){
      line(cx-6,mid-6,cx+6,mid+6,cream,3.6)
      line(cx-6,mid-6,cx+6,mid+6,coral,2.1)
    }
  }else if(action==='pause'){
    rect(cx-5,top+6,3.8,12,ink,2);rect(cx+1.2,top+6,3.8,12,ink,2)
  }else {
    const play=action==='play'
    const size=h===26?1.58:k
    const extra=play?10:0
    if(play){
      const l=cx-Math.min(measure(label,size),w-36)/2-11
      path(l,mid-6,[[l+10,mid],[l,mid+6]],ramp(mid-6,mid+6,'#a8492a','#773432'),'#793620',2)
    }
    text(label,cx+extra,mid-3.5*size,primary?'#662f28':ink,size,'center',w-12-extra*2)
  }
}

export function musicButton(off:boolean,x:number,y:number){
  button(off?'noMusic':'music',off?'Turn music on':'Turn music off',x,y,24,24)
}

export function heading(s:string,y:number){
  text(s,240,y+1,'#ecbb88',2);text(s,240,y,ink,2)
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
