import s from './WideCalendar.module.css';

interface Month {
  title: string;
  slug: string;
  legend: string;
  /** Column of the 1st (0 = Sunday) and number of days. */
  first: number;
  days: number;
  black: number;
  orange: number[];
  items: [string, string][];
}

const OCT: Month = {
  title: 'Outubro 2026', slug: 'mes-outubro-2026', legend: 'legenda-out-2026', first: 4, days: 31, black: 25, orange: [27, 28],
  items: [['25', 'eleição presidencial'], ['27', 'Flávio deixa o Brasil'], ['28', 'carta de Miami']],
};
const FEB: Month = {
  title: 'Fevereiro 2024', slug: 'mes-fevereiro-2024', legend: 'legenda-fev-2024', first: 4, days: 29, black: 8, orange: [12, 13, 14],
  items: [['8', 'Operação Tempus Veritatis'], ['12–14', 'Embaixada da Hungria']],
};

/** Months from January 2024 on an axis of three years, in % of the width. */
const at = (months: number) => `${(months / 36) * 100}%`;
const FROM = 33.5;
const TO = 1.5;

/** The calendar of the tablet layout, across the whole card. In Figma it is the narrow phone calendar. */
export default function WideCalendar() {
  return (
    <div className={s.card} data-anim="reveal">
      <div className={s.head}>
        <p>Calendário</p>
        <p>Voltando no tempo</p>
      </div>
      <div className={s.axis}>
        {[2024, 2025, 2026].map((year, i) => (
          <span key={year} className={s.year} style={{ left: at(i * 12) }}>
            {year}
          </span>
        ))}
        <i className={s.end} style={{ left: at(TO) }} />
        <i className={s.end} style={{ left: at(FROM) }} />
        <b className={s.name} style={{ left: at(TO) }}>
          Fev
        </b>
        <b className={s.name} style={{ left: at(FROM) }}>
          Out
        </b>
        <i className={s.trail} data-layer="rastro" style={{ left: at(TO), width: at(FROM - TO) }} />
        {/* as wide as the trip, so that it can travel by its own width */}
        <div className={s.carrier} data-layer="marcador" style={{ left: at(TO), width: at(FROM - TO) }}>
          <i />
        </div>
      </div>
      <div className={s.body}>
        <div className={s.months}>
          {[OCT, FEB].map((m) => (
            <Days key={m.slug} month={m} />
          ))}
        </div>
        <div>
          <div className={s.titles} data-layer="mes-janela">
            <p>{OCT.title}</p>
            <p>{FEB.title}</p>
          </div>
          <div className={s.legends}>
            {[OCT, FEB].map((m) => (
              <ul key={m.legend} data-layer={m.legend}>
                {m.items.map(([day, text], i) => (
                  <li key={day}>
                    <i data-first={i === 0 || undefined} />
                    <b>{day}</b> {text}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Days({ month: { slug, first, days, black, orange } }: { month: Month }) {
  return (
    <div className={s.days} data-layer={slug}>
      {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
        <span key={i} className={s.week}>
          {d}
        </span>
      ))}
      {Array.from({ length: days }, (_, i) => i + 1).map((d) => (
        <span
          key={d}
          style={d === 1 ? { gridColumnStart: first + 1 } : undefined}
          data-mark={d === black ? 'black' : orange.includes(d) ? 'orange' : undefined}
          data-start={d === orange[0] || undefined}
          data-end={d === orange[orange.length - 1] || undefined}
        >
          {d}
        </span>
      ))}
    </div>
  );
}
