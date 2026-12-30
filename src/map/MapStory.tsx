import { useEffect, useRef, useState, type ReactNode } from 'react';
import { clamp, useScrollFrame } from '../lib/useScrollFrame';
import { viewHeight, viewRect } from '../lib/view';
import { usePaneActive } from '../flow/pane';
import { prefersReducedMotion, useLayout } from '../lib/viewport';
import MapStage, { type MapHandle, type MapState } from './MapStage';
import type { Stop } from './camera';
import { LOCATION, type Origin } from './places';
import s from './MapStory.module.css';

/** Seconds the first camera move takes on the tablet layout, where it plays by itself. */
const OPENING = 2.4;

/** What the search field says while the camera travels to each stop. */
const EN_ROUTE: Record<Stop, Origin> = {
  hungary: 'world',
  'latin-america': 'world',
  argentina: 'latin-america',
  'el-salvador': 'latin-america',
  usa: 'world',
};

/**
 * A map pinned to the window with the text scrolling over it.
 *
 * Children mark the itinerary with data attributes:
 * - data-map-stop="…"     (phone) a stretch of open map; the camera travels while it scrolls by
 * - data-map-chapter="…"  (tablet) text beside the map; the camera travels as the chapter comes in
 */
export default function MapStory({ children }: { children: ReactNode }) {
  const { variant } = useLayout();
  const active = usePaneActive();
  const root = useRef<HTMLDivElement>(null);
  const map = useRef<MapHandle>(null);
  const opening = useRef(prefersReducedMotion() ? 1 : 0);
  const [place, setPlace] = useState<Origin>('world');

  const update = () => {
    if (!root.current || !map.current) return;
    const nodes = [...root.current.querySelectorAll<HTMLElement>('[data-map-stop],[data-map-chapter]')];
    if (!nodes.length) return;
    const vh = viewHeight();
    const tops = nodes.map((n) => viewRect(n).top);
    const stopOf = (n: HTMLElement) => (n.dataset.mapStop ?? n.dataset.mapChapter) as Stop;
    let state: MapState;
    let location: Origin;

    if (variant === 'tablet') {
      const i = Math.max(0, tops.findLastIndex((t) => t < vh * 0.9));
      const p = i === 0 ? opening.current : clamp((vh * 0.9 - tops[i]) / (vh * 0.75));
      const stop = stopOf(nodes[i]);
      const before: Origin = i ? stopOf(nodes[i - 1]) : 'world';
      const there = p > 0.97;
      const read = viewRect(nodes[i]).bottom < vh * 1.1;
      state = {
        stop, p,
        painted: nodes.slice(0, i).map(stopOf),
        pinned: there ? stop : p < 0.04 ? before : null,
        balloon: there && !read,
        visited: there ? read : true,
      };
      location = there ? stop : p < 0.04 ? before : EN_ROUTE[stop];
    } else {
      const i = Math.max(0, tops.findLastIndex((t) => t <= 1));
      const node = nodes[i];
      const stop = stopOf(node);
      const before: Origin = i ? stopOf(nodes[i - 1]) : 'world';
      {
        const q = clamp(-tops[i] / Math.max(1, viewRect(node).height - vh));
        const wait = before === 'world' ? 0 : 0.1;
        const p = clamp((q - wait) / (0.68 - wait));
        const there = p > 0.97;
        const read = -tops[i] > viewRect(node).height;
        state = {
          stop, p,
          painted: nodes.slice(0, i).map(stopOf),
          pinned: there ? stop : p === 0 ? before : null,
          balloon: q > 0.74 && -tops[i] < viewRect(node).height - 0.74 * vh,
          visited: !there || read,
        };
        location = there ? stop : p === 0 ? before : EN_ROUTE[stop];
      }
    }
    map.current.show(state);
    setPlace(location);
  };
  useScrollFrame(update);

  // Tablet: the opening move is not tied to the scroll, it plays once.
  const latest = useRef(update);
  useEffect(() => {
    latest.current = update;
  });
  useEffect(() => {
    if (variant !== 'tablet' || !active || opening.current === 1) return;
    const duration = OPENING * 1000;
    let raf = 0;
    let start = 0;
    const step = (now: number) => {
      start ||= now + 300;
      opening.current = clamp((now - start) / duration, opening.current);
      latest.current();
      if (opening.current < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [variant, active]);

  return (
    <div ref={root} className={s.story} data-variant={variant}>
      <div className={s.pinned}>
        <MapStage ref={map} focus={variant === 'tablet' ? -291 : 0}>
          {variant === 'tablet' && <div className={s.shade} />}
        </MapStage>
      </div>
      <header className={s.bar}>
        <span className={s.brand}>Atlas</span>
        <span className={s.where} data-world={place === 'world' || undefined} aria-live="polite">
          {LOCATION[place]}
        </span>
      </header>
      <div className={s.content}>{children}</div>
    </div>
  );
}
