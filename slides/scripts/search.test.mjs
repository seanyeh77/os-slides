// node --test scripts/search.test.mjs: the slide index and the search over it.
import assert from 'node:assert/strict'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { marks, searchSlides } from '../utils/search.js'
import { buildIndex, plainText } from './slide-index.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { entries } = await buildIndex(root)

test('every slide of every deck is indexed with a title', () => {
  assert.ok(entries.length > 500)
  assert.deepEqual(entries.filter(e => !e.title).map(e => `${e.deck} ${e.no}`), [])
})

test('definition slides are found by their term', () => {
  const { results } = searchSlides(entries, 'dispatcher')
  assert.equal(results[0].title, 'Dispatcher')
  assert.equal(results[0].deck, 'sched')
})

test('each slide is found by its own title, on its own page', () => {
  for (const e of entries) {
    const { results } = searchSlides(entries, e.title, Infinity)
    assert.ok(results.some(r => r.deck === e.deck && r.no === e.no), `${e.deck} ${e.no}: ${e.title}`)
  }
})

test('the cover keeps only its subtitle, not the headmatter settings', () => {
  const cover = entries.find(e => e.deck === 'sched' && e.no === 1)
  assert.doesNotMatch(cover.body, /view-transition|16\/9/)
  assert.match(cover.body, /process/)
})

test('title matches rank above text matches, and every word must match', () => {
  const { results } = searchSlides(entries, 'TLB')
  assert.match(results[0].title, /TLB/)
  assert.ok(results.every(r => `${r.title} ${r.chapter} ${r.body}`.toLowerCase().includes('tlb')))
  assert.equal(searchSlides(entries, 'TLB zzzzqq').total, 0)
})

test('a text match carries a snippet around the word', () => {
  const r = searchSlides([{ deck: 'd', deckTitle: 'D', no: 3, title: 'Paging', chapter: '', body: 'x '.repeat(40) + 'translation lookaside buffer' }], 'lookaside').results[0]
  assert.match(r.snippet, /^….*lookaside/)
})

test('plainText drops markup and keeps words in attribute values', () => {
  assert.equal(plainText('<Gantt :captions="[\'CPU 計算\']" /> **粗體** $\\text{waiting}$'), 'CPU 計算 粗體 waiting')
})

test('marks splits out the query words', () => {
  assert.deepEqual(marks('Page Fault 處理', 'fault'), [['Page ', false], ['Fault', true], [' 處理', false]])
})
