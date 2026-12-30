import { createContext, useContext } from 'react';

/** True once a screen has fully come in: the moment its own motion may start. */
export const PaneContext = createContext(true);
export const usePaneActive = () => useContext(PaneContext);
