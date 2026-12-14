<script setup>
import ProcessStage from './ProcessStage.vue'

// One lookup through an index file, then one direct read of the data file.
// Terminal output: real run of lookup.c on 2026-12-14, Debian 13 (Linux 6.12.63), as uid 1000.
// people.idx holds these 7 entries of 12 bytes, sorted by name; people.dat has 100 blocks of 4096
// bytes; 95 x 4096 = 389120. The people are made up. The program does a binary search: Baker, then
// Smith. Source and checks are in NOTES-fs-interface.md.
defineProps({ captions: { type: Array, required: true } })
const HISTORY = [{ cmd: 'ls -go people.dat people.idx', out: '-rw-rw-r-- 1 409600 Dec 14 20:27 people.dat\n-rw-rw-r-- 1     84 Dec 14 20:27 people.idx' }]
const CMD = './lookup Smith Jones'
const OUTPUT = 'people.idx: 84 bytes read from byte 0\npeople.dat: 4096 bytes read from byte 389120\nSmith, John, 45\nJones: not in people.idx'
const NAMES = ['lookup', 'Index file', 'Relative file']
const VALUES = ['Smith', 'block 95', 'Smith, John, 45']
const PHASES = [4, 4]
const INDEX = [['Adams', 12], ['Arthur', 27], ['Asher', 31], ['Baker', 40], ['Davis', 58], ['Smith', 95], ['Wilson', 97]]
const BLOCKS = ['0', '1', '...', '94', '95', '96', '...', '99']
</script>

<template>
  <ProcessStage v-slot="{ layer, phase }" class="ixl" :captions="captions" :history="HISTORY" :cmd="CMD" :output="OUTPUT" :names="NAMES" :values="VALUES" :phases="PHASES">
    <div class="ps-work" :class="{ 'ps-off': layer !== 1 }">
      <div class="ps-note" style="top: 138px">name</div>
      <div class="ps-note" style="top: 234px">block</div>
      <template v-for="([name, block], n) in INDEX" :key="name">
        <div class="ps-cell ixl-name" :style="{ left: 118 + n * 166 + 'px', top: '114px', width: '166px' }">{{ name }}</div>
        <div class="ps-cell" :style="{ left: 118 + n * 166 + 'px', top: '210px', width: '166px' }">{{ block }}</div>
      </template>
      <div class="ps-mark ixl-entry" :class="{ 'ps-off': phase < 1 }" :style="{ width: '166px', transform: `translate(${118 + (phase < 3 ? 3 : 5) * 166}px, 114px)` }" />
      <div class="ps-note ps-ink" :class="{ 'ps-off': phase < 2 }" style="left: 118px; top: 346px">Baker comes before Smith, search the right half</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 2 }">
      <div class="ps-note ps-ink" :class="{ 'ps-off': phase < 1 }" style="top: 118px">95 × 4096 = byte 389120</div>
      <div v-for="(b, n) in BLOCKS" :key="n" class="ps-cell" :class="{ 'ixl-rest': b === '...', 'ixl-read': b === '95' && phase >= 3 }" :style="{ left: n * 157 + 'px', top: '230px', width: '157px' }">{{ b }}</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 2 }" style="width: 157px; transform: translate(628px, 230px)" />
    </div>
  </ProcessStage>
</template>

<style>
.ixl .ps .term-body { line-height: 60px; padding: 20px 32px; } /* nine lines */
.ixl .ps .term .caret { height: 38px; }
.ixl .ps .ixl-name { font-size: 36px; }
.ixl .ps .ixl-entry { height: 192px; }
.ixl .ps .ixl-rest { background: var(--bg); }
.ixl .ps .ixl-read { background: #6eea9e; }
</style>
