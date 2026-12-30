import { useImperativeHandle, useRef, type CSSProperties, type ReactNode, type Ref } from 'react';
import foto from '../assets/icons/foto-3d6ae1.svg';
import { clamp } from '../lib/useScrollFrame';
import { cameraAt, type Stop } from './camera';
import { OUTLINES, REGION, TERRITORIES } from './layers';
import { PLACES, type Origin } from './places';
import s from './MapStage.module.css';

export interface MapState {
  /** The stop the camera is moving to, and how far along it is. */
  stop: Stop;
  p: number;
  /** Stops already reached, whose flags stay painted. */
  painted: readonly Stop[];
  /** The place whose pin and label are up, if any. */
  pinned: Origin | null;
  balloon: boolean;
  visited: boolean;
}
export interface MapHandle {
  show: (state: MapState) => void;
}

/** Design viewport the camera moves were drawn for. */
const DESIGN_HEIGHT = 874;

/** Live vector map; focus is where the camera looks, in design px from the middle. Positions are written straight to the DOM so scrolling does not re-render React. */
export default function MapStage({ ref, focus, children }: { ref: Ref<MapHandle>; focus: number; children?: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLParagraphElement>(null);

  useImperativeHandle(
    ref,
    () => ({
      show({ stop, p, painted, pinned, balloon, visited }) {
        const el = root.current;
        const map = world.current;
        if (!el || !map) return;
        const cam = cameraAt(stop, p);
        const scale = cam.s * Math.min(1, el.clientHeight / DESIGN_HEIGHT);
        const fx = el.clientWidth / 2 + focus;
        const fy = el.clientHeight / 2;
        map.style.transform = `translate(${fx - scale * cam.x}px, ${fy - scale * cam.y}px) scale(${scale})`;
        const paint = (node: Element, opacity: number) => {
          const st = (node as HTMLElement).style;
          st.opacity = String(opacity);
          st.visibility = opacity > 0 ? 'visible' : 'hidden';
        };
        OUTLINES.forEach((l, i) => paint(map.children[i], l.opacity(cam.s)));
        TERRITORIES.forEach((t, i) =>
          paint(
            map.children[OUTLINES.length + i],
            painted.includes(t.stop) ? 1 : t.stop === stop ? clamp((p - t.from) / (1 - t.from)) : 0,
          ),
        );
        const region = REGION.opacity(stop, p);
        paint(map.lastElementChild!, region);
        paint(caption.current!, region);
        const at = REGION.caption;
        caption.current!.style.transform = `translate(${fx + scale * (at.x - cam.x)}px, ${fy + scale * (at.y - cam.y)}px)`;
        el.querySelectorAll<HTMLElement>('[data-place]').forEach((node, i) => {
          const place = PLACES[i];
          const on = place.stop === pinned;
          node.style.transform = `translate(${fx + scale * (place.x - cam.x)}px, ${fy + scale * (place.y - cam.y)}px)`;
          node.toggleAttribute('data-on', on);
          node.toggleAttribute('data-balloon', on && balloon);
          node.toggleAttribute('data-visited', on && visited);
        });
      },
    }),
    [focus],
  );

  return (
    <div ref={root} className={s.stage} data-grid="paper" aria-hidden="true">
      <div ref={world} className={s.world}>
        {OUTLINES.map((l) => (
          <img key={l.src} src={l.src} alt="" className={s.layer} style={{ left: l.x, top: l.y, width: l.w, height: l.h }} />
        ))}
        {TERRITORIES.map((t) => (
          <img
            key={t.stop}
            src={t.flag}
            alt=""
            className={s.layer}
            style={{
              left: t.x, top: t.y, width: t.w, height: t.h,
              maskImage: `url("${t.mask}")`,
              maskPosition: `${t.mx}px ${t.my}px`,
              maskSize: `${t.mw}px ${t.mh}px`,
              maskRepeat: 'no-repeat',
            }}
          />
        ))}
        <img src={REGION.src} alt="" className={s.layer} style={{ left: REGION.x, top: REGION.y, width: REGION.w, height: REGION.h }} />
      </div>
      {children}
      <p ref={caption} className={s.caption}>
        <span>{REGION.caption.text}</span>
      </p>
      {PLACES.map((p) => (
        <div key={p.stop} className={s.place} data-place={p.stop}>
          <span className={s.pin} />
          <span className={s.label}>
            {p.city}
            <span className={s.tick} data-side={p.tick}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M6.5 11.2 9.8 14.3 15.6 8" stroke="#f5f5f4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
          <span className={s.balloon} style={{ left: p.balloon.x, top: p.balloon.y, '--tail': `${p.balloon.tail}px` } as CSSProperties}>
            {/* photo of the person goes here */}
            <img src={foto} alt="" width="38" height="38" data-placeholder="photo" />
            <span className={s.who}>
              <b>{p.person}</b>
              <small>{p.role}</small>
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}
