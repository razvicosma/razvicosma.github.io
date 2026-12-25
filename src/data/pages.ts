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
  /** One plain sentence saying what it does, at most 90 characters. */
  tagline: string;
  /** Short factual caption for the project gallery, at most 28 characters. */
  result?: string;
  faq: QA[];
}

export const SITE_CREATED = '2026-07-03T01:46:09+03:00';
/** Bump by hand when page content really changes: feeds sitemap lastmod and dateModified. */
export const CONTENT_UPDATED = '2026-12-25T15:30:00+02:00';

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
    'Computer Science Department, Technical University of Cluj-Napoca (Cosma, Pop, Groza); Department of Ophthalmology, “Iuliu Hațieganu” University of Medicine and Pharmacy, Cluj-Napoca (Damian, Nicoară)',
  /** Tables I and II of the paper. Better value last. */
  results: [
    { metric: 'SSIM, similarity to the real scan (higher is better)', baseline: '0.493', ours: '0.653' },
    { metric: 'PSNR (higher is better)', baseline: '20.59 dB', ours: '25.86 dB' },
    { metric: 'FLIP, visible difference (lower is better)', baseline: '0.154', ours: '0.106' },
    { metric: 'L1, average pixel error (lower is better)', baseline: '0.0509', ours: '0.0312' },
  ],
  segmentationResults: [
    { metric: 'Mean Dice, overlap with expert labels (higher is better)', baseline: '0.935', ours: '0.944' },
    { metric: 'Mean IoU (higher is better)', baseline: '0.883', ours: '0.898' },
    { metric: 'Average boundary error (lower is better)', baseline: '6.75 px', ours: '1.27 px' },
  ],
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
      a: 'On the public DUKE dataset, the reconstruction scores an SSIM of 0.653 against 0.493 for linear interpolation, and a PSNR of 25.86 dB against 20.59 dB. The perceptual error (FLIP) falls by 31% and the average pixel error by 39%.',
    },
    {
      q: 'How accurate is the segmentation?',
      a: 'On the OCT5k test set, the segmentation model from “Sparse Is All You Need” reaches a mean Dice of 0.944 and a mean IoU of 0.898. Layer boundaries are off by 1.27 pixels on average, against 6.75 pixels for a U-Net trained under the same conditions. The thin RPE layer is the hardest, with a Dice of 0.838.',
    },
    {
      q: 'How fast is it?',
      a: 'The “Sparse Is All You Need” pipeline processes one volume in about 15 seconds on an NVIDIA RTX 5060 (5 for reconstruction, 10 for segmentation) and in about 80 seconds on an Apple M4.',
    },
    {
      q: 'What are its limits?',
      a: 'The reconstruction model was trained on scans with columns hidden on purpose, not on real fast scans. The finest texture is only partly recovered. Changes in drusen can be compared by eye, but their volume is not measured yet.',
    },
    {
      q: 'Is the code available?',
      a: 'Yes. The Python code for the related bachelor thesis project, including the desktop viewer, is on GitHub. The trained weights of both models are on Hugging Face, with a demo that opens in the browser and runs on Hugging Face’s servers. The training scans are not published as a dataset.',
    },
  ] satisfies QA[],
};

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
    a: 'All four hackathon repositories are public on GitHub. Takt has an MIT License; the other three do not state a license.',
  },
];

/** Display order of the projects index. */
export const PROJECT_PAGES: ProjectPage[] = [
  {
    projectId: 'oct-3d-drusen',
    tagline: 'Rebuilds 3D retinal volumes from sparse eye scans and segments the retinal layers.',
    result: 'Paper published by IEEE',
    title: '3D OCT Drusen Evolution Tracking with ResUNet and DINOv3',
    description:
      'Bachelor thesis project: rebuild dense 3D retinal volumes from sparse OCT scans with a ResUNet, segment layers with DINOv3 and step between visits in 3D.',
    answer:
      '3D OCT Drusen Evolution Tracking is a Python application that turns sparse retinal OCT scans into dense 3D volumes, segments the retinal layers and lets a clinician step between visits in one viewer. A ResUNet reconstructs the missing slices and a DINOv3 model does the segmentation.',
    details: [
      'Reconstruction: during training, 6 to 20 image columns are hidden between each pair of visible ones, and the ResUNet learns to restore them. The loss is 30% L1 (pixel difference) and 70% NVIDIA FLIP (visible difference). The output is a 512-slice volume.',
      'Segmentation: a DINOv3 ViT-S/16 backbone with a convolutional decoder separates six classes of retinal layers and background.',
      'Viewer: a PySide6 desktop app built on napari stacks dated scans into a 4D volume. It runs on CUDA, Apple MPS or CPU.',
      'Weights and demo: the PyTorch weights of both models are published on Hugging Face. A demo there runs the reconstruction and segmentation on Hugging Face’s servers, and you use it from the browser. It may need a minute to wake up.',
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
      {
        q: 'Can I try it without installing anything?',
        a: 'Yes. The OCT-3D demo opens in the browser, runs on Hugging Face’s servers and may need a minute to wake up. The weights of both models are also published there. The training scans are not published as a dataset.',
      },
    ],
  },
  {
    projectId: 'onlychuds-aluminium-trading-bot',
    tagline: 'Trades a synthetic aluminium market using hourly prices and news headlines.',
    result: '1st place, HRT × muniQuant',
    title: 'Aluminium Trading Bot: 1st Place, HRT × muniQuant 2026',
    description:
      'How the OnlyChuds aluminium trading bot won 1st place in Trading at HRT × muniQuant 2026: four trading rules, 22 years of hourly data and backtest results.',
    answer:
      'Aluminium Trading Bot is a Python system that trades a synthetic aluminium market from hourly prices and news headlines. Built by OnlyChuds, it took 1st place in Trading at HRT × muniQuant in December 2026. The live bot’s own return is not published. A related variant, P2, returned 9.14% a year in backtests (Sharpe ratio 1.19), against 2.30% for buy-and-hold.',
    details: [
      'Data: 68,904 hourly bars over 5,742 trading days (29 November 2004 to 1 December 2026) and 45,937 synthetic headlines.',
      'Rules: bet on a fall (go short) after sharp price drops, trade Fridays based on production news, bet on a rise (go long) for 72 bars after positive macro news, and go short at half size after 48 bars without positive demand news.',
      'P2, the source of the figures here, differs from the live bot in three ways. It reacts only to falls over 8 bars, while the live bot also checks 6 bars. It leaves out the short after missing demand news, and its Friday short uses 70% of capital instead of 100%.',
      'P2 was also run separately on each half of the data. It returned 12.75% a year in the first half and 12.64% a year in the second, out-of-sample half. These are higher than the full-period 9.14% because each half restarts at $1 million while positions are capped at 20 lots, so growth slows as capital rises.',
      'Largest fall from a peak (maximum drawdown) of P2: 11.9% in the full-period backtest, against 40.8% for buy-and-hold, and 12.3% in the out-of-sample half, against 31.9%. Each period is a separate run starting from $1 million, so compare figures only within the same period.',
      'The competition ran for one day, on muniQuant’s qualifier server: 170 simulated days at half a second per bar, starting from $1 million, with teams ranked on final capital.',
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
    tagline: 'Predicts short-term returns of synthetic stocks from price bars and headlines.',
    result: '2nd place, HRT × muniQuant',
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
    tagline: 'Simulates social-engineering attacks with six AI agents for awareness training.',
    result: '3rd place, START Hack Munich',
    title: 'Agentic Social Honeypot: 3rd Place, START Hack Munich',
    description:
      'Six AI agents, controlled by fixed rules, simulate social-engineering attacks for awareness training. 3rd place, revel8 challenge, START Hack Munich 2026.',
    answer:
      'Agentic Social Honeypot simulates social-engineering attacks with six cooperating AI agents, so organizations can learn to recognize them. OnlyChuds built it for the revel8 challenge at START Hack Munich 2026, where it placed 3rd. The agents write the content, while fixed rules in ordinary code decide when a run moves to the next stage.',
    details: [
      'Targets were simulated: practice used AI twins of revel8’s founders, who had consented, and scoring used hidden personas.',
      'The team hosted open Qwen models for text (with vLLM) and images (with ComfyUI) on dedicated cloud GPUs.',
      'Progress is saved in a SQLite database, so a run can resume after a crash. A mock API makes it possible to test offline.',
    ],
    languages: ['Python', 'TypeScript'],
    faq: [
      {
        q: 'Does it attack real people?',
        a: 'No. It is a simulation built to a hackathon brief and evaluated only against AI personas.',
      },
      {
        q: 'Why do fixed rules control the agents?',
        a: 'The rules form a state machine: a fixed list of stages and the allowed steps between them. Each run is predictable, and its decisions are recorded so it can be reviewed and replayed. The repository has 131 automated tests.',
      },
    ],
  },
  {
    projectId: 'onlychuds-takt-engine',
    tagline: 'Checks ERP records against delivery slips and contracts to find mistakes early.',
    title: 'Takt: AI Procurement Agent for Manufacturers (Hackathon)',
    description:
      'Takt is a hackathon project: AI agents that check ERP records against delivery slips and supplier contracts, using Gemini, FastAPI and 18 fixed risk rules.',
    answer:
      'Takt is a hackathon project: an AI procurement agent for manufacturers. It compares ERP records with delivery slips, shipment updates and supplier contracts to catch discrepancies before they stop production. OnlyChuds built it for the Lio challenge at the CSEE × OpenAI Hackathon 2026.',
    details: [
      'Gemini reads the documents, while ordinary Python and SQL calculate stock cover, price differences and penalties.',
      'Example from the fictional pilot company: a delivery slip corrected by hand to 8,000 labels had been booked in the ERP as 80,000, leaving 72,000 labels that did not exist.',
      'The tests and interface run without any credentials. It needs Python 3.11+ and Node 20+.',
    ],
    languages: ['Python', 'TypeScript'],
    faq: [
      {
        q: 'Is Takt open source?',
        a: 'Yes. The code is on GitHub under the MIT License.',
      },
      {
        q: 'Was Takt tested with a real company?',
        a: 'No. The pilot uses Acme, a fictional coolant-pump manufacturer in Hamburg with simulated suppliers.',
      },
    ],
  },
  {
    projectId: 'energy-management-system',
    tagline: 'Processes simulated smart-meter readings and alerts users when a device exceeds its limit.',
    title: 'Energy Management System: FastAPI and RabbitMQ Services',
    description:
      'A microservices energy monitoring platform with FastAPI, RabbitMQ, PostgreSQL, WebSocket alerts, a React frontend and a local Phi-3 assistant.',
    answer:
      'Energy Management System is a microservices platform that processes simulated smart-meter readings, stores them and alerts users in real time when a device exceeds its limit. It uses FastAPI services, RabbitMQ messaging, PostgreSQL and WebSockets, plus a local Phi-3 assistant.',
    details: [
      'A Traefik gateway routes requests and checks JWTs for the user and device services. The frontend is written in React.',
      'A load balancer hashes device IDs to spread readings across three monitoring instances.',
      'Phi-3 runs locally through Ollama. The services run with Docker Compose.',
      'Login, users, devices and monitoring each have their own PostgreSQL database. User changes reach the device service through RabbitMQ.',
      'Three simulators generate the energy readings. No physical meters are involved.',
      'A GitLab pipeline builds the Docker images, stores them in AWS ECR and deploys them to an EC2 server over SSH.',
    ],
    languages: ['Python', 'JavaScript'],
    faq: [],
  },
  {
    projectId: 'icu-los-predictor',
    tagline: 'Estimates how many days a tachycardia patient will stay in intensive care.',
    result: 'MAE 2.9 days, exploratory',
    title: 'ICU Length of Stay Prediction with XGBoost and LIME',
    description:
      'Student project predicting ICU length of stay for tachycardia patients from MIMIC-III vitals with XGBoost and LIME. Test MAE 2.9 days, may be optimistic.',
    answer:
      'ICU Length of Stay Predictor is a student machine learning project that estimates how many days a tachycardia patient will stay in intensive care. It trains XGBoost on vital signs from the first 24 hours in MIMIC-III. The mean absolute error is 2.9 days on test data, but this may be optimistic because tuning also saw the test split and the cohort is small.',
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
    tagline: 'Java ride-sharing prototype with a map interface and a separate matching module.',
    title: 'Ride Sharing Platform in Java, Spring Boot and Vaadin',
    description:
      'A full-stack Java ride-sharing prototype with Spring Boot, a Vaadin interface and Google Maps, plus separate matching and point quadtree modules.',
    answer:
      'Ride Sharing Platform is a full-stack Java prototype for choosing driver and passenger rides on a map. It uses Spring Boot for the services, Vaadin for the web interface and Google Maps for locations. A separate module can rank rides by driver rating, price or distance, but the interface does not use it yet and shows a sample match.',
    details: [
      'Built with Java 17, Spring Boot 3.4 and Vaadin 24. Start it with mvn spring-boot:run.',
      'The repository also has a custom point quadtree, a structure for finding points near a location. It is a standalone module that the rest of the app does not use.',
      'There are three screens: login, profile and a map for choosing where a ride starts and ends.',
      'Accounts are saved to a file on the server with Java serialization, so the app needs no database. The map needs your own Google Maps API key.',
    ],
    languages: ['Java'],
    faq: [],
  },
  {
    projectId: 'fpga-mmx-embedded',
    tagline: 'Processes several numbers with one instruction, in hardware written in VHDL.',
    result: '14 operations, 64-bit',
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
    tagline: 'Renders a 3D race track with rain, fog, shadows and a free camera.',
    result: '20,000 raindrops',
    title: 'Tropical GrandPrix: OpenGL Racing Scene in C++ and GLSL',
    description:
      'A real-time 3D racing scene in C++ and OpenGL with Phong lighting, shadow mapping, 20,000 raindrops, fog, lightning and adjustable day and night lighting.',
    answer:
      'Tropical GrandPrix is a real-time 3D racing scene written in C++ with OpenGL and GLSL. It renders a track scene assembled in Blender with shadows, fog, rain, lightning and adjustable day and night lighting, which the viewer explores with a free camera.',
    details: [
      'Shadows use a 2048 × 2048 shadow map.',
      'Rain is made of 20,000 drops, combined with exponential fog and lightning flashes.',
      'The camera can be moved freely with the keyboard, or follow animated paths around the island and over the whole scene.',
      'The scene can be switched to wireframe or points, which shows how the models are built.',
      'Separate GLSL shaders handle the scene, the shadow depth map, the light source and the sky. A Visual Studio solution and a Windows executable are in the repository.',
    ],
    languages: ['C++', 'GLSL'],
    faq: [],
  },
];
