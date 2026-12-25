import {outfits,prices,type Book} from '../play/saves.ts'
import type {Run} from '../play/run.ts'
import {ink,cream,gold,panel,shadow,rect} from '../art/paint.ts'
import {text} from '../art/type.ts'
import {corgi} from '../art/corgi.ts'
import {goodie} from '../art/goodies.ts'
import {scenery} from '../art/scenery.ts'
import {button,heading,shade} from './widgets.ts'

export function cakes(book:Book){return book.levels.reduce((n,p)=>n+p.cake.length,0)}

export function wardrobe(book:Book,t:number,cute=false){
  scenery(0,0,t,true);shade()
  panel(20,35,440,197)
  heading('Dress Up',50)
  goodie('cake',187,83,0,1.3)
  text(cakes(book)+' / 18 cupcakes',250,80)
  outfits.forEach((name,i)=>{
    const x=80+i*80
    shadow(x,158,28,4,'#ad6e3777')
    corgi(x,157,t+i*.6,{outfit:i,cute,scale:1.6,happy:i===book.outfit})
    if(cakes(book)<prices[i]){
      rect(x-35,170,70,23,'#e2c198',5)
      text(name,x,178)
      text(prices[i]+' cakes',x,202,'#913a39')
    }else{
      button('wear'+i,name,x,181,68,22,i===book.outfit)
      if(i===book.outfit)text('Wearing',x,202,'#39753d')
    }
  })
  button('back','Done',240,232,86,23,true)
}

export function help(touch:boolean){
  shade()
  panel(57,19,366,230)
  heading('How to play',33)
  const lines=touch?[
    ['Arrows','Move left or right'],['Jump','Hold to leap higher'],['Double jump','Tap Jump again in midair'],
    ['Dig','Dig at sparkling dirt'],['Tennis ball','Fly up, down or right for 5 seconds'],['Treat Trail','Tap the biscuit meter for upgrades'],
    ['Music','Tap the notes to toggle music']
  ]:[
    ['A D / Arrows','Move left or right'],['Space / Up','Hold to leap higher'],['Double jump','Press jump again in midair'],
    ['S / Down','Dig at sparkling dirt'],['Tennis ball','Fly up, down or right for 5 seconds'],['R / Esc','Restart / Pause'],
    ['B / M','Toggle music / Mute all sound']
  ]
  lines.forEach(([a,b],i)=>{
    text(a,81,57+i*14,'#a94b39',1,'left')
    text(b,196,57+i*14,ink,1,'left',205)
  })
  rect(76,158,328,61,'#f0dab0',6)
  goodie('bone',93,170);goodie('toy',93,188);goodie('cake',93,207)
  text(touch?'Collect biscuits to unlock upgrades':'Collect biscuits for upgrades   /   U to view',110,167,ink,1,'left',280)
  text('Find five lost toys in each level',110,185,ink,1,'left')
  text('Collect crown cupcakes to unlock outfits',110,203,ink,1,'left')
  button('back','Got it',240,237,86,20,true)
}

export function pause(run:Run){
  shade();panel(112,14,256,237)
  heading('Paused',29)
  text(run.level.world.title+'    '+run.page.bone.length+'/'+run.level.count.bone+' biscuits',240,52,ink,1,'center',237)
  button('resume','Resume',240,78,132,24,true)
  button('trail','Treat Trail',240,110,132)
  button('restart','Restart Level',240,140,132)
  button('help','Controls',240,170,132)
  button('levels','Levels',240,200,132)
  button('home','Title Screen',240,230,132)
}

export function finish(run:Run,book:Book,t:number){
  shade();panel(83,28,314,208)
  const all=book.levels.every(p=>p.complete)
  heading(all?'Welcome Home!':'Level Complete!',44)
  text(run.level.world.title,240,69)
  shadow(240,143,36,5,'#ad6e3777')
  corgi(240,143-Math.abs(Math.sin(t*3))*8,t,{outfit:book.outfit,scale:1.65,happy:true,cute:run.trail.unlocked.has('cute')})
  const score=run.page
  ;(['bone','toy','cake'] as const).forEach((kind,i)=>{
    const x=150+i*90
    goodie(kind,x,162,0,1.4)
    text(score[kind].length+' / '+run.level.count[kind],x,177)
  })
  rect(119,192,242,14,ink,5)
  text(cakes(book)+' CUPCAKES   '+book.levels.filter(p=>p.complete).length+' OF 6 LEVELS',240,196,gold)
  const next=run.level.index<5
  button(next?'next':'levels',next?'Next Level':'Levels',240,229,100,24,true)
  button('restart','Replay',137,229,78)
  button(next?'levels':'outfits',next?'Levels':'Outfits',343,229,78)
  const secs=Math.floor(score.elapsed)
  text('Time '+Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0'),240,255,cream)
}
