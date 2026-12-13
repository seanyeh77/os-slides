<script setup>
import { useClicks } from '../utils/clicks.js'

// Rows reveal their values one per click; the first `keep` columns stay visible from the start.
// start: clicks already used before this table. hl: highlight the row revealed last.
const props = defineProps({
  head: { type: Array, required: true },
  rows: { type: Array, required: true },
  start: { type: Number, default: 0 },
  hl: { type: Boolean, default: true },
  keep: { type: Number, default: 1 },
  num: { type: Array, default: () => [] },
})
const clk = useClicks('rt:' + props.head.join('|') + props.rows.length)
const shown = (i) => i < clk.value - props.start
const cur = (i) => props.hl && i === clk.value - props.start - 1
</script>

<template>
  <table class="rt">
    <thead>
      <tr><th v-for="(h, i) in head" :key="i" :class="{ num: num.includes(i) }" v-html="h" /></tr>
    </thead>
    <tbody>
      <tr v-for="(r, i) in rows" :key="i" :class="{ cur: cur(i) }">
        <td v-for="(c, j) in r" :key="j" :class="{ hide: j >= keep && !shown(i), num: num.includes(j) }" v-html="c" />
      </tr>
    </tbody>
  </table>
</template>
