import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Run, speed } from '../src/play/run.ts'
import { worlds } from '../src/play/worlds.ts'
import { newBook } from '../src/play/saves.ts'
import { course } from '../src/play/course.ts'

// Ignore optional upper routes. A trellis has four alternating ledges above its base.
function mainRoute(c){
  const path=[]
  for(const p of c.platforms){
    if(['step','bench','porch','birdhouse'].includes(p.kind))continue
    path.push(p)
    if(p.kind==='safe' && p.w===260){
      const steps=c.platforms.filter(s=>s.kind==='step'&&s.x>=p.x&&s.x<p.x+p.w)
      assert.equal(steps.length,4)
      path.push(...steps.sort((a,b)=>b.y-a.y))
    }
  }
  return path
}

worlds.forEach((world,index)=>{
  test(world.title+' has stable collectible IDs and safe checkpoints',()=>{
    const c=course(index)
    assert.deepEqual(c.items,course(index).items)
    assert.equal(c.checks.length,4)
    assert.equal(c.count.toy,5);assert.equal(c.count.cake,3)
    assert.ok(c.count.ball>=3 && c.count.bone>=500)
    assert.ok(c.width/speed>360 && c.width/speed<480)
    for(const [i,m] of c.checks.entries()){
      const book=newBook()
      book.levels[index].check=i
      const r=new Run(index,book,()=>{})
      assert.equal(r.floor.kind,'safe')
      assert.equal(r.x,m.x)
      assert.equal(r.y,m.y)
    }
    const r=new Run(index,newBook(),()=>{})
    Object.assign(r,{x:r.level.goal.x,y:r.level.goal.y,floor:r.level.platforms.at(-1)})
    r.collect()
    assert.ok(r.complete && r.page.complete)
  })

  test(world.title+' has a connected route using ordinary jumps',()=>{
    const c=course(index),path=mainRoute(c)
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i]
      // Find the descending crossing, using the same discrete clock as play.
      let y=a.y,vy=-320,reach=0
      for(let j=0;j<200;j++){
        vy+=764/120;y+=vy/120;reach+=speed/120
        if(vy>=0&&y>=b.y)break
      }
      assert.ok(y>=b.y && reach<210,'unreachable height at '+b.x)
      const gap=Math.max(0,b.x-a.x-a.w,a.x-b.x-b.w)+a.move+b.move
      assert.ok(reach-gap>14,'narrow jump margin at '+b.x)
    }
  })

  test(world.title+' has a route to each toy and cupcake',()=>{
    const c=course(index)
    for(const p of c.items.filter(p=>p.kind==='cake'||p.kind==='toy')){
      const landing=c.platforms.find(a=>a.x<=p.x&&p.x<=a.x+a.w&&a.y>=p.y&&a.y-p.y<=36)
      assert.ok(landing)
      if(landing.kind==='birdhouse'){
        assert.ok(c.items.some(b=>b.kind==='ball'&&b.x<p.x&&b.x>p.x-200))
        assert.ok(c.platforms.some(a=>a.x<p.x&&p.x<a.x+a.w && a.y-landing.y===98))
      }
      if(p.kind==='cake'){
        const stairs=c.platforms.filter(a=>a.x<=p.x&&a.x>p.x-400&&a.kind==='step')
        assert.equal(stairs.length,3)
        for(let i=1;i<3;i++){
          assert.ok(stairs[i-1].y-stairs[i].y<=45)
          assert.ok(stairs[i].x-stairs[i-1].x-stairs[i-1].w<=60)
        }
      }
    }
  })
})
