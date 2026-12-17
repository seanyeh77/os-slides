/** Strict alternation: shared int turn = 0. Pi enters only when turn == i and gives the turn away when it leaves. */
import {makeScene2D} from '@motion-canvas/2d';
import {all, delay} from '@motion-canvas/core';
import {SyncStage} from '../components/syncStage';

export default makeScene2D(function* (view) {
  const s = new SyncStage(view, {
    title: 'Taking turns',
    shared: [{name: 'turn', cells: ['0'], widest: '0'}],
    areas: ['Remainder section', 'Entry section', 'Critical section'],
    procs: [{name: 'P0'}, {name: 'P1'}],
  });
  s.say('turn 初始為 0，表示輪到 P0。');
  yield* s.step('P1 arrives', 'P1 先到，但 turn 是 0，P1 只能等待，反覆檢查 turn。');
  yield* s.go('P1', 1);
  yield* s.check('P1');
  yield* s.step('P0 enters', 'P0 檢查 turn 為 0，輪到自己，P0 進入 CS。');
  yield* s.go('P0', 2, 1.2);
  yield* s.step('P0 leaves', 'P0 離開時把 turn 設為 1，交給 P1，P1 進入 CS。');
  yield* all(s.go('P0', 0, 1.2), delay(0.5, s.set('turn', '1')), delay(1.3, s.go('P1', 2)));
  yield* s.step('P1 leaves', 'P1 離開時把 turn 設回 0，又輪到 P0。');
  yield* all(s.go('P1', 0, 1.2), delay(0.5, s.set('turn', '0')));
});
