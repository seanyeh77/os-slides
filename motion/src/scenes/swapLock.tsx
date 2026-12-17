/** Swap lock: each process exchanges its own key (TRUE) with lock until the key comes back FALSE. */
import {makeScene2D} from '@motion-canvas/2d';
import {all, delay} from '@motion-canvas/core';
import {SyncStage} from '../components/syncStage';

export default makeScene2D(function* (view) {
  const s = new SyncStage(view, {
    title: 'Swap',
    shared: [{name: 'lock', cells: ['FALSE'], widest: 'FALSE'}],
    areas: ['Remainder section', 'Entry section', 'Critical section'],
    procs: [{name: 'P0', info: 'key TRUE'}, {name: 'P1', info: 'key TRUE'}],
  });
  s.say('每個 process 有自己的 key，先設為 TRUE，再與共用的 lock 交換，整個動作不可分割。lock 為 FALSE 表示沒人上鎖。');
  yield* s.step('P0 swaps', 'P0 的 key 與 lock 交換：key 變 FALSE，lock 變 TRUE，P0 進入 CS。');
  yield* s.go('P0', 1, 0.6);
  yield* all(s.info('P0', 'key FALSE'), s.set('lock', 'TRUE'));
  yield* s.go('P0', 2, 0.6);
  yield* s.step('P1 swaps', 'P1 交換後 key 仍是 TRUE，表示有人在 CS，留在迴圈中重試。');
  yield* s.go('P1', 1, 0.6);
  yield* all(s.info('P1', 'key TRUE'), s.set('lock', 'TRUE'));
  yield* s.step('P0 unlocks', 'P0 離開 CS，把 lock 設回 FALSE。');
  yield* all(s.go('P0', 0, 1.2), delay(0.5, s.set('lock', 'FALSE')));
  yield* s.step('P1 swaps again', 'P1 再交換一次，key 變 FALSE，P1 進入 CS，lock 又變 TRUE。');
  yield* all(s.info('P1', 'key FALSE'), s.set('lock', 'TRUE'));
  yield* s.go('P1', 2, 0.6);
});
