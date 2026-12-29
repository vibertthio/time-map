// Run "node scripts/export.mjs" to make a portable copy with no server or network dependency.
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../app')
const target = resolve(process.argv[2] || 'dist/world-history.html')
const load = path => readFile(resolve(root, path), 'utf-8')
const result = await build({
  root,
  configFile: false,
  plugins: [react()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    lib: { entry: resolve(root, 'main.jsx'), name: 'WorldHistory', formats: ['iife'] },
    write: false,
    cssCodeSplit: false,
  },
})
const files = (Array.isArray(result) ? result : [result]).flatMap(r => r.output)
const code = files.find(f => f.type === 'chunk' && f.isEntry).code
const style = files.find(f => f.fileName.endsWith('.css')).source
const icon = 'data:image/svg+xml,' + encodeURIComponent(await load('compass.svg'))
const licenses = await Promise.all([
  'art/OFL.txt', '../node_modules/react/LICENSE', '../node_modules/react-dom/LICENSE', '../node_modules/scheduler/LICENSE',
].map(load))
const html = (await load('index.html'))
  .replace('./compass.svg', () => icon)
  .replace('</head>', () => '<style>' + style + '</style>\n</head>')
  .replace('<script type="module" src="./main.jsx"></script>', () =>
    '<script>' + code.replace(/<\/script/gi, '<\\/script') + '</script>\n<!--\n' + licenses.join('\n') + '\n-->')
await mkdir(dirname(target), { recursive: true })
await writeFile(target, html)
console.log('Saved ' + target)
