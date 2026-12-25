import {build} from 'esbuild'
import {mkdir, readFile, writeFile} from 'node:fs/promises'

const {outputFiles} = await build({
  entryPoints: ['src/game.ts'],
  bundle: true,
  write: false,
  minify: true,
  target: 'es2022',
  define: {SQUEAK: JSON.stringify((await readFile('assets/squeak.wav')).toString('base64'))}
})
const page = await readFile('index.html', 'utf8')
await mkdir('dist', {recursive:true})
await writeFile('dist/Corgi Hop.html', page.replace('<!-- game -->', () => '<script>' + outputFiles[0].text + '</script>'))
