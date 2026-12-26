import type { Reward } from './course.ts'

export type Book = ReturnType<typeof newBook>
export type Page = ReturnType<typeof page>
const key='corgi-hop-v1'

function page(){
  return {bone:[] as number[], cake:[] as number[], toy:[] as number[],
    check:0, complete:false, elapsed:0, finished:false}
}

export function newBook(){
  return {outfit:0, muted:false, musicOff:false, last:0, levels:Array.from({length:6},page)}
}

export function resetBook(book:Book){
  Object.assign(book,newBook())
  return book
}

export function readBook():Book {
  try {
    const data=JSON.parse(localStorage.getItem(key) ?? 'null')
    if(data?.levels?.length===6 && data.levels.every((p:Page)=>Array.isArray(p.toy)
      && Array.isArray(p.cake) && Array.isArray(p.bone) && p.check>=0 && p.check<=3)){
      data.musicOff=data.musicOff===true
      return data
    }
  } catch { /* Storage can be unavailable on local files. */ }
  return newBook()
}

export function saveBook(book:Book) {
  try { localStorage.setItem(key, JSON.stringify(book)); return true }
  catch {return false}
}

export function collected(page:Page,kind:Reward) {
  return kind==='ball' ? [] : page[kind]
}

export const outfits=['Classic','Bandana','Flower','Top Hat','Crown']
export const prices=[0,2,6,12,18]
