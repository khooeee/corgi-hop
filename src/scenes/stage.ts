import {scenery} from '../art/scenery.ts'
import {landmark} from '../art/landmarks.ts'
import {platform} from '../art/terrain.ts'
import {enemy} from '../art/enemy.ts'
import {goodie} from '../art/goodies.ts'
import {marker} from '../art/markers.ts'
import {corgi} from '../art/corgi.ts'
import {wings} from '../art/wings.ts'
import {badge,powers,sniff} from '../art/powers.ts'
import {tip} from '../play/trail.ts'
import {box,ctx,rect,place,ink,cream,gold,coral,sparkle,shadow} from '../art/paint.ts'
import {measure,text} from '../art/type.ts'
import {position} from '../play/motion.ts'
import {flightSeconds,type Run} from '../play/run.ts'
import type {Book} from '../play/saves.ts'
import {button,buttons,musicButton} from './widgets.ts'

function hud(r:Run,book:Book,touch:boolean){
  const {world,index}=r.level
  rect(7,7,132,27,ink+'ef',9)
  text((index+1)+'  '+world.title,15,12,cream,1,'left',116)
  box(15,25,116,3,'#725574')
  box(15,25,116*r.x/r.level.goal.x,3,'#9bdf67')
  for(const a of r.level.checks)box(15+116*a.x/r.level.goal.x,23,2,7,gold)
  const {next,total,notice,timer}=r.trail
  buttons.push({x:145,y:7,w:136,h:27,action:'trail',label:'Treat Trail'})
  rect(145,7,136,27,ink+'ef',9,gold,.85)
  goodie('bone',158,20)
  text(next?.name??'All unlocked',170,12,gold,1,'left',65)
  text(next?total+'/'+next.at:String(total),273,12,cream,1,'right',36)
  rect(170,25,103,3.2,'#725574')
  rect(170,25,103*(next?total/next.at:1),3.2,gold)
  rect(287,7,94,27,ink+'ef',9)
  goodie('toy',300,20);text(r.page.toy.length+'/5',321,17,cream)
  goodie('cake',346,20);text(r.page.cake.length+'/3',366,17,cream)
  button('pause','Pause',400,19,24,24)
  musicButton(book.musicOff,430,19)
  button(book.muted?'silent':'sound',book.muted?'Unmute':'Mute',460,19,24,24)
  if(r.flight>0){
    const tint=r.flight<=2?gold:'#c7f464'
    rect(7,38,91,24,ink,9)
    goodie('ball',19,50)
    text('Flight',32,42,cream,1,'left')
    text(Math.ceil(r.flight)+'s',88,42,tint,1.24,'right')
    rect(32,54,56,3.5,'#725574')
    rect(32,54,56*r.flight/flightSeconds,3.5,tint)
  }else if(r.trail.unlocked.has('bolt')){
    rect(7,38,70,21,ink+'ef',10)
    badge('bolt',18,48.5,.82)
    const label=r.boltWait?(Math.ceil(r.boltWait*10)/10).toFixed(1)+'s':touch?'Bolt':'X  Bolt'
    text(label,51,45,r.boltWait?cream:gold)
  }
  const y=r.y-r.camY<110?173:40
  if(notice && timer){
    rect(120,y,240,32,ink+'f5',12,gold,1)
    badge(notice.id,138,y+16,1.03)
    text(notice.name+' unlocked!',252,y+5,gold,1.16)
    text(tip(notice,touch),252,y+19,cream,1,'center',201)
  }else if(r.banner){
    const w=measure(r.message)+24
    rect(240-w/2,y,w,20,ink+'e6',10)
    text(r.message,240,y+6,gold)
  }
  let prompt=''
  if(r.x<478 && r.area===0){
    if(r.trail.unlocked.has('jump'))prompt=touch?'Tap Jump three times':'Move with arrows   /   Press Space up to three times'
    else prompt=touch?'Tap Jump twice to double jump':'Move with arrows   /   Press Space twice to double jump'
  }
  const clue=r.level.signs.find(s=>s.text && Math.abs(s.x-r.x)<148 && s.kind!=='start')
  if(clue && (clue.kind!=='dig'||!r.page.toy.includes(1)))prompt=clue.kind==='dig' && touch?'DIG AT THE SPARKLE':clue.text
  if(r.flight>0)prompt=touch?'Fly up, down or right':'Fly with Up, Down and Right'
  if(prompt){
    const w=measure(prompt)+20
    rect(240-w/2,225,w,18,ink+'ec',9);text(prompt,240,231,cream)
  }
}

export function stage(r:Run,book:Book,touch:boolean,playing:boolean){
  const t=r.time
  const {index,world}=r.level
  const visible=(x:number,w=0)=>x+w>=r.camX-44 && x<=r.camX+524
  scenery(index,r.camX,t)
  place(-r.camX,-r.camY,()=>{
    for(const p of r.level.platforms)if(visible(p.x,p.w))landmark(p,index,r.area,t)
    for(const m of r.level.signs){
      if(!visible(m.x,38) || (m.kind==='dig' && r.page.toy.includes(1)))continue
      marker(m,t,m.x<=r.level.checks[r.area].x)
    }
    for(const p of r.level.platforms){
      if(!visible(p.x,p.w)||p.y<r.camY-150||p.y>r.camY+270)continue
      const left=position(p,t)
      const lag=p.collapse-t
      if(lag>0 && lag<2.3){
        for(let i=0;i<p.w-5;i+=10)box(left+i,p.y,5,2,'#fff5d6a0')
        continue
      }
      platform(p,left,p.y+(lag>0?Math.sin(t*45):0),index,t,world.spring,r.area)
    }
    for(const a of r.level.hazards)if(visible(a.platform.x,a.platform.w))enemy(a,t)
    for(const p of r.level.items){
      if(!visible(p.x)||r.taken.has(p)||p.buried||r.balls.has(p))continue
      const y=p.y+Math.sin(t*3+p.x*.05)*2
      goodie(p.kind,p.x,y,p.id,p.kind==='cake'?1.4:1)
      if((t*2+p.id*.73)%3<.26)sparkle(p.x+6,y-5,3,cream)
    }
    if(r.respawn<=0){
      if(r.floor)shadow(r.x,r.y+1,20,3.8)
      if(playing)sniff(r)
      powers(r)
      if(r.flight>0)wings(r.x,r.y,t)
      if(r.hurt>0){
        ctx.save()
        ctx.globalAlpha=r.hurt
        for(let i=0;i<6;i++){
          const angle=t*3+i*Math.PI/3
          sparkle(r.x+Math.cos(angle)*22,r.y-15+Math.sin(angle)*19,3,cream)
        }
        ctx.restore()
      }
      corgi(r.x,r.y,t,{face:r.face,outfit:book.outfit,running:!r.flight && Math.abs(r.vx)>12,air:!r.floor,
        land:r.squash>0,dig:!!r.dig,cute:r.trail.unlocked.has('cute')})
    }
    for(const s of r.sparks) sparkle(s.x,s.y,Math.ceil(s.life*7),s.color)
  })
  if(playing)hud(r,book,touch)
  if(r.respawn>.32)box(0,0,480,270,coral+'33')
}
