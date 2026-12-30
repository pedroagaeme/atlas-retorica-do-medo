import type { Stop } from './camera';

/** Where the camera can start from, besides the stops themselves. */
export type Origin = Stop | 'world';

export const LOCATION: Record<Origin, string> = {
  world: 'Mundo',
  hungary: 'Budapeste, Hungria',
  'latin-america': 'América Latina',
  argentina: 'Buenos Aires, Argentina',
  'el-salvador': 'San Salvador, El Salvador',
  usa: 'Washington, D.C., EUA',
};

export interface Place {
  stop: Stop;
  city: string;
  person: string;
  role: string;
  /** Pin position in map units. */
  x: number;
  y: number;
  /** Balloon offset from the pin, and where its tail sits. */
  balloon: { x: number; y: number; tail: number };
  /** Side of the label on which the “visited” tick appears. */
  tick: 'left' | 'right';
}

export const PLACES: Place[] = [
  {
    stop: 'hungary', city: 'Budapeste', person: 'Viktor Orbán', role: 'Ex-premiê da Hungria',
    x: 3981, y: 1709, balloon: { x: -16, y: 63, tail: 9 }, tick: 'right',
  },
  {
    stop: 'argentina', city: 'Buenos Aires', person: 'Javier Milei', role: 'Presidente da Argentina',
    x: 2432.4, y: 3530.2, balloon: { x: -86, y: 17, tail: 79 }, tick: 'right',
  },
  {
    stop: 'el-salvador', city: 'San Salvador', person: 'Nayib Bukele', role: 'Presidente de El Salvador',
    x: 1816.2, y: 2515.3, balloon: { x: -86, y: 17, tail: 79 }, tick: 'right',
  },
  {
    stop: 'usa', city: 'Washington, D.C.', person: 'Donald Trump', role: 'Presidente dos EUA',
    x: 2059.2, y: 1946, balloon: { x: -107, y: 17, tail: 100 }, tick: 'left',
  },
];
