/** A semaphore that starts at 0 orders two statements: S2 of P2 runs after S1 of P1. */
import {makeScene2D} from '@motion-canvas/2d';
import {all, delay} from '@motion-canvas/core';
import {SyncStage} from '../components/syncStage';

export default makeScene2D(function* (view) {
  const s = new SyncStage(view, {
    title: 'Ordering with a semaphore',
    shared: [{name: 'sync', cells: ['0'], widest: '0'}],
    areas: ['Not running', 'Waiting on sync', 'Running'],
    procs: [{name: 'P1', info: 'S1'}, {name: 'P2', info: 'S2'}],
  });
  s.say('目標是 S1 先執行，S2 後執行。sync 初始為 0，這裡用 busy waiting 版，值不會小於 0。');
  yield* s.step('P2 waits', 'P2 先執行 wait(sync)，但 sync 為 0，所以 P2 等待，S2 還沒執行。');
  yield* s.go('P2', 1);
  yield* s.check('P2');
  yield* s.step('P1 runs S1', 'P1 不用等待，直接執行 S1。');
  yield* s.go('P1', 2, 1.2);
  yield* s.step('P1 signals', 'P1 做完 S1 後執行 signal(sync)，sync 加為 1。');
  yield* all(s.info('P1', 'S1 done'), delay(0.4, s.set('sync', '1')));
  yield* s.step('P2 runs S2', 'P2 的 wait 通過，sync 減回 0，開始執行 S2。');
  yield* all(s.go('P1', 0, 1.2), delay(1.0, all(s.set('sync', '0'), s.go('P2', 2))));
});
