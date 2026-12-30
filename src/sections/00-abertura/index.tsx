import { useEffect, useRef, type CSSProperties } from 'react';
import { viewHeight } from '../../lib/view';
import { prefersReducedMotion, useLayout } from '../../lib/viewport';
import PhoneArticle from '../01-urnas/Mobile';
import TabletArticle from '../01-urnas/Tablet';
import HomeScreen from './HomeScreen';
import Intro, { AppSocial } from './Intro';
import { attachOpening } from './playhead';
import { idleFeed, phoneOpening, tabletOpening } from './timeline';
import './touch.css';
import s from './index.module.css';

/** Height of the frame the opening was drawn in. */
const FRAME = 874;

/**
 * Opening: the device scrolls a social feed, goes to its home screen and a
 * notification opens the news app, which grows into Section 1.
 */
export default function Section() {
  const { zoom, variant } = useLayout();
  const stage = useRef<HTMLDivElement>(null);
  const vh = (variant === 'mobile' ? window.innerHeight : viewHeight()) / zoom;
  const fit = Math.min(1.25, vh / FRAME);

  useEffect(() => {
    if (prefersReducedMotion() || !stage.current) return;
    const run =
      variant === 'tablet' ? tabletOpening(stage.current) : phoneOpening(stage.current, { fit, top: (FRAME - vh) / 2 });
    const detach = attachOpening(run.seek, 1.7);
    const stopFeed = idleFeed(stage.current);
    return () => {
      detach();
      stopFeed();
      run.cancel();
    };
  }, [variant, fit, vh, zoom]);

  return (
    <div className={s.screen} data-grid={variant === 'mobile' ? 'paper' : undefined}>
      <h1 className="sr-only">Atlas da Retórica do Medo: a infraestrutura digital e estética da extrema direita na América Latina</h1>
      {variant === 'tablet' && prefersReducedMotion() ? (
        <div className={s.still} aria-hidden="true">
          <p>
            Atlas da Retórica do <span>Medo</span>
          </p>
          A infraestrutura digital e estética da extrema direita na América Latina.
        </div>
      ) : variant === 'tablet' ? (
        <div ref={stage} className={s.tablet} aria-hidden="true" inert>
          <HomeScreen badge />
          <div className={s.social} data-layer="app-social">
            <div className={s.rail}>
              <b>lorem</b>
              <i /><i /><i /><i /><i />
            </div>
            <div className={s.column}>
              <AppSocial />
            </div>
            <div className={s.aside}>
              <i /><i /><i />
            </div>
          </div>
          <div className={s.jump} data-layer="noticias-salto">
            <div data-layer="noticias-conteudo">
              <TabletArticle />
            </div>
          </div>
        </div>
      ) : (
        <div ref={stage} className={s.stage} style={{ '--fit': fit } as CSSProperties} aria-hidden="true" inert>
          <Intro>
            <div className={s.article}>
              <PhoneArticle />
            </div>
          </Intro>
        </div>
      )}
    </div>
  );
}
