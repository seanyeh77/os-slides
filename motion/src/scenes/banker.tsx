/**
 * Banker's safety algorithm. Total A 10, B 5, C 7; Available (3, 3, 2).
 * Each step: find a process whose Need <= Work, let it finish, and its Allocation travels
 * back into Work. Order found by scanning from the lowest number: P1, P3, P4, P2, P0.
 */
import {Line, Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, createSignal} from '@motion-canvas/core';
import {COLOR, FONT, STROKE, SHOW_CAPTIONS} from '../theme';
import {FONT_FAMILY, Label} from '../components/parts';
import {step, flash, swapText} from '../components/motion';
import {move} from '../components/os';

const MONO = '"Geist Mono", "JetBrains Mono", Menlo, monospace';
type V = [number, number, number];
const ALLOC: V[] = [[0, 1, 0], [2, 0, 0], [3, 0, 2], [2, 1, 1], [0, 0, 2]];
const NEED: V[] = [[7, 4, 3], [1, 2, 2], [6, 0, 0], [0, 1, 1], [4, 3, 1]];
const ORDER = [1, 3, 4, 2, 0];
const fmt = (v: V) => v.join(' ');

const T = {x0: -900, w: 1150, rowH: 116, y0: -220};
const COL = {name: -900 + 40, alloc: -900 + 330, need: -900 + 640, fin: -900 + 920};
const rowY = (i: number) => T.y0 + i * T.rowH;
const W = {x: 620, y: -220, w: 460, h: 120};
const LANE_X = T.x0 + T.w + 60;
const SEQ = {x0: 450, y: 240, w: 100, gap: 10};

export default makeScene2D(function* (view) {
  view.fill(COLOR.page);
  const work = createSignal<V>([3, 3, 2]);
  const workBox = createRef<Rect>();
  const check = createRef<Txt>();
  const layer = createRef<Node>();
  const caption = createRef<Txt>();
  const rows = ALLOC.map(() => createRef<Rect>());
  const fin = ALLOC.map(() => createRef<Txt>());
  const workText = createRef<Txt>();

  view.add(
    <Node>
      {SHOW_CAPTIONS ? (
        <Label text="Banker's safety algorithm" fontSize={FONT.title} fontWeight={600} x={-900} y={-490} offset={[-1, 0]} />
      ) : null}
      {[['Process', COL.name], ['Allocation', COL.alloc], ['Need', COL.need], ['Finish', COL.fin]].map(([t, x]) => (
        <Label text={t as string} fontSize={FONT.label} fontWeight={600} x={(x as number) - 20} y={rowY(0) - T.rowH / 2 - 32} offset={[-1, 0]} />
      ))}
      {ALLOC.map((a, i) => (
        <Rect ref={rows[i]} x={T.x0 + T.w / 2} y={rowY(i)} width={T.w} height={T.rowH} fill={COLOR.page} stroke={COLOR.ink} lineWidth={STROKE}>
          <Txt text={`P${i}`} fontFamily={FONT_FAMILY} fontSize={FONT.label} fontWeight={600} fill={COLOR.ink} x={COL.name - T.x0 - T.w / 2} offset={[-1, 0]} />
          <Txt text={fmt(a)} fontFamily={MONO} fontSize={FONT.label} fill={COLOR.ink} x={COL.alloc - T.x0 - T.w / 2} offset={[-1, 0]} />
          <Txt text={fmt(NEED[i])} fontFamily={MONO} fontSize={FONT.label} fill={COLOR.ink} x={COL.need - T.x0 - T.w / 2} offset={[-1, 0]} />
          <Txt ref={fin[i]} text="false" fontFamily={MONO} fontSize={FONT.label} fill={COLOR.ink} x={COL.fin - T.x0 - T.w / 2} offset={[-1, 0]} />
        </Rect>
      ))}
      <Label text="Work  (A B C)" fontSize={FONT.label} fontWeight={600} x={W.x - W.w / 2} y={W.y - W.h / 2 - 32} offset={[-1, 0]} />
      <Rect ref={workBox} x={W.x} y={W.y} width={W.w} height={W.h} fill={COLOR.storage} stroke={COLOR.ink} lineWidth={STROKE}
        justifyContent="center" alignItems="center">
        <Txt ref={workText} text={fmt(work())} fontFamily={MONO} fontSize={FONT.title} fill={COLOR.ink} />
      </Rect>
      <Txt ref={check} text="" fontFamily={MONO} fontSize={FONT.caption} fill={COLOR.ink} x={W.x - W.w / 2} y={W.y + W.h / 2 + 60} offset={[-1, 0]} />
      <Label text="Safe sequence" fontSize={FONT.label} fontWeight={600} x={SEQ.x0 - SEQ.w / 2} y={SEQ.y - 45 - 42} offset={[-1, 0]} />
      <Node ref={layer} />
      {SHOW_CAPTIONS ? (
        <Txt ref={caption} text="" fontFamily={FONT_FAMILY} fontSize={FONT.caption} fill={COLOR.dim} x={-900} y={470} offset={[-1, 0]} />
      ) : null}
    </Node>,
  );
  const say = (s: string) => (caption() ? caption().text(s) : undefined);

  say('Work 從 Available (3, 3, 2) 開始，每一輪從編號小的 process 開始找 Need ≤ Work。');
  for (let k = 0; k < ORDER.length; k++) {
    const i = ORDER[k];
    yield* step(`P${i}`);
    const w = work();
    say(`第 ${k + 1} 輪：P${i} 的 Need (${NEED[i].join(', ')}) ≤ Work (${w.join(', ')})，可以完成，歸還 Allocation (${ALLOC[i].join(', ')})。`);
    yield* all(rows[i]().fill(COLOR.service, 0.25), swapText(check(), `Need ${fmt(NEED[i])} <= Work ${fmt(w)}`));
    // The Allocation travels from the row to Work along the lane right of the table.
    const card = createRef<Rect>();
    const start: [number, number] = [T.x0 + T.w, rowY(i)];
    layer().add(
      <Rect ref={card} position={start} width={190} height={76} fill={COLOR.flash} stroke={COLOR.ink} lineWidth={STROKE} scale={0}
        justifyContent="center" alignItems="center" layout>
        <Txt text={fmt(ALLOC[i])} fontFamily={MONO} fontSize={FONT.label} fill={COLOR.ink} />
      </Rect>,
    );
    yield* card().scale(1, 0.17);
    yield* move(card(), [start, [LANE_X, rowY(i)], [LANE_X, W.y], [W.x - W.w / 2, W.y]], 0.9);
    yield* card().scale(0, 0.17);
    card().remove();
    work([w[0] + ALLOC[i][0], w[1] + ALLOC[i][1], w[2] + ALLOC[i][2]]);
    const seq = createRef<Rect>();
    layer().add(
      <Rect ref={seq} x={SEQ.x0 + k * (SEQ.w + SEQ.gap)} y={SEQ.y} width={SEQ.w} height={90} fill={COLOR.service} stroke={COLOR.ink} lineWidth={STROKE}
        justifyContent="center" alignItems="center" layout scale={0}>
        <Txt text={`P${i}`} fontFamily={FONT_FAMILY} fontSize={FONT.label} fontWeight={600} fill={COLOR.ink} />
      </Rect>,
    );
    yield* all(
      swapText(workText(), fmt(work())),
      flash(workBox(), COLOR.storage),
      swapText(fin[i](), 'true'),
      rows[i]().fill(COLOR.node, 0.25),
      seq().scale(1, 0.17),
    );
  }
  yield* step('safe');
  say('五個 process 都能完成，系統是 safe state，safe sequence 為 P1、P3、P4、P2、P0。');
  const box = createRef<Rect>();
  layer().add(
    <Rect ref={box} x={SEQ.x0 + 2 * (SEQ.w + SEQ.gap)} y={SEQ.y} width={5 * SEQ.w + 4 * SEQ.gap + 24} height={112}
      stroke={COLOR.accent} lineWidth={4} opacity={0} />,
  );
  yield* all(swapText(check(), ''), box().opacity(1, 0.25));
});
