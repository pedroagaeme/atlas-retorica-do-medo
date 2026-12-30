import type { Stop } from './camera';
import americas from '../assets/map/americas.svg';
import argentinaFlag from '../assets/map/argentina-flag.svg';
import argentinaMask from '../assets/map/argentina-mask.svg';
import centralAmerica from '../assets/map/central-america.svg';
import elSalvadorFlag from '../assets/map/el-salvador-flag.svg';
import elSalvadorMask from '../assets/map/el-salvador-mask.svg';
import europe from '../assets/map/europe.svg';
import hungaryFlag from '../assets/map/hungary-flag.svg';
import hungaryMask from '../assets/map/hungary-mask.svg';
import region from '../assets/map/latin-america-region.svg';
import latinAmerica from '../assets/map/latin-america.svg';
import usaFlag from '../assets/map/usa-flag.svg';
import usaMask from '../assets/map/usa-mask.svg';
import world from '../assets/map/world.svg';

const ramp = (v: number, from: number, to: number) => Math.min(1, Math.max(0, (v - from) / (to - from)));

/**
 * Outlines at growing levels of detail, in map units (the world is 7200 × 4301).
 * opacity(scale) follows the crossfades of the Figma timeline, with a little more
 * overlap because a reader can stop scrolling halfway through one.
 */
export const OUTLINES: { src: string; x: number; y: number; w: number; h: number; opacity: (s: number) => number }[] = [
  { src: world, x: -7.2, y: -535.2, w: 7214.4, h: 4670.4, opacity: (s) => 1 - ramp(s, 0.1, 0.27) },
  { src: americas, x: 998, y: 1466, w: 2040, h: 2676, opacity: (s) => ramp(s, 0.13, 0.19) * (1 - ramp(s, 0.42, 0.58)) },
  { src: latinAmerica, x: 1254.3, y: 2092.3, w: 1650.4, h: 2054.4, opacity: (s) => ramp(s, 0.42, 0.58) * (1 - ramp(s, 1.21, 2.12)) },
  { src: europe, x: 3640.4, y: 1433.4, w: 760.2, h: 536.2, opacity: (s) => ramp(s, 0.15, 0.45) * (1 - ramp(s, 1.21, 2.12)) },
  { src: centralAmerica, x: 1700.85, y: 2406.35, w: 265.3, h: 204.3, opacity: (s) => ramp(s, 1.21, 2.12) },
];

/**
 * Latin America as a whole, from Mexico to Chile. Not in Figma: drawn from
 * Natural Earth borders in the projection of the map. Shown while the text is
 * about the region, and gone by the time the camera heads for Argentina.
 */
export const REGION = {
  src: region, x: 1240, y: 2040, w: 1760, h: 2160,
  caption: { text: 'América Latina', x: 1500, y: 3270 },
  opacity: (stop: Stop, p: number) =>
    stop === 'latin-america' ? ramp(p, 0.8, 1) : stop === 'argentina' ? 1 - ramp(p, 0, 0.25) : 0,
};

/** Countries painted with their flags: the flag artwork clipped by the outline. */
export const TERRITORIES: {
  stop: Stop; flag: string; mask: string;
  x: number; y: number; w: number; h: number;
  mx: number; my: number; mw: number; mh: number;
  /** Progress of the camera move at which the flag starts to fade in. */
  from: number;
}[] = [
  { stop: 'hungary', flag: hungaryFlag, mask: hungaryMask, x: 3920, y: 1678, w: 140, h: 82.5, mx: 2, my: 0, mw: 136, mh: 82, from: 0.79 },
  { stop: 'argentina', flag: argentinaFlag, mask: argentinaMask, x: 2126, y: 3237, w: 403, h: 881.5, mx: 2, my: 2, mw: 399, mh: 877, from: 0.73 },
  { stop: 'el-salvador', flag: elSalvadorFlag, mask: elSalvadorMask, x: 1797, y: 2499, w: 49.5, h: 28.25, mx: 1, my: 1, mw: 47.5, mh: 26, from: 0.87 },
  { stop: 'usa', flag: usaFlag, mask: usaMask, x: 1102, y: 1650, w: 1162, h: 639, mx: 4, my: 4, mw: 1154, mh: 630, from: 0.8 },
];
