<script setup>
import ProcessStage from './ProcessStage.vue'

// Three loads from a file that is mapped but not in memory:
//   ./load data.txt 0x10002010 0x10002010 0x10005010   prints the byte and the page faults of each load
// Terminal output: real run on 2026-12-14, Debian 13 (Linux 6.12.63), ext4, 4 KB pages, as uid 1000.
// load.c is in NOTES-vm.md: it drops data.txt from the page cache and maps its 4 pages at 0x10000000.
// Address ranges: /proc/<pid>/maps of the same program. Linux hides frame numbers, so the frame is f.
defineProps({ captions: { type: Array, required: true } })
const HISTORY = [{ cmd: 'ls -go data.txt', out: '-rw-rw-r-- 1 16384 Dec 14 20:27 data.txt' }]
const CMD = './load data.txt 0x10002010 0x10002010 0x10005010'
const CALLS = [
  { name: 'load 0x10002010', layers: 6, input: 'load 0x10002010', out: ['load 0x10002010: C, page faults: 1 major, 0 minor', 'load 0x10002010: C, page faults: 0 major, 0 minor'] },
  { name: 'load 0x10005010', layers: 1, input: 'page fault at 0x10005010', out: ['load 0x10005010: Segmentation fault'] },
]
const NAMES = ['load', 'Page table', 'Reference check', 'Free frame', 'Backing store', 'Page table update', 'Restart', 'Reference check']
const VALUES = ['', 'page fault at 0x10002010', 'page 2 of data.txt', 'page 2 of data.txt, frame f', 'frame f holds page 2', 'page 0x10002, frame f, valid', 'C', 'invalid reference']
const PHASES = [3, 5, 2, 4, 4, 4, 5]
const PAGES = ['0x10000', '0x10001', '0x10002', '0x10003']
const AREAS = [['0x00401000 to 0x00477fff', 'program', 'r-x'], ['0x10000000 to 0x10003fff', 'data.txt', 'r--'], ['0x7ffcc295c000 to ...', 'stack', 'rw-']]
const TOP = 160 // first row of both tables
const ROW = 72
const at = (n) => TOP + n * ROW + 'px'
</script>

<template>
  <ProcessStage v-slot="{ layer, phase }" class="pgf" :captions="captions" :history="HISTORY" :cmd="CMD" :calls="CALLS" :names="NAMES" :values="VALUES" :phases="PHASES">
    <div class="ps-work" :class="{ 'ps-off': layer !== 1 && layer !== 5 }">
      <div v-for="(h, n) in ['page', 'frame', 'valid']" :key="h" class="ps-note pgf-mid" :style="{ left: n * 300 + 'px', top: '106px', width: '300px' }">{{ h }}</div>
      <template v-for="(p, n) in PAGES" :key="p">
        <div class="ps-cell pgf-row" :style="{ left: 0, top: at(n), width: '300px' }">{{ p }}</div>
        <div class="ps-cell pgf-row" :style="{ left: '300px', top: at(n), width: '300px' }" />
        <div class="ps-cell pgf-row" :style="{ left: '600px', top: at(n), width: '300px' }">{{ n === 2 ? '' : 0 }}</div>
      </template>
      <div class="ps-cell pgf-row pgf-text" :class="{ 'ps-off': layer !== 5 || phase < 2 }" :style="{ left: '300px', top: at(2), width: '300px' }">f</div>
      <div class="ps-cell pgf-row pgf-text" :class="{ 'ps-off': layer === 5 && phase >= 3 }" :style="{ left: '600px', top: at(2), width: '300px' }">0</div>
      <div class="ps-cell pgf-row pgf-text" :class="{ 'ps-off': layer !== 5 || phase < 3 }" :style="{ left: '600px', top: at(2), width: '300px' }">1</div>
      <div class="ps-mark pgf-row" :class="{ 'ps-off': phase < 1 }" :style="{ width: '300px', transform: `translate(${(layer === 5 ? [0, 0, 300, 600, 600] : [0, 0, 600, 600])[phase] ?? 600}px, ${at(2)})` }" />
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 2 && layer !== 7 }">
      <div v-for="(h, n) in ['address range', 'content', 'access']" :key="h" class="ps-note pgf-mid" :style="{ left: [0, 640, 900][n] + 'px', top: '106px', width: [640, 260, 200][n] + 'px' }">{{ h }}</div>
      <template v-for="(a, n) in AREAS" :key="n">
        <div v-for="(t, k) in a" :key="k" class="ps-cell pgf-row" :class="{ 'ps-found': n === 1 && k === 2 && layer === 2 && phase >= 3 }" :style="{ left: [0, 640, 900][k] + 'px', top: at(n), width: [640, 260, 200][k] + 'px' }">{{ t }}</div>
      </template>
      <div class="ps-mark pgf-row" :class="{ 'ps-off': phase < 1 || (layer === 7 && phase > 3) }" :style="{ width: '640px', transform: `translate(0, ${at(Math.min(Math.max(phase, 1) - 1, layer === 7 ? 2 : 1))})` }" />
      <div class="ps-note ps-ink" :class="{ 'ps-off': layer !== 2 || phase < 4 }" style="top: 394px">0x10002 - 0x10000 = page 2</div>
      <div class="ps-note ps-ink" :class="{ 'ps-off': layer !== 7 || phase < 4 }" style="top: 394px">no range contains 0x10005010</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 3 }">
      <div class="ps-note" style="top: 130px">free-frame list</div>
      <div v-for="(t, n) in ['frame f', '...', '...']" :key="n" class="ps-cell" :style="{ left: n * 300 + 'px', top: '190px', width: '300px' }">{{ t }}</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" style="width: 300px; transform: translate(0, 190px)" />
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 4 }">
      <div class="ps-note" style="top: 134px">disk</div>
      <div v-for="n in 4" :key="n" class="ps-cell pgf-data" :style="{ left: n * 260 - 80 + 'px', top: '110px', width: '260px' }">page {{ n - 1 }}</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" style="width: 260px; transform: translate(700px, 110px)" />
      <div class="ps-arrow ps-down" :class="{ 'ps-off': phase < 2 }" style="left: 828px; top: 212px; height: 78px" />
      <div class="ps-note" style="top: 324px">memory</div>
      <div class="ps-cell" :class="phase < 3 ? 'pgf-free' : 'pgf-data'" style="left: 700px; top: 300px; width: 260px" />
      <div class="ps-cell pgf-text" :class="{ 'ps-off': phase < 3 }" style="left: 700px; top: 300px; width: 260px">page 2</div>
      <div class="ps-note" style="left: 984px; top: 324px">frame f</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 6 }">
      <div class="ps-note pgf-mid" style="top: 140px; width: 400px">instruction</div>
      <div class="ps-cell" style="left: 0; top: 200px; width: 400px">load 0x10002010</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" style="width: 400px; transform: translate(0, 200px)" />
      <div class="ps-arrow ps-right" :class="{ 'ps-off': phase < 2 }" style="left: 412px; top: 247px; width: 88px" />
      <div class="ps-note pgf-mid" :class="{ 'ps-off': phase < 2 }" style="left: 512px; top: 140px; width: 360px">page table</div>
      <div class="ps-cell ps-found" :class="{ 'ps-off': phase < 2 }" style="left: 512px; top: 200px; width: 360px">frame f</div>
      <div class="ps-arrow ps-right" :class="{ 'ps-off': phase < 3 }" style="left: 884px; top: 247px; width: 88px" />
      <div class="ps-note pgf-mid" :class="{ 'ps-off': phase < 3 }" style="left: 984px; top: 140px; width: 256px">byte 0x010</div>
      <div class="ps-cell ps-found" :class="{ 'ps-off': phase < 3 }" style="left: 984px; top: 200px; width: 256px">C</div>
    </div>
  </ProcessStage>
</template>

<style>
.pgf .ps .pgf-mid { text-align: center; }
.pgf .ps .pgf-row { height: 72px; }
.pgf .ps .pgf-text { background: none; border-color: transparent; }
.pgf .ps .pgf-data { background: #6eea9e; }
.pgf .ps .pgf-free { background: var(--bg); }
</style>
