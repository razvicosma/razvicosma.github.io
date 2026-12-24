/** Page artwork in static/img (1600×1000), static/img/s (800×500) and static/img/og (1200×630 JPEG). */
export interface Art {
  file: string;
  alt: string;
  /** What the picture shows and where its data comes from. */
  caption: string;
  /** The picture carries data, so it must not be cropped. */
  whole?: boolean;
}

export const ART: Record<string, Art> = {
  'oct-3d-drusen': {
    file: 'oct',
    whole: true,
    alt: 'Purple 3D model of the RPE layer of a retina with rounded drusen rising from it',
    caption: 'Illustration of the RPE layer with simulated drusen, taken from the film on the homepage. Not patient data.',
  },
  'onlychuds-aluminium-trading-bot': {
    file: 'aluminium',
    whole: true,
    alt: 'Glowing line of the synthetic aluminium price from 2004 to 2026',
    caption: 'The synthetic aluminium price from 2004 to 2026, drawn from the daily closes in the repository.',
  },
  'onlychuds-hrt-algo-arena': {
    file: 'arena',
    whole: true,
    alt: 'Six bars rising from a Sharpe ratio of 0.57 to 3.52',
    caption: 'Cross-validated Sharpe ratio after each step: 0.57, 3.04, 3.29, 3.40, 3.47 and 3.52.',
  },
  'onlychuds-agentic-social-honey-pot': {
    file: 'honeypot',
    whole: true,
    alt: 'Six hexagonal agents connected to one central controller',
    caption: 'Six agents write content; one controller in ordinary code decides when a run moves on.',
  },
  'onlychuds-takt-engine': {
    file: 'takt',
    whole: true,
    alt: 'Eighty crates, of which only eight are solid',
    caption: 'Example from the fictional Acme pilot: 80,000 labels booked, 8,000 delivered. One crate is 1,000 labels.',
  },
  'energy-management-system': {
    file: 'energy',
    whole: true,
    alt: 'Three simulators connected through a queue and a load balancer to three monitoring services and a database',
    caption: 'From left: three simulators, the message queue, the load balancer, three monitoring services and the database.',
  },
  'icu-los-predictor': {
    file: 'icu',
    whole: true,
    alt: 'Histogram of intensive care stays with most patients in the first three bars',
    caption: 'Length of stay across the cohort, from the notebook. Most stays are under three weeks.',
  },
  'ride-sharing-app': {
    file: 'ride',
    alt: 'Points on a map divided into ever smaller quarters, with a search circle around some of them',
    caption: 'A point quadtree with example points. Each point splits its area into four; the circle is a radius search.',
  },
  'fpga-mmx-embedded': {
    file: 'chip',
    alt: 'Close-up of a chip with gold wires leading to its core',
    caption: 'Illustration of a chip, taken from the film on the homepage.',
  },
  'tropical-grandprix': {
    file: 'grandprix',
    alt: 'Formula 1 car on a raised track between palm islands at night',
    caption: 'The project’s track, islands and cars, rendered again for this page with new lighting.',
  },
};

export const PAGE_ART = {
  about: {
    file: 'watch',
    alt: 'Mechanical watch movement in violet and silver',
    caption: '',
  },
  team: {
    file: 'core', whole: true,
    alt: 'Violet crystal inside a dial, held by three modules',
    caption: '',
  },
  lost: { file: 'monolith', alt: 'Machine opened to show a glowing violet core', caption: '' },
} satisfies Record<string, Art>;
