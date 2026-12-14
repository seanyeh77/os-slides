<script setup>
import { computed } from 'vue'
import { useClicks } from '../utils/clicks.js'

// Step-by-step diagram frame: the slot receives s (1-based step), the caption and
// "Step x of y" sit under the drawing.
const props = defineProps({
  steps: { type: Number, default: 1 },
  captions: { type: Array, default: () => [] },
  width: { type: Number, default: 1400 },
  // One muted line under the figure: Chinese glosses of the English labels, and 示意圖 for example data.
  gloss: { type: String, default: '' },
})
const clk = useClicks('sd:' + props.captions.join('|'))
const s = computed(() => Math.min(clk.value, props.steps - 1) + 1)
</script>

<template>
  <div class="sd" :style="{ width: Math.max(width, 1400) + 'px', '--svg-w': width + 'px' }">
    <slot :s="s" />
    <div v-if="steps > 1 || captions.length" class="sd-foot">
      <!-- Every caption takes part in the layout, so the height is that of the longest one at every step. -->
      <div class="sd-caps">
        <p v-for="(c, k) in captions" :key="k" class="sd-cap" :class="{ cur: k === s - 1 }">{{ c }}</p>
      </div>
      <span v-if="steps > 1" class="sd-count">Step {{ s }} of {{ steps }}</span>
    </div>
    <p v-if="gloss" class="sd-gloss">{{ gloss }}</p>
  </div>
</template>

<style>
.sd-caps { display: grid; flex: 1; }
.sd-caps .sd-cap { grid-area: 1 / 1; visibility: hidden; }
.sd-caps .sd-cap.cur { visibility: visible; }
</style>
