<script setup>
// Resource-allocation graphs. kind 'dead': cycle with deadlock (P1, P2, P3; R1 to R3, R4 has no edges and is left out).
// kind 'safe': cycle without deadlock (P1 to P4; R1 and R2 with two instances).
// steps 2: the edges of the cycle named in the caption turn to the accent on the click.
const props = defineProps({ kind: { type: String, default: 'dead' }, captions: Array, steps: { type: Number, default: 1 } })
const dead = [
  ['M100 248V85H326', 1], ['M472 85H630V252', 1], ['M670 252V85H876', 1], ['M1022 85H1200V248', 1],
  ['M1200 352V560H474', 1], ['M330 545H100V354', 1], ['M400 488V420H650V354', 0],
]
const safe = [
  ['M100 248V85H326', 1], ['M472 85H1146', 0], ['M440 142V200H650V248', 1], ['M650 352V410H440V456', 1],
  ['M330 515H100V354', 1], ['M472 515H1146', 0],
]
const dots = (cx, cy, n) => Array.from({ length: n }, (_, i) => [cx + (i - (n - 1) / 2) * 34, cy])
</script>

<template>
  <Stepper v-slot="{ s }" :steps="steps" :captions="captions" :width="1308">
    <svg v-if="kind === 'dead'" viewBox="-4 -4 1312 616" role="img" aria-label="Resource-allocation graph with a deadlock">
      <g v-for="p in [['P1', 100, 300], ['P2', 650, 300], ['P3', 1200, 300]]" :key="p[0]">
        <circle :cx="p[1]" :cy="p[2]" r="50" class="svc" />
        <text :x="p[1]" :y="p[2] + 9" text-anchor="middle" class="b">{{ p[0] }}</text>
      </g>
      <g v-for="r in [['R1', 330, 30, 1], ['R3', 880, 30, 1], ['R2', 330, 490, 2]]" :key="r[0]">
        <rect :x="r[1]" :y="r[2]" width="140" height="110" class="node" />
        <text :x="r[1] + 70" :y="r[2] + 40" text-anchor="middle" class="b">{{ r[0] }}</text>
        <circle v-for="(d, i) in dots(r[1] + 70, r[2] + 78, r[3])" :key="i" :cx="d[0]" :cy="d[1]" r="9" fill="#1a1a1a" />
      </g>
      <path v-for="(e, i) in dead" :key="i" :d="e[0]" class="ln" :class="{ hl: s >= 2 && e[1] }" :marker-end="`url(#${s >= 2 && e[1] ? 'ah-rgh' : 'ah-rg'})`" />
      <defs><marker id="ah-rg" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto"><path d="M0 0L10 5L0 10z" fill="#333333" /></marker><marker id="ah-rgh" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="20" markerHeight="20" orient="auto"><path d="M0 0L10 5L0 10z" style="fill: var(--accent)" /></marker></defs>
    </svg>
    <svg v-else viewBox="-4 -4 1312 616" role="img" aria-label="Resource-allocation graph with a cycle but no deadlock">
      <g v-for="p in [['P1', 100, 300], ['P3', 650, 300], ['P2', 1200, 85], ['P4', 1200, 515]]" :key="p[0]">
        <circle :cx="p[1]" :cy="p[2]" r="50" class="svc" />
        <text :x="p[1]" :y="p[2] + 9" text-anchor="middle" class="b">{{ p[0] }}</text>
      </g>
      <g v-for="r in [['R1', 330, 30, 2], ['R2', 330, 460, 2]]" :key="r[0]">
        <rect :x="r[1]" :y="r[2]" width="140" height="110" class="node" />
        <text :x="r[1] + 70" :y="r[2] + 40" text-anchor="middle" class="b">{{ r[0] }}</text>
        <circle v-for="(d, i) in dots(r[1] + 70, r[2] + 78, r[3])" :key="i" :cx="d[0]" :cy="d[1]" r="9" fill="#1a1a1a" />
      </g>
      <path v-for="(e, i) in safe" :key="i" :d="e[0]" class="ln" :class="{ hl: s >= 2 && e[1] }" :marker-end="`url(#${s >= 2 && e[1] ? 'ah-rg2h' : 'ah-rg2'})`" />
      <defs><marker id="ah-rg2" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto"><path d="M0 0L10 5L0 10z" fill="#333333" /></marker><marker id="ah-rg2h" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="20" markerHeight="20" orient="auto"><path d="M0 0L10 5L0 10z" style="fill: var(--accent)" /></marker></defs>
    </svg>
  </Stepper>
</template>
