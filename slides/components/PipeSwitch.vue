<script setup>
import { computed } from 'vue'
import { useClicks } from '../utils/clicks.js'
import Stepper from './Stepper.vue'

// What sits in a 4-stage pipeline when thread T0's load misses the cache, and one cycle later:
// coarse-grained (one thread in the pipeline) above, fine-grained (both threads, interleaved) below.
// Each cell: [text, kind], kind T0 | T1 | flush | empty, and miss: true outlines it in the accent color.
// Step 1 the coarse pipeline at the miss, step 2 its flush and the cycle after, step 3 the fine pipeline.
const props = defineProps({ captions: { type: Array, required: true } })
const clk = useClicks('pipe:' + props.captions.join('|'))
const s = computed(() => Math.min(clk.value, 2) + 1)

const STAGES = ['Fetch', 'Decode', 'Execute', 'Memory']
// PC: the program counter the Fetch stage reads this cycle, drawn left of Fetch with an arrow into it.
const LW = 200, PCX = LW + 24, PCW = 96, X0 = PCX + PCW + 40, BW = 230, BH = 80, G = 20, RG = 18, SG = 56, HEAD = 34
const x = (i) => X0 + i * (BW + G)
const GRID_R = x(3) + BW
// Rows: label, cells, first step it shows, and for the coarse row at the miss the step it turns gray.
const rows = [
  { label: 'Coarse', pc: 'T0', cells: [['T0 i4', 'T0', 2], ['T0 i3', 'T0', 2], ['T0 i2', 'T0', 2], ['T0 load', 'T0', 0, true]], from: 1 },
  { label: 'next cycle', pc: 'T1', cells: [['T1 i1', 'T1'], ['', 'empty'], ['', 'empty'], ['', 'empty']], from: 2, sub: true },
  { label: 'Fine', pc: 'T1', cells: [['T1 i3', 'T1'], ['T0 i2', 'flush'], ['T1 i2', 'T1'], ['T0 load', 'T0', 0, true]], from: 3, gap: true },
  { label: 'next cycle', pc: 'T1', cells: [['T1 i4', 'T1'], ['T1 i3', 'T1'], ['', 'empty'], ['T1 i2', 'T1']], from: 3, sub: true },
]
let yy = HEAD
const ys = rows.map((r, i) => { if (i) yy += BH + (r.gap ? SG : RG); return yy })
const VH = yy + BH
const FILL = { T0: '#6eea9e', T1: '#adf0c7', flush: '#aeacac', empty: '#ffffff' }
// A coarse cell given a step number turns gray (flushed) from that step on.
const kindAt = (c) => (c[2] && s.value >= c[2] ? 'flush' : c[1])
// Legend to the right of the grid
const LX = GRID_R + 56, LB = 44
const legend = [['T0', 'T0', 'thread 0'], ['T1', 'T1', 'thread 1'], ['flush', '', 'flushed'], ['empty', '', 'empty'], ['miss', '', 'cache miss']]
</script>

<template>
  <Stepper :steps="3" :captions="captions" :width="1600">
    <svg :viewBox="`-4 -4 1608 ${VH + 8}`" width="1600" role="img"
      aria-label="Pipeline contents at a cache miss, coarse-grained and fine-grained">
      <defs><marker id="ps-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0 L10 5 L0 10 z" fill="#333333" /></marker></defs>
      <text :x="PCX + PCW / 2" :y="HEAD - 12" text-anchor="middle" class="mut">PC</text>
      <text v-for="(st, i) in STAGES" :key="st" :x="x(i) + BW / 2" :y="HEAD - 12" text-anchor="middle" class="mut">{{ st }}</text>
      <g v-for="(r, k) in rows" :key="k" class="f" :class="{ off: s < r.from }">
        <text :x="LW" :y="ys[k] + BH / 2 + 9" text-anchor="end" :class="r.sub ? 'mut' : 'b'">{{ r.label }}</text>
        <rect :x="PCX" :y="ys[k] + 14" :width="PCW" :height="BH - 28" class="ps-pc" />
        <text :x="PCX + PCW / 2" :y="ys[k] + BH / 2 + 9" text-anchor="middle">{{ r.pc }}</text>
        <line :x1="PCX + PCW" :y1="ys[k] + BH / 2" :x2="X0 - 4" :y2="ys[k] + BH / 2" class="ps-arrow" marker-end="url(#ps-head)" />
        <g v-for="(c, i) in r.cells" :key="i">
          <rect :x="x(i)" :y="ys[k]" :width="BW" :height="BH" class="ps-cell" :style="{ fill: FILL[kindAt(c)] }" />
          <rect v-if="c[3]" :x="x(i) + 3" :y="ys[k] + 3" :width="BW - 6" :height="BH - 6" class="ps-miss" />
          <text :x="x(i) + BW / 2" :y="ys[k] + BH / 2 + 9" text-anchor="middle" class="b">{{ c[0] }}</text>
        </g>
      </g>
      <g v-for="(l, i) in legend" :key="l[2]">
        <rect :x="LX" :y="HEAD + i * (LB + 14)" :width="LB" :height="LB" class="ps-cell"
          :style="{ fill: l[0] === 'miss' ? '#ffffff' : FILL[l[0]] }" />
        <rect v-if="l[0] === 'miss'" :x="LX + 3" :y="HEAD + i * (LB + 14) + 3" :width="LB - 6" :height="LB - 6" class="ps-miss" />
        <text :x="LX + LB + 16" :y="HEAD + i * (LB + 14) + LB / 2 + 9">{{ l[2] }}</text>
      </g>
    </svg>
  </Stepper>
</template>

<style scoped>
.ps-cell { stroke: #1a1a1a; stroke-width: 2; transition: fill .4s; }
.ps-miss { fill: none; stroke: var(--accent); stroke-width: 5; }
.mut { fill: var(--ink-muted); }
.ps-pc { fill: #ffffff; stroke: #1a1a1a; stroke-width: 2; }
.ps-arrow { stroke: #333333; stroke-width: 2; }
</style>
