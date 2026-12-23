/** Editorial content for the generated static pages. Facts checked against the linked repositories. */

export interface QA {
  q: string;
  a: string;
}

export interface ProjectPage {
  projectId: string;
  /** <title>, about 60 characters. */
  title: string;
  /** Meta description, about 155 characters. */
  description: string;
  /** Self-contained opening answer: what it is, how, and the result. */
  answer: string;
  details: string[];
  languages: string[];
  faq: QA[];
}

export const SITE_CREATED = '2026-07-03T01:46:09+03:00';
/** Bump by hand when page content really changes: feeds sitemap lastmod and dateModified. */
export const CONTENT_UPDATED = '2026-12-23T12:00:00+01:00';

export const BIO =
  'Răzvan-Claudiu Cosma is an MSc Informatics student at the Technical University of Munich (TUM) who works on machine learning, computer vision and distributed systems. Cosma is first author of “Sparse Is All You Need”, an IEEE ICASC 2026 paper on 3D OCT retinal imaging, and a member of the hackathon team OnlyChuds.';

export const PAPER = {
  title:
    'Sparse Is All You Need: A Deep Learning Pipeline for 3D OCT Volume Reconstruction and Retinal Layer Segmentation',
  shortTitle: 'Sparse Is All You Need',
  description:
    'IEEE ICASC 2026 paper by Răzvan Claudiu Cosma et al.: a deep learning pipeline that rebuilds dense 3D retinal volumes from sparse OCT scans. Summary and BibTeX.',
  summary:
    '“Sparse Is All You Need” is an IEEE ICASC 2026 paper presenting a deep learning pipeline that reconstructs dense 3D retinal volumes from fast, sparse OCT scans, then segments the retinal layers so clinicians can inspect disease such as age-related macular degeneration in 3D.',
  doi: '10.1109/ICASC71360.2026.11815716',
  url: 'https://doi.org/10.1109/ICASC71360.2026.11815716',
  ieeeUrl: 'https://ieeexplore.ieee.org/document/11815716/',
  datePublished: '2026-10',
  pages: '1-6',
  proceedings: '2026 International Conference on Advanced Scientific Computing (ICASC)',
  authors: [
    'Răzvan Claudiu Cosma',
    'Adrian Pop',
    'Ioana Damian',
    'Adrian Groza',
    'Simona Delia Nicoară',
  ],
  selfAs: 'Răzvan Claudiu Cosma',
  affiliations:
    'Computer Science Department, Technical University of Cluj-Napoca (Cosma, Pop, Groza); Department of Ophthalmology, University of Medicine and Pharmacy, Cluj-Napoca (Damian, Nicoară)',
  method: [
    'Reconstruction: a residual convolutional network fills the gaps between sparse OCT slices. It is trained with a pixel-level loss combined with a perceptual loss, so the output looks right to a human reader as well as matching pixel values.',
    'Segmentation: a fine-tuned Vision Transformer backbone extracts features and a residual convolutional head maps them to retinal regions.',
    'Visualization: the segmented volume is shown in an interactive 3D view, where structures such as drusen can be examined.',
  ],
  faq: [
    {
      q: 'What problem does the paper solve?',
      a: 'Fast OCT scans capture few slices, which leaves gaps in the 3D picture of the retina. The pipeline fills those gaps to produce a dense volume suitable for diagnosis and for following a disease over time.',
    },
    {
      q: 'How does it compare with interpolation?',
      a: 'The authors report that the learned reconstruction outperforms standard interpolation techniques in their quantitative evaluation. The figures are in the paper on IEEE Xplore.',
    },
    {
      q: 'Is the code available?',
      a: 'Yes. The Python code for the related bachelor thesis project, including the desktop viewer, is on GitHub. Model weights and scan data are not included.',
    },
  ] satisfies QA[],
};

export const ABOUT_FAQ: QA[] = [
  {
    q: 'Who is Răzvan-Claudiu Cosma?',
    a: 'Răzvan-Claudiu Cosma, also written Razvan Cosma, is a software and machine learning engineer studying for an MSc in Informatics at the Technical University of Munich. Earlier studies were at the Technical University of Cluj-Napoca, with an Erasmus semester at the University of Porto.',
  },
  {
    q: 'What has Răzvan Cosma published?',
    a: '“Sparse Is All You Need: A Deep Learning Pipeline for 3D OCT Volume Reconstruction and Retinal Layer Segmentation”, published by IEEE at ICASC 2026 with Adrian Pop, Ioana Damian, Adrian Groza and Simona Delia Nicoară.',
  },
  {
    q: 'Where has Răzvan Cosma worked?',
    a: 'As a software developer at NTT DATA Romania (December 2025 to June 2026), building Spring Boot REST APIs and leading four interns, and at Bosch Romania (August to October 2025), building Python and Flask data tools.',
  },
  {
    q: 'What competition results does Răzvan Cosma have?',
    a: 'With the team OnlyChuds: 1st place (Trading) and 2nd place (Algo Design) at HRT × muniQuant in December 2026, and 3rd place in the revel8 challenge at START Hack Munich 2026. An earlier team project also won Best Project at the AI & Cyber program at TU Sofia in 2025.',
  },
  {
    q: 'How can I contact Răzvan Cosma?',
    a: 'By email at razvicosma@icloud.com or through LinkedIn. Răzvan is open to research collaborations and to software, machine learning and systems engineering roles in Munich and across Europe.',
  },
];

export const ONLYCHUDS_FAQ: QA[] = [
  {
    q: 'Who are the members of OnlyChuds?',
    a: 'Sebastian Duica (pireu2), Răzvan Cosma (razvicosma) and Cosmin Tianu (cosmintianu).',
  },
  {
    q: 'What did OnlyChuds win at HRT × muniQuant 2026?',
    a: '1st place in the Trading category with the Aluminium Trading Bot and 2nd place in Algo Design with HRT Algo Arena, the team’s entry to the Hudson River Trading challenge.',
  },
  {
    q: 'Is the OnlyChuds code public?',
    a: 'All four hackathon repositories are public on GitHub. Takt is released under the MIT License; the other three do not state a license.',
  },
];

/** Display order of the projects index. */
export const PROJECT_PAGES: ProjectPage[] = [
  {
    projectId: 'oct-3d-drusen',
    title: '3D OCT Drusen Evolution Tracking with ResUNet and DINOv3',
    description:
      'Bachelor thesis project: rebuild dense 3D retinal volumes from sparse OCT scans with a ResUNet, segment layers with DINOv3 and compare visits in a 3D viewer.',
    answer:
      '3D OCT Drusen Evolution Tracking is a Python application that turns sparse retinal OCT scans into dense 3D volumes, segments the retinal layers and lets a clinician compare visits over time. A ResUNet reconstructs the missing slices and a DINOv3 model does the segmentation.',
    details: [
      'Reconstruction: the ResUNet learns to restore image columns that were removed during training, using a combination of L1 and NVIDIA FLIP perceptual loss, and outputs a 512-slice volume.',
      'Segmentation: a DINOv3 ViT-S/16 backbone with a convolutional decoder separates six classes of retinal layers and background.',
      'Viewer: a PySide6 desktop app built on napari stacks dated scans into a 4D volume. It runs on CUDA, Apple MPS or CPU.',
    ],
    languages: ['Python'],
    faq: [
      {
        q: 'What are drusen?',
        a: 'Drusen are deposits that form under the retina and are a characteristic sign of age-related macular degeneration (AMD). Following how they change helps monitor the disease.',
      },
      {
        q: 'How is this project related to the IEEE paper?',
        a: 'The paper “Sparse Is All You Need” (IEEE ICASC 2026) is based on this bachelor thesis from the Technical University of Cluj-Napoca.',
      },
    ],
  },
  {
    projectId: 'onlychuds-aluminium-trading-bot',
    title: 'Aluminium Trading Bot: 1st Place, HRT × muniQuant 2026',
    description:
      'How the OnlyChuds aluminium trading bot won 1st place in Trading at HRT × muniQuant 2026: causal strategy, 22 years of hourly data and backtest results.',
    answer:
      'Aluminium Trading Bot is a Python system that trades a synthetic aluminium market from hourly prices and news headlines. Built by OnlyChuds, it took 1st place in Trading at HRT × muniQuant in December 2026. The live bot’s own return is not published. A related variant, P2, returned 9.14% a year in backtests (Sharpe ratio 1.19), against 2.30% for buy-and-hold.',
    details: [
      'Data: 68,904 hourly bars over 5,742 trading days (29 November 2004 to 1 December 2026) and 45,937 synthetic headlines.',
      'Signals: shorting crashes, a Friday production effect, a 72-bar macro trend and a short after 48 bars without positive demand news. The live bot uses all four; P2, the source of the figures here, leaves out the last one.',
      'Maximum drawdown of the P2 variant: 11.9% in the full-period backtest and 12.3% in the out-of-sample half, against 40.8% for buy-and-hold. Each period is a separate run starting from $1 million, so the two figures are not directly comparable.',
      'Live round: 170 simulated days at half a second per bar, starting from $1 million, with teams ranked on final capital.',
    ],
    languages: ['Python'],
    faq: [
      {
        q: 'Are these results from real trading?',
        a: 'No. The competition market is synthetic. The return, Sharpe, drawdown and win-rate figures are backtests of the P2 variant recorded in the repository. The live bot runs a later variant, whose results are not recorded there.',
      },
      {
        q: 'How often was the strategy profitable?',
        a: 'In out-of-sample backtests of the P2 variant, 82.2% of 135 overlapping 170-day windows ended with a profit, as did 15 of 16 non-overlapping windows.',
      },
    ],
  },
  {
    projectId: 'onlychuds-hrt-algo-arena',
    title: 'HRT Algo Arena: 2nd Place, Algo Design, HRT × muniQuant',
    description:
      'OnlyChuds’ 2nd-place Hudson River Trading challenge strategy: reverse-engineering the market simulator raised cross-validated Sharpe from 0.57 to 3.52.',
    answer:
      'HRT Algo Arena is the OnlyChuds entry to the Hudson River Trading challenge at HRT × muniQuant 2026, where it took 2nd place in Algo Design. It predicts short-term synthetic stock returns from price bars and headlines, and raised the Sharpe ratio from 0.57 to 3.52 in cross-validation on synthetic data.',
    details: [
      'Task: from 50 price bars plus headlines, predict a stock’s market-adjusted return between bars 49 and 59.',
      'Progress by step (Sharpe): 0.57 keyword baseline, 3.04 with 50 headline templates, 3.29 with a sector filter, 3.40 with Bayesian EM, 3.47 with mean reversion, 3.52 with the final ensemble.',
      'Final ensemble: 40% parametric model, 40% direct Sharpe optimization and 20% histogram gradient boosting.',
    ],
    languages: ['Python'],
    faq: [
      {
        q: 'Is 3.52 the competition score?',
        a: 'No. It is the mean of 5-fold cross-validation on the 10,000 provided sessions. The hidden-test score is not published in the repository.',
      },
    ],
  },
  {
    projectId: 'onlychuds-agentic-social-honey-pot',
    title: 'Agentic Social Honeypot: 3rd Place, START Hack Munich',
    description:
      'Six AI agents and a deterministic state machine simulate social-engineering attacks for awareness training. 3rd place, revel8 challenge, START Hack Munich 2026.',
    answer:
      'Agentic Social Honeypot simulates social-engineering attacks with six cooperating AI agents, so organizations can learn to recognize them. OnlyChuds built it for the revel8 challenge at START Hack Munich 2026, where it placed 3rd. The agents propose content, while a deterministic state machine controls each stage of a run.',
    details: [
      'Targets were simulated: practice used AI twins of revel8’s founders, who had consented, and scoring used hidden personas.',
      'The text model ran on vLLM and the image model on ComfyUI, both self-hosted on cloud GPUs.',
      'State is saved in SQLite, so a run can resume after a crash. A mock API allows offline dry runs.',
    ],
    languages: ['Python', 'TypeScript'],
    faq: [
      {
        q: 'Does it attack real people?',
        a: 'No. It is a simulation built to a hackathon brief and evaluated only against AI personas.',
      },
      {
        q: 'Why use a state machine to control the agents?',
        a: 'It keeps the stages predictable and every decision recorded, so a run can be audited and replayed. The repository has 131 automated tests.',
      },
    ],
  },
  {
    projectId: 'onlychuds-takt-engine',
    title: 'Takt: Open-Source AI Procurement Agent for Manufacturers',
    description:
      'Takt is an MIT-licensed AI agent suite that checks ERP records against delivery slips and supplier contracts, using Gemini, FastAPI and 18 fixed risk rules.',
    answer:
      'Takt is an open-source AI procurement agent for manufacturers. It compares ERP records with delivery slips, shipment updates and supplier contracts to catch discrepancies before they stop production. OnlyChuds built it for the Lio challenge at the CSEE × OpenAI Hackathon 2026.',
    details: [
      'Gemini reads the documents, while ordinary Python and SQL calculate stock cover, price differences and penalties.',
      'Example from the fictional pilot company: a delivery slip corrected by hand to 8,000 labels had been booked in the ERP as 80,000, leaving 72,000 labels that did not exist.',
      'The tests and interface run without any credentials. It needs Python 3.11+ and Node 20+.',
    ],
    languages: ['Python', 'TypeScript'],
    faq: [
      {
        q: 'Is Takt free to use?',
        a: 'Yes. It is released under the MIT License.',
      },
      {
        q: 'Was Takt tested with a real company?',
        a: 'No. The pilot uses Acme, a fictional coolant-pump manufacturer in Hamburg with simulated suppliers.',
      },
    ],
  },
  {
    projectId: 'energy-management-system',
    title: 'Energy Management System: FastAPI and RabbitMQ Services',
    description:
      'A microservices energy monitoring platform with FastAPI, RabbitMQ, PostgreSQL, WebSocket alerts, a React frontend and a local Phi-3 assistant.',
    answer:
      'Energy Management System is a microservices platform that processes simulated smart-meter readings, stores them and alerts users in real time when a device exceeds its limit. It uses FastAPI services, RabbitMQ messaging, PostgreSQL and WebSockets, plus a local Phi-3 assistant.',
    details: [
      'A Traefik gateway routes requests and checks JWTs for the user and device services. The frontend is written in React.',
      'A load balancer hashes device IDs to spread readings across three monitoring instances.',
      'Phi-3 runs locally through Ollama. The services run with Docker Compose.',
    ],
    languages: ['Python', 'JavaScript'],
    faq: [],
  },
  {
    projectId: 'icu-los-predictor',
    title: 'ICU Length of Stay Prediction with XGBoost and LIME',
    description:
      'Student project predicting ICU length of stay for tachycardia patients from MIMIC-III vitals with XGBoost and LIME. Test MAE 2.9 days, with stated limits.',
    answer:
      'ICU Length of Stay Predictor is a student machine learning project that estimates how many days a tachycardia patient will stay in intensive care. It trains XGBoost on vital signs from the first 24 hours in MIMIC-III, with a mean absolute error of 2.9 days on test data.',
    details: [
      'Cohort: patients with paroxysmal supraventricular tachycardia and stays of 1 to 30 days.',
      'Features: mean, minimum, maximum, count and slope of each bedside measurement, plus age and sex.',
      'Test results: MAE 2.90 days, RMSE 3.91 days, R² 0.31.',
    ],
    languages: ['Python'],
    faq: [
      {
        q: 'How reliable are the results?',
        a: 'Treat them as exploratory. The cohort is small, and hyperparameters were tuned on data that included the test split, so the error may be optimistic. It is not a clinical tool.',
      },
    ],
  },
  {
    projectId: 'ride-sharing-app',
    title: 'Ride Sharing Platform in Java, Spring Boot and Vaadin',
    description:
      'A full-stack Java ride-sharing app with Spring Boot, a Vaadin interface, Google Maps, driver-passenger matching and a custom point quadtree implementation.',
    answer:
      'Ride Sharing Platform is a full-stack Java application that matches drivers with passengers. It uses Spring Boot for the services, Vaadin for the web interface and Google Maps for locations. Riders can sort matches by better, cheaper or closer.',
    details: ['Built with Java 17, Spring Boot 3.4 and Vaadin 24. Start it with mvn spring-boot:run.'],
    languages: ['Java'],
    faq: [],
  },
  {
    projectId: 'fpga-mmx-embedded',
    title: 'MMX SIMD Unit in VHDL on FPGA, with MIPS and Robotics',
    description:
      'A VHDL implementation of an MMX-style SIMD unit for Artix-7 FPGAs: 14 operations on 64-bit operands, plus a 16-bit MIPS processor and robotics.',
    answer:
      'This project implements an MMX-style SIMD execution unit in VHDL for an Artix-7 FPGA. It performs 14 operations on 64-bit operands, including packed add, subtract, compare and multiply. Related work includes a single-cycle 16-bit MIPS processor and two Arduino builds.',
    details: [
      'Packed add, subtract and compare work on 8, 16 or 32-bit elements; multiplication works on 16-bit elements.',
      'It has eight 64-bit registers, carry-lookahead adders and Booth multipliers, with testbenches for most modules.',
    ],
    languages: ['VHDL'],
    faq: [
      {
        q: 'What is a SIMD unit?',
        a: 'SIMD means single instruction, multiple data: one instruction processes several values at once. MMX, for example, can add eight 8-bit numbers in one operation.',
      },
    ],
  },
  {
    projectId: 'tropical-grandprix',
    title: 'Tropical GrandPrix: OpenGL Racing Scene in C++ and GLSL',
    description:
      'A real-time 3D racing scene in C++ and OpenGL with Phong lighting, shadow mapping, 20,000 raindrops, fog, lightning and adjustable day and night lighting.',
    answer:
      'Tropical GrandPrix is a real-time 3D racing scene written in C++ with OpenGL and GLSL. It renders a Blender-modelled track with shadows, fog, rain, lightning and adjustable day and night lighting, which the viewer explores with a free camera.',
    details: [
      'Shadows use a 2048 × 2048 shadow map.',
      'Rain is made of 20,000 drops, combined with exponential fog and lightning flashes.',
      'The camera can be moved freely or follow animated paths.',
    ],
    languages: ['C++', 'GLSL'],
    faq: [],
  },
];
