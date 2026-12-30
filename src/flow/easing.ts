/** cubic-bezier(…) as a function, for motion driven by the scroll instead of the clock. */
export type Ease = (t: number) => number;
export const linear: Ease = (t) => t;

export function bezier(x1: number, y1: number, x2: number, y2: number): Ease {
  const at = (a: number, b: number, t: number) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t;
  return (x) => {
    if (x <= 0 || x >= 1) return x <= 0 ? 0 : 1;
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 22; i++) {
      const mid = (lo + hi) / 2;
      if (at(x1, x2, mid) < x) lo = mid;
      else hi = mid;
    }
    return at(y1, y2, (lo + hi) / 2);
  };
}

/** Value at t of a move from a to b between t0 and t1. */
export const move = (t: number, t0: number, t1: number, a: number, b: number, ease: Ease = linear) =>
  a + (b - a) * ease(Math.min(1, Math.max(0, (t - t0) / (t1 - t0))));
