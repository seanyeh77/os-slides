/**
 * Resource-allocation graph algorithm (deadlock avoidance, one instance per resource).
 * P1 and P2 have both claimed R1 and R2 in advance (dashed claim edges).
 * 1. P1 requests R1: the request edge would become an assignment edge without a cycle, so R1 is granted.
 * 2. P2 requests R1: R1 is held by P1, so P2 waits.
 * 3. P2 requests R2: R2 is free, but as an assignment edge it would close the cycle
 *    P1, R2, P2, R1, P1 (claim edges included), so the request is denied.
 * 4. P2 keeps waiting with R2 still free: the system stays out of an unsafe state.
 */
import {Circle, Line, Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, delay, easeInOutCubic, waitFor, type Reference} from '@motion-canvas/core';
import {COLOR, FONT, STROKE, SHOW_CAPTIONS} from '../theme';
import {FONT_FAMILY, Label} from '../components/parts';
import {step, flash, type Point} from '../components/motion';

const P = {r: 90, x: 680};
const R = {w: 280, h: 170, y: 300};
const DASH = [18, 14];
const ARROW = 20;

type Kind = 'claim' | 'request' | 'assignment';
interface Edge {
  line: Reference<Line>;
  label: Reference<Txt>;
  p: Point; // end at the process
  c: Point; // corner
  r: Point; // end at the resource
}

export default makeScene2D(function* (view) {
  view.fill(COLOR.page);
  const caption = createRef<Txt>();
  const verdict = createRef<Txt>();
  const nodes: Reference<Node>[] = [];

  // Process i at (side * P.x, 0); resource j at (0, -R.y) for R1 and (0, R.y) for R2.
  const procs: [string, number][] = [['P1', -1], ['P2', 1]];
  const res: [string, number][] = [['R1', -1], ['R2', 1]];
  const edge = (side: number, vert: number): Edge => ({
    line: createRef<Line>(),
    label: createRef<Txt>(),
    p: [side * P.x, vert * P.r],
    c: [side * P.x, vert * R.y],
    r: [side * (R.w / 2), vert * R.y],
  });
  const e11 = edge(-1, -1); // P1 and R1
  const e21 = edge(1, -1);  // P2 and R1
  const e12 = edge(-1, 1);  // P1 and R2
  const e22 = edge(1, 1);   // P2 and R2
  const edges = [e11, e21, e12, e22];

  const points = (e: Edge, kind: Kind): Point[] => (kind === 'assignment' ? [e.r, e.c, e.p] : [e.p, e.c, e.r]);
  // Edge labels sit on the horizontal segment, outside the graph (above R1's row, below R2's row).
  const labelAt = (e: Edge): Point => [(e.c[0] + e.r[0]) / 2, e.c[1] + Math.sign(e.c[1]) * 44];

  view.add(
    <Node>
      {SHOW_CAPTIONS ? (
        <Label text="Resource-allocation graph algorithm" fontSize={FONT.title} fontWeight={600} x={-900} y={-490} offset={[-1, 0]} />
      ) : null}
      {edges.map(e => (
        <Node>
          <Line ref={e.line} points={points(e, 'claim')} stroke={COLOR.line} lineWidth={STROKE + 1} lineDash={DASH}
            endArrow arrowSize={ARROW} end={0} />
          <Txt ref={e.label} text="claim" fontFamily={FONT_FAMILY} fontSize={FONT.caption} fill={COLOR.dim}
            position={labelAt(e)} opacity={0} />
        </Node>
      ))}
      {procs.map(([name, side]) => {
        const n = createRef<Node>();
        nodes.push(n);
        return (
          <Node ref={n} x={side * P.x} opacity={0}>
            <Circle size={P.r * 2} fill={COLOR.service} stroke={COLOR.ink} lineWidth={STROKE} />
            <Txt text={name} fontFamily={FONT_FAMILY} fontSize={FONT.label} fontWeight={600} fill={COLOR.ink} />
          </Node>
        );
      })}
      {res.map(([name, vert]) => {
        const n = createRef<Node>();
        nodes.push(n);
        return (
          <Node ref={n} y={vert * R.y} opacity={0}>
            <Rect width={R.w} height={R.h} fill={COLOR.node} stroke={COLOR.ink} lineWidth={STROKE} />
            <Txt text={name} y={-26} fontFamily={FONT_FAMILY} fontSize={FONT.label} fontWeight={600} fill={COLOR.ink} />
            <Circle y={40} size={26} fill={COLOR.ink} />
          </Node>
        );
      })}
      <Txt ref={verdict} text="" fontFamily={FONT_FAMILY} fontSize={FONT.title} fontWeight={600} fill={COLOR.ink} />
      {SHOW_CAPTIONS ? (
        <Txt ref={caption} text="" fontFamily={FONT_FAMILY} fontSize={FONT.caption} fill={COLOR.dim} x={-900} y={490} offset={[-1, 0]} />
      ) : null}
    </Node>,
  );
  const say = (s: string) => (caption() ? caption().text(s) : undefined);

  /** Redraw an edge as another kind: the new line grows from its tail, the label follows. */
  function* become(e: Edge, kind: Kind, color = COLOR.line, text: string = kind) {
    const line = e.line();
    line.end(0);
    line.points(points(e, kind));
    line.lineDash(kind === 'claim' ? DASH : []);
    line.stroke(color);
    line.lineWidth(color === COLOR.line ? STROKE + 1 : 6);
    e.label().text(text);
    e.label().fill(color === COLOR.line ? COLOR.dim : COLOR.accentText);
    yield* line.end(1, 0.5, easeInOutCubic);
  }

  function* say2(text: string, color = COLOR.ink) {
    yield* verdict().opacity(0, 0.15);
    verdict().text(text);
    verdict().fill(color);
    yield* verdict().opacity(1, 0.2);
  }

  // Opening: the four nodes, then every claim edge (both processes claim both resources).
  say('P1 與 P2 事先宣告將來可能用到 R1 與 R2，以虛線的 claim edge 表示。');
  yield* all(...nodes.map((n, i) => delay(i * 0.12, n().opacity(1, 0.3))));
  yield* all(...edges.map((e, i) => delay(i * 0.1, all(e.line().end(1, 0.5, easeInOutCubic), e.label().opacity(1, 0.3)))));

  yield* step('P1 requests R1');
  say('P1 要求 R1：claim edge 變成 request edge。假設分配後沒有 cycle，所以分配給 P1。');
  yield* become(e11, 'request');
  yield* waitFor(0.3);
  yield* all(become(e11, 'assignment'), say2('No cycle: grant'));

  yield* step('P2 requests R1');
  say('P2 要求 R1：R1 已分配給 P1，P2 只能等待。');
  yield* all(become(e21, 'request'), say2('R1 is held: P2 waits'));

  yield* step('P2 requests R2');
  say('P2 要求 R2：R2 雖然空著，但改成 assignment edge 後，連同虛線會形成 cycle P1、R2、P2、R1、P1，所以拒絕。');
  yield* become(e22, 'request');
  yield* waitFor(0.3);
  yield* become(e22, 'assignment', COLOR.accent, 'assignment ?');
  yield* all(
    ...[e12, e21, e11].map((e, i) =>
      delay(i * 0.12, all(e.line().stroke(COLOR.accent, 0.25), e.line().lineWidth(6, 0.25), e.label().fill(COLOR.accentText, 0.25))),
    ),
    say2('Cycle: deny', COLOR.accentText),
  );

  yield* step('P2 waits');
  say('不分配：P2 繼續等，R2 保持空閒。之後 P1 若要 R2 就能拿到，執行完歸還 R1，P2 再繼續，不會 deadlock。');
  yield* all(
    ...[e12, e21, e11].map(e => all(e.line().stroke(COLOR.line, 0.25), e.line().lineWidth(STROKE + 1, 0.25), e.label().fill(COLOR.dim, 0.25))),
    become(e22, 'request'),
    say2('R2 stays free: P2 waits'),
  );
});
