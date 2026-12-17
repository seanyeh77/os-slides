/**
 * First readers-writers: the first reader takes wrt, the last one gives it back, a writer needs wrt.
 * R1 reads, W has to wait, R2 comes later but reads at once. mutex only protects readcount and is not drawn.
 */
import {makeScene2D} from '@motion-canvas/2d';
import {all, delay} from '@motion-canvas/core';
import {SyncStage} from '../components/syncStage';

export default makeScene2D(function* (view) {
  const s = new SyncStage(view, {
    title: 'First readers-writers',
    shared: [
      {name: 'readcount', cells: ['0'], widest: '0'},
      {name: 'wrt', cells: ['1'], widest: '0'},
    ],
    areas: ['Not accessing', 'Waiting on wrt', 'Accessing the data'],
    procs: [{name: 'R1'}, {name: 'W'}, {name: 'R2'}],
  });
  s.say('readcount 是正在讀的 reader 數；wrt 為 1 表示資料沒有人使用，這裡用 busy waiting 版，值不會小於 0。');
  yield* s.step('R1 reads', 'R1 是第一個 reader：readcount 加為 1，並對 wrt 執行 wait，wrt 減為 0。');
  yield* all(s.go('R1', 2, 1.2), delay(0.2, s.set('readcount', '1')), delay(0.7, s.set('wrt', '0')));
  yield* s.step('W waits', 'W 也對 wrt 執行 wait，但 wrt 為 0，W 只能等待。');
  yield* s.go('W', 1);
  yield* s.check('W');
  yield* s.step('R2 reads', 'R2 不是第一個 reader，不用碰 wrt：readcount 加為 2，直接進來讀，排在 W 前面。');
  yield* all(s.go('R2', 2, 1.2), delay(0.5, s.set('readcount', '2')));
  yield* s.step('R1 leaves', 'R1 離開，readcount 減為 1，還有人在讀，W 繼續等待。');
  yield* all(s.go('R1', 0, 1.2), delay(0.5, s.set('readcount', '1')), delay(1.2, s.check('W')));
  yield* s.step('W writes', 'R2 是最後一個 reader：readcount 歸 0，signal 把 wrt 加為 1，W 取得 wrt 開始寫。');
  yield* all(
    s.go('R2', 0, 1.2),
    delay(0.4, s.set('readcount', '0')),
    delay(0.9, s.set('wrt', '1')),
    delay(1.6, all(s.go('W', 2), s.set('wrt', '0'))),
  );
});
