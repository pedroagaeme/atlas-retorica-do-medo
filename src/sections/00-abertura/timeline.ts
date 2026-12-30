import { END } from './playhead';

/**
 * The opening as Web Animations, with the values of the Figma Motion
 * timeline of “00 · Abertura → Notícias” (8.2 s). Times are fractions of it.
 */
const DURATION = 8200;

const OUT = 'cubic-bezier(0.05, 0.7, 0.1, 1)';
const APP = 'cubic-bezier(0.32, 0.72, 0, 1)';
const POP = 'cubic-bezier(0.45, 1.45, 0.8, 1)';
const SPRING =
  'linear(0, 0.342, 0.9442, 1.3179, 1.3302, 1.1314, 0.9377, 0.8675, 0.9105, 0.9904, 1.0414, 1.0443, 1.0183, 0.9923, 0.9825, 0.9878, 0.9984, 1.0054, 1.0059, 1.0025, 0.9991, 1)';

/** [time, value, easing towards the next key] */
type Key = [number, string, string?];

const track = (el: Element | null, property: string, keys: Key[]) => {
  if (!el) return [];
  const frames = keys.map(([t, value, easing]) => ({ offset: t, [property]: value, easing: easing ?? 'linear' }));
  if (keys[0][0] > 0) frames.unshift({ offset: 0, [property]: keys[0][1], easing: 'linear' });
  if (keys[keys.length - 1][0] < 1) frames.push({ offset: 1, [property]: keys[keys.length - 1][1], easing: 'linear' });
  const animation = el.animate(frames, { duration: DURATION, fill: 'both' });
  animation.pause();
  return [animation];
};

const riseIn = (el: Element | null, from: number, distance = 16) => [
  ...track(el, 'opacity', [[from, '0', 'ease-out'], [from + 0.0488, '1']]),
  ...track(el, 'translate', [[from, `0 ${distance}px`, OUT], [from + 0.061, '0 0']]),
];

/**
 * The feed scrolls down by itself for as long as the opening is on screen. The
 * posts are repeated once below, so that it can go on without a seam.
 */
export function idleFeed(root: HTMLElement) {
  const feed = root.querySelector<HTMLElement>('[data-layer="feed"]')!;
  const copies = [...feed.children].map((post) => post.cloneNode(true) as HTMLElement);
  copies.forEach((c) => feed.append(c));
  const run = feed.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-50%)' }], {
    duration: copies.length * 2600,
    delay: 1900,
    iterations: Infinity,
  });
  return () => {
    run.cancel();
    copies.forEach((c) => c.remove());
  };
}

/** Phone. */
export function phoneOpening(root: HTMLElement, { fit, top }: { fit: number; top: number }) {
  const q = (layer: string) => root.querySelector(`[data-layer="${layer}"]`);
  const full = 1.794643 / fit;
  const headline = q('manchete');
  const animations: Animation[] = [
    ...riseIn(q('titulo'), 0.0159),
    ...riseIn(headline?.lastElementChild ?? null, 0.0256),
    ...track(headline, 'opacity', [[0.5, '1', 'ease-in'], [0.561, '0']]),
    ...track(headline, 'translate', [[0.5, '0 0', 'ease-in-out'], [0.5976, '0 -340px']]),

    ...track(q('celular'), 'opacity', [[0.0244, '0', 'ease-out'], [0.0732, '1']]),
    ...track(q('celular'), 'translate', [
      [0.0244, '0 70px', OUT], [0.1037, '0 0'], [0.5, '0 0', 'ease-in-out'], [0.5976, '0 -142.5px'],
    ]),

    ...track(q('app-social'), 'scale', [[0.5915, '1', APP], [0.6707, '0.17']]),
    ...track(q('app-social'), 'translate', [[0.5915, '0 0', APP], [0.6707, '-75px -178.5px']]),
    ...track(q('app-social'), 'borderRadius', [[0.5915, '30px', APP], [0.6707, '58.95px']]),
    ...track(q('app-social'), 'opacity', [[0.6, '1', 'cubic-bezier(0.45, 0, 0.55, 1)'], [0.6439, '0']]),
    ...track(q('tela-inicial'), 'opacity', [[0.5915, '0', 'ease-out'], [0.628, '1']]),
    ...track(q('tela-inicial'), 'scale', [[0.5915, '1.14', APP], [0.6707, '1']]),

    ...track(q('app-noticias'), 'scale', [[0.6976, '1', 'ease-out'], [0.7098, '0.86', SPRING], [0.7378, '1']]),
    ...track(q('notificacao'), 'opacity', [[0.7024, '1', 'ease-out'], [0.7195, '0']]),
    ...track(q('toque'), 'opacity', [[0.6951, '0'], [0.7024, '1', 'ease-out'], [0.7293, '0']]),
    ...track(q('toque'), 'scale', [[0.6951, '1.4', 'ease-out'], [0.7122, '0.85']]),
    ...track(q('toque-onda'), 'opacity', [[0.7072, '0'], [0.7073, '0.9', 'ease-out'], [0.7561, '0']]),
    ...track(q('toque-onda'), 'scale', [[0.7073, '1', OUT], [0.7561, '2.2']]),

    ...track(q('noticias-salto'), 'opacity', [[0.7171, '0'], [0.722, '1']]),
    ...track(q('noticias-salto'), 'scale', [
      [0.7195, '0.169643', POP], [0.7622, '1.12'], [0.7744, '1.12', 'cubic-bezier(0.2, 0, 0, 1)'], [END, String(full)],
    ]),
    ...track(q('noticias-salto'), 'translate', [
      [0.7195, '-25px -50.5px', POP], [0.7622, '0 0'], [0.7744, '0 0', 'cubic-bezier(0.2, 0, 0, 1)'], [END, `0 ${top / fit}px`],
    ]),
    ...track(q('noticias-salto'), 'borderRadius', [
      [0.7195, '58.947px', 'ease-out'], [0.7622, '21.429px'], [0.8134, '21.429px', 'ease-out'], [END, '0px'],
    ]),
  ];

  return player([...animations, ...articleIn(root)]);
}

/** The article fades up piece by piece while the app opens. */
function articleIn(root: HTMLElement) {
  const article = root.querySelector('[data-layer="noticias-conteudo"]');
  if (!article) return [];
  const body = article.querySelector('[data-layer="materia"]') ?? article.querySelector('[data-layer="barra-do-app"]')?.parentElement?.lastElementChild;
  return [article.querySelector('[data-layer="barra-do-app"]'), ...(body?.children ?? [])]
    .slice(0, 8)
    // charts come in by themselves once the app is open; here they would show and vanish again
    .filter((el) => el && !el.matches('[data-anim]') && !el.querySelector('[data-anim]'))
    .flatMap((el, i) => track(el, 'opacity', [[0.7317 + i * 0.0061, '0', 'ease-out'], [0.7622 + i * 0.0061, '1']]));
}

const player = (animations: Animation[]) => ({
  seek: (time: number) => animations.forEach((a) => (a.currentTime = Math.min(time * DURATION, DURATION - 1))),
  cancel: () => animations.forEach((a) => a.cancel()),
});

/**
 * Tablet: the same beats on the drawn tablet. It waits small under the
 * headline, grows to full size as the headline leaves, and the news app then
 * opens inside it.
 */
export function tabletOpening(root: HTMLElement) {
  const q = (layer: string) => root.querySelector<HTMLElement>(`[data-layer="${layer}"]`);
  const desk = (part: string) => document.querySelector<HTMLElement>(`[data-opening="${part}"]`);
  const device = desk('device')!;
  const headline = desk('headline')!;
  const small = 0.6;
  const text = headline.offsetTop + headline.offsetHeight;
  // top edge of the small tablet just below the headline
  const drop = Math.max(0, text + innerHeight * 0.045 - (innerHeight - device.offsetHeight * small) / 2);
  const at = (y: number, scale: number) => `translateY(${y}px) scale(${scale})`;

  // the feed and the news app shrink to, and grow from, the icon
  const icon = q('app-noticias')!.getBoundingClientRect();
  const box = root.getBoundingClientRect();
  const x = ((icon.left + icon.width / 2 - box.left) / box.width - 0.5) * 100;
  const y = ((icon.top + icon.height / 2 - box.top) / box.height - 0.5) * 100;
  const iconAt = `${x}% ${y}%`;
  const scale = String(icon.width / box.width);

  return player([
    ...riseIn(headline.firstElementChild, 0.0159),
    ...riseIn(headline.lastElementChild, 0.0256),
    ...track(headline, 'opacity', [[0.5, '1', 'ease-in'], [0.561, '0']]),
    ...track(headline, 'translate', [[0.5, '0 0', 'ease-in-out'], [0.5976, '0 -60vh']]),
    ...track(desk('paper'), 'opacity', [[0.51, '1', 'ease-in-out'], [0.5976, '0']]),
    ...track(device, 'opacity', [[0.0244, '0', 'ease-out'], [0.0732, '1']]),
    ...track(device, 'transform', [
      [0.0244, at(drop + 70, small), OUT], [0.1037, at(drop, small)], [0.5, at(drop, small), 'ease-in-out'], [0.5976, at(0, 1)],
    ]),
    ...track(q('app-social'), 'scale', [[0.5915, '1', APP], [0.6707, '0.17']]),
    ...track(q('app-social'), 'translate', [[0.5915, '0 0', APP], [0.6707, '-24% -26%']]),
    ...track(q('app-social'), 'borderRadius', [[0.5915, '0px', APP], [0.6707, '80px']]),
    ...track(q('app-social'), 'opacity', [[0.6, '1', 'cubic-bezier(0.45, 0, 0.55, 1)'], [0.6439, '0']]),
    ...track(q('tela-inicial'), 'opacity', [[0.5915, '0', 'ease-out'], [0.628, '1']]),
    ...track(q('tela-inicial'), 'scale', [[0.5915, '1.14', APP], [0.6707, '1']]),
    ...track(q('app-noticias'), 'scale', [[0.6976, '1', 'ease-out'], [0.7098, '0.86', SPRING], [0.7378, '1']]),
    ...track(q('notificacao'), 'opacity', [[0.7024, '1', 'ease-out'], [0.7195, '0']]),
    ...track(q('noticias-salto'), 'opacity', [[0.7171, '0'], [0.722, '1']]),
    ...track(q('noticias-salto'), 'scale', [
      [0.7195, scale, POP], [0.7622, '0.62'], [0.7744, '0.62', 'cubic-bezier(0.2, 0, 0, 1)'], [END, '1'],
    ]),
    ...track(q('noticias-salto'), 'translate', [[0.7195, iconAt, POP], [0.7622, '0 0']]),
    ...track(q('noticias-salto'), 'borderRadius', [
      [0.7195, '200px', 'ease-out'], [0.7622, '36px'], [0.8134, '36px', 'ease-out'], [END, '0px'],
    ]),
    ...articleIn(root),
  ]);
}
