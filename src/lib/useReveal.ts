import { useEffect, type RefObject } from 'react';
import { getScroller } from './view';

/** Kinds that Section 6 runs on the scroll instead (flow/Pinned). */
const HELD = ['mark', 'sheet', 'fade'];

/** Marks every [data-anim] element of a screen with data-in the first time it is seen, once the screen has come in. */
export function useReveal(root: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    const el = root.current;
    if (!el || !active) return;
    const targets = [...el.querySelectorAll<HTMLElement>('[data-anim]:not([data-in])')].filter(
      (t) => !HELD.includes(t.dataset.anim!) && !t.closest('[inert]:not([data-panel])'),
    );
    const counts = new Map<string, number>();
    const groups = new Map<Element, string>();
    // Clipped or displaced elements are poor targets for the observer, so some
    // kinds wait for the element they belong to instead.
    const triggers = new Map<Element, HTMLElement[]>();
    for (const t of targets) {
      const kind = t.dataset.anim!;
      // stagger inside the nearest revealed block, per kind of animation
      const scope = t.parentElement?.closest('[data-anim="reveal"]') ?? t.parentElement!;
      if (!groups.has(scope)) groups.set(scope, String(groups.size));
      const id = `${groups.get(scope)}:${kind}`;
      const i = counts.get(id) ?? 0;
      counts.set(id, i + 1);
      if (kind !== 'reveal' && !t.style.getPropertyValue('--i')) t.style.setProperty('--i', String(i));
      if (kind === 'dots') [...t.children].forEach((c, n) => (c as HTMLElement).style.setProperty('--i', String(n)));
      const trigger = ['grow', 'rise', 'flip'].includes(kind) ? t.parentElement! : t;
      triggers.set(trigger, [...(triggers.get(trigger) ?? []), t]);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target.closest('[data-closed]')) continue;
          if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
          triggers.get(e.target)?.forEach((t) => (t.dataset.in = ''));
          io.unobserve(e.target);
        }
      },
      { root: getScroller(), rootMargin: '0px 0px -10% 0px', threshold: [0, 0.01] },
    );
    triggers.forEach((_, trigger) => io.observe(trigger));
    return () => io.disconnect();
  }, [root, active]);
}
