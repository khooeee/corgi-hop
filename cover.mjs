import { writeFile } from 'node:fs/promises'
import { createCanvas } from '@napi-rs/canvas'
import { paintOn, oval, sparkle, gold, cream } from './src/art/pixel.ts'
import { scenery } from './src/art/scenery.ts'
import { soil } from './src/art/terrain.ts'
import { logo } from './src/art/logo.ts'
import { butterfly, flower } from './src/art/garden.ts'
import { corgi } from './src/art/corgi.ts'
import { goodie } from './src/art/goodies.ts'

const art=createCanvas(480,216)
paintOn(art.getContext('2d'))
scenery(0,0,1.8,true)
soil(-12,190,504,58,2,false,true)
for(let i=0;i<12;i++){
  flower(10+i*14,190,2,i)
  flower(470-i*14,190,2,i)
}
logo(.5)
oval(240,191,41,5,'#457334')
corgi(240,188,.6,{scale:3,happy:true})
for(const i of [-1,1]){
  sparkle(240+i*67,125,5,gold)
  sparkle(240+i*60,145,3,cream)
}
goodie('cake',136,153,0,2)
goodie('ball',336,169,0,2)
butterfly(320,101,1,1)
const out=createCanvas(1440,648)
const context=out.getContext('2d')
context.imageSmoothingEnabled=false
context.drawImage(art,0,0,out.width,out.height)
await writeFile('assets/cover.png',out.toBuffer('image/png'))
