// Build every deck and the landing page into dist/:
//   dist/                 site/ (index.html, slides.json)
//   dist/<deck>/          <deck>.md, one folder per deck listed in site/slides.json
// The Motion Canvas animations (../motion) are built first and copied into
// public/motion/, so each deck serves them at <deck>/motion/.
// BASE is the URL path the site is served from, for example /os-slides/ on
// GitHub Pages; it defaults to ./ for a local preview.
import { execFileSync } from 'node:child_process'
import { cpSync, readFileSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const base = process.env.BASE || './'
const run = (cmd, args) => execFileSync(cmd, args, { cwd: root, stdio: 'inherit' })
const decks = JSON.parse(readFileSync(join(root, 'site', 'slides.json'), 'utf8'))

rmSync(join(root, 'dist'), { recursive: true, force: true })
const motion = join(root, '..', 'motion')
execFileSync('npm', ['run', 'build'], { cwd: motion, stdio: 'inherit' })
rmSync(join(root, 'public', 'motion'), { recursive: true, force: true })
cpSync(join(motion, 'dist'), join(root, 'public', 'motion'), { recursive: true })
for (const { path } of decks) {
  const deck = path.replace(/\/$/, '')
  const deckBase = base === './' ? './' : `${base}${deck}/`
  run('npx', ['slidev', 'build', `${deck}.md`, '--base', deckBase, '--out', `dist/${deck}`])
}
cpSync(join(root, 'site'), join(root, 'dist'), { recursive: true })
console.log('dist/ ready')
