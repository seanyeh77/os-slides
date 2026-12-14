<script setup>
// The five process states and their transitions. lines: { name: [step, seq] }, when a transition is
// drawn (default: step 1). marks as in Dg; the ids are the state names in lower case.
const props = defineProps({ steps: Number, captions: Array, lines: { type: Object, default: () => ({}) }, marks: Array })
const W = 220, H = 84, Y = 40, YW = 330
const boxes = [
  ['New', 0, Y, 'node'], ['Ready', 420, Y, 'svc'], ['Running', 880, Y, 'bar'], ['Terminated', 1280, Y, 'node'], ['Waiting', 640, YW, 'node'],
].map(([t, x, y, c]) => ({ id: t.toLowerCase(), x, y, w: W, h: H, c, t, b: true }))
const transitions = [
  ['admitted', [[222, 82], [416, 82]], 319, 66],
  ['dispatch', [[642, 82], [876, 82]], 759, 66],
  ['exit', [[1102, 82], [1276, 82]], 1189, 66],
  ['I/O wait', [[1040, 126], [1040, 372], [864, 372]], 952, 360],
  ['I/O done', [[638, 372], [480, 372], [480, 128]], 559, 360],
  ['interrupt', [[940, 126], [940, 210], [600, 210], [600, 128]], 770, 198],
].map(([t, p, x, y]) => ({ t, p, x, y, from: props.lines[t]?.[0] ?? 1, seq: props.lines[t]?.[1] ?? 0 }))
const lines = transitions.map(({ p, from, seq }) => ({ p, from, seq }))
const labels = transitions.map(({ t, x, y, from, seq }) => ({ t, x, y, from, seq }))
</script>

<template>
  <Dg draw :w="1500" :h="436" :steps="steps" :captions="captions" :boxes="boxes" :lines="lines" :labels="labels" :marks="marks" label="Process states" />
</template>
