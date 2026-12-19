<script setup>
import ProcessStage from './ProcessStage.vue'
import StageText from './StageText.vue'
import { tex } from '../utils/tex.js'

// One blocking read() followed from the process to the disk and back.
// Terminal output: real run on 2026-12-14, Debian 13 (Linux 6.12.63), ext4 with 4 KB blocks, strace 6.13.
// notes.txt is 4096 bytes, one block. filefrag -v gave physical block 38568951; x 8 = 308551608, a sector of the
// root volume. The volume is an LVM volume in two pieces (sudo dmsetup table): volume sectors from 195133440 lie on
// sda3 from 205654016, after swap, because root was extended after the disk was enlarged (/etc/lvm/archive).
// lsblk: sda3 starts at sda sector 4001792. So on the disk: 4001792 + 205654016 + (308551608 - 195133440) = 323073976.
// demo.c: open(), read(), lseek() back to 0, read() again.
defineProps({ captions: { type: Array, required: true } })
const HISTORY = [{ cmd: 'dd if=notes.txt iflag=nocache count=0 status=none', out: '' }]
const CMD = 'strace -T -s 8 -e read ./demo'
const OUTPUT = `read(3, "line 001"..., 4096)            = 4096 <0.000215>
read(3, "line 001"..., 4096)            = 4096 <0.000013>
+++ exited with 0 +++`
const NAMES = ['demo', 'System call', 'Page cache', 'Wait queue', 'Block layer', 'Device driver', 'Disk controller', 'Interrupt handler', 'Ready queue']
const VALUES = ['fd 3, 4096 bytes', 'notes.txt, block 0', 'read block 38568951', 'read block 38568951, demo waits', 'disk sector 323073976', 'read 8 sectors from 323073976', '4096 bytes in memory, interrupt', 'block 38568951 is ready', 'return 4096']
const PHASES = [4, 4, 3, [1, 2, 2, 2, 2, 2], 4, 5, 4, 5]
const FDS = ['stdin', 'stdout', 'stderr', 'notes.txt, read']
const COMMAND = ['read', '323073976, 8 sectors', 'to page cache']
const QUEUES = ['CPU', 'ready queue', 'wait queue']
const SECTORS = Array.from({ length: 8 }, (_, n) => 323073976 + n)

// Block layer: the disk with its five regions (widths not to scale), the two root pieces lifted into the
// volume ext4 sees and put back. Clicks of the layer: 0 the disk, 1 lift, 2 find, 3 measure, 4 drop, 5 add.
const X = 150 // left edge of the bars; the row names sit left of it
const REGIONS = [{ w: 74, t: 'EFI' }, { w: 87, t: '/boot' }, { w: 316, t: 'root, part 1' }, { w: 81, t: 'swap' }, { w: 572, t: 'root, part 2' }]
const regionX = (i) => X + REGIONS.slice(0, i).reduce((a, r) => a + r.w, 0)
const VOL_Y = 214 // top of the volume row
const DISK_Y = 384 // top of the disk row
const PIECES = [{ i: 2, volX: X }, { i: 4, volX: X + REGIONS[2].w }] // root part 1 and 2 on the disk and in the volume
const EQ = [
  '$\\text{volume} = \\text{block} \\times 8 = 38568951 \\times 8 = 308551608$',
  '$\\text{distance} = \\text{volume} - \\text{start in volume} = 308551608 - 195133440 = 113418168$',
  '$\\text{start on disk} = 4001792 + 205654016 = 209655808$',
  '$\\text{disk} = \\text{start on disk} + \\text{distance} = 209655808 + 113418168 = 323073976$',
]
const MARK = Math.round(((308551608 - 195133440) / 419487744) * REGIONS[4].w) // notes.txt inside part 2

// Row of QUEUES that holds demo, and whether another process is on the CPU.
const demoAt = (layer, phase) => (layer === 3 ? (phase < 1 ? 0 : 2) : phase < 1 ? 2 : phase < 2 ? 1 : 0)
const otherOn = (layer, phase) => (layer === 3 ? phase >= 2 : phase < 2)
// Text of row n: demo, the other process on the CPU, or nothing.
const queued = (layer, phase, n) => (demoAt(layer, phase) === n ? 'demo' : n === 0 && otherOn(layer, phase) ? 'other process' : '')
</script>

<template>
  <ProcessStage v-slot="{ layer, phase, jump, sub }" class="rdl" :captions="captions" :history="HISTORY" :cmd="CMD" :output="OUTPUT" :names="NAMES" :values="VALUES" :phases="PHASES">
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
      <div class="ps-cell rdl-free" style="left: 740px; top: 110px; width: 400px"><StageText :on="layer === 2" :jump="jump" :text="phase < 2 ? '' : 'empty'" /></div>
      <div class="ps-note" style="top: 324px">FCB</div>
      <div class="ps-cell" style="left: 260px; top: 300px; width: 480px">block 0</div>
      <div class="ps-cell" style="left: 740px; top: 300px; width: 400px">38568951</div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" :style="{ width: '880px', transform: `translate(260px, ${phase < 3 ? 110 : 300}px)` }" />
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 3 && layer !== 8 }">
      <template v-for="(q, n) in QUEUES" :key="q">
        <div class="ps-note" :style="{ top: 128 + n * 112 + 'px' }">{{ q }}</div>
        <div class="ps-cell rdl-free" :style="{ left: '260px', top: 104 + n * 112 + 'px', width: '440px' }"><StageText :on="layer === 3 || layer === 8" :jump="jump" :text="queued(layer, phase, n)" /></div>
      </template>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" :style="{ width: '440px', transform: `translate(260px, ${104 + (layer === 3 ? 2 : phase < 2 ? 1 : 0) * 112}px)` }" />
      <div class="ps-arrow ps-right" :class="{ 'ps-off': layer !== 8 || phase < 3 }" style="left: 712px; top: 151px; width: 108px" />
      <div class="ps-cell rdl-data" :class="{ 'ps-off': layer !== 8 || phase < 4 }" style="left: 832px; top: 104px; width: 420px">buf: 4096 bytes</div>
    </div>

    <div class="ps-work rdl-map" :class="{ 'ps-off': layer !== 4 }">
      <div class="rdl-eq" :class="{ 'ps-off': sub < 2 || sub === 2 && phase < 1 }" style="top: 52px" v-html="tex(EQ[0])" />
      <div class="rdl-eq" :class="{ 'ps-off': sub < 3 || sub === 3 && phase < 2 }" style="top: 94px" v-html="tex(EQ[1])" />
      <div class="rdl-eq" :class="{ 'ps-off': sub < 4 || sub === 4 && phase < 2 }" style="top: 136px" v-html="tex(EQ[2])" />
      <div class="rdl-eq" :class="{ 'ps-off': sub < 5 }" style="top: 178px" v-html="tex(EQ[3])" />
      <div class="ps-note" :class="{ 'ps-off': sub < 1 || sub > 4 || sub === 4 && phase > 1 }" :style="{ top: VOL_Y + 6 + 'px' }">volume</div>
      <div class="ps-note" :style="{ top: DISK_Y + 6 + 'px' }">disk</div>
      <div v-for="(r, i) in REGIONS" :key="r.t" class="ps-cell rdl-bar" :class="{ 'rdl-slot': i === 2 || i === 4, 'rdl-gray': i !== 2 && i !== 4 }" :style="{ left: regionX(i) + 'px', top: DISK_Y + 'px', width: r.w + 'px' }">{{ i === 2 || i === 4 ? '' : r.t }}</div>
      <div v-for="(p, k) in PIECES" :key="p.i" class="ps-cell rdl-bar rdl-piece" :style="{ left: regionX(p.i) + 'px', top: DISK_Y + 'px', width: REGIONS[p.i].w + 'px', transform: (sub === 1 && phase > k || sub === 2 || sub === 3 || sub === 4 && phase <= k) ? `translate(${p.volX - regionX(p.i)}px, ${VOL_Y - DISK_Y}px)` : 'none' }">
        {{ REGIONS[p.i].t }}
        <template v-if="k === 1">
          <div class="rdl-tick" :class="{ 'ps-off': sub < 2 }" :style="{ left: MARK - 3 + 'px' }" />
          <div class="rdl-num" :class="{ 'ps-off': sub < 2 }" :style="{ left: MARK + 10 + 'px' }"><StageText :on="layer === 4" :jump="jump" :text="sub < 5 ? '308551608' : '323073976'" /></div>
          <div class="rdl-from" :class="{ 'ps-off': sub < 3 }"><StageText :on="layer === 4" :jump="jump" :text="sub < 4 || sub === 4 && phase < 2 ? 'part 2 starts at 195133440' : 'part 2 starts at 209655808'" /></div>
          <div class="rdl-gap" :class="{ 'ps-off': sub < 3 }" :style="{ width: MARK + 'px' }" />
          <div class="rdl-gaptext" :class="{ 'ps-off': sub < 3 }" :style="{ width: MARK + 'px' }">113418168</div>
        </template>
      </div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 5 }">
      <div class="ps-note" style="top: 134px">request</div>
      <div class="ps-cell" style="left: 190px; top: 110px; width: 1050px">disk sector 323073976</div>
      <div class="ps-note" style="top: 324px">command</div>
      <template v-for="(c, n) in COMMAND" :key="c">
        <div class="ps-cell rdl-free" :style="{ left: [190, 360, 870][n] + 'px', top: '300px', width: [170, 510, 370][n] + 'px' }"><StageText :on="layer === 5" :jump="jump" :text="phase < n + 1 ? '' : c" /></div>
      </template>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 6 }">
      <div v-for="(b, n) in SECTORS" :key="b" class="ps-cell rdl-sector" :class="{ 'rdl-read': layer === 6 && phase >= 1 }" :style="{ left: n * 155 + 'px', top: '110px', width: '155px', '--wait': n * 45 + 'ms' }">{{ b }}</div>
      <div class="ps-arrow ps-down" :class="{ 'ps-off': phase < 3 }" style="left: 618px; top: 212px; height: 78px" />
      <div class="ps-cell" :class="{ 'rdl-read': layer === 6 && phase >= 4 }" style="left: 0; top: 300px; width: 1240px">page cache: notes.txt, block 0</div>
    </div>

    <div class="ps-work" :class="{ 'ps-off': layer !== 7 }">
      <div class="ps-note" style="top: 134px">request</div>
      <div class="ps-cell" style="left: 190px; top: 110px; width: 520px">read 38568951</div>
      <div class="ps-cell" style="left: 710px; top: 110px; width: 340px"><StageText :on="layer === 7" :jump="jump" :text="phase < 2 ? 'waiting' : 'complete'" /></div>
      <div class="ps-mark" :class="{ 'ps-off': phase < 1 }" style="width: 860px; transform: translate(190px, 110px)" />
      <div class="ps-note ps-ink" :class="{ 'ps-off': phase < 3 }" style="left: 190px; top: 324px">no error</div>
    </div>
  </ProcessStage>
</template>

<style>
.rdl .ps-index { line-height: 62px; } /* nine names */
.rdl .ps .rdl-row { height: 80px; }
.rdl .ps .rdl-free { background: var(--bg); }
.rdl .ps .rdl-data, .rdl .ps .rdl-read { background: #6eea9e; }
.rdl .ps .rdl-sector { font-size: 24px; }
.rdl .ps:not(.ps-quick) .rdl-sector { transition-delay: var(--wait); } /* one after another */
.rdl .ps .rdl-bar { height: 60px; font-size: 24px; justify-content: flex-start; padding-left: 10px; white-space: nowrap; background: #adf0c7; font-family: var(--font-sans); }
.rdl .ps .rdl-gray { background: #aeacac; }
.rdl .ps .rdl-slot { background: none; border-style: dashed; }
.rdl .ps .rdl-piece { transition: transform .9s cubic-bezier(.4, 0, .2, 1), opacity .3s; overflow: visible; }
.rdl .ps .rdl-eq { position: absolute; left: 0; font-size: 28px; line-height: 36px; white-space: nowrap; transition: opacity .3s; }
.rdl .ps .rdl-eq .katex { font-size: 1em; }
.rdl .ps .rdl-tick { position: absolute; top: -14px; width: 6px; height: 88px; background: var(--accent); transition: opacity .3s; }
.rdl .ps .rdl-num { position: absolute; top: -44px; font-size: 26px; line-height: 30px; font-weight: 700; color: var(--accent-text); white-space: nowrap; transition: opacity .3s; }
.rdl .ps .rdl-from { position: absolute; right: 100%; top: -44px; margin-right: -2px; padding-right: 14px; font-size: 24px; line-height: 30px; color: var(--ink-muted); white-space: nowrap; transition: opacity .3s; }
.rdl .ps .rdl-gap { position: absolute; left: 0; top: 70px; height: 2px; background: var(--ink); transition: opacity .3s; }
.rdl .ps .rdl-gaptext { position: absolute; left: 0; top: 74px; font-size: 24px; line-height: 30px; text-align: center; transition: opacity .3s; }
</style>
