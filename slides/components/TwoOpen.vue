<script setup>
import ProcessStage from './ProcessStage.vue'
import StageText from './StageText.vue'

// Two processes open the same file; both open-file tables stay in view.
// Terminal output: real run of two.c on 2026-12-14, Debian 13 (Linux 6.12.63), as uid 1000; every
// line is printed by the process that made the call. Source and checks are in NOTES-fs-interface.md.
// The open count is the textbook's field, it is not part of the output.
defineProps({ captions: { type: Array, required: true } })
const HISTORY = [{ cmd: 'cat foo.txt', out: 'one two three four' }]
const CMD = './two foo.txt'
const CALLS = [
  { name: 'P1 open()', layers: 2, input: 'P1: open foo.txt, read', out: ['P1 open("foo.txt") = 3', 'P1 read(3, "one two ", 8) = 8'] },
  { name: 'P2 open()', layers: 2, input: 'P2: open foo.txt, read', out: ['P2 open("foo.txt") = 3'] },
  { name: 'P1 close()', layers: 2, input: 'P1: close fd 3', out: ['P1 close(3) = 0', 'P2 read(3, "one ", 4) = 4'] },
]
const NAMES = ['two', 'System-wide table', 'P1 table', 'System-wide table', 'P2 table', 'P1 table', 'System-wide table']
const VALUES = ['', 'entry of foo.txt', 'fd 3', 'entry of foo.txt', 'fd 3', 'entry of foo.txt', 'open count 1, entry stays']
const PHASES = [3, 4, 3, 4, 4, 3]
// Whether an entry is in its table: the system-wide one, P1's and P2's.
const from = (layer, phase, k, p) => layer > k || (layer === k && phase >= p)
const sys = (l, p) => from(l, p, 1, 2)
const p1 = (l, p) => from(l, p, 2, 2) && !from(l, p, 5, 3)
const p2 = (l, p) => from(l, p, 4, 2)
// Open count of the system-wide entry: 1 after P1's open, 2 after P2's, 1 again after P1's close.
const count = (l, p) => (from(l, p, 3, 2) && !from(l, p, 6, 2) ? 2 : 1)
</script>

<template>
  <ProcessStage v-slot="{ layer, phase, jump }" class="two" :captions="captions" :history="HISTORY" :cmd="CMD" :calls="CALLS" :names="NAMES" :values="VALUES" :phases="PHASES">
    <div class="ps-work" :class="{ 'ps-off': !layer }">
      <div class="ps-note" style="top: 92px">P1 table</div>
      <div class="ps-cell two-row" :class="{ 'two-free': !p1(layer, phase) }" style="left: 0; top: 146px; width: 130px"><StageText :on="layer > 0" :jump="jump" :text="p1(layer, phase) ? 'fd 3' : ''" /></div>
      <div class="ps-cell two-row" :class="{ 'two-free': !p1(layer, phase) }" style="left: 130px; top: 146px; width: 360px"><StageText :on="layer > 0" :jump="jump" :text="p1(layer, phase) ? 'pointer ' + (layer < 3 ? 0 : 8) : ''" /></div>
      <div class="ps-arrow ps-right" :class="{ 'ps-off': layer < 2 || (layer === 2 && phase < 3) || (layer === 5 && phase >= 2) || layer > 5 }" style="left: 502px; top: 184px; width: 246px" />
      <div class="ps-mark two-row" :class="{ 'ps-off': (layer !== 2 && layer !== 5) || phase < 1 }" style="width: 490px; transform: translate(0, 146px)" />

      <div class="ps-note" style="top: 260px">P2 table</div>
      <div class="ps-cell two-row" :class="{ 'two-free': !p2(layer, phase) }" style="left: 0; top: 314px; width: 130px"><StageText :on="layer > 0" :jump="jump" :text="p2(layer, phase) ? 'fd 3' : ''" /></div>
      <div class="ps-cell two-row" :class="{ 'two-free': !p2(layer, phase) }" style="left: 130px; top: 314px; width: 360px"><StageText :on="layer > 0" :jump="jump" :text="p2(layer, phase) ? 'pointer 0' : ''" /></div>
      <div class="ps-arrow ps-right" :class="{ 'ps-off': layer < 4 || (layer === 4 && phase < 3) }" style="left: 502px; top: 352px; width: 246px" />
      <div class="ps-mark two-row" :class="{ 'ps-off': layer !== 4 || phase < 1 }" style="width: 490px; transform: translate(0, 314px)" />

      <div class="ps-note" style="left: 760px; top: 92px">System-wide table</div>
      <template v-for="(t, n) in ['foo.txt', '', 'disk location']" :key="n">
        <div class="ps-cell two-row" :class="{ 'two-free': !sys(layer, phase) }" :style="{ left: '760px', top: 146 + n * 84 + 'px', width: '500px' }"><StageText :on="layer > 0" :jump="jump" :text="!sys(layer, phase) ? '' : n === 1 ? 'open count ' + count(layer, phase) : t" /></div>
      </template>
      <div class="ps-mark two-entry" :class="{ 'ps-off': layer !== 1 || phase < 1 }" style="width: 500px; transform: translate(760px, 146px)" />
      <div class="ps-mark two-row" :class="{ 'ps-off': (layer !== 3 && layer !== 6) || phase < 1 }" style="width: 500px; transform: translate(760px, 230px)" />
    </div>
  </ProcessStage>
</template>

<style>
.two .ps .term-body { line-height: 59px; padding: 16px 24px; } /* nine lines */
.two .ps .term .caret { height: 38px; }
.two .ps .two-row { height: 84px; }
.two .ps .two-entry { height: 252px; }
.two .ps .two-free { background: var(--bg); }
</style>
