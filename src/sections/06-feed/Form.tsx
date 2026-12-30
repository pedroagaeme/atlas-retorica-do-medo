import type { CSSProperties } from 'react';
import { experimento } from '../../content/experimento';
import Rich from '../../ui/Rich';
import s from './index.module.css';

const f = experimento.forms;

/** 6.2: the 250 answers to the form. */
export default function Form() {
  const { highlightStat: stat, networksChart: networks, elementsChart: elements } = f;
  return (
    <section className={s.part}>
      <div className={s.column}>
        <p className={s.kicker}>SEÇÃO 6.2 · LEVANTAMENTO PRÓPRIO (N = 250)</p>
        <h2 className={s.name}>{f.title}</h2>
        {f.introParagraphs.map((p) => (
          <p key={p}>
            <Rich>{p}</Rich>
          </p>
        ))}

        <figure className={s.box} data-anim="reveal">
          <figcaption className={s.kicker}>EXPOSIÇÃO FORA DA BOLHA</figcaption>
          <p className={s.big}>{stat.value}</p>
          <Bar value={stat.percent} accent />
          <p>{stat.label}</p>
          <p className={s.quiet}>{stat.sub}</p>
        </figure>

        <p>
          <Rich>{f.analysisParagraphs[0]}</Rich>
        </p>
        <Bars title={elements.title} note={`${elements.subtitle} Múltipla escolha.`} bars={elements.bars}>
          {elements.highlight}
        </Bars>
        <p>
          <Rich>{f.analysisParagraphs[1]}</Rich>
        </p>
        <Bars title={networks.title} note="Base: 250 participantes. Múltipla escolha." bars={networks.bars} />
        {f.analysisParagraphs.slice(2).map((p) => (
          <p key={p}>
            <Rich>{p}</Rich>
          </p>
        ))}
        <p className={s.quiet}>{f.footnote}</p>
      </div>
    </section>
  );
}

const Bar = ({ value, accent }: { value: number; accent?: boolean }) => (
  <span className={s.bar} aria-hidden="true">
    <i data-anim="grow" data-accent={accent || undefined} style={{ '--v': `${value}%` } as CSSProperties} />
  </span>
);

interface BarsProps {
  title: string;
  note: string;
  bars: { label: string; value: number; display: string; accent?: boolean }[];
  children?: string;
}
function Bars({ title, note, bars, children }: BarsProps) {
  return (
    <figure className={s.box} data-anim="reveal">
      <figcaption className={s.kicker}>{title}</figcaption>
      {bars.map((bar) => (
        <div key={bar.label} className={s.row}>
          <span>{bar.label}</span>
          <b>{bar.display}</b>
          <Bar value={bar.value} accent={bar.accent} />
        </div>
      ))}
      {children && <p>{children}</p>}
      <p className={s.quiet}>{note}</p>
    </figure>
  );
}
