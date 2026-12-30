import type { Pane } from '../flow/Flow';
import type { Variant } from '../lib/viewport';
import Abertura from './00-abertura';
import Urnas from './01-urnas';
import Atlas from './atlas';
import Cortes from './04-cortes';
import Noticias from './05-noticias';
import Feed from './06-feed';
import Ajustes from './07-ajustes';
import Creditos from './08-creditos';

export const TITLES = [
  'Abertura',
  'A disputa além das urnas',
  'A matriz internacional: o laboratório de Budapeste',
  'América Latina: três caminhos para o medo',
  'A autópsia da isca: semiótica, edição acelerada e influenciadores',
  'A engenharia da radicalização no Brasil',
  'O experimento: por dentro do algoritmo',
  'A vacina: contrapropostas e caminhos',
  'Créditos',
];

/** The screens in reading order, and how each one comes in. Sections 2 and 3 are one app, the map. */
export const panesFor = (variant: Variant): Pane[] => [
  { id: 'abertura', section: 0, background: 'var(--color-paper)', content: <Abertura /> },
  { id: 'urnas', section: 1, enter: 'open', background: 'var(--color-bone)', content: <Urnas /> },
  { id: 'atlas', section: 2, enter: 'switch', background: variant === 'tablet' ? 'var(--color-reading)' : 'var(--color-paper)', content: <Atlas /> },
  { id: 'cortes', section: 4, enter: 'switch', background: '#0f0e0d', content: <Cortes /> },
  { id: 'noticias', section: 5, enter: 'switch', background: 'var(--color-bone)', content: <Noticias /> },
  { id: 'feed', section: 6, enter: 'switch', background: 'var(--color-ink-0)', content: <Feed /> },
  { id: 'ajustes', section: 7, enter: 'switch', background: 'var(--color-bone)', content: <Ajustes /> },
  { id: 'creditos', section: 8, enter: 'exit', background: '#000', content: <Creditos /> },
];
