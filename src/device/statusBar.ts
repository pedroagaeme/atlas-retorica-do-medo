import { move } from '../flow/easing';
import type { Kind } from '../flow/transitions';

type Rgb = readonly [number, number, number];
const HOME: Rgb = [10, 10, 10];
/** Top edge of each section, which the status bar continues. */
const TOPS: readonly Rgb[] = [
  [245, 245, 244], [250, 250, 249], [15, 14, 13], [15, 14, 13], [28, 26, 24], [250, 250, 249], [10, 10, 10], [250, 250, 249], [0, 0, 0],
];
const LIGHT: Rgb = [245, 245, 244];
const DARK: Rgb = [28, 25, 23];

/** When the home screen comes into view and goes out of it again, in progress of the change. */
const HOME_FROM: Partial<Record<Kind, readonly [number, number, number, number]>> = {
  open: [0.27, 0.42, 0.84, 0.98],
  switch: [0, 0.32, 0.7, 1],
  exit: [0, 0.4, 0.6, 1],
};

const mix = (a: Rgb, b: Rgb, k: number): Rgb => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const css = (c: Rgb) => `rgb(${c.map((v) => v.toFixed(1)).join(' ')})`;
let last = '';

/** Colours the tablet's status bar for a change from one section to the next, frame by frame along with it. */
export function paintStatus(from: number, to: number, kind: Kind | undefined, p: number) {
  const glass = document.querySelector<HTMLElement>('[data-glass]');
  if (!glass) return;
  const span = kind && HOME_FROM[kind];
  let colour = TOPS[p >= 0.9995 ? to : from];
  if (span && p > 0.0005 && p < 0.9995) {
    colour = p < span[2] ? mix(TOPS[from], HOME, move(p, span[0], span[1], 0, 1)) : mix(HOME, TOPS[to], move(p, span[2], span[3], 0, 1));
  }
  const background = css(colour);
  if (background === last && glass.style.backgroundColor) return;
  last = background;
  // set on the two elements themselves: a custom property on the glass would be inherited by the whole site, every frame
  const bar = glass.querySelector<HTMLElement>('[data-status]');
  glass.style.backgroundColor = background;
  if (!bar) return;
  bar.style.backgroundColor = background;
  // the text turns over around the middle greys
  bar.style.color = css(mix(LIGHT, DARK, move(colour[0], 90, 170, 0, 1)));
}
