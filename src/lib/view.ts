/**
 * What the reader looks through: the browser window on phones, the screen of
 * the drawn tablet on desktop. Everything that reacts to scrolling asks here
 * instead of using window.innerHeight or getBoundingClientRect directly.
 */
let scroller: HTMLElement | null = null;
export const setScroller = (el: HTMLElement | null) => {
  scroller = el;
};

/** The scrollbar is being dragged: the reader is looking for a place, not reading on. */
let dragging = false;
export const setDragging = (on: boolean) => {
  dragging = on;
};
export const isDragging = () => dragging;
export const getScroller = () => scroller;

/** The tablet is drawn smaller during the opening, which also shrinks every rect. */
const shrink = () => (scroller ? scroller.getBoundingClientRect().width / scroller.offsetWidth || 1 : 1);

export const viewHeight = () => scroller?.clientHeight ?? document.documentElement.clientHeight;
export const viewWidth = () => scroller?.clientWidth ?? document.documentElement.clientWidth;

/** Position of an element relative to the top of the view. */
export function viewRect(el: Element) {
  const r = el.getBoundingClientRect();
  const k = shrink();
  const y = scroller?.getBoundingClientRect().top ?? 0;
  return { top: (r.top - y) / k, bottom: (r.bottom - y) / k, width: r.width / k, height: r.height / k };
}

export const scrollTop = () => scroller?.scrollTop ?? window.scrollY;
export const scrollToY = (top: number, behavior: ScrollBehavior = 'instant') =>
  (scroller ?? window).scrollTo({ top, behavior });
export const scrollByY = (top: number) => (scroller ?? window).scrollBy({ top, behavior: 'instant' });
