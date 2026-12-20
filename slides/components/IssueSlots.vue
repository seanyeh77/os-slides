<script setup>
import { computed } from 'vue'
import { useClicks } from '../utils/clicks.js'
import Stepper from './Stepper.vue'
import { tex } from '../utils/tex.js'

// Issue slots of a wide core, one row per slot and one column per cycle (slide 46 of sched):
// fine-grained and SMT on the same core, one group above the other. Above its slots each group has a row per
// thread PC: the address of that thread's next instruction (T0 from 0x100, T1 from 0x200, 4 bytes each), filled
// with the thread's color in the cycles a slot holds one of its instructions.
//   groups  [{ name, slots: [[cell of cycle 1, ...], ...] (cell 'T0 load' or '' for an empty slot),
//              from: step it appears, mark: step its empty slots get the accent frame (optional),
//              count: [label with $...$ math, step it appears] }]
const props = defineProps({
  captions: { type: Array, required: true },
  groups: { type: Array, required: true },
})
const steps = props.captions.length
const clk = useClicks('slots:' + props.captions.join('|'))
const step = computed(() => Math.min(clk.value, steps - 1) + 1)
const since = k => step.value >= k

const CYCLES = props.groups[0].slots[0].length
const LW = 170, X0 = 190, CW = 150, G = 8, CH = 44, RG = 6, HEAD = 30, GT = 36, GG = 24, PCH = 40, PCG = 4, PG = 10
const x = c => X0 + c * (CW + G)
// Top of each group: its name, then its slot rows
const GH = GT + 2 * (PCH + PCG) + PG + 2 * (CH + RG)
const gy = props.groups.map((g, i) => HEAD + 16 + i * (GH + GG))
const py = (i, j) => gy[i] + GT + j * (PCH + PCG)
const ry = (i, k) => gy[i] + GT + 2 * (PCH + PCG) + PG + k * (CH + RG)
const PCS = ['T0', 'T1'], BASE = { T0: 0x100, T1: 0x200 }
// pcs[i][c][t]: [address of t's next instruction at cycle c, whether a slot of cycle c holds one of t's instructions]
const pcs = props.groups.map(g => {
  const done = { T0: 0, T1: 0 }
  return g.slots[0].map((_, c) => Object.fromEntries(PCS.map(t => {
    const n = g.slots.filter(row => row[c].startsWith(t)).length
    const out = ['0x' + (BASE[t] + 4 * done[t]).toString(16).toUpperCase(), n > 0]
    done[t] += n
    return [t, out]
  })))
})
const CX = x(CYCLES) + 32
const VH = gy[gy.length - 1] + GH
const FILL = { T0: '#6eea9e', T1: '#adf0c7' }
</script>

<template>
  <Stepper :steps="steps" :captions="captions" :width="1600" sample>
    <svg :viewBox="`-4 -4 1608 ${VH + 8}`" width="1600" role="img" aria-label="Issue slots by cycle">
      <text v-for="c in CYCLES" :key="'c' + c" :x="x(c - 1) + CW / 2" :y="HEAD - 8" text-anchor="middle" class="is-mut">Cycle {{ c }}</text>
      <g v-for="(g, i) in groups" :key="g.name" class="is-f" :class="{ 'is-off': !since(g.from) }">
        <text :x="X0" :y="gy[i] + 28" class="is-b">{{ g.name }}</text>
        <g v-for="(t, j) in PCS" :key="t">
          <text :x="LW" :y="py(i, j) + PCH / 2 + 9" text-anchor="end" class="is-b">{{ t }} PC</text>
          <g v-for="(p, c) in pcs[i]" :key="c">
            <rect :x="x(c)" :y="py(i, j)" :width="CW" :height="PCH" class="is-cell" :style="{ fill: p[t][1] ? FILL[t] : '#ffffff' }" />
            <text :x="x(c) + CW / 2" :y="py(i, j) + PCH / 2 + 9" text-anchor="middle" :class="p[t][1] ? 'is-b' : 'is-mut'">{{ p[t][0] }}</text>
          </g>
        </g>
        <g v-for="(row, k) in g.slots" :key="k">
          <text :x="LW" :y="ry(i, k) + CH / 2 + 9" text-anchor="end" class="is-mut">Slot {{ k + 1 }}</text>
          <g v-for="(cell, c) in row" :key="c">
            <rect :x="x(c)" :y="ry(i, k)" :width="CW" :height="CH" class="is-cell"
              :style="{ fill: cell ? FILL[cell.split(' ')[0]] : '#ffffff' }" />
            <rect v-if="!cell && g.mark" :x="x(c) + 3" :y="ry(i, k) + 3" :width="CW - 6" :height="CH - 6"
              class="is-mark is-f" :class="{ 'is-off': !since(g.mark) }" />
            <text v-if="cell" :x="x(c) + CW / 2" :y="ry(i, k) + CH / 2 + 9" text-anchor="middle">{{ cell }}</text>
          </g>
        </g>
        <foreignObject :x="CX" :y="ry(i, 0) + CH + RG / 2 - 22" width="400" height="44" class="is-f" :class="{ 'is-off': !since(g.count[1]) }">
          <div class="is-acc" v-html="tex(g.count[0])" />
        </foreignObject>
      </g>
    </svg>
  </Stepper>
</template>

<style scoped>
.is-f { transition: opacity .35s; }
.is-off { opacity: 0; }
.is-cell { stroke: #1a1a1a; stroke-width: 2; }
.is-mark { fill: none; stroke: var(--accent); stroke-width: 5; }
.is-mut { fill: var(--ink-muted); }
.is-b { font-weight: 600; }
.is-acc { color: var(--accent-text); font-size: 30px; line-height: 44px; white-space: nowrap; }
</style>
