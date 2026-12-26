import {paintOn,cream,ink,rect} from './art/paint.ts'
import {text} from './art/type.ts'
import {Run,type Cue} from './play/run.ts'
import {TreatTrail,tip} from './play/trail.ts'
import {trailMenu} from './scenes/trail.ts'
import {readBook,resetBook,saveBook} from './play/saves.ts'
import {sound,enableAudio,playMusic} from './sound.ts'
import {title} from './scenes/title.ts'
import {map} from './scenes/map.ts'
import {stage} from './scenes/stage.ts'
import {finish,help,pause,resetConfirm,wardrobe} from './scenes/menus.ts'
import {begin,buttons,hit} from './scenes/widgets.ts'

type Screen='home'|'levels'|'outfits'|'play'|'paused'|'help'|'finish'|'trail'|'reset'
const canvas=document.querySelector('canvas')!
const context=canvas.getContext('2d',{alpha:false})!
function resize(){
  // Keep game coordinates independent of the display and browser zoom.
  const scale=Math.max(2,Math.min(6,Math.ceil(canvas.clientWidth*devicePixelRatio/480)))
  canvas.width=480*scale
  canvas.height=270*scale
  paintOn(context,scale)
}
resize()
window.addEventListener('resize',resize)
void document.fonts.load('700 100px Fredoka')
const book=readBook()
let savedTrail=new TreatTrail(book)
const touch=document.querySelector<HTMLElement>('#touch')!
const boltButton=touch.querySelector<HTMLButtonElement>('button[data-key="KeyX"]')!
const digButton=touch.querySelector('button[data-key="ArrowDown"]')!
const jumpButton=touch.querySelector('button[data-key="Space"]')!
const status=document.querySelector<HTMLElement>('#status')!
const down=new Set<string>(), pressed=new Set<string>()
const fingers=new Map<number,string>()
let screen:Screen='home', previous:Screen='home', focus='play', run:Run
let touching=matchMedia('(pointer: coarse)').matches
let age=0, saved=true, sinceSave=0

function store(){
  saved=saveBook(book)
  if(run)run.dirty=false
  sinceSave=0
}

function cue(name:Cue|'menu'){
  if(name==='upgrade' && run.trail.notice){
    const u=run.trail.notice
    status.textContent=u.name+' unlocked! '+tip(u,touching)
  }
  if(!book.muted)sound(name)
}

function clearKeys(){
  down.clear();pressed.clear();fingers.clear()
  for(const b of Array.from(touch.children))b.classList.remove('active')
}

function syncMusic(){
  playMusic(screen==='play' && !document.hidden && !book.muted && !book.musicOff)
}

function show(next:Screen){
  clearKeys()
  if(next==='help'||next==='outfits'||next==='trail'||next==='reset')previous=screen
  screen=next
  syncMusic()
  focus={home:'play',levels:'level'+book.last,outfits:'wear'+book.outfit,
    play:'',trail:'back',reset:'cancel-reset',paused:'resume',help:'back',finish:book.last===5?'levels':'next'}[screen]
  touch.hidden=screen!=='play'||!touching
  if(screen==='trail'){
    const {total,next}=run?.trail??savedTrail
    status.textContent=total+' treats. '+(next?(next.at-total)+' more for '+next.name:'All upgrades unlocked!')
  }else if(screen==='reset')status.textContent='Reset confirmation'
  else status.textContent=screen==='play'?run.level.world.title:screen
  store()
  draw()
}

function start(id:number,restart=false){
  run=new Run(id,book,cue,restart)
  show('play')
}

function act(action:string){
  if(action==='music'||action==='noMusic'||action==='silent'||action==='sound'){
    if(action==='music'||action==='noMusic'){
      book.musicOff=!book.musicOff
      if(focus===action)focus=book.musicOff?'noMusic':'music'
      status.textContent=book.musicOff?'Music off':book.muted?'Music on. All sound muted.':'Music on'
    }else{
      book.muted=!book.muted
      if(focus===action)focus=book.muted?'silent':'sound'
      status.textContent=book.muted?'All sound muted':'Sound on'
    }
    syncMusic()
    store();cue('menu');draw();return
  }
  if(action==='reset'){
    show('reset')
    return
  }
  if(action==='cancel-reset'){
    show(previous)
    return
  }
  if(action==='reset-confirm'){
    resetBook(book)
    savedTrail=new TreatTrail(book)
    run=new Run(0,book,cue)
    run.dirty=false
    show('home')
    return
  }
  cue('menu')
  if(action==='play')start(book.last)
  else if(action==='pause')show('paused')
  else if(action==='resume')show('play')
  else if(action==='restart')start(book.last,true)
  else if(action==='next')start(book.last+1)
  else if(action==='back')show(screen==='levels'?'home':previous)
  else if(action.startsWith('level') && action!=='levels')start(Number(action.slice(5)))
  else if(action.startsWith('wear')){
    book.outfit=Number(action.slice(4))
    focus=action
    store()
  }else if(action==='levels'||action==='home'||action==='help'||action==='outfits'||action==='trail')show(action)
}

function navigate(code:string){
  if(code==='KeyU'){
    if(screen==='trail')act('back')
    else if(screen==='home'||screen==='play'||screen==='paused')act('trail')
    return
  }
  if(code==='Escape'){
    if(screen==='play')show('paused')
    else if(screen==='paused')show('play')
    else if(screen==='finish')show('levels')
    else if(screen!=='home')act('back')
    return
  }
  if(screen==='play'){
    if(code==='KeyR')start(book.last,true)
    return
  }
  if(code==='Space'||code==='Enter'){
    const selection=buttons.find(b=>b.action===focus)??buttons[0]
    if(selection)act(selection.action)
    return
  }
  if(!code.startsWith('Arrow') && code!=='Tab')return
  const n=buttons.length
  const delta=code==='ArrowLeft'||code==='ArrowUp'?-1:1
  const idx=buttons.findIndex(b=>b.action===focus)
  let next=buttons[(idx+delta+n)%n]
  if(code!=='Tab' && idx!==-1){
    const here=buttons[idx]
    const horiz=code==='ArrowLeft'||code==='ArrowRight'
    let best=Infinity
    for(const b of buttons){
      const gap=(horiz?b.x+b.w/2-here.x-here.w/2:b.y+b.h/2-here.y-here.h/2)*delta
      const offset=Math.abs(horiz?b.y+b.h/2-here.y-here.h/2:b.x+b.w/2-here.x-here.w/2)
      if(gap>5 && gap+offset*2<best){next=b;best=gap+offset*2}
    }
  }
  if(next){focus=next.action;status.textContent=next.label;cue('menu')}
}

window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return
  if(!['KeyA','KeyD','KeyS','KeyW','KeyR','KeyM','KeyB','KeyX','KeyU','Space','Escape','Enter','Tab'].includes(e.code)
    && !e.code.startsWith('Arrow'))return
  e.preventDefault()
  if(e.repeat)return
  enableAudio()
  if(e.code==='KeyM'){act(book.muted?'silent':'sound');return}
  if(e.code==='KeyB'){act(book.musicOff?'noMusic':'music');return}
  down.add(e.code)
  pressed.add(e.code)
  navigate(e.code)
})
window.addEventListener('keyup',e=>down.delete(e.code))
canvas.addEventListener('pointermove',e=>{
  const b=hit(e.clientX,e.clientY)
  canvas.style.cursor=b?'pointer':'default'
  if(e.pointerType==='mouse' && b)focus=b.action
})
canvas.addEventListener('pointerdown',e=>{
  e.preventDefault()
  if(e.pointerType==='touch')touching=true
  enableAudio()
  const b=hit(e.clientX,e.clientY)
  if(b)act(b.action)
  touch.hidden=screen!=='play'||!touching
})
for(const b of Array.from(touch.querySelectorAll('button'))){
  const k=b.dataset.key!
  b.addEventListener('pointerdown',e=>{
    e.preventDefault()
    enableAudio();b.setPointerCapture(e.pointerId)
    fingers.set(e.pointerId,k)
    down.add(k);pressed.add(k);b.classList.add('active')
  })
  b.addEventListener('lostpointercapture',e=>{
    fingers.delete(e.pointerId)
    if(![...fingers.values()].includes(k)){down.delete(k);b.classList.remove('active')}
  })
}
window.addEventListener('blur',()=>{
  clearKeys()
  if(screen==='play')show('paused')
})
window.addEventListener('pagehide',store)
document.addEventListener('visibilitychange',()=>{
  if(document.hidden && screen==='play')show('paused')
})

function draw(){
  const trail=run?.trail??savedTrail
  const flying=screen==='play' && run.flight>0
  if(touching && screen==='play'){
    const hide=flying || !trail.unlocked.has('bolt')
    if(boltButton.hidden!==hide)boltButton.hidden=hide
    if(boltButton.disabled!==(run.boltWait>0))boltButton.disabled=run.boltWait>0
  }
  if(touch.classList.contains('flying')!==flying){
    touch.classList.toggle('flying',flying)
    digButton.textContent=flying?'DOWN':'DIG'
    jumpButton.textContent=flying?'UP':'JUMP'
    if(screen==='play')status.textContent=flying?
      'Fly up, down or right. '+Math.ceil(run.flight)+' seconds left.':'Flight ended'
  }
  begin(focus)
  const cute=trail.unlocked.has('cute')
  if(screen==='home')title(book,age,touching,cute)
  if(screen==='trail')trailMenu(trail,age,touching)
  if(screen==='levels')map(book,age)
  if(screen==='outfits')wardrobe(book,age,cute)
  if(screen==='help'){title(book,age,touching,cute);begin(focus);help(touching)}
  if(screen==='reset')resetConfirm(age)
  if(screen==='play'||screen==='paused'||screen==='finish'){
    stage(run,book,touching,screen==='play')
    if(screen==='paused')pause(run)
    if(screen==='finish')finish(run,book,age)
  }
  if(!saved && screen!=='play'){
    rect(139,250,202,17,ink,5);text('Progress kept this session only',240,255,cream)
  }
}

const dt=1/120
let last=performance.now(), bank=0
function frame(now:number){
  const elapsed=Math.min(.08,(now-last)/1000)
  last=now
  age+=elapsed
  bank+=elapsed
  while(bank>=dt){
    bank-=dt
    if(screen==='play'){
      run.step(dt,{
        dir:Number(down.has('ArrowRight')||down.has('KeyD'))-Number(down.has('ArrowLeft')||down.has('KeyA')),
        jump:down.has('Space')||down.has('ArrowUp')||down.has('KeyW'),
        press:pressed.has('Space')||pressed.has('ArrowUp')||pressed.has('KeyW'),
        dig:pressed.has('ArrowDown')||pressed.has('KeyS'),
        bolt:pressed.has('KeyX'),
        descend:down.has('ArrowDown')||down.has('KeyS')
      })
      sinceSave+=dt
      if(run.dirty && sinceSave>.45)store()
      if(run.complete)show('finish')
    }
    pressed.clear()
  }
  draw()
  requestAnimationFrame(frame)
}
draw()
requestAnimationFrame(frame)
