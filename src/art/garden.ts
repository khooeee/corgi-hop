import {across,box,glow,line,noise,orb,oval,path,place,ramp,rect,cream} from './paint.ts'

export function cloud(x:number,y:number,s=1){
  place(x,y,()=>{
    path(-47,4,[[-48,-2,-40,-7,-33,-6],[-31,-15,-24,-18,-18,-16],
      [-11,-31,13,-31,16,-12],[26,-17,33,-12,34,-5],[45,-5,51,0,48,3],
      [44,9,37,9,22,8],[11,12,-6,12,-16,8],[-34,11,-47,9,-47,4]],
      ramp(-26,11,'#fffff9','#fffdf3','#d2eef6'))
    oval(-4,-12,15,13,glow(-9,-21,20,'#ffffff','#ffffff00'))
    oval(27,6,11,2,'#ffffff75')
  },s)
}

export function fence(x:number,y:number,snow=false){
  for(const y0 of [y-27,y-10])box(x,y0,112,7,ramp(y0,y0+7,'#e4a372','#ac7156'))
  for(let i=0;i<7;i++){
    const xx=x+i*16,top=y-40+Math.sin(i*2.6)*2
    rect(xx,top,13,48,ramp(top,top+43,'#fff2c8','#efc291','#c2815d'),5,'#a66d56',.6)
    path(xx+1.1,top+31,[[xx+1.1,top+6],[xx+1,top,xx+8,top+1]],undefined,'#fffae396',1.24)
    line(xx+10.9,top+6,xx+10.9,top+37,'#b0654229',1.65)
    oval(xx+7,top+20,1.27,2.5,'#b3795538',.4)
    for(const yy of [y-24,y-7])orb(xx+6,yy,1,'#fff6c8','#9d7668','#684f4d')
    if(snow)rect(xx-1,top-1,15,6,'#fffcf4',3)
  }
}

const colors=[
  ['#d6ef75','#81cd46','#319453','#166457','#154550'],
  ['#fffa94','#bbdf4c','#6bbe40','#319250','#185d49'],
  ['#ffffff','#e5f4ff','#94c6da','#6494bb','#425980'],
  ['#ffeb9d','#ffbd74','#fa785a','#d24f55','#873755']
]

export function bush(x:number,y:number,r:number,style=0){
  const palette=colors[style]
  oval(x,y+r*.16,r*.98,r*.82,palette[4])
  oval(x,y,r,r*.86,glow(x-r*.34,y-r*.75,r*1.7,...palette))
  path(x-r*.76,y-r*.45,[[x-r*.53,y-r*.78,x-r*.15,y-r*.77]],undefined,'#fffec543',r*.072)
  for(let j=0;j<10;j++){
    const xx=x+(noise(j+5)-.5)*r*1.54,yy=y+(noise(j+11)-.66)*r*.95
    const c=j%3===1?'#1c4c5918':'#fffec537'
    oval(xx,yy,r*.11,r*.054,c,j*.6)
    oval(xx+r*.13,yy-r*.12,r*.08,r*.045,c,-.83)
  }
}

export function oak(x:number,y:number,style=0,scale=1){
  place(x,y,()=>{
    const bark=across(-19,18,'#764442','#ba7748','#855043','#533143')
    path(-23,1,[[-8,-14,-5,-25,-10,-54],[-14,-70,-34,-65,-42,-90],
      [-13,-68],[-9,-100],[10,-100],[6,-50],[42,-80],[31,-49,4,-57,11,-23],
      [12,-10,14,-5,23,1]],bark)
    path(-12,-3,[[-1,-25,-8,-39,-6,-53]],undefined,'#ffd38c40',3)
    path(9,-41,[[2,-58,15,-55,24,-61]],undefined,'#55223c41',4)
    oval(-1,-27,3,7,'#5b35473d',-.2)
    for(const [a,b,r] of [[-38,-78,27],[33,-80,28],[-2,-80,31],[9,-105,38],
      [-27,-103,31],[36,-99,24],[-9,-128,23]])bush(a,b,r,style)
    if(style!==2)for(let i=0;i<10;i++){
      const xx=noise(i)*87-44,yy=noise(i+3)*52-119
      oval(xx+1.3,yy+1.55,4.55,4.3,'#56252942')
      oval(xx+2,yy-5,2.93,1.55,'#487623',-.7)
      orb(xx,yy,4,'#ffdb9b','#ff6146','#aa2441')
      oval(xx-1.6,yy-2,.96,.8,'#fff6cd90')
    }
  },scale)
}

function windowPane(x:number,y:number){
  rect(x-11.7,y-13,23.4,27,'#ba7864',5)
  rect(x-11,y-14,22,26,cream,4)
  rect(x-9,y-12,18,22,ramp(y-11,y+11,'#296a95','#78cee2'),3)
  path(x-9,y+1,[[x+2,y-12],[x+8,y-12],[x-8,y+7]],'#ffffff59')
  line(x,y-12,x,y+10,cream,1.6);line(x-9,y-1,x+9,y-1,cream,1.5)
  rect(x-14,y+10,28,4.5,ramp(y+10,y+14,'#ffffff','#f7cb87'),2,'#bd7355',.6)
}

export function cottage(x:number,y:number,s=1,snow=false){
  place(x,y,()=>{
    rect(22,-84,13,28,across(22,35,'#ff9862','#bd5351'),2)
    rect(19,-86,19,6,ramp(-86,-80,'#fa966a','#a33f4c'))
    rect(-45,-56,91,57,ramp(-56,0,'#ad6754','#ffe5a8','#ebb674'),5,'#a25b51',1)
    path(-53,-46,[[-43,-57,-22,-86,-6,-86],[18,-86],[30,-86,44,-54,54,-46]],
      ramp(-86,-45,'#ff9b68','#ee5958','#b53846'),'#a84b47',1)
    for(let row=0;row<5;row++){
      const w=22+row*6.4
      for(let a=-w;a<w-8;a+=10){
        rect(a,-82+row*7,10.5,10,ramp(-82+row*7,-72+row*7,'#d54143','#ff8561'),4)
      }
    }
    rect(-54,-50,108,8,ramp(-50,-42,snow?'#ffffff':'#ff8a5d','#b83348'),3.8)
    path(-34,-44,[[-19,-68,-5,-78,0,-79],[5,-78,19,-68,34,-44]],
      ramp(-78,-44,'#ffb971','#ffe6ab'))
    path(-34,-44,[[-16,-67,-6,-78,0,-79],[8,-78,22,-59,34,-44]],undefined,'#a13f45',8)
    path(-35,-46,[[-17,-68,-5,-79,0,-80],[8,-79,22,-60,35,-46]],undefined,snow?'white':cream,5)
    if(snow)rect(-53,-53,106,5,'white')
    for(const d of [-1,1])windowPane(d*29,-22)
    rect(-12,-34,24,38,'#a26049',10)
    rect(-10,-32,20,35,ramp(-32,0,'#62bec5','#107884'),9)
    orb(5,-12,2,'#fff5bc','#ffb23d','#b4542c')
    orb(0,-55,11,'#cd8759','#ffe6ac','#ac6043')
    oval(0,-55,9,9,ramp(-64,-46,'#266c90','#8ad3e1'),0,cream,2)
    line(0,-64,0,-46,cream,1.6);line(-9,-55,9,-55,cream,1.6)
  },s)
}

export function flower(x:number,y:number,t:number,i:number){
  const dx=Math.sin(t*1.9+i)*1.5,h=8+noise(i)*7
  line(x,y,x+dx,y-h,'#468245',1.15)
  oval(x-2,y-3,3.2,1.35,'#51ab29',.57);oval(x+2,y-2.5,3,1.55,'#86cd2d',-.56)
  const c=['#fffdf0','#ff7e64','#ffca35','#ff97c0'][i&3]
  for(let j=0;j<5;j++){
    const a=j*1.2566+t*.08
    oval(x+dx+Math.sin(a)*2.55,y-h+Math.cos(a)*2.55,1.72,2.28,c,-a)
  }
  orb(x+dx,y-h,1.95,'#fff39a','#ffb728','#c86219')
}

export function butterfly(x:number,y:number,t:number,i=0){
  const w=1.1+Math.abs(Math.sin(t*10+i))*3.2
  const c=i%2?'#ff6658':'#ffc32f'
  for(const d of [-1,1]){
    oval(x+d*w*.95,y-1.4,w*.74,3.5,ramp(y-5,y+2,c,'#fff899'),d*.71,'#b8564e',.35)
    oval(x+d*w*.7,y+1.8,w*.54,1.97,c,-d*.68)
  }
  oval(x,y,1,2.7,'#77413b')
}
