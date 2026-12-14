<script setup>
import { computed } from 'vue'

// Resource-allocation graphs. A request edge ends on the box of the resource, an assignment edge
// starts at the dot of the instance that is held.
// kind 'dead' (4 steps): who waits for whom, one process per step, until the cycle is closed.
// kind 'safe' (4 steps): the cycle; P4 ends and releases R2; P3 gets that instance and the cycle is gone.
const props = defineProps({ kind: { type: String, default: 'dead' }, captions: Array })
const R = 50, BW = 140, BH = 110, DOT = 78, GAP = 60 // circle; box, its row of dots and their distance
const dead = {
  p: [['P1', 100, 320], ['P2', 650, 320], ['P3', 1200, 320]],
  r: [['R1', 330, 30, 1], ['R3', 880, 30, 1], ['R2', 330, 490, 2]],
  // path, then step and place in which the accent follows it
  e: [
    [[[100, 268], [100, 108], [326, 108]], 2, 0], [[[409, 108], [630, 108], [630, 272]], 2, 1],
    [[[670, 268], [670, 108], [876, 108]], 3, 0], [[[959, 108], [1200, 108], [1200, 266]], 3, 1],
    [[[1200, 372], [1200, 568], [474, 568]], 4, 0], [[[361, 568], [100, 568], [100, 374]], 4, 1],
    [[[430, 559], [430, 430], [650, 430], [650, 374]], 4, 2],
  ],
}
const safe = {
  p: [['P1', 100, 323], ['P3', 650, 323], ['P2', 1200, 108], ['P4', 1200, 538, 2]],
  r: [['R1', 330, 30, 2], ['R2', 330, 460, 2]],
  e: [
    [[[100, 271], [100, 108], [326, 108]], 2, 0], [[[370, 117], [370, 200], [650, 200], [650, 269]], 2, 1],
    [[[650, 375], [650, 410], [400, 410], [400, 456]], 2, 2, 3], [[[361, 538], [100, 538], [100, 377]], 2, 3],
    [[[439, 108], [1146, 108]]],
    [[[439, 538], [1146, 538]], 0, 0, 2],
  ],
}
const g = computed(() => (props.kind === 'dead' ? dead : safe))
// The graph itself, and over it the accent that follows the edges of the cycle one after another.
const lines = computed(() => [
  ...g.value.e.map(([p, , , until]) => ({ p, until })),
  ...g.value.e.filter((e) => e[1]).map(([p, from, seq]) => ({ p, from, seq, hl: [2, 3, 4], until: props.kind === 'dead' ? undefined : 3 })),
  ...(props.kind === 'dead' ? [] : [{ p: [[439, 538], [650, 538], [650, 377]], from: 4, seq: 1, hl: [4] }]),
])
const dots = (x, n) => Array.from({ length: n }, (_, i) => x + BW / 2 + (i - (n - 1) / 2) * GAP)
</script>

<template>
  <Dg v-slot="{ s }" draw :w="1304" :h="608" :steps="4" :captions="captions" :lines="lines" :label="kind === 'dead' ? 'Resource-allocation graph with a deadlock' : 'Resource-allocation graph with a cycle but no deadlock'">
    <g v-for="[t, x, y, until] in g.p" :key="t" class="f" :class="{ off: s > until }">
      <circle :cx="x" :cy="y" :r="R" class="svc" />
      <text :x="x" :y="y + 9" text-anchor="middle" class="b">{{ t }}</text>
    </g>
    <g v-for="[t, x, y, n] in g.r" :key="t">
      <rect :x="x" :y="y" :width="BW" :height="BH" class="node" />
      <text :x="x + BW / 2" :y="y + 40" text-anchor="middle" class="b">{{ t }}</text>
      <circle v-for="d in dots(x, n)" :key="d" :cx="d" :cy="y + DOT" r="9" style="fill: #1a1a1a" />
    </g>
  </Dg>
</template>
