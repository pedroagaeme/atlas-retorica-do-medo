import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { prefersReducedMotion, useLayout } from '../../lib/viewport';
import { FrontsContext } from './fronts';
import Mobile from './Mobile';
import Tablet from './Tablet';

/** The four switches. They keep their state when the layout changes. */
export function SettingsProvider({ children }: { children: ReactNode }) {
  const [on, setOn] = useState<readonly boolean[]>(() => Array(4).fill(prefersReducedMotion()));
  const set = useCallback(
    (front: number, value: boolean) => setOn((old) => old.map((v, i) => (i === front - 1 ? value : v))),
    [],
  );
  return <FrontsContext value={useMemo(() => ({ on, set }), [on, set])}>{children}</FrontsContext>;
}

/** The settings as an accordion, on both layouts. */
export default function Section() {
  return useLayout().variant === 'tablet' ? <Tablet /> : <Mobile />;
}
