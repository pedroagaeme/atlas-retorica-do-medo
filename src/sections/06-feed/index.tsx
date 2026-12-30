// Section 6. Look from Figma (page 2.0); text, days and figures from content/experimento.ts.
import { Fragment } from 'react';
import feed from '../../assets/media/feed-pedro.jpg';
import { experimento as e } from '../../content/experimento';
import Pinned from '../../flow/Pinned';
import Rich from '../../ui/Rich';
import FeedVideo from './FeedVideo';
import Form from './Form';
import s from './index.module.css';

type Profile = (typeof e.profiles)[number];
type Step = Profile['steps'][number];

/** Days, of the seven, that a step has got to. Pedro Braz's last one starts on day 5 and goes beyond the week. */
const REACHED = [
  [1, 3, 7],
  [1, 5, 6],
  [2, 3, 5, 7],
];
const HANDLES = ['@sabriihna_youth', '@mellmellias', 'Pedro Braz'];

export default function Section() {
  return (
    <div className={s.screen}>
      <header className={s.opening}>
        <img src={feed} alt="" />
        <div className={s.column}>
          <p className={s.kicker}>SEÇÃO 6 · O EXPERIMENTO</p>
          <h1 className={s.headline}>{e.title}</h1>
          <h2 className={s.subtitle}>{e.subsectionTitle}</h2>
          <p>
            <Rich>{e.intro}</Rich>
          </p>
        </div>
      </header>

      <section className={s.part}>
        <div className={`${s.column} ${s.box}`} data-anim="reveal">
          <h2 className={s.kicker}>{e.methodology.title}</h2>
          <dl className={s.method}>
            {e.methodology.items.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>
                  <Rich>{item.text}</Rich>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {e.profiles.map((profile, i) => (
        <Fragment key={profile.name}>
          <ProfileIntro profile={profile} n={i} />
          {i === 2 && <FeedVideo />}
          {profile.steps.map((step, k) => (
            <Pinned key={step.day}>
              <Day step={step} profile={i} reached={REACHED[i][k]} />
            </Pinned>
          ))}
        </Fragment>
      ))}

      <section className={s.part}>
        <div className={s.column}>
          <Comparison />
          <div className={s.box} data-anim="reveal">
            <h2 className={s.kicker}>{e.synthesis.title}</h2>
            <p>
              <Rich>{e.synthesis.text}</Rich>
            </p>
          </div>
        </div>
      </section>
      <Form />
    </div>
  );
}

/** Who the profile is and the way its feed went, on the newsroom's scale from 1 to 5. */
function ProfileIntro({ profile, n }: { profile: Profile; n: number }) {
  return (
    <section className={s.part}>
      <div className={s.column}>
        <p className={s.kicker}>PERFIL {n + 1} DE 3</p>
        <h2 className={s.name}>{profile.name}</h2>
        <p className={s.quiet}>{profile.subtitle}</p>
        {'description' in profile && <p>{profile.description}</p>}
        <div className={s.box} data-anim="reveal">
          <p className={s.kicker}>INTENSIDADE DO FEED · 1 (NEUTRO) A 5 (RADICALIZADO)</p>
          <ol className={s.phases}>
            {profile.phasesBar.map((phase) => (
              <li key={phase.phase} data-anim="item">
                <span className={s.quiet}>{phase.days}</span>
                <b>{phase.title}</b>
                <span>{phase.toxicity}</span>
                <span className={s.level} role="img" aria-label={`Nível ${phase.level} de 5`}>
                  {[1, 2, 3, 4, 5].map((l) => (
                    <i key={l} data-lit={l <= phase.level || undefined} />
                  ))}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** One day of a profile: the post, anonymised, and what the feed was doing. */
function Day({ step, profile, reached }: { step: Step; profile: number; reached: number }) {
  const post = step.reconstruction;
  return (
    <section className={s.day}>
      <div className={s.progress}>
        <div aria-hidden="true">
          {[1, 2, 3, 4, 5, 6, 7].map((d) => (
            <i key={d} data-lit={d <= reached || undefined} />
          ))}
        </div>
        <p>
          PERFIL {profile + 1} DE 3 · {step.day}
        </p>
      </div>
      <div className={s.post} data-layer="midia">
        <p className={s.format}>
          <span>{post.format}</span>
          <span>Reconstrução anonimizada</span>
        </p>
        <div className={s.target}>
          <p className={s.label} data-anim="mark">
            {post.label}
          </p>
          <span className={s.mark} data-anim="mark" aria-hidden="true" />
          <h3>
            <Rich>{post.headline}</Rich>
          </h3>
          <p>
            <Rich>{post.excerpt}</Rich>
          </p>
        </div>
        <div className={s.numbers}>
          {'engagement' in post && <p>{post.engagement}</p>}
          {'commentNote' in post && <p>{post.commentNote}</p>}
        </div>
      </div>
      <div className={s.sheet} data-anim="sheet">
        <p className={s.who}>
          <b>{HANDLES[profile]}</b> · {step.day}
        </p>
        <div data-anim="fade">
          <p className={s.kicker}>DISSECANDO O FEED</p>
          <div className={s.quote}>
            <h3>{step.title}</h3>
            <p>
              <Rich>{step.text}</Rich>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Comparison() {
  const [, ...columns] = e.comparisonTable.headers;
  return (
    <div className={s.box} data-anim="reveal">
      <h2 className={s.kicker}>A ROTA DOS TRÊS PERFIS</h2>
      {e.comparisonTable.rows.map(([who, ...cells]) => (
        <div key={who} className={s.route} data-anim="item">
          <h3>{who}</h3>
          <dl>
            {cells.map((cell, i) => (
              <div key={columns[i]}>
                <dt>{columns[i]}</dt>
                <dd>{cell}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
