import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { sectionInUrl, writeSection } from '../lib/router';
import { useReveal } from '../lib/useReveal';
import { clamp, useScrollFrame } from '../lib/useScrollFrame';
import { isDragging, scrollToY, scrollTop, viewHeight, viewRect, viewWidth } from '../lib/view';
import { DESIGN_WIDTH, prefersReducedMotion, useLayout } from '../lib/viewport';
import { PaneContext } from './pane';
import { paintStatus } from '../device/statusBar';
import { holdScroll } from './hold';
import { PULL, sceneAt, type Kind, type Pose, type Scene } from './transitions';
import s from './Flow.module.css';

export interface Pane {
  id: string;
  /** Section that starts with this screen, if one does. */
  section?: number;
  background: string;
  /** How this screen comes in after the previous one. */
  enter?: Kind;
  content: ReactNode;
}

interface Props {
  panes: Pane[];
  home: ReactNode;
  /** Called with the progress of the opening and with the section being read. */
  onOpening: (p: number) => void;
  onSection: (section: number) => void;
}

/** State of the hand-overs between screens. */
interface Hands {
  /** Screens that have come in. */
  done: boolean[];
  /** The hand-over that is playing. */
  play: { i: number; from: number; to: number; onwards: boolean; start: number; ms: number; middle: number; land: number } | null;
  last: number;
  timer: number;
  raf: number;
  release: (() => void) | null;
}

const still = prefersReducedMotion();
const clock = () => performance.now();
const length = (kind?: Kind) => (still || !kind ? 0 : PULL[kind].length);

/** Scrolls to the start of a screen, once it has come in. */
export function goToPane(id: string, smooth = false) {
  const outer = document.querySelector<HTMLElement>(`[data-pane="${id}"]`);
  if (!outer) return;
  const top = scrollTop() + viewRect(outer).top + Number(outer.dataset.enter) * viewHeight();
  scrollToY(Math.ceil(top) + 1, smooth && !still ? 'smooth' : 'instant');
}

/** All screens of the site in one continuous scroll, handing over as in flow/transitions. */
export default function Flow({ panes, home, onOpening, onSection }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('');
  const { variant, zoom } = useLayout();
  const section = useRef(-1);
  const st = useRef<Hands>({ done: [], play: null, last: -1, timer: 0, raf: 0, release: null });

  const frame = () => {
    const el = root.current;
    if (!el) return;
    const s = st.current;
    const outers = [...el.querySelectorAll<HTMLElement>('[data-pane]')];
    const vh = viewHeight();
    const view = { w: viewWidth() / zoom, h: vh / zoom };
    let y = scrollTop();
    const tops = outers.map((o) => viewRect(o).top);
    const span = (n: number) => length(panes[n]?.enter) * vh;

    // Which hand-over are we at, and how far along is it?
    let i = Math.max(0, tops.findLastIndex((t) => t <= 0.5));
    let p = 1;
    if (!s.play && !still) {
      const step = y - s.last;
      const jump = s.last < 0 || Math.abs(step) > vh * 1.5 || isDragging();
      if (jump) outers.forEach((_, n) => (s.done[n] = n < i || (n === i && -tops[n] >= span(n) * 0.99)));
      // scrolled back out of a screen in one go
      else if (s.done[i + 1] && i + 1 < outers.length) i += 1;

      const kind = panes[i].enter;
      if (kind) {
        const pull = PULL[kind];
        const h = clamp(-tops[i] / span(i));
        if (s.done[i]) {
          p = 1 - pull.back * (1 - h);
          if (h < 0.04 && !isDragging()) start(i, p, false, y + tops[i], span(i));
        } else {
          p = pull.grip * h;
          if (h > 0.96 && !isDragging()) start(i, p, true, y + tops[i], span(i));
        }
      }
    }
    if (s.play) {
      const { play } = s;
      i = play.i;
      const t = clamp((clock() - play.start) / play.ms);
      p = play.from + (play.to - play.from) * t;
      // Both screens are pinned here, so where exactly the scroll is does not show.
      if (Math.abs(y - play.middle) > 1) scrollToY(play.middle);
      if (t === 1) {
        s.done[i] = play.onwards;
        s.play = null;
        scrollToY(play.land);
        s.release?.();
        s.release = null;
      }
      y = scrollTop();
    }
    s.last = y;

    const kind = panes[i].enter;
    const moving = !!kind && !still && p > 0.0005 && p < 0.9995;
    const scene = moving ? sceneAt(kind, p) : null;
    outers.forEach((outer, n) => {
      const card = outer.querySelector<HTMLElement>('[data-card]')!;
      // Without transitions every screen is simply part of the page.
      const shown = still || (n === i && p > 0.0005) || (n === i - 1 && p < 0.9995) || (n === i && n === 0);
      card.style.visibility = shown ? '' : 'hidden';
      pose(card, scene && n === i ? scene.to : scene && n === i - 1 ? scene.from : null, n === i, view, DESIGN_WIDTH[variant]);
      outer.style.zIndex = scene?.fromOnTop && n === i - 1 ? '3' : n === i ? '2' : '1';
    });
    behind(el.querySelector<HTMLElement>('[data-behind]')!, scene);

    onOpening(i === 0 ? 0 : kind === 'open' ? p : 1);
    setActive(moving ? '' : (panes[p >= 0.9995 ? i : i - 1]?.id ?? ''));

    // section in the address bar
    let at = 0;
    for (let n = p > 0.5 ? i : i - 1; n >= 0; n--)
      if (panes[n].section !== undefined) {
        at = panes[n].section!;
        break;
      }
    for (const mark of el.querySelectorAll<HTMLElement>('[data-section]')) {
      const m = Number(mark.dataset.section);
      if (m === at + 1 && viewRect(mark).top < vh * 0.5) at = m;
    }
    onSection(at);
    const sectionOf = (n: number) => panes.slice(0, n + 1).findLast((q) => q.section !== undefined)?.section ?? 0;
    paintStatus(sectionOf(i - 1), sectionOf(i), kind, still ? 1 : p);
    if (section.current !== at && section.current !== -1) writeSection(at);
    if (section.current !== -1) section.current = at;

    // A pull that is not carried through springs back.
    clearTimeout(s.timer);
    if (moving && !s.play && !s.raf && !isDragging()) {
      const from = y + tops[i];
      const to = s.done[i] ? Math.ceil(from + span(i)) + 1 : Math.floor(from) - 1;
      s.timer = window.setTimeout(() => glide(s, to), 220);
    }
  };

  /** Lets the hand-over to screen i play to its end, or back to its beginning. */
  const start = (i: number, from: number, onwards: boolean, top: number, span: number) => {
    const s = st.current;
    const { seconds } = PULL[panes[i].enter!];
    const to = onwards ? 1 : 0;
    cancelAnimationFrame(s.raf);
    s.raf = 0;
    s.release ??= holdScroll();
    s.play = {
      i, from, to, onwards,
      start: clock(),
      ms: seconds * 1000 * Math.abs(to - from),
      middle: Math.round(top + span / 2),
      land: onwards ? Math.ceil(top + span) + 1 : Math.floor(top) - 1,
    };
    const run = () => {
      latest.current();
      if (s.play) requestAnimationFrame(run);
    };
    requestAnimationFrame(run);
  };
  const latest = useRef(frame);
  useEffect(() => {
    latest.current = frame;
  });
  useScrollFrame(frame);

  useEffect(() => {
    const s = st.current;
    const stop = () => {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
    const touch = () => {
      stop();
      clearTimeout(s.timer);
    };
    addEventListener('wheel', stop, { passive: true });
    addEventListener('touchstart', touch, { passive: true });
    addEventListener('keydown', stop);
    return () => {
      touch();
      s.release?.();
      s.release = null;
      s.play = null;
      removeEventListener('wheel', stop);
      removeEventListener('touchstart', touch);
      removeEventListener('keydown', stop);
    };
  }, []);

  // “#/3” opens at Section 3. Fonts change the length of the text, so aim again once they are in.
  useLayoutEffect(() => {
    let live = true;
    let touched = false;
    const go = () => {
      if (!live || !root.current) return;
      const n = sectionInUrl();
      const mark = root.current.querySelector<HTMLElement>(`[data-section="${n}"]`);
      const pane = panes.find((q) => q.section === n);
      if (mark) {
        // first into the screen that holds it: coming in takes scroll of its own
        goToPane(mark.closest<HTMLElement>('[data-pane]')!.dataset.pane!);
        scrollToY(scrollTop() + viewRect(mark).top);
      } else if (pane) goToPane(pane.id);
      section.current = n;
    };
    const touch = () => (touched = true);
    const aim = () => !touched && go();
    // heights are written by the observers of the screens first
    requestAnimationFrame(() => requestAnimationFrame(aim));
    void document.fonts.ready.then(() => setTimeout(aim, 60));
    addEventListener('hashchange', go);
    addEventListener('wheel', touch, { passive: true, once: true });
    addEventListener('touchmove', touch, { passive: true, once: true });
    addEventListener('keydown', touch, { once: true });
    return () => {
      live = false;
      removeEventListener('hashchange', go);
      removeEventListener('wheel', touch);
      removeEventListener('touchmove', touch);
      removeEventListener('keydown', touch);
    };
    // once per layout
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant]);

  return (
    <div ref={root} className={s.flow}>
      <div className={s.behind} data-behind aria-hidden="true" inert>
        <div data-what="home">{home}</div>
        <div className={s.shade} data-what="shade" />
      </div>
      {panes.map((pane, i) => (
        <Screen key={pane.id} pane={pane} next={panes[i + 1]?.enter} first={i === 0} active={still || active === pane.id} zoom={zoom} />
      ))}
    </div>
  );
}

function Screen({ pane, next, first, active, zoom }: { pane: Pane; next?: Kind; first: boolean; active: boolean; zoom: number }) {
  const body = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = body.current!;
    const measure = () => el.style.setProperty('--h', `${viewRect(el).height / zoom}px`);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [zoom]);

  useReveal(card, active);

  const enter = first ? 0 : length(pane.enter);
  const style = {
    '--in': `calc(${enter} * var(--vh))`,
    '--out': `calc(${length(next)} * var(--vh))`,
    '--overlap': first || still ? '0px' : 'var(--vh)',
    '--bg': pane.background,
  } as CSSProperties;
  return (
    <div className={s.outer} style={style} data-pane={pane.id} data-enter={enter}>
      <div className={s.hold}>
        <div ref={body} className={s.body}>
          <div ref={card} className={s.card} data-card>
            <PaneContext value={active}>{pane.content}</PaneContext>
          </div>
        </div>
        <div className={s.out} />
      </div>
      <div className={s.in} />
    </div>
  );
}

/** Moves a screen as if only the part inside the view existed. Lengths are design px, like everything in the zoomed canvas. */
function pose(card: HTMLElement, to: Pose | null, atStart: boolean, view: { w: number; h: number }, design: number) {
  const st = card.style;
  card.toggleAttribute('data-moving', !!to);
  if (!to) {
    if (st.transform) st.transform = st.clipPath = st.transformOrigin = st.opacity = '';
    return;
  }
  const h = parseFloat(card.parentElement!.style.getPropertyValue('--h'));
  const side = (view.w - design) / 2;
  const top = atStart ? 0 : h - view.h;
  st.transformOrigin = `50% ${top + view.h / 2}px`;
  st.transform = `translateX(${to.x * view.w}px) scale(${to.scale})`;
  st.clipPath = `inset(${top}px ${-side}px ${h - view.h - top}px round ${to.radius}px)`;
  st.opacity = String(to.opacity);
}

function behind(el: HTMLElement, scene: Scene | null) {
  el.style.visibility = scene ? 'visible' : 'hidden';
  if (!scene) return;
  const part = (what: string) => el.querySelector<HTMLElement>(`[data-what="${what}"]`)!;
  part('home').style.display = scene.behind === 'home' ? '' : 'none';
  part('shade').style.opacity = String(scene.shade);
}

/** Short eased scroll that finishes a hand-over. */
function glide(st: { raf: number }, to: number) {
  const from = scrollTop();
  const duration = Math.min(700, 250 + Math.abs(to - from) * 0.7);
  const start = performance.now();
  const step = (now: number) => {
    const t = clamp((now - start) / duration);
    scrollToY(from + (to - from) * (1 - (1 - t) ** 3));
    st.raf = t < 1 ? requestAnimationFrame(step) : 0;
  };
  st.raf = requestAnimationFrame(step);
}
