import Credits from './Credits';
import s from './index.module.css';

export default function Section() {
  return (
    <div className={s.screen}>
      <div className={s.column}>
        <Credits />
      </div>
    </div>
  );
}
