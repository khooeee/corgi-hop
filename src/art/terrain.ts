import {line,rect,oval,noise,gold,place,glow,across,ramp,path,orb} from './paint.ts'
import {support} from './landmarks.ts'
import {flower} from './garden.ts'
import type {Platform} from '../play/course.ts'

export function soil(x:number,y:number,w:number,h:number,t:number,snow=false,menu=false){
  place(x,y,()=>{
    // Recessed cliff face and the contact shadow just beneath its lip.
    const dirt=snow?ramp(9,h,'#457899','#a6ddf5','#8ab6e5','#5168a2'):
      ramp(9,h,'#703734','#be774d','#a05a3f','#653442')
    rect(1,4,w-2,h-4,dirt,11,snow?'#49638a':'#653744',1.3)
    for(let i=0;i<w*h/143;i++){
      const xx=9+noise(i)*(w-18),yy=25+noise(i+5)*(h-34)
      const rx=1+noise(i+2)*3.8, ry=rx*.56
      oval(xx,yy+.68,rx,ry,'#fff2bc42',.36*Math.cos(i))
      oval(xx,yy,rx,ry,snow?'#4582b462':'#6425304a',.36*Math.cos(i))
    }
    rect(3,6,w-6,23,ramp(6,29,'#452238be','#40293c00'),10)
    const lawn=snow?ramp(-2,23,'#ffffff','#eafaff','#b6ecff','#59aed4'):
      ramp(-1,24,'#cdf25a','#8ad833','#44a32c','#206541')
    const count=Math.ceil(w/21),span=(w-4)/count
    for(const base of [true,false]){
      place(0,base?2:0,()=>{
        const lip:[number,number,number,number][]=[]
        for(let i=0;i<count;i++){
          const xx=w-2-i*span
          const deep=18+noise(i*14)*14
          lip.push([xx-span*.43,deep,xx-span,14])
        }
        path(2,14,[[0,0,8,0],[w-8,0],[w,0,w-2,14],...lip],base?'#27173657':lawn)
      })
    }
    rect(0,-1.3,w,12,snow?ramp(-2,11,'#ffffff','#effcff','#caf0ff'):
      ramp(-2,11,'#e6ff93','#b6ed48','#83cd32'),6,snow?'#e4fcff':'#57972f',.55)
    line(6,0,w-6,0,snow?'white':'#f0ffa9',1.4)
    for(let i=9;i<w-10;i+=10){
      const yy=2+noise(i)*5
      oval(i,yy,2.2,.77,snow?'#ffffff':'#ebffa68c',-.18)
      if(!snow && noise(i+3)>.66){
        const tip=i+Math.sin(t*2+i)*1.55
        path(i,2,[[i-3,-2,tip,-6],[i+2,-4,i,2]],'#86c639')
        oval(i-2,0,2.6,.94,'#94d73c',.64)
      }
      if(menu && noise(i)>.78)flower(i,0,t,i)
    }
  })
}

function spring(w:number,kind:string,t:number){
  const cap=kind==='umbrella'
  if(cap)rect(w/2-3,5,6,56,across(w/2-3,w/2+3,'#6d3b41','#ffdb89','#83423d'))
  else if(kind==='pot'){
    path(10,9,[[w-10,9],[w-19,40],[w-20,44,w-29,44],[29,44],[20,44,19,40]],
      across(12,w-12,'#ae5039','#ff9c56','#e57439','#a04236'),'#753632',1)
    rect(15,12,w-30,13,ramp(12,25,'#7c2f37aa','#74202600'))
    rect(27,18,3,18,'#ffc48572')
  }else if(kind==='mushroom'){
    rect(w*.27,6,w*.46,39,across(w*.27,w*.73,'#c08257','#fff3d2','#e8a875'),13)
  }else {
    rect(6,5,w-12,30,ramp(5,35,'#7f3850','#ffce96','#ec8774'),13,'#914545')
    rect(6,13,w-12,8,'#fff2cd',4)
  }
  const top=kind==='snowcap'?['#fff','#94dbf7','#3483af']:kind==='bread'?
    ['#ffeba0','#fea53e','#b74c2d']:['#ffb280','#ff6355','#bd2f49']
  rect(0,0,w,17,ramp(0,17,...top),8,'#863747',1.2)
  line(9,1.7,w-9,1.7,'#fffacd8f',1.18)
  for(let i=13;i<w-8;i+=20)oval(i,8,4,3.3,'#fff7cf')
  place(w/2,-5+Math.sin(t*5)*2,()=>{
    for(const side of [-1,1]){
      line(0,-7,side*7,0,'#a24f28',5)
      line(0,-7,side*7,0,gold,3)
    }
  })
}

function furniture(w:number,id:number,kind:string,t:number){
  const pillow=id===5 && !['shelf','bench','step'].includes(kind)
  const belt=kind==='belt'
  if(id===3||kind==='bench'||kind==='porch')
    for(const x of [10,w-20])rect(x,9,10,32,across(x,x+10,'#8f4137','#ce8251','#7b3739'),4)
  if(pillow){
    const fragile=kind==='fragile'
    const fabric=fragile?['#ffdcc1','#ff9685','#cd495e']:['#f8d8fa','#cb8cda','#744391']
    rect(0,0,w,27,ramp(0,27,...fabric),13,'#652e62',.9)
    line(11,3,w-11,3,'#fff1e59f',1.7)
    for(let j=8;j<w-9;j+=9)line(j,17,j+4,17,'#ffefe1b3',1.1)
    if(fragile)path(w/2+4,2,[[w/2-3,9],[w/2+2,13],[w/2-3,23]],undefined,'#a13757',2)
    return
  }
  const wood=ramp(0,18,'#ffe5ae','#f6aa58','#ca653b','#8e3f37')
  rect(0,0,w,18,belt?ramp(0,18,'#aec0ca','#535471','#252743'):wood,5,'#683444')
  line(4,2,w-4,2,belt?'#ffda6d':'#fff6ce',2)
  for(let j=8;j<w-12;j+=16){
    if(belt){
      const k=j+(t*36%16)
      if(k<w-8)path(k,6,[[k+4,9],[k,13]],undefined,'#ffc644',2)
    }else oval(j,9,5,.96,'#85333142')
  }
}

export function platform(p:Platform,x:number,y:number,id:number,t:number,springType:string,zone:number){
  const {w,kind}=p
  place(x,y,()=>{
    if(support(p,id,zone,t))return
    if(kind===springType||kind==='umbrella')spring(w,kind,t)
    else if(p.move){
      if(kind==='bridge'){
        rect(0,0,w,13,ramp(0,13,'#eeff98','#67c943','#237051'),6,'#256049')
        for(const end of [2,w-14])rect(end,0,12,13,ramp(0,13,'#fff6a5','#ffa02c','#a85221'))
        return
      }
      if(kind==='swing'){
        for(const anchor of [8,w-10])line(anchor,0,anchor-(x-p.x),-100,'#805354',2)
      }
      rect(0,0,w,16,ramp(0,16,'#d4ffff',id===2?'#68cfef':'#26beba','#126096'),8,'#1d5365')
      line(7,2,w-7,2,'#fff',1.7)
      for(let j=12;j<w-10;j+=15)orb(j,9,2.55,'#fffb9e','#ffd14c','#a55f29')
    }else if(kind==='birdhouse'){
      rect(w/2-3,8,7,86,'#834935')
      rect(w/2-26,8,52,40,ramp(8,48,'#cd6b25',gold,'#de8d2b'),6,'#884a32')
      oval(w/2,29,10,10,glow(w/2,38,16,'#9b4d2b','#47172b'))
      rect(0,0,w,14,ramp(0,14,'#ffb877','#ee4347','#ab233e'),5)
    }else if(id>=3 || !['safe','normal'].includes(kind))furniture(w,id,kind,t)
    else {
      soil(0,0,w,kind==='safe'?143:61+p.seed*6,t,id===2)
      if(p.seed>3 && id!==2)flower(w-21,0,t,Math.floor(p.seed*5))
    }
  })
}
