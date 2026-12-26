import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createCanvas} from '@napi-rs/canvas'
import {Music} from '../src/music.ts'
import {newBook,readBook,resetBook,saveBook} from '../src/play/saves.ts'
import {Run} from '../src/play/run.ts'
import {paintOn} from '../src/art/paint.ts'
import {title} from '../src/scenes/title.ts'
import {resetConfirm} from '../src/scenes/menus.ts'
import {stage} from '../src/scenes/stage.ts'
import {begin,buttons} from '../src/scenes/widgets.ts'

function context(decode){
  return {
    currentTime:0,
    sources:[],
    decodeAudioData:decode,
    createBufferSource(){
      const source={
        connect(){},
        start(at,offset){this.at=at;this.offset=offset},
        stop(at){this.stopTime=at}
      }
      this.sources.push(source)
      return source
    },
    createGain(){return {connect(){},gain:{setTargetAtTime(){}}}}
  }
}

test('music starts once and resumes at the same beat after a pause or mute',async()=>{
  for(const padding of [0,.048]){
    let decodes=0
    const ctx=context(async()=>{decodes++;return {duration:96+padding}})
    const music=new Music(ctx,'AA==')
    await music.setPlaying(false)
    assert.equal(decodes,0)
    await music.setPlaying(true)
    await music.setPlaying(true)
    assert.equal(ctx.sources.length,1)
    const first=ctx.sources[0]
    assert.ok(first.loop)
    assert.equal(first.loopEnd-first.loopStart,96)
    assert.equal(first.offset,padding?1105/48000:0)
    ctx.currentTime=100
    await music.setPlaying(false)
    assert.ok(first.stopTime>=100 && first.stopTime<100.1)
    ctx.currentTime=130
    await music.setPlaying(true)
    assert.equal(decodes,1)
    assert.equal(ctx.sources.length,2)
    assert.equal(ctx.sources[1].offset,first.offset+4)
  }
})

test('pausing while the song loads prevents a late start',async()=>{
  const decoded=Promise.withResolvers()
  const ctx=context(()=>decoded.promise)
  const music=new Music(ctx,'AA==')
  const loading=music.setPlaying(true)
  await music.setPlaying(false)
  decoded.resolve({duration:96})
  await loading
  assert.equal(ctx.sources.length,0)
  await music.setPlaying(true)
  assert.equal(ctx.sources.length,1)
})

test('a failed music decode leaves the next play request usable',async()=>{
  const ctx=context(async()=>{throw Error('decode error')})
  const music=new Music(ctx,'AA==')
  await music.setPlaying(true)
  assert.equal(ctx.sources.length,0)
  ctx.decodeAudioData=async()=>({duration:96})
  await music.setPlaying(true)
  assert.equal(ctx.sources.length,1)
})

test('old saves keep their mute setting and music preferences save independently',t=>{
  const original=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  t.after(()=>{
    if(original)Object.defineProperty(globalThis,'localStorage',original)
    else delete globalThis.localStorage
  })
  const old=newBook()
  delete old.musicOff
  old.muted=true
  old.levels[2].bone=[3,8,24]
  let data=JSON.stringify(old)
  Object.defineProperty(globalThis,'localStorage',{configurable:true,
    value:{getItem(){return data},setItem(key,value){data=value}}})
  const book=readBook()
  assert.equal(book.muted,true)
  assert.equal(book.musicOff,false)
  assert.deepEqual(book.levels[2].bone,[3,8,24])
  book.musicOff=true
  book.muted=false
  assert.ok(saveBook(book))
  assert.deepEqual(readBook(),book)
})

test('the title and game have separate music and speaker buttons',()=>{
  paintOn(createCanvas(480,270).getContext('2d'))
  const book=newBook(),r=new Run(0,book,()=>{})
  for(const off of [false,true]){
    book.musicOff=off
    for(const view of [()=>title(book,0,false),()=>stage(r,book,true,true)]){
      begin('')
      view()
      const music=buttons.find(b=>b.action===(off?'noMusic':'music'))
      const speaker=buttons.find(b=>b.action==='sound')
      assert.ok(music && speaker)
      assert.ok(music.x+music.w+4<speaker.x)
    }
  }
})

test('resetBook clears progress, upgrades, outfits and music settings together',()=>{
  const book=newBook()
  book.outfit=4;book.muted=true;book.musicOff=true;book.last=5
  book.levels[0].bone=[1,2,3];book.levels[2].cake=[4];book.levels[5].complete=true
  const reset=resetBook(book)
  assert.equal(reset,book)
  assert.deepEqual(book,newBook())
})

test('restart everything is visible and requires a second action',()=>{
  paintOn(createCanvas(480,270).getContext('2d'))
  const book=newBook()
  begin('')
  title(book,0,false)
  assert.ok(buttons.some(b=>b.action==='reset'))
  begin('cancel-reset')
  resetConfirm(0)
  assert.deepEqual(buttons.map(b=>b.action),['cancel-reset','reset-confirm'])
})
