# Atlas da Retórica do Medo

Site of the longform *Atlas da Retórica do Medo*, built from page **2.0** of the Figma file
“Atlas da retórica do medo — Design System”. Vite + React + TypeScript, CSS Modules, no UI or animation libraries.

## Run

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-checks, then writes dist/
npm run preview    # serves dist/
npm run lint
```

Node 20.19+ or 22.12+. The build uses relative URLs and hash routes, so `dist/` can be served from any folder of any static host.

## Routes

| URL | Section |
| --- | --- |
| `#/` | Opening: social feed, home screen, then into Section 1 |
| `#/1` | A disputa além das urnas |
| `#/2` | A matriz internacional: o laboratório de Budapeste |
| `#/3` | América Latina: três caminhos para o medo |
| `#/4` | A autópsia da isca |
| `#/5` | A engenharia da radicalização no Brasil |
| `#/6` | O experimento: por dentro do algoritmo |
| `#/7` | A vacina: contrapropostas e caminhos |
| `#/8` | Créditos |

The site is one continuous scroll. The address follows the reading, and opening `#/5` starts at Section 5.

## Structure

```
src/
  App.tsx              canvas, page title
  device/              the tablet drawn around the site on desktop, with its status bar
  flow/                the continuous scroll
    Flow.tsx             stacks the screens and keeps them in place while they change
    transitions.ts       how one screen hands over to the next, with the Figma curves
  lib/                 layout and zoom, scroll position, URL, entrances
  map/                 the live vector map of Sections 2 and 3
    camera.ts            camera keyframes, from the Figma timelines
    layers.ts            outlines, flags and their crossfades
    places.ts            pins, labels, balloons
    MapStage / MapStory  drawing / scroll logic
  sections/index.tsx   order of the screens and the transition of each one
  sections/atlas/      Sections 2 and 3, which share the map
  sections/NN-name/
    Mobile.tsx, Tablet.tsx  the two layouts, each with its CSS module
    index.tsx               picks the layout and adds behaviour
  styles/              tokens, reset, entrance motion
  assets/              SVGs exported from Figma
```

### Transitions

| From → to | What happens |
| --- | --- |
| Opening → 1 | home screen, tap on the notification, the news app opens |
| 1 → 2, 3 → 4, 4 → 5, 5 → 6, 6 → 7 | app switcher: the app shrinks and leaves, the next one comes in |
| 2 → 3 | none, it is the same map |
| 7 → 8 | the app closes, the display goes dark, the credits roll |

The scroll only pulls at the screen; past a point (`PULL` in `src/flow/transitions.ts`) the change plays by itself, in the
time Figma gives it, with the page held still (`src/flow/hold.ts`). A pull that is not carried through springs back, so
nothing rests halfway. With reduced motion the screens simply follow each other.

### When things come in

- `src/lib/useReveal.ts`: an element comes in, once, when it is 10 % of the view height above the lower edge.
- `src/flow/Pinned.tsx`: some things stay still for `LENGTH` view heights while the scroll runs their animation, so that they
  cannot be scrolled past: the letter and the calendar of Section 1, and the ten day screens of Section 6.
- `src/map/Arrive.tsx` (phone): over the map, a text fades in in its place, with a gradient, and holds still before it scrolls. At its end it holds still again and fades out.
- Opening: headline, device and feed play by themselves (`src/sections/00-abertura/timeline.ts`).

### Layout and scaling

Figma has two layouts: phone (402 px) and tablet (1132 px inside the device frame). From a 960 px window the tablet
layout is used, inside a drawn tablet that fills the window; on a real tablet the frame is left out. Below 960 px the
phone layout is used, up to 520 px wide and then centred. Each is laid out at its Figma width and scaled with CSS `zoom`
(`src/lib/viewport.ts`). CSS `zoom` needs Firefox 126+; Chrome, Edge and Safari have long had it.

On desktop the tablet screen is what scrolls, not the window. The scrollbar at the edge of the window is
`src/device/Scrollbar.tsx`; the status bar takes its colour from `src/device/statusBar.ts`. Use `src/lib/view.ts` instead of `window.innerHeight`,
`scrollY` or `getBoundingClientRect().top`, and `var(--vh)` instead of `100vh`.

### Not in Figma

- Section 6: Figma has only placeholders for most of it. Its text, days and figures come from the manejo-medo repo
  (`src/content/experimento.ts`), and so do the sources at the end of Section 7 (`src/content/fontes.ts`).
- The recording in Section 6 is blurred in the file itself (names, pictures, faces, comments) and has no sound. **Do not
  replace it with the raw recording.**
- Section 7 is an accordion on both layouts (`src/sections/07-ajustes/Accordion.tsx`): reading on opens the next setting, at its full length.
- Section 4 is a pared-down editor: text first, a small preview in its own panel, clips and a sound wave (`src/sections/04-cortes/index.tsx`).
- The contour and caption of Latin America on the map (`REGION` in `src/map/layers.ts`), drawn from Natural Earth borders (public domain).
- The wide route map and calendar of Section 1 on desktop (`WideRoute.tsx`, `WideCalendar.tsx`), and the light cards of Section 4 sliding out from under the
  dark ones instead of flipping.
- The orange highlight on “Medo” (Figma has it on “Retórica”).
- The tablet version of the opening and of the home screen, adapted from the phone frames.

### Text exists twice

`Mobile.tsx` and `Tablet.tsx` were derived from separate Figma frames, so **a text change in Sections 1, 3, 4, 5
or 7 has to be made in both files**. Sections 2, 6 and 8 share one text file; the interviews are in `src/content/audios.ts`.

### Data attributes

- `data-layer`: slug of the Figma layer name, used by the section choreographies.
- `data-anim`: how the element enters (`src/styles/motion.css`). `useReveal` adds `data-in`.
- `data-map-stop`, `data-map-chapter`: the map's itinerary (`src/map/MapStory.tsx`).

Motion is off under `prefers-reduced-motion`; all content is then in its final state.

## Placeholders still to fill

**Photos of people**
- Sections 1, 3 and 5: Hannah Maruci Aflalo. Sections 5 and 7: Gustavo César de Macêdo Ribeiro (`src/ui/AudioMessage.tsx`)
- Sections 2 and 3, map balloons and profile cards: Viktor Orbán, Javier Milei, Nayib Bukele, Donald Trump

**Content that is also missing in Figma**
- Section 4: preview scenes are plain colours
- Sections 1 and 5: the bottom tab bar has grey bars instead of labels

The photo in Section 3 is by Saul Loeb / AFP via Getty Images: check the licence before publishing.
