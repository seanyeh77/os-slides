<script setup>
import { computed, ref, watch } from 'vue'
import { useClicks } from '../utils/clicks.js'
import { usePhases } from '../utils/phases.js'
import Stepper from './Stepper.vue'

// Booting one real machine, following the on-disk structures it reads, on a map of the disk.
// Data: the Debian 13 host "service" (QEMU disk, UEFI firmware), read on 2026-12-16 with
//   lsblk, fdisk -l /dev/sda (GPT; sda1 2048 to 2000895 EFI System vfat, sda2 2000896 to 4001791 ext4 /boot,
//   sda3 4001792 to 629145566 LVM holding the ext4 root file system), dd of sector 0 (ends in 55aa),
//   dumpe2fs -h of the root file system (4096-byte blocks, 76827648 blocks with 46259688 free,
//   19210240 inodes with 18293264 free), debugfs ls -l / (root directory is inode 2; etc 2228225, home 655361),
//   readlink -f /sbin/init (/usr/lib/systemd/systemd), ls -i (inode 3023798) and filefrag -v
//   (133504 bytes, 33 blocks of 4096 bytes, extent 0: logical 0 to 32 at 23249728 to 23249760).
// Step 0 shows the map; each click is one structure: a mark on the map (phase 1), what the step reads
// (phase 2), what it hands on (phase 3).
defineProps({ captions: { type: Array, required: true } })

const DISK = [ // [name, x, width] on the first row; widths are not to scale
  ['GPT', 0, 200], ['sda1 EFI', 200, 300], ['sda2 /boot', 500, 300], ['sda3 LVM', 800, 960],
]
const FS = [ // the root file system inside sda3, second row
  ['superblock', 800, 220], ['descriptors', 1020, 230], ['inode tables', 1250, 250], ['data blocks', 1500, 260],
]
const STEPS = [ // [heading, rows, result, marks: [row, index] per phase-1 mark]
  ['GPT, sda sector 1', [['sector 0', 'protective MBR, ends in 55aa'], ['sector 1', 'GPT header and partition list'], ['sda1', 'sectors 2048 to 2000895, EFI System']], 'boot from sda1', [[0, 0]]],
  ['Boot control block, sda1', [['sda1', 'vfat, holds the boot loader'], ['sda2', 'ext4 mounted at /boot, holds the kernel']], 'kernel in memory', [[0, 1], [0, 2]]],
  ['Superblock, root file system', [['block size', '4096 bytes'], ['blocks', '76827648, 46259688 free'], ['inodes', '19210240, 18293264 free']], 'root file system mounted', [[1, 0]]],
  ['Directory, inode 2', [['.', 'inode 2'], ['etc', 'inode 2228225'], ['home', 'inode 655361']], 'usr, then lib, then systemd', [[1, 3]]],
  ['FCB, inode 3023798', [['file', '/usr/lib/systemd/systemd'], ['size', '133504 bytes, 33 blocks'], ['extent 0', 'logical 0 to 32 at 23249728']], 'blocks 23249728 to 23249760', [[1, 2]]],
  ['Data blocks', [['blocks', '23249728 to 23249760'], ['read', '33 blocks of 4096 bytes']], 'systemd runs as PID 1', [[1, 3]]],
]
const ROW_Y = [0, 150] // top of the two map rows
const clk = useClicks('bd:' + STEPS.map((s) => s[0]).join('|'))
const step = computed(() => Math.min(clk.value, STEPS.length))
const { phase, busy } = usePhases(step, (s) => (s ? [500, 700, 800] : []))
const fsShown = computed(() => step.value >= 3)
// The mark of the current step on the map; on step 2 it moves from sda1 to sda2 in phase 2.
// In phase 0 it stays where the previous step left it. It always has a position, also while hidden:
// without one it would fly to the corner of the map and back on every click.
const mark = computed(() => {
  const waiting = step.value > 1 && phase.value < 1
  const marks = STEPS[Math.max(step.value - (waiting ? 2 : 1), 0)][3]
  const [row, i] = marks[waiting ? marks.length - 1 : Math.min(Math.max(phase.value, 1), marks.length) - 1]
  const [, x, w] = (row ? FS : DISK)[i]
  return { x, w, y: ROW_Y[row], on: step.value > 1 || (step.value === 1 && phase.value >= 1) }
})
// Step k shows its parts from phase n on. Asked per step, not only per phase: at a click the phase is still that of
// the previous step, and the next step would show its result for a moment while it fades in.
const shown = (k, n) => step.value === k && phase.value >= n
</script>

<template>
  <Stepper :steps="STEPS.length + 1" :captions="captions" :width="1760" :data-busy="busy ? '' : null">
    <div class="bd">
      <div v-for="[n, x, w] in DISK" :key="n" class="bd-cell" :class="n === 'GPT' ? 'bd-o' : 'bd-g'" :style="{ left: x + 'px', top: ROW_Y[0] + 'px', width: w + 'px' }">{{ n }}</div>
      <div class="bd-note" :style="{ top: ROW_Y[0] + 86 + 'px' }">sda, 300 GB, widths not to scale</div>
      <div class="bd-fs" :class="{ 'bd-off': !fsShown }">
        <div class="bd-guide" :style="{ left: '800px', top: ROW_Y[0] + 80 + 'px', height: ROW_Y[1] - ROW_Y[0] - 80 + 'px' }" />
        <div class="bd-guide" :style="{ left: '1758px', top: ROW_Y[0] + 80 + 'px', height: ROW_Y[1] - ROW_Y[0] - 80 + 'px' }" />
        <div v-for="[n, x, w] in FS" :key="n" class="bd-cell bd-s" :style="{ left: x + 'px', top: ROW_Y[1] + 'px', width: w + 'px' }">{{ n }}</div>
        <div class="bd-note" :style="{ top: ROW_Y[1] + 86 + 'px' }">root file system in sda3</div>
      </div>
      <div class="bd-mark" :class="{ 'bd-off': !mark.on }" :style="{ transform: `translate(${mark.x}px, ${mark.y}px)`, width: mark.w + 'px' }" />

      <div v-for="(s, k) in STEPS" :key="s[0]" class="bd-step">
        <div class="bd-head" :class="{ 'bd-off': !shown(k + 1, 2) }">{{ s[0] }}</div>
        <template v-for="([a, b], n) in s[1]" :key="a">
          <div class="bd-label" :class="{ 'bd-off': !shown(k + 1, 2) }" :style="{ top: 360 + n * 66 + 'px' }">{{ a }}</div>
          <div class="bd-row" :class="{ 'bd-off': !shown(k + 1, 2) }" :style="{ top: 350 + n * 66 + 'px' }">{{ b }}</div>
        </template>
        <div class="bd-out" :class="{ 'bd-off': !shown(k + 1, 3) }">{{ s[2] }}</div>
      </div>
    </div>
  </Stepper>
</template>

<style>
.bd { position: relative; width: 1760px; height: 620px; font-family: var(--font-mono); }
.bd .bd-off { opacity: 0; }
.bd-cell { position: absolute; height: 80px; box-sizing: border-box; border: 2px solid #1a1a1a; color: #1a1a1a; display: flex; align-items: center; justify-content: center; font-size: 30px; white-space: nowrap; }
.bd-o { background: #aeacac; }
.bd-g { background: #adf0c7; }
.bd-s { background: #6eea9e; }
.bd-note { position: absolute; left: 0; font-family: var(--font-sans); font-size: 24px; line-height: 36px; color: var(--ink-muted); }
.bd-fs .bd-note { left: 800px; }
.bd-guide { position: absolute; width: 0; border-left: 2px dashed #333; }
.bd-fs { position: absolute; inset: 0; transition: opacity .4s; }
.bd-mark { position: absolute; left: 0; top: 0; height: 80px; box-sizing: border-box; border: 5px solid var(--accent); transition: opacity .3s; }
.bd-step { position: absolute; inset: 0; pointer-events: none; }
.bd-head { position: absolute; left: 0; top: 276px; font-family: var(--font-sans); font-size: 36px; font-weight: 700; color: var(--ink); white-space: nowrap; }
.bd-label { position: absolute; left: 0; font-size: 30px; line-height: 40px; color: var(--ink-muted); white-space: nowrap; }
.bd-row { position: absolute; left: 230px; width: 980px; height: 58px; box-sizing: border-box; border: 2px solid #1a1a1a; background: #e7e7e7; color: #1a1a1a; display: flex; align-items: center; padding-left: 24px; font-size: 30px; white-space: nowrap; }
.bd-out { position: absolute; left: 1250px; top: 350px; width: 510px; font-family: var(--font-sans); font-size: 40px; line-height: 54px; font-weight: 700; color: var(--accent-text); }
.bd :is(.bd-head, .bd-label, .bd-row, .bd-out) { transition: opacity .3s; }
@media (prefers-reduced-motion: no-preference) {
  .bd .bd-mark { transition: opacity .3s, transform .35s cubic-bezier(.4, 0, .2, 1), width .35s cubic-bezier(.4, 0, .2, 1); }
}
</style>
