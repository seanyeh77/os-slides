<script setup>
import { computed } from 'vue'
import { useClicks } from '../utils/clicks.js'
import Stepper from './Stepper.vue'
import { tex } from '../utils/tex.js'

// Speedup against the number of cores (slide 12 of threads), every point computed from Amdahl's Law.
// Steps: 1 axes and S = 0, 2 curve S = 0.25, 3 its limit 1/S, 4 curve S = 0.4 with its limit.
const props = defineProps({ captions: { type: Array, required: true } })
const steps = 4
const clk = useClicks('amdahl:curve')
const step = computed(() => Math.min(clk.value, steps - 1) + 1)

const VW = 1720, X0 = 90, X1 = 1070, Y0 = 560, UY = 98, YMAX = 5, KMAX = 10, NMAX = 2 ** KMAX
const x = n => X0 + Math.log2(n) / KMAX * (X1 - X0)
const y = v => Y0 - v * UY
const VH = Y0 + 84, FX = X1 + 40
const speedup = (s, n) => 1 / (s + (1 - s) / n)
const path = (s, to) => Array.from({ length: 101 }, (_, i) => 2 ** (i / 100 * Math.log2(to)))
  .map((n, i) => `${i ? 'L' : 'M'}${x(n).toFixed(1)} ${y(speedup(s, n)).toFixed(1)}`).join('')
const ticks = Array.from({ length: KMAX + 1 }, (_, k) => 2 ** k)
const curves = [
  { s: 0.25, from: 2, limit: 3, dy: 46, color: 'var(--accent)' },
  { s: 0.4, from: 4, limit: 4, dy: 34, color: '#1a1a1a' },
].map(c => ({
  ...c, d: path(c.s, NMAX), top: 1 / c.s,
  last: `$N = ${NMAX}{:}\\ 1/(${c.s} + ${1 - c.s}/${NMAX}) \\approx ${speedup(c.s, NMAX).toFixed(2)}$`,
  lim: `$N \\to \\infty{:}\\ 1/S = 1/${c.s} = ${1 / c.s}$`,
}))
</script>

<template>
  <Stepper :steps="steps" :captions="captions" :width="VW">
    <svg :viewBox="`-4 -4 ${VW + 8} ${VH + 8}`" :width="VW" role="img" aria-label="Speedup against the number of cores">
      <text x="0" y="20" class="ac-mut">Speedup</text>
      <g v-for="v in YMAX" :key="v">
        <line :x1="X0" :x2="X1" :y1="y(v)" :y2="y(v)" class="ac-grid" />
        <text :x="X0 - 16" :y="y(v) + 9" text-anchor="end" class="ac-mut">{{ v }}</text>
      </g>
      <line :x1="X0" :x2="X1" :y1="Y0" :y2="Y0" class="ac-axis" />
      <text v-for="n in ticks" :key="'n' + n" :x="x(n)" :y="Y0 + 34" text-anchor="middle" class="ac-mut">{{ n }}</text>
      <text :x="(X0 + X1) / 2" :y="Y0 + 74" text-anchor="middle" class="ac-mut">Number of cores N</text>
      <path :d="path(0, YMAX)" class="ac-line" stroke="#aeacac" />
      <text :x="x(YMAX) + 18" :y="y(YMAX) + 32" class="ac-b">S = 0</text>
      <g v-for="c in curves" :key="c.s">
        <line :x1="X0" :x2="X1 + 24" :y1="y(c.top)" :y2="y(c.top)" class="ac-lim ac-f" :class="{ 'ac-off': step < c.limit }" :stroke="c.color" />
        <path :d="c.d" pathLength="1" class="ac-line ac-draw" :class="{ 'ac-hid': step < c.from }" :stroke="c.color" />
        <foreignObject :x="FX" :y="y(c.top) - 54" :width="VW - FX" height="54" class="ac-f" :class="{ 'ac-off': step < c.limit }">
          <div class="ac-tex" :style="{ color: c.color === '#1a1a1a' ? c.color : 'var(--accent-text)' }" v-html="tex(c.lim)" />
        </foreignObject>
        <foreignObject v-if="c.from < c.limit" :x="FX" :y="y(c.top) + 2" :width="VW - FX" height="54" class="ac-f" :class="{ 'ac-off': step < c.from }">
          <div class="ac-tex" v-html="tex(c.last)" />
        </foreignObject>
        <text :x="x(64)" :y="y(speedup(c.s, 64)) + c.dy" text-anchor="middle" class="ac-b ac-f" :class="{ 'ac-off': step < c.from }">S = {{ c.s }}</text>
      </g>
      <foreignObject :x="FX" :y="y(1) - 20" :width="VW - FX" height="110">
        <div class="ac-tex ac-gen" v-html="tex('$\\text{speedup} \\le \\dfrac{1}{S + \\frac{1-S}{N}}$')" />
      </foreignObject>
    </svg>
  </Stepper>
</template>

<style scoped>
.ac-f { transition: opacity .4s; }
.ac-off { opacity: 0; }
.ac-grid { stroke: var(--line); stroke-width: 1.5; }
.ac-axis { stroke: #333333; stroke-width: 2; }
.ac-line { fill: none; stroke-width: 5; }
.ac-lim { stroke-width: 3; stroke-dasharray: 12 8; }
.ac-draw { stroke-dasharray: 1; stroke-dashoffset: 0; transition: stroke-dashoffset 1.2s cubic-bezier(.2, .7, .2, 1), opacity .1s; }
.ac-hid { stroke-dashoffset: 1; opacity: 0; }
.ac-mut { fill: var(--ink-muted); }
.ac-b { font-weight: 600; font-size: 28px; }
.ac-tex { font-size: 28px; height: 54px; display: flex; align-items: center; white-space: nowrap; }
.ac-tex.ac-gen { height: 110px; font-size: 32px; }
</style>
