/**
 * Safe state with 12 tape drives. Max needs P0 10, P1 4, P2 9; holding 5, 2, 2; 3 free.
 * Each row has one slot per drive the process may need: filled = held, empty = still needed.
 * Safe sequence: P1 (needs 2 of 3 free), P0 (5 of 5), P2 (7 of 10), then all 12 are free.
 * Contrast: had P2 been given one more drive (holding 3, 2 free), P1 can still finish
 * (4 free afterwards), but P0 needs 5 and P2 needs 6, so there is no safe sequence.
 */
import {Line, Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, delay, waitFor, type Reference} from '@motion-canvas/core';
import {COLOR, FONT, STROKE, SHOW_CAPTIONS} from '../theme';
import {FONT_FAMILY, Label} from '../components/parts';
import {step, flash, type Point, swapText} from '../components/motion';
import {move} from '../components/os';

const MAX = [10, 4, 9];
const SLOT = {w: 72, gap: 12, x0: -480};
const ROW = {y0: -250, h: 200};
const COLX = {name: -900, max: -650, status: 350};
const POOL = {cols: 4, rows: 3, cx: 740, y0: -250, pitch: SLOT.w + SLOT.gap};
const SEQ = {x0: -420, y: 420, w: 130, gap: 16};

const rowY = (p: number) => ROW.y0 + p * ROW.h;
const slotPos = (p: number, k: number): Point => [SLOT.x0 + k * (SLOT.w + SLOT.gap), rowY(p)];
const poolX0 = POOL.cx - ((POOL.cols - 1) * POOL.pitch) / 2;
const poolPos = (k: number): Point => [poolX0 + (k % POOL.cols) * POOL.pitch, POOL.y0 + Math.floor(k / POOL.cols) * POOL.pitch];
const POOL_BOX = {w: POOL.cols * POOL.pitch + 28, h: POOL.rows * POOL.pitch + 28, y: POOL.y0 + POOL.pitch};

export default makeScene2D(function* (view) {
  view.fill(COLOR.page);
  const caption = createRef<Txt>();
  const verdict = createRef<Txt>();
  const freeCount = createRef<Txt>();
  const layer = createRef<Node>();
  const seqLayer = createRef<Node>();
  const rows = MAX.map(() => createRef<Rect>());
  const status = MAX.map(() => createRef<Txt>());
  const frame = createRef<Node>();

  view.add(
    <Node>
      {SHOW_CAPTIONS ? (
        <Label text="Safe state: 12 tape drives" fontSize={FONT.title} fontWeight={600} x={-900} y={-490} offset={[-1, 0]} />
      ) : null}
      <Node ref={frame} opacity={0}>
        <Label text="Process" fontWeight={600} x={COLX.name} y={ROW.y0 - 110} offset={[-1, 0]} />
        <Label text="Max" fontWeight={600} x={COLX.max} y={ROW.y0 - 110} offset={[-1, 0]} />
        <Label text="Held drives, empty slot = still needed" fontWeight={600} x={SLOT.x0 - SLOT.w / 2} y={ROW.y0 - 110} offset={[-1, 0]} />
        {MAX.map((m, p) => (
          <Node>
            <Rect ref={rows[p]} x={(COLX.name - 30 + COLX.status + 190) / 2} y={rowY(p)} width={COLX.status + 190 - COLX.name + 30}
              height={ROW.h - 60} fill={COLOR.page} stroke={COLOR.ink} lineWidth={STROKE} />
            <Label text={`P${p}`} fontWeight={600} x={COLX.name} y={rowY(p)} offset={[-1, 0]} />
            <Label text={String(m)} x={COLX.max} y={rowY(p)} offset={[-1, 0]} />
            {Array.from({length: m}, (_, k) => (
              <Rect position={slotPos(p, k)} size={SLOT.w} fill={COLOR.node} stroke={COLOR.ink} lineWidth={STROKE} />
            ))}
            <Txt ref={status[p]} text="" fontFamily={FONT_FAMILY} fontSize={FONT.label} fontWeight={600} fill={COLOR.ink}
              x={COLX.status} y={rowY(p)} offset={[-1, 0]} />
          </Node>
        ))}
        <Label text="Free" fontWeight={600} x={POOL.cx - POOL_BOX.w / 2} y={POOL_BOX.y - POOL_BOX.h / 2 - 32} offset={[-1, 0]} />
        <Txt ref={freeCount} text="" fontFamily={FONT_FAMILY} fontSize={FONT.label} fontWeight={600} fill={COLOR.ink}
          x={POOL.cx + POOL_BOX.w / 2} y={POOL_BOX.y - POOL_BOX.h / 2 - 32} offset={[1, 0]} />
        <Rect x={POOL.cx} y={POOL_BOX.y} width={POOL_BOX.w} height={POOL_BOX.h} fill={COLOR.node} stroke={COLOR.ink} lineWidth={STROKE} />
        <Label text="Safe sequence" fontWeight={600} x={COLX.name} y={SEQ.y} offset={[-1, 0]} />
      </Node>
      <Node ref={layer} />
      <Node ref={seqLayer} />
      <Txt ref={verdict} text="" fontFamily={FONT_FAMILY} fontSize={FONT.title} fontWeight={600} fill={COLOR.ink}
        x={POOL.cx} y={POOL_BOX.y + POOL_BOX.h / 2 + 90} />
      {SHOW_CAPTIONS ? (
        <Txt ref={caption} text="" fontFamily={FONT_FAMILY} fontSize={FONT.caption} fill={COLOR.dim} x={-900} y={490} offset={[-1, 0]} />
      ) : null}
    </Node>,
  );
  const say = (s: string) => (caption() ? caption().text(s) : undefined);

  // Drive tokens: pool holds the free ones in order, held[p] the ones in row p's slots.
  let pool: Rect[] = [];
  let held: Rect[][] = [[], [], []];
  const setFree = () => swapText(freeCount(), `${pool.length} drives`);
  const drive = (at: Point, fill: string = COLOR.storage) => {
    const r = createRef<Rect>();
    layer().add(<Rect ref={r} position={at} size={SLOT.w - 16} fill={fill} stroke={COLOR.ink} lineWidth={STROKE} scale={0} />);
    return r();
  };
  function* build(holding: number[], free: number, extra?: number) {
    pool = Array.from({length: free}, (_, k) => drive(poolPos(k)));
    held = holding.map((h, p) => Array.from({length: h}, (_, k) => drive(slotPos(p, k), p === extra && k === h - 1 ? COLOR.accent : COLOR.storage)));
    const all_ = [...held.flat(), ...pool];
    yield* all(setFree(), ...all_.map((d, i) => delay(i * 0.03, d.scale(1, 0.17))));
  }

  // The drives a process still needs travel from the pool into its empty slots.
  function* take(p: number, n: number) {
    const moving = pool.splice(pool.length - n, n).reverse();
    const start = held[p].length;
    held[p].push(...moving);
    yield* all(
      setFree(),
      ...moving.map((d, i) => {
        const from = d.position() as unknown as {x: number; y: number};
        const to = slotPos(p, start + i);
        return delay(i * 0.06, move(d, [[from.x, from.y], [from.x, to[1]], to], 0.8));
      }),
    );
  }
  // The process finishes and every drive it held travels back to the pool.
  function* giveBack(p: number) {
    const back = held[p].splice(0).reverse();
    const start = pool.length;
    pool.push(...back);
    yield* all(
      ...back.map((d, i) => {
        const from = d.position() as unknown as {x: number; y: number};
        const to = poolPos(start + i);
        return delay(i * 0.05, all(move(d, [[from.x, from.y], [to[0], from.y], to], 0.8), d.fill(COLOR.storage, 0.3)));
      }),
    );
    yield* setFree();
  }
  let seqCount = 0;
  function* addSeq(p: number) {
    const r = createRef<Rect>();
    seqLayer().add(
      <Rect ref={r} x={SEQ.x0 + seqCount++ * (SEQ.w + SEQ.gap)} y={SEQ.y} width={SEQ.w} height={86} fill={COLOR.service}
        stroke={COLOR.ink} lineWidth={STROKE} layout justifyContent="center" alignItems="center" scale={0}>
        <Txt text={`P${p}`} fontFamily={FONT_FAMILY} fontSize={FONT.label} fontWeight={600} fill={COLOR.ink} />
      </Rect>,
    );
    yield* r().scale(1, 0.17);
  }
  function* finish(p: number) {
    const need = MAX[p] - held[p].length;
    yield* all(swapText(status[p](), `needs ${need}`), rows[p]().fill(COLOR.service, 0.25), take(p, need));
    yield* all(swapText(status[p](), 'done'), giveBack(p));
    yield* all(rows[p]().fill(COLOR.node, 0.25), addSeq(p));
  }
  function* setVerdict(text: string, color = COLOR.ink) {
    yield* swapText(verdict(), text, () => verdict().fill(color));
  }

  // Opening: the table, then the drives: P0 holds 5, P1 2, P2 2, and 3 are free.
  say('12 台 tape drive：P0 持有 5、P1 持有 2、P2 持有 2，剩 3 台。空格是將來還可能要的數量。');
  yield* frame().opacity(1, 0.3);
  yield* build([5, 2, 2], 3);

  yield* step('P1');
  say('P1 還需要 2 台，3 台夠：拿到後執行完成，歸還全部 4 台，剩 5 台。');
  yield* finish(1);

  yield* step('P0');
  say('P0 還需要 5 台，5 台夠：完成後歸還 10 台。');
  yield* finish(0);

  yield* step('P2');
  say('P2 還需要 7 台，10 台夠：完成後 12 台全部歸還。找到 safe sequence P1、P0、P2，所以原本的狀態是 safe。');
  yield* finish(2);
  yield* setVerdict('Safe');

  yield* step('P2 gets 1 more');
  say('反例：回到開始，但先多給 P2 一台。P2 持有 3 台，只剩 2 台。');
  yield* all(
    swapText(verdict(), ''),
    ...status.map(t => swapText(t(), '')),
    seqLayer().opacity(0, 0.2),
    ...[...pool, ...held.flat()].map(d => d.scale(0, 0.17)),
  );
  layer().removeChildren();
  seqLayer().removeChildren();
  seqLayer().opacity(1);
  seqCount = 0;
  rows.forEach(r => r().fill(COLOR.page));
  yield* build([5, 2, 3], 2, 2);

  yield* step('no safe sequence');
  say('P1 完成後剩 4 台，但 P0 要 5 台、P2 要 6 台，都不夠：沒有 safe sequence，是 unsafe state。');
  yield* finish(1);
  yield* waitFor(0.2);
  yield* all(
    ...[0, 2].map((p, i) =>
      delay(i * 0.15, all(rows[p]().stroke(COLOR.accent, 0.25), rows[p]().lineWidth(5, 0.25))),
    ),
  );
  yield* all(
    swapText(status[0](), 'needs 5', () => status[0]().fill(COLOR.accentText)),
    swapText(status[2](), 'needs 6', () => status[2]().fill(COLOR.accentText)),
    setVerdict('Unsafe', COLOR.accentText),
  );
});
