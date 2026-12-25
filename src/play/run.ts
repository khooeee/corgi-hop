import { course, size, type Platform, type Pickup } from './course.ts'
import {position, threat} from './motion.ts'
import {collected, type Book} from './saves.ts'
import {TreatTrail} from './trail.ts'

export type Input={dir:number, jump:boolean, press:boolean, dig:boolean, descend:boolean, bolt:boolean}
export type Cue='jump'|'spring'|'ball'|'dig'|'bone'|'toy'|'cake'|'check'|'fall'|'finish'|'land'|'upgrade'|'bolt'|'pop'
type Spark={x:number,y:number,dx:number,dy:number,life:number,color:string}
const approach=(v:number,target:number,d:number)=>v+Math.min(d,Math.max(-d,target-v))
const near=(a:number,b:number,amount:number)=>Math.abs(a-b)<amount
export const speed=144
export const flightSeconds=5

export class Run {
  level
  page
  x=0; y=0; vx=0; vy=0; time=0; face=1; camX=0; camY=0
  lastGround=0; bouncing=false
  jumpWindow=0; buffer=0; jumpsUsed=0; flight=0
  trail:TreatTrail
  bolt=0; boltWait=0; bubble=false; floating=false
  pulls:{x:number,y:number,life:number}[]=[]
  dig=0; squash=0; hurt=0; respawn=0; complete=false; area=0
  floor?:Platform
  message=''; banner=0
  taken=new Set<Pickup>()
  balls=new Map<Pickup,number>()
  sparks:Spark[]=[]
  dirty=false
  cue:(s:Cue)=>void

  constructor(index:number,book:Book,cue:(s:Cue)=>void, restart=false){
    this.level=course(index)
    this.page=book.levels[index]
    this.trail=new TreatTrail(book)
    if(restart || this.page.finished) {
      this.page.check=0; this.page.elapsed=0; this.page.finished=false
    }
    this.area=this.page.check
    book.last=index
    this.cue=cue
    const seen={bone:new Set(this.page.bone),cake:new Set(this.page.cake),toy:new Set(this.page.toy)}
    for(const p of this.level.items) if(p.kind!=='ball' && seen[p.kind].has(p.id)) this.taken.add(p)
    this.spawn()
    this.say(this.level.world.areas[this.area])
  }

  spawn(){
    const start=this.level.checks[this.area]
    this.x=start.x; this.y=start.y; this.vx=this.vy=0; this.face=1
    this.camX=Math.max(0,this.x-156); this.camY=this.y-180
    this.floor=this.level.platforms.find(p=>this.y===p.y && this.x>=p.x && this.x<p.x+p.w)
    this.lastGround=this.y; this.bouncing=false; this.finale=false
    this.jumpWindow=.1; this.flight=this.dig=this.buffer=this.jumpsUsed=0
    this.bolt=this.boltWait=0; this.floating=false
    this.bubble=this.trail.unlocked.has('bubble')
    this.hurt=this.time>0?1:0
    for(const p of this.level.platforms) p.collapse=0
  }

  say(s:string){ this.message=s; this.banner=2.3 }

  burst(x:number,y:number,color:string,n=5){
    for(let i=0;i<n;i++){
      const r=2*Math.PI*i/n
      this.sparks.push({x,y,dx:Math.cos(r)*55,dy:Math.sin(r)*60-37,life:.38,color})
    }
  }

  fail(){
    if(this.respawn>0) return
    this.flight=0
    this.respawn=.5; this.cue('fall'); this.burst(this.x,this.y-10,'#fffbdb',10)
  }

  step(dt:number,input:Input){
    if(this.complete) return
    this.time+=dt; this.page.elapsed+=dt
    this.trail.timer=Math.max(0,this.trail.timer-dt)
    if(this.pulls.length){
      for(const p of this.pulls)p.life-=dt
      this.pulls=this.pulls.filter(p=>p.life>0)
    }
    for(const s of this.sparks){s.life-=dt;s.x+=s.dx*dt;s.y+=s.dy*dt;s.dy+=290*dt}
    this.sparks=this.sparks.filter(s=>s.life>0)
    if(this.respawn>0){
      this.respawn=Math.max(0,this.respawn-dt)
      if(this.respawn<=0) this.spawn()
      return
    }
    for(const key of ['banner','dig','hurt','squash','buffer','jumpWindow','bolt','boltWait'] as const)
      this[key]=Math.max(0,this[key]-dt)
    const p=this.floor
    if(this.flight>0)this.fly(dt,input)
    else this.move(dt,input)
    this.x=Math.max(12,Math.min(this.level.width-12,this.x+dt*this.vx))
    const old=this.y
    this.y+=this.vy*dt
    this.floor=undefined
    if(this.vy>=0)this.land(old,p)
    if(this.y-this.lastGround>196){this.fail();return}
    this.collect()
    this.camera(dt)
  }

  fly(dt:number,input:Input){
    this.face=1
    this.vx=input.dir>0?speed:0
    this.vy=(Number(input.descend)-Number(input.jump))*speed
    // Leave the course in view, including higher ledges ahead of a climb.
    if(this.vy<0){
      let top=Infinity
      for(const p of this.level.platforms){
        if(p.x>this.x+180)break
        if(p.x+p.w>=this.x-50)top=Math.min(top,p.y)
      }
      if(this.y<=top-145)this.vy=0
    }
    this.flight=Math.max(0,this.flight-dt)
    if(!this.flight){
      this.vy=0
      this.burst(this.x,this.y-14,'#c7f464',8)
    }
  }

  get airJump(){return this.jumpsUsed<(this.trail.unlocked.has('jump')?2:1)}

  move(dt:number,input:Input){
    const p=this.floor
    if(p){
      this.jumpsUsed=0
      this.jumpWindow=.095
      this.x+=position(p,this.time)-position(p,this.time-dt)
      if(p.kind==='belt') this.x+=dt*36
      if(p.kind==='fragile' && p.collapse>this.time && p.collapse-this.time<2.3) this.floor=undefined
    }
    if(input.dir && !this.bolt)this.face=input.dir
    if(input.bolt && !this.boltWait && this.trail.unlocked.has('bolt')){
      this.bolt=.15; this.boltWait=this.trail.unlocked.has('rainbow')?.6:1.2
      this.cue('bolt'); this.burst(this.x,this.y-12,'#ffca44',8)
    }
    const ice=this.level.index===2 && p?.kind==='normal'
    if(this.bolt)this.vx=this.face*420
    else {
      const v=Math.max(-speed,Math.min(speed,this.vx))
      this.vx=approach(v,input.dir*speed,dt*(ice? (input.dir?365:118) : p?1610:970))
    }
    if(input.press) this.buffer=.12
    if(this.buffer && (this.jumpWindow || this.airJump)){
      if(!this.jumpWindow)this.jumpsUsed++
      this.bouncing=false
      this.vy=-320
      this.jumpWindow=this.buffer=this.dig=0; this.floor=undefined
      this.cue('jump')
      if(this.jumpsUsed===2)this.burst(this.x,this.y,'#8fefff',9)
      else this.burst(this.x,this.y,'#ffffdf',3)
    }
    if(!input.jump && !this.bouncing && this.vy < -151) this.vy=-151
    if(input.dig && this.floor && !this.dig){
      this.dig=.38; this.cue('dig'); this.burst(this.x,this.y,'#d38558',8)
    }
    this.floating=input.jump && this.jumpsUsed===2 && this.vy>=0 && this.trail.unlocked.has('cloud')
    this.vy=Math.min(this.vy+dt*764,this.floating?78:490)
  }

  land(old:number,prev?:Platform){
    for(const p of this.level.platforms){
      if(p.x>this.x+34) break
      if(old>p.y+.01 || this.y<p.y || p.x+p.w<this.x-33) continue
      if(p.collapse>this.time && p.collapse-this.time<2.3) continue
      const left=position(p,this.time)
      if(this.x+size/2<=left || this.x-size/2>=left+p.w) continue
      this.y=this.lastGround=p.y; this.floor=p; this.jumpsUsed=0; this.bouncing=this.floating=false
      if(!prev && this.vy>80){
        this.squash=.11; this.burst(this.x,this.y,'#fff2cc',4)
        if(this.vy>390) this.cue('land')
      }
      if(p.kind==='fragile' && this.time>=p.collapse) p.collapse=this.time+3.55
      this.vy=0
      if(!this.flight && (p.kind===this.level.world.spring || p.kind==='umbrella')){
        this.bouncing=true; this.vy=-422; this.floor=undefined; this.jumpWindow=0; this.cue('spring')
      }
      break
    }
  }

  biscuit(p:Pickup){
    if(this.trail.unlocked.has('magnet'))this.pulls.push({x:p.x,y:p.y,life:.16})
    const reward=this.trail.collect()
    if(!reward)return
    if(reward.id==='bubble')this.bubble=true
    this.cue('upgrade')
    this.burst(this.x,this.y-14,'#ffca44',7)
    this.burst(this.x,this.y-14,'#ff96b9',8)
    this.burst(this.x,this.y-14,'#94f6fb',9)
  }

  collect(){
    for(const a of this.level.hazards){
      if(this.hurt || Math.abs(a.platform.x+a.platform.w/2-this.x)>125) continue
      const h=threat(a,this.time)
      if(h.active && near(h.x,this.x,(size+h.w)/2) && near(h.y,this.y-12,(size+h.h)/2)){
        if(!this.bubble){this.fail();return}
        this.bubble=false; this.hurt=1; this.cue('pop')
        this.burst(this.x,this.y-12,'#a8efff',12)
        this.say('Bubble popped!')
      }
    }
    const magnet=this.trail.unlocked.has('magnet')
    for(const p of this.level.items){
      const touching=near(this.x,p.x,23) && near(this.y-12,p.y,22)
      const ready=p.kind==='ball'?this.balls.get(p):undefined
      if(ready!==undefined){
        // Waiting on a used ball must not immediately renew the flight.
        if(!touching && this.time>=ready)this.balls.delete(p)
        continue
      }
      const attracted=magnet && p.kind==='bone' && (this.x-p.x)**2+(this.y-12-p.y)**2<62**2
      if(!(touching || attracted) || this.taken.has(p))continue
      if(p.buried && !this.dig) continue
      if(p.kind==='ball'){
        this.flight=flightSeconds
        this.balls.set(p,this.time+flightSeconds)
        this.vx=this.vy=this.jumpWindow=this.buffer=this.dig=this.bolt=0
        this.bouncing=this.floating=false
      } else {
        this.taken.add(p)
        const ids=collected(this.page,p.kind)
        ids.push(p.id); this.dirty=true
        if(p.kind==='bone')this.biscuit(p)
        else this.say(p.kind==='toy'?'LOST TOY  '+ids.length+'/5':'CROWN CUPCAKE  '+ids.length+'/3')
      }
      this.cue(p.kind);this.burst(p.x,p.y,'#fff7a8',p.kind==='bone'?4:12)
    }
    const next=this.level.checks[this.area+1]
    if(next && this.x>=next.x-10 && (this.floor || this.flight>0)){
      this.bubble=this.trail.unlocked.has('bubble')
      this.page.check=++this.area; this.dirty=true;this.cue('check')
      this.say('CHECKPOINT  '+this.level.world.areas[this.area])
    }
    if(this.x>=this.level.finale && this.area===3) this.sayFinale()
    if(this.x>=this.level.goal.x-13 && this.floor){
      this.complete=this.page.finished=this.page.complete=this.dirty=true; this.cue('finish')
    }
  }

  finale=false
  sayFinale(){
    if(this.finale) return
    this.finale=true; this.say(this.level.world.areas[4])
  }

  camera(dt:number){
    const target=this.x-(this.face>0?132:332)
    this.camX=Math.min(this.level.width-480,Math.max(0,this.camX+(target-this.camX)*dt*5.4))
    // Start following high leaps early enough for the ears to clear the HUD.
    const height=this.y-this.camY
    const meter=this.flight>0 || this.trail.unlocked.has('bolt')
    const ceiling=90+(meter?Math.max(0,Math.min(25,143-(this.x-this.camX))):0)
    if(this.floor || height<ceiling || height>197){
      const dest=this.y-(this.floor?180:height<ceiling?ceiling:197)
      this.camY+=(Math.min(dest,this.lastGround-90)-this.camY)*dt*9
      this.camY=Math.min(this.camY,this.y-ceiling+20)
    }
  }
}
