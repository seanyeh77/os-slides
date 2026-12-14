<script setup>
import ProcessStage from './ProcessStage.vue'

// Two loads checked against base 300040 and limit 120900:
//   ./load 300040 420940   prints the byte at each address
// Terminal output: real run on 2026-12-14, Debian 13 (Linux 6.12.63), Intel i5-13500H, as uid 1000.
// load.c is in NOTES-intro.md: a 32-bit program that reads through an x86 segment with this base and
// limit (set with modify_ldt). Paging allows all these addresses, so the limit alone stops 420940.
// The CPU compares address - base with the limit; the slide shows the textbook's two comparisons.
defineProps({ captions: { type: Array, required: true } })
const HISTORY = [{ cmd: 'grep define load.c', out: '#define BASE 300040\n#define LIMIT 120900' }]
const CMD = './load 300040 420940'
const CALLS = [
  { name: 'load 300040', layers: 3, input: 'address 300040', out: ['load 300040: A'] },
  { name: 'load 420940', layers: 1, input: 'address 420940', out: ['load 420940: Segmentation fault'] },
]
const NAMES = ['load', 'Base register', 'Limit register', 'Memory', 'Limit register']
const VALUES = ['', '300040 >= base', 'legal address 300040', 'A', 'trap to OS']
const PHASES = [3, 4, 3, 4]
</script>

<template>
  <ProcessStage v-slot="{ layer, phase }" class="adc" :captions="captions" :history="HISTORY" :cmd="CMD" :calls="CALLS" :names="NAMES" :values="VALUES" :phases="PHASES">
    <div class="ps-work" :class="{ 'ps-off': layer !== 1 }">
      <div class="ps-note adc-mid" style="left: 0; top: 140px; width: 320px">address</div>
      <div class="ps-cell" style="left: 0; top: 200px; width: 320px">300040</div>
      <div class="ps-note ps-ink adc-mid" :class="{ 'ps-off': phase < 1 }" style="left: 320px; top: 224px; width: 120px">>=</div>
      <div class="ps-note adc-mid" style="left: 440px; top: 140px; width: 320px">base register</div>
      <div class="ps-cell" style="left: 440px; top: 200px; width: 320px">300040</div>
      <div class="ps-arrow ps-right" :class="{ 'ps-off': phase < 2 }" style="left: 772px; top: 247px; width: 108px" />
      <div class="ps-cell ps-found" :class="{ 'ps-off': phase < 2 }" style="left: 892px; top: 200px; width: 200px">yes</div>
    </div>

    <div v-for="(a, n) in ['300040', '420940']" :key="a" class="ps-work" :class="{ 'ps-off': layer !== 2 + n * 2 }">
      <div class="ps-note adc-mid" style="left: 440px; top: 100px; width: 320px">base register</div>
      <div class="ps-cell" style="left: 440px; top: 150px; width: 320px">300040</div>
      <div class="ps-note ps-ink adc-mid" style="left: 760px; top: 174px; width: 120px">+</div>
      <div class="ps-note adc-mid" style="left: 880px; top: 100px; width: 320px">limit register</div>
      <div class="ps-cell" style="left: 880px; top: 150px; width: 320px">120900</div>
      <div class="ps-note adc-mid" style="left: 0; top: 280px; width: 320px">address</div>
      <div class="ps-cell" style="left: 0; top: 330px; width: 320px">{{ a }}</div>
      <div class="ps-arrow ps-down" :class="{ 'ps-off': phase < 1 }" style="left: 598px; top: 252px; height: 68px" />
      <div class="ps-cell" :class="{ 'ps-off': phase < 1 }" style="left: 440px; top: 330px; width: 320px">420940</div>
      <div class="ps-note ps-ink adc-mid" :class="{ 'ps-off': phase < 2 }" style="left: 320px; top: 354px; width: 120px">&lt;</div>
      <div class="ps-arrow ps-right" :class="{ 'ps-off': phase < 3 }" style="left: 772px; top: 377px; width: 98px" />
      <div class="ps-cell ps-found" :class="{ 'ps-off': phase < 3 }" style="left: 880px; top: 330px; width: 200px">{{ n ? 'no' : 'yes' }}</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 3 }">
      <div class="ps-note" style="left: 320px; top: 140px">300040</div>
      <div class="ps-note adc-end" style="left: 800px; top: 140px; width: 160px">420939</div>
      <div v-for="(t, n) in ['other memory', 'A', '...', 'Z', 'other memory']" :key="n" class="ps-cell" :class="{ 'adc-own': n % 4 }" :style="{ left: [0, 320, 480, 800, 960][n] + 'px', top: '200px', width: [320, 160, 320, 160, 320][n] + 'px' }">{{ t }}</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" style="width: 160px; transform: translate(320px, 200px)" />
      <div class="ps-note adc-mid" :class="{ 'ps-off': phase < 2 }" style="left: 320px; top: 310px; width: 640px">memory of load</div>
    </div>
  </ProcessStage>
</template>

<style>
.adc .ps .adc-mid { text-align: center; }
.adc .ps .adc-end { text-align: right; }
.adc .ps .adc-own { background: #6eea9e; }
</style>
