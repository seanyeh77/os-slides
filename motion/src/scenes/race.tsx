/**
 * Race condition: counter starts at 5; producer runs counter++ and consumer counter--,
 * each as three machine instructions. The interleaving P1 P2 C1 C2 P3 C3 leaves 4 instead of 5.
 * Every load and store is a value travelling between shared memory and a register.
 */
import {Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, createSignal, type ThreadGenerator} from '@motion-canvas/core';
import {COLOR, FONT, STROKE, SHOW_CAPTIONS} from '../theme';
import {FONT_FAMILY, Label} from '../components/parts';
import {step, flash, swapText} from '../components/motion';
import {move} from '../components/os';

const MONO = '"Geist Mono", "JetBrains Mono", Menlo, monospace';
const MEM = {x: 0, y: -330, w: 420, h: 110};
const BOX = {w: 800, h: 400, y: 150};
const SIDE = {P: -480, C: 480};
const LINE_Y = [-130, -55, 20].map(d => BOX.y + d);
const REG = {w: 260, h: 90, dy: 130};
const LANE_X = 0; // values travel down the gap between the two boxes

export default makeScene2D(function* (view) {
  view.fill(COLOR.page);
  const counter = createSignal(5);
  const ax = createSignal<number | null>(null);
  const bx = createSignal<number | null>(null);
  const memBox = createRef<Rect>();
  const regBox = {P: createRef<Rect>(), C: createRef<Rect>()};
  const bars = {P: [0, 1, 2].map(() => createRef<Rect>()), C: [0, 1, 2].map(() => createRef<Rect>())};
  const tokens = createRef<Node>();
  const caption = createRef<Txt>();
  const verdict = createRef<Txt>();

  const code = {
    P: ['move ax, counter', 'add  ax, 1', 'move counter, ax'],
    C: ['move bx, counter', 'sub  bx, 1', 'move counter, bx'],
  };
  const regName = {P: 'ax', C: 'bx'};
  const regVal = {P: ax, C: bx};
  const valText = {P: createRef<Txt>(), C: createRef<Txt>()};
  const counterText = createRef<Txt>();
  const regX = (s: 'P' | 'C') => SIDE[s] + BOX.w / 2 - 30 - REG.w / 2;
  const regY = BOX.y + REG.dy;

  const side = (s: 'P' | 'C', title: string) => (
    <Node>
      <Rect x={SIDE[s]} y={BOX.y} width={BOX.w} height={BOX.h} fill={COLOR.node} stroke={COLOR.ink} lineWidth={STROKE} />
      <Label text={title} fontSize={FONT.label} fontWeight={600} x={SIDE[s] - BOX.w / 2} y={BOX.y - BOX.h / 2 - 32} offset={[-1, 0]} />
      {code[s].map((c, i) => (
        <Node>
          <Rect ref={bars[s][i]} x={SIDE[s] - BOX.w / 2 + 20} y={LINE_Y[i]} width={BOX.w - 40} height={64} offset={[-1, 0]} fill={COLOR.storage} opacity={0} />
          <Txt text={`${i + 1}  ${c}`} fontFamily={MONO} fontSize={FONT.label} fill={COLOR.ink} x={SIDE[s] - BOX.w / 2 + 36} y={LINE_Y[i]} offset={[-1, 0]} />
        </Node>
      ))}
      <Rect ref={regBox[s]} x={regX(s)} y={regY} width={REG.w} height={REG.h} fill={COLOR.service} stroke={COLOR.ink} lineWidth={STROKE}
        layout direction="row" justifyContent="space-between" alignItems="center" padding={[0, 20]}>
        <Txt text={regName[s]} fontFamily={MONO} fontSize={FONT.label} fontWeight={600} fill={COLOR.ink} />
        {/* layout={false}: the value sits outside the row layout so swapText can move it. */}
        <Txt ref={valText[s]} layout={false} text="" x={REG.w / 2 - 20} offset={[1, 0]} fontFamily={MONO} fontSize={FONT.label} fill={COLOR.ink} />
      </Rect>
    </Node>
  );

  view.add(
    <Node>
      {SHOW_CAPTIONS ? (
        <Label text="counter++ and counter-- interleaved" fontSize={FONT.title} fontWeight={600} x={-880} y={-490} offset={[-1, 0]} />
      ) : null}
      <Label text="Shared memory" fontSize={FONT.label} fontWeight={600} x={MEM.x - MEM.w / 2} y={MEM.y - MEM.h / 2 - 32} offset={[-1, 0]} />
      <Rect ref={memBox} x={MEM.x} y={MEM.y} width={MEM.w} height={MEM.h} fill={COLOR.storage} stroke={COLOR.ink} lineWidth={STROKE}
        layout direction="row" justifyContent="space-between" alignItems="center" padding={[0, 28]}>
        <Txt text="counter" fontFamily={MONO} fontSize={FONT.label} fontWeight={600} fill={COLOR.ink} />
        <Txt ref={counterText} layout={false} text={String(counter())} x={MEM.w / 2 - 28} offset={[1, 0]} fontFamily={MONO} fontSize={FONT.label} fill={COLOR.ink} />
      </Rect>
      {side('P', 'Producer')}
      {side('C', 'Consumer')}
      <Txt ref={verdict} text="expected 5" fontFamily={FONT_FAMILY} fontSize={FONT.label} fill={COLOR.accentText}
        x={MEM.x + MEM.w / 2 + 30} y={MEM.y} offset={[-1, 0]} opacity={0} />
      <Node ref={tokens} />
      {SHOW_CAPTIONS ? (
        <Txt ref={caption} text="" fontFamily={FONT_FAMILY} fontSize={FONT.caption} fill={COLOR.dim} x={-880} y={470} offset={[-1, 0]} />
      ) : null}
    </Node>,
  );
  const say = (s: string) => (caption() ? caption().text(s) : undefined);

  let lit: Rect | null = null;
  function* highlight(s: 'P' | 'C', i: number): ThreadGenerator {
    const b = bars[s][i]();
    yield* all(b.opacity(0.55, 0.2), ...(lit ? [lit.opacity(0, 0.2)] : []));
    lit = b;
  }

  /** A value card travelling between memory and a register. */
  function* carry(val: number, toReg: boolean, s: 'P' | 'C'): ThreadGenerator {
    const memBottom: [number, number] = [MEM.x, MEM.y + MEM.h / 2];
    const regTop: [number, number] = [regX(s), regY - REG.h / 2];
    const laneY = BOX.y - BOX.h / 2 - 80; // above both boxes, below the memory heading
    const path: [number, number][] = toReg
      ? [memBottom, [MEM.x, laneY], [regX(s), laneY], regTop]
      : [regTop, [regX(s), laneY], [MEM.x, laneY], memBottom];
    const card = createRef<Rect>();
    tokens().add(
      <Rect ref={card} position={path[0]} width={90} height={72} fill={COLOR.flash} stroke={COLOR.ink} lineWidth={STROKE} scale={0}
        justifyContent="center" alignItems="center" layout>
        <Txt text={String(val)} fontFamily={MONO} fontSize={FONT.label} fill={COLOR.ink} />
      </Rect>,
    );
    yield* card().scale(1, 0.17);
    yield* move(card(), path, 0.9);
    yield* card().scale(0, 0.17);
    card().remove();
  }

  say('counter 初始為 5，producer 做 counter++，consumer 做 counter--。');
  yield* step('P1');
  say('Producer 指令 1：把 counter 讀進 ax。');
  yield* highlight('P', 0);
  yield* carry(5, true, 'P');
  ax(5);
  yield* all(swapText(valText.P(), '5'), flash(regBox.P()));

  yield* step('P2');
  say('Producer 指令 2：ax 加 1，此時發生 context switch。');
  yield* highlight('P', 1);
  ax(6);
  yield* all(swapText(valText.P(), '6'), flash(regBox.P()));

  yield* step('C1');
  say('Consumer 指令 1：counter 仍是 5，讀進 bx。');
  yield* highlight('C', 0);
  yield* carry(5, true, 'C');
  bx(5);
  yield* all(swapText(valText.C(), '5'), flash(regBox.C()));

  yield* step('C2');
  say('Consumer 指令 2：bx 減 1。');
  yield* highlight('C', 1);
  bx(4);
  yield* all(swapText(valText.C(), '4'), flash(regBox.C()));

  yield* step('P3');
  say('Producer 指令 3：ax 的 6 寫回 counter。');
  yield* highlight('P', 2);
  yield* carry(6, false, 'P');
  counter(6);
  yield* all(swapText(counterText(), '6'), flash(memBox(), COLOR.storage));

  yield* step('C3');
  say('Consumer 指令 3：bx 的 4 蓋掉 6，最後是 4，正確答案應為 5。');
  yield* highlight('C', 2);
  yield* carry(4, false, 'C');
  counter(4);
  yield* all(swapText(counterText(), '4'), memBox().stroke(COLOR.accent, 0.25), memBox().lineWidth(5, 0.25), verdict().opacity(1, 0.25));
});
