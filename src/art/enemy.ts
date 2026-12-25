import {threat} from '../play/motion.ts'
import type {Hazard} from '../play/course.ts'
import {box,rect,oval,place,line,ink,cream,coral,gold} from './pixel.ts'

export function enemy(a:Hazard,t:number){
  const h=threat(a,t)
  const {kind,platform:p}=a
  const water=['sprinkler','fountain','geyser'].includes(kind)
  const cx=p.x+p.w/2
  if(h.warning){
    box(cx-2,p.y-28,4,10,'#df1d36');box(cx-2,p.y-15,4,4,'#df1d36')
  }
  if(h.action==='jet'){
    const c=water?'#298eda':kind==='steam'?'#969aad':kind==='yarn'?'#cc3d87':'#f34436'
    if(kind==='steam') {
      rect(cx-20,p.y,40,29,ink,6);rect(cx-17,p.y+1,34,25,cream,6)
      rect(cx+16,p.y+3,11,16,ink,5);rect(cx+17,p.y+5,7,12,cream,5)
    }
    rect(cx-14,p.y-6,28,9,ink);rect(cx-12,p.y-4,24,5,coral)
    if(!h.active)return
    const top=Math.round(p.y-h.h)
    for(let j=-1;j<=1;j++){
      const xx=cx+j*7
      rect(xx-4,top,9,p.y-top,c,4)
      rect(xx-2,top+3,3,p.y-top-4,water?'#8cefff':kind==='flame'?gold:cream,1)
      const q=(t*4+j*.5)%1
      rect(xx-2+j*q*6,top-q*8,5,5,c)
    }
  } else if(h.action==='fall'){
    if(kind==='squirrel'){
      rect(cx-32,p.y-106,64,7,'#935646')
      oval(cx-12,p.y-120,11,13,'#914132');oval(cx-14,p.y-125,6,5,'#eb8b43')
      rect(cx-9,p.y-129,18,24,ink,6);rect(cx-7,p.y-127,14,20,'#de7745',5)
      box(cx-6,p.y-132,5,8,'#834539');box(cx+3,p.y-132,5,8,'#834539')
      box(cx-4,p.y-122,3,3,ink);box(cx+2,p.y-122,3,3,ink)
    }
    if(!h.active)return
    const c=kind==='squirrel'?'#cc804e':kind==='drop'?'#67c3ef':kind==='book'?coral:cream
    rect(h.x-7,h.y-7,14,14,ink,5);rect(h.x-5,h.y-5,10,10,c,4)
    rect(h.x-8,h.y-6,16,5,'#cb354b')
    box(h.x-3,h.y,2,2,cream)
  } else place(h.x,h.y,()=>{
    oval(0,8,17,3,'#39213977')
    if(kind==='snowball'||kind==='dough'){
      oval(0,-2,13,13,ink);oval(0,-2,11,11,kind==='dough'?'#ffc584':'#e2f8ff')
      oval(Math.sin(t*7)*7,Math.cos(t*7)*7,3,3,kind==='dough'?'#864951':'#a2c7e7')
    } else {
      if(kind==='mower')line(-10,1,-21,-15,ink,3)
      if(kind==='teapot'){line(10,1,17,-7,ink,4);rect(-3,-15,7,7,ink)}
      rect(-15,-9,30,17,ink,6);rect(-13,-7,26,12,kind==='vacuum'?'#7e6993':'#e63946',5)
      box(-9,-6,15,2,'#ff9380')
      if(kind==='skate')rect(-20,1,40,5,ink)
      for(const i of [-9,9]){oval(i,6,5,5,ink);oval(i,6,2,2,cream)}
    }
    rect(-5,-6,17,8,ink)
    box(-3,-4,4,4,coral);box(6,-4,4,4,coral)
  },1,h.flip)
}
