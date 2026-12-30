import { getScroller } from '../lib/view';

const KEYS = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '];

/**
 * Keeps the page still while a hand-over plays. The returned function lets go;
 * what is left of a flick on a trackpad is still ignored after that, so that
 * the next screen starts at its beginning.
 */
export function holdScroll() {
  let letGo = 0;
  let last = 0;
  let force = Infinity;
  const block = (e: Event) => {
    if (e.type === 'keydown' && !KEYS.includes((e as KeyboardEvent).key)) return;
    if (letGo) {
      const push = Math.abs((e as WheelEvent).deltaY ?? 0);
      const tail = e.type === 'wheel' && e.timeStamp - last < 90 && push <= force + 2 && performance.now() - letGo < 700;
      if (!tail) return off();
      force = push;
    }
    last = e.timeStamp;
    if (e.cancelable) e.preventDefault();
  };
  const options = { passive: false, capture: true };
  const types = ['wheel', 'touchmove', 'keydown'];
  types.forEach((t) => addEventListener(t, block, options));
  // stops a flick that is already under way
  const box = getScroller() ?? (matchMedia('(pointer: coarse)').matches ? document.documentElement : null);
  if (box) box.style.overflowY = 'hidden';
  const off = () => types.forEach((t) => removeEventListener(t, block, options));
  return () => {
    letGo = performance.now();
    if (box) box.style.overflowY = '';
    setTimeout(off, 800);
  };
}
