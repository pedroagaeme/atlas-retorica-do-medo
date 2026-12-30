import { useEffect, useRef } from 'react';
import { getScroller, setDragging } from '../lib/view';
import s from './Scrollbar.module.css';

/** The thumb is never shorter than one part in this many of the window. */
const LONGEST = 9;

/**
 * What scrolls on desktop is the screen of the tablet, whose own scrollbar
 * would sit inside the drawing. This is a native one at the edge of the
 * window, where a page has it, kept in step with that screen.
 */
export default function Scrollbar() {
  const bar = useRef<HTMLDivElement>(null);
  const length = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bar.current!;
    const box = getScroller();
    if (!box) return;
    const range = (n: HTMLElement) => Math.max(1, n.scrollHeight - n.clientHeight);
    let wrote = -1;
    const follow = () => {
      if (dragging) return;
      wrote = Math.round((box.scrollTop / range(box)) * range(el));
      if (Math.abs(el.scrollTop - wrote) >= 1) el.scrollTop = wrote;
    };
    const lead = () => {
      // our own writing comes back as an event too
      if (!dragging && Math.abs(el.scrollTop - wrote) < 2) return;
      box.scrollTop = (el.scrollTop / range(el)) * range(box);
    };
    let dragging = false;
    const press = () => {
      dragging = true;
      setDragging(true);
    };
    const release = () => {
      if (!dragging) return;
      dragging = false;
      setDragging(false);
      follow();
      box.dispatchEvent(new Event('scroll')); // lets a change of screen left halfway settle
    };
    const resize = () => {
      // at its true size the thumb would be a few pixels tall: the site is some 70 screens long
      length.current!.style.height = `${Math.min(box.scrollHeight / box.clientHeight, LONGEST) * el.clientHeight}px`;
      follow();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    ro.observe(box.firstElementChild!);
    box.addEventListener('scroll', follow, { passive: true });
    el.addEventListener('scroll', lead, { passive: true });
    el.addEventListener('pointerdown', press);
    addEventListener('pointerup', release);
    addEventListener('blur', release);
    return () => {
      ro.disconnect();
      box.removeEventListener('scroll', follow);
      el.removeEventListener('scroll', lead);
      el.removeEventListener('pointerdown', press);
      removeEventListener('pointerup', release);
      removeEventListener('blur', release);
      setDragging(false);
    };
  }, []);

  return (
    <div ref={bar} className={s.bar} aria-hidden="true" tabIndex={-1}>
      <div ref={length} />
    </div>
  );
}
