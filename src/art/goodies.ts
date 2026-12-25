import {box,rect,oval,cream,ink,gold,coral,sparkle,place,stamp} from './pixel.ts'
import type {Reward} from '../play/course.ts'

const bone=[
  '..ddd....ddd..',
  '.dwwwd..dwwwd.',
  '.dwwwddddwwwd.',
  '..dwwwwwwwwd..',
  '.dwwwwwwwwwwd.',
  '.dwwfddddfwwd.',
  '..ddd....ddd..'
]
const cake=[
  '..d...d...d..',
  '..dg.dgd.gd..',
  '..dgggggggd..',
  '...ddddddd...',
  '..dpwwppppd..',
  '.dpwwppprppd.',
  'dpppprppppppd',
  'dwwppppwwwppd',
  '.ddddddddddd.',
  '.dggfgfgfggd.',
  '..dgfgfgfgd..',
  '..dgfgfgfgd..',
  '...ddddddd...'
]
export function goodie(kind:Reward,x:number,y:number,id=0,s=1){
  const colors={w:'#fff3d6',d:'#3b1e10',g:'#ffd166',p:'#ff8185',f:'#e59744',r:'#de4457'}
  place(x,y,()=>{
    if(kind==='bone') stamp(bone,colors,-7,-4)
    if(kind==='cake') {
      stamp(cake,colors,-6,-7)
      sparkle(7,-6,2);sparkle(-8,1,2,gold)
    }
    if(kind==='ball'){
      oval(0,0,7,7,ink);oval(0,0,6,6,'#c7f464')
      for(let i=-4;i<=4;i++) box(i,Math.sin(i*.7)*3,1,2,cream)
      box(-3,-4,2,2,'#fffbdf')
    }
    if(kind==='toy'){
      const c=[coral,'#8dd6fa','#e7a1ff','#a2efaa',gold][id%5]
      for(const a of [-1,1]){
        rect(a*6-3,-8,6,7,ink);rect(a*6-2,-7,4,5,c)
        rect(a*4-3,2,6,6,ink);rect(a*4-2,3,4,4,c)
      }
      rect(-7,-6,14,12,ink,4);rect(-6,-5,12,10,c,4)
      rect(-4,0,8,4,cream)
      box(-4,-2,2,2,ink);box(2,-2,2,2,ink);box(-1,0,2,2,ink)
    }
  },s)
}
