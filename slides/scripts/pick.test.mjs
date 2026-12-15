// node --test scripts/pick.test.mjs      which decks check-all.sh checks, and the sample
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { after, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { mechanisms, pick, sample, SAMPLE } from './pick.mjs'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const root = mkdtempSync(join(tmpdir(), 'pick-'))
after(() => rmSync(root, { recursive: true }))
const write = (name, text) => { mkdirSync(dirname(join(root, name)), { recursive: true }); writeFileSync(join(root, name), text) }
write('slides/site/slides.json', JSON.stringify(['a', 'b', 'c'].map((d) => ({ path: d + '/' }))))
for (const d of ['a', 'b', 'c']) write(`slides/${d}.md`, `---\nlayout: cover\n---\n\n# ${d}\n\n---\nsrc: ./pages/${d}/01.md\n---\n`)
write('slides/pages/a/01.md', '---\nlayout: figure\n---\n\n# One\n\n<Own />\n')
write('slides/pages/b/01.md', '---\nlayout: figure\n---\n\n# Two\n\n<Dg draw :boxes="[]" />\n')
write('slides/pages/c/01.md', '---\nlayout: figure\n---\n\n# Three\n\n<Dg label="draw" />\n\n```c {1|2}\nx\n```\n')
write('slides/components/Own.vue', '<script setup>\n// like <Dg>\n</script>\n<template><Frame /></template>')
write('slides/components/Frame.vue', '<template><p /></template>')
write('slides/components/Dg.vue', '<template><svg /></template>')
write('slides/b.md', '---\nlayout: cover\n---\n\n# b\n\n---\nsrc: ./pages/b/01.md\n---\n\n---\nsrc: ./pages/b/02.md\n---\n')
write('slides/pages/b/02.md', '---\nlayout: figure\n---\n\n# Anim\n\n<MotionCanvas scene="rr" />\n')
write('slides/components/MotionCanvas.vue', '<template><iframe /></template>')

test('files of a deck', () => {
  for (const [file, deck] of [['slides/a.md', 'a'], ['slides/pages/b/01.md', 'b'], ['OUTLINE-c.md', 'c'], ['NOTES-a.md', 'a'], ['FACTS-b.json', 'b'],
    ['slides/components/Own.vue', 'a'], ['slides/components/Frame.vue', 'a']]) {
    assert.deepEqual(pick([file], root), { decks: [deck], shared: [], ignored: [] }, file)
  }
})

test('shared files', () => {
  for (const file of ['slides/components/Dg.vue', 'slides/components/Gone.vue', 'slides/layouts/figure.vue', 'slides/styles/motion.css', 'slides/utils/hl.js',
    'slides/setup/main.ts', 'slides/slide-top.vue', 'slides/package-lock.json', 'slides/scripts/check-all.sh']) {
    assert.deepEqual(pick([file], root), { decks: [], shared: [file], ignored: [] }, file)
  }
})

test('files without a check, and several files at once', () => {
  assert.deepEqual(pick(['README.md', 'slides/site/index.html', 'slides/c.md', 'slides/a.md', 'NOTES-a.md'], root),
    { decks: ['a', 'c'], shared: [], ignored: ['README.md', 'slides/site/index.html'] })
})

test('a change in motion/ reaches the decks that embed MotionCanvas, and only those', () => {
  for (const file of ['motion/src/scenes/rr.tsx', 'motion/package-lock.json', 'motion/index.html']) {
    assert.deepEqual(pick([file], root), { decks: ['b'], shared: [], ignored: [] }, file)
  }
  assert.deepEqual(pick(['motion/src/a.tsx', 'slides/a.md'], root), { decks: ['a', 'b'], shared: [], ignored: [] })
})

test('mechanisms of a slide', () => {
  const all = mechanisms(root)
  assert.deepEqual([...all.of('a', 'figure', 'One')].sort(), ['Frame', 'Own', 'figure'])
  assert.ok(all.of('b', 'figure', 'Two').has('Dg with draw') && !all.of('b', 'figure', 'Two').has('Dg without draw'))
  assert.ok(all.of('c', 'figure', 'Three').has('Dg without draw') && all.of('c', 'figure', 'Three').has('code highlight'))
  assert.ok(all.needed.has('Dg') && !all.needed.has('Own'), 'a component of several decks is needed, one of a single deck is not')
})

test('the sample of this repository has every mechanism', () => {
  const { missing, deck, outline } = sample(REPO)
  assert.deepEqual(missing, [])
  assert.equal((deck.match(/^layout: /gm) ?? []).length, SAMPLE.length)
  assert.equal((outline.match(/^\| \d+ /gm) ?? []).length, SAMPLE.length)
  for (const m of ['compare', 'definition', 'focus', 'quiz', 'Gantt', 'RevealTable', 'ProcessStage', 'MotionCanvas', 'Dg with draw', 'Dg without draw', 'code highlight']) {
    assert.ok(mechanisms(REPO).needed.has(m), m)
  }
})

test('a sample without a mechanism, or with a slide that is gone, fails', () => {
  assert.ok(sample(REPO, SAMPLE.filter(([, layout]) => layout !== 'quiz')).missing.includes('quiz'))
  assert.throws(() => sample(REPO, [...SAMPLE, ['vm', 'figure', 'No such title']]), /No such title/)
})
