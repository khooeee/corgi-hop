import {ctx,box,rect,oval,noise,cream,line,place} from './pixel.ts'
import {oak,bush,cloud,cottage,flower,fence,butterfly} from './garden.ts'

function outdoors(id:number,x:number,t:number,home:boolean){
  const snow=id===2
  const sky=ctx.createLinearGradient(0,0,0,164)
  sky.addColorStop(0,snow?'#778ec2':'#63bdf0')
  sky.addColorStop(.5,snow?'#c6daef':'#87ceeb')
  sky.addColorStop(1,snow?'#ffe4dc':'#d8e2dc')
  ctx.fillStyle=sky;ctx.fillRect(0,0,480,270)
  oval(370,74,32,32,'#fff2b477');oval(370,74,24,24,'#ffefae')
  for(let i=0;i<9;i++){
    const xx=((i*151+t*3-x*.08)%720+720)%720-104
    cloud(xx,[46,115,76,34,89,118,65,107,92][i],i%3===0?1.3:.7)
  }
  for(let i=-1;i<9;i++){
    const xx=i*80-x*.13%80
    if(snow) {
      for(let j=0;j<23;j++)box(xx-3*j,66+j*5,6*j,6,j<6?'#fffafa':'#96adc7')
    } else {
      oval(xx,186,81,55+Math.round(20*Math.cos(i+Math.floor(x*.13/80))), '#89bdc0')
      oval(xx,201,78,61,'#69ab9b')
    }
  }
  for(let i=0;i<27;i++){
    const xx=i*22-x*.25%22
    const k=i+Math.floor(x*.25/22)
    const h=20+Math.round(noise(k)*30)
    rect(xx-5,183-h,24,h+25,snow?'#8dabc3':'#489592',10)
    box(xx+4,187-h,4,8,snow?'#b7d2e0':'#71b7a3')
  }
  if(home){
    cottage(94,174,1.12)
    for(let i=-1;i<5;i++)fence(112*i,186)
    oak(451,182,0,1.48); oak(-19,197,1,1.55)
    for(let j=-1;j<16;j++){
      if(j>=6 && j<=8) continue
      bush(j*33,186,Math.round(19+noise(j)*11),j%3?1:0)
    }
    return
  }
  for(let i=-1;i<4;i++){
    const xx=i*257-x*.37%257, k=i+Math.floor(x*.37/257)
    if(id===1){
      rect(xx,156,77,24,'#89d7db',12)
      if(k%2===0) {
        line(xx,163,xx+44,108,'#b47860',5);line(xx+44,108,xx+88,163,'#b47860',5)
        line(xx+38,117,xx+38,147,'#755766');line(xx+53,117,xx+53,147,'#755766')
        box(xx+34,147,24,4,'#ae635e')
      }
    }else if(k%2===0) cottage(xx+138,170,.83,snow)
    oak(xx+6,175,snow?2:k%3===0?3:0,.83)
  }
  for(let i=-1;i<6;i++)fence(i*112-x*.55%112,194,snow)
  box(0,182,480,88,snow?'#d2e9f5':id===1?'#7ac8cf':'#91c878')
  for(let i=-1;i<=16;i++){
    const xx=i*36-x*.67%36
    bush(xx,191,19,snow?2:1)
    if(!snow) flower(xx+6,186,t,i)
  }
  for(let i=0;i<58;i++){
    const xx=(noise(i)*520-x*.78%520+520)%520-10
    box(xx,201+noise(i+1)*70,2+noise(i)*13,2,snow?'#fbfafb':id===1?'#c7f7dd':'#6da87c')
    if(snow) box(xx+6*Math.sin(t+i),(noise(i+2)*270+t*21)%270,2,2,cream)
  }
  box(0,0,480,270,'#acd9e636')
}

function indoors(id:number,x:number){
  const wall=['#98c4c1','#af9bad','#95afc6'][id-3]
  box(0,0,480,270,wall)
  for(let i=-1;i<20;i++){
    const xx=i*28-x*.18%28
    box(xx,0,7,176,'#ffffff18')
    for(let j=19;j<178;j+=37) rect(xx+11,j,8,7,'#ffdfc755')
  }
  box(0,164,480,106,'#86535f')
  for(let j=0;j<10;j++)box(0,167+j*13,480,11,'#bc7c72')
  for(let i=-1;i<=3;i++){
    const xx=i*226-x*.29%226
    rect(xx,41,104,99,'#815660',12);rect(xx+4,45,96,91,'#91d3e6',9)
    cloud(xx+54,86,.77)
    for(let j=0;j<5;j++)oval(xx+19*j+14,129,11,14,'#75b898')
    box(xx+51,46,5,90,cream);box(xx+4,93,96,4,cream)
    rect(xx-5,132,115,9,'#f5c796')
    if(id!==5)for(let j=0;j<9;j++)rect(xx-7+j*13,38,14,28,j%2?cream:'#e86e67',6)
    for(let j=0;j<3;j++){
      const y=59+37*j
      rect(xx+125,y,84,6,'#905659')
      for(let m=0;m<4;m++){
        const l=xx+132+18*m
        if(id===3){
          rect(l,y-12,16,9,'#936468')
          rect(l,y-11,12,11,m%2?'#ffe4af':'#df8086')
        } else if(id===4){
          rect(l,y-13,15,13,'#da915d',6);box(l+3,y-11,7,2,'#ffe09d')
        } else box(l,y-21,14,21,['#51779a','#f6be77','#c55d65','#579986'][m])
      }
    }
    if(id===5){
      rect(xx-4,116,125,63,'#ae596e',14);rect(xx-2,122,120,45,'#ed9594',12)
      rect(xx-12,146,141,32,'#d7707e',10);rect(xx+43,121,36,28,'#ffd98b',6)
    }
  }
  box(0,0,480,270,'#efe1d534')
}

export function scenery(id:number,x:number,t:number,home=false){
  if(id<3) outdoors(id,x,t,home)
  else indoors(id,x)
  if(id<2)for(let i=0;i<3;i++){
    const xx=(i*135+96+Math.sin(t*.5+i)*34-x*.45%540+540)%540
    place(xx,90+i*18+Math.cos(t*2+i)*8,()=>butterfly(0,0,t,i))
  }
}
