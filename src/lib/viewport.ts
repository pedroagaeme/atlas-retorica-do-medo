import { createContext, useContext, useEffect, useState } from 'react';

export type Variant = 'mobile' | 'tablet';
export interface Layout {
  variant: Variant;
  /** CSS zoom that maps the design width onto the view. */
  zoom: number;
  /** Width of the window without its scrollbar, in window px. */
  width: number;
  /** Desktop only: size of the drawn tablet and thickness of its frame, in window px. */
  device: { width: number; height: number; bezel: number } | null;
}

export const DESIGN_WIDTH: Record<Variant, number> = { mobile: 402, tablet: 1132 };
/** From this window width on, the tablet/desktop screens are used. */
export const TABLET_FROM = 960;
/** The phone screens stop growing here and stay centred. */
const MAX_MOBILE = 520;
/** Room around the drawn tablet, its frame (24 px in Figma) and its widest proportion. */
const MARGIN = 14;
const BEZEL = 24;
const MAX_RATIO = 1.7;

const measure = (): Layout => {
  const width = document.documentElement.clientWidth;
  const height = window.innerHeight;
  if (width < TABLET_FROM) return { variant: 'mobile', width, zoom: Math.min(width, MAX_MOBILE) / DESIGN_WIDTH.mobile, device: null };
  // On a real tablet the hardware is the frame: use the whole window.
  const real = matchMedia('(pointer: coarse)').matches;
  const h = real ? height : height - 2 * MARGIN;
  const w = real ? width : Math.min(width - 2 * MARGIN, h * MAX_RATIO);
  const zoom = w / (DESIGN_WIDTH.tablet + (real ? 0 : 2 * BEZEL));
  return { variant: 'tablet', width, zoom, device: { width: w, height: h, bezel: real ? 0 : BEZEL * zoom } };
};

export function useLayoutMeasure(): Layout {
  const [layout, setLayout] = useState(measure);
  useEffect(() => {
    const update = () =>
      setLayout((old) => {
        const next = measure();
        return JSON.stringify(next) === JSON.stringify(old) ? old : next;
      });
    const ro = new ResizeObserver(update);
    ro.observe(document.documentElement);
    addEventListener('resize', update);
    return () => {
      ro.disconnect();
      removeEventListener('resize', update);
    };
  }, []);
  return layout;
}

export const LayoutContext = createContext<Layout>({ variant: 'mobile', width: 402, zoom: 1, device: null });
export const useLayout = () => useContext(LayoutContext);
export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
