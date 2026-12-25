import {threat} from '../play/motion.ts'
import type {Hazard} from '../play/course.ts'
import {rect,oval,place,line,ink,cream,coral,gold,orb,glow,ramp,path,shadow} from './paint.ts'

export function enemy(a:Hazard,t:number){
  const h=threat(a,t)
  const {kind,platform:p}=a
  const water=['sprinkler','fountain','geyser'].includes(kind)
  const cx=p.x+p.w/2
  if(h.warning){
    line(cx,p.y-29,cx,p.y-21,'#df1d36',4)
    orb(cx,p.y-15,2.4,'#ff8d80','#df1d36','#942438')
  }
  if(h.action==='jet'){
    const c=water?'#298eda':kind==='steam'?'#969aad':kind==='yarn'?'#cc3d87':'#f34436'
    if(kind==='steam'){
      oval(cx+17,p.y+12,10,9,ink,0,cream,4)
      rect(cx-20,p.y,40,29,ramp(p.y,p.y+29,cream,'#da9e77'),10,'#a64249')
    }
    rect(cx-14,p.y-6,28,9,ramp(p.y-6,p.y+3,'#ff9583','#a72935'),4,ink,.8)
    if(!h.active)return
    const top=p.y-h.h
    const light=water?'#8cefff':kind==='flame'?gold:cream
    for(let j=-1;j<=1;j++){
      const xx=cx+j*7
      const shift=2.4*Math.sin(t*10+j)
      path(xx,p.y-4,[[xx+shift,h.y,xx,top+4]],undefined,c,8.3)
      path(xx-1,p.y-4,[[xx+shift-1,h.y,xx-1,top+4]],undefined,light,3.4)
      const q=(t*4+j*.5+1)%1
      orb(xx+j*q*6,top-q*8,2.7,cream,light,c)
    }
  }else if(h.action==='fall'){
    if(kind==='squirrel')place(cx,p.y-106,()=>{
      rect(-32,0,64,7,ramp(0,7,'#f4b161','#823e31'))
      oval(-11,-14,9,13,glow(-17,-24,21,'#ffb357','#b24d31','#7c2b30'),-.4)
      orb(-12,-19,5,'#ffc573','#eb9247','#b85735')
      orb(0,-7,7.5,'#ffde86','#e18d49','#89412a')
      for(const d of [-1,1])oval(d*6,-21,3,5,'#9a4b31',d*.27)
      orb(0,-16,8.4,'#ffc977','#ea9341','#903328')
      for(const d of [-1,1])orb(d*3.4,-16,1.53,'#986953','#261523',ink)
      oval(0,-12,4,2.7,cream)
      oval(0,-13.5,1.4,1,ink)
    })
    if(!h.active)return
    const c=kind==='squirrel'?'#cc804e':kind==='drop'?'#67c3ef':kind==='book'?coral:cream
    orb(h.x,h.y,7,cream,c,'#844139')
    rect(h.x-7,h.y-6,14,5,ramp(h.y-6,h.y,'#ff7a5e','#ba2532'))
  }else place(h.x,h.y,()=>{
    shadow(0,9,23,4.5)
    if(kind==='snowball'||kind==='dough'){
      const dough=kind==='dough'
      orb(0,-2,13,'#fffded',dough?'#ffc584':'#e2f8ff',dough?'#a95532':'#5985b4')
      oval(Math.sin(t*7)*7,Math.cos(t*7)*7,2.7,2.7,dough?'#864951':'#a2c7e7')
    }else {
      if(kind==='mower')line(-10,1,-21,-15,ink,3)
      if(kind==='teapot'){line(10,1,17,-7,ink,4);rect(-3,-15,7,7,ink)}
      rect(-15,-9,30,17,ramp(-9,8,'#ffb990',kind==='vacuum'?'#83629d':'#e63946','#81223b'),7,ink,.85)
      if(kind==='skate')rect(-20,1,40,5,ink)
      for(const i of [-9,9]){
        orb(i,6,5,'#a39898','#453845','#1b1222')
        orb(i,6,2.3,cream,'#cda991','#68536b')
      }
    }
    rect(-5,-6,17,8,ink,4)
    for(const i of [-1,7])orb(i,-2,2.15,'#fff9a1','#ff473b','#c92945')
  },1,h.flip)
}
