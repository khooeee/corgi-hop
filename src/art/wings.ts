import {ctx, path, place, ramp, sparkle} from './paint.ts'

// The flyer sits behind the ears and paws, outside the square collision box.
export function wings(x:number,y:number,t:number){
  const flap=Math.sin(t*17)
  for(const d of [-1,1]){
    place(x+10*d,y-16,()=>{
      ctx.rotate(flap*.36-.15)
      ctx.scale(1,.92+.07*flap)
      path(0,2,[[1,-9,9,-6,19,-13],[22,-13,21,-6,16,-4],
        [21,-5,18,1,12,2],[17,3,11,9,1,6]],
        ramp(-11,7,'#fffde8','#fcffff','#91dcff'),'#36799d',1)
      path(5,3,[[7,-2,12,0,16,-4]],undefined,'#8bd3ec',.95)
      path(3,4,[[7,2,9,4,12,2]],undefined,'#8bd3ec',.85)
      sparkle(13,-6,2.4,'#fff')
    },1,d<0)
  }
}
