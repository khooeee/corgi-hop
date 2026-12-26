import {build} from 'esbuild'
import {mkdir, readFile, writeFile} from 'node:fs/promises'

const {outputFiles} = await build({
  entryPoints: ['src/game.ts'],
  bundle: true,
  write: false,
  minify: true,
  target: 'es2022',
  define: {
    SQUEAK: JSON.stringify((await readFile('assets/squeak.wav')).toString('base64')),
    BISCUIT_BOUNCE: JSON.stringify((await readFile('assets/biscuit-bounce.mp3')).toString('base64'))
  }
})
const fontDir = 'node_modules/@fontsource/fredoka'
const font = await readFile(fontDir+'/files/fredoka-latin-700-normal.woff2')
const license = await readFile(fontDir+'/LICENSE','utf8')
const page = (await readFile('index.html','utf8'))
  .replace('FREDOKA_DATA',font.toString('base64'))
  .replace('/* font license */',()=> '/* '+license+' */')
await mkdir('dist', {recursive:true})
await writeFile('dist/Corgi Hop.html', page.replace('<!-- game -->', () => '<script>' + outputFiles[0].text + '</script>'))
