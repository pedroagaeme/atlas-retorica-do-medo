import icone from '../../assets/icons/icone-09174d.svg';
import jornal from '../../assets/icons/glyph-jornal-1dfb07.svg';
import s from './HomeScreen.module.css';

const APPS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'elit', 'sed', 'tempor', 'magna', 'Notícias',
  'aliqua', 'enim', 'minim', 'veniam', 'quis', 'nostrud', 'ullamco', 'labor', 'nisi', 'aute',
];
const COLOURS = ['#57534e', '#a8a29e', '#d6d3d1', '#fafaf9'];

/** Home screen of the device (Figma layer “Tela inicial”), seen when an app closes or changes. */
export default function HomeScreen({ badge = false }: { badge?: boolean }) {
  return (
    <div className={s.home} data-layer="tela-inicial">
      <div className={s.apps}>
        {APPS.map((name, i) => (
          <div key={name} className={s.app}>
            <span
              className={s.icon}
              data-layer={name === 'Notícias' ? 'app-noticias' : undefined}
              style={{ background: i === 0 || name === 'Notícias' ? '#fafaf9' : COLOURS[i % 4] }}
            >
              {i === 0 && <img src={icone} alt="" className={s.small} />}
              {name === 'Notícias' && <img src={jornal} alt="" className={s.glyph} />}
              {name === 'Notícias' && badge && (
                <b className={s.badge} data-layer="notificacao">
                  1
                </b>
              )}
            </span>
            <span className={s.name}>{name}</span>
          </div>
        ))}
      </div>
      <div className={s.dock}>
        {[1, 2, 3, 0].map((c) => (
          <span key={c} className={s.icon} style={{ background: COLOURS[c] }} />
        ))}
      </div>
    </div>
  );
}
