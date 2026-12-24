/**
 * Scroll share against film progress. The monolith takes less scroll than its share of the
 * film and the retina sequence more; everything else keeps the pace it had.
 */
const PACE: ReadonlyArray<readonly [scroll: number, film: number]> = [
  [0, 0],
  [0.133, 0.205],
  [0.32, 0.392],
  [0.478, 0.478],
  [1, 1],
];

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
