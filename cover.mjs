import { writeFile } from 'node:fs/promises'
import { createCanvas, GlobalFonts } from '@napi-rs/canvas'
import { paintOn, shadow, sparkle, gold, cream } from './src/art/paint.ts'
import { scenery } from './src/art/scenery.ts'
import { soil } from './src/art/terrain.ts'
import { logo } from './src/art/logo.ts'
import { butterfly, flower } from './src/art/garden.ts'
import { corgi } from './src/art/corgi.ts'
import { goodie } from './src/art/goodies.ts'

GlobalFonts.registerFromPath('node_modules/@fontsource/fredoka/files/fredoka-latin-700-normal.woff2','Fredoka')
const art=createCanvas(1440,648)
paintOn(art.getContext('2d'),3)
scenery(0,0,1.8,true)
soil(-12,190,504,58,2,false,true)
for(let i=0;i<12;i++){
  flower(10+i*14,190,2,i)
  flower(470-i*14,190,2,i)
}
logo(.5)
shadow(240,192,60,9,'#26411fa3')
corgi(240,188,.6,{scale:3,happy:true})
for(const i of [-1,1]){
  sparkle(240+i*67,125,5,gold)
  sparkle(240+i*60,145,3,cream)
}
goodie('cake',136,153,0,2)
goodie('ball',336,169,0,2)
butterfly(320,101,1,1)
await writeFile('assets/cover.png',art.toBuffer('image/png'))
