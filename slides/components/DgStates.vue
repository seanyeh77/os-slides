<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

// Process states and the four moments a CPU scheduling decision can happen.
// Step 1 shows the diagram; steps 2 to 5 highlight decision points 1 to 4.
defineProps({ captions: Array })
const { $clicks } = useSlideContext()
const s = computed(() => Math.min($clicks.value, 4) + 1)
const on = (k) => s.value === k + 1
</script>

<template>
  <Stepper :steps="5" :captions="captions" :width="1508" v-slot>
    <svg viewBox="-4 -4 1508 444" role="img" aria-label="Process states">
      <rect x="0" y="40" width="220" height="84" class="node" />
      <text x="110" y="92" text-anchor="middle" class="b">New</text>
      <rect x="420" y="40" width="220" height="84" class="svc" />
      <text x="530" y="92" text-anchor="middle" class="b">Ready</text>
      <rect x="880" y="40" width="220" height="84" class="bar" />
      <text x="990" y="92" text-anchor="middle" class="b">Running</text>
      <rect x="1280" y="40" width="220" height="84" class="node" />
      <text x="1390" y="92" text-anchor="middle" class="b">Terminated</text>
      <rect x="640" y="330" width="220" height="84" class="node" />
      <text x="750" y="382" text-anchor="middle" class="b">Waiting</text>

      <path d="M222 82H416" class="ln" marker-end="url(#ah-st)" />
      <text x="319" y="66" text-anchor="middle">admitted</text>
      <path d="M642 82H876" class="ln" marker-end="url(#ah-st)" />
      <text x="759" y="66" text-anchor="middle">dispatch</text>

      <path d="M1102 82H1276" class="ln" :class="{ hl: on(4) }" marker-end="url(#ah-st)" />
      <text x="1189" y="66" text-anchor="middle">exit</text>
      <path d="M1040 126V372H864" class="ln" :class="{ hl: on(1) }" marker-end="url(#ah-st)" />
      <text x="952" y="360" text-anchor="middle">I/O wait</text>
      <path d="M940 126V210H600V128" class="ln" :class="{ hl: on(2) }" marker-end="url(#ah-st)" />
      <text x="770" y="198" text-anchor="middle">interrupt</text>
      <path d="M638 372H480V128" class="ln" :class="{ hl: on(3) }" marker-end="url(#ah-st)" />
      <text x="559" y="360" text-anchor="middle">I/O done</text>
      <defs><marker id="ah-st" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto"><path d="M0 0L10 5L0 10z" fill="#333333" /></marker></defs>
    </svg>
  </Stepper>
</template>
