<script setup>
// Five philosophers around a table, one chopstick between two neighbours: the stage slot of SyncCode.
//   states  per step, the state of P0 to P4; a philosopher that eats holds the chopsticks on both sides
//   now     per step, the philosophers framed in the accent
const props = defineProps({ s: Number, states: Array, now: Array })
const W = 740, H = 610, CW = 218, CH = 72
// centres of P0 to P4, clockwise from the top; stick i lies between Pi and Pi+1
const seat = [[370, 42], [628, 220], [540, 500], [200, 500], [112, 220]]
const rest = [[520, 130], [600, 370], [370, 500], [140, 370], [220, 130]]
const of = (i) => props.states[props.s - 1][i]
// [x, y] of stick k: beside the card of the neighbour that eats, on the side of the table, else between both
function stick(k) {
  for (const [i, n] of [[k, 1], [(k + 1) % 5, 0]]) {
    if (of(i) !== 'eating') continue
    const [x, y] = seat[i]
    return [x - 14 + n * 28, y + (y > 300 ? -1 : 1) * (CH / 2 + 46)]
  }
  return rest[k]
}
</script>

<template>
  <div class="dt" :style="{ width: W + 'px', height: H + 'px' }">
    <i v-for="k in 5" :key="k" class="dt-stick" :style="{ transform: `translate(${stick(k - 1)[0] - 5}px, ${stick(k - 1)[1] - 36}px)` }" />
    <div v-for="(p, i) in seat" :key="i" class="sc-proc dt-card" :class="[of(i), { now: now[s - 1].includes(i) }]"
      :style="{ left: p[0] - CW / 2 + 'px', top: p[1] - CH / 2 + 'px', width: CW + 'px', height: CH + 'px' }">
      <b>P{{ i }}</b><span><TypeText :text="of(i)" /></span>
    </div>
  </div>
</template>

<style>
.dt { position: relative; }
.dt-stick { position: absolute; left: 0; top: 0; width: 10px; height: 72px; background: #1a1a1a; transition: transform .7s ease-in-out; }
.dt-card { transition: background-color .35s, border-color .35s, box-shadow .35s; }
.dt-card.thinking { background: #e7e7e7; }
.dt-card.eating { background: #6eea9e; }
</style>
