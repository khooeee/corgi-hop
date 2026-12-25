import type {Marker} from '../play/course.ts'
import {box,cream,ink,oval,place,rect,line,gold,coral,sparkle} from './pixel.ts'
import {goodie} from './goodies.ts'

export function house(x:number,y:number,t:number,s=1){
  place(x,y,()=>{
    rect(-39,-53,78,56,ink,4);rect(-36,-51,72,51,'#f7a339')
    for(let n=-48;n<0;n+=9)box(-36,n,72,2,'#db652d')
    rect(-22,-39,44,48,ink,18);rect(-18,-35,36,43,'#6f3743',15)
    for(let i=0;i<13;i++){
      const w=4+4*i
      rect(-w,-85+i*3,2*w,12,ink)
      rect(-w+2,-83+i*3,2*w-4,8,'#cf5041')
      box(-w+2,-83+i*3,4,4,'#fe9160');box(w-6,-83+i*3,4,4,'#ff9d5d')
    }
    rect(-52,-46,104,4,ink)
    goodie('bone',0,-57,0,2)
    for(let i=0;i<6;i++) sparkle(Math.sin(i*4)*54,-30-i*10,Math.round(3+Math.sin(t*5+i)*2),gold)
  },s)
}

export function marker(m:Marker,t:number,lit=false){
  const checkpoint=['start','bed','gnome','hydrant'].includes(m.kind)
  place(m.x-(checkpoint?48:0),m.y,()=>{
    if(m.kind==='goal'){
      for(const d of [-1,1]){
        rect(d*58-7,-135,14,140,'#73474b')
        rect(d*58-6,-135,7,140,'#b97552')
        for(let i=0;i<3;i++){
          const x=d*(57+i*19)
          oval(x,-118+10*i,24,22,'#37694e')
          oval(x,-123+10*i,23,20,'#68ae5b')
        }
      }
      house(0,0,t);return
    }
    if(m.kind==='trellis'){
      for(let i=-67;i<=67;i+=27)rect(i,-179,7,179,'#96604c')
      for(let i=0;i<8;i++){
        const y=-i*22
        box(-70,y,145,5,'#c28a5f')
        for(let j=-66;j<56;j+=29){
          line(j,y,j+22,y-22,'#7f5b4a',2)
          line(j,y-22,j+22,y,'#a87554',2)
          rect(j,y-6,10,6,'#47834b')
        }
      }
      return
    }
    if(['start','arrow','double','dig'].includes(m.kind)){
      rect(-4,-26,8,28,ink);box(-2,-23,4,23,'#bd6d44')
      rect(-19,-35,38,21,ink,4);rect(-17,-33,34,17,'#e08c4b')
      box(-15,-33,30,2,'#ffdc83')
      if(m.kind==='dig'){
        line(-6,-28,0,-22,cream,3);line(0,-22,6,-28,cream,3)
        for(let j=0;j<3;j++)oval(54+j*4,-2,6,j+2,'#794043')
        sparkle(56,-10+Math.sin(t*5)*2,4,gold)
      } else if(m.kind==='double')goodie('ball',0,-25)
      else {
        box(-9,-26,16,4,cream)
        line(2,-30,8,-24,cream,3);line(2,-20,8,-25,cream,3)
      }
      return
    }
    if(m.kind==='hydrant'){
      rect(-11,-32,22,35,ink,6);rect(-8,-29,16,31,'#ef404f',4)
      rect(-16,-20,32,11,ink);rect(-14,-18,28,7,'#b73248')
      rect(-14,-27,28,6,ink);box(-12,-26,24,3,coral)
      oval(0,-14,6,6,ink);oval(0,-14,4,4,coral)
    } else if(m.kind==='bed'){
      rect(-29,-18,58,20,ink,8);rect(-26,-16,52,15,'#dd5960',7)
      oval(0,-10,21,5,cream);rect(-25,-8,50,8,coral)
    } else {
      rect(-12,-22,24,24,ink,5);rect(-9,-19,18,18,'#478fa3',4)
      oval(0,-21,10,12,cream);oval(0,-23,6,5,'#ff995e')
      for(let i=0;i<7;i++)rect(-i*2,-46+i*3,i*4+4,5,'#dd3749')
    }
    const c=lit?'#9cdd62':cream
    rect(-8,-60,16,16,ink,5);rect(-6,-58,12,12,c,4)
    line(-4,-52,-1,-49,ink,2);line(-1,-49,3,-55,ink,2)
  })
}
