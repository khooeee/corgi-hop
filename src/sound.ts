import type {Cue} from './play/run.ts'
import {Music} from './music.ts'

declare const SQUEAK:string
declare const BISCUIT_BOUNCE:string
let music:Music|undefined
let ctx:AudioContext|undefined, squeak:AudioBuffer|undefined
const effects:Record<Exclude<Cue,'ball'>|'menu',number[]> = {
  jump:[330,670,.11,.044], spring:[260,1080,.19,.062],
  dig:[152,50,.09,.064],
  bolt:[1390,180,.14,.046], upgrade:[340,2350,.39,.07], pop:[820,110,.18,.06],
  bone:[870,1330,.067,.033], toy:[480,1570,.23,.072], cake:[620,1940,.29,.065],
  check:[410,986,.32,.068], fall:[410,70,.32,.08], finish:[260,1510,.46,.08],
  menu:[470,690,.069,.045],land:[125,56,.09,.06]
}

export function enableAudio(){
  if(!globalThis.AudioContext)return
  if(!ctx){
    ctx=new AudioContext()
    music=new Music(ctx,BISCUIT_BOUNCE)
    const data=Uint8Array.from(atob(SQUEAK),c=>c.charCodeAt(0))
    ctx.decodeAudioData(data.buffer).then(b=>squeak=b).catch(()=>{})
  }
  if(ctx.state==='suspended')void ctx.resume()
}

export function playMusic(on:boolean){
  void music?.setPlaying(on)
}

export function sound(cue:Cue|'menu'){
  if(!ctx || ctx.state!=='running')return
  const gain=ctx.createGain(), t=ctx.currentTime
  gain.connect(ctx.destination)
  if(cue==='ball' && squeak){
    const source=ctx.createBufferSource()
    source.buffer=squeak
    source.connect(gain)
    gain.gain.value=.35
    source.start()
    return
  }
  const [start,end,dt,v]=effects[cue==='ball'?'spring':cue]
  const tone=ctx.createOscillator()
  tone.type=cue==='bone'?'sine':'triangle'
  tone.frequency.setValueAtTime(start,t)
  tone.frequency.exponentialRampToValueAtTime(end,t+dt)
  gain.gain.setValueAtTime(.001,t)
  gain.gain.linearRampToValueAtTime(v,t+.006)
  gain.gain.exponentialRampToValueAtTime(.001,t+dt)
  tone.connect(gain)
  tone.start();tone.stop(t+dt)
}
