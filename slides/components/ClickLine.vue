<script setup>
import { computed } from 'vue'
import { useClicks } from '../utils/clicks.js'
import TypeText from './TypeText.vue'

// One line on the slide body that changes with the clicks, for a question and its answer.
// lines[k] is shown at click k (the last one stays); a line starting with '!' is an answer, drawn in the
// accent color without the '!'. It takes no clicks of its own: set `clicks` in the frontmatter.
// <ClickLine :lines="['整個迴圈都包在 CS 內，結果正確嗎？', '!錯誤：...']" />
const props = defineProps({ lines: { type: Array, required: true } })
const clk = useClicks('cl:' + props.lines.join('|'))
const now = computed(() => props.lines[Math.min(clk.value, props.lines.length - 1)] ?? '')
const answer = computed(() => now.value.startsWith('!'))
</script>

<template>
  <p class="cl-line" :class="{ 'cl-answer': answer }"><TypeText :text="answer ? now.slice(1) : now" /></p>
</template>

<style>
.cl-line { margin: 0; font-size: 40px; line-height: 1.4; font-weight: 600; color: var(--ink); min-height: 56px; transition: color .3s; }
.cl-line.cl-answer { color: var(--accent-text); }
</style>
