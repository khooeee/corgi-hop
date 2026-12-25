import type {Marker} from '../play/course.ts'
import {cream,ink,oval,place,rect,line,gold,sparkle,orb,ramp,across,path,glow,shadow} from './paint.ts'
import {goodie} from './goodies.ts'
import {bush} from './garden.ts'

export function house(x:number,y:number,t:number,s=1){
  place(x,y,()=>{
    rect(-41,-53,82,56,ramp(-53,0,'#bf522f','#ffca42','#ff9e21'),6,'#873c32',1.5)
    for(let n=-39;n<0;n+=9)line(-39,n,39,n,'#bd4a315c',1.5)
    rect(-20,-36,40,40,glow(0,6,42,'#aa5640','#401b31'),18,'#ffdf83',4)
    rect(-18,-16,36,22,glow(0,6,42,'#aa5640','#401b31'))
    path(-49,-41,[[-5,-82,0,-85,5,-81],[49,-41]],ramp(-84,-41,'#be382e','#ffaa34'))
    for(const d of [-1,1]){
      line(0,-81,d*49,-40,'#7a3030',14)
      line(0,-82,d*49,-42,'#e54538',11)
      line(0,-86,d*49,-46,'#ff8756',3.5)
    }
    goodie('bone',0,-57,0,2.1)
    for(let i=0;i<6;i++)sparkle(Math.sin(i*4)*54,-30-i*10,3+Math.sin(t*5+i)*2,gold)
  },s)
}

function sign(kind:string,t:number){
  rect(-3.5,-26,7,28,across(-4,4,'#884132','#eb994d','#874532'),2,'#6f3f32')
  rect(-19,-35,38,21,ramp(-35,-14,'#ffda77','#ef9650','#ae542e'),5,'#843825',1.2)
  line(-14,-33.5,14,-33.5,'#fff1b5',1.5)
  for(const x of [-15.5,15.5])orb(x,-24,1.23,'#ffe6b1','#a05739','#794036')
  if(kind==='dig'){
    path(-6,-28,[[0,-22],[6,-28]],undefined,cream,3)
    for(let j=0;j<3;j++)orb(54+j*4,-2,j+3,'#d9874c','#98502e','#5b302e')
    sparkle(56,-10+Math.sin(t*5)*2,4,gold)
  }else if(kind==='double')goodie('ball',0,-25)
  else for(const shift of [1.35,0]){
    const c=shift?'#a34528':cream
    line(-8,-24+shift,7,-24+shift,c,3.4)
    path(2,-30+shift,[[8,-24+shift],[2,-18+shift]],undefined,c,3.4)
  }
}

export function marker(m:Marker,t:number,lit=false){
  const checkpoint=['start','bed','gnome','hydrant'].includes(m.kind)
  place(m.x-(checkpoint?48:0),m.y,()=>{
    if(m.kind==='goal'){
      for(const d of [-1,1]){
        const x=d*58
        rect(x-7,-135,14,140,across(x-7,x+7,'#75403d','#d98c55','#6d3935'))
        for(let i=0;i<3;i++)bush(d*(57+i*19),-118+10*i,24)
      }
      house(0,0,t);return
    }
    if(m.kind==='trellis'){
      for(let i=-67;i<=67;i+=27)rect(i,-179,7,179,across(i,i+7,'#a66143','#eeae6c','#87423d'))
      for(let i=0;i<8;i++){
        const y=-i*22
        rect(-70,y,145,5,ramp(y,y+5,'#ffd48d','#a65840'))
        for(let j=-66;j<56;j+=29){
          line(j,y,j+22,y-22,'#7f5b4a',2)
          line(j,y-22,j+22,y,'#a87554',2)
          oval(j,y-6,6,3,'#47834b',-.48)
        }
      }
      return
    }
    shadow(0,0,26,5)
    if(['start','arrow','double','dig'].includes(m.kind)){sign(m.kind,t);return}
    if(m.kind==='hydrant'){
      rect(-10,-32,20,35,across(-10,10,'#c33139','#ff7166','#ef2936','#a72642'),7,'#792332')
      for(const y of [-26,-4])rect(-13,y,26,6,ramp(y,y+6,'#ff8276','#ec3f49','#982b3e'),3)
      rect(-16,-20,32,11,ramp(-20,-9,'#ff9e7e','#de3747','#a4263d'),3)
      orb(0,-14,6,'#ffb885','#f94637','#a2263e')
    }else if(m.kind==='bed'){
      rect(-29,-18,58,20,ramp(-18,0,'#ff8b76','#a82948'),9,'#b24045')
      oval(0,-9,21,6,cream)
      rect(-27,-9,54,10,ramp(-9,0,'#ff9584','#cd2941'),5)
    }else {
      rect(-12,-22,24,24,across(-12,12,'#226d8e','#60c6cb','#154268'),8)
      orb(0,-19,11,'#fff','#fff4d9','#d39f81')
      orb(0,-22,5,'#ffd899','#ff995e','#b16449')
      path(-11,-24,[[2,-56,11,-45],[7,-42,13,-29,12,-24]],
        across(-12,12,'#c53139','#ff6762','#b43752'),'#b73543')
    }
    orb(0,-52,9,'#fff',lit?'#9cdd62':cream,lit?'#659738':'#dc9d68')
    path(-4,-52,[[-1,-49],[4,-55]],undefined,ink,2)
  })
}
