import { useLayout } from '../../lib/viewport';
import Mobile from './Mobile';
import Tablet from './Tablet';
import './story.css';

export default function Section() {
  return useLayout().variant === 'tablet' ? <Tablet /> : <Mobile />;
}
