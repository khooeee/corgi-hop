import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Run, speed } from '../src/play/run.ts'
import { size } from '../src/play/course.ts'
import { newBook } from '../src/play/saves.ts'
import { position, threat } from '../src/play/motion.ts'

const still={dir:0,press:false,jump:false,dash:false,dig:false}
const run=(i=0, book=newBook())=>new Run(i,book,()=>{})
function advance(r,ticks,change={}){
  for(let i=0;i<ticks;i++)r.step(1/120,{...still,...change})
}
function stand(r,p,x=p.x+p.w/2){
  r.floor=p
  r.y=r.lastGround=p.y
  r.camY=p.y-180
  r.x=x
}

test('holding jump clears stairs and tapping keeps the arc short',()=>{
  for(const held of [false,true]){
    const r=run()
    const base=r.y
    advance(r,1,{press:true,jump:true})
    let rise=0
    for(let i=0;i<110;i++){
      advance(r,1,{jump:held})
      rise=Math.max(rise,base-r.y)
    }
    assert.equal(r.y,base)
    assert.ok(held?rise>63&&rise<68:rise>12&&rise<17)
  }
})

test('square body overlaps by one pixel but outstretched paws cannot catch a ledge',()=>{
  for(const overhang of [size/2-1,size/2+1]){
    const r=run()
    r.x=r.floor.x+r.floor.w+overhang
    r.level.platforms=[r.floor]
    advance(r,1)
    assert.equal(!!r.floor,overhang<size/2)
  }
})

test('both a late jump from the edge and a jump queued just before landing work',()=>{
  const r=run()
  r.level.platforms=[r.floor]
  r.x=r.floor.x+r.floor.w+14
  advance(r,6)
  assert.ok(!r.floor)
  advance(r,1,{jump:true,press:true})
  assert.ok(r.vy<0)
  r.x=165;r.y=178;r.vy=100
  advance(r,1,{jump:true,press:true})
  advance(r,5,{jump:true})
  assert.ok(r.vy<0)
})

test('tennis ball gives one midair jump per leap and a temporary dash',()=>{
  const r=run()
  const ball=r.level.items.find(p=>p.kind==='ball')
  stand(r,r.level.platforms.find(p=>ball.x>p.x && ball.x<p.x+p.w),ball.x)
  r.collect()
  assert.equal(r.power,9)
  advance(r,1,{jump:true,press:true})
  advance(r,48,{jump:true})
  advance(r,1,{jump:true,press:true})
  assert.ok(r.vy< -300)
  advance(r,21,{jump:true})
  const vy=r.vy
  advance(r,1,{jump:true,press:true})
  assert.ok(r.vy>vy)
  advance(r,10,{dash:true})
  assert.ok(r.x>ball.x+20 && r.dash>0)
  // Stand clear of the respawning ball.
  r.x=ball.x+35
  advance(r,1200)
  assert.equal(r.power,0)
  advance(r,1,{dash:true})
  assert.equal(r.dash,0)
})

test('a spring bounces without input, moving platforms carry passengers',()=>{
  const r=run(1)
  const spring=r.level.platforms.find(p=>p.kind==='mushroom')
  stand(r,spring)
  advance(r,60)
  assert.ok(spring.y-r.y>100)
  const ride=r.level.platforms.find(p=>p.move)
  const offset=34
  stand(r,ride,position(ride,r.time)+offset)
  r.vy=0
  advance(r,90)
  assert.ok(Math.abs(r.x-position(ride,r.time)-offset)<.01)
})

test('ice extends slides, conveyor belts move feet and a pillow drops away',()=>{
  for(const i of [2,4,5]){
    const r=run(i)
    const p=r.level.platforms.find(p=>p.kind===['normal','belt','fragile'][[2,4,5].indexOf(i)])
    stand(r,p,p.x+15)
    const before=r.x
    if(i===2)r.vx=speed
    advance(r,i===5?166:40)
    if(i===2)assert.ok(r.x-before>36)
    if(i===4)assert.ok(r.x-before>11)
    if(i===5)assert.equal(r.floor,undefined)
  }
})

test('a hazard restores the latest checkpoint and keeps the biscuit collection',()=>{
  const book=newBook(),r=run(0,book)
  const a=r.level.hazards.find(h=>h.kind==='mower')
  r.x=r.level.checks[1].x
  r.collect()
  const bone=r.level.items.find(p=>p.kind==='bone')
  r.x=bone.x;r.y=bone.y+12;r.collect()
  const h=threat(a,r.time)
  r.x=h.x;r.y=h.y+12
  r.collect()
  assert.ok(r.respawn>0)
  advance(r,63)
  assert.equal(r.x,r.level.checks[1].x)
  const restored=run(0,JSON.parse(JSON.stringify(book)))
  assert.equal(restored.x,r.x)
  assert.ok(restored.taken.size>0)
})

test('digging finds a buried toy once and requires contact with soil',()=>{
  const r=run()
  const toy=r.level.items.find(p=>p.buried)
  const p=r.level.platforms.find(p=>p.x<=toy.x&&p.x+p.w>toy.x)
  stand(r,p,toy.x)
  advance(r,1)
  assert.equal(r.page.toy.length,0)
  advance(r,5,{dig:true})
  assert.deepEqual(r.page.toy,[toy.id])
})

test('dropping from the highest cupcake ledge reveals the lower path safely',()=>{
  const r=run()
  const cake=r.level.items.find(p=>p.kind==='cake')
  const top=r.level.platforms.find(p=>p.y===cake.y+23&&p.x<cake.x&&p.x+p.w>cake.x)
  stand(r,top,top.x+top.w+13)
  advance(r,95)
  assert.equal(r.y,top.y+128)
  assert.equal(r.respawn,0)
  assert.equal(r.floor.kind,'safe')
})
