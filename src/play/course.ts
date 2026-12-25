import { worlds } from './worlds.ts'

// Each phrase describes the next few landings. Uppercase letters add a challenge.
const phrases: Record<string,string> = {
  lawn:'_u==d_w', easy:'=uwwdu=d', bench:'=uu=dwd_', hills:'uudduud=',
  jump:'wuw=duwn', stairs:'uuuwdddw', flight:'Bwunndw=', rise:'uwuM=dnd',
  spring:'=Jhwdu=d', launch:'uJBhwddM', swing:'uM=MdMu=', pond:'wMwwM=Mn',
  spray:'=HuwHdH=', patrol:'wPuwPdn=', rain:'uAwduA=w', trees:'uAnMduwA',
  roof:'nuJhnndd', fast:'Bnnuwndw', chase:'PHwMndP=', sprint:'BwnnPnH=',
  dive:'ddddJhwM', climb:'uTuwuT=w'
}

export type Platform = {
  x:number, y:number, w:number, kind:string, move:number, seed:number, collapse:number
}
export type Reward = 'bone'|'toy'|'cake'|'ball'
export type Pickup = {x:number, y:number, kind:Reward, id:number, buried:boolean}
export type Hazard = {platform:Platform, kind:string, seed:number}
export type Marker = {x:number, y:number, kind:string, text:string}
export const size = 24

export function course(index:number) {
  const world = worlds[index]
  const platforms:Platform[] = [], items:Pickup[] = [], hazards:Hazard[] = []
  const signs:Marker[] = [], checks:Marker[] = []
  const count = {bone:0, toy:0, cake:0, ball:0}
  let state = 817 + index
  const roll = (n:number) => ((state = Math.imul(state,1664525)+1013904223 >>> 0) >>> 8) % n
  let x=0, y=180
  function slab(left:number, top:number, w:number, kind:string, move=0) {
    const p = {x:left, y:top, w, kind, move, seed:roll(100)/16, collapse:0}
    platforms.push(p)
    return p
  }
  function item(kind:Reward, x:number, y:number, buried=false) {
    items.push({kind, x, y, id:count[kind]++, buried})
  }
  function sign(kind:string, x:number, y:number, text='') {
    const mark={x,y,kind,text}
    signs.push(mark)
    return mark
  }
  function trail(start:number, end:number, top:number, amount:number, height:number) {
    for(let i=0;i<amount;i++){
      const t = i/(amount-1)
      item('bone',start+(end-start)*t, top-12-Math.sin(t*Math.PI)*height)
    }
  }
  function rest(width:number) {
    slab(x,y,width,'safe')
    x+=width
  }
  function tower() {
    rest(260)
    sign('trellis',x-136,y)
    for(let j=1;j<=4;j++){
      y-=44
      const left=x-(j%2 ? 200 : 94)
      slab(left,y,80,'step')
      trail(left+15,left+65,y,3,3)
    }
    sign('arrow',x-34,y)
  }
  function arc(gap:number,dy:number) {
    // Full running jump, with the apex slightly beyond the lip of the ledge.
    const duration=(320+Math.sqrt(320**2+2*764*dy))/764
    const reach=144*duration
    const start=x-(reach-gap)/2
    for(let j=1;j<6;j++){
      const t=duration*j/6
      item('bone',start+144*t,y-12-320*t+382*t*t)
    }
  }
  function landing(code:string, zone:number) {
    if(code==='T'){ tower(); return }
    const hazard=code==='H'||code==='P'||code==='A'
    const previous = platforms.at(-1)!
    let dy = code==='u' ? -32 : code==='d'? 34 : code==='h' ? -44 : 0
    if(y < -80 && dy<=0) dy=27
    if(y > 310 && dy>=0) dy=-25
    const slide=code==='M'
    const fromSpring=previous.kind===world.spring || previous.kind==='umbrella'
    const gap = code==='_' ? 0 : fromSpring ? 30 : slide||previous.move ? 34 : code==='n' ? 66 :
      dy<0 ? 39+roll(16) : 45+roll(32)
    const w = hazard ? 246 : code==='_' ? 252 : code==='n' ? 78 :
      slide ? 98 : code==='J' ? 102 : 116+roll(63)
    const spring = code==='J'
    const fragile = world.floor==='pillow' && 'unw'.includes(code)
    const kind=slide ? world.ride : spring ? (index===0 && zone===3?'umbrella':world.spring) :
      fragile ? 'fragile' : world.floor==='belt' && !hazard ? 'belt' : 'normal'
    if(gap && !previous.move && !slide && !fromSpring)arc(gap,dy)
    x+=gap
    y+=dy
    const p=slab(x,y,w,kind,slide?18:0)
    if(hazard){
      const kind=code==='P'?world.patrol:code==='A'?world.above:world.danger
      hazards.push({platform:p,kind,seed:p.seed})
      trail(x+67,x+w-67,y,5,49)
    } else if(code==='B') item('ball',x+w/2,y-20)
    else if(w>145 || slide) trail(x+28,x+w-28,y,slide?3:5,5)
    else item('bone',x+w/2,y-15)
    x+=w
  }
  function secret(n:number) {
    const left=x
    rest(404)
    if(n===0){
      slab(left+125,y-39,140,'bench')
      item('toy',left+195,y-60)
    } else if(n===1){
      sign('dig',left+154,y,'DOWN TO DIG')
      item('toy',left+210,y-9,true)
    } else if(n===2){
      item('ball',left+60,y-16)
      slab(left+163,y-98,118,'birdhouse')
      item('toy',left+222,y-118)
      sign('flight',left+86,y,'Fly up to the birdhouse')
    } else if(n===3){
      slab(left+58,y-44,282,'porch')
      trail(left+81,left+320,y-44,8,0)
      item('toy',left+204,y-13)
    } else {
      const p=platforms.at(-1)!
      hazards.push({platform:p,kind:world.patrol,seed:0})
      item('toy',left+204,y-35)
    }
  }
  function highRoute() {
    // A parallel route, with a glimpse of its prize from the path below.
    rest(656)
    slab(x-610,y-45,90,'step')
    slab(x-460,y-85,98,'step')
    slab(x-310,y-128,158,'step')
    item('cake',x-229,y-151)
    trail(x-307,x-164,y-128,6,2)
    trail(x-438,x-298,y-96,5,39)
    trail(x-580,x-458,y-45,4,41)
    trail(x-470,x-50,y,9,0)
  }
  checks.push(sign('start',155,y,'MOVE  +  JUMP'))
  rest(353)
  trail(218,328,y,5,6)
  if(index===0)item('ball',410,y-64)
  world.routes.forEach((route,zone)=>{
    if(zone>0){
      checks.push(sign(['','hydrant','bed','gnome'][zone],x+96,y))
      rest(262)
      trail(x-135,x-35,y,5,5)
    }
    const runs=route.split(' ')
    runs.forEach((phrase,i)=>{
      for(const c of phrases[phrase]) landing(c,zone)
      if(i===1 && zone<3) highRoute()
      if(i===3) secret(zone)
      if(zone===3 && i===runs.length-2) secret(4)
      if(i===5) {sign('arrow',x+64,y); rest(108)}
    })
  })
  const finale=x
  sign('arrow',x+44,y)
  rest(90)
  for(let i=0;i<9;i++){
    y+=16
    trail(x+10,x+109,y,5,4)
    rest(120)
  }
  const goal=sign('goal',x+195,y)
  rest(360)
  platforms.sort((a,b)=>a.x-b.x)
  return {world, index, platforms, hazards, items, checks, signs, goal, finale, count, width:x}
}

export type Course = ReturnType<typeof course>
