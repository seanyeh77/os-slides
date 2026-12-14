<script setup>
import ProcessStage from './ProcessStage.vue'

// One blocking read() followed from the process to the disk and back.
// Terminal output: real run on 2026-12-14, Debian 13 (Linux 6.12.63), ext4 with 4 KB blocks, strace 6.13.
// notes.txt is 4096 bytes, one block. filefrag -v gave physical block 38568951; x 8 = 308551608.
// demo.c: open(), read(), lseek() back to 0, read() again.
defineProps({ captions: { type: Array, required: true } })
const HISTORY = [{ cmd: 'dd if=notes.txt iflag=nocache count=0 status=none', out: '' }]
const CMD = 'strace -T -s 8 -e read ./demo'
const OUTPUT = `read(3, "line 001"..., 4096)            = 4096 <0.000215>
read(3, "line 001"..., 4096)            = 4096 <0.000013>
+++ exited with 0 +++`
const NAMES = ['demo', 'System call', 'Page cache', 'Wait queue', 'Device driver', 'Disk controller', 'Interrupt handler', 'Ready queue']
const VALUES = ['fd 3, 4096 bytes', 'notes.txt, block 0', 'read block 38568951', 'read block 38568951, demo waits', 'read 8 sectors from 308551608', '4096 bytes in memory, interrupt', 'block 38568951 is ready', 'return 4096']
const PHASES = [4, 4, 3, 4, 5, 4, 5]
const FDS = ['stdin', 'stdout', 'stderr', 'notes.txt, read']
const COMMAND = ['read', '308551608, 8 sectors', 'to page cache']
const QUEUES = ['CPU', 'ready queue', 'wait queue']
const SECTORS = Array.from({ length: 8 }, (_, n) => 308551608 + n)

// Row of QUEUES that holds demo, and whether another process is on the CPU.
const demoAt = (layer, phase) => (layer === 3 ? (phase < 1 ? 0 : 2) : phase < 1 ? 2 : phase < 2 ? 1 : 0)
const otherOn = (layer, phase) => (layer === 3 ? phase >= 2 : phase < 2)
</script>

<template>
  <ProcessStage v-slot="{ layer, phase }" class="rdl" :captions="captions" :history="HISTORY" :cmd="CMD" :output="OUTPUT" :names="NAMES" :values="VALUES" :phases="PHASES">
    <div class="ps-work" :class="{ 'ps-off': layer !== 1 }">
      <template v-for="(t, n) in FDS" :key="t">
        <div class="ps-cell rdl-row" :style="{ left: 0, top: 104 + n * 80 + 'px', width: '90px' }">{{ n }}</div>
        <div class="ps-cell rdl-row" :style="{ left: '90px', top: 104 + n * 80 + 'px', width: '470px' }">{{ t }}</div>
      </template>
      <div class="ps-mark rdl-row" :class="{ 'ps-off': phase < 1 }" style="width: 560px; transform: translate(0, 344px)" />
      <div class="ps-arrow ps-right" :class="{ 'ps-off': phase < 2 }" style="left: 572px; top: 383px; width: 120px" />
      <div class="ps-cell ps-found" :class="{ 'ps-off': phase < 2 }" style="left: 704px; top: 336px; width: 480px">open for reading</div>
      <div class="ps-note ps-ink" :class="{ 'ps-off': phase < 3 }" style="left: 704px; top: 260px">buffer address is valid</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 2 }">
      <div class="ps-note" style="top: 134px">page cache</div>
      <div class="ps-cell" style="left: 260px; top: 110px; width: 480px">notes.txt, block 0</div>
      <div class="ps-cell rdl-free" style="left: 740px; top: 110px; width: 400px" />
      <div class="ps-cell rdl-text" :class="{ 'ps-off': phase < 2 }" style="left: 740px; top: 110px; width: 400px">empty</div>
      <div class="ps-note" style="top: 324px">FCB</div>
      <div class="ps-cell" style="left: 260px; top: 300px; width: 480px">block 0</div>
      <div class="ps-cell" style="left: 740px; top: 300px; width: 400px">38568951</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" :style="{ width: '880px', transform: `translate(260px, ${phase < 3 ? 110 : 300}px)` }" />
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 3 && layer !== 7 }">
      <template v-for="(q, n) in QUEUES" :key="q">
        <div class="ps-note" :style="{ top: 128 + n * 112 + 'px' }">{{ q }}</div>
        <div class="ps-cell rdl-free" :style="{ left: '260px', top: 104 + n * 112 + 'px', width: '440px' }" />
        <div class="ps-cell rdl-text" :class="{ 'ps-off': demoAt(layer, phase) !== n }" :style="{ left: '260px', top: 104 + n * 112 + 'px', width: '440px' }">demo</div>
      </template>
      <div class="ps-cell rdl-text" :class="{ 'ps-off': !otherOn(layer, phase) }" style="left: 260px; top: 104px; width: 440px">other process</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" :style="{ width: '440px', transform: `translate(260px, ${104 + (layer === 3 ? 2 : phase < 2 ? 1 : 0) * 112}px)` }" />
      <div class="ps-arrow ps-right" :class="{ 'ps-off': layer !== 7 || phase < 3 }" style="left: 712px; top: 151px; width: 108px" />
      <div class="ps-cell rdl-data" :class="{ 'ps-off': layer !== 7 || phase < 4 }" style="left: 832px; top: 104px; width: 420px">buf: 4096 bytes</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 4 }">
      <div class="ps-note" style="top: 134px">request</div>
      <div class="ps-cell" style="left: 190px; top: 110px; width: 1050px">block 38568951</div>
      <div class="ps-note" style="top: 324px">command</div>
      <template v-for="(c, n) in COMMAND" :key="c">
        <div class="ps-cell rdl-free" :style="{ left: [190, 360, 870][n] + 'px', top: '300px', width: [170, 510, 370][n] + 'px' }" />
        <div class="ps-cell rdl-text" :class="{ 'ps-off': phase < n + 1 }" :style="{ left: [190, 360, 870][n] + 'px', top: '300px', width: [170, 510, 370][n] + 'px' }">{{ c }}</div>
      </template>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 5 }">
      <div v-for="(b, n) in SECTORS" :key="b" class="ps-cell rdl-sector" :class="{ 'rdl-read': layer === 5 && phase >= 1 }" :style="{ left: n * 155 + 'px', top: '110px', width: '155px', '--wait': n * 45 + 'ms' }">{{ b }}</div>
      <div class="ps-arrow ps-down" :class="{ 'ps-off': phase < 3 }" style="left: 618px; top: 212px; height: 78px" />
      <div class="ps-cell" :class="{ 'rdl-read': layer === 5 && phase >= 4 }" style="left: 0; top: 300px; width: 1240px">page cache: notes.txt, block 0</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 6 }">
      <div class="ps-note" style="top: 134px">request</div>
      <div class="ps-cell" style="left: 190px; top: 110px; width: 520px">read 38568951</div>
      <div class="ps-cell" style="left: 710px; top: 110px; width: 340px" />
      <div class="ps-cell rdl-text" :class="{ 'ps-off': phase >= 2 }" style="left: 710px; top: 110px; width: 340px">waiting</div>
      <div class="ps-cell rdl-text" :class="{ 'ps-off': phase < 2 }" style="left: 710px; top: 110px; width: 340px">complete</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" style="width: 860px; transform: translate(190px, 110px)" />
      <div class="ps-note ps-ink" :class="{ 'ps-off': phase < 3 }" style="left: 190px; top: 324px">no error</div>
    </div>
  </ProcessStage>
</template>

<style>
.rdl .ps-index { line-height: 70px; } /* eight names */
.rdl .ps .rdl-row { height: 80px; }
.rdl .ps .rdl-free { background: var(--bg); }
.rdl .ps .rdl-text { background: none; border-color: transparent; }
.rdl .ps .rdl-data, .rdl .ps .rdl-read { background: #6eea9e; }
.rdl .ps .rdl-sector { font-size: 24px; }
.rdl .ps:not(.ps-quick) .rdl-sector { transition-delay: var(--wait); } /* one after another */
</style>
