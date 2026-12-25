import {box,line,ink,cream,rect,oval,noise,gold,place} from './pixel.ts'
import {support} from './landmarks.ts'
import {flower} from './garden.ts'
import type {Platform} from '../play/course.ts'

export function soil(x:number,y:number,w:number,h:number,t:number,snow=false,menu=false){
  const shade=snow?'#51668c':'#683e43'
  rect(x,y,w,h,ink,5)
  rect(x+2,y+2,w-4,h-5,shade,4)
  if(h>40){
    rect(x+5,y+21,w-10,h-26,snow?'#829dbc':'#a15d45',3)
    for(let i=0;i<(w*h)/165;i++){
      const xx=x+6+noise(i)*(w-18),yy=y+23+noise(i+5)*(h-34)
      const c=i%2?shade:snow?'#a5cbd7':'#c67a4e'
      rect(xx,yy,4+noise(i)*6,3,c,1)
      if(i%4===0) box(xx-1,yy+4,3,2,c)
    }
  }
  const colors=snow?['#407da1','#89d3eb','#d6fcfd','#ffffef']:['#274e42','#4a7c59','#7fc747','#ceed6c']
  rect(x+1,y+2,w-2,17,colors[0],4)
  for(let i=0;i<w-15;i+=10){
    const depth=Math.round(10+noise(i+x)*10)
    rect(x+i+3,y+5,12,depth,ink,5)
    rect(x+i+3,y+3,12,depth,colors[0],4)
    rect(x+i+4,y+3,10,depth-3,colors[1],4)
    if(snow)box(x+i+6,y+12,3,depth,colors[2])
  }
  rect(x+2,y+2,w-4,11,colors[1],3)
  rect(x+2,y+1,w-4,8,colors[2],3)
  box(x+4,y+1,w-8,3,colors[3])
  for(let i=6;i<w-6;i+=9){
    const yy=y+noise(x+i)*5+3
    box(x+i,yy,5,2,colors[3]);box(x+i+3,yy+3,3,2,colors[1])
    if(!snow && noise(x+i+2)>.67){
      line(x+i,y,x+i+Math.sin(t*2+i)*3,y-5,colors[2],2)
      box(x+i-3,y-2,3,3,colors[1])
    }
    if(menu && noise(i)>.61)flower(x+i,y,t,i)
  }
}

function spring(w:number,kind:string,t:number){
  const pot=kind==='pot'
  const cap=kind==='umbrella'
  if(cap)box(w/2-3,5,6,56,ink)
  else {
    rect(9,2,w-18,39,ink,7);rect(12,6,w-24,32,pot?'#b3543d':'#b35d73',6)
    rect(14,13,w-28,17,pot?'#e27c46':'#ff987a')
    if(pot)for(let i=22;i<w-24;i+=15)box(i,14,6,18,'#f69a58')
  }
  rect(0,0,w,16,ink,6)
  rect(2,2,w-4,11,kind==='snowcap'?'#b4eff7':kind==='bread'?'#f29951':'#fc6865',5)
  box(7,2,w-14,3,'#ffde90')
  for(let i=14;i<w-9;i+=22)rect(i,5,8,6,cream)
  for(const dx of [-6,0,6]){
    const yy=-5+Math.sin(t*5)*2-Math.abs(dx===0?6:0)
    box(w/2+dx-3,yy-1,7,5,ink)
    box(w/2+dx-2,yy,5,3,gold)
  }
}

function furniture(w:number,id:number,kind:string,t:number){
  const pillow=id===5 && !['shelf','bench','step'].includes(kind)
  const belt=kind==='belt'
  const top=kind==='fragile'?'#ffac92':pillow?'#d6b5ef':id===3?'#ffc280':belt?'#96b8b8':'#ed9a5b'
  const ht=pillow?26:18
  if(id===3 || kind==='bench'||kind==='porch')
    for(const xx of [10,w-18]){
      rect(xx,10,10,29,ink);box(xx+2,10,5,26,'#af6251')
    }
  rect(0,0,w,ht,ink,pillow?9:4)
  rect(2,2,w-4,ht-5,belt?'#59637b':pillow?'#926399':'#a35641',pillow?8:3)
  rect(3,2,w-6,pillow?14:8,top,pillow?6:3)
  box(7,2,w-14,2,cream)
  for(let j=8;j<w-12;j+=16){
    if(belt){
      const k=j+(t*36%16)
      if(k<w-8) {line(k,5,k+4,8,ink,2);line(k+4,9,k,12,ink,2)}
    } else if(pillow)box(j,14,7,2,'#865583')
    else box(j,7,9,2,'#cc714d')
  }
  if(kind==='fragile')for(let k=0;k<3;k++)line(w/2-4+(k%2)*6,k*6,w/2+2-(k%2)*6,k*6+6,ink,2)
}

export function platform(p:Platform,x:number,y:number,id:number,t:number,springType:string,zone:number){
  const {w,kind}=p
  place(x,y,()=>{
    if(support(p,id,zone,t))return
    if(kind===springType||kind==='umbrella')spring(w,kind,t)
    else if(p.move){
      if(kind==='bridge'){
        rect(0,0,w,13,ink,6)
        rect(2,2,w-4,9,'#36885f',4)
        box(6,3,w-12,3,'#a0d768')
        for(const x of [2,w-14])rect(x,1,12,11,'#f1b544')
        return
      }
      if(kind==='swing'){
        line(8,0,8-(x-p.x),-100,'#805354',2);line(w-10,0,w-10-(x-p.x),-100,'#805354',2)
      }
      rect(0,0,w,16,ink,6);rect(2,2,w-4,11,id===2?'#68cfef':'#26a8aa',4)
      rect(5,2,w-10,4,cream)
      for(let j=12;j<w-10;j+=15)rect(j,8,5,4,'#176f85')
    } else if(kind==='birdhouse'){
      rect(w/2-3,8,7,86,ink)
      rect(w/2-26,8,52,40,ink);rect(w/2-23,11,46,34,gold)
      oval(w/2,29,10,10,ink)
      rect(0,0,w,14,ink,4);rect(2,2,w-4,9,'#ed6352',4)
    } else if(id>=3 || !['safe','normal'].includes(kind))furniture(w,id,kind,t)
    else {
      soil(0,0,w,kind==='safe'?143:61+Math.round(p.seed*6),t,id===2)
      if(p.seed>3 && id!==2) flower(w-21,0,t,Math.floor(p.seed*5))
    }
  })
}
