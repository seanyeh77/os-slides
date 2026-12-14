<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useClicks } from '../utils/clicks.js'
import Stepper from './Stepper.vue'

// A command waits in the terminal while the slide goes inside the OS, one layer at a time: what the
// layer receives (top), the structure it works on, its result (bottom). The result then moves to
// the top and is what the next layer receives. At the end the terminal is back with the output.
// Terminal output: real run on 2026-12-14, Debian 13, ext4 with 4 KB blocks. filefrag gave physical
// blocks 29663276 to 29663278 for logical blocks 0 to 2; 9000 = 2 x 4096 + 808;
// 29663278 x 8 = 237306224. The other files and the cached blocks are examples.
defineProps({ captions: { type: Array, required: true } })
const NAMES = ['Application programs', 'Logical file system', 'File-organization module', 'Basic file system', 'I/O control', 'Devices']
const VALUES = ['report.txt, byte 9000', 'logical block 2', 'physical block 29663278', 'read block 29663278', '8 sectors from 237306224', '4096 bytes']
const CMD = 'dd if=report.txt bs=100 skip=90 count=1 status=none'
const CACHED = [29650112, 29650113, 29658840, 29663276]
const SECTORS = Array.from({ length: 8 }, (_, n) => 237306224 + n)
// Step: 0 prompt, 1 command typed, 2 to 6 inside layer 1 to 5, 7 output.
const END = 7
// Phases of each layer; its result appears in the last one.
const PHASES = [0, 5, 5, 6, 2, 2]

const clk = useClicks('fsinside')
const step = computed(() => Math.min(clk.value, END))
const layer = computed(() => (step.value >= 2 && step.value < END ? step.value - 1 : 0))
const phase = ref(0)
const typed = ref(0)
const quick = ref(false) // going back: no scanning, one short fade

let run = 0
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
function settle() {
  phase.value = PHASES[layer.value]
  typed.value = step.value > 0 ? CMD.length : 0
}
async function play() {
  const id = ++run
  const pause = async (ms) => { await wait(ms); return id === run }
  if (step.value === 1) {
    for (let n = 0; n <= CMD.length; n++) { typed.value = n; if (!(await pause(15))) return }
    return
  }
  typed.value = CMD.length
  phase.value = 0
  const last = PHASES[layer.value]
  for (let p = 1; p <= last; p++) {
    if (!(await pause(p === 1 ? 1050 : 420))) return
    phase.value = p
  }
}
settle()
watch(step, (now, old) => {
  const forward = now === old + 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches
  quick.value = !forward
  if (forward) play()
  else { run++; settle() }
})
onBeforeUnmount(() => run++)

// A value waits hidden at the bottom, is the result there, moves up as the next input, then fades.
function place(n) {
  if (!layer.value) return n === 0 ? 'in off' : n < step.value ? 'in off' : 'off'
  if (n === layer.value - 1) return 'in'
  if (n === layer.value) return phase.value === PHASES[layer.value] ? 'res' : 'off'
  return n < layer.value ? 'in off' : 'off'
}
const scan = computed(() => Math.max(1, phase.value) - 1)
</script>

<template>
  <Stepper :steps="END + 1" :captions="captions" :width="1760">
    <div class="fsi" :class="{ quick }">
      <div class="term big fsi-term" :class="{ off: layer }">
        <div class="term-bar"><i /><i /><i /></div>
        <pre class="term-body"><div><span class="term-pr">$</span> ls -igo report.txt</div><div>3410789 -rw-rw-r-- 1 12000 Dec 14 16:38 report.txt</div><div><span class="term-pr">$</span> {{ CMD.slice(0, typed) }}<span v-if="typed < CMD.length" class="caret" /></div><div v-if="step === END" class="show">line 091: data on line 91 of report.txt</div><div v-if="step === END" class="show"><span class="term-pr">$</span> <span class="caret" /></div><div v-else-if="typed === CMD.length"><span class="caret" /></div></pre>
      </div>

      <div class="fsi-in" :class="{ off: !layer }">
        <div class="fsi-index"><div v-for="(n, k) in NAMES" :key="n" :class="{ cur: k === layer }">{{ n }}</div></div>
        <div class="fsi-stage">
          <div v-for="(v, n) in VALUES" :key="n" class="value" :class="place(n)">{{ v }}</div>

          <div class="work" :class="{ off: layer !== 1 }">
            <div v-for="(f, n) in ['notes.md', 'report.txt', 'photo.jpg']" :key="f" class="cell" :style="{ left: 0, top: 100 + n * 96 + 'px', width: '400px' }">{{ f }}</div>
            <div class="mark" :class="{ off: phase < 1 }" :style="{ width: '400px', transform: `translate(0, ${100 + Math.min(scan, 1) * 96}px)` }" />
            <div class="arrow right" :class="{ off: phase < 3 }" style="left: 412px; top: 243px; width: 148px" />
            <div class="cell found" :class="{ off: phase < 3 }" style="left: 572px; top: 196px; width: 420px">inode 3410789</div>
            <div class="note ink" :class="{ off: phase < 4 }" style="left: 572px; top: 326px">9000 = 2 × 4096 + 808</div>
          </div>

          <div class="work" :class="{ off: layer !== 2 }">
            <div v-for="n in 3" :key="n" class="cell" :style="{ left: 140 + n * 200 + 'px', top: '110px', width: '200px' }">{{ n - 1 }}</div>
            <div v-for="n in 3" :key="'p' + n" class="cell num" :style="{ left: 140 + n * 200 + 'px', top: '330px', width: '200px' }">{{ 29663275 + n }}</div>
            <div class="cell rest" style="left: 0; top: 330px; width: 340px">...</div><div class="cell rest" style="left: 940px; top: 330px; width: 340px">...</div>
            <div class="mark" :class="{ off: phase < 1 }" :style="{ width: '200px', transform: `translate(${340 + Math.min(scan, 2) * 200}px, 110px)` }" />
            <div class="arrow down" :class="{ off: phase < 4 }" style="left: 839px; top: 216px; height: 104px" />
            <div class="mark" :class="{ off: phase < 4 }" style="width: 200px; transform: translate(740px, 330px)" />
          </div>

          <div class="work" :class="{ off: layer !== 3 }">
            <div class="note" style="top: 130px">page cache</div>
            <div v-for="(b, n) in CACHED" :key="b" class="cell num" :style="{ left: n * 300 + 'px', top: '190px', width: '300px' }">{{ b }}</div>
            <div class="mark" :class="{ off: phase < 1 || phase > 4 }" :style="{ width: '300px', transform: `translate(${Math.min(scan, 3) * 300}px, 190px)` }" />
            <div class="note ink" :class="{ off: phase < 5 }" style="top: 326px">29663278 is not in the cache</div>
          </div>

          <div class="work" :class="{ off: layer !== 4 && layer !== 5 }">
            <div class="cell" :class="{ off: layer === 5 }" style="left: 0; top: 110px; width: 1240px">block 29663278</div>
            <div v-for="(b, n) in SECTORS" :key="b" class="cell sector" :class="{ off: layer === 4 && phase < 1, read: layer === 5 && phase >= 1 }" :style="{ left: n * 155 + 'px', top: '290px', width: '155px', transitionDelay: quick ? '0s' : n * 45 + 'ms' }">{{ b }}</div>
          </div>
        </div>
      </div>
    </div>
  </Stepper>
</template>

<style>
.fsi { position: relative; width: 1760px; height: 620px; }
.fsi .off { opacity: 0; }
.fsi-term, .fsi-in { position: absolute; inset: 0; transition: opacity .5s; }
.fsi .fsi-term { width: 100%; }
.fsi .term-body { font-size: 40px; line-height: 70px; padding: 36px 48px; }
.fsi .term .caret { width: 20px; height: 42px; vertical-align: -7px; }
.fsi-index { position: absolute; left: 0; top: 44px; font-size: 28px; line-height: 84px; color: var(--ink-muted); white-space: nowrap; }
.fsi-index div { transition: color .4s; }
.fsi-index .cur { color: var(--accent-text); font-weight: 700; }
.fsi-stage { position: absolute; left: 480px; top: 0; width: 1280px; height: 620px; font-family: var(--font-mono); }
.fsi .value { position: absolute; left: 0; top: 0; font-size: 72px; line-height: 90px; font-weight: 600; white-space: nowrap; transform-origin: 0 0; color: var(--accent-text); transform: translateY(500px); }
.fsi .value.in { transform: scale(.56); color: var(--ink); }
.fsi .work { position: absolute; inset: 0; transition: opacity .35s .6s; } /* after the value has moved to the top */
.fsi .work.off { transition: opacity .15s; }
.fsi.quick .work { transition-delay: 0s; }
.fsi .cell { position: absolute; height: 96px; box-sizing: border-box; border: 2px solid #1a1a1a; background: #e7e7e7; color: #1a1a1a; display: flex; align-items: center; justify-content: center; font-size: 38px; }
.fsi .cell.num { font-size: 32px; }
.fsi .cell.sector { font-size: 24px; }
.fsi .cell.rest { background: var(--bg); }
.fsi .cell.read { background: #6eea9e; }
.fsi .cell.found { background: #fff; border: 5px solid var(--accent); }
.fsi .mark { position: absolute; left: 0; top: 0; height: 96px; box-sizing: border-box; border: 5px solid var(--accent); }
.fsi .note { position: absolute; left: 0; font-size: 32px; line-height: 48px; color: var(--ink-muted); }
.fsi .note.ink { font-size: 36px; color: var(--ink); }
.fsi .arrow { position: absolute; background: #333; }
.fsi .arrow.right { height: 3px; }
.fsi .arrow.down { width: 3px; }
.fsi .arrow::after { content: ''; position: absolute; border: 11px solid transparent; }
.fsi .arrow.right::after { right: -8px; top: -9.5px; border-right: 0; border-left: 18px solid #333; }
.fsi .arrow.down::after { bottom: -8px; left: -9.5px; border-bottom: 0; border-top: 18px solid #333; }
.fsi :is(.cell, .mark, .note, .arrow) { transition: opacity .3s, background-color .3s; }
.fsi .value { transition: opacity .35s, color .5s; }
@media (prefers-reduced-motion: no-preference) {
  .fsi:not(.quick) .mark { transition: opacity .3s, transform .35s cubic-bezier(.4, 0, .2, 1); }
  .fsi:not(.quick) .value.in { transition: opacity .35s, color .5s, transform .6s .05s cubic-bezier(.4, 0, .2, 1); }
  .fsi:not(.quick) .value.in.off { transition: opacity .12s; }
  .fsi:not(.quick) .arrow { transition: opacity .1s, transform .35s ease-out; }
  .fsi .arrow.right { transform-origin: 0 50%; }
  .fsi .arrow.down { transform-origin: 50% 0; }
  .fsi:not(.quick) .arrow.right.off { transform: scaleX(0); }
  .fsi:not(.quick) .arrow.down.off { transform: scaleY(0); }
  .fsi:not(.quick) .show { animation: fsi-show .3s .6s both; }
}
@keyframes fsi-show { from { opacity: 0; } }
</style>
