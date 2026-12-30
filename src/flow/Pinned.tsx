import { useEffect, useRef, type ReactNode } from 'react';
import { clamp, useScrollFrame } from '../lib/useScrollFrame';
import { viewHeight, viewRect } from '../lib/view';
import { prefersReducedMotion } from '../lib/viewport';
import s from './Pinned.module.css';

/** Extra scroll during which the content stays still, in view heights. */
const LENGTH = 0.6;
/** Part of it left at the end, with everything in place. */
const REST = 0.15;
const still = prefersReducedMotion();

interface Props {
  /**
   * Stretch, in ms, of the CSS animations inside that the scroll plays. Without
   * it the content reads the progress from --q (Section 6, styles/motion.css).
   */
  time?: readonly [from: number, to: number];
  children: ReactNode;
}

/** Keeps something in view while the scroll runs its animation, so that it cannot be scrolled past. */
export default function Pinned({ time, children }: Props) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const q = useRef({ now: 0, goal: 0, raf: 0, top: 0 });

  const place = (progress: number) => {
    const el = inner.current;
    if (!el) return;
    if (!time) {
      el.style.setProperty('--q', progress.toFixed(4));
      return;
    }
    if (!el.hasAttribute('data-held')) return;
    const at = time[0] + (time[1] - time[0]) * progress;
    for (const a of el.getAnimations({ subtree: true })) if (a instanceof CSSAnimation) a.currentTime = at;
    // through: what is left, like the blinking cursor, goes on by itself
    if (progress === 1) el.removeAttribute('data-held');
  };

  useScrollFrame(() => {
    if (still || !outer.current || !inner.current || outer.current.closest('[inert]')) return;
    const vh = viewHeight();
    const box = viewRect(outer.current);
    const st = q.current;
    const height = box.height - LENGTH * vh;
    // centred, or with its lower edge in view when it is taller than the view; fixed once it is
    // running, because the letter grows while it is being written
    if (!st.goal) {
      st.top = (vh - height) / (height > vh ? 1 : 2);
      inner.current.style.setProperty('--top', String(st.top / vh));
    }
    const lead = vh * (time ? 0.04 : 0.12); // starts just before the content stops
    // what has come in stays
    st.goal = Math.max(st.goal, clamp((st.top + lead - box.top) / (lead + (LENGTH - REST) * vh)));
    if (time && st.now === 0) place(0);
    if (st.raf || st.goal === st.now) return;
    const step = () => {
      // follows the scroll with a little give, so that a mouse wheel does not make it jump
      st.now += (st.goal - st.now) * 0.14;
      if (st.goal - st.now < 0.002) st.now = st.goal;
      place(st.now);
      st.raf = st.now < st.goal ? requestAnimationFrame(step) : 0;
    };
    st.raf = requestAnimationFrame(step);
  });
  useEffect(() => {
    const st = q.current;
    return () => {
      cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
  }, []);

  return (
    <div ref={outer} className={s.outer}>
      <div ref={inner} className={s.inner} data-hold={time ? undefined : ''} data-held={time && !still ? '' : undefined}>
        {children}
      </div>
      {!still && <div style={{ height: `calc(${LENGTH} * var(--vh))` }} />}
    </div>
  );
}
