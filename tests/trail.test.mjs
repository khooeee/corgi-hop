import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createCanvas} from '@napi-rs/canvas'
import {Run,speed} from '../src/play/run.ts'
import {newBook} from '../src/play/saves.ts'
import {threat} from '../src/play/motion.ts'
import {upgrades,TreatTrail} from '../src/play/trail.ts'
import {paintOn} from '../src/art/paint.ts'
import {sniff} from '../src/art/powers.ts'
import {stage} from '../src/scenes/stage.ts'
import {trailMenu} from '../src/scenes/trail.ts'
import {begin,buttons} from '../src/scenes/widgets.ts'

function saved(treats){
  const book=newBook()
  book.levels[1].bone=Array.from({length:treats},(_,i)=>i)
  return book
}
function play(treats=0){
  return new Run(0,saved(treats),()=>{})
}
function advance(r,ticks,extra={}){
  const input={dir:0,press:false,jump:false,descend:false,dig:false,bolt:false,...extra}
  for(let i=0;i<ticks;i++)r.step(1/120,input)
}

test('the first biscuit trail unlocks an extra jump once and survives retries and level changes',()=>{
  const book=newBook(),sounds=[]
  const r=new Run(0,book,c=>sounds.push(c))
  advance(r,142,{dir:1})
  assert.equal(r.trail.total,5)
  assert.equal(r.trail.notice.name,'Double Jump+')
  assert.ok(r.trail.timer>0)
  assert.equal(sounds.filter(c=>c==='upgrade').length,1)
  r.fail()
  advance(r,65)
  advance(r,142,{dir:1})
  assert.equal(r.trail.total,5)
  const restored=JSON.parse(JSON.stringify(book))
  const replay=new Run(0,restored,()=>{},true)
  advance(replay,142,{dir:1})
  assert.equal(replay.trail.total,5)
  const other=new Run(1,restored,()=>{})
  assert.ok(other.trail.unlocked.has('jump'))
  assert.equal(other.trail.notice,undefined)
  advance(other,142,{dir:1})
  assert.equal(other.trail.total,10)
  assert.equal(other.trail.next.name,'Bolt')
})

test('old saves unlock every milestone in order and the total keeps growing at max level',()=>{
  const trail=new TreatTrail(newBook())
  for(const u of upgrades){
    while(trail.total+1<u.at)assert.equal(trail.collect(),undefined)
    assert.ok(!trail.unlocked.has(u.id))
    assert.equal(trail.collect(),u)
    assert.deepEqual(new TreatTrail(saved(trail.total)).unlocked,trail.unlocked)
  }
  assert.equal(trail.next,undefined)
  assert.equal(trail.collect(),undefined)
  assert.equal(trail.total,601)
})

test('Double Jump+ adds exactly one more leap and Cloud Paws lets go on release',()=>{
  for(const treats of [5,350]){
    const r=play(treats)
    for(let i=0;i<3;i++){
      advance(r,1,{press:true,jump:true})
      assert.ok(r.vy< -300)
      advance(r,34,{jump:true})
    }
    const vy=r.vy
    advance(r,1,{press:true,jump:true})
    assert.ok(r.vy>vy)
    advance(r,40,{jump:true})
    assert.equal(r.floating,treats===350)
    if(r.floating)assert.equal(r.vy,78)
    advance(r,4)
    assert.ok(!r.floating && r.vy>78)
    advance(r,125)
    assert.ok(r.floor && r.airJump)
  }
})

test('a full triple jump keeps the corgi face below the progress meter',()=>{
  const r=play(25)
  let top=Infinity
  for(let i=0;i<180;i++){
    advance(r,1,{jump:true,press:i%50===0 && i<=100})
    top=Math.min(top,r.y-r.camY-34)
  }
  assert.ok(top>34,'ears reach '+top)
})

test('Bolt is directional, works midair, and Rainbow Rush halves its cooldown',()=>{
  const locked=play(11)
  advance(locked,1,{bolt:true})
  assert.equal(locked.bolt,0)
  for(const treats of [12,600]){
    const r=play(treats),start=r.x
    advance(r,1,{dir:-1,bolt:true,jump:true,press:true})
    assert.ok(r.vx< -speed && r.vy<0)
    advance(r,24,{jump:true})
    assert.ok(r.x<start-55 && r.x>start-85)
    advance(r,1,{dir:1,bolt:true})
    assert.equal(r.bolt,0)
    advance(r,50)
    advance(r,1,{dir:1,bolt:true})
    assert.equal(r.vx>speed,treats===600)
  }
})

test('collecting a tennis ball cancels Bolt and keeps its own five-second flight controls',()=>{
  const r=play(600)
  advance(r,1,{bolt:true})
  const ball=r.level.items.find(p=>p.kind==='ball')
  r.x=ball.x;r.y=ball.y+12;r.floor=undefined
  r.collect()
  assert.equal(r.bolt,0)
  assert.equal(r.flight,5)
  advance(r,600,{bolt:true,dir:-1})
  assert.equal(r.x,ball.x)
  assert.equal(r.flight,0)
})

test('Treat Magnet attracts only biscuits and never counts one twice',()=>{
  for(const n of [49,50]){
    const r=play(n)
    r.level.items=['bone','toy','cake','ball'].map(kind=>({kind,id:0,x:r.x+49,y:r.y-12}))
    advance(r,2)
    assert.equal(r.taken.size,Number(n===50))
    assert.equal(r.trail.total,n===50?51:49)
    assert.equal(r.flight,0)
    assert.equal(r.pulls.length,Number(n===50))
    advance(r,24)
    assert.equal(r.pulls.length,0)
  }
})

test('Bubble Guard stops one hazard hit, recharges at checkpoints and never prevents falls',()=>{
  const r=play(100)
  const mower=r.level.hazards.find(h=>h.kind==='mower')
  const h=threat(mower,r.time)
  r.floor=undefined;r.x=h.x;r.y=h.y+12;r.collect()
  assert.ok(!r.bubble && r.hurt && !r.respawn)
  r.collect()
  assert.equal(r.respawn,0)
  r.hurt=0;r.collect()
  assert.ok(r.respawn)
  advance(r,65)
  assert.ok(r.bubble)
  r.bubble=false
  r.x=r.level.checks[1].x;r.collect()
  assert.ok(r.bubble)
  r.y=r.lastGround+200;r.floor=undefined
  advance(r,1)
  assert.ok(r.respawn)
})

test('Super Sniffer marks buried toys until they are dug up',()=>{
  const r=play(200)
  const toy=r.level.items.find(p=>p.buried)
  const ctx=createCanvas(480,270).getContext('2d')
  paintOn(ctx)
  r.x=toy.x;r.camX=r.x-132;r.camY=toy.y-170
  function marked(){
    ctx.clearRect(0,0,480,270)
    sniff(r)
    return ctx.getImageData(120,118,24,32).data.some(c=>c!==0)
  }
  assert.ok(marked())
  r.taken.add(toy)
  assert.ok(!marked())
})

test('Cute changes the face and the trail is accessible before and after all unlocks',()=>{
  const ctx=createCanvas(960,540).getContext('2d')
  paintOn(ctx,2)
  function face(treats){
    const book=saved(treats)
    const r=new Run(0,book,()=>{})
    begin('')
    stage(r,book,false,true)
    assert.ok(buttons.some(b=>b.action==='trail'))
    const pixels=ctx.getImageData((r.x-10)*2,(r.y-18)*2,40,16).data
    begin('back')
    trailMenu(r.trail,1,true)
    assert.deepEqual(buttons.map(b=>b.action),['back'])
    return pixels
  }
  assert.notDeepEqual(face(24),face(25))
  assert.deepEqual(face(25),face(600))
})
