/**
 * Disk scheduling：磁頭在 cylinder 0 到 199 之間移動，依演算法的順序服務 request。
 *
 * 橫軸是 cylinder，往下一列代表下一次移動。每一段的時間與移動距離成正比，
 * 抵達時該 request 的標記閃一下，右上角的總移動量立即跳到新的整數。
 * 回到另一端的跳躍（C-SCAN、C-LOOK）以虛線與強調色表示。
 */
import {Line, Node, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {
  all,
  createRef,
  createSignal,
  delay,
  easeInOutCubic,
  easeOutCubic,
} from '@motion-canvas/core';
import {COLOR, FONT, STROKE, SHOW_CAPTIONS} from '../theme';
import {FONT_FAMILY, Label} from '../components/parts';
import {flash, pointOnPath, step, type Point} from '../components/motion';

export const QUEUE = [98, 183, 37, 122, 14, 124, 65, 67];
export const START = 53;
const MAX_CYL = 199;
/** 嵌進有 note 欄的投影片時畫布約縮成 0.73 倍，36 px 換算後仍大於 24 px。 */
const LABEL = 36;

const X0 = -840;
const X1 = 840;
const AXIS_Y = -350;
const TOP_ROW = -270;
const cx = (c: number) => X0 + (c * (X1 - X0)) / MAX_CYL;

/** 一次移動：到哪個 cylinder、是不是跳回另一端（不服務 request）。 */
export interface Move {
  to: number;
  jump?: boolean;
}

export function diskScene(name: string, moves: Move[]) {
  return makeScene2D(function* (view) {
    view.fill(COLOR.page);
    const rowH = Math.min(76, 600 / moves.length);
    const rowY = (k: number) => TOP_ROW + k * rowH;

    const total = createSignal(0);
    const totalBox = createRef<Rect>();
    const caption = createRef<Txt>();
    const stepLabel = createRef<Txt>();
    const chart = createRef<Node>();
    const intro = createRef<Node>();
    const markers = new Map<number, Rect>();

    view.add(
      <>
        <Node ref={intro} opacity={0}>
          <Label text={name} fontSize={FONT.title} x={X0} y={-470} offset={[-1, 0]} />
          <Line points={[[X0, AXIS_Y], [X1, AXIS_Y]]} stroke={COLOR.line} lineWidth={STROKE} />
          {[0, 50, 100, 150, 199].map(c => (
            <Node>
              <Line points={[[cx(c), AXIS_Y - 10], [cx(c), AXIS_Y + 10]]} stroke={COLOR.line} lineWidth={STROKE} />
              <Label text={String(c)} fontSize={LABEL} x={cx(c)} y={AXIS_Y - 36} fill={COLOR.dim} />
            </Node>
          ))}
          <Label text="cylinder" fontSize={LABEL} x={X1} y={AXIS_Y + 40} offset={[1, 0]} fill={COLOR.dim} />
        </Node>
        <Rect
          ref={totalBox}
          x={X1}
          y={-470}
          offset={[1, 0]}
          width={480}
          height={64}
          fill={COLOR.node}
          stroke={COLOR.ink}
          lineWidth={STROKE}
          justifyContent="center"
          alignItems="center"
          opacity={0}
        >
          <Txt
            text={() => `Total ${Math.round(total())} cylinders`}
            fontFamily={FONT_FAMILY}
            fontSize={LABEL}
            fill={COLOR.ink}
          />
        </Rect>
        <Node ref={chart} />
        <Txt
          ref={caption}
          text=""
          fontFamily={FONT_FAMILY}
          fontSize={LABEL}
          fill={COLOR.dim}
          x={X0}
          y={450}
          offset={[-1, 0]}
          opacity={0}
        />
        <Txt
          ref={stepLabel}
          text=""
          fontFamily={FONT_FAMILY}
          fontSize={LABEL}
          fill={COLOR.dim}
          x={X1}
          y={500}
          offset={[1, 0]}
        />
      </>,
    );

    for (const r of QUEUE) {
      const m = (
        <Rect
          x={cx(r)}
          y={AXIS_Y}
          width={18}
          height={18}
          fill={COLOR.service}
          stroke={COLOR.ink}
          lineWidth={STROKE}
          opacity={0}
        />
      ) as Rect;
      chart().add(m);
      markers.set(r, m);
    }

    /** 每一個停留點：小方塊加上 cylinder 編號，放在與來向相反的一側。 */
    function addPoint(c: number, y: number, side: 'left' | 'right' | 'up', text: string) {
      const dot = (
        <Rect x={cx(c)} y={y} width={20} height={20} fill={COLOR.storage} stroke={COLOR.ink} lineWidth={STROKE} scale={0} />
      ) as Rect;
      const label = (
        <Label
          text={text}
          fontSize={LABEL}
          x={cx(c) + (side === 'right' ? 22 : side === 'left' ? -22 : 0)}
          y={side === 'up' ? y - 32 : y}
          offset={[side === 'right' ? -1 : side === 'left' ? 1 : 0, 0]}
          opacity={0}
        />
      ) as Txt;
      chart().add(dot);
      chart().add(label);
      return {dot, label};
    }

    function* say(text: string) {
      if (!SHOW_CAPTIONS) return;
      if (caption().opacity() > 0) yield* caption().opacity(0, 0.12);
      caption().text(text);
      yield* caption().opacity(1, 0.2);
    }

    const steps = moves.length;
    const start = addPoint(START, rowY(0), cx(START) > 500 ? 'left' : 'right', `head ${START}`);

    // 開場：座標軸、request 標記、起點依序出現。
    yield* all(
      intro().opacity(1, 0.3),
      delay(0.15, totalBox().opacity(1, 0.25)),
      ...QUEUE.map((r, i) => delay(0.3 + i * 0.05, markers.get(r)!.opacity(1, 0.2))),
      delay(0.8, start.dot.scale(1, 0.17, easeOutCubic)),
      delay(0.8, start.label.opacity(1, 0.2)),
      delay(0.8, say(`磁頭位於 cylinder ${START}，queue 為 ${QUEUE.join('、')}。`)),
    );
    stepLabel().text(`Step 0 of ${steps}  ${name}`);

    let at = START;
    let atY = rowY(0);
    for (let k = 0; k < moves.length; k++) {
      const mv = moves[k];
      const y = rowY(k + 1);
      const dist = Math.abs(mv.to - at);
      const path: Point[] = [[cx(at), atY], [cx(at), y], [cx(mv.to), y]];
      const progress = createSignal(0);
      const line = (
        <Line
          points={path}
          stroke={mv.jump ? COLOR.accent : COLOR.line}
          lineWidth={mv.jump ? 4 : 3}
          lineDash={mv.jump ? [14, 10] : undefined}
          end={() => progress()}
        />
      ) as Line;
      chart().add(line);
      const token = (
        <Rect width={26} height={26} fill={COLOR.flash} stroke={COLOR.ink} lineWidth={STROKE} position={() => pointOnPath(path, progress())} />
      ) as Rect;
      chart().add(token);
      // 標籤放在與來向相反的一側；靠近兩端放不下時改放在點的上方。
      const right = mv.to >= at;
      const side = right ? (mv.to > 185 ? 'up' : 'right') : mv.to < 10 ? 'up' : 'left';
      const pt = addPoint(mv.to, y, side, String(mv.to));
      const dur = 0.6 + (1.2 * dist) / MAX_CYL;
      const text = mv.jump
        ? `跳回 cylinder ${mv.to}，途中不服務 request，移動 ${dist} 個 cylinder。`
        : `從 ${at} 移到 ${mv.to}，移動 ${dist} 個 cylinder。`;

      yield* step(`move ${k + 1}`);
      stepLabel().text(`Step ${k + 1} of ${steps}  ${name}`);
      const m = markers.get(mv.to);
      yield* all(
        say(text),
        progress(1, dur, easeInOutCubic),
        delay(dur, all(
          pt.dot.scale(1, 0.17, easeOutCubic),
          pt.label.opacity(1, 0.2),
          token.opacity(0, 0.17),
          (function* () {
            total(total() + dist);
            yield* flash(totalBox(), COLOR.node);
          })(),
          ...(m ? [flash(m, COLOR.storage)] : []),
        )),
      );
      token.remove();
      at = mv.to;
      atY = y;
    }
  });
}
