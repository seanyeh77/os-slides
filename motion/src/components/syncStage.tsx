/**
 * The stage of the synchronization algorithms: shared variables in a row at the top and three areas below
 * (for example remainder, entry and critical section). Every process keeps its own row and only moves sideways,
 * so no token ever crosses another one.
 */
import {Node, Rect, Txt, type View2D} from '@motion-canvas/2d';
import {all, createRef, delay, type Reference, type ThreadGenerator} from '@motion-canvas/core';
import {COLOR, FONT, STROKE, SHOW_CAPTIONS} from '../theme';
import {FONT_FAMILY, Label} from './parts';
import {flash, step, swapText} from './motion';
import {Area, move, TOKEN} from './os';

const MONO = '"Geist Mono", "JetBrains Mono", Menlo, monospace';
const CHAR = 24; // advance of one mono character at FONT.label
const AREA = {w: 480, h: 640, y: 130, xs: [-660, 0, 660]};
const CARD = {w: 400, h: TOKEN.h};
const VAR = {y: -400, h: 84, gap: 90, label: 24};
const LANE_Y = -290; // between the variables and the headings of the areas
const VALUE = {w: 130, h: 60};

export interface Shared {
  name: string;
  /** One string per cell: an array shows its indices below the cells. */
  cells: string[];
  /** The longest value a cell shows, for its width. */
  widest: string;
}

/** 0, 1 or 2: the left, middle or right area. */
export type Place = 0 | 1 | 2;

interface Token {
  rect: Reference<Rect>;
  info: Reference<Txt>;
  y: number;
}

export class SyncStage {
  private readonly cells: Record<string, {rect: Reference<Rect>; text: Reference<Txt>; x: number}[]> = {};
  private readonly tokens: Record<string, Token> = {};
  private readonly layer = createRef<Node>();
  private readonly caption = createRef<Txt>();

  public constructor(
    view: View2D,
    opts: {title: string; shared: Shared[]; areas: [string, string, string]; procs: {name: string; info?: string}[]},
  ) {
    view.fill(COLOR.page);
    view.add(
      <Node>
        {SHOW_CAPTIONS ? (
          <Label text={opts.title} fontSize={FONT.title} fontWeight={600} x={-900} y={-490} offset={[-1, 0]} />
        ) : null}
        {opts.areas.map((title, i) => (
          <Area title={title} x={AREA.xs[i]} y={AREA.y} width={AREA.w} height={AREA.h} />
        ))}
        {this.variables(opts.shared)}
        <Node ref={this.layer} />
        {SHOW_CAPTIONS ? (
          <Txt ref={this.caption} text="" fontFamily={FONT_FAMILY} fontSize={FONT.caption} fill={COLOR.dim} x={-900} y={495} offset={[-1, 0]} />
        ) : null}
      </Node>,
    );
    const pitch = AREA.h / opts.procs.length;
    opts.procs.forEach((p, i) => {
      const token = {rect: createRef<Rect>(), info: createRef<Txt>(), y: AREA.y - AREA.h / 2 + pitch * (i + 0.5)};
      this.tokens[p.name] = token;
      this.layer().add(
        <Rect ref={token.rect} x={AREA.xs[0]} y={token.y} width={CARD.w} height={CARD.h} fill={COLOR.service} stroke={COLOR.ink} lineWidth={STROKE}>
          <Label text={p.name} fontWeight={600} x={-CARD.w / 2 + 24} offset={[-1, 0]} />
          <Txt ref={token.info} text={p.info ?? ''} fontFamily={MONO} fontSize={FONT.label} fill={COLOR.ink} x={CARD.w / 2 - 24} offset={[1, 0]} />
        </Rect>,
      );
    });
  }

  private variables(shared: Shared[]) {
    const cellW = (v: Shared) => Math.max(90, v.widest.length * CHAR + 44);
    const nameW = (v: Shared) => v.name.length * CHAR + VAR.label;
    const width = (v: Shared) => nameW(v) + cellW(v) * v.cells.length;
    let x = -(shared.reduce((s, v) => s + width(v), 0) + VAR.gap * (shared.length - 1)) / 2;
    return shared.map(v => {
      const left = x;
      x += width(v) + VAR.gap;
      this.cells[v.name] = v.cells.map((_, i) => ({
        rect: createRef<Rect>(),
        text: createRef<Txt>(),
        x: left + nameW(v) + cellW(v) * (i + 0.5),
      }));
      return (
        <Node>
          <Txt text={v.name} fontFamily={MONO} fontSize={FONT.label} fontWeight={600} fill={COLOR.ink} x={left} y={VAR.y} offset={[-1, 0]} />
          {v.cells.map((value, i) => {
            const c = this.cells[v.name][i];
            return (
              <Node>
                <Rect ref={c.rect} x={c.x} y={VAR.y} width={cellW(v)} height={VAR.h} fill={COLOR.storage} stroke={COLOR.ink} lineWidth={STROKE}>
                  <Txt ref={c.text} text={value} fontFamily={MONO} fontSize={FONT.label} fill={COLOR.ink} />
                </Rect>
                {v.cells.length > 1 ? (
                  <Txt text={String(i)} fontFamily={MONO} fontSize={28} fill={COLOR.dim} x={c.x} y={VAR.y + VAR.h / 2 + 24} />
                ) : null}
              </Node>
            );
          })}
        </Node>
      );
    });
  }

  /** The next click, with the caption of the standalone page. */
  public *step(name: string, text: string): ThreadGenerator {
    yield* step(name);
    this.say(text);
  }

  public say(text: string) {
    if (SHOW_CAPTIONS) this.caption().text(text);
  }

  /** Write a shared variable; the box flashes also when the new value equals the old one. */
  public *set(name: string, value: string, cell = 0): ThreadGenerator {
    const c = this.cells[name][cell];
    yield* all(swapText(c.text(), value), flash(c.rect(), COLOR.storage));
  }

  /** Change the text on the right of a process. */
  public *info(proc: string, text: string): ThreadGenerator {
    const t = this.tokens[proc];
    yield* all(swapText(t.info(), text), flash(t.rect()));
  }

  /** Move a process to another area, in its own row. */
  public *go(proc: string, to: Place, duration = 0.8): ThreadGenerator {
    const t = this.tokens[proc];
    const from = t.rect().position();
    yield* move(t.rect(), [[from.x, from.y], [AREA.xs[to], t.y]], duration);
  }

  /** The process stays where it is although it wants to go on: one flash. */
  public *check(proc: string): ThreadGenerator {
    yield* flash(this.tokens[proc].rect());
  }

  /** A value travels from a shared variable to a process waiting in the middle area. */
  public *read(name: string, value: string, proc: string): ThreadGenerator {
    const from = this.cells[name][0];
    const t = this.tokens[proc];
    const laneX = (AREA.xs[0] + AREA.xs[1]) / 2;
    const card = createRef<Rect>();
    const start = VAR.y + VAR.h / 2 + VALUE.h / 2;
    this.layer().add(
      <Rect ref={card} x={from.x} y={start} width={VALUE.w} height={VALUE.h} fill={COLOR.flash} stroke={COLOR.ink} lineWidth={STROKE} scale={0}>
        <Txt text={value} fontFamily={MONO} fontSize={32} fill={COLOR.ink} />
      </Rect>,
    );
    yield* card().scale(1, 0.17);
    yield* move(card(), [[from.x, start], [from.x, LANE_Y], [laneX, LANE_Y], [laneX, t.y]], 0.9);
    yield* all(card().scale(0, 0.17), delay(0.05, this.info(proc, value)));
    card().remove();
  }
}
