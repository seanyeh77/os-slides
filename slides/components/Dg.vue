<script setup>
import { computed } from 'vue'
import { useClicks } from '../utils/clicks.js'
import Stepper from './Stepper.vue'

// Data-driven step diagram in the Miro palette. Coordinates are SVG user units (1:1 px).
// boxes:  { x, y, w, h, c: node|svc|outer|bar|plain, t: 'line1\nline2', from, hl: [steps], m, b, size, at: 'top' }
// lines:  { p: [[x,y],...], from, hl: [steps], arrow: 'end'|'both'|'none', dash }
// labels: { x, y, t, from, a: start|middle|end, m, b, mut, hl: [steps], size }
// from: first step the element appears (default 1). hl: steps where it is drawn in the accent.
const props = defineProps({
  w: { type: Number, required: true },
  h: { type: Number, required: true },
  steps: { type: Number, default: 1 },
  captions: { type: Array, default: () => [] },
  boxes: { type: Array, default: () => [] },
  lines: { type: Array, default: () => [] },
  labels: { type: Array, default: () => [] },
  label: { type: String, default: 'Diagram' },
  gloss: { type: String, default: '' },
})
const clk = useClicks('dg:' + props.label)
const s = computed(() => Math.min(clk.value, props.steps - 1) + 1)
const on = (e) => s.value >= (e.from ?? 1) && (e.until === undefined || s.value <= e.until)
const hot = (e) => (e.hl ?? []).includes(s.value)
// t may be a string or { step: text } picking the latest step not after the current one
const pick = (t) => {
  if (t && typeof t === 'object') {
    const k = Object.keys(t).map(Number).filter((n) => n <= s.value).sort((a, b) => b - a)[0]
    return t[k ?? Math.min(...Object.keys(t).map(Number))]
  }
  return t
}
const rows = (t) => String(pick(t) ?? '').split('\n')
const size = (e) => e.size ?? 24
const textY = (b, i, n) => {
  const lh = size(b) * 1.3
  if (b.at === 'top') return b.y + 14 + size(b) * 0.85 + i * lh
  return b.y + b.h / 2 - ((n - 1) * lh) / 2 + i * lh + size(b) * 0.35
}
const path = (p) => p.map((q, i) => (i ? 'L' : 'M') + q[0] + ' ' + q[1]).join(' ')
const uid = Math.random().toString(36).slice(2, 8)
</script>

<template>
  <Stepper :steps="steps" :captions="captions" :width="w" :gloss="gloss">
    <svg class="dg" :viewBox="`-6 -6 ${w + 12} ${h + 12}`" :style="{ width: w + 'px' }" role="img" :aria-label="label">
      <defs>
        <marker :id="'a' + uid" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="#333333" />
        </marker>
        <marker :id="'h' + uid" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="20" markerHeight="20" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" style="fill: var(--accent)" />
        </marker>
      </defs>
      <g v-for="(b, i) in boxes" :key="'b' + i" class="f" :class="{ off: !on(b) }">
        <rect :x="b.x" :y="b.y" :width="b.w" :height="b.h" :class="[pick(b.c) ?? 'node', { hl: hot(b) }]" />
        <text
          v-for="(r, k) in rows(b.t)"
          :key="k"
          :x="b.at === 'top' ? b.x + 16 : b.x + b.w / 2"
          :y="textY(b, k, rows(b.t).length)"
          :text-anchor="b.at === 'top' ? 'start' : 'middle'"
          :class="{ m: b.m, b: b.b }"
          :style="{ fontSize: size(b) + 'px' }"
        >{{ r }}</text>
      </g>
      <path
        v-for="(l, i) in lines"
        :key="'l' + i"
        :d="path(l.p)"
        class="ln f"
        :class="{ off: !on(l), hl: hot(l) }"
        :stroke-dasharray="l.dash ? '10 8' : null"
        :marker-end="l.arrow === 'none' ? null : `url(#${hot(l) ? 'h' : 'a'}${uid})`"
        :marker-start="l.arrow === 'both' ? `url(#${hot(l) ? 'h' : 'a'}${uid})` : null"
      />
      <text
        v-for="(t, i) in labels"
        :key="'t' + i"
        :x="t.x"
        :y="t.y"
        :text-anchor="t.a ?? 'middle'"
        class="f"
        :class="{ off: !on(t), m: t.m, b: t.b, mut: t.mut, acc: hot(t) }"
        :style="{ fontSize: size(t) + 'px' }"
      >{{ pick(t.t) }}</text>
    </svg>
  </Stepper>
</template>

<style>
.sd svg text { white-space: pre; }
.sd svg text.mut { fill: var(--ink-muted); }
.sd svg text.acc { fill: var(--accent-text); font-weight: 600; }
.sd svg rect.hl { stroke: var(--accent); stroke-width: 5px; }
.sd svg path.ln.hl { stroke: var(--accent); stroke-width: 4px; }
</style>
