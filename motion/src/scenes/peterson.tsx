/**
 * Peterson's solution with both processes interested at once: flag[0], turn = 1, flag[1], turn = 0.
 * The last write of turn lets P0 go first.
 */
import {makeScene2D} from '@motion-canvas/2d';
import {all, delay} from '@motion-canvas/core';
import {SyncStage} from '../components/syncStage';

export default makeScene2D(function* (view) {
  const s = new SyncStage(view, {
    title: "Peterson's solution",
    shared: [
      {name: 'flag', cells: ['FALSE', 'FALSE'], widest: 'FALSE'},
      {name: 'turn', cells: ['0'], widest: '0'},
    ],
    areas: ['Remainder section', 'Entry section', 'Critical section'],
    procs: [{name: 'P0'}, {name: 'P1'}],
  });
  s.say('flag[i] 表示 Pi 想進入 CS，turn 表示同時想進入時由誰先。');
  yield* s.step('P0 raises its flag', 'P0 想進入，先把 flag[0] 設為 TRUE。');
  yield* all(s.go('P0', 1), delay(0.5, s.set('flag', 'TRUE', 0)));
  yield* s.step('P1 raises its flag', 'P1 也想進入，把 flag[1] 設為 TRUE。');
  yield* all(s.go('P1', 1), delay(0.5, s.set('flag', 'TRUE', 1)));
  yield* s.step('P0 yields', 'P0 把 turn 設為 1，讓 P1 先。');
  yield* all(s.check('P0'), delay(0.2, s.set('turn', '1')));
  yield* s.step('P1 yields', 'P1 把 turn 設為 0，讓 P0 先，蓋掉 P0 寫的 1。');
  yield* all(s.check('P1'), delay(0.2, s.set('turn', '0')));
  yield* s.step('P0 enters', '對方的 flag 為 TRUE 且 turn 是對方時才等待。turn 為 0，所以 P0 進入 CS，P1 等待。');
  yield* all(s.go('P0', 2), delay(0.8, s.check('P1')));
  yield* s.step('P0 leaves', 'P0 離開時把 flag[0] 設為 FALSE，P1 進入 CS。');
  yield* all(s.go('P0', 0, 1.2), delay(0.5, s.set('flag', 'FALSE', 0)), delay(1.3, s.go('P1', 2)));
});
