import {ctx,place,cream,sparkle,gold,ramp,path} from './paint.ts'
import {family} from './type.ts'
import {goodie} from './goodies.ts'

export function logo(t:number){
  ctx.save()
  ctx.font='700 100px '+family
  ctx.textAlign='center'
  ctx.textBaseline='alphabetic'
  const name='CORGI HOP'
  const widths=[...name].map(c=>ctx.measureText(c).width)
  const width=widths.reduce((a,b)=>a+b)+12*(name.length-1)
  const k=276/width
  // Build a single curved wordmark, with a cream rim and caramel sides.
  for(const layer of [0,1,2,3,4]){
    let left=-138
    for(const [i,c] of [...name].entries()){
      const mid=left+widths[i]*k/2
      left+=(widths[i]+12)*k
      if(c===' ')continue
      place(240+mid,54+mid**2*.00072+Math.sin(t*2+i*.55)*1.15,()=>{
        ctx.rotate(mid*.00138)
        const hop=i>4
        const thickness=[24,18,13,8,3][layer]
        const rise=[7,6,4,4,0][layer]
        const color=['#fff6d6','#672c38','#a64928',hop?'#ed7122':'#e69252',
          ramp(-72,4,...(hop?['#fff396','#ffdf36','#ff9f21']:['#ffffff','#fff9e7','#ffdf9b']))][layer]
        ctx.lineWidth=thickness
        ctx.strokeStyle=ctx.fillStyle=color
        ctx.strokeText(c,0,rise)
        ctx.fillText(c,0,rise)
      },k)
    }
  }
  ctx.restore()
  for(const side of [-1,1]){
    place(240+side*167,57+Math.sin(t*2)*2,()=>{
      ctx.rotate(.43)
      goodie('bone',0,0,0,1.85)
      sparkle(8,-21,5,gold);sparkle(-8,16,4,cream)
    },1,side>0)
    sparkle(240+side*112,15,3+Math.sin(t*3),cream)
  }
  path(241,17,[[236,13,231,8,236,6],[238,5,240,6,241,8],[244,4,249,5,248,9],[247,13,244,15,241,17]],
    ramp(5,17,'#ffafa2','#ff4758','#dc3952'),cream,1.25)
}
