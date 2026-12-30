import { useEffect, useRef } from 'react';
import { usePaneActive } from '../../flow/pane';
import { useFronts } from './fronts';
import s from './Toggle.module.css';

const LABELS = ['Transparência algorítmica', 'Dinheiro', 'Repertório crítico', 'Participação democrática fora das telas'];

/** Switches itself on the first time it is read, as in the Figma timeline, then belongs to the reader. */
export default function Toggle({ front, when = true }: { front: number; when?: boolean }) {
  const { on, set } = useFronts();
  const ref = useRef<HTMLButtonElement>(null);
  const touched = useRef(on[front - 1]);

  const active = usePaneActive();
  useEffect(() => {
    if (touched.current || !active || !when) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => {
          if (!touched.current) set(front, true);
          touched.current = true;
        }, 800);
      },
      { rootMargin: '0px 0px -25% 0px' },
    );
    io.observe(ref.current!);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [front, set, active, when]);

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={on[front - 1]}
      aria-label={LABELS[front - 1]}
      className={s.toggle}
      onClick={() => {
        touched.current = true;
        set(front, !on[front - 1]);
      }}
    />
  );
}
