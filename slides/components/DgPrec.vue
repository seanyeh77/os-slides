<script setup>
// Precedence graph of the seven statements S1 to S7 beside its program (the code block in the default slot).
// The whole graph, with the semaphore of every edge, is there from the start in the muted ink, because line 1 of the
// program already names a and b. Step s turns row s dark and draws its incoming edges, the waits of that step, in the
// accent; the line highlight of the code block moves with the same click.
defineProps({ captions: { type: Array, default: () => [] } })
const R = 130, BW = 160, BH = 60, G = 30, TIP = 14
const col = { d: 0, b: 190, a: 420, c: 650 }
const W = col.c + BW, H = 4 * R + BH
const cx = (c) => col[c] + BW / 2
const bot = (r) => r * R + BH
const top = (r) => r * R
const mid = (r) => (bot(r) + top(r + 1)) / 2
const box = [['P1', 'a', 0], ['P2', 'b', 1], ['P3', 'c', 1], ['P4', 'b', 2], ['P5', 'd', 3], ['P6', 'a', 3], ['P7', 'b', 4]]
const down = (x, y) => `M${x} ${y}l-8 ${-TIP}h16z`
const left = (x, y) => `M${x} ${y}l${TIP} -8v16z`
// An edge that bends between row r and r + 1, from column f to x; its name stands over the horizontal part.
const bend = (id, r, f, x) => ({ id, row: r + 1, d: `M${cx(f)} ${bot(r)}V${mid(r)}H${x}V${top(r + 1) - TIP}`, tip: down(x, top(r + 1)), lx: (cx(f) + x) / 2, ly: mid(r) - 10 })
const edges = [
  bend('a', 0, 'a', cx('b')),
  bend('b', 0, 'a', cx('c')),
  { id: 'c', row: 2, d: `M${cx('b')} ${bot(1)}V${top(2) - TIP}`, tip: down(cx('b'), top(2)), lx: cx('b') + 24, ly: mid(1) + 9 },
  { id: 'd', row: 3, d: `M${cx('c')} ${bot(1)}V${top(3) + BH / 2}H${col.a + BW + TIP}`, tip: left(col.a + BW, top(3) + BH / 2), lx: cx('c') + 24, ly: mid(1) + 9 },
  bend('e', 2, 'b', cx('d')),
  bend('f', 2, 'b', cx('a')),
  bend('g', 3, 'd', cx('b') - G),
  bend('h', 3, 'a', cx('b') + G),
]
const state = (row, s) => (row < s - 1 ? 'done' : row === s - 1 ? 'now' : 'later')
</script>

<template>
  <Stepper v-slot="{ s }" :steps="captions.length" :captions="captions" :width="1760">
    <div class="pg">
      <svg :viewBox="`-4 -4 ${W + 8} ${H + 8}`" role="img" aria-label="Precedence graph">
        <g v-for="e in edges" :key="e.id" class="pg-edge" :class="state(e.row, s)">
          <path :d="e.d" class="pg-line" />
          <path :d="e.tip" class="pg-tip" />
          <text :x="e.lx" :y="e.ly" text-anchor="middle" class="pg-name">{{ e.id }}</text>
        </g>
        <g v-for="[name, c, r] in box" :key="name" class="pg-box" :class="state(r, s)">
          <rect :x="col[c]" :y="top(r)" :width="BW" :height="BH" />
          <text :x="cx(c)" :y="top(r) + BH / 2 + 10" text-anchor="middle">{{ name }}</text>
        </g>
      </svg>
      <div class="pg-code"><slot /></div>
    </div>
  </Stepper>
</template>

<style>
.pg { display: grid; grid-template-columns: 860px 1fr; gap: 64px; align-items: center; }
.pg > svg { width: 860px; height: auto; display: block; }
.pg-line { fill: none; stroke: var(--ink-muted); stroke-width: 2; transition: stroke .35s, stroke-width .35s; }
.pg-tip { fill: var(--ink-muted); transition: fill .35s; }
.pg text.pg-name { font-family: var(--tb-mono); font-size: 28px; fill: var(--ink-muted); transition: fill .35s; }
.pg-edge.done .pg-line { stroke: #333333; }
.pg-edge.done .pg-tip { fill: #333333; }
.pg-edge.done text.pg-name { fill: #1a1a1a; }
.pg-edge.now .pg-line { stroke: var(--accent); stroke-width: 4; }
.pg-edge.now .pg-tip { fill: var(--accent); }
.pg-edge.now text.pg-name { fill: var(--accent-text); font-weight: 600; }
.pg-box rect { fill: var(--surface); stroke: var(--ink-muted); stroke-width: 2; transition: fill .35s, stroke .35s; }
.pg-box text { font-size: 28px; font-weight: 600; fill: var(--ink-muted); transition: fill .35s; }
.pg-box:not(.later) rect { fill: #adf0c7; stroke: #1a1a1a; }
.pg-box:not(.later) text { fill: #1a1a1a; }
</style>
