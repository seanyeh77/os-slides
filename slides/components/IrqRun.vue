<script setup>
import ProcessStage from './ProcessStage.vue'

// One disk interrupt that arrives while a program computes on the same CPU.
// Terminal output: real run on 2026-12-14, Debian 13 (Linux 6.12.63, x86-64 VM with a virtio disk).
// IRQ 37 is the disk queue of CPU 5. The four instructions are the loop of sum from objdump -d.
// A user cannot see at which instruction the interrupt arrived nor its interrupt number: the second
// add is an example, n stands for the number. 0, 14 and 236 are the x86 and Linux entries.
defineProps({ captions: { type: Array, required: true } })
const HISTORY = [{ cmd: 'cat /sys/kernel/irq/37/per_cpu_count', out: '0,0,0,0,0,297782,0,0,0,0,0,0' }]
const CMD = 'taskset -c 5 ./sum'
const OUTPUT = `disk interrupts on CPU 5: 297782 -> 297783
sum of 1 to 300000000: 45000000150000000
read finished: 4096 bytes, "line 001"`
const NAMES = ['sum', 'Disk controller', 'CPU check', 'Save state', 'Vector table', 'Interrupt handler', 'Restore state']
const VALUES = ['read 4096 bytes', 'interrupt n', 'interrupt n accepted', 'state saved, interrupt n', 'address of the disk handler', 'read complete, return', 'next instruction: cmp']
const PHASES = [4, 5, 4, 3, 4, 4]
const CODE = ['add %rdx,%rax', 'add $1,%rdx', 'cmp %rdx,%rdi', 'jge (loop)']
const STATE = ['flags', 'PC: cmp', 'registers']
const TABLE = [['0', 'divide error'], ['14', 'page fault'], ['n', 'disk handler'], ['236', 'timer']]
</script>

<template>
  <ProcessStage v-slot="{ layer, phase }" class="irq" :captions="captions" :history="HISTORY" :cmd="CMD" :output="OUTPUT" :names="NAMES" :values="VALUES" :phases="PHASES">
    <div class="ps-work" :class="{ 'ps-off': layer !== 1 }">
      <div class="ps-note" style="top: 134px">data</div>
      <div v-for="n in 8" :key="n" class="ps-cell irq-sector" :class="{ 'irq-read': layer === 1 && phase >= 1 }" :style="{ left: 60 + n * 130 + 'px', top: '110px', width: '130px', '--wait': n * 45 + 'ms' }">512</div>
      <div class="ps-note" style="top: 324px">status</div>
      <div class="ps-cell" style="left: 190px; top: 300px; width: 340px" />
      <div class="ps-cell irq-text" :class="{ 'ps-off': phase >= 3 }" style="left: 190px; top: 300px; width: 340px">busy</div>
      <div class="ps-cell irq-text" :class="{ 'ps-off': phase < 3 }" style="left: 190px; top: 300px; width: 340px">done</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 3 }" style="width: 340px; transform: translate(190px, 300px)" />
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 2 }">
      <div v-for="(c, n) in CODE" :key="c" class="ps-cell irq-code" :style="{ left: n * 320 + 'px', top: '110px', width: '320px' }">{{ c }}</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" :style="{ width: '320px', transform: `translate(${phase < 2 ? 0 : 320}px, 110px)` }" />
      <div class="ps-arrow ps-down" :class="{ 'ps-off': phase < 3 }" style="left: 638px; top: 212px; height: 78px" />
      <div class="ps-cell" :class="{ 'ps-off': phase < 3 }" style="left: 190px; top: 300px; width: 450px">IRQ pending</div>
      <div class="ps-cell" :class="{ 'ps-off': phase < 4 }" style="left: 640px; top: 300px; width: 450px">not masked</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 3 && layer !== 6 }">
      <div class="ps-note" style="top: 134px">CPU</div>
      <div class="ps-note" style="top: 324px">kernel stack</div>
      <template v-for="(t, n) in STATE" :key="t">
        <div class="ps-cell irq-free" :style="{ left: 260 + n * 340 + 'px', top: '110px', width: '340px' }" />
        <div class="ps-cell irq-text" :class="{ 'ps-off': layer === 6 && phase < 3 - n }" :style="{ left: 260 + n * 340 + 'px', top: '110px', width: '340px' }">{{ t }}</div>
        <div class="ps-cell irq-free" :style="{ left: 260 + n * 340 + 'px', top: '300px', width: '340px' }" />
        <div class="ps-cell irq-text" :class="{ 'ps-off': layer === 3 ? phase < n + 1 : layer === 6 && phase >= 3 - n }" :style="{ left: 260 + n * 340 + 'px', top: '300px', width: '340px' }">{{ t }}</div>
      </template>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" :style="{ width: '340px', transform: `translate(${260 + (layer === 6 ? 3 - Math.min(Math.max(phase, 1), 3) : Math.min(Math.max(phase, 1), 3) - 1) * 340}px, ${layer === 6 ? 110 : 300}px)` }" />
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 4 }">
      <template v-for="([i, t], n) in TABLE" :key="i">
        <div class="ps-cell irq-row" :style="{ left: 0, top: 104 + n * 80 + 'px', width: '130px' }">{{ i }}</div>
        <div class="ps-cell irq-row" :style="{ left: '130px', top: 104 + n * 80 + 'px', width: '430px' }">{{ t }}</div>
      </template>
      <div class="ps-mark irq-row" :class="{ 'ps-off': phase < 1 }" style="width: 560px; transform: translate(0, 264px)" />
      <div class="ps-arrow ps-right" :class="{ 'ps-off': phase < 2 }" style="left: 572px; top: 303px; width: 120px" />
      <div class="ps-cell ps-found" :class="{ 'ps-off': phase < 2 }" style="left: 704px; top: 256px; width: 460px">handler address</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 5 }">
      <div class="ps-note" style="top: 134px">request</div>
      <div class="ps-cell" style="left: 260px; top: 110px; width: 480px">read 4096 bytes</div>
      <div class="ps-cell" style="left: 740px; top: 110px; width: 340px" />
      <div class="ps-cell irq-text" :class="{ 'ps-off': phase >= 2 }" style="left: 740px; top: 110px; width: 340px">waiting</div>
      <div class="ps-cell irq-text" :class="{ 'ps-off': phase < 2 }" style="left: 740px; top: 110px; width: 340px">complete</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" style="width: 820px; transform: translate(260px, 110px)" />
      <div class="ps-note ps-ink" :class="{ 'ps-off': phase < 3 }" style="left: 260px; top: 324px">acknowledge: end of interrupt</div>
    </div>
  </ProcessStage>
</template>

<style>
.irq .ps-index { line-height: 78px; } /* seven names */
.irq .ps .irq-row { height: 80px; }
.irq .ps .irq-code { font-size: 32px; }
.irq .ps .irq-free { background: var(--bg); }
.irq .ps .irq-text { background: none; border-color: transparent; }
.irq .ps .irq-sector { font-size: 28px; }
.irq .ps:not(.ps-quick) .irq-sector { transition-delay: var(--wait); } /* one after another */
.irq .ps .irq-read { background: #6eea9e; }
</style>
