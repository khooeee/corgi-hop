import {box,ctx,place,rect,stamp} from './pixel.ts'

const dark='#3B1E10', tan='#DA914E', light='#FDE496', shade='#B86228', white='#FFFFDF'
const ear=[
  '..dd......',
  '.dffd.....',
  '.dfafd....',
  'dfaaafd...',
  'dfabbafd..',
  'dfabbbafd.',
  'dfabbbbaad',
  'daabbbbaa.',
  'daaaaaaa..',
  'daaaaa....'
]
const crown=['d...d...d','dg.dgd.gd','dgggggggd','.dgrgrgd.','.ddddddd.']
const paw=['..ddd..','.dwwwd.','dwwwwwd','dwfwwfd','.dfffd.','..ddd..']
const colors={d:dark,f:light,a:tan,b:shade,w:white,g:'#ffca39',r:'#ff5658'}

function accessory(id:number){
  if(id===1){
    rect(-11,-6,22,5,dark)
    rect(-10,-5,20,3,'#da384e',1)
    box(-6,-5,13,1,'#ff7762')
    rect(-3,-4,6,5,dark,1);rect(-2,-4,4,4,'#ffd35a',1)
  }
  if(id===2) stamp(['..dd.dd..','.drrdrrd.','.drfgfrd.','drrgggrrd','drrgggrrd','.drfgfrd.','.drrdrrd.','..dd.dd..'],colors,-13,-29)
  if(id===3){
    rect(-6,-33,12,10,dark);box(-5,-32,10,8,'#423451')
    box(-5,-27,10,2,'#eb4555');rect(-9,-25,18,3,dark,1)
    box(-4,-31,2,3,'#746789')
  }
  if(id===4) place(0,-22,()=>stamp(crown,colors,-4,-5),1.6)
}

export function corgi(x:number,y:number,time:number,style:{
  scale?:number,face?:number,outfit?:number,running?:boolean,air?:boolean,land?:boolean,dig?:boolean,happy?:boolean
}={}){
  const {scale=1,face=1,outfit=0,running,air,land,dig,happy}=style
  const stride=Math.sin(time*21)
  const bob=air?0:dig?Math.round(2*stride):running?Math.round(1.5*Math.abs(stride)):Math.round(Math.sin(time*3)*.7)
  const blink=(time%3.48)>.0 && (time%3.48)<.095
  place(x,y,()=>{
    ctx.scale(land?1.13:air?.94:1,land?.83:air?1.08:1)
    for(const side of [-1,1]){
      const d=running?Math.round(stride*side*2):0
      const raise=air?1:running?Math.max(0,d):0
      place(7*side+d,-5-raise,()=>{
        rect(-3,-3,6,7,dark);box(-2,-2,4,5,shade)
        stamp(paw,colors,-3,-1)
      })
      const wave=air?-4:running?-d:dig?5+Math.round(stride*side*2):happy?Math.round(Math.sin(time*5)*2)-2:0
      place(13*side,-9+wave-bob,()=>{
        rect(-4,-3,8,7,dark)
        box(-3,-2,6,5,tan)
        stamp(paw,colors,0,-3)
      },1,side<0)
    }
    place(0,-bob+(dig?3:0),()=>{
      rect(-13,-25,26,23,dark,6)
      rect(-12,-24,24,21,shade,5)
      rect(-12,-24,24,18,tan,5)
      for(const side of [-1,1]) place(0,0,()=>{
        stamp(ear,colors,-13+(air?1:0),-32+(land?2:0)+(running?Math.round(stride*side):0))
        box(-10,-21,3,1,light);box(-8,-22,4,1,light)
      },1,side>0)
      box(-6,-24,12,1,light)
      // White blaze, cheeks and bib.
      rect(-2,-24,4,14,white,1);rect(-3,-19,6,10,white)
      rect(-6,-15,12,10,white,3)
      rect(-11,-12,22,8,white,4);rect(-9,-9,18,6,white,3)
      for(const side of [-1,1]){
        const ex=side*7
        rect(ex-2,-20,4,2,light,1)
        if(blink || dig) box(ex-2,-14,4,1,dark)
        else {
          rect(ex-2,-17,4,5,dark,1)
          box(ex-1,-16,1,1,white)
          box(ex,-14,1,1,shade)
        }
        box(side*9-1,-12,3,1,shade)
      }
      rect(-3,-14,6,3,dark,1);box(-2,-14,2,1,shade)
      box(-1,-11,2,2,dark)
      box(-4,-10,8,2,dark);box(-5,-11,1,2,dark);box(4,-11,1,2,dark)
      if(happy || running || (time%5)<3){
        const pant=Number((time*5%2)>1)
        rect(-3,-9,6,5+pant,dark,2)
        rect(-2,-8,4,3+pant,'#ff796f',1)
        box(0,-8,1,2,'#cb444c')
      } else box(-2,-9,4,1,white)
      accessory(outfit)
    })
  },scale,face===-1)
}
