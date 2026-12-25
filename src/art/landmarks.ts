import {box,ink,cream,line,oval,place,rect,noise,orb,path,glow,ramp} from './paint.ts'
import {bush} from './garden.ts'
import type {Platform} from '../play/course.ts'

function pumpkin(x:number,y:number,size:number){
  place(x,y,()=>{
    line(1,-17,-4,-26,'#466238',4)
    rect(-14,-26,12,5,'#809c46')
    oval(0,-10,17,11,'#924633')
    for(let i=-1;i<2;i++){
      oval(i*8,-11,8,11,glow(i*8-3,-17,17,'#ffc263','#ff9428','#b13d22'))
      oval(i*8-3,-16,1.35,3,'#ffe5be89',.36)
    }
  },size)
}

// These props sit behind the landing edge, so moving through them is always safe.
export function landmark(p:Platform,index:number,zone:number,t:number){
  const {w,x,y}=p
  if(index===0 && zone===1 && w===404)pumpkin(x+267,y,2.2)
  if(!['normal','safe'].includes(p.kind) || w<130)return
  if(index===0){
    if(zone===0 && p.seed>2){
      for(let j=0;j<7;j++){
        const xx=x+17+j*4, h=noise(j+x)*18+12
        const tip=xx+Math.sin(t*1.4+j)*4+(j-3)*4
        path(xx-3,y,[[xx-5,y-h*.7,tip,y-h],[xx+3,y-h*.5,xx+3,y]],
          ramp(y-h,y,'#c4e95b','#569f40','#377547'))
      }
    }
    if(zone===1 && p.seed>2 && w<200)pumpkin(x+34,y,1.25)
    if(zone===2)for(let i=8;i<w-7;i+=18) {
      const height=11+noise(x+i)*30
      line(x+i,y,x+i+6,y-height,'#315e4f',2)
      rect(x+i+5,y-height,8,5,'#4da466')
      rect(x+i-5,y-height+5,10,6,'#3b8256')
    }
    if(zone===3 && p.kind==='normal')for(let i=16;i<w-8;i+=25)bush(x+i,y,16,1)
  }
  if(index===1 && p.seed>4){
    line(x+18,y-56,x+21,y,'#6a4947',4)
    box(x+22,y-55,21,13,'#ef6053')
    box(x+25,y-54,4,10,cream)
  }
  if(index===2 && p.seed>3){
    const xx=x+29
    orb(xx,y-12,15,'#fff','#fff9e9','#78accb')
    orb(xx,y-33,11,'#fff','#fff9e9','#78accb')
    rect(xx-14,y-28,26,5,'#d04762')
    for(const d of [-1,1])oval(xx+d*4,y-36,1.3,1.6,ink)
    path(xx-1,y-34,[[xx+8,y-32],[xx-1,y-30]],'#ed7f37')
    rect(xx-10,y-46,20,6,'#45688b')
  }
  if(index===3 && p.seed>4){
    rect(x+11,y-9,34,9,'#964750',4)
    rect(x+16,y-19,23,15,cream,6)
    rect(x+13,y-21,29,9,'#f59ab6',5)
    orb(x+28,y-24,4,'#ffab7f','#f34952','#8a192a')
  }
  if(index===5 && p.kind==='safe')for(let i=0;i<3;i++){
    rect(x+20+i*3,y-i*9-9,48,9,'#89565d')
    rect(x+22+i*3,y-i*9-8,42,7,['#cca150','#4693a0','#e47279'][i])
    box(x+24+i*3,y-i*9-6,38,3,cream)
  }
}

export function support(p:Platform,id:number,zone:number,t:number){
  if(p.kind!=='normal')return
  const w=p.w
  if(id===0&&zone===3 && p.seed>2){
    rect(0,0,w,45,ink,4);rect(2,2,w-4,40,'#813949')
    for(let y=2;y<35;y+=8)for(let j=3;j<w-15;j+=15){
      rect(j,y,14.8,10,ramp(y,y+10,'#ff9766','#be3e3b'),4)
    }
    box(4,1,w-8,3,'#ffba72')
    return true
  }
  if(id===4){
    rect(5,8,w-10,52,ink,5);rect(9,9,w-18,48,'#926b70',4)
    rect(21,21,w-42,32,'#452939',6)
    for(let j=26;j<w-29;j+=9){
      const h=12+Math.sin(t*4+j)*6
      path(j,48,[[j-1,48-h/2,j+5,48-h],[j+4,48-h/3,j+10,48]],ramp(48-h,48,'#e83127','#ff9811','#ffef87'))
    }
  }
  return false
}
