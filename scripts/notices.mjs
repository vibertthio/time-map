import { readFile, writeFile } from 'node:fs/promises'

const files = ['app/art/OFL.txt', ...['react', 'react-dom', 'scheduler'].map(pkg => 'node_modules/' + pkg + '/LICENSE')]
const notices = await Promise.all(files.map(file => readFile(file, 'utf8')))
await writeFile('dist/third-party-notices.txt', notices.join('\n\n'))
