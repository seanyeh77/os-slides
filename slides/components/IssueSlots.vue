<script setup>
import { computed } from 'vue'
import { useClicks } from '../utils/clicks.js'
import Stepper from './Stepper.vue'
import { tex } from '../utils/tex.js'

// Issue slots of a wide core, one row per slot and one column per cycle (slide 46 of sched):
// fine-grained and SMT on the same core, one group above the other.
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
const LW = 170, X0 = 190, CW = 150, G = 8, CH = 50, RG = 8, HEAD = 30, GT = 44, GG = 40
const x = c => X0 + c * (CW + G)
// Top of each group: its name, then its slot rows
const gy = props.groups.map((g, i) => HEAD + 16 + i * (GT + 2 * (CH + RG) + GG))
const ry = (i, k) => gy[i] + GT + k * (CH + RG)
const CX = x(CYCLES) + 32
const LY = gy[gy.length - 1] + GT + 2 * (CH + RG) + 28
const VH = LY + 40
const FILL = { T0: '#6eea9e', T1: '#adf0c7' }
const legend = [['T0', 'thread 0'], ['T1', 'thread 1'], ['', 'empty slot']]
</script>

<template>
  <Stepper :steps="steps" :captions="captions" :width="1600" sample>
    <svg :viewBox="`-4 -4 1608 ${VH + 8}`" width="1600" role="img" aria-label="Issue slots by cycle">
      <text v-for="c in CYCLES" :key="'c' + c" :x="x(c - 1) + CW / 2" :y="HEAD - 8" text-anchor="middle" class="is-mut">Cycle {{ c }}</text>
      <g v-for="(g, i) in groups" :key="g.name" class="is-f" :class="{ 'is-off': !since(g.from) }">
        <text :x="X0" :y="gy[i] + 28" class="is-b">{{ g.name }}</text>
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
      <g v-for="([k, label], i) in legend" :key="label">
        <rect :x="X0 + i * 260" :y="LY" width="36" height="36" class="is-cell" :style="{ fill: k ? FILL[k] : '#ffffff' }" />
        <text :x="X0 + i * 260 + 50" :y="LY + 27">{{ label }}</text>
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
