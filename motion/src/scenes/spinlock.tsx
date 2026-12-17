/** Busy-waiting semaphore with S = 2: wait spins while S <= 0, then S--; signal does S++. */
import {makeScene2D} from '@motion-canvas/2d';
import {all, delay} from '@motion-canvas/core';
import {SyncStage} from '../components/syncStage';

export default makeScene2D(function* (view) {
  const s = new SyncStage(view, {
    title: 'Semaphore as a spinlock',
    shared: [{name: 'S', cells: ['2'], widest: '0'}],
    areas: ['Not using', 'Spinning in wait', 'Using a resource'],
    procs: [{name: 'P0'}, {name: 'P1'}, {name: 'P2'}],
  });
  s.say('S 是可用資源的數量，初始為 2。');
  yield* s.step('P0 wait', 'P0 wait：S 大於 0，減為 1，取得資源。');
  yield* all(s.go('P0', 2, 1.2), delay(0.5, s.set('S', '1')));
  yield* s.step('P1 wait', 'P1 wait：S 仍大於 0，減為 0，也取得資源。');
  yield* all(s.go('P1', 2, 1.2), delay(0.5, s.set('S', '0')));
  yield* s.step('P2 wait', 'P2 wait：S 為 0，在迴圈中反覆檢查 S，一直佔用 CPU，這就是 busy waiting。');
  yield* s.go('P2', 1);
  yield* s.check('P2');
  yield* s.check('P2');
  yield* s.step('P0 signal', 'P0 歸還資源，signal 把 S 加為 1。');
  yield* all(s.go('P0', 0, 1.2), delay(0.5, s.set('S', '1')));
  yield* s.step('P2 continues', 'P2 發現 S 大於 0，離開迴圈，把 S 減為 0，取得資源。');
  yield* all(s.go('P2', 2), delay(0.3, s.set('S', '0')));
});
