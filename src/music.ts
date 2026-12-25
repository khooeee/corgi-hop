// Biscuit Bounce is 48 bars at 120 BPM. Some MP3 decoders retain encoder padding.
const loopLength=96
const volume=.16
const fade=.025

type Playback={
  source:AudioBufferSourceNode
  gain:GainNode
  started:number
  length:number
}

export class Music {
  private ctx:AudioContext
  private mp3:string
  private decoded?:Promise<AudioBuffer>
  private wanted=false
  private active?:Playback
  private offset=0

  constructor(ctx:AudioContext,mp3:string){
    this.ctx=ctx
    this.mp3=mp3
  }

  private decode(){
    const data=atob(this.mp3)
    const bytes=new Uint8Array(data.length)
    for(let i=0;i<data.length;i++)bytes[i]=data.charCodeAt(i)
    return this.ctx.decodeAudioData(bytes.buffer)
  }

  async setPlaying(on:boolean){
    if(on===this.wanted)return
    this.wanted=on
    const ctx=this.ctx
    if(!on){
      if(!this.active)return
      const {source,gain,started,length}=this.active
      const now=ctx.currentTime
      this.offset=(this.offset+now-started)%length
      gain.gain.setTargetAtTime(0,now,fade/5)
      source.stop(now+fade)
      this.active=undefined
      return
    }

    try {
      const buffer=await (this.decoded??=this.decode())
      // A pause or mute can arrive while the first play request is decoding.
      if(!this.wanted || this.active)return
      const source=ctx.createBufferSource()
      const gain=ctx.createGain()
      const length=Math.min(loopLength,buffer.duration)
      source.buffer=buffer
      source.loop=true
      source.loopStart=Math.min(buffer.duration-length,1105/48000)
      source.loopEnd=source.loopStart+length
      source.connect(gain)
      gain.connect(ctx.destination)
      const started=ctx.currentTime
      gain.gain.value=0
      gain.gain.setTargetAtTime(volume,started,fade/5)
      source.start(started,source.loopStart+this.offset)
      this.active={source,gain,started,length}
    }catch{
      // The rest of the game still works if the browser cannot decode MP3.
      this.wanted=false
      this.decoded=undefined
    }
  }
}
