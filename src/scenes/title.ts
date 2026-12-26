import {shadow,ink,cream,rect,sparkle,gold} from '../art/paint.ts'
import {text} from '../art/type.ts'
import {corgi} from '../art/corgi.ts'
import {hearts} from '../art/powers.ts'
import {logo} from '../art/logo.ts'
import {scenery} from '../art/scenery.ts'
import {butterfly,flower} from '../art/garden.ts'
import {soil} from '../art/terrain.ts'
import {button,musicButton} from './widgets.ts'
import type {Book} from '../play/saves.ts'

export function title(book:Book,t:number,touch:boolean,cute=false){
  scenery(0,0,t,true)
  soil(-10,190,500,126,t,false,true)
  for(let j=0;j<14;j++){
    const xx=j<7?j*26+8:478-(j-7)*26
    flower(xx,188,t,j)
  }
  const hop=Math.max(0,Math.sin(t*2.1))*9
  shadow(240,192,58-hop,9,'#25411da3')
  if(cute)hearts(240,190-hop,t,2.5)
  corgi(240,190-hop,t,{scale:3,cute,outfit:book.outfit,happy:true,air:hop>1,land:hop<1&&Math.cos(t*2.1)<-.97})
  for(const i of [-1,1]){
    sparkle(240+70*i,132+Math.sin(t*3+i)*4,4,gold)
    sparkle(240+60*i,151+Math.cos(t*3+i)*3,3,cream)
  }
  butterfly(308+Math.sin(t*.95)*24,105+Math.cos(t*2)*9,t,1)
  logo(t)
  const progress=book.levels[book.last].check>0 && !book.levels[book.last].finished
  button('play',progress?'Resume':'Play',240,220,132,32,true,2)
  button('levels','Levels',114,220,96,26,false,2)
  button('outfits','Outfits',366,220,100,26,false,2)
  button('trail','Treat Trail',51,20,82,20,false,1.22)
  button('help','?',391,23,24,24,false,1.55)
  musicButton(book.musicOff,424,23)
  button(book.muted?'silent':'sound',book.muted?'Unmute':'Mute',457,23,24,24)
  button('reset','Restart Everything',73,247,126,18)
  rect(152,247,176,16,ink+'ae',8)
  text(touch?'Tap Play to start':'Arrows to choose  /  Enter to start',240,251.5,cream,.93)
}
