/** Bakery algorithm, three processes: P0 takes number 1; P1 and P2 take numbers together and both get 2. */
import {makeScene2D} from '@motion-canvas/2d';
import {all, delay} from '@motion-canvas/core';
import {SyncStage} from '../components/syncStage';

export default makeScene2D(function* (view) {
  const s = new SyncStage(view, {
    title: 'Bakery algorithm',
    shared: [
      {name: 'choosing', cells: ['F', 'F', 'F'], widest: 'F'},
      {name: 'num', cells: ['0', '0', '0'], widest: '0'},
    ],
    areas: ['Remainder section', 'Entry section', 'Critical section'],
    procs: [{name: 'P0'}, {name: 'P1'}, {name: 'P2'}],
  });
  s.say('choosing[i] 為 T 表示 Pi 正在拿號碼，num[i] 為 0 表示沒有號碼。');
  yield* s.step('P0 takes 1', 'P0 拿號碼：目前最大的是 0，加 1 得到 1。');
  yield* all(s.go('P0', 1), delay(0.3, s.set('choosing', 'T', 0)), delay(1.0, s.set('num', '1', 0)), delay(1.7, s.set('choosing', 'F', 0)));
  yield* s.step('P1 and P2 choose', 'P1 與 P2 同時開始拿號碼，P0 必須等它們拿完才能比較。');
  yield* all(s.go('P1', 1), s.go('P2', 1), delay(0.5, all(s.set('choosing', 'T', 1), s.set('choosing', 'T', 2))), delay(1.0, s.check('P0')));
  yield* s.step('P1 and P2 take 2', '兩者都看到最大號碼是 1，都拿到 2，拿完後 choosing 回到 F。');
  yield* all(s.set('num', '2', 1), s.set('num', '2', 2), delay(0.7, all(s.set('choosing', 'F', 1), s.set('choosing', 'F', 2))));
  yield* s.step('P0 enters', '比較 (num, i)，號碼小的先進入。(1, 0) 最小，P0 進入 CS，其他人等待。');
  yield* s.go('P0', 2);
  yield* s.step('P1 enters', 'P0 離開，num[0] 歸 0；P1 與 P2 號碼相同，編號小的 P1 先進入。');
  yield* all(s.go('P0', 0, 1.2), delay(0.5, s.set('num', '0', 0)), delay(1.3, s.go('P1', 2)));
  yield* s.step('P2 enters', 'P1 離開，num[1] 歸 0，P2 進入 CS。');
  yield* all(s.go('P1', 0, 1.2), delay(0.5, s.set('num', '0', 1)), delay(1.3, s.go('P2', 2)));
});
