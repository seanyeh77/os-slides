/**
 * Non-busy-waiting semaphore, S.value starts at 1, waiting list S.L is FIFO.
 * wait(): value - 1, block when it goes below 0. signal(): value + 1, wake the head of S.L
 * when the value is still 0 or less. P0, P1, P2 call wait; then P0 and P1 call signal.
 */
import {Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, createSignal} from '@motion-canvas/core';
import {COLOR, FONT, STROKE, SHOW_CAPTIONS} from '../theme';
import {FONT_FAMILY, Label} from '../components/parts';
import {step, flash, swapText} from '../components/motion';
import {addProc, Area, move, TOKEN, type Proc} from '../components/os';

const MONO = '"Geist Mono", "JetBrains Mono", Menlo, monospace';
const START_X = -760;
const START_Y = [-280, -150, -20];
const S = {x: -150, y: -360, w: 380, h: 110};
const QUEUE = {x: -40, y: 160, w: 580, h: 130};
const slotX = (k: number) => QUEUE.x - QUEUE.w / 2 + 20 + TOKEN.w / 2 + k * (TOKEN.w + 20);
const CS = {x: 640, y: -160, w: 380, h: 170};
const EXIT = {y: 350, xs: [520, 790]};

export default makeScene2D(function* (view) {
  view.fill(COLOR.page);
  const value = createSignal(1);
  const sBox = createRef<Rect>();
  const valueText = createRef<Txt>();
  const layer = createRef<Node>();
  const caption = createRef<Txt>();

  view.add(
    <Node>
      {SHOW_CAPTIONS ? (
        <Label text="Blocking semaphore" fontSize={FONT.title} fontWeight={600} x={-900} y={-490} offset={[-1, 0]} />
      ) : null}
      <Label text="Processes" fontSize={FONT.label} fontWeight={600} x={START_X - TOKEN.w / 2} y={START_Y[0] - TOKEN.h / 2 - 32} offset={[-1, 0]} />
      <Label text="Semaphore S" fontSize={FONT.label} fontWeight={600} x={S.x - S.w / 2} y={S.y - S.h / 2 - 32} offset={[-1, 0]} />
      <Rect ref={sBox} x={S.x} y={S.y} width={S.w} height={S.h} fill={COLOR.storage} stroke={COLOR.ink} lineWidth={STROKE}
        layout direction="row" justifyContent="space-between" alignItems="center" padding={[0, 28]}>
        <Txt text="S.value" fontFamily={MONO} fontSize={FONT.label} fontWeight={600} fill={COLOR.ink} />
        {/* layout={false}: outside the row layout so swapText can move it. */}
        <Txt ref={valueText} layout={false} text={String(value())} x={S.w / 2 - 28} offset={[1, 0]} fontFamily={MONO} fontSize={FONT.label} fill={COLOR.ink} />
      </Rect>
      <Area title="S.L  waiting list" x={QUEUE.x} y={QUEUE.y} width={QUEUE.w} height={QUEUE.h} />
      <Area title="Critical section" x={CS.x} y={CS.y} width={CS.w} height={CS.h} />
      <Label text="Remainder section" fontSize={FONT.label} fontWeight={600} x={EXIT.xs[0] - TOKEN.w / 2} y={EXIT.y - TOKEN.h / 2 - 32} offset={[-1, 0]} />
      <Node ref={layer} />
      {SHOW_CAPTIONS ? (
        <Txt ref={caption} text="" fontFamily={FONT_FAMILY} fontSize={FONT.caption} fill={COLOR.dim} x={-900} y={490} offset={[-1, 0]} />
      ) : null}
    </Node>,
  );
  const say = (s: string) => (caption() ? caption().text(s) : undefined);

  const P: Proc[] = ['P0', 'P1', 'P2'].map((n, i) => addProc(layer(), n, [START_X, START_Y[i]], 0, {showValue: false}));
  const waiting: Proc[] = [];

  // Paths run through a lane between the process column and the boxes, so no token crosses another.
  const LANE_X = -575;
  const ROW_TOP = S.y + S.h / 2 + 75; // horizontal lane under the semaphore box

  function* waitCall(p: Proc, i: number) {
    value(value() - 1); // an integer: swap to the next value, never tween through fractions
    yield* all(swapText(valueText(), String(value())), flash(sBox(), COLOR.storage));
    const from = p.rect().position();
    if (value() >= 0) {
      yield* move(p.rect(), [[from.x, from.y], [LANE_X, from.y], [LANE_X, ROW_TOP], [CS.x, ROW_TOP], [CS.x, CS.y]], 1.0);
    } else {
      const sx = slotX(waiting.length);
      waiting.push(p);
      const below = QUEUE.y + QUEUE.h / 2 + 65; // enter S.L from below, never across a waiting token
      yield* move(p.rect(), [[from.x, from.y], [LANE_X, from.y], [LANE_X, below], [sx, below], [sx, QUEUE.y]], 1.0);
    }
  }

  let exits = 0;
  function* signalCall(p: Proc) {
    // The process leaves the critical section, the value goes up, the head of S.L is woken.
    const here = p.rect().position();
    value(value() + 1);
    yield* all(
      move(p.rect(), [[here.x, here.y], [here.x, EXIT.y - 140], [EXIT.xs[exits], EXIT.y - 140], [EXIT.xs[exits++], EXIT.y]], 0.7),
      swapText(valueText(), String(value())),
      flash(sBox(), COLOR.storage),
    );
    if (waiting.length) {
      const w = waiting.shift()!;
      const at = w.rect().position();
      yield* all(
        move(w.rect(), [[at.x, at.y], [at.x, ROW_TOP + 70], [CS.x - 80, ROW_TOP + 70], [CS.x - 80, CS.y], [CS.x, CS.y]], 1.0),
        ...waiting.map((q, k) => q.rect().position.x(slotX(k), 0.4)),
      );
    }
  }

  say('S.value 初始為 1，三個 process 依序呼叫 wait(S)。');
  yield* step('P0 wait');
  say('P0 wait：value 1 減為 0，不小於 0，直接進入 critical section。');
  yield* waitCall(P[0], 0);
  yield* step('P1 wait');
  say('P1 wait：value 減為 -1，小於 0，P1 進入 S.L 並 block，不佔用 CPU。');
  yield* waitCall(P[1], 1);
  yield* step('P2 wait');
  say('P2 wait：value 減為 -2，P2 排在 P1 後面。value 為 -2 表示 2 個 process 在等。');
  yield* waitCall(P[2], 2);
  yield* step('P0 signal');
  say('P0 signal：value 加為 -1，仍小於等於 0，叫醒 S.L 的第一個：P1。');
  yield* signalCall(P[0]);
  yield* step('P1 signal');
  say('P1 signal：value 加為 0，叫醒 P2。');
  yield* signalCall(P[1]);
});
