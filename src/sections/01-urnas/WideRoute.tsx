import map from '../../assets/icons/mapa-rota-largo.svg';
import s from './WideRoute.module.css';

/** Stops in the order of the trip, on the projection of mapa-rota-largo.svg. */
const STOPS = [
  { name: 'Brasil', id: 'brasil', x: 389.6, y: 215.8, side: 'right' },
  { name: 'Argentina', id: 'argentina', x: 345.2, y: 304.4, side: 'right' },
  { name: 'Equador', id: 'equador', x: 260.1, y: 148.9, side: 'left' },
  { name: 'Miami', id: 'miami', x: 252.9, y: 35, side: 'right' },
];

/** The route of the tablet layout: the map takes the whole card. In Figma it is the narrow phone map. */
export default function WideRoute() {
  return (
    <div className={s.map}>
      <img src={map} alt="" width="626" height="340" />
      <div data-layer="rota">
        <svg width="626" height="340" viewBox="0 0 626 340" fill="none" aria-hidden="true">
          <path
            pathLength={1}
            d="M389.6 215.8C392 262 374 300 345.2 304.4C300 290 268 214 260.1 148.9C243 112 240 72 252.9 35"
            stroke="var(--color-accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {STOPS.map((stop) => (
        <div key={stop.id} className={s.stop} style={{ left: stop.x, top: stop.y }}>
          <i className={s.dot} data-layer={`ponto-${stop.id}`} />
          <p className={s.label} data-layer={`rotulo-${stop.id}`} data-side={stop.side}>
            {stop.name}
          </p>
        </div>
      ))}
    </div>
  );
}
