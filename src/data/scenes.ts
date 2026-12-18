import type {
  MilestoneCallout,
  PillarCallout,
  SceneConfig,
} from './types';

export const SCENES: SceneConfig[] = [
  {
    id: 'scene-1',
    chapter: '01',
    label: 'Identity',
    start: 0.0,
    end: 0.14,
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
    chapter: '02',
    label: 'Architecture',
    start: 0.14,
    end: 0.3,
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
    chapter: '03',
    label: 'Research',
    start: 0.3,
    end: 0.46,
    headline: {
      before: 'Seeing in ',
      italic: 'Three',
      after: ' Dimensions',
    },
    copy: [
      'Replaced sparse clinical OCT interpolation with a ResUNet trained on perceptual loss to reconstruct dense retinal volumes.',
      'A fine-tuned DINOv3 Vision Transformer isolates the RPE surface to track volumetric drusen evolution over time.',
    ],
  },
  {
    id: 'scene-4',
    chapter: '04',
    label: 'Trajectory',
    start: 0.46,
    end: 0.61,
    headline: {
      before: 'Engineering at ',
      italic: 'Scale',
    },
    copy: [
      'Production software delivery across Bosch, NTT DATA, and European research institutions.',
    ],
  },
  {
    id: 'scene-5',
    chapter: '05',
    label: 'Systems',
    start: 0.61,
    end: 0.75,
    headline: {
      before: 'From Silicon to ',
      italic: 'Cloud',
    },
    copy: [
      'Hardware VHDL MMX SIMD units and C++/OpenGL engines paired with Point-Quadtree spatial routing.',
      'Event-driven AWS microservices over FastAPI, RabbitMQ, WebSockets, and a local Phi-3 support assistant.',
    ],
  },
  {
    id: 'scene-6',
    chapter: '06',
    label: 'Works',
    start: 0.75,
    end: 0.9,
    headline: {
      before: 'Selected ',
      italic: 'Works',
    },
    copy: [
      'Six engineered systems across medical imaging, distributed cloud, explainable ML, and graphics. Select any plate to inspect.',
    ],
  },
  {
    id: 'scene-7',
    chapter: '07',
    label: 'Horizon',
    start: 0.9,
    end: 1.0,
    headline: {
      before: 'Recognition & ',
      italic: 'Next',
    },
    copy: [
      'Awarded at TUM.ai EHL Finale (BMW Group) and TU Sofia, alongside international hackathons and engineering volunteering.',
    ],
  },
];

export const SCENE2_PILLARS: PillarCallout[] = [
  {
    index: '01',
    title: 'ML & Computer Vision',
    detail: 'PyTorch, DINOv3, GenAI, XGBoost',
    side: 'left',
  },
  {
    index: '02',
    title: 'Backend & Cloud',
    detail: 'FastAPI, Spring Boot, RabbitMQ, AWS, K8s',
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
    detail: 'TUM MSc, 3D Medical Imaging',
    side: 'right',
  },
];

export const SCENE4_MILESTONES: MilestoneCallout[] = [
  {
    id: 'tum-msc',
    period: 'Oct. 2026 – Present',
    organization: 'Technical University of Munich',
    role: 'MSc in Informatics',
    detail: 'Machine Learning & Data Analysis',
    side: 'left',
    progressCenter: 0.480,
  },
  {
    id: 'ntt-data',
    period: 'Dec. 2025 – Jun. 2026',
    organization: 'NTT DATA Romania',
    role: 'Software Developer',
    detail: 'Spring Boot REST APIs, Agile & Enterprise Systems',
    side: 'right',
    progressCenter: 0.514,
  },
  {
    id: 'bosch',
    period: 'Aug. 2025 – Oct. 2025',
    organization: 'Bosch Romania',
    role: 'Software Developer',
    detail: '80% faster Python pipelines, Flask/SQL & Monitoring',
    side: 'left',
    progressCenter: 0.548,
  },
  {
    id: 'tucn-porto',
    period: '2022 – Jul. 2026',
    organization: 'TUCN & University of Porto',
    role: 'BEng CS & Erasmus',
    detail: 'Informatics & Computing Engineering',
    side: 'right',
    progressCenter: 0.586,
  },
];

export const SCENE7_RECOGNITION_ITEMS: string[] = [
  'TUM.ai EHL Finale · BMW Group (2026)',
  'Best Project Award · TU Sofia (Nov. 2025)',
  'Innovation Labs Accelerator (Mar. 2024)',
  'JunctionX Budapest (Nov. 2023)',
  'Cloudflight Coding Contest (38th & 39th)',
  'First Tech Challenge (2018 & 2019)',
  'ESN Cluj-Napoca & NASA Space Apps',
];
