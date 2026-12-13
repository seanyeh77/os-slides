/**
 * Round Robin with a 20 ms time quantum: P1 53, P2 17, P3 68, P4 24 ms, all arriving at 0 ms.
 * The head of the ready queue moves to the CPU, runs at most one quantum (its remaining time
 * counts down while its Gantt segment grows), then goes back to the tail or to Done.
 * Steps follow the deck: round 1, round 2, P1 finishes, P3 finishes.
 */
import {Line, Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, createSignal, delay, linear, type ThreadGenerator} from '@motion-canvas/core';
import {COLOR, FONT, STROKE, SHOW_CAPTIONS} from '../theme';
import {FONT_FAMILY, Label} from '../components/parts';
import {step, flash} from '../components/motion';
import {addProc, Area, move, type Proc} from '../components/os';

const Q = 20;
const BURST: [string, number][] = [['P1', 53], ['P2', 17], ['P3', 68], ['P4', 24]];
const TOTAL = 162;

// Layout: ready queue (top left), CPU (top right), Done row (middle), Gantt chart (bottom).
const ROW_Q = -290;
const ROW_DONE = -90;
const SLOT_X = [-765, -495, -225, 45];
const CPU = {x: 470, y: ROW_Q, w: 330, h: 140};
const LIFT = ROW_Q - 125; // tokens travel above the queue row
const G = {x0: -900, w: 1800, y: 170, h: 110};
const gx = (t: number) => G.x0 + (t / TOTAL) * G.w;

export default makeScene2D(function* (view) {
  view.fill(COLOR.page);
  const procs = createRef<Node>();
  const gantt = createRef<Node>();
  const caption = createRef<Txt>();
  const cpuBox = createRef<Rect>();
  const clock = createSignal(0);

  view.add(
    <Node>
      {SHOW_CAPTIONS ? (
        <Label text="Round Robin, quantum 20 ms" fontSize={FONT.title} x={-900} y={-490} offset={[-1, 0]} fontWeight={600} />
      ) : null}
      <Area title="Ready queue" x={-360} y={ROW_Q} width={1080} height={130} />
      <Area title="Done" x={-360} y={ROW_DONE} width={1080} height={130} fill={COLOR.page} />
      <Area title="CPU" x={CPU.x} y={CPU.y} width={CPU.w} height={CPU.h} refBox={cpuBox} />
      <Txt
        text={() => `t = ${Math.round(clock())} ms`}
        fontFamily={FONT_FAMILY}
        fontSize={FONT.label}
        fill={COLOR.ink}
        x={CPU.x + CPU.w / 2 + 40}
        y={CPU.y}
        offset={[-1, 0]}
      />
      <Label text="Gantt chart" fontSize={FONT.label} fontWeight={600} x={G.x0} y={G.y - G.h / 2 - 32} offset={[-1, 0]} />
      <Rect x={G.x0 + G.w / 2} y={G.y} width={G.w} height={G.h} fill={COLOR.page} stroke={COLOR.ink} lineWidth={STROKE} />
      <Node ref={gantt} />
      <Node ref={procs} />
      {SHOW_CAPTIONS ? (
        <Txt ref={caption} text="" fontFamily={FONT_FAMILY} fontSize={FONT.caption} fill={COLOR.dim} x={-900} y={470} offset={[-1, 0]} />
      ) : null}
    </Node>,
  );

  // Tick at time 0.
  const ticks: number[] = [];
  function addTick(t: number) {
    const close = ticks.length > 0 && gx(t) - gx(ticks[ticks.length - 1]) < 80;
    const row = close && ticks.length % 2 === 1 ? 1 : 0;
    ticks.push(t);
    const tick = (
      <Node opacity={0}>
        <Line points={[[gx(t), G.y + G.h / 2], [gx(t), G.y + G.h / 2 + 16 + row * 40]]} stroke={COLOR.ink} lineWidth={STROKE} />
        <Txt text={String(t)} fontFamily={FONT_FAMILY} fontSize={FONT.caption} fill={COLOR.ink} x={gx(t)} y={G.y + G.h / 2 + 40 + row * 40} />
      </Node>
    ) as Node;
    gantt().add(tick);
    return tick.opacity(1, 0.2);
  }
  yield* addTick(0);

  // Ready queue holds the processes in order.
  const queue: Proc[] = BURST.map(([n, b], i) => addProc(procs(), n, [SLOT_X[i], ROW_Q], b));
  for (const p of queue) p.rect().opacity(0);
  let doneCount = 0;

  yield* all(...queue.map((p, i) => delay(i * 0.12, p.rect().opacity(1, 0.25))));

  const say = (s: string) => (caption() ? caption().text(s) : undefined);

  /** Dispatch the head of the ready queue for one quantum (or less). */
  function* dispatch(): ThreadGenerator {
    const p = queue.shift()!;
    const from = p.rect().position();
    // Head to the CPU (over the queue), the rest of the queue shifts left.
    yield* all(
      move(p.rect(), [[from.x, from.y], [from.x, LIFT], [CPU.x, LIFT], [CPU.x, CPU.y]], 0.7),
      ...queue.map((q, i) => q.rect().position.x(SLOT_X[i], 0.4)),
    );
    const run = Math.min(Q, p.value());
    const t0 = clock();
    const seg = createRef<Rect>();
    const segLabel = createRef<Txt>();
    gantt().add(
      <Node>
        <Rect ref={seg} x={gx(t0)} y={G.y} width={0} height={G.h} offset={[-1, 0]} fill={COLOR.service} stroke={COLOR.ink} lineWidth={STROKE} />
        <Txt ref={segLabel} text={p.name} fontFamily={FONT_FAMILY} fontSize={FONT.caption} fontWeight={600} fill={COLOR.ink}
          x={(gx(t0) + gx(t0 + run)) / 2} y={G.y} opacity={0} />
      </Node>,
    );
    const runFor = 0.35 + run * 0.02;
    yield* all(
      p.value(p.value() - run, runFor, linear),
      clock(t0 + run, runFor, linear),
      seg().width(gx(t0 + run) - gx(t0), runFor, linear),
      delay(runFor * 0.5, segLabel().opacity(1, 0.2)),
    );
    yield* addTick(t0 + run);
    const here = p.rect().position();
    if (p.value() <= 0) {
      // Finished: down to the Done row, filled from the left so the path never crosses a token.
      const dx = SLOT_X[doneCount++];
      yield* all(
        flash(p.rect(), COLOR.node),
        move(p.rect(), [[here.x, here.y], [here.x, ROW_DONE], [dx, ROW_DONE]], 0.7),
      );
    } else {
      // Quantum used up: back to the tail of the ready queue.
      const tx = SLOT_X[queue.length];
      queue.push(p);
      yield* move(p.rect(), [[here.x, here.y], [here.x, LIFT], [tx, LIFT], [tx, ROW_Q]], 0.7);
    }
  }

  say('四個 process 都在 0 ms 到達，依序排在 ready queue。');
  yield* step('round 1');
  say('第一輪：每人最多 20 ms，P2 只需 17 ms，提早結束。');
  for (let i = 0; i < 4; i++) yield* dispatch();
  yield* step('round 2');
  say('第二輪：P1、P3 再各用 20 ms，P4 剩 4 ms 用完結束。');
  for (let i = 0; i < 3; i++) yield* dispatch();
  yield* step('P1 finishes');
  say('P1 剩 13 ms，在 134 ms 結束。');
  yield* dispatch();
  yield* step('P3 finishes');
  say('只剩 P3：先用完一個 quantum (134 到 154 ms)，再用剩下的 8 ms，162 ms 全部完成。');
  while (queue.length) yield* dispatch();
});
