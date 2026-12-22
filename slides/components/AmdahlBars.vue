<script setup>
import { computed } from 'vue'
import { useClicks } from '../utils/clicks.js'
import Stepper from './Stepper.vue'
import { tex } from '../utils/tex.js'

// Amdahl's Law as bars (slide 11 of threads): one program on 1, 2 and 4 cores, one row per core, length = time.
// The parallel part of the 1-core bar is cut into N pieces that move to the rows of the N cores; the serial
// part keeps its length. The last step shows the general formula.
const props = defineProps({ captions: { type: Array, required: true } })
const S = 0.25, P = 1 - S
const CORES = [1, 2, 4]
const steps = CORES.length + 1
const clk = useClicks('amdahl:bars')
const step = computed(() => Math.min(clk.value, steps - 1) + 1)

const X0 = 230, W = 840, RH = 48, RG = 6, GG = 30, FX = X0 + W + 50, VW = 1720, FH = 48
const groups = []
let top = 0
CORES.forEach((n, i) => {
  const h = n * (RH + RG) - RG
  const t = S + P / n
  groups.push({
    n, i, top, h, piece: P / n,
    lines: n === 1
      ? [`$T_1 = ${S} + ${P} = 1$`]
      : [`$T_${n} = ${S} + ${P}/${n} = ${t}$`,
         `$\\text{speedup} = T_1/T_${n} = 1/${t} ${n === 2 ? '=' : '\\approx'} ${+(1 / t).toFixed(2)}$`],
  })
  top += h + GG
})
const GY = top + 6, VH = GY + 96
const on = g => step.value >= g.i + 1
// Before its step a piece lies where it is cut from: in the 1-core bar at the top.
const at = (g, k) => on(g)
  ? { transform: `translate(${X0 + S * W}px, ${g.top + (k - 1) * (RH + RG)}px)` }
  : { transform: `translate(${X0 + (S + (k - 1) * g.piece) * W}px, 0px)`, opacity: 0 }
</script>

<template>
  <Stepper :steps="steps" :captions="captions" :width="VW">
    <svg :viewBox="`-4 -4 ${VW + 8} ${VH + 8}`" :width="VW" role="img" aria-label="Execution time on 1, 2 and 4 cores">
      <g v-for="g in groups" :key="g.n">
        <g class="am-f" :class="{ 'am-off': !on(g) }">
          <text x="0" :y="g.top + RH / 2 + 10" class="am-b">N = {{ g.n }}</text>
          <template v-for="k in g.n" :key="k">
            <text :x="X0 - 16" :y="g.top + (k - 1) * (RH + RG) + RH / 2 + 9" text-anchor="end" class="am-mut">Core {{ k }}</text>
            <g v-if="k > 1">
              <rect :x="X0" :y="g.top + (k - 1) * (RH + RG)" :width="S * W" :height="RH" class="am-idle" />
              <text :x="X0 + S * W / 2" :y="g.top + (k - 1) * (RH + RG) + RH / 2 + 9" text-anchor="middle" class="am-mut">idle</text>
            </g>
          </template>
          <rect :x="X0" :y="g.top" :width="S * W" :height="RH" class="am-box" fill="#aeacac" />
          <text :x="X0 + S * W / 2" :y="g.top + RH / 2 + 9" text-anchor="middle">S = {{ S }}</text>
        </g>
        <g v-for="k in g.n" :key="'p' + k" class="am-move" :style="at(g, k)">
          <rect :width="g.piece * W" :height="RH" class="am-box" fill="#6eea9e" />
          <text :x="g.piece * W / 2" :y="RH / 2 + 9" text-anchor="middle">{{ g.n === 1 ? '1 − S = ' : '' }}{{ g.piece }}</text>
        </g>
        <foreignObject :x="FX" :y="g.top + (g.h - g.lines.length * FH) / 2" :width="VW - FX" :height="g.lines.length * FH"
          class="am-f am-late" :class="{ 'am-off': !on(g) }">
          <div v-for="(l, i) in g.lines" :key="i" class="am-tex" :class="{ 'am-acc': i }" v-html="tex(l)" />
        </foreignObject>
      </g>
      <g class="am-f" :class="{ 'am-off': step < steps }">
        <line x1="0" :x2="VW" :y1="GY - 14" :y2="GY - 14" class="am-rule" />
        <foreignObject x="0" :y="GY" :width="VW" height="96">
          <div class="am-gen">
            <span v-html="tex('$T_N \\ge S +\\dfrac{1-S}{N}$')" />
            <span class="am-acc" v-html="tex('$\\text{speedup} = \\dfrac{T_1}{T_N} \\le \\dfrac{1}{S + \\frac{1-S}{N}}$')" />
          </div>
        </foreignObject>
      </g>
    </svg>
  </Stepper>
</template>

<style scoped>
.am-f { transition: opacity .35s; }
.am-late { transition-delay: .5s; }
.am-off { opacity: 0; transition-delay: 0s; }
.am-move { transition: transform .9s cubic-bezier(.2, .7, .2, 1); }
.am-box { stroke: #1a1a1a; stroke-width: 2; }
.am-idle { fill: #ffffff; stroke: var(--line); stroke-width: 2; }
.am-rule { stroke: var(--line); stroke-width: 1.5; }
.am-mut { fill: var(--ink-muted); }
.am-b { font-weight: 600; font-size: 28px; }
.am-tex { font-size: 30px; line-height: 48px; white-space: nowrap; }
.am-gen { display: flex; gap: 120px; justify-content: center; align-items: center; height: 96px; font-size: 32px; white-space: nowrap; }
.am-acc { color: var(--accent-text); }
</style>
