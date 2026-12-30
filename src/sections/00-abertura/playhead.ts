/**
 * The opening is a paused animation; this moves its playhead. The headline and
 * the device come in by themselves when the page opens; entering the news app
 * belongs to the scroll (flow/Flow). The feed runs on its own (timeline.ts).
 */
let seek: ((time: number) => void) | null = null;
let progress = 0;
let entrance = 0;

/** Fraction of the Figma timeline reached by the entrance, and where the news app fills the screen. */
const ENTERED = 0.1098;
const LEAVE = 0.5;
export const END = 0.8378;

const apply = () => seek?.(progress > 0 ? LEAVE + (END - LEAVE) * progress : entrance);

/** Progress of entering the news app, 0–1. */
export function seekOpening(p: number) {
  // below this it is rounding, not scrolling
  const next = p < 0.002 ? 0 : p;
  if (next === progress) return;
  progress = next;
  apply();
}

/** Connects the animation. Returns a function that disconnects it. */
export function attachOpening(fn: (time: number) => void, seconds: number) {
  seek = fn;
  let raf = 0;
  let start = 0;
  const step = (now: number) => {
    start ||= now;
    entrance = Math.min(1, (now - start) / (seconds * 1000)) * ENTERED;
    apply();
    if (entrance < ENTERED) raf = requestAnimationFrame(step);
  };
  apply();
  // with the fonts in, so that the headline does not change under the reader's eyes
  let live = true;
  void document.fonts.ready.then(() => {
    if (live) raf = requestAnimationFrame(step);
  });
  return () => {
    live = false;
    cancelAnimationFrame(raf);
    seek = null;
  };
}
