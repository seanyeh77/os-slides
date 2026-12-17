/**
 * Condition variable: T1 waits until x is 0, T2 decrements x. pthread_cond_wait releases the mutex while T1 sleeps
 * and takes it again before it returns.
 */
import {makeScene2D} from '@motion-canvas/2d';
import {all, delay} from '@motion-canvas/core';
import {SyncStage} from '../components/syncStage';

export default makeScene2D(function* (view) {
  const s = new SyncStage(view, {
    title: 'Condition variable',
    shared: [
      {name: 'x', cells: ['1'], widest: '0'},
      {name: 'mutex', cells: ['free'], widest: 'free'},
    ],
    areas: ['Without mutex', 'Holding mutex', 'Waiting on cond'],
    procs: [{name: 'T1'}, {name: 'T2'}],
  });
  s.say('T1 要等 x 為 0 才行動，T2 負責把 x 減 1。');
  yield* s.step('T1 locks', 'T1 lock mutex，檢查 x：是 1，條件還不成立。');
  yield* all(s.go('T1', 1), delay(0.5, s.set('mutex', 'T1')), delay(1.1, s.info('T1', 'x is 1')));
  yield* s.step('T1 waits', 'T1 呼叫 wait：釋放 mutex 並 sleep，兩件事不可分割。');
  yield* all(s.go('T1', 2), delay(0.2, s.set('mutex', 'free')), delay(0.8, s.info('T1', 'asleep')));
  yield* s.step('T2 decrements', 'Mutex 已釋放，T2 才能 lock，把 x 減為 0。');
  yield* all(s.go('T2', 1), delay(0.5, s.set('mutex', 'T2')), delay(1.1, s.set('x', '0')));
  yield* s.step('T2 signals', 'T2 呼叫 signal 叫醒 T1，但 mutex 仍在 T2 手上，T1 還不能繼續。');
  yield* all(s.info('T2', 'signal'), delay(0.4, s.info('T1', 'awake')));
  yield* s.step('T2 unlocks', 'T2 unlock，T1 重新取得 mutex，wait 才 return。');
  yield* all(s.go('T2', 0), s.info('T2', ''), delay(0.4, s.set('mutex', 'free')), delay(1.0, all(s.go('T1', 1), delay(0.5, s.set('mutex', 'T1')))));
  yield* s.step('T1 acts', 'T1 再檢查一次：x 為 0，執行動作，最後 unlock。');
  yield* all(s.info('T1', 'x is 0'), delay(0.9, s.go('T1', 0)), delay(1.2, s.set('mutex', 'free')));
});
