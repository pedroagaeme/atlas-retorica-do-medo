import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import tail from '../assets/icons/cauda-56751c.svg';
import type { Audio } from '../content/audios';
import s from './AudioMessage.module.css';

/** Heights of the bars of the wave, as drawn in Figma. */
const WAVE = [6, 21, 8, 10, 13, 20, 17, 11, 7, 11, 23, 9, 17, 6, 15, 12, 22, 14, 9, 11, 14, 22, 10, 12, 6, 20, 10, 21, 10, 8, 14, 17, 20, 11, 6, 8, 23];
const time = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

/** Only one interview is heard at a time. */
let playing: HTMLAudioElement | null = null;

/** A chat message with an interview: play, seek on the wave, read the transcript. */
export default function AudioMessage({ audio }: { audio: Audio }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const [at, setAt] = useState(0);
  const [length, setLength] = useState(audio.length);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const id = useId();

  useEffect(() => {
    const el = ref.current!;
    return () => el.pause();
  }, []);

  const toggle = () => {
    const el = ref.current!;
    if (!el.paused) return el.pause();
    if (playing !== el) playing?.pause();
    playing = el;
    el.play().catch((e: DOMException) => e.name !== 'AbortError' && setFailed(true));
  };
  const started = on || at > 0;
  const share = at / length;

  return (
    <div className={s.message} data-anim="reveal">
      <audio
        ref={ref}
        src={audio.src}
        preload="none"
        onPlay={() => setOn(true)}
        onPause={() => setOn(false)}
        onEnded={() => setAt(0)}
        onTimeUpdate={(e) => setAt(e.currentTarget.ended ? 0 : e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
      />
      <div className={s.photo}>FOTO</div>
      <div className={s.balloon}>
        <p className={s.speaker}>{audio.speaker}</p>
        <div className={s.player}>
          <button type="button" className={s.play} aria-label={`${on ? 'Pausar' : 'Ouvir'} áudio de ${audio.speaker}`} onClick={toggle}>
            <svg viewBox="0 0 12 14" width="12" height="14" aria-hidden="true">
              <path fill="currentColor" d={on ? 'M1 1h3.5v12H1zM7.5 1H11v12H7.5z' : 'M1 0.5v13L12 7z'} />
            </svg>
          </button>
          <div className={s.wave} data-started={started || undefined}>
            {WAVE.map((h, i) => (
              <i key={i} style={{ '--h': `${h}px` } as CSSProperties} data-past={i / WAVE.length < share || undefined} />
            ))}
            <input
              type="range"
              min={0}
              max={length}
              step={0.1}
              value={at}
              aria-label="Posição no áudio"
              aria-valuetext={`${time(at)} de ${time(length)}`}
              onChange={(e) => {
                const to = Number(e.target.value);
                ref.current!.currentTime = to;
                setAt(to);
              }}
            />
          </div>
          <span className={s.time}>{time(started ? at : length)}</span>
        </div>
        <p className={s.title}>{audio.title}</p>
        {failed && (
          <p className={s.title} role="alert">
            Não foi possível tocar o áudio. A transcrição está logo abaixo.
          </p>
        )}
        <button type="button" className={s.toggle} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {open ? 'Ocultar transcrição' : 'Ler transcrição'}
        </button>
        <p id={id} className={s.transcript} hidden={!open}>
          {audio.transcript}
        </p>
        <img className={s.tail} src={tail} alt="" />
      </div>
    </div>
  );
}
