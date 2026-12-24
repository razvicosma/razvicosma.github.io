/**
 * How much scroll each stretch of the film gets, in viewport heights. Stretches where little
 * moves are short, morphs and the retina sequence are long. Set from measured change per
 * scroll step. The total must match the height of .film-stage in film.css, less one viewport.
 */
const STRETCHES: ReadonlyArray<readonly [filmEnd: number, vh: number]> = [
  [0.1, 52], // monolith closed
  [0.205, 69], // monolith opens
  [0.265, 69],
  [0.335, 60], // watch, four milestones
  [0.392, 58],
  [0.478, 172], // retina sequence
  [0.655, 190],
  [0.73, 58], // OnlyChuds settled
  [0.8, 75],
  [0.865, 52], // cards settled
  [0.93, 75],
  [1, 48], // ending
];

const TOTAL = STRETCHES.reduce((sum, [, vh]) => sum + vh, 0);
const PACE: Array<readonly [scroll: number, film: number]> = [[0, 0]];
let passed = 0;
for (const [filmEnd, vh] of STRETCHES) {
  passed += vh;
  PACE.push([passed / TOTAL, filmEnd]);
}

function interpolate(value: number, from: 0 | 1, to: 0 | 1): number {
  const v = Math.max(0, Math.min(1, value));
  let i = 1;
  while (i < PACE.length - 1 && v > PACE[i][from]) i++;
  const a = PACE[i - 1];
  const b = PACE[i];
  return a[to] + ((v - a[from]) / (b[from] - a[from])) * (b[to] - a[to]);
}

export const scrollToFilm = (scroll: number): number => interpolate(scroll, 0, 1);
export const filmToScroll = (film: number): number => interpolate(film, 1, 0);
