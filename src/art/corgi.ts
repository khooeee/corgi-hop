import {across,ctx,glow,line,orb,oval,path,place,ramp,rect,sparkle} from './paint.ts'

const edge='#90421f', brown='#3b1e10', white='#ffffef'
const fur='#da914e', honey='#fde496', rust='#b86228'

function ear(tip:number){
  place(8,-21,()=>{
    ctx.rotate(tip)
    path(-4,-2,[[1,-10,4.3,-12,5.4,-11.6],[7,-11.2,7.2,-1,3.7,2.3],[-4,0]],
      glow(4,-11,12,honey,'#ffa545',rust),edge,.65)
    path(-1.9,-2,[[1,-6.8,3.6,-9.3,4.2,-9.2],[5,-9,5.4,-2,3,.6]],
      ramp(-9,0,'#ffd5aa','#fb956c','#a84231'),'#ca6c33',.5)
    path(-2,-5,[[.5,-8.3,2.8,-10.3,4,-10.7]],undefined,'#ffe799',.55)
    path(1,-1,[[2,-3,3.3,-4],[2.9,-2.5],[4,-3.2],[2.9,.6]],'#ffe9b0')
  })
}

function paw(x:number,y:number,tilt:number){
  place(x,y,()=>{
    ctx.rotate(tilt)
    oval(0,0,3.6,3.1,glow(-.9,-1.7,5.2,white,'#fff5d9','#d58b59'),0,'#99502d',.48)
    for(const dx of [-1.05,1.05]){
      path(dx,1.4,[[dx-.3,2.1,dx,2.7]],undefined,'#dca874',.35)
    }
  })
}

function eye(x:number,blink:number,cute:boolean){
  place(x,-14.35,()=>{
    if(cute)ctx.scale(1.33,1.28)
    oval(0,-.25,2.65,3.1,'#9b4b1e44')
    ctx.scale(1,1-.89*blink)
    oval(0,0,2.26,2.72,ramp(-3,2.8,'#241725','#271722','#734330'),0,brown,.32)
    oval(.1,-.4,1.88,2.12,'#251721')
    oval(-.72,-1.26,.81,.86,'#fff')
    if(cute)sparkle(.85,.75,1.18,'#ffbddb')
    else oval(.89,.92,.38,.38,'#ffeec4')
  })
}

function face(t:number,panting:boolean,blink:number,look:number,cute:boolean){
  const blush=cute?'#ff4285':'#ff8669'
  // Soft, slightly squared cheeks keep the silhouette close to the collision box.
  path(0,-25.2,[[9,-25.2,12.6,-23.4,13.1,-14.5],[14.4,-4.4,9.3,-3.1,0,-3.1],
    [-9.3,-3.1,-14.4,-4.4,-13.1,-14.5],[-12.6,-23.4,-9,-25.2,0,-25.2]],
    glow(-4.4,-21.6,20,'#ffd976','#f8a73f',fur,rust),edge,.68)
  path(-11.9,-17.6,[[-10.7,-24,-5.7,-24.1,-1,-24.2]],undefined,'#ffeaa078',.86)
  path(0,-25.1,[[3.1,-25.1,.6,-19.5,4.6,-14.4],[8.8,-9.1,11.2,-12.6,13,-11.6],
    [13,-6.6,9.4,-3.1,0,-3.1],[-9.4,-3.1,-13,-6.6,-13,-11.6],
    [-11.2,-12.6,-8.8,-9.1,-4.6,-14.4],[-.6,-19.5,-3.1,-25.1,0,-25.1]],
    ramp(-25,-3,white,'#fff5dd','#ffffe4','#f6c795'))
  for(const d of [-1,1]){
    oval(6.8*d,-19.45,2,.98,glow(6.1*d,-20.3,3,white,'#ffeab0','#efab5b'),.25*d)
    oval(9*d,-11.25,3.27,1.8,glow(9*d,-11.3,2.9,blush+'af',blush+'00'))
    eye(6.57*d+look,blink,cute)
  }
  place(look,-10.25,()=>{
    const open=1.4+.28*Math.sin(t*6)+(panting?1.55:.35)
    oval(0,.8,3.48,open,'#4c2029')
    oval(0,open,1.95,1.83+.32*Math.sin(t*7),ramp(.3,5,'#ad384a','#fb6470','#ffa295'),0,'#9e4043',.27)
    line(0,open-1,0,open+.12,'#c54b54',.32)
    for(const d of [-1,1]){
      oval(d*1.97,-.76,2.9,2.13,glow(d*1.64,-1.7,3.5,'#fffef7',white,'#f9d5a4'))
      path(0,-.2,[[1.3*d,1.55,3.75*d,1.42,4.48*d,-.26]],undefined,brown,.74)
      for(let j=0;j<2;j++)oval(d*(2.9+j*.8),-1.14+j*.45,.16,.16,'#d19467')
    }
    path(0,.06,[[-.9,.06,-3.52,-1.78,-2.57,-3],[-1.95,-3.81,1.95,-3.81,2.57,-3],
      [3.52,-1.78,.9,.06,0,.06]],ramp(-3.6,.06,'#684246','#301d22','#281723'),brown,.34)
    oval(-.56,-2.8,1.22,.43,'#ffffff98',-.08)
  })
}

function accessory(id:number){
  if(id===1){
    path(-10.5,-5.1,[[8,-1.4,10.4,-5.3],[9,-2.8],[2,-.5],[-9,-3]],
      ramp(-5,0,'#ff7561','#e93845','#8b2532'),'#932c2c',.4)
    orb(1.2,-2.47,1.6,'#fff4a5','#ffc334','#cd682e')
  }
  if(id===2)place(-9,-22,()=>{
    for(let i=0;i<6;i++){
      ctx.rotate(Math.PI/3)
      oval(0,-2.4,1.85,2.6,ramp(-5,0,'#ffb9c1','#ff657a','#c83246'))
    }
    orb(0,0,2,'#fff4a5','#ffc334','#cd682e')
  })
  if(id===3){
    rect(-6,-33,12,9,across(-6,6,'#26192d','#69577b','#26192d'),1.5)
    rect(-6,-27,12,2,'#ef4860')
    oval(0,-24.8,8.6,1.32,'#30213a')
  }
  if(id===4){
    path(-6,-29,[[-3,-26.6],[0,-31],[3,-26.6],[6,-29],[5,-23],[-5,-23]],
      ramp(-31,-23,'#fffca8','#ffcf30','#e57d19'),'#b56321',.56)
    for(const i of [-1,0,1])orb(i*5.8,i?-29:-31,.92,'#fff8a1','#ffdb5e','#da8340')
    orb(0,-25.4,1.4,'#ffc092','#ff4351','#b72d36')
  }
}

export function corgi(x:number,y:number,time:number,style:{
  scale?:number,face?:number,outfit?:number,running?:boolean,air?:boolean,land?:boolean,dig?:boolean,happy?:boolean,cute?:boolean
}={}){
  const {scale=1,face:dir=1,outfit=0,running,air,land,dig,happy,cute=false}=style
  const stride=Math.sin(time*21)
  const bob=air?0:dig?1.4*stride-1.6:running?1.5*Math.abs(stride):.36*Math.sin(time*3)
  const blink=dig?1:Math.max(0,1-Math.abs((time%3.48)-.22)*11)
  place(x,y,()=>{
    ctx.scale(land?1.08:air?.96:1,land?.91:air?1.035:1)
    for(const d of [-1,1]){
      const step=running?stride*d:0
      const lift=air?1.25:Math.max(0,step*2.3)
      oval(d*7,-6-lift,3.1,4.6,ramp(-9,-4,rust,fur))
      paw(7*d+step*2,-2.85-lift,-.1*d+step*.23)
      const wave=air?-3.5:dig?4.5+stride*d*2:happy?Math.sin(time*5)*1.25-1:-step*2.55
      place(10*d,-9-bob,()=>{
        ctx.rotate(wave*.16)
        rect(0,-2.8,6.6,5.6,ramp(-3,3,honey,fur,rust),2,edge,.4)
        paw(6,0,-.6)
      },1,d<0)
    }
    place(0,-bob,()=>{
      ctx.rotate(running?.035*stride:Math.sin(time*2.1)*.018)
      for(const d of [-1,1]) place(0,0,()=>ear((air?.14:0)+Math.sin(time*4+d)*.033+stride*(running?.08:0)),1,d<0)
      face(time,!!(running||happy),blink,running?.72:0,cute)
      accessory(outfit)
    })
  },scale,dir<0)
}
