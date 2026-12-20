<script setup>
import { computed } from 'vue'
import { useClicks } from '../utils/clicks.js'
import { usePhases } from '../utils/phases.js'
import Stepper from './Stepper.vue'

// Pipeline timing table of a multithreaded core, one instruction per row and one cycle per column
// (slides 44 and 45 of sched): coarse-grained and fine-grained use the same frame.
//   rows  { t: 'T0 load', start: cycle of its Fetch, stages: how many of F D E M W it reaches,
//           from: step it appears, miss: step its Memory cell gets the cache-miss frame,
//           flush: step its cells turn gray }
//         The cells of a new row appear one stage after the other, as the instruction moves on.
//   pc    one entry per cycle from cycle 1: [T0 PC, T1 PC, thread whose PC Fetch reads, step it appears, step it is marked]
//         (both PCs are drawn every cycle; the one Fetch reads is filled with its thread's color)
//   gap   { cycles: [...], from: step, label }: the cycles in which the Memory stage has no output
const props = defineProps({
  captions: { type: Array, required: true },
  rows: { type: Array, required: true },
  pc: { type: Array, required: true },
  gap: { type: Object, required: true },
})
const steps = props.captions.length
const clk = useClicks('pipet:' + props.captions.join('|'))
const step = computed(() => Math.min(clk.value, steps - 1) + 1)
const CELL_MS = 380
const { busy, since } = usePhases(step, (k) => {
  const r = props.rows.find(r => r.from === k)
  return r ? [120, ...Array(r.stages - 1).fill(CELL_MS)] : []
})

const STAGES = ['F', 'D', 'E', 'M', 'W']
const CYCLES = Math.max(...props.rows.map(r => r.start + r.stages - 1))
const LW = 170, X0 = 190, CW = 124, G = 8, CH = 50, RG = 8, HEAD = 30, PCY = 40, PCH = 40, PCG = 6, R0 = 148
const PCS = ['T0', 'T1']
const py = j => PCY + j * (PCH + PCG)
const x = c => X0 + (c - 1) * (CW + G)
const ry = r => R0 + r * (CH + RG)
const MY = ry(props.rows.length) + 12
const VH = MY + CH + 64
const FILL = { T0: '#6eea9e', T1: '#adf0c7', flush: '#aeacac' }
const thread = t => t.split(' ')[0]
const LX = x(CYCLES) + CW + 48, LB = 36
const legend = [['T0', 'thread 0'], ['T1', 'thread 1'], ['flush', 'flushed'], ['miss', 'cache miss']]
const gapL = computed(() => x(Math.min(...props.gap.cycles)))
const gapR = computed(() => x(Math.max(...props.gap.cycles)) + CW)
</script>

<template>
  <Stepper :steps="steps" :captions="captions" :width="1600" sample>
    <svg :viewBox="`-4 -4 1608 ${VH + 8}`" width="1600" role="img" :data-busy="busy ? '' : null"
      aria-label="Pipeline timing table: instructions by cycle">
      <text v-for="c in CYCLES" :key="'c' + c" :x="x(c) + CW / 2" :y="HEAD - 8" text-anchor="middle" class="pt-mut">Cycle {{ c }}</text>
      <text v-for="(t, j) in PCS" :key="'l' + t" :x="LW" :y="py(j) + PCH / 2 + 9" text-anchor="end" class="pt-b">{{ t }} PC</text>
      <g v-for="(p, i) in pc" :key="'p' + i" class="pt-f" :class="{ 'pt-off': !since(p[3]) }">
        <g v-for="(t, j) in PCS" :key="t">
          <rect :x="x(i + 1)" :y="py(j)" :width="CW" :height="PCH" class="pt-pc" :class="{ 'pt-mark': step === p[4] && p[2] === t }"
            :style="{ fill: p[2] === t ? FILL[t] : '#ffffff' }" />
          <text :x="x(i + 1) + CW / 2" :y="py(j) + PCH / 2 + 9" text-anchor="middle" :class="p[2] === t ? 'pt-b' : 'pt-mut'">{{ p[j] }}</text>
        </g>
      </g>
      <g v-for="(r, k) in rows" :key="r.t" class="pt-f" :class="{ 'pt-off': !since(r.from) }">
        <text :x="LW" :y="ry(k) + CH / 2 + 9" text-anchor="end" class="pt-b">{{ r.t }}</text>
        <g v-for="n in r.stages" :key="n" class="pt-f" :class="{ 'pt-off': !since(r.from, n) }">
          <rect :x="x(r.start + n - 1)" :y="ry(k)" :width="CW" :height="CH" class="pt-cell"
            :style="{ fill: FILL[r.flush && since(r.flush) ? 'flush' : thread(r.t)] }" />
          <rect v-if="n === 4 && r.miss" :x="x(r.start + 3) + 3" :y="ry(k) + 3" :width="CW - 6" :height="CH - 6"
            class="pt-miss pt-f" :class="{ 'pt-off': !since(r.miss) }" />
          <text :x="x(r.start + n - 1) + CW / 2" :y="ry(k) + CH / 2 + 9" text-anchor="middle" class="pt-b">{{ STAGES[n - 1] }}</text>
        </g>
      </g>
      <g class="pt-f" :class="{ 'pt-off': !since(gap.from) }">
        <text :x="LW" :y="MY + CH / 2 + 9" text-anchor="end" class="pt-mut">Memory</text>
        <rect v-for="c in gap.cycles" :key="'g' + c" :x="x(c)" :y="MY" :width="CW" :height="CH" class="pt-cell" style="fill: #ffffff" />
        <path :d="`M${gapL} ${MY + CH + 8}V${MY + CH + 22}H${gapR}V${MY + CH + 8}`" class="pt-brace" />
        <text :x="(gapL + gapR) / 2" :y="MY + CH + 54" text-anchor="middle" class="pt-acc">{{ gap.label }}</text>
      </g>
      <g v-for="([k, label], i) in legend" :key="k">
        <rect :x="LX" :y="R0 + i * (LB + 20)" :width="LB" :height="LB" class="pt-cell" :style="{ fill: k === 'miss' ? '#ffffff' : FILL[k] }" />
        <rect v-if="k === 'miss'" :x="LX + 3" :y="R0 + i * (LB + 20) + 3" :width="LB - 6" :height="LB - 6" class="pt-miss" />
        <text :x="LX + LB + 14" :y="R0 + i * (LB + 20) + LB / 2 + 9">{{ label }}</text>
      </g>
    </svg>
  </Stepper>
</template>

<style scoped>
.pt-f { transition: opacity .35s; }
.pt-off { opacity: 0; }
.pt-cell { stroke: #1a1a1a; stroke-width: 2; transition: fill .4s; }
.pt-pc { stroke: #1a1a1a; stroke-width: 2; transition: stroke .35s, stroke-width .35s; }
.pt-pc.pt-mark { stroke: var(--accent); stroke-width: 4; }
.pt-miss { fill: none; stroke: var(--accent); stroke-width: 5; }
.pt-brace { fill: none; stroke: var(--accent); stroke-width: 3; }
.pt-mut { fill: var(--ink-muted); }
.pt-b { font-weight: 600; }
.pt-acc { fill: var(--accent-text); font-weight: 600; }
</style>
