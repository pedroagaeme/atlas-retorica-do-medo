import { fontes } from '../content/fontes';
import s from './Sources.module.css';

interface Source {
  section: string;
  citation: string;
  linkLabel?: string;
  href?: string;
}

/** The sources of the whole piece, folded. */
export default function Sources() {
  const items: Source[] = fontes.items;
  return (
    <details className={s.sources}>
      <summary>
        <h2>{fontes.title}</h2>
        <span aria-hidden="true">›</span>
      </summary>
      <p>{fontes.subtitle}</p>
      <ul>
        {items.map((item) => (
          <li key={item.section + item.citation}>
            <b>{item.section}</b>
            {item.citation}{' '}
            {item.href && (
              <a href={item.href} target="_blank" rel="noreferrer">
                {item.linkLabel ?? 'Abrir'}
              </a>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}
