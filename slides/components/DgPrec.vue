<script setup>
// Precedence graph of the seven statements S1 to S7 (one semaphore per edge).
// Rows are R px apart, boxes BW x BH; every line end is derived from these constants.
// steps 5: one row per click, in execution order; every edge appears with the row it points to.
const props = defineProps({ captions: { type: Array, default: () => [] }, steps: { type: Number, default: 1 } })
const show = (s, r) => props.steps === 1 || r < s
const R = 118, BW = 160, BH = 56, G = 30
const col = { a: 570, b: 270, c: 870, d: 70 }
const y = (r) => r * R
const box = [
  ['P1', col.a, y(0)], ['P2', col.b, y(1)], ['P3', col.c, y(1)], ['P4', col.b, y(2)],
  ['P5', col.d, y(3)], ['P6', col.a, y(3)], ['P7', col.b, y(4)],
]
const cx = (x) => x + BW / 2
const bot = (r) => y(r) + BH + 2
const top = (r) => y(r) - 4
const mid = (r) => (y(r) + BH + y(r + 1)) / 2
</script>

<template>
  <Stepper v-slot="{ s }" :steps="steps" :captions="captions" :width="1064">
    <svg :viewBox="`-4 -4 1068 ${y(4) + BH + 8}`" role="img" aria-label="Precedence graph">
      <g v-for="b in box" :key="b[0]" class="f" :class="{ off: !show(s, b[2] / R) }">
        <rect :x="b[1]" :y="b[2]" :width="BW" :height="BH" class="svc" />
        <text :x="cx(b[1])" :y="b[2] + BH / 2 + 9" text-anchor="middle" class="b">{{ b[0] }}</text>
      </g>
      <path :d="`M${cx(col.a)} ${bot(0)}V${mid(0)}H${cx(col.b)}V${top(1)}`" class="ln f" :class="{ off: !show(s, 1) }" marker-end="url(#ah-pg)" />
      <path :d="`M${cx(col.a)} ${mid(0)}H${cx(col.c)}V${top(1)}`" class="ln f" :class="{ off: !show(s, 1) }" marker-end="url(#ah-pg)" />
      <text :x="(cx(col.a) + cx(col.b)) / 2" :y="mid(0) - 10" text-anchor="middle" class="m f" :class="{ off: !show(s, 1) }">a</text>
      <text :x="(cx(col.a) + cx(col.c)) / 2" :y="mid(0) - 10" text-anchor="middle" class="m f" :class="{ off: !show(s, 1) }">b</text>
      <path :d="`M${cx(col.b)} ${bot(1)}V${top(2)}`" class="ln f" :class="{ off: !show(s, 2) }" marker-end="url(#ah-pg)" />
      <text :x="cx(col.b) + 22" :y="mid(1) + 8" class="m f" :class="{ off: !show(s, 2) }">c</text>
      <path :d="`M${cx(col.c)} ${bot(1)}V${y(3) + BH / 2}H${col.a + BW + 4}`" class="ln f" :class="{ off: !show(s, 3) }" marker-end="url(#ah-pg)" />
      <text :x="cx(col.c) + 22" :y="mid(2) + 8" class="m f" :class="{ off: !show(s, 3) }">d</text>
      <path :d="`M${cx(col.b)} ${bot(2)}V${mid(2)}H${cx(col.d)}V${top(3)}`" class="ln f" :class="{ off: !show(s, 3) }" marker-end="url(#ah-pg)" />
      <path :d="`M${cx(col.b)} ${mid(2)}H${cx(col.a)}V${top(3)}`" class="ln f" :class="{ off: !show(s, 3) }" marker-end="url(#ah-pg)" />
      <text :x="(cx(col.b) + cx(col.d)) / 2" :y="mid(2) - 10" text-anchor="middle" class="m f" :class="{ off: !show(s, 3) }">e</text>
      <text :x="(cx(col.b) + cx(col.a)) / 2" :y="mid(2) - 10" text-anchor="middle" class="m f" :class="{ off: !show(s, 3) }">f</text>
      <path :d="`M${cx(col.d)} ${bot(3)}V${mid(3)}H${cx(col.b) - G}V${top(4)}`" class="ln f" :class="{ off: !show(s, 4) }" marker-end="url(#ah-pg)" />
      <path :d="`M${cx(col.a)} ${bot(3)}V${mid(3)}H${cx(col.b) + G}V${top(4)}`" class="ln f" :class="{ off: !show(s, 4) }" marker-end="url(#ah-pg)" />
      <text :x="(cx(col.d) + cx(col.b) - G) / 2" :y="mid(3) - 10" text-anchor="middle" class="m f" :class="{ off: !show(s, 4) }">g</text>
      <text :x="(cx(col.a) + cx(col.b) + G) / 2" :y="mid(3) - 10" text-anchor="middle" class="m f" :class="{ off: !show(s, 4) }">h</text>
      <defs><marker id="ah-pg" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto"><path d="M0 0L10 5L0 10z" fill="#333333" /></marker></defs>
    </svg>
  </Stepper>
</template>
