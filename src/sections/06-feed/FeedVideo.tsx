import { useEffect, useRef, useState } from 'react';
import poster from '../../assets/media/feed-pedro.jpg';
import video from '../../assets/media/feed-pedro.mp4';
import { getScroller } from '../../lib/view';
import { prefersReducedMotion } from '../../lib/viewport';
import s from './index.module.css';

const still = prefersReducedMotion();

/**
 * Screen recording of the Pedro Braz profile. The file itself is blurred
 * (names, pictures, faces, comments) and has no sound: only the words on the
 * posts can be read. Never replace it with the raw recording.
 */
export default function FeedVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  /** The reader's choice, once made, counts more than being in view. */
  const stopped = useRef(still);

  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) el.pause();
        else if (!stopped.current) el.play().catch(() => {});
      },
      { root: getScroller(), threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const el = ref.current!;
    stopped.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <section className={s.part}>
      <figure className={`${s.column} ${s.film}`} data-anim="reveal">
        <div>
          <video ref={ref} src={video} poster={poster} muted loop playsInline preload="none" onPlay={() => setOn(true)} onPause={() => setOn(false)} />
          <button type="button" onClick={toggle}>
            {on ? 'Pausar' : 'Reproduzir'}
          </button>
        </div>
        <figcaption>
          <span className={s.kicker}>GRAVAÇÃO DE TELA</span>
          <p>Reels recomendados ao perfil-isca Pedro Braz durante o experimento no Instagram.</p>
          <p className={s.quiet}>Trechos sem som. Nomes, fotos, rostos e comentários foram borrados.</p>
        </figcaption>
      </figure>
    </section>
  );
}
