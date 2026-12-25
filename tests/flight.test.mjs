import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createCanvas} from '@napi-rs/canvas'
import {paintOn} from '../src/art/paint.ts'
import {stage} from '../src/scenes/stage.ts'
import {Run} from '../src/play/run.ts'
import {newBook} from '../src/play/saves.ts'

function advance(r,ticks,input={}){
  const keys={dir:0,jump:false,press:false,descend:false,dig:false,...input}
  for(let i=0;i<ticks;i++)r.step(1/120,keys)
}

function pickup(){
  const r=new Run(0,newBook(),()=>{})
  const ball=r.level.items.find(p=>p.kind==='ball')
  advance(r,160,{dir:1})
  advance(r,1,{dir:1,jump:true,press:true})
  advance(r,48,{dir:1,jump:true})
  assert.ok(r.balls.has(ball))
  return {r,ball}
}

test('the opening ball enables up, down, right and hover, with no leftward drift',()=>{
  const {r}=pickup()
  const {x,y}=r
  advance(r,24,{dir:-1})
  assert.equal(r.x,x)
  assert.equal(r.y,y)
  advance(r,30,{dir:1,jump:true})
  assert.ok(r.y<y-30 && r.x>x+30)
  advance(r,30,{descend:true})
  assert.ok(Math.abs(r.y-y)<.01)
  const held=r.x
  advance(r,30)
  assert.equal(r.x,held)
  assert.equal(r.vy,0)
})

test('five seconds count down even if the corgi hovers on the ball',()=>{
  const r=new Run(0,newBook(),()=>{})
  const ball=r.level.items.find(p=>p.kind==='ball')
  r.x=ball.x;r.y=ball.y+12;r.floor=undefined
  r.collect()
  for(let n=5;n>0;n--){
    assert.equal(Math.ceil(r.flight),n)
    advance(r,120)
  }
  assert.equal(r.flight,0)
  assert.equal(r.balls.has(ball),true)
  advance(r,1)
  assert.ok(r.vy>0)
  advance(r,55)
  assert.ok(r.floor)
  assert.equal(r.balls.has(ball),false)
  advance(r,1,{press:true,jump:true})
  advance(r,24,{jump:true})
  assert.ok(r.flight>4)
})

test('the countdown and wings disappear without hiding the corgi',()=>{
  const {r}=pickup()
  advance(r,72)
  const ctx=createCanvas(960,540).getContext('2d')
  paintOn(ctx,2)
  const book=newBook()
  function frame(){
    stage(r,book,false,true)
    const x=Math.round((r.x-r.camX)*2),y=Math.round((r.y-r.camY)*2)
    return {
      wing:ctx.getImageData(x+40,y-74,30,52).data,
      face:ctx.getImageData(x-10,y-38,20,20).data,
      counter:ctx.getImageData(148,84,30,19).data
    }
  }
  const active=frame()
  r.flight=1
  assert.notDeepEqual(active.counter,frame().counter)
  r.flight=0
  const normal=frame()
  assert.notDeepEqual(active.counter,normal.counter)
  assert.notDeepEqual(active.wing,normal.wing)
  assert.deepEqual(active.face,normal.face)
})

test('flight can cross a gap, land and still end on time',()=>{
  const {r}=pickup()
  advance(r,40,{jump:true})
  advance(r,245,{dir:1})
  advance(r,90,{descend:true,dig:true})
  assert.ok(r.floor && r.x>656)
  assert.equal(r.dig,0)
  advance(r,300)
  assert.equal(r.flight,0)
  advance(r,10,{dir:-1})
  assert.ok(r.vx<0)
})

test('a fall clears the flight countdown and restores normal jumps',()=>{
  const {r}=pickup()
  r.fail()
  assert.equal(r.flight,0)
  advance(r,65)
  advance(r,1,{jump:true,press:true})
  advance(r,44,{jump:true})
  advance(r,1,{jump:true,press:true})
  assert.ok(r.vy< -300)
})
