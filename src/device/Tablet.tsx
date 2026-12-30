import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { scrollByY, setScroller } from '../lib/view';
import { useLayout } from '../lib/viewport';
import Scrollbar from './Scrollbar';
import s from './Tablet.module.css';

/** Desktop: the site runs on a horizontal tablet, as in the “desktop (tablet)” frames. */
export default function Tablet({ children }: { children: ReactNode }) {
  const { zoom, device } = useLayout();
  const screen = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    setScroller(screen.current);
    screen.current?.focus({ preventScroll: true });
    return () => setScroller(null);
  }, []);

  // Scrolling works with the pointer beside the tablet too.
  useEffect(() => {
    let y = 0;
    const outside = (e: Event) => !(e.target instanceof Node && screen.current?.contains(e.target));
    const wheel = (e: WheelEvent) => !e.defaultPrevented && outside(e) && scrollByY(e.deltaMode ? e.deltaY * 16 : e.deltaY);
    const start = (e: TouchEvent) => (y = e.touches[0].clientY);
    const move = (e: TouchEvent) => {
      if (e.defaultPrevented || !outside(e)) return;
      scrollByY(y - e.touches[0].clientY);
      y = e.touches[0].clientY;
    };
    addEventListener('wheel', wheel, { passive: true });
    addEventListener('touchstart', start, { passive: true });
    addEventListener('touchmove', move, { passive: true });
    return () => {
      removeEventListener('wheel', wheel);
      removeEventListener('touchstart', start);
      removeEventListener('touchmove', move);
    };
  }, []);

  const { width, height, bezel } = device!;
  return (
    <div className={s.desk} style={{ '--zoom': zoom } as CSSProperties}>
      <div className={s.paper} data-grid="paper" data-opening="paper" />
      <header className={s.headline} data-opening="headline" aria-hidden="true">
        <p className={s.title}>
          Atlas da Retórica do <span>Medo</span>
        </p>
        <p className={s.sub}>A infraestrutura digital e estética da extrema direita na América Latina.</p>
      </header>
      <div className={s.device} style={{ width, height, padding: bezel }} data-opening="device" data-real={bezel === 0 || undefined}>
        <div className={s.glass} data-glass>
          {bezel > 0 && (
            <div className={s.status} data-status aria-hidden="true">
              <b>9:41</b>
              <span>Dom 6 de dez.</span>
              <svg width="68" height="12" viewBox="0 0 68 12" fill="none">
                <path d="M2 8H1C0.447715 8 0 8.44772 0 9V11C0 11.5523 0.447715 12 1 12H2C2.55228 12 3 11.5523 3 11V9C3 8.44772 2.55228 8 2 8Z" fill="currentColor" />
                <path d="M7 6H6C5.44772 6 5 6.44772 5 7V11C5 11.5523 5.44772 12 6 12H7C7.55228 12 8 11.5523 8 11V7C8 6.44772 7.55228 6 7 6Z" fill="currentColor" />
                <path d="M12 3H11C10.4477 3 10 3.44772 10 4V11C10 11.5523 10.4477 12 11 12H12C12.5523 12 13 11.5523 13 11V4C13 3.44772 12.5523 3 12 3Z" fill="currentColor" />
                <path d="M17 0H16C15.4477 0 15 0.447715 15 1V11C15 11.5523 15.4477 12 16 12H17C17.5523 12 18 11.5523 18 11V1C18 0.447715 17.5523 0 17 0Z" fill="currentColor" />
                <path d="M44 0.5H61C62.933 0.5 64.5 2.067 64.5 4V8C64.5 9.933 62.933 11.5 61 11.5H44C42.067 11.5 40.5 9.933 40.5 8V4C40.5 2.067 42.067 0.5 44 0.5Z" stroke="currentColor" strokeOpacity={0.5} />
                <path d="M57.5 2.5H44.5C43.3954 2.5 42.5 3.39543 42.5 4.5V7.5C42.5 8.60457 43.3954 9.5 44.5 9.5H57.5C58.6046 9.5 59.5 8.60457 59.5 7.5V4.5C59.5 3.39543 58.6046 2.5 57.5 2.5Z" fill="currentColor" />
                <path d="M68 5C68 4.44772 67.5523 4 67 4C66.4477 4 66 4.44772 66 5V7C66 7.55228 66.4477 8 67 8C67.5523 8 68 7.55228 68 7V5Z" fill="currentColor" fillOpacity={0.5} />
              </svg>
            </div>
          )}
          <div ref={screen} className={s.scroller} data-framed={bezel > 0 || undefined} tabIndex={-1}>
            {children}
          </div>
        </div>
      </div>
      {bezel > 0 && <Scrollbar />}
    </div>
  );
}
