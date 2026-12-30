import { useEffect, useRef } from 'react';

/** Runs fn once per frame while the view scrolls or resizes, and once on mount. */
export function useScrollFrame(fn: () => void) {
  const ref = useRef(fn);
  useEffect(() => {
    ref.current = fn;
  });
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      ref.current();
    };
    const ask = () => {
      raf ||= requestAnimationFrame(run);
    };
    run();
    // capture: scroll events of the tablet screen do not bubble
    const options = { passive: true, capture: true };
    addEventListener('scroll', ask, options);
    addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', ask, options);
      removeEventListener('resize', ask);
    };
  }, []);
}

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
