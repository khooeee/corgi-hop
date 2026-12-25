import {ink,rect,box,place,cream,sparkle,coral,gold} from './pixel.ts'
import {goodie} from './goodies.ts'

const letters=[
  ['0111110','1111111','1100011','1100000','1100000','1100000','1100011','1111111','0111110'],
  ['0111110','1111111','1100011','1100011','1100011','1100011','1100011','1111111','0111110'],
  ['1111110','1111111','1100011','1100011','1111110','1111100','1101110','1100111','1100011'],
  ['0111110','1111111','1100011','1100000','1101111','1100111','1100011','1111111','0111110'],
  ['1111','1111','0110','0110','0110','0110','0110','1111','1111'],
  ['1100011','1100011','1100011','1111111','1111111','1100011','1100011','1100011','1100011'],
  ['0111110','1111111','1100011','1100011','1100011','1100011','1100011','1111111','0111110'],
  ['1111110','1111111','1100011','1100011','1111111','1111110','1100000','1100000','1100000']
]
export function logo(t:number){
  const top=[31,27,23,21,20,21,24,29]
  for(const pass of [0,1,2]){
    let x=101
    letters.forEach((rows,i)=>{
      const y=top[i]+Math.round(Math.sin(t*2+i*.65)*1.4)
      const hop=i>4
      if(pass===0 && [1,2,6,7].includes(i))box(x+8,y+5,12,27,ink)
      rows.forEach((row,j)=>{
        for(let n=0;n<row.length;n++){
          if(row[n]==='0')continue
          const l=x+n*4, b=y+j*4
          if(pass===0) rect(l-5,b-5,15,21,ink,4)
          if(pass===1) rect(l-1,b-1,7,13,hop?'#c85633':'#bf7056')
          if(pass===2){
            box(l,b,5,5,hop?j>6?'#ffad31':'#ffd549':j>6?'#ffdfab':cream)
            if(j===0||rows[j-1][n]==='0')box(l,b,5,2,hop?'#fff8aa':'#fff')
          }
        }
      })
      x+=rows[0].length*4+7+(i===4?14:0)
    })
  }
  for(const side of [-1,1]){
    place(240+side*164,59+Math.sin(t*2)*3,()=>{
      goodie('bone',0,0,0,2)
      sparkle(12,-19,5,gold);sparkle(-11,15,3,cream)
    },1,side<0)
    sparkle(240+side*102,16,3+Math.round(Math.sin(t*3)),cream)
  }
  rect(245,10,5,5,coral)
  rect(250,10,5,5,coral);box(247,13,6,3,coral);box(249,16,2,2,coral)
}
