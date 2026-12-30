import { useRef } from 'react';
import { clamp, useScrollFrame } from '../../lib/useScrollFrame';
import { viewHeight, viewRect } from '../../lib/view';
import { useLayout } from '../../lib/viewport';
import Mobile from './Mobile';
import Tablet from './Tablet';
import s from './editor.module.css';

/** Reading progress (0–1) at which each scene, from the second on, is cut in. From the Figma timeline. */
const CUTS = [
  0.0029, 0.0112, 0.0437, 0.1312, 0.1427, 0.1972, 0.327, 0.3448, 0.4397, 0.5418, 0.5905, 0.6019, 0.6858, 0.7453, 0.7888,
  0.8398, 0.8559, 0.9211,
];
const STARTS = [0, ...CUTS];
const SCENES = ['#3f3a36', '#4a3b33', '#2f3a3a', '#3b3446', '#463a2c', '#33402f'];
/** Stretch of the text about cuts every two seconds, where the preview flickers. */
const BURST = [0.14, 0.25] as const;
/** Length of the video the section takes apart, in seconds. */
const VIDEO = 15;

/** Sound wave, one bar every 5 units; the swell is the one drawn in Figma. */
const BARS = 200;
const WAVE = Array.from({ length: BARS }, (_, i) => {
  const h = 3 + 15 * Math.abs(Math.sin(i * 0.11) * Math.cos(i * 0.043 + 0.6)) + 4 * Math.abs(Math.sin(i * 1.7));
  return `M${i * 5 + 2.5} ${(12 - h / 2).toFixed(1)}v${h.toFixed(1)}`;
}).join('');

/**
 * The page is a video editor cut down to its essentials: the text on the
 * left, the preview in a panel of its own and, below, clips and sound showing
 * how far one has read. Simpler than in Figma, so that the text leads.
 */
export default function Section() {
  const { variant } = useLayout();
  const root = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const time = useRef<HTMLSpanElement>(null);

  useScrollFrame(() => {
    const el = root.current;
    if (!el || !scene.current || !time.current) return;
    const box = viewRect(el);
    const p = clamp(-box.top / Math.max(1, box.height - viewHeight()));
    const n = STARTS.findLastIndex((t) => t <= p);
    const burst = p > BURST[0] && p < BURST[1] ? Math.floor(((p - BURST[0]) / (BURST[1] - BURST[0])) * 10) : 0;
    scene.current.style.backgroundColor = SCENES[(n + burst) % SCENES.length];
    scene.current.toggleAttribute('data-alt', (n + burst) % 2 === 1);
    time.current.textContent = `00:${String(Math.floor(p * VIDEO)).padStart(2, '0')}`;
    // only where it is used: set on the section, it would restyle all of its text on every frame
    el.querySelectorAll<HTMLElement>('[data-read]').forEach((n) => n.style.setProperty('--read', p.toFixed(4)));
    el.querySelectorAll('[data-clip]').forEach((clip, i) => clip.toggleAttribute('data-now', i === n));
  });

  const preview = (
    <div className={s.preview}>
      <div ref={scene} className={s.scene}>
        <i />
        <i />
      </div>
    </div>
  );
  return (
    <div ref={root} className={s.editor}>
      <header className={s.bar}>
        <h2>A autópsia da isca</h2>
        <p className={s.time} aria-hidden="true">
          <span ref={time}>00:00</span> / 00:{VIDEO}
        </p>
        {variant === 'mobile' && preview}
      </header>
      <div className={s.work}>
        <div className={s.text}>{variant === 'tablet' ? <Tablet /> : <Mobile />}</div>
        {variant === 'tablet' && (
          <aside className={s.side} aria-hidden="true">
            <div className={s.player}>
              {preview}
              <div className={s.controls}>
                <svg width="10" height="12" viewBox="0 0 10 12">
                  <path d="M0 0l10 6-10 6z" fill="currentColor" />
                </svg>
                <span className={s.progress} data-read />
              </div>
            </div>
          </aside>
        )}
      </div>
      <div className={s.tracks} aria-hidden="true">
        <div className={s.lanes} data-read>
          <div className={s.clips}>
            {STARTS.map((from, i) => (
              <i key={from} data-clip style={{ flexGrow: (STARTS[i + 1] ?? 1) - from }} />
            ))}
          </div>
          <div className={s.wave}>
            {['heard', 'rest'].map((part) => (
              <svg key={part} data-part={part} viewBox={`0 0 ${BARS * 5} 24`} preserveAspectRatio="none">
                <path d={WAVE} />
              </svg>
            ))}
          </div>
          <b className={s.needle} />
        </div>
      </div>
    </div>
  );
}
