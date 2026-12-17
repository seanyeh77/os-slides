/**
 * Dining philosophers with a monitor: a philosopher takes both chopsticks at once, only when neither neighbour eats.
 * P1 picks up, its neighbour P2 has to wait, P1 puts down and test(2) lets P2 eat, P2 puts down.
 */
import {Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, delay, type ThreadGenerator} from '@motion-canvas/core';
import {COLOR, FONT, STROKE, SHOW_CAPTIONS} from '../theme';
import {FONT_FAMILY, Label} from '../components/parts';
import {flash, step, swapText, type Point} from '../components/motion';
import {move} from '../components/os';

const MONO = '"Geist Mono", "JetBrains Mono", Menlo, monospace';
const CARD = {w: 420, h: 100};
/** Centres of P0 .. P4, clockwise from the top; stick i lies between Pi and Pi+1. */
const SEAT: Point[] = [[0, -370], [660, -110], [430, 290], [-430, 290], [-660, -110]];
const STICK = {w: 20, h: 120};
const REST: Point[] = [[270, -200], [400, 110], [0, 190], [-400, 110], [-270, -200]];
/** Where the sticks lie while Pi eats, beside its card on the side of the table: [stick i-1, stick i]. */
const HELD: Record<number, [Point, Point]> = {
  1: [[360, -110], [405, -110]],
  2: [[370, 160], [430, 160]],
};

export default makeScene2D(function* (view) {
  view.fill(COLOR.page);
  const cards = SEAT.map(() => createRef<Rect>());
  const states = SEAT.map(() => createRef<Txt>());
  const sticks = REST.map(() => createRef<Rect>());
  const caption = createRef<Txt>();

  view.add(
    <Node>
      {SHOW_CAPTIONS ? (
        <Label text="Dining philosophers" fontSize={FONT.title} fontWeight={600} x={-900} y={-490} offset={[-1, 0]} />
      ) : null}
      <Label text="Table" x={0} y={-20} fill={COLOR.dim} />
      {SEAT.map(([x, y], i) => (
        <Rect ref={cards[i]} x={x} y={y} width={CARD.w} height={CARD.h} fill={COLOR.node} stroke={COLOR.ink} lineWidth={STROKE}>
          <Label text={`P${i}`} fontWeight={600} x={-CARD.w / 2 + 24} offset={[-1, 0]} />
          <Txt ref={states[i]} text="thinking" fontFamily={MONO} fontSize={FONT.label} fill={COLOR.ink} x={CARD.w / 2 - 24} offset={[1, 0]} />
        </Rect>
      ))}
      {REST.map(([x, y], i) => (
        <Rect ref={sticks[i]} x={x} y={y} width={STICK.w} height={STICK.h} fill={COLOR.storage} stroke={COLOR.ink} lineWidth={STROKE} />
      ))}
      {SHOW_CAPTIONS ? (
        <Txt ref={caption} text="" fontFamily={FONT_FAMILY} fontSize={FONT.caption} fill={COLOR.dim} x={-900} y={490} offset={[-1, 0]} />
      ) : null}
    </Node>,
  );
  const say = (text: string) => (SHOW_CAPTIONS ? caption().text(text) : undefined);

  function* state(i: number, text: string): ThreadGenerator {
    const settle = text === 'eating' ? COLOR.storage : text === 'hungry' ? COLOR.service : COLOR.node;
    yield* all(swapText(states[i](), text), flash(cards[i](), settle));
  }
  const at = (k: number): Point => [sticks[k]().position.x(), sticks[k]().position.y()];
  /** Both sticks move together: they are picked up at once. */
  function* take(i: number): ThreadGenerator {
    const pair = [(i + 4) % 5, i];
    yield* all(...pair.map((k, n) => move(sticks[k](), [at(k), HELD[i][n]], 0.7)));
  }
  function* putBack(i: number): ThreadGenerator {
    yield* all(...[(i + 4) % 5, i].map(k => move(sticks[k](), [at(k), REST[k]], 0.7)));
  }

  say('五位哲學家，每兩人之間一支筷子，吃飯需要左右兩支。');
  yield* step('P1 picks up');
  say('P1 呼叫 pickup(1)：鄰居 P0 與 P2 都沒在吃，一次拿起兩支筷子，變 eating。');
  yield* state(1, 'hungry');
  yield* all(take(1), delay(0.4, state(1, 'eating')));
  yield* step('P2 waits');
  say('P2 呼叫 pickup(2)：鄰居 P1 在吃，一支都不拿就執行 self[2].wait()，停在 hungry。');
  yield* state(2, 'hungry');
  yield* step('P1 puts down');
  say('P1 呼叫 putdown(1)：放回筷子，變 thinking，並用 test 檢查左右鄰居能不能吃。');
  yield* all(putBack(1), delay(0.3, state(1, 'thinking')));
  yield* step('P2 eats');
  say('test(2) 成立：P2 變 eating，self[2].signal() 叫醒 P2。');
  yield* all(take(2), delay(0.4, state(2, 'eating')));
  yield* step('P2 puts down');
  say('P2 呼叫 putdown(2)：全部回到 thinking。');
  yield* all(putBack(2), delay(0.3, state(2, 'thinking')));
});
