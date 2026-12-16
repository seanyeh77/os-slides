<script setup>
import ProcessStage from './ProcessStage.vue'
import StageText from './StageText.vue'

// One run of demo.c followed through the structures of open() and read():
//   fd = open("grades.txt", O_RDONLY); chmod("grades.txt", 0); read(fd, buf, 9); open("grades.txt", O_RDONLY)
// Terminal output: real run on 2026-12-14, Debian 13 (Linux 6.12.63), ext4, strace 6.13, as uid 1000.
// demo.c uses syscall(SYS_open), because glibc's open() shows as openat() in strace. Inode 3415197 is
// from ls -i, block 38583120 from filefrag -v. The file holds 25 bytes: alice 87, bob 92, carol 78.
defineProps({ captions: { type: Array, required: true } })
const HISTORY = [{ cmd: 'ls -n grades.txt', out: '-rw-r----- 1 1000 1000 25 Dec 14 19:20 grades.txt' }]
const CMD = 'strace -e open,chmod,read ./demo'
const CALLS = [
  { name: 'open()', layers: 4, input: 'grades.txt, read', out: ['open("grades.txt", O_RDONLY)            = 3', 'chmod("grades.txt", 000)                = 0'] },
  { name: 'read()', layers: 2, input: 'fd 3, 9 bytes', out: ['read(3, "alice 87\\n", 9)                = 9', 'open("grades.txt", O_RDONLY)            = -1 EACCES (Permission denied)', '+++ exited with 0 +++'] },
]
const NAMES = ['demo', 'Directory', 'Permission check', 'System-wide table', 'Per-process table', 'Open-file tables', 'Data block']
const VALUES = ['', 'inode 3415197', 'inode 3415197, read allowed', 'entry of inode 3415197, read', 'fd 3', 'inode 3415197, 9 bytes', '"alice 87\\n"']
const PHASES = [5, 4, 3, 3, 4, 4]
const FDS = ['stdin', 'stdout', 'stderr', 'entry of inode 3415197, read']
</script>

<template>
  <ProcessStage v-slot="{ layer, phase, jump }" class="opr" :captions="captions" :history="HISTORY" :cmd="CMD" :calls="CALLS" :names="NAMES" :values="VALUES" :phases="PHASES">
    <div class="ps-work" :class="{ 'ps-off': layer !== 1 }">
      <div v-for="(f, n) in ['demo', 'demo.c', 'grades.txt']" :key="f" class="ps-cell" :style="{ left: 0, top: 100 + n * 96 + 'px', width: '400px' }">{{ f }}</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" :style="{ width: '400px', transform: `translate(0, ${100 + Math.min(Math.max(phase, 1) - 1, 2) * 96}px)` }" />
      <div class="ps-arrow ps-right" :class="{ 'ps-off': phase < 4 }" style="left: 412px; top: 339px; width: 148px" />
      <div class="ps-cell ps-found" :class="{ 'ps-off': phase < 4 }" style="left: 572px; top: 292px; width: 420px">inode 3415197</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 2 }">
      <div class="ps-note" style="top: 134px">caller</div>
      <div class="ps-cell" style="left: 180px; top: 110px; width: 340px">uid 1000</div>
      <div class="ps-cell" style="left: 520px; top: 110px; width: 240px">read</div>
      <div class="ps-arrow ps-down" :class="{ 'ps-off': phase < 1 }" style="left: 348px; top: 212px; height: 78px" />
      <div class="ps-arrow ps-down" :class="{ 'ps-off': phase < 3 }" style="left: 638px; top: 212px; height: 78px" />
      <div class="ps-note" style="top: 324px">FCB</div>
      <div class="ps-cell" style="left: 180px; top: 300px; width: 340px">owner 1000</div>
      <div v-for="(m, n) in ['rw-', 'r--', '---']" :key="m" class="ps-cell" :style="{ left: 520 + n * 240 + 'px', top: '300px', width: '240px' }">{{ m }}</div>
      <div v-for="(m, n) in ['owner', 'group', 'others']" :key="m" class="ps-note opr-mid" :style="{ left: 520 + n * 240 + 'px', top: '404px', width: '240px' }">{{ m }}</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 2 }" style="width: 240px; transform: translate(520px, 300px)" />
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 3 }">
      <div v-for="n in 3" :key="n" class="ps-cell" :class="{ 'opr-free': n === 3 }" :style="{ left: 0, top: 4 + n * 96 + 'px', width: '640px' }"><StageText :on="layer === 3" :jump="jump" :text="n < 3 ? '...' : phase < 2 ? '' : 'inode 3415197'" /></div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" style="width: 640px; transform: translate(0, 292px)" />
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 4 && layer !== 5 }">
      <template v-for="(t, n) in FDS" :key="t">
        <div class="ps-cell opr-row" :style="{ left: 0, top: 104 + n * 80 + 'px', width: '90px' }">{{ n }}</div>
        <div class="ps-cell opr-row" :class="{ 'opr-free': n === 3 && layer === 4 }" :style="{ left: '90px', top: 104 + n * 80 + 'px', width: '680px' }"><StageText :on="layer === 4 || layer === 5" :jump="jump" :text="n === 3 && layer === 4 && phase < 2 ? '' : t" /></div>
      </template>
      <div class="ps-mark opr-row" :class="{ 'ps-off': phase < 1 }" style="width: 770px; transform: translate(0, 344px)" />
      <div class="ps-arrow ps-right" :class="{ 'ps-off': layer !== 5 || phase < 2 }" style="left: 782px; top: 383px; width: 100px" />
      <div class="ps-cell ps-found" :class="{ 'ps-off': layer !== 5 || phase < 3 }" style="left: 894px; top: 336px; width: 370px">inode 3415197</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 6 }">
      <!-- The FCB maps each logical block of the file to a disk block; grades.txt (25 bytes) fits in block 0. -->
      <div class="ps-note" style="top: 134px">FCB</div>
      <div class="ps-cell" style="left: 180px; top: 110px; width: 520px">block 0 at 38583120</div>
      <div class="ps-cell" style="left: 700px; top: 110px; width: 380px">size 25 bytes</div>
      <div class="ps-arrow ps-down" :class="{ 'ps-off': phase < 2 }" style="left: 358px; top: 212px; height: 78px" />
      <div class="ps-note" style="top: 324px">disk</div>
      <div class="ps-cell opr-data opr-block" style="left: 180px; top: 300px; width: 1080px"><span v-for="d in ['alice 87\\n', 'bob 92\\n', 'carol 78\\n']" :key="d">{{ d }}</span></div>
      <div class="ps-note" :class="{ 'ps-off': phase < 2 }" style="left: 180px; top: 408px">block 38583120, 4 KB, the file uses 25 bytes</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 || phase >= 3 }" style="width: 520px; transform: translate(180px, 110px)" />
      <div class="ps-mark" :class="{ 'ps-off': phase < 3 }" style="width: 360px; transform: translate(180px, 300px)" />
    </div>
  </ProcessStage>
</template>

<style>
.opr .ps .term-body { line-height: 59px; padding: 16px 24px; } /* nine lines, the longest of 71 characters */
.opr .ps .term .caret { height: 38px; }
.opr .ps .opr-mid { text-align: center; }
.opr .ps .opr-row { height: 80px; }
.opr .ps .opr-block { justify-content: flex-start; } /* one disk block holding the whole file */
.opr .ps .opr-block span { width: 360px; text-align: center; }
.opr .ps .opr-free { background: var(--bg); }
.opr .ps .opr-data { background: #6eea9e; }
</style>
