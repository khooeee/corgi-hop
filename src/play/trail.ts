import type {Book} from './saves.ts'

export const upgrades=[
  {id:'jump', at:5, name:'Double Jump+', tip:'Jump a third time in the air'},
  {id:'bolt', at:12, name:'Bolt', tip:'Press X to dash forward', touch:'Tap Bolt to dash forward'},
  {id:'cute', at:25, name:'XXXXXXXtra Cute', tip:'Big sparkly eyes and floating hearts'},
  {id:'magnet', at:50, name:'Treat Magnet', tip:'Nearby biscuits fly to you'},
  {id:'bubble', at:100, name:'Bubble Guard', tip:'Block one hit per checkpoint or retry'},
  {id:'sniffer', at:200, name:'Super Sniffer', tip:'Spot nearby toys and cupcakes'},
  {id:'cloud', at:350, name:'Cloud Paws', tip:'Hold your third jump to float down'},
  {id:'rainbow', at:600, name:'Rainbow Rush', tip:'Leave rainbows and recharge Bolt faster'}
] as const

export type Upgrade=typeof upgrades[number]

export function tip(upgrade:Upgrade,touch:boolean){
  return touch && 'touch' in upgrade?upgrade.touch:upgrade.tip
}

// Use the same permanent biscuit IDs as the level pages, including older saves.
export class TreatTrail {
  total:number
  unlocked=new Set<Upgrade['id']>()
  notice?:Upgrade
  timer=0

  constructor(book:Book){
    this.total=book.levels.reduce((n,p)=>n+p.bone.length,0)
    for(const u of upgrades)if(this.total>=u.at)this.unlocked.add(u.id)
  }

  get next():Upgrade|undefined{return upgrades[this.unlocked.size]}

  collect(){
    this.total++
    const reward=this.next
    if(reward && this.total>=reward.at){
      this.unlocked.add(reward.id)
      this.notice=reward
      this.timer=2.8
      return reward
    }
  }
}
