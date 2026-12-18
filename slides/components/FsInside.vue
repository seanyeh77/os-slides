<script setup>
import katex from 'katex'
import ProcessStage from './ProcessStage.vue'

// One dd command followed through the file system layers.
// Terminal output: real run on 2026-12-14, Debian 13, ext4 with 4 KB blocks. filefrag gave physical
// blocks 29663276 to 29663278 for logical blocks 0 to 2; 9000 = 2 x 4096 + 808;
// 29663278 x 8 = 237306224. The other files and the cached blocks are examples.
defineProps({ captions: { type: Array, required: true } })
const HISTORY = [{ cmd: 'ls -igo report.txt', out: '3410789 -rw-rw-r-- 1 12000 Dec 14 16:38 report.txt' }]
const CMD = 'dd if=report.txt bs=100 skip=90 count=1 status=none'
const OUTPUT = 'line 091: data on line 91 of report.txt'
const NAMES = ['Application programs', 'Logical file system', 'File-organization module', 'Basic file system', 'I/O control', 'Devices']
const VALUES = ['report.txt, byte 9000', 'logical block 2', 'physical block 29663278', 'read block 29663278', '8 sectors from 237306224', '4096 bytes']
const PHASES = [5, 5, 6, 2, 2]
const CACHED = [29650112, 29650113, 29658840, 29663276]
const SECTORS = Array.from({ length: 8 }, (_, n) => 237306224 + n)
// The mark is on cell 0 in phase 1, then goes to the next cell in every phase, up to cell last.
const scan = (phase, last) => Math.min(Math.max(phase, 1) - 1, last)
// Every number of the formula is named, the block size included: it is not on the slide otherwise.
// HTML only, read out through aria-label: the checker takes KaTeX's hidden MathML copy for clipped text.
const BLOCK = katex.renderToString(String.raw`9000 = \underbrace{2}_{\text{block}} \times \underbrace{4096}_{\text{block size}} + \underbrace{808}_{\text{offset}}`, { output: 'html' })
</script>

<template>
  <ProcessStage v-slot="{ layer, phase, at }" :captions="captions" :history="HISTORY" :cmd="CMD" :output="OUTPUT" :names="NAMES" :values="VALUES" :phases="PHASES">
    <div class="ps-work" :class="{ 'ps-off': layer !== 1 }">
      <div v-for="(f, n) in ['notes.md', 'report.txt', 'photo.jpg']" :key="f" class="ps-cell" :style="{ left: 0, top: 100 + n * 96 + 'px', width: '400px' }">{{ f }}</div>
      <div class="ps-mark" :class="{ 'ps-off': !at(1, 1) }" :style="{ width: '400px', transform: `translate(0, ${100 + scan(phase, 1) * 96}px)` }" />
      <div class="ps-arrow ps-right" :class="{ 'ps-off': !at(1, 3) }" style="left: 412px; top: 243px; width: 148px" />
      <div class="ps-cell ps-found" :class="{ 'ps-off': !at(1, 3) }" style="left: 572px; top: 196px; width: 420px">inode 3410789</div>
      <div class="ps-note ps-ink fsi-tex" :class="{ 'ps-off': !at(1, 4) }" style="left: 572px; top: 316px" role="img" aria-label="9000 = 2 × 4096 + 808: block 2, block size 4096, offset 808" v-html="BLOCK" />
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 2 }">
      <div v-for="n in 3" :key="n" class="ps-cell" :style="{ left: 140 + n * 200 + 'px', top: '110px', width: '200px' }">{{ n - 1 }}</div>
      <div v-for="n in 3" :key="'p' + n" class="ps-cell fsi-num" :style="{ left: 140 + n * 200 + 'px', top: '330px', width: '200px' }">{{ 29663275 + n }}</div>
      <div class="ps-cell fsi-rest" style="left: 0; top: 330px; width: 340px">...</div><div class="ps-cell fsi-rest" style="left: 940px; top: 330px; width: 340px">...</div>
      <div class="ps-mark" :class="{ 'ps-off': !at(2, 1) }" :style="{ width: '200px', transform: `translate(${340 + scan(phase, 2) * 200}px, 110px)` }" />
      <div class="ps-arrow ps-down" :class="{ 'ps-off': !at(2, 4) }" style="left: 839px; top: 216px; height: 104px" />
      <div class="ps-mark" :class="{ 'ps-off': !at(2, 4) }" style="width: 200px; transform: translate(740px, 330px)" />
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 3 }">
      <div class="ps-note" style="top: 130px">page cache</div>
      <div v-for="(b, n) in CACHED" :key="b" class="ps-cell fsi-num" :style="{ left: n * 300 + 'px', top: '190px', width: '300px' }">{{ b }}</div>
      <div class="ps-mark" :class="{ 'ps-off': !at(3, 1) || at(3, 5) }" :style="{ width: '300px', transform: `translate(${scan(phase, 3) * 300}px, 190px)` }" />
      <div class="ps-note ps-ink" :class="{ 'ps-off': !at(3, 5) }" style="top: 326px">29663278 is not in the cache</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 4 && layer !== 5 }">
      <div class="ps-cell" :class="{ 'ps-off': layer === 5 }" style="left: 0; top: 110px; width: 1240px">block 29663278</div>
      <div v-for="(b, n) in SECTORS" :key="b" class="ps-cell fsi-sector" :class="{ 'ps-off': layer === 4 && !at(4, 1), 'fsi-read': layer === 5 && phase >= 1 }" :style="{ left: n * 155 + 'px', top: '290px', width: '155px', '--wait': n * 45 + 'ms' }">{{ b }}</div>
    </div>
  </ProcessStage>
</template>

<style>
.ps .ps-cell.fsi-num { font-size: 32px; }
.ps .fsi-tex .katex { font-size: 36px; }
.ps .ps-cell.fsi-rest { background: var(--bg); }
.ps .ps-cell.fsi-sector { font-size: 24px; }
.ps:not(.ps-quick) .fsi-sector { transition-delay: var(--wait); } /* one after another */
.ps .ps-cell.fsi-read { background: #6eea9e; }
</style>
