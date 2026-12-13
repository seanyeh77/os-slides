/**
 * Shared pieces for the OS animations: a process token whose number can change,
 * a container with a heading, and moving a node along an elbowed path.
 */
import {Node, Rect, Txt} from '@motion-canvas/2d';
import {
  createRef,
  createSignal,
  easeInOutCubic,
  type Reference,
  type SimpleSignal,
  type ThreadGenerator,
} from '@motion-canvas/core';
import {COLOR, FONT, STROKE} from '../theme';
import {FONT_FAMILY, Label} from './parts';
import {pointOnPath, type Point} from './motion';

export const TOKEN = {w: 250, h: 90};

export interface Proc {
  name: string;
  rect: Reference<Rect>;
  value: SimpleSignal<number>;
}

/** A process card: name on the left, a live number on the right (hidden when showValue is false). */
export function addProc(
  layer: Node,
  name: string,
  at: Point,
  value: number,
  opts: {showValue?: boolean; fill?: string; width?: number} = {},
): Proc {
  const rect = createRef<Rect>();
  const v = createSignal(value);
  const show = opts.showValue ?? true;
  layer.add(
    <Rect
      ref={rect}
      position={at}
      width={opts.width ?? TOKEN.w}
      height={TOKEN.h}
      fill={opts.fill ?? COLOR.service}
      stroke={COLOR.ink}
      lineWidth={STROKE}
      layout
      direction="row"
      justifyContent={show ? 'space-between' : 'center'}
      alignItems="center"
      padding={[0, 28]}
    >
      <Txt text={name} fontFamily={FONT_FAMILY} fontSize={FONT.label} fontWeight={600} fill={COLOR.ink} />
      {show ? (
        <Txt text={() => String(Math.round(v()))} fontFamily={FONT_FAMILY} fontSize={FONT.label} fill={COLOR.ink} />
      ) : null}
    </Rect>,
  );
  return {name, rect, value: v};
}

/** A container box with a heading above its top-left corner. */
export function Area({
  title,
  x,
  y,
  width,
  height,
  fill = COLOR.node,
  refBox,
}: {
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fill?: string;
  refBox?: Reference<Rect>;
}) {
  return (
    <Node>
      <Rect ref={refBox} x={x} y={y} width={width} height={height} fill={fill} stroke={COLOR.ink} lineWidth={STROKE} />
      <Label
        text={title}
        fontSize={FONT.label}
        fontWeight={600}
        x={x - width / 2}
        y={y - height / 2 - 32}
        offset={[-1, 0]}
      />
    </Node>
  );
}

/** Move a node along an elbowed path in one tween, so it never stops at a corner. */
export function* move(node: Node, path: Point[], duration: number): ThreadGenerator {
  const p = createSignal(0);
  node.position(() => pointOnPath(path, p()));
  yield* p(1, duration, easeInOutCubic);
  node.position(path[path.length - 1]);
}
