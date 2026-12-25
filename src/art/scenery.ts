import {box,rect,oval,noise,cream,line,path,glow,ramp,orb,shadow} from './paint.ts'
import {oak,bush,cloud,cottage,fence,butterfly} from './garden.ts'
import {layer,selectScene} from './layer.ts'

function sky(id:number,x:number,t:number){
  const snow=id===2
  box(0,0,480,270,snow?ramp(0,190,'#7585be','#b9def6','#ffd9c7'):
    ramp(0,177,'#49b9ee','#8cddfa','#ffeecd'))
  oval(383,72,100,100,glow(383,72,100,'#fff4bd','#fffdd74a','#ffffff00'))
  oval(383,72,23,23,'#fff9c9')
  for(let i=0;i<7;i++){
    const xx=((i*179+t*2-x*.08)%840+840)%840-112
    cloud(xx,[45,91,67,42,107,123,88][i],i%3===0?1.07:.72)
  }
  for(let j=-1;j<=7;j++){
    const xx=j*98-x*.13%98
    const h=118+noise(j+Math.floor(x*.13/98))*28
    if(snow){
      path(xx-87,182,[[xx-12,h-50],[xx,h-65,xx+10,h-50],[xx+86,182]],
        ramp(h-45,183,'#9eb8d9','#76a0c7'))
      path(xx-36,h-15,[[xx-12,h-50],[xx,h-65,xx+10,h-50],[xx+35,h-15],
        [xx+12,h-29],[xx+2,h-18],[xx-13,h-32]],'#fffaf6')
    } else {
      oval(xx,190,90,200-h,ramp(h-10,191,'#8dcdcb','#649ab1'))
      oval(xx+26,202,84,197-h,ramp(h+5,211,'#9cd7ad','#448c94'))
    }
  }
  for(let i=-1;i<24;i++){
    const xx=i*22-x*.25%22
    const h=20+noise(i+Math.floor(x*.25/22))*34
    oval(xx,182-h/2,15,h/1.5,snow?'#8faec6':'#55aaa0')
  }
}

function outdoors(id:number,x:number,t:number,home:boolean){
  const snow=id===2
  sky(id,x,t)
  if(home){
    layer('yard',0,480,()=>{
      cottage(85,176,1.03)
      for(let i=-1;i<5;i++)fence(112*i,186)
      oak(460,185,0,1.53);oak(-34,195,1,1.58)
      for(let j=-1;j<16;j++){
        if(j>=6 && j<=8)continue
        bush(j*33,187,19+noise(j)*14,j%3?1:0)
      }
    })
    return
  }
  layer('trees',x*.37,540,()=>{
    for(const xx of [64,333]){
      if(id===1){
        line(xx+62,172,xx+99,100,'#bd7257',5);line(xx+99,100,xx+142,172,'#bc7855',5)
        line(xx+89,119,xx+89,152,'#765c5a',1.2);line(xx+108,119,xx+108,152,'#765c5a',1.2)
        rect(xx+84,150,30,6,'#eeae67')
      }else if(xx===64)cottage(xx+128,170,.83,snow)
      oak(xx,175,snow?2:xx===64?0:3,.81)
    }
  })
  layer('hedge',x*.55,560,()=>{
    for(let j=0;j<5;j++)fence(112*j,195,snow)
    box(0,182,560,88,snow?ramp(182,270,'#e8fcff','#a2c2db'):id===1?
      ramp(182,270,'#8ad8dc','#54a3c8'):ramp(182,270,'#87c582','#5f9983'))
    for(let i=0;i<16;i++)bush(i*35+18,189,17+noise(i)*5,snow?2:1)
    for(let i=0;i<55;i++)oval(noise(i)*560,210+noise(i+1)*60,1+noise(i)*6,.9,'#ffffff28')
  })
  if(snow)for(let i=0;i<75;i++){
    const xx=(noise(i)*520-x*.78%520+520)%520-10
    oval(xx+6*Math.sin(t+i),(noise(i+2)*270+t*21)%270,1,1,cream)
  }
  box(0,0,480,270,ramp(0,270,'#fff8ea04','#defaff52','#619bb54a'))
}

function room(id:number,left:number){
  const wall=['#83bbbe','#ab9ac1','#92adc6'][id-3]
  const finish=['#c8e0ce','#f0c2bb','#b5d1e1'][id-3]
  box(0,0,480,270,ramp(0,180,wall,finish))
  layer('room',left*.29,480,()=>{
    for(let i=0;i<20;i++){
      box(i*24,0,6,176,'#ffffff18')
      for(let j=19;j<178;j+=37)oval(i*24+15,j,3,5,'#ffdfc742',.66)
    }
    box(0,162,480,108,ramp(162,270,'#885859','#ca9177','#a0615f'))
    for(let j=0;j<9;j++){
      const y=162+5*j+j*j
      line(0,y,480,y,'#763c4345')
      line(0,y+1,480,y+1,'#ffe9c533')
    }
    for(const x of [12,252]){
      rect(x-5,34,112,107,'#8b46472e',16)
      rect(x,37,104,99,ramp(37,136,'#55b8de','#d5f7fd'),12,cream,5)
      cloud(x+54,86,.77)
      for(let j=0;j<5;j++)orb(x+19*j+14,121,12,'#d1ed87','#68c681','#398d87')
      rect(x+50,37,5,99,cream);rect(x+1,91,102,4,cream)
      rect(x-8,132,119,9,ramp(132,141,cream,'#e8ab71'),4)
      if(id!==5)for(let j=0;j<9;j++)rect(x-7+j*13,31,13.4,32,j%2?
        ramp(31,63,'#fcf6dc','#fffaeb','#e4b57e'):ramp(31,63,'#c45055','#ff8d79','#bb454e'),6)
      for(let j=0;j<3;j++){
        const y=59+37*j
        rect(x+125,y,90,8,ramp(y,y+8,'#f5bd7d','#935560'),3)
        for(let m=0;m<4;m++){
          const l=x+133+19*m
          if(id===3){
            oval(l+12,y-6,4,4,'#ae7465',0,cream,2)
            rect(l,y-12,13,12,ramp(y-12,y,cream,m%2?'#f3bb72':'#d85c64'),4)
            oval(l+6.5,y-11,6,1.6,'#7f4c47')
          }else if(id===4){
            rect(l,y-13,16,13,ramp(y-13,y,'#fff08e','#d87245'),6)
            for(const d of [5,10])line(l+d,y-11,l+d-2,y-6,'#ffde9d',1.8)
          }else {
            rect(l,y-21,16,21,['#51779a','#f6be77','#c55d65','#579986'][m],2)
            rect(l+2,y-16,12,2,'#fff2bb89')
          }
        }
      }
      if(id===5){
        shadow(x+57,181,84,12)
        rect(x-3,114,123,66,ramp(114,180,'#ffb8a1','#be596d'),16)
        rect(x+43,119,32,30,ramp(119,149,'#ffe9ab','#efa667'),9)
        rect(x-10,146,139,34,ramp(146,180,'#ffbea9','#da737a','#ad495e'),10)
      }
      path(x+5,70,[[x+99,70],[x+187,219],[x+87,219]],ramp(70,219,'#fff9df52','#ffecc400'))
    }
  })
  box(0,0,480,270,'#ffeada30')
}

export function scenery(id:number,x:number,t:number,home=false){
  selectScene(home?'home':String(id))
  if(id<3)outdoors(id,x,t,home)
  else room(id,x)
  if(id<2)for(let i=0;i<3;i++){
    const xx=(i*135+96+Math.sin(t*.5+i)*34-x*.45%540+540)%540
    butterfly(xx,90+i*18+Math.cos(t*2+i)*8,t,i)
  }
}
