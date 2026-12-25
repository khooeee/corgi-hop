import {cream,gold,ink,oval,rect,line,sparkle,panel} from '../art/paint.ts'
import {goodie} from '../art/goodies.ts'
import {badge} from '../art/powers.ts'
import {text} from '../art/type.ts'
import {scenery} from '../art/scenery.ts'
import {tip,upgrades,type TreatTrail} from '../play/trail.ts'
import {button,heading,shade} from './widgets.ts'

export function trailMenu(trail:TreatTrail,t:number,touch:boolean){
  scenery(0,0,t,true)
  shade()
  panel(13,11,454,246,cream,14)
  heading('Treat Trail',25)
  rect(27,21,106,22,ink,11)
  goodie('bone',41,31.5,0,1.1)
  text(trail.total+' treats',89,28,cream,1,'center',75)
  button('back','Done',413,31,80,22,true,1.15)

  const next=trail.next
  upgrades.forEach((u,i)=>{
    const x=i<4?27:245,y=53+(i%4)*42
    const earned=trail.unlocked.has(u.id),soon=u===next
    const fill=earned?'#ddf5cd':soon?'#fff0ad':'#fff7e7'
    const edge=earned?'#89b774':soon?'#ee9933':'#e1bc90'
    rect(x,y,208,37,fill,9,edge,soon?1.6:.85)
    if(i%4!==0)line(x+18,y-9,x+18,y+7,edge,3)
    badge(u.id,x+18,y+18.5,1.1)
    if(earned){
      oval(x+26,y+27,5.4,5.4,'#38854d',0,cream,1)
      line(x+23.5,y+27,x+25.5,y+29,cream,1.4)
      line(x+25.5,y+29,x+28.5,y+25,cream,1.4)
    }else if(soon)sparkle(x+27,y+8,4+Math.sin(t*5),gold)
    text(u.name,x+36,y+6,ink,1.14,'left',118)
    text(tip(u,touch),x+36,y+22,'#644152',.96,'left',166)
    goodie('bone',x+169,y+10,0,.8)
    text(String(u.at),x+199,y+7,'#7d3d2f',1,'right')
  })

  rect(27,224,426,24,ink,10)
  text(trail.unlocked.size+' / '+upgrades.length+' unlocked',41,232,cream,1,'left')
  const goal=next?(next.at-trail.total)+' more for '+next.name:'Every upgrade is yours!'
  text(goal,439,232,gold,1.1,'right')
}
