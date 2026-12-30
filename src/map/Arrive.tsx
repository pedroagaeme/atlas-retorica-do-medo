import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { viewHeight, viewRect } from '../lib/view';
import { useScrollFrame } from '../lib/useScrollFrame';
import { useLayout } from '../lib/viewport';
import s from './Arrive.module.css';

interface Props {
  /** The last text: the screen ends with it, so it stays. */
  last?: boolean;
  children: ReactNode;
}

/**
 * Phone: a text that comes and goes over the open map without sliding. It is
 * already in its place, unseen, when the map has finished moving; there it
 * holds still while its gradient and first lines fade in, and only then
 * scrolls on. Read to the end, it holds still again and fades out.
 */
export default function Arrive({ last, children }: Props) {
  const outer = useRef<HTMLDivElement>(null);
  const held = useRef<HTMLDivElement>(null);
  const { zoom } = useLayout();

  // where to stick so that the end of the text stays at the lower edge of the view
  useLayoutEffect(() => {
    const el = held.current!;
    const measure = () => el.style.setProperty('--h', `${viewRect(el).height / zoom}px`);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [zoom]);

  useScrollFrame(() => {
    const el = outer.current;
    if (!el) return;
    const vh = viewHeight();
    const box = viewRect(el);
    el.toggleAttribute('data-shown', box.top < -0.06 * vh && (last || box.bottom > 1.35 * vh));
  });

  return (
    <div ref={outer} className={s.arrive} data-last={last || undefined}>
      <div ref={held} className={s.held}>
        <div className={s.text}>{children}</div>
      </div>
    </div>
  );
}
