<script setup>
// A monitor as a container: the stage slot of SyncCode. Processes move between the rows outside the monitor and the rows
// inside it, each in its own column; the shared variable is drawn inside, because only procedures of the monitor reach it.
//   name     the monitor
//   data     { name, at: ['100', ...] }    the shared variable, one value per step
//   cond     name of a condition; adds the row of the processes that wait on it
//   procs    [{ name, place: [0, 2], info: ['', 'deposit(50)'], late: [3] }]   place: 0 outside, 1 entry queue, 2 active,
//            3 waiting on cond; late: steps in which it moves second
//   acts     per step, the processes framed in the accent
import { computed } from 'vue'
const props = defineProps({ s: Number, name: String, data: Object, cond: String, procs: Array, acts: Array })
const W = 740, GAP = 12, INSET = 16, HEAD = 88, LABEL = 210, CARD_H = 68, PAD = 10
// Without a condition there is one row fewer, so the rows are taller.
const ROW = props.cond ? 100 : 136
const top = 2 * (ROW + GAP)
const rows = computed(() => ['Outside', 'Entry queue', 'Active', ...(props.cond ? [`Wait: ${props.cond}`] : [])].map((label, i) => ({
  label, inside: i > 1, y: i < 2 ? i * (ROW + GAP) : top + HEAD + (i - 2) * (ROW + GAP),
})))
const boxH = computed(() => HEAD + (rows.value.length - 2) * (ROW + GAP) - GAP + INSET)
const H = computed(() => top + boxH.value)
const colW = computed(() => (W - LABEL - INSET) / props.procs.length)
const place = (p, i) => ({
  left: LABEL + i * colW.value + 'px', width: colW.value - PAD + 'px', height: CARD_H + 'px', top: (ROW - CARD_H) / 2 + 'px',
  transform: `translateY(${rows.value[p.place[props.s - 1]].y}px)`,
  transitionDelay: p.late?.includes(props.s - 1) ? '.7s, 0s, 0s' : '0s',
})
</script>

<template>
  <div class="mr" :style="{ width: W + 'px', height: H + 'px' }">
    <svg :viewBox="`0 0 ${W} ${H}`" :width="W" :height="H">
      <rect x="1" :y="top + 1" :width="W - 2" :height="boxH - 2" class="mr-box" />
      <text :x="INSET" :y="top + 53" class="mr-text">monitor {{ name }}</text>
      <g v-for="r in rows" :key="r.label">
        <rect :x="r.inside ? INSET : 1" :y="r.y + 1" :width="r.inside ? W - 2 * INSET : W - 2" :height="ROW - 2" class="sc-band" />
        <text :x="INSET * 2" :y="r.y + ROW / 2 + 9" class="mr-text">{{ r.label }}</text>
      </g>
    </svg>
    <div class="mr-data" :style="{ top: top + 14 + 'px', right: INSET + 'px' }">
      <span>{{ data.name }}</span><span class="sc-cell"><TypeText :text="data.at[s - 1]" /></span>
    </div>
    <div v-for="(p, i) in procs" :key="p.name" class="sc-proc" :class="{ now: [].concat(acts[s - 1]).includes(p.name) }" :style="place(p, i)">
      <b>{{ p.name }}</b><span><TypeText :text="p.info[s - 1]" /></span>
    </div>
  </div>
</template>

<style>
.mr { position: relative; }
.mr svg { display: block; }
.mr-box { fill: #aeacac; stroke: #1a1a1a; stroke-width: 2; }
.mr-text { font-size: 24px; font-weight: 600; fill: #1a1a1a; }
.mr-data { position: absolute; display: flex; align-items: center; gap: 16px; font-family: var(--tb-mono); font-size: 30px; font-weight: 600; color: #1a1a1a; }
.mr-data .sc-cell { width: 98px; font-weight: 400; }
</style>
