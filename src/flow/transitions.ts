import { bezier, move } from './easing';

/**
 * How one screen hands over to the next, as drawn in the “(rolagem)” frames
 * in Figma. The same curves and times are used here.
 *
 * - open:   the opening's own timeline (sections/00-abertura)
 * - switch: app switcher. The app shrinks to a card and leaves to the left
 *           over the home screen, the next card comes in and grows
 * - exit:   the app closes, the display goes dark
 */
export type Kind = 'open' | 'switch' | 'exit';
export type Behind = 'home' | null;

/**
 * The scroll only pulls at a screen; past a point the hand-over plays by
 * itself, in the time Figma gives it.
 */
export interface Pull {
  /** Scroll it takes to let go, in view heights. */
  length: number;
  /** How far the pull itself moves the scene, onwards and back (progress 0–1). */
  grip: number;
  back: number;
  /** Seconds for the whole scene, had it played from 0 to 1. */
  seconds: number;
}
export const PULL: Record<Kind, Pull> = {
  open: { length: 0.4, grip: 0.08, back: 0.05, seconds: 2.4 },
  switch: { length: 0.4, grip: 0.08, back: 0.25, seconds: 1.25 },
  exit: { length: 0.3, grip: 0.1, back: 0.05, seconds: 1.1 },
};

export interface Pose {
  /** Horizontal offset, in view widths. */
  x: number;
  scale: number;
  /** Corner radius in design px. Constant while a card moves: animating it repaints the whole screen every frame. */
  radius: number;
  opacity: number;
}
export interface Scene {
  from: Pose;
  to: Pose;
  behind: Behind;
  /** Dark veil over what is behind. */
  shade: number;
  /** The leaving screen lies on top. */
  fromOnTop: boolean;
}

const REST: Pose = { x: 0, scale: 1, radius: 0, opacity: 1 };
const SHRINK = bezier(0.3, 0, 0.15, 1);
const SLIDE = bezier(0.6, 0, 0.2, 1);
const GROW = bezier(0.35, 0, 0.1, 1);
const CLOSE = bezier(0.5, 0, 0.2, 1);
const SOFT = bezier(0.42, 0, 0.58, 1);

const CARD = 0.74;

export function sceneAt(kind: Kind, p: number): Scene {
  const scene: Scene = { from: REST, to: REST, behind: null, shade: 0, fromOnTop: false };
  switch (kind) {
    case 'open':
      return { ...scene, fromOnTop: true };
    case 'switch': {
      const t = p * 1.3; // seconds of the Figma timeline
      const slide = move(t, 0.2, 0.95, 0, 1, SLIDE);
      return {
        ...scene,
        behind: 'home',
        shade: t < 0.8 ? move(t, 0, 0.4, 0, 0.5, SHRINK) : move(t, 0.8, 1.25, 0.5, 0, GROW),
        from: { x: -slide, scale: move(t, 0, 0.5, 1, CARD, SHRINK), radius: 40, opacity: 1 },
        to: { x: 1 - slide, scale: move(t, 0.7, 1.3, CARD, 1, GROW), radius: 40, opacity: 1 },
      };
    }
    case 'exit':
      // the same beats as in Figma, overlapped into one movement
      return {
        ...scene,
        behind: 'home',
        shade: move(p, 0.25, 0.8, 0, 1, SOFT),
        from: {
          x: 0,
          scale: move(p, 0, 0.75, 1, 0.2, CLOSE),
          radius: 40,
          opacity: move(p, 0.3, 0.65, 1, 0, SOFT),
        },
        to: { ...REST, opacity: move(p, 0.6, 1, 0, 1, SOFT) },
      };
  }
}
