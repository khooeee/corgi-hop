import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createCanvas} from '@napi-rs/canvas'
import {paintOn} from '../src/art/paint.ts'
import {stage} from '../src/scenes/stage.ts'
import {newBook} from '../src/play/saves.ts'
import {Run} from '../src/play/run.ts'
import {worlds} from '../src/play/worlds.ts'

const idle={dir:0,press:false,jump:false,descend:false,dig:false}

test('a fall draws the corgi again on the first playable frame and after protection ends',()=>{
  const book=newBook()
  const r=new Run(0,book,()=>{})
  const context=createCanvas(960,540).getContext('2d')
  paintOn(context,2)
  function face(){
    stage(r,book,false,false)
    return context.getImageData((r.x-r.camX-8)*2,(r.y-r.camY-20)*2,32,24).data
  }
  r.floor=undefined
  r.y=r.lastGround+200
  r.step(1/120,idle)
  assert.ok(r.respawn>0)
  for(let i=0;i<65 && r.respawn>0;i++)r.step(1/120,idle)
  for(const ticks of [0,150]){
    for(let i=0;i<ticks;i++)r.step(1/120,idle)
    const visible=face()
    const timer=r.respawn
    r.respawn=.1
    const hidden=face()
    r.respawn=timer
    const changed=visible.reduce((n,channel,i)=>n+Number(Math.abs(channel-hidden[i])>30),0)
    assert.ok(changed>500,'the face must cover the background at the checkpoint')
  }
})

test('repeated deaths at every checkpoint clear the timer and recenter the camera',()=>{
  for(const [id] of worlds.entries()){
    const r=new Run(id,newBook(),()=>{})
    for(const [index,mark] of r.level.checks.entries()){
      r.area=index
      r.fail()
      for(let i=0;i<65;i++)r.step(1/120,idle)
      assert.equal(r.respawn,0)
      assert.equal(r.x,mark.x)
      assert.equal(r.y,mark.y)
      assert.ok(r.x-r.camX>120 && r.x-r.camX<180)
      assert.equal(r.y-r.camY,180)
    }
  }
})
