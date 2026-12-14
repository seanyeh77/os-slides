<script setup>
import ProcessStage from './ProcessStage.vue'

// One printf() followed into the kernel and back, with two system calls that fail:
//   printf("Hello\n"); write(9, "Hello\n", 6); syscall(999, 0, 0, 0, 0, 0, 0);
// Terminal output: real run on 2026-12-14, Debian 13 (Linux 6.12.63), x86-64, strace 6.13, as uid 1000.
// hello.c is in NOTES-structure.md. strace writes to the file log, so its lines follow Hello.
// Numbers 0 to 3 of the x86-64 system call table: read, write, open, close.
defineProps({ captions: { type: Array, required: true } })
const HISTORY = [{ cmd: 'sed -n 5,7p hello.c', out: '    printf("Hello\\n");\n    write(9, "Hello\\n", 6);\n    syscall(999, 0, 0, 0, 0, 0, 0);' }]
const CMD = 'strace -e write -a 32 -qqo log ./hello; cat log'
const CALLS = [{
  name: 'printf()',
  layers: 5,
  input: 'printf("Hello\\n")',
  out: [
    'Hello',
    'write(1, "Hello\\n", 6)          = 6',
    'write(9, "Hello\\n", 6)          = -1 EBADF (Bad file descriptor)',
    'syscall_0x3e7(0, 0, 0, 0, 0, 0) = -1 ENOSYS (Function not implemented)',
  ],
}]
const NAMES = ['hello', 'C library', 'System call table', 'Parameter check', 'write routine', 'Return']
const VALUES = ['', 'number 1, fd 1, 6 bytes', 'write routine, fd 1, 6 bytes', 'fd 1 and buffer are valid', 'return value 6', 'printf() continues']
const PHASES = [6, 3, 5, 3, 3]
const REGISTERS = [['number', '1'], ['fd', '1'], ['address', 'buffer'], ['size', '6']]
const ROUTINES = ['read', 'write', 'open', 'close']
const BYTES = ['H', 'e', 'l', 'l', 'o', '\\n']
</script>

<template>
  <ProcessStage v-slot="{ layer, phase }" class="syc" :captions="captions" :history="HISTORY" :cmd="CMD" :calls="CALLS" :names="NAMES" :values="VALUES" :phases="PHASES">
    <div class="ps-work" :class="{ 'ps-off': layer !== 1 }">
      <div class="ps-note" style="top: 104px">registers</div>
      <template v-for="(r, n) in REGISTERS" :key="n">
        <div class="ps-cell syc-free" :style="{ left: n * 220 + 'px', top: '160px', width: '220px' }" />
        <div class="ps-cell syc-text" :class="{ 'ps-off': phase < n + 1 }" :style="{ left: n * 220 + 'px', top: '160px', width: '220px' }">{{ r[1] }}</div>
        <div class="ps-note syc-mid" :style="{ left: n * 220 + 'px', top: '262px', width: '220px' }">{{ r[0] }}</div>
      </template>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" :style="{ width: '220px', transform: `translate(${Math.min(Math.max(phase, 1) - 1, 3) * 220}px, 160px)` }" />
      <div class="ps-note ps-ink" :class="{ 'ps-off': phase < 5 }" style="top: 360px">trap instruction: syscall</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 2 }">
      <template v-for="(r, n) in ROUTINES" :key="r">
        <div class="ps-cell syc-row" :style="{ left: 0, top: 110 + n * 72 + 'px', width: '100px' }">{{ n }}</div>
        <div class="ps-cell syc-row" :style="{ left: '100px', top: 110 + n * 72 + 'px', width: '300px' }">{{ r }}</div>
      </template>
      <div class="ps-cell syc-row syc-more" style="left: 0; top: 398px; width: 400px">...</div>
      <div class="ps-mark syc-row" :class="{ 'ps-off': phase < 1 }" style="width: 400px; transform: translate(0, 182px)" />
      <div class="ps-arrow ps-right" :class="{ 'ps-off': phase < 2 }" style="left: 412px; top: 217px; width: 108px" />
      <div class="ps-cell ps-found" :class="{ 'ps-off': phase < 2 }" style="left: 532px; top: 170px; width: 360px">write routine</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 3 }">
      <div class="ps-cell" style="left: 0; top: 110px; width: 260px">fd 1</div>
      <div class="ps-arrow ps-right" :class="{ 'ps-off': phase < 2 }" style="left: 272px; top: 157px; width: 108px" />
      <div class="ps-cell ps-found" :class="{ 'ps-off': phase < 2 }" style="left: 392px; top: 110px; width: 500px">open, can be written</div>
      <div class="ps-cell" style="left: 0; top: 300px; width: 260px">buffer</div>
      <div class="ps-arrow ps-right" :class="{ 'ps-off': phase < 4 }" style="left: 272px; top: 347px; width: 108px" />
      <div class="ps-cell ps-found" :class="{ 'ps-off': phase < 4 }" style="left: 392px; top: 300px; width: 500px">in memory of hello</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" :style="{ width: '260px', transform: `translate(0, ${phase < 3 ? 110 : 300}px)` }" />
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 4 }">
      <div class="ps-note" style="top: 134px">buffer</div>
      <div class="ps-note" style="top: 324px">terminal</div>
      <template v-for="(b, n) in BYTES" :key="n">
        <div class="ps-cell" :style="{ left: 200 + n * 115 + 'px', top: '110px', width: '115px' }">{{ b }}</div>
        <div class="ps-cell syc-wait" :class="phase < 2 ? 'syc-free' : 'syc-data'" :style="{ left: 200 + n * 115 + 'px', top: '300px', width: '115px', '--wait': n * 45 + 'ms' }" />
        <div class="ps-cell syc-text syc-wait" :class="{ 'ps-off': phase < 2 }" :style="{ left: 200 + n * 115 + 'px', top: '300px', width: '115px', '--wait': n * 45 + 'ms' }">{{ b }}</div>
      </template>
      <div class="ps-arrow ps-down" :class="{ 'ps-off': phase < 1 }" style="left: 543px; top: 212px; height: 78px" />
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 5 }">
      <div class="ps-note" style="top: 104px">register</div>
      <div class="ps-cell syc-free" style="left: 0; top: 160px; width: 300px" />
      <div class="ps-cell syc-text" :class="{ 'ps-off': phase < 1 }" style="left: 0; top: 160px; width: 300px">6</div>
      <div class="ps-note syc-mid" style="top: 262px; width: 300px">return value</div>
    </div>

    <!-- The mode bit stays in view: 1 in user mode, 0 from the trap to the return. -->
    <div class="ps-work" :class="{ 'ps-off': !layer }">
      <div class="ps-note syc-mid" style="left: 1000px; top: 104px; width: 240px">mode bit</div>
      <div class="ps-cell" style="left: 1000px; top: 160px; width: 240px" />
      <div v-for="(m, n) in ['kernel', 'user']" :key="m">
        <div class="ps-cell syc-text" :class="{ 'ps-off': user(layer, phase) !== !!n }" style="left: 1000px; top: 160px; width: 240px">{{ n }}</div>
        <div class="ps-note syc-mid" :class="{ 'ps-off': user(layer, phase) !== !!n }" style="left: 1000px; top: 262px; width: 240px">{{ m }}</div>
      </div>
    </div>
  </ProcessStage>
</template>

<script>
const user = (layer, phase) => !layer || (layer === 1 && phase < 5) || (layer === 5 && phase >= 2)
</script>

<style>
.syc .ps .term-body { line-height: 54px; padding: 14px 24px; } /* ten lines, the longest of 70 characters */
.syc .ps .term .caret { height: 38px; }
.syc .ps .syc-mid { text-align: center; }
.syc .ps .syc-row { height: 72px; }
.syc .ps .syc-more { height: 48px; }
.syc .ps .syc-free { background: var(--bg); }
.syc .ps .syc-text { background: none; border-color: transparent; }
.syc .ps .syc-data { background: #6eea9e; }
.syc .ps:not(.ps-quick) .syc-wait { transition-delay: var(--wait); }
</style>
