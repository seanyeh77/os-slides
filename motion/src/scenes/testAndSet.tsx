/** TestAndSet lock: it returns the old value of lock and sets lock to TRUE in one atomic instruction. */
import {makeScene2D} from '@motion-canvas/2d';
import {all, delay} from '@motion-canvas/core';
import {SyncStage} from '../components/syncStage';

export default makeScene2D(function* (view) {
  const s = new SyncStage(view, {
    title: 'TestAndSet',
    shared: [{name: 'lock', cells: ['FALSE'], widest: 'FALSE'}],
    areas: ['Remainder section', 'Entry section', 'Critical section'],
    procs: [{name: 'P0'}, {name: 'P1'}],
  });
  s.say('TestAndSet 取回 lock 的舊值，同時把 lock 設為 TRUE，整個動作不可分割。');
  yield* s.step('P0 gets FALSE', 'P0 取回 FALSE，表示原本沒人上鎖；lock 變 TRUE，P0 進入 CS。');
  yield* s.go('P0', 1, 0.6);
  yield* all(s.read('lock', 'FALSE', 'P0'), s.set('lock', 'TRUE'));
  yield* s.go('P0', 2, 0.6);
  yield* s.step('P1 gets TRUE', 'P1 取回 TRUE，表示有人在 CS；lock 仍是 TRUE，P1 在迴圈中重試。');
  yield* s.go('P1', 1, 0.6);
  yield* all(s.read('lock', 'TRUE', 'P1'), s.set('lock', 'TRUE'));
  yield* s.step('P0 unlocks', 'P0 離開 CS，把 lock 設回 FALSE。');
  yield* all(s.go('P0', 0, 1.2), s.info('P0', ''), delay(0.5, s.set('lock', 'FALSE')));
  yield* s.step('P1 gets FALSE', 'P1 再試一次，這次取回 FALSE，P1 進入 CS，lock 又變 TRUE。');
  yield* all(s.read('lock', 'FALSE', 'P1'), s.set('lock', 'TRUE'));
  yield* s.go('P1', 2, 0.6);
});
