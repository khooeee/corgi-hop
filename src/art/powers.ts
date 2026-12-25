import {ctx,cream,gold,ink,glow,ramp,oval,orb,place,line,path,rect,sparkle} from './paint.ts'
import {goodie} from './goodies.ts'
import type {Upgrade} from '../play/trail.ts'
import type {Run} from '../play/run.ts'

const colors=['#ff597d','#ffab45','#fff06d','#66efaa','#71ceff','#bd90ff']

function heart(x:number,y:number,s=1){
  place(x,y,()=>{
    path(0,6,[[-13,-2,-4,-9,0,-4],[4,-9,13,-2,0,6]],
      ramp(-6,6,'#ffb3ce','#ff537d','#d4225d'),cream,1.1)
    oval(-3.3,-2.8,1.6,.8,'#fff6',-.6)
  },s)
}

function cloud(){
  for(const d of [-1,1])orb(4.3*d,1,3.7,'#fff','#f2fcff','#82bfef')
  orb(0,-1,5,'#fff','#e1f7ff','#86a7e7')
  rect(-5,0,10,4.5,ramp(0,5,'#eefaff','#92ccff'),2)
}

function bubble(x:number,y:number,r:number){
  oval(x,y,r,r,glow(x,y,r,'#ffffff00','#bcedff12','#85e6ff4a','#70cdffa0'),0,'#ecffff',1.2)
  place(x,y,()=>{
    path(-7,-2,[[-6,-6,-2,-7]],undefined,'#fff',1.1)
    path(0,7,[[5,7,7,2]],undefined,'#fcd3ff',.65)
    oval(3,-6,1,.54,'#fffd',.35)
  },r/9)
}

// Shared between the trail, unlock notices and the Bolt indicator.
export function badge(id:Upgrade['id'],x:number,y:number,s=1){
  place(x,y,()=>{
    orb(0,0,11.5,'#71547e','#4b2b59','#2b1936')
    if(id==='jump'){
      for(const dy of [-5,1])path(-5,dy+3,[[0,dy],[5,dy+3]],undefined,dy<0?'#fcffdf':'#74edff',2.5)
    }else if(id==='bolt'){
      path(2,-8,[[-6,1],[-1,1],[-3,8],[6,-1],[1,-1]],ramp(-8,8,'#fffdd3',gold,'#ff8f32'),cream,.7)
    }else if(id==='cute'){
      heart(0,0,1.13)
      sparkle(7,-6,2.1)
    }else if(id==='magnet'){
      ctx.rotate(.5)
      path(-5,-5,[[-5,1],[-5,8,5,8,5,1],[5,-5]],undefined,'#ff6c77',4)
      for(const d of [-1,1])rect(d*5-2,-7,4,4,cream,.6)
    }else if(id==='bubble'){
      bubble(0,0,8.5)
      sparkle(-1,0,4,'#a4fcff')
    }else if(id==='sniffer'){
      line(2,2,6.5,6.5,gold,3.8)
      oval(-1.8,-1.8,5.4,5.4,'#6dc5e9',0,cream,1.65)
      sparkle(-3,-3,2.8,'#ffffff')
    }else if(id==='cloud'){
      cloud()
      sparkle(4,-6,2.7,gold)
    }else {
      for(const [i,c] of colors.entries()){
        const r=8-i*1.2
        path(-r,3,[[-r,3-1.35*r,r,3-1.35*r,r,3]],undefined,c,1.4)
      }
    }
  },s)
}

export function hearts(x:number,y:number,t:number,s=1){
  for(let i=0;i<3;i++){
    const phase=(t*.83+i/3)%1
    const dx=i===1?-19:i===2?3:19
    heart(x+s*(dx+Math.sin(5*t+i)*2),y-s*((i===2?32:22)+13*phase),
      s*Math.sin(Math.PI*phase)*.64)
  }
}

export function powers(r:Run){
  const {x,y,time:t,face,trail}=r
  const rainbow=trail.unlocked.has('rainbow')
  if(r.bolt || (rainbow && Math.abs(r.vx)>60)){
    place(x,y-12,()=>{
      const length=r.bolt?59:36
      const rise=Math.min(12,Math.max(-12,-r.vy*.07))
      if(rainbow){
        for(const [i,c] of colors.entries()){
          const dy=i*2.2-6
          path(-length,dy+rise,[[-24,dy+rise+Math.sin(t*12)*6,-17,dy,-7,dy]],undefined,c+'dc',2.5)
        }
      }
      if(r.bolt){
        for(const d of [-1,0,1])line(-length+9*Math.abs(d),rise+d*9,-12,d*8,d?gold:cream,2)
        sparkle(-length,rise,6)
      }
    },1,face<0)
  }
  for(const p of r.pulls){
    const k=p.life/.16
    goodie('bone',x+(p.x-x)*k,y-12+(p.y-y+12)*k-7*Math.sin(k*Math.PI),0,k)
  }
  if(r.bubble)bubble(x,y-14,23.5+Math.sin(t*4)*.8)
  if(r.floating)place(x,y+1,cloud,1.8)
  if(trail.unlocked.has('cute'))hearts(x,y,t)
}

export function sniff(r:Run){
  if(!r.trail.unlocked.has('sniffer'))return
  const p=r.level.items.find(p=>(p.kind==='toy'||p.kind==='cake') && Math.abs(p.x-r.x)<500 && !r.taken.has(p))
  if(!p)return
  const dx=p.x-r.camX,dy=p.y-r.camY
  const x=Math.min(461,Math.max(19,dx)),y=Math.min(196,Math.max(83,dy-36))+Math.sin(r.time*5)*2
  place(x,y,()=>{
    ctx.rotate(Math.atan2(dy-y,dx-x))
    path(9,-5,[[19,0],[9,5]],gold,ink,1)
  })
  oval(x,y,11,11,cream,0,ink,1.3)
  goodie(p.kind,x,y,p.id)
  sparkle(x-9,y-7,3.5,gold)
}
