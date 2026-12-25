import {box,oval,rect,place,line,noise,ink,cream} from './pixel.ts'

export function cloud(x:number,y:number,s=1){
  place(x,y,()=>{
    for(const i of [2,0]){
      const c=i?'#b1dded':'#fff9e5'
      rect(-42,-4+i,84,10,c,5);oval(-23,-3+i,13,10,c)
      oval(-5,-9+i,16,15,c);oval(13,-4+i,11,11,c)
      rect(15,-7+i,17,8,c,4)
    }
    rect(-32,4,49,2,'#e6f1e9',1)
    rect(46,3,8,3,'#fff9e5',1)
  },s)
}

export function fence(x:number,y:number,snow=false){
  for(const y0 of [y-29,y-12]){
    box(x,y0,112,8,'#926462');box(x,y0,112,6,'#dea579')
  }
  for(let i=0;i<7;i++){
    const xx=x+i*16,top=y-42+Math.round(Math.sin(x+i)*2)
    rect(xx,top,13,52,'#a96e61',4)
    rect(xx+1,top+1,10,47,'#efbe87',3)
    box(xx+2,top+4,2,36,'#ffdb9f')
    box(xx+7,top+16,1,17,'#da9e72')
    for(const yy of [y-28,y-11])box(xx+5,yy,2,2,'#926058')
    if(snow) rect(xx-1,top-1,15,6,'#fffcf4',3)
  }
}

export function bush(x:number,y:number,r:number,style=0){
  const greens=[['#255559','#368368','#68b45f','#9cd955'],
    ['#357974','#59a776','#7ecb6d','#b4e75d'],
    ['#4d7795','#7eafc6','#daf0f4','#fffdf2'],
    ['#9f5364','#d96767','#fe9676','#ffcb80']][style]
  for(let i=0;i<4;i++){
    const rr=r-i*2
    oval(x-i*1.5,y-i*3,rr,Math.max(2,Math.round(r*.83)-i*2),greens[i])
  }
  for(let j=0;j<r*1.5;j++){
    const xx=x+(noise(j+5)-.5)*r*1.65,yy=y+(noise(j+2)-.55)*r
    const c=greens[noise(j+8)>.5?2:1]
    rect(xx,yy,4,3,c,1);box(xx+3,yy-2,3,3,c)
  }
}

export function oak(x:number,y:number,style=0,scale=1){
  place(x,y,()=>{
    line(-8,-1,-4,-80,'#623e4e',20)
    line(-7,-56,-38,-87,'#623e4e',11)
    line(8,-38,39,-70,'#623e4e',10)
    line(-4,0,-1,-75,'#996054',11)
    line(-4,-43,-31,-78,'#996054',6)
    line(5,-32,36,-64,'#996054',5)
    box(3,-35,3,21,'#7b4d49');box(-3,-26,3,24,'#c8885e')
    for(const [a,b,r] of [[-34,-78,28],[35,-74,27],[-13,-77,31],[11,-93,38],[-24,-105,30],[32,-101,22],[1,-121,26]])
      bush(a,b,r,style)
    if(style!==2)for(let i=0;i<11;i++){
      const xx=noise(i)*83-40,yy=noise(i+23)*42-111
      rect(xx,yy,6,6,'#ad4050');rect(xx,yy,5,4,'#ff795c');box(xx+1,yy+1,2,1,'#ffe1a5')
    }
  },scale)
}

export function cottage(x:number,y:number,s=1,snow=false){
  place(x,y,()=>{
    box(-47,-55,94,56,'#9b6661')
    box(-44,-51,88,52,'#ffde9f')
    for(let i=-47;i<0;i+=7)box(-44,i,87,1,'#ebb57f')
    box(19,-80,14,30,'#864758');box(21,-79,10,24,'#e17a5a')
    rect(16,-82,20,6,'#713f50')
    for(let i=0;i<9;i++){
      const w=22+i*4
      rect(-w,-81+i*4,w*2,9,'#813f53')
      rect(-w+2,-81+i*4,2*w-4,6,i%2?'#e96855':'#ff8761')
      for(let j=-w+8;j<w-4;j+=11) box(j,-80+i*4,2,3,'#d9524c')
      if(snow) rect(-w,-82+i*4,2*w,4,'#fffaf6',1)
    }
    for(const side of [-1,1]){
      const xx=side*29
      rect(xx-11,-36,22,23,'#834555')
      box(xx-9,-34,18,19,'#68b3cf')
      box(xx-8,-33,6,5,'#ace0de')
      box(xx-1,-34,2,19,cream);box(xx-9,-25,18,2,cream)
      rect(xx-14,-15,28,4,'#ba6657')
    }
    rect(-12,-32,24,44,'#8a4b50',10)
    rect(-9,-29,18,40,'#3e8288',8)
    box(4,-15,3,3,'#ffdc59')
    oval(0,-60,12,12,'#954657');oval(0,-60,10,10,cream);oval(0,-60,8,8,'#59a3b7')
    box(-1,-68,2,16,cream);box(-8,-61,16,2,cream)
  },s)
}

export function flower(x:number,y:number,t:number,i:number){
  const dx=Math.round(Math.sin(t*1.9+i)*1.5),h=7+Math.floor(noise(i)*8)
  line(x,y,x+dx,y-h,'#285958',2)
  box(x-3,y-5,4,2,'#508036');box(x+2,y-4,3,2,'#7ae45b')
  const c=[cream,'#ff826d','#ffcf43','#ffabc1'][i&3]
  rect(x+dx-4,y-h-2,9,4,c);rect(x+dx-2,y-h-4,5,8,c)
  rect(x+dx-1,y-h-1,3,3,i%4===2?'#be6041':'#ffb538',1)
}

export function butterfly(x:number,y:number,t:number,i=0){
  const w=1+Math.round(Math.abs(Math.sin(t*10+i))*4)
  const c=i%2?'#ff8860':'#fff391'
  for(const d of [-1,1]){
    rect(x+d*w-w/2,y-3,w+1,5,ink,1);rect(x+d*w-w/2+1,y-3,w,4,c,1)
    rect(x+d*2-1,y+1,3,3,c,1)
  }
  box(x,y,1,4,ink)
}
