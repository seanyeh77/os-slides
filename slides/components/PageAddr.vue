<script setup>
import ProcessStage from './ProcessStage.vue'

// Two loads followed from the logical address to memory:
//   ./load 0x4a40d0 0x3a40d0   prints the byte at each address
// Terminal output: real run on 2026-12-14, Debian 13 (Linux 6.12.63), x86-64, 4 KB pages, as uid 1000.
// load.c is in NOTES-memory.md. Page table values: /proc/self/pagemap says present for page 0x4a4 and
// not present for 0x3a4; it shows frame number 0 to everybody but root, so the frame is written as f.
defineProps({ captions: { type: Array, required: true } })
const HISTORY = [{ cmd: 'nm load | grep -w data', out: '00000000004a40d0 D data' }]
const CMD = './load 0x4a40d0 0x3a40d0'
const CALLS = [
  { name: 'load 0x4a40d0', layers: 4, input: 'logical address 0x4a40d0', out: ['load 0x4a40d0: A'] },
  { name: 'load 0x3a40d0', layers: 1, input: 'page 0x3a4, offset 0x0d0', out: ['load 0x3a40d0: Segmentation fault'] },
]
const NAMES = ['load', 'Page number and offset', 'Page table', 'Physical address', 'Memory', 'Page table']
const VALUES = ['', 'page 0x4a4, offset 0x0d0', 'frame f, offset 0x0d0', 'f × 0x1000 + 0x0d0', 'A', 'trap to OS']
const PHASES = [5, 5, 4, 4, 3]
const DIGITS = ['4', 'a', '4', '0', 'd', '0']
const ROWS = [['0x3a4', '', '0', ''], ['...', '', '', ''], ['0x4a4', 'f', '1', 'rw-'], ['...', '', '', '']]
const TOP = 160 // first row of the page table
const ROW = 72
// Page table: the mark goes to page, valid bit, access rights and frame of the entry.
// An entry that is not valid stops at the valid bit.
const cell = (layer, phase) => [0, 0, 2, 3, 1][Math.min(phase, layer === 5 ? 2 : 4)] * 240
</script>

<template>
  <ProcessStage v-slot="{ layer, phase }" class="pga" :captions="captions" :history="HISTORY" :cmd="CMD" :calls="CALLS" :names="NAMES" :values="VALUES" :phases="PHASES">
    <div class="ps-work" :class="{ 'ps-off': layer !== 1 }">
      <div v-for="(d, n) in DIGITS" :key="n" class="ps-cell" :style="{ left: n * 120 + 'px', top: '110px', width: '120px' }">{{ d }}</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" :style="{ width: '360px', transform: `translate(${phase < 3 ? 0 : 360}px, 110px)` }" />
      <div class="ps-arrow ps-down" :class="{ 'ps-off': phase < 2 }" style="left: 178px; top: 212px; height: 78px" />
      <div class="ps-cell ps-found" :class="{ 'ps-off': phase < 2 }" style="left: 0; top: 300px; width: 360px">page 0x4a4</div>
      <div class="ps-arrow ps-down" :class="{ 'ps-off': phase < 4 }" style="left: 538px; top: 212px; height: 78px" />
      <div class="ps-cell ps-found" :class="{ 'ps-off': phase < 4 }" style="left: 360px; top: 300px; width: 360px">offset 0x0d0</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 2 && layer !== 5 }">
      <div v-for="(h, n) in ['page', 'frame', 'valid', 'access']" :key="h" class="ps-note pga-mid" :style="{ left: n * 240 + 'px', top: '106px', width: '240px' }">{{ h }}</div>
      <template v-for="(r, n) in ROWS" :key="n">
        <div v-for="(t, k) in r" :key="k" class="ps-cell pga-row" :style="{ left: k * 240 + 'px', top: TOP + n * ROW + 'px', width: '240px' }">{{ t }}</div>
      </template>
      <div class="ps-mark pga-row" :class="{ 'ps-off': phase < 1 }" :style="{ width: '240px', transform: `translate(${cell(layer, phase)}px, ${TOP + (layer === 5 ? 0 : 2) * ROW}px)` }" />
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 3 }">
      <div class="ps-cell" style="left: 0; top: 110px; width: 360px">page 0x4a4</div>
      <div class="ps-cell" style="left: 360px; top: 110px; width: 360px">offset 0x0d0</div>
      <div class="ps-arrow ps-down" :class="{ 'ps-off': phase < 1 }" style="left: 178px; top: 212px; height: 78px" />
      <div class="ps-cell ps-found" :class="{ 'ps-off': phase < 2 }" style="left: 0; top: 300px; width: 360px">frame f</div>
      <div class="ps-arrow ps-down" :class="{ 'ps-off': phase < 3 }" style="left: 538px; top: 212px; height: 78px" />
      <div class="ps-cell" :class="{ 'ps-off': phase < 3 }" style="left: 360px; top: 300px; width: 360px">offset 0x0d0</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 4 }">
      <div v-for="(t, n) in ['...', 'frame f', '...']" :key="n" class="ps-cell" :style="{ left: n * 320 + 'px', top: '110px', width: '320px' }">{{ t }}</div>
      <div class="ps-arrow ps-down" :class="{ 'ps-off': phase < 2 }" style="left: 478px; top: 212px; height: 78px" />
      <div v-for="(t, n) in ['...', 'A', '...']" :key="'b' + n" class="ps-cell pga-data" :class="{ 'ps-off': phase < 2 }" :style="{ left: n * 320 + 'px', top: '300px', width: '320px' }">{{ t }}</div>
      <div class="ps-note pga-mid" :class="{ 'ps-off': phase < 2 }" style="left: 320px; top: 402px; width: 320px">byte 0x0d0</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" :style="{ width: '320px', transform: `translate(320px, ${phase < 3 ? 110 : 300}px)` }" />
    </div>
  </ProcessStage>
</template>

<style>
.pga .ps .pga-mid { text-align: center; }
.pga .ps .pga-row { height: 72px; }
.pga .ps .pga-data { background: #6eea9e; }
</style>
