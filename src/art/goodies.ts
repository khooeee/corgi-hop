import {glow,ramp,place,cream,ink,gold,coral,line,oval,orb,path,rect,sparkle} from './paint.ts'
import type {Reward} from '../play/course.ts'

export function goodie(kind:Reward,x:number,y:number,id=0,s=1){
  place(x,y,()=>{
    if(kind==='bone'){
      for(const base of [true,false]){
        place(0,base?.7:0,()=>{
          path(-3,-1.9,[[3,-1.9],[3.8,-5.5,9,-3.6,6.24,0],[9,3.6,3.8,5.5,3,1.9],[-3,1.9],
            [-3.8,5.5,-9,3.6,-6.24,0],[-9,-3.6,-3.8,-5.5,-3,-1.9]],
            base?'#d88935':ramp(-4,4,'#fffefa','#fff3cf','#ffc76a'),base?'#653329':'#ad6436',base?1.5:.65)
        })
      }
      line(-3,-1,3,-1,'#fff',.72)
      oval(-5,-2.55,1,.56,'#fff',-.55)
    }
    if(kind==='cake'){
      path(-6,0,[[6,0],[4,7],[-4,7]],ramp(0,7,'#c35e11','#ffbd29','#f49414'),'#763628',.8)
      for(const i of [-1,0,1])line(i*3,1,i*2,6,'#ffec75',1)
      for(const i of [-1,0,1])orb(i*3.8,-.9,2.85,'#fff8e5','#ff8d95','#d73969')
      oval(0,-3.1,5,2.45,ramp(-6,0,'#fff0d7','#ff9ab1','#ef4374'))
      path(-5.5,-8,[[ -2,-6],[0,-9.7],[2,-6],[5.5,-8],[4,-3.6],[-4,-3.6]],
        ramp(-10,-3.5,'#fffde3',gold,'#e67910'),'#9b471a',.75)
      sparkle(7,-6,2);sparkle(-8,1,2,gold)
    }
    if(kind==='ball'){
      oval(0,0,6.9,6.9,glow(-2,-3,10,'#fbff9c','#c7f464','#529423'),0,'#406229',.8)
      for(const d of [-1,1])path(-5*d,-4.2*d,[[1*d,-6*d,3*d,-1*d,6.7*d,-.5*d]],undefined,cream,1.2)
    }
    if(kind==='toy'){
      const c=[coral,'#8dd6fa','#e7a1ff','#a2efaa',gold][id%5]
      for(const a of [-1,1]){
        orb(a*5.6,-5,3,'#fff5da',c,'#b45354')
        oval(a*5.6,-5,1.7,1.7,'#b8495955')
        rect(a*3.7-2.6,2,5.2,5.5,ramp(2,7,c,'#b45354'),2.5,ink,.55)
      }
      oval(0,-.6,7.4,6.1,glow(-2,-5,12,'#fff6d5',c,'#bc5b62'),0,ink,.64)
      oval(0,1.6,3.7,2.55,cream)
      for(const d of [-1,1])orb(3*d,-1,1,'#735252','#26152b',ink)
      oval(0,1,1.3,.86,ink)
    }
  },s)
}
