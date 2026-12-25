import {box,oval,ink,cream,rect,sparkle,gold} from '../art/pixel.ts'
import {text} from '../art/type.ts'
import {corgi} from '../art/corgi.ts'
import {logo} from '../art/logo.ts'
import {scenery} from '../art/scenery.ts'
import {butterfly,flower} from '../art/garden.ts'
import {soil} from '../art/terrain.ts'
import {button} from './widgets.ts'
import type {Book} from '../play/saves.ts'

export function title(book:Book,t:number,touch:boolean){
  scenery(0,0,t,true)
  soil(-10,190,500,126,t,false,true)
  for(let j=0;j<14;j++){
    const xx=j<7?j*26+8:478-(j-7)*26
    flower(xx,188,t,j)
  }
  const hop=Math.max(0,Math.sin(t*2.1))*9
  oval(240,191,42-Math.round(hop),5,'#386644')
  corgi(240,190-hop,t,{scale:3,outfit:book.outfit,happy:true,air:hop>1,land:hop<1&&Math.cos(t*2.1)<-.97})
  for(const i of [-1,1]){
    sparkle(240+70*i,132+Math.sin(t*3+i)*4,4,gold)
    sparkle(240+60*i,151+Math.cos(t*3+i)*3,3,cream)
  }
  butterfly(308+Math.sin(t*.95)*24,105+Math.cos(t*2)*9,t,1)
  logo(t)
  const progress=book.levels[book.last].check>0 && !book.levels[book.last].finished
  button('play',progress?'Resume':'Play',240,222,132,32,true,2)
  button('levels','Levels',114,222,96,26,false,2)
  button('outfits','Outfits',366,222,100,26,false,2)
  button('help','?',23,23,24,24,false,2)
  button(book.muted?'silent':'sound',book.muted?'Unmute':'Mute',457,23,24,24)
  rect(133,249,214,15,ink,6)
  text(touch?'TAP PLAY TO START':'ARROWS TO CHOOSE   ENTER TO START',240,253,cream)
  for(const x of [144,334])box(x,255,3,3,gold)
}
