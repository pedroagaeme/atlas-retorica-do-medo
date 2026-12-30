import { createContext, useContext } from 'react';

export interface Fronts {
  /** The four settings of Section 7, on or off. */
  on: readonly boolean[];
  set: (front: number, value: boolean) => void;
}

export const FrontsContext = createContext<Fronts>({ on: [true, true, true, true], set: () => {} });
export const useFronts = () => useContext(FrontsContext);
