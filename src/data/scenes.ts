import type {
  MilestoneCallout,
  PillarCallout,
  SceneConfig,
} from './types';

export type SceneRole =
  | 'identity'
  | 'architecture'
  | 'trajectory'
  | 'research'
  | 'systems'
  | 'onlychuds'
  | 'works'
  | 'horizon';

export interface TimelineSceneConfig extends SceneConfig {
  role: SceneRole;
  morphStart?: number;
  morphEnd?: number;
}

export interface OnlyChudsHudItem {
  indexLabel: string;
  badge: string;
  title: string;
  projectId: string;
  nodeIndex: number;
}

export const SEGMENT_ENDS = [0.230, 0.370, 0.495, 0.620, 0.755, 0.890, 1.01] as const;

export const TRANSITION_CENTERS = [0.232, 0.372, 0.497, 0.622, 0.757, 0.892] as const;

export const TRANSITION_WIDTH = 0.019;

export const GALLERY_INTERACTION_MIN_P = 0.765;
export const GALLERY_INTERACTION_MAX_P = 0.890;

export const ONLYCHUDS_INTERACTION_MIN_P = 0.628;
export const ONLYCHUDS_INTERACTION_MAX_P = 0.748;

export const SCENES: TimelineSceneConfig[] = [
  {
    id: 'scene-1',
    role: 'identity',
    chapter: '01',
    label: 'Identity',
    start: 0.000,
    end: 0.110,
    headline: {
      before: 'Răzvan-Claudiu ',
      italic: 'Cosma',
    },
    copy: [
      'Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM.',
    ],
  },
  {
    id: 'scene-2',
    role: 'architecture',
    chapter: '02',
    label: 'Architecture',
    start: 0.110,
    end: 0.230,
    morphStart: 0.205,
    morphEnd: 0.260,
    headline: {
      before: 'Built from ',
      italic: 'First',
      after: ' Principles',
    },
    copy: [
      'From low-level FPGA logic and C++ rendering pipelines to Vision Transformers and distributed microservices.',
    ],
  },
  {
    id: 'scene-3',
    role: 'trajectory',
    chapter: '03',
    label: 'Trajectory',
    start: 0.230,
    end: 0.370,
    morphStart: 0.345,
    morphEnd: 0.400,
    headline: {
      before: 'Education & ',
      italic: 'Experience',
    },
    copy: [
      'Graduate ML studies at TUM following software development at NTT DATA and Bosch Romania.',
    ],
  },
  {
    id: 'scene-4',
    role: 'research',
    chapter: '04',
    label: 'Research',
    start: 0.370,
    end: 0.495,
    morphStart: 0.470,
    morphEnd: 0.525,
    headline: {
      before: 'Seeing in ',
      italic: 'Three',
      after: ' Dimensions',
    },
    copy: [
      'ResUNet perceptual reconstruction and fine-tuned DINOv3 Vision Transformer segmentation let clinicians compare drusen across visits in 3D.',
      'Research paper published in IEEE Xplore (IEEE ICASC 2026).',
    ],
  },
  {
    id: 'scene-5',
    role: 'systems',
    chapter: '05',
    label: 'Systems',
    start: 0.495,
    end: 0.620,
    morphStart: 0.595,
    morphEnd: 0.650,
    headline: {
      before: 'From Silicon to ',
      italic: 'Cloud',
    },
    copy: [
      'FastAPI, PostgreSQL, RabbitMQ, WebSockets and a local Phi-3 assistant in one project. XGBoost on MIMIC-III clinical data in another.',
      'VHDL FPGA MMX SIMD datapaths, a Point Quadtree spatial index, and C++/OpenGL real-time engines.',
    ],
  },
  {
    id: 'scene-6',
    role: 'onlychuds',
    chapter: '06',
    label: 'OnlyChuds',
    start: 0.620,
    end: 0.755,
    morphStart: 0.730,
    morphEnd: 0.785,
    headline: {
      before: 'The OnlyChuds ',
      italic: 'Collective',
    },
    copy: [
      'A three-person hackathon team with Sebastian Duica and Cosmin Tianu, building trading bots, security simulations and AI agents.',
      '1st & 2nd at HRT × muniQuant and 3rd at START Hack Munich. Takt was built at CSEE × OpenAI.',
    ],
  },
  {
    id: 'scene-7',
    role: 'works',
    chapter: '07',
    label: 'Works',
    start: 0.755,
    end: 0.890,
    morphStart: 0.865,
    morphEnd: 0.922,
    headline: {
      before: 'Selected ',
      italic: 'Works',
    },
    copy: [
      'Six engineered systems across medical imaging, distributed cloud, explainable ML, and graphics. Select any plate to inspect.',
    ],
  },
  {
    id: 'scene-8',
    role: 'horizon',
    chapter: '08',
    label: 'Horizon',
    start: 0.890,
    end: 1.000,
    headline: {
      before: 'Recognition & ',
      italic: 'Next',
    },
    copy: [
      'Podiums at HRT × muniQuant and START Hack Munich, Best Project at TU Sofia, and the TUM.ai EHL finale, alongside IEEE ICASC 2026 and engineering volunteering.',
    ],
  },
];

export const PILLARS: PillarCallout[] = [
  {
    index: '01',
    title: 'ML & Computer Vision',
    detail: 'PyTorch, DINOv3, GenAI, XGBoost',
    side: 'left',
  },
  {
    index: '02',
    title: 'Backend & Cloud',
    detail: 'FastAPI, Spring Boot, RabbitMQ, Docker, AWS',
    side: 'right',
  },
  {
    index: '03',
    title: 'Systems & Hardware',
    detail: 'C/C++, VHDL FPGA, OpenGL, Embedded',
    side: 'left',
  },
  {
    index: '04',
    title: 'Applied Research',
    detail: 'TUM MSc · IEEE Xplore (ICASC 2026) · 3D OCT',
    side: 'right',
  },
];

export const SCENE2_PILLARS: PillarCallout[] = PILLARS;

export const TRAJECTORY_MILESTONES: MilestoneCallout[] = [
  {
    id: 'tum-msc',
    period: 'Oct. 2026 – Aug. 2028',
    organization: 'Technical University of Munich',
    role: 'MSc in Informatics',
    detail: 'Machine Learning & Data Analysis',
    side: 'left',
    progressCenter: 0.258,
  },
  {
    id: 'ntt-data',
    period: 'Dec. 2025 – Jun. 2026',
    organization: 'NTT DATA Romania',
    role: 'Software Developer',
    detail: 'Spring Boot REST APIs · Led a team of 4 interns',
    side: 'right',
    progressCenter: 0.288,
  },
  {
    id: 'bosch',
    period: 'Aug. 2025 – Oct. 2025',
    organization: 'Bosch Romania',
    role: 'Software Developer',
    detail: '80% less processing time with Python, Flask/SQL & dashboards',
    side: 'left',
    progressCenter: 0.318,
  },
  {
    id: 'tucn-porto',
    period: 'Oct. 2022 – Jul. 2026',
    organization: 'TUCN & University of Porto',
    role: 'BEng CS & Erasmus',
    detail: 'Computer Science, IT & Distributed Systems',
    side: 'right',
    progressCenter: 0.346,
  },
];

export const SCENE4_MILESTONES: MilestoneCallout[] = TRAJECTORY_MILESTONES;

export const ONLYCHUDS_HUD_ITEMS: OnlyChudsHudItem[] = [
  {
    indexLabel: '01',
    badge: '1st HRT',
    title: 'Aluminium Bot',
    projectId: 'onlychuds-aluminium-trading-bot',
    nodeIndex: 2,
  },
  {
    indexLabel: '02',
    badge: '2nd HRT',
    title: 'Algo Arena',
    projectId: 'onlychuds-hrt-algo-arena',
    nodeIndex: 2,
  },
  {
    indexLabel: '03',
    badge: '3rd START',
    title: 'Social Honeypot',
    projectId: 'onlychuds-agentic-social-honey-pot',
    nodeIndex: 1,
  },
  {
    indexLabel: '04',
    badge: 'OpenAI',
    title: 'Takt Engine',
    projectId: 'onlychuds-takt-engine',
    nodeIndex: 0,
  },
];

export const RECOGNITION_ITEMS: string[] = [
  '1st & 2nd · HRT × muniQuant (Dec. 2026)',
  '3rd · START Hack Munich (2026)',
  'TUM.ai EHL Finale · BMW Group (Oct. 2026)',
  'IEEE Xplore · ICASC 2026 Paper',
  'Best Project · TU Sofia (Nov. 2025)',
  'Innovation Labs Accelerator (Mar. 2024)',
  'JunctionX · CCC · FTC Robotics',
  'ESN Cluj & NASA Space Apps',
];

export const SCENE7_RECOGNITION_ITEMS: string[] = RECOGNITION_ITEMS;
