// Which decks scripts/check-all.sh checks.
//   node scripts/pick.mjs changed BASE              decks and shared files that differ from BASE, one per line
//   node scripts/pick.mjs sample DECK.md OUTLINE.md write the sample deck; fails when a mechanism is missing in it
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseSync } from '@slidev/parser'

// The sample: real slides, [deck, layout, title]. Small, but every mechanism occurs in it (see `needed` below).
export const SAMPLE = [
  ['fs-implementation', 'cover', 'File System Implementation'],
  ['fs-implementation', 'objectives', '學習目標'],
  ['fs-implementation', 'section', 'File-System Structure'],
  ['overview', 'definition', 'Mainframe'],
  ['overview', 'statement', 'Real-time 的意思是守住 Deadline，而不是速度快'],
  ['overview', 'reference', 'Batch System 的缺點'],
  ['overview', 'focus', 'Batch System 的處理流程'],
  ['overview', 'figure', 'Batch 與 Multi-programming 的 CPU 使用'],
  ['intro', 'compare', '作業系統的兩個目標'],
  ['intro', 'textbook', 'Busy-wait I/O'],
  ['sched', 'figure', 'FCFS：到達順序 P1、P2、P3'],
  ['sched', 'figure', 'Scheduling 的四個時機'],
  ['sched', 'textbook', 'Round-Robin：Time Quantum 20 ms'],
  ['fs-interface', 'figure', 'Index Access 的查詢過程'],
  ['fs-implementation', 'figure', 'open() 與 read() 的流程'],
  ['overview', 'quiz', 'Q1．Multi-programming 主要的目的是什麼？'],
  ['fs-implementation', 'bento', '重點整理'],
  ['fs-implementation', 'end', 'File System Implementation'],
]

// Needed even when no deck uses them any more: then the sample fails, and this list is the place to decide.
const NAMED = ['compare', 'definition', 'focus', 'quiz', 'Gantt', 'RevealTable', 'ProcessStage', 'MotionCanvas', 'Dg with draw', 'Dg without draw', 'code highlight']
const DG = /<Dg\b((?:\s+[^\s"'<>=/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)/g
const read = (root, name) => readFileSync(join(root, 'slides', name), 'utf8')
const deckNames = (root) => JSON.parse(read(root, 'site/slides.json')).map((d) => d.path.replace(/\/$/, ''))
// Without the script: its comments name other components.
const template = (file) => readFileSync(file, 'utf8').match(/<template>[^]*<\/template>/)?.[0] ?? ''
const tags = (text) => [...new Set([...text.matchAll(/<([A-Z]\w+)/g)].map((m) => m[1]))]

/** Every slide of a deck, pages included: { deck, n, layout, title, raw, uses: Set of mechanisms }. */
function slidesOf(root, deck) {
  const out = []
  const walk = (rel) => {
    for (const s of parseSync(read(root, rel), rel).slides) {
      if (s.frontmatter.src) { walk(join(dirname(rel), s.frontmatter.src)); continue }
      const f = s.frontmatter
      const title = s.content.replace(/^```[^]*?^```/gm, '').match(/^# +(.+)/m)?.[1].trim() ?? f.term ?? f.question ?? ''
      out.push({ deck, n: out.length + 1, layout: f.layout ?? 'default', title, raw: s.raw.trim(), uses: uses(root, f.layout ?? 'default', s.raw) })
    }
  }
  walk(deck + '.md')
  return out
}

/** The layout, the components (also those inside components) and the ways of using them. */
function uses(root, layout, raw) {
  const found = new Set([layout])
  const look = (text) => {
    for (const [, attrs] of text.matchAll(DG)) {
      found.add(/\sdraw(?=\s|$)/.test(attrs.replace(/"[^"]*"|'[^']*'/g, '""')) ? 'Dg with draw' : 'Dg without draw')
    }
    for (const t of tags(text)) {
      const file = join(root, 'slides', 'components', t + '.vue')
      if (!found.has(t) && existsSync(file)) { found.add(t); look(template(file)) }
    }
  }
  look(raw)
  if (/^```\w* *\{[^}\n]*\|[^}\n]*\}/m.test(raw)) found.add('code highlight')
  return found
}

/** needed: what the sample must contain. A mechanism that one deck alone uses is checked with that deck. */
export function mechanisms(root) {
  const slides = deckNames(root).flatMap((d) => slidesOf(root, d))
  const decks = {}
  for (const s of slides) for (const m of s.uses) (decks[m] ??= new Set()).add(s.deck)
  const find = (deck, layout, title) => {
    const hit = slides.find((s) => s.deck === deck && s.layout === layout && s.title === title)
    if (!hit) throw new Error(`the sample names a slide that is gone: ${deck}, ${layout}, "${title}". Change SAMPLE in scripts/pick.mjs.`)
    return hit
  }
  return { decks, find, of: (...key) => find(...key).uses, needed: new Set([...NAMED, ...Object.keys(decks).filter((m) => decks[m].size > 1)]) }
}

/** Changed files, as paths from the repository root: the decks they belong to (for motion/, the decks with MotionCanvas), the shared
 *  ones, the ones no check looks at. */
export function pick(files, root) {
  const names = deckNames(root), decks = new Set(), shared = [], ignored = []
  let all
  for (const file of files) {
    const own = file.match(/^slides\/pages\/([^/]+)\/|^slides\/([^/]+)\.md$|^(?:OUTLINE|NOTES|FACTS)-(.+)\.(?:md|json)$/)?.slice(1).find(Boolean)
    const component = file.match(/^slides\/components\/(\w+)\.vue$/)?.[1]
    if (own && names.includes(own)) decks.add(own)
    // The animations (../motion) reach the decks through <MotionCanvas>; scripts/check-motion.sh checks the scenes themselves.
    else if (file.startsWith('motion/')) for (const d of (all ??= mechanisms(root)).decks.MotionCanvas ?? []) decks.add(d)
    else if (component) {
      const by = [...(all ??= mechanisms(root)).decks[component] ?? []]
      if (by.length === 1) decks.add(by[0])
      else shared.push(file)
    } else if (own || !file.startsWith('slides/') || file.startsWith('slides/site/') || file.endsWith('.test.mjs')) ignored.push(file)
    else shared.push(file)
  }
  return { decks: names.filter((d) => decks.has(d)), shared, ignored }
}

/** The sample as one deck with its OUTLINE. missing: mechanisms that do not occur in it. */
export function sample(root, list = SAMPLE) {
  const all = mechanisms(root), slides = list.map((key) => all.find(...key))
  const have = new Set(slides.flatMap((s) => [...s.uses]))
  const rows = slides.map((s, i) => {
    const table = readFileSync(join(root, `OUTLINE-${s.deck}.md`), 'utf8').split('\n').filter((l) => l.startsWith('|')).map((l) => l.split('|').map((c) => c.trim()))
    const head = table[0], row = table.find((r) => r[1] === String(s.n)) ?? []
    const cell = (word) => row[head.findIndex((h) => h.includes(word))] ?? ''
    return `| ${i + 1} | ${s.title} | ${cell('animated')} | ${cell('clicks')} |`
  })
  return {
    missing: [...all.needed].filter((m) => !have.has(m)),
    deck: slides.map((s) => s.raw).join('\n\n') + '\n',
    outline: ['| # | 標題 | animated | clicks |', '| --- | --- | --- | ---: |', ...rows, ''].join('\n'),
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..'), [mode, ...args] = process.argv.slice(2)
  if (mode === 'changed') {
    const git = (...a) => {
      try { return execFileSync('git', ['-C', root, '-c', 'core.quotePath=false', ...a], { encoding: 'utf8' }).trim().split('\n').filter(Boolean) }
      catch { process.exit(2) } // git has said why
    }
    const [from] = git('merge-base', args[0], 'HEAD')
    const { decks, shared, ignored } = pick([...new Set([...git('diff', '--name-only', '--no-renames', from), ...git('ls-files', '--others', '--exclude-standard')])], root)
    for (const [kind, names] of Object.entries({ deck: decks, shared, ignored })) for (const n of names) console.log(`${kind} ${n}`)
  } else if (mode === 'sample') {
    const { missing, deck, outline } = sample(root)
    if (missing.length) {
      console.error(`The sample has no slide with: ${missing.join(', ')}. Add one to SAMPLE in scripts/pick.mjs.`)
      process.exit(1)
    }
    writeFileSync(args[0], deck); writeFileSync(args[1], outline)
  } else { console.error('usage: pick.mjs changed BASE | sample DECK.md OUTLINE.md'); process.exit(2) }
}
