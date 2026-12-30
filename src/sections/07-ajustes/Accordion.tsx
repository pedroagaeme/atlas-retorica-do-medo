import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { usePaneActive } from '../../flow/pane';
import { useScrollFrame } from '../../lib/useScrollFrame';
import { scrollByY, scrollTop, viewHeight, viewRect } from '../../lib/view';
import { prefersReducedMotion, useLayout } from '../../lib/viewport';
import { useFronts } from './fronts';
import Toggle from './Toggle';
import s from './Accordion.module.css';

/** A setting opens when its row gets this far up the view. */
const OPEN_AT = 0.8;
/** Scrolled this far (in views) while a setting unfolds, the reader is ahead of it. */
const AHEAD = 0.2;
const still = prefersReducedMotion();

/**
 * Shows a panel unfolding. The layout is already the final one: the text is
 * uncovered and what follows slides down from where it was. Only the part in
 * view moves, at reading pace, however long the text is, and nothing is laid
 * out again on the way. Returns the animations, so that they can hurry when the
 * reader scrolls on.
 */
function unfold(card: HTMLElement, row: Element, zoom: number): Animation[] {
  const panel = row.querySelector<HTMLElement>('[data-panel]')!;
  const box = viewRect(panel);
  const vh = viewHeight();
  // some more than what is in view, in case the reader scrolls on meanwhile
  const way = Math.min(box.height, Math.max(0, vh - box.top) + vh * 0.5);
  const from = box.height / zoom;
  const to = (box.height - way) / zoom;
  const timing = { duration: 900 + way * 0.7, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'backwards' as const };
  const below: Element[] = [];
  for (let el = row.nextElementSibling; el; el = el.nextElementSibling) below.push(el);
  if (card.nextElementSibling) below.push(card.nextElementSibling);
  const all = below.map((el) => el.animate([{ transform: `translateY(${-from}px)` }, { transform: `translateY(${-to}px)` }], timing));
  all.push(card.animate([{ clipPath: `inset(0 0 ${from}px round 16px)` }, { clipPath: `inset(0 0 ${to}px round 16px)` }], timing));
  all.push(panel.animate([{ clipPath: `inset(0 0 ${from}px)` }, { clipPath: `inset(0 0 ${to}px)` }], timing));
  all.push(panel.firstElementChild!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: 150, easing: 'ease-out', fill: 'backwards' }));
  return all;
}

/**
 * The four settings in one card, one open at a time and at its full
 * length. Reading on opens the next one; the one before closes once it is out
 * of sight, and the scroll is moved along so that nothing jumps. On the phone it
 * stays open instead: moving the scroll there would stop the finger's fling.
 */
export default function Accordion({ items }: { items: { title: string; content: ReactNode }[] }) {
  const { zoom, variant } = useLayout();
  const { on } = useFronts();
  const active = usePaneActive();
  const card = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<readonly number[]>([]);
  /** Last setting the reading has opened. */
  const [reached, setReached] = useState(-1);
  const lastY = useRef(0);
  /** Row that must stay where it is while something above it closes. */
  const anchor = useRef<{ el: Element; top: number } | null>(null);

  const keep = (el: Element) => (anchor.current = { el, top: viewRect(el).top });
  const before = useRef<readonly number[]>([]);
  const unfolding = useRef<{ from: number; all: Animation[] } | null>(null);
  useLayoutEffect(() => {
    if (anchor.current) {
      const { el, top } = anchor.current;
      anchor.current = null;
      scrollByY(viewRect(el).top - top);
      lastY.current = scrollTop();
    }
    const opened = open.find((i) => !before.current.includes(i));
    before.current = open;
    if (opened !== undefined && !still) {
      unfolding.current = { from: scrollTop(), all: unfold(card.current!, card.current!.children[opened + 1], zoom) };
    }
  }, [open, zoom]);

  useScrollFrame(() => {
    if (!card.current || !active) return;
    const y = scrollTop();
    const down = y > lastY.current;
    lastY.current = y;
    const rows = [...card.current.children].slice(1);

    // never let the reader overtake the text: the further on, the quicker it opens
    if (unfolding.current) {
      const ahead = (y - unfolding.current.from) / viewHeight() - AHEAD;
      if (ahead > 0) {
        unfolding.current.all.forEach((a) => a.playState === 'running' && a.updatePlaybackRate(1 + ahead * 12));
      }
    }

    // close what has gone out at the top
    const tidy = variant === 'tablet';
    const gone = !tidy ? undefined : open.find((i) => i < Math.max(...open) && viewRect(rows[i]).bottom < 0);
    const last = tidy && open.length === 1 && open[0] === items.length - 1 && viewRect(rows[open[0]]).bottom < 0 ? open[0] : undefined;
    const close = gone ?? last;
    if (close !== undefined) {
      keep(card.current.nextElementSibling ?? rows[rows.length - 1]);
      if (close !== last) keep(rows[close + 1]);
      setOpen(open.filter((i) => i !== close));
      return;
    }

    // open the next one, unless the reader has been opening and closing by hand
    const next = reached + 1;
    if (!down || next >= items.length || (reached >= 0 && !open.includes(reached))) return;
    const top = viewRect(rows[next]).top;
    const settled = reached < 0 || !rows[reached].querySelector('[data-panel]')!.getAnimations().length;
    if (settled && top < viewHeight() * OPEN_AT && top > 0) {
      setOpen([...open, next]);
      setReached(next);
    }
  });

  const toggle = (i: number, row: Element) => {
    keep(row);
    setOpen(open.includes(i) ? open.filter((n) => n !== i) : [i]);
    setReached((old) => Math.max(old, i));
  };

  return (
    <div ref={card} className={s.card}>
      <p className={s.kicker}>QUATRO FRENTES</p>
      {items.map(({ title, content }, i) => {
        const isOpen = open.includes(i);
        return (
          <section key={title} className={s.item} data-open={isOpen || undefined}>
            <div className={s.row}>
              <h2 className={s.title}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`frente-${i + 1}`}
                  onClick={(e) => toggle(i, e.currentTarget)}
                >
                  <span className={s.chevron} aria-hidden="true">
                    ›
                  </span>
                  {title}
                </button>
              </h2>
              <span className={s.state} aria-hidden="true">
                <i data-shown={!on[i] || undefined}>DESLIGADO</i>
                <i data-shown={on[i] || undefined}>LIGADO</i>
              </span>
              <Toggle front={i + 1} when={still || i <= reached} />
            </div>
            <div id={`frente-${i + 1}`} className={s.panel} data-panel data-closed={!isOpen || undefined} inert={!isOpen}>
              <div className={s.content}>{content}</div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
