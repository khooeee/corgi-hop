import {box,ink,cream,rect,oval,noise,line,gold} from '../art/pixel.ts'
import {text} from '../art/type.ts'
import {cottage,oak,flower} from '../art/garden.ts'
import {house} from '../art/markers.ts'
import {goodie} from '../art/goodies.ts'
import {worlds} from '../play/worlds.ts'
import type {Book} from '../play/saves.ts'
import {button,paw} from './widgets.ts'

const stops=[[87,97],[240,87],[393,97],[393,208],[240,198],[87,208]]
export function map(book:Book,t:number){
  box(0,0,480,270,'#8bcc73')
  for(let i=0;i<95;i++){
    const x=noise(i)*480,y=noise(2*i+17)*270
    box(x,y,4,2,'#69ac60')
    if(i%5===0)flower(x,y,t,i)
  }
  for(let j=0;j<480;j+=4){
    const y=Math.round(145+Math.sin(j*.04)*6)
    box(j,y-16,4,24,'#dbdc8b')
    box(j,y-13,4,18,'#67bed6')
    if(j%17===0)box(j,y-5,8,2,'#a5ebde')
  }
  for(let i=1;i<6;i++){
    const [x,y]=stops[i-1],[xx,yy]=stops[i]
    line(x-6,y-6,xx-6,yy-6,'#b78557',13)
    line(x-5,y-5,xx-5,yy-5,'#ffe5a1',11)
    for(let j=1;j<14;j++)oval(x+(xx-x)*j/14,y+(yy-y)*j/14,2,2,'#ce9560')
  }
  for(let j=0;j<4;j++){
    oak(13,79+j*65,1,.45);oak(468,76+j*68,0,.46)
  }
  for(let j=0;j<5;j++)rect(379,126+j*6,28,5,'#985c4a')
  rect(139,7,202,25,ink,9)
  text('Neighborhood',240,13,cream,2)
  stops.forEach(([x,y],i)=>{
    const page=book.levels[i]
    if(i===1){
      oval(x,y-20,41,10,'#3c9fb8')
      oak(x-17,y-20,0,.33);oak(x+20,y-20,3,.29)
    } else if(i===5) house(x,y-10,t,.62)
    else {
      if(i===2)oval(x,y-18,44,10,'#e5f7f6')
      cottage(x,y-16,.56,i===2)
      if(i===3||i===4){
        for(let j=0;j<7;j++)rect(x-25+j*7,y-39,8,10,j%2?cream:'#eb5f5b')
        goodie(i===3?'bone':'cake',x,y-50)
      }
    }
    button('level'+i,(i+1)+'. '+worlds[i].title,x,y,132,20,book.last===i)
    rect(x-52,y+13,104,16,ink,5)
    goodie('toy',x-41,y+21,0,.75);text(page.toy.length+'/5',x-21,y+18,cream)
    goodie('cake',x+2,y+21);text(page.cake.length+'/3',x+23,y+18,cream)
    if(page.complete)paw(x+43,y+21,gold)
    else if(page.check)text('C'+page.check,x+43,y+18,gold)
  })
  button('back','< Back',39,19,60,18)
  button('outfits','Outfits',437,19,66,18)
  rect(132,244,216,18,ink,6)
  text('Choose any stop to play',240,250,cream)
}
