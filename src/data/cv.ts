import type {
  AwardEntry,
  ContactInfo,
  FeaturedGalleryWork,
  OrganizationSpotlight,
  ProjectEntry,
  SkillGroup,
  TimelineEntry,
  VolunteeringEntry,
} from './types';

export const CONTACT: ContactInfo = {
  name: 'Răzvan-Claudiu Cosma',
  tagline: 'Machine Learning, Computer Vision & Scalable Systems — MSc Informatics at TUM.',
  location: 'Munich, Germany / Cluj-Napoca, Romania',
  email: 'razvicosma@icloud.com',
  phonePrintOnly: '+40 724 966 977',
  githubUrl: 'https://github.com/razvicosma',
  siteUrl: 'https://razvicosma.github.io',
  linkedinUrl: 'https://linkedin.com/in/razvicosma',
  scholarUrl: 'https://scholar.google.com/citations?hl=en&user=m2aYPz4AAAAJ&view_op=list_works',
  researchGateUrl: 'https://www.researchgate.net/profile/Razvan-Claudiu-Cosma',
};

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'tum-msc',
    kind: 'education',
    organization: 'Technical University of Munich',
    roleOrDegree: 'MSc in Informatics — Machine Learning & Data Analysis',
    period: 'Oct. 2026 – Aug. 2028',
    location: 'Munich, Germany',
    logo: './logos/tum.png',
    logoAlt: 'Technical University of Munich logo',
    summary: 'Graduate studies focused on statistical machine learning, computer vision, and large-scale data analysis.',
    highlights: [
      'Specializing in Machine Learning and Data Analysis within the Informatics graduate track.',
    ],
    expandedByDefault: false,
  },
  {
    id: 'ntt-data',
    kind: 'experience',
    organization: 'NTT DATA Romania',
    roleOrDegree: 'Software Developer',
    period: 'Dec. 2025 – Jun. 2026',
    location: 'Cluj-Napoca, Romania',
    logo: './logos/ntt.png',
    logoAlt: 'NTT DATA Romania logo',
    summary:
      'Backend-focused software engineering across enterprise Spring Boot REST APIs, Agile SDLC delivery, and intern team leadership.',
    highlights: [
      'Led a team of 4 interns during project delivery, managing task distribution, Agile workflow execution, and code reviews.',
      'Built a REST API from scratch using Spring Boot in an Agile team, collaborating via Git and documenting endpoints with Swagger.',
      'Completed intensive hands-on training across the full SDLC, covering Frontend development, QA practices, and Mainframe systems.',
      'Studied enterprise architecture patterns and legacy system workflows prior to transitioning into a specialized backend role.',
    ],
    expandedByDefault: true,
  },
  {
    id: 'tu-sofia',
    kind: 'education',
    organization: 'Technical University of Sofia',
    roleOrDegree: 'Blended Intensive Program — AI & Cybersecurity',
    period: 'Nov. 2025',
    location: 'Sofia, Bulgaria',
    logo: './logos/sofia.png',
    logoAlt: 'Technical University of Sofia logo',
    summary: 'Intensive European exchange program focused on applied artificial intelligence and security engineering.',
    highlights: [
      'Earned the Best Project Award for a multicultural BERT-based spam detection model.',
    ],
    expandedByDefault: false,
  },
  {
    id: 'bosch-ro',
    kind: 'experience',
    organization: 'Bosch Romania',
    roleOrDegree: 'Software Developer',
    period: 'Aug. 2025 – Oct. 2025',
    location: 'Cluj-Napoca, Romania',
    logo: './logos/bosch.png',
    logoAlt: 'Bosch Romania logo',
    summary: 'Data automation, internal web tooling, and operational reliability for distributed manufacturing stations.',
    highlights: [
      'Authored Python automation scripts to gather and centralize data from distributed stations, reducing processing time by 80%.',
      'Built a Python/Flask application backed by SQL to migrate legacy spreadsheet workflows into a scalable relational database.',
      'Developed an interactive data visualization dashboard providing clear chart views of migrated relational data.',
      'Implemented automated endpoint operational monitoring to track equipment health and catch failures before causing downtime.',
    ],
    expandedByDefault: true,
  },
  {
    id: 'u-porto',
    kind: 'education',
    organization: 'University of Porto',
    roleOrDegree: 'Erasmus Mobility — BSc CS / BEng Informatics & Computing Engineering',
    period: 'Feb. 2025 – Jul. 2025',
    location: 'Porto, Portugal',
    logo: './logos/porto.png',
    logoAlt: 'University of Porto logo',
    summary: 'Semester-long Erasmus+ academic exchange in computer science and informatics engineering.',
    highlights: [
      'Completed upper-division coursework across computer science, distributed systems, and software engineering.',
    ],
    expandedByDefault: false,
  },
  {
    id: 'tucn-beng',
    kind: 'education',
    organization: 'Technical University of Cluj-Napoca',
    roleOrDegree: 'BEng in Computer Science & Information Technology',
    period: 'Oct. 2022 – Jul. 2026',
    location: 'Cluj-Napoca, Romania',
    logo: './logos/utcn.png',
    logoAlt: 'Technical University of Cluj-Napoca logo',
    summary: 'Undergraduate engineering degree spanning algorithms, computer architecture, operating systems, and applied AI.',
    highlights: [
      'Bachelor thesis focused on 3D OCT retinal drusen evolution tracking with ResUNet segmentation and DINOv3 representations.',
      'Research paper based on the bachelor thesis published in IEEE Xplore (IEEE ICASC 2026, DOI: 10.1109/ICASC71360.2026.11815716).',
    ],
    expandedByDefault: false,
  },
];

export const FEATURED_WORKS: FeaturedGalleryWork[] = [
  {
    indexLabel: '01',
    projectId: 'oct-3d-drusen',
    shortTitle: '3D OCT Drusen Tracking',
    subtitle: 'Thesis · ResUNet + DINOv3',
    category: 'ML & AI',
  },
  {
    indexLabel: '02',
    projectId: 'energy-management-system',
    shortTitle: 'Energy Mgmt System',
    subtitle: 'Microservices · FastAPI + Phi-3',
    category: 'Backend & Full-Stack',
  },
  {
    indexLabel: '03',
    projectId: 'icu-los-predictor',
    shortTitle: 'ICU Length of Stay',
    subtitle: 'MIMIC-III · XGBoost + LIME',
    category: 'ML & AI',
  },
  {
    indexLabel: '04',
    projectId: 'ride-sharing-app',
    shortTitle: 'Ride Sharing Platform',
    subtitle: 'Point Quadtree · Spring + Vaadin',
    category: 'Backend & Full-Stack',
  },
  {
    indexLabel: '05',
    projectId: 'fpga-mmx-embedded',
    shortTitle: 'FPGA MMX & Embedded',
    subtitle: 'VHDL SIMD + C++ Robotics',
    category: 'Systems & Graphics',
  },
  {
    indexLabel: '06',
    projectId: 'tropical-grandprix',
    shortTitle: 'Tropical GrandPrix',
    subtitle: 'C++ · OpenGL + Blender',
    category: 'Systems & Graphics',
  },
];

const INDIVIDUAL_PROJECTS: ProjectEntry[] = [
  {
    id: 'oct-3d-drusen',
    title: '3D OCT Drusen Evolution Tracking',
    shortTitle: '3D OCT Drusen Tracking',
    category: 'ML & AI',
    context: 'BEng Thesis · Medical Computer Vision · Published in IEEE Xplore (ICASC 2026)',
    stack: ['Python', 'PyTorch', 'ResUNet', 'DINOv3', '3D Visualization'],
    summary:
      'Deep learning pipeline combining retinal layer/drusen segmentation and 3D reconstruction with a multidimensional viewer to track age-related macular degeneration (AMD) progression across longitudinal OCT scans.',
    architecture:
      'Integrates a ResUNet segmentation stage with DINOv3 feature representations and volumetric alignment feeding an interactive multidimensional OCT inspection view.',
    highlights: [
      'Couples automated segmentation with 3D volumetric reconstruction for longitudinal retinal evaluation.',
      'Provides multidimensional slice and volume inspection to monitor drusen morphology over time.',
      'Research paper published in IEEE Xplore (IEEE ICASC 2026, DOI: 10.1109/ICASC71360.2026.11815716).',
    ],
    repoUrl: 'https://github.com/razvicosma/OCT-3D-Drusen-Evolution-Tracking',
    paperUrl: 'https://doi.org/10.1109/ICASC71360.2026.11815716',
    paperLabel: 'IEEE Xplore Paper (DOI)',
    featured: true,
  },
  {
    id: 'energy-management-system',
    title: 'Energy Management System',
    shortTitle: 'Energy Management System',
    category: 'Backend & Full-Stack',
    context: 'Distributed Microservices & Local AI',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'RabbitMQ', 'WebSockets', 'Phi-3', 'Docker'],
    summary:
      'Microservices-based smart energy monitoring platform built with FastAPI, PostgreSQL, RabbitMQ, WebSockets, and Docker for real-time device telemetry, threshold alerting, and a local Phi-3 assistant.',
    architecture:
      'Decoupled FastAPI services backed by PostgreSQL communicating over RabbitMQ queues, pushing live consumption alerts via WebSockets and exposing a local Phi-3 query layer with prompt-engineered topic restrictions.',
    highlights: [
      'Asynchronous device telemetry ingestion and decoupled service orchestration through RabbitMQ with PostgreSQL persistence.',
      'Real-time WebSocket alerting paired with an integrated local Phi-3 language model assistant constrained via prompt-engineered topic restrictions.',
    ],
    repoUrl: 'https://github.com/razvicosma/Energy-Management-System',
    featured: true,
  },
  {
    id: 'icu-los-predictor',
    title: 'ICU Length of Stay Predictor',
    shortTitle: 'ICU Length of Stay',
    category: 'ML & AI',
    context: 'Clinical Tabular ML & Explainability',
    stack: ['Python', 'Jupyter Notebook', 'XGBoost', 'LIME', 'Scikit-learn'],
    summary:
      'Explainable machine learning pipeline predicting hospital ICU length of stay for tachycardia patients using clinical records from the MIMIC-III dataset.',
    architecture:
      'Data preprocessing and cohort extraction over MIMIC-III feeding gradient-boosted trees (XGBoost) with local surrogate explanations generated via LIME.',
    highlights: [
      'Models clinical stay duration on MIMIC-III tachycardia cohorts using XGBoost.',
      'Surfaces per-patient feature attributions with LIME to keep predictions interpretable.',
    ],
    repoUrl: 'https://github.com/razvicosma/ICU-Length-of-Stay-Prediction',
    featured: true,
  },
  {
    id: 'ride-sharing-app',
    title: 'Ride Sharing Platform',
    shortTitle: 'Ride Sharing Platform',
    category: 'Backend & Full-Stack',
    context: 'Spatial Indexing & Full-Stack Engineering',
    stack: ['Java', 'Spring Boot', 'Vaadin', 'Point Quadtree', 'JUnit'],
    summary:
      'Full-stack ride-sharing platform backed by custom Point Quadtree spatial indexing and driver-passenger matching algorithms.',
    architecture:
      'Spring Boot domain and matching services paired with a Vaadin web interface and an in-memory Point Quadtree spatial index verified by JUnit test suites.',
    highlights: [
      'Implemented a custom Point Quadtree spatial index for fast proximity lookup and rider-driver pairing.',
      'Covered core spatial and matching algorithms with comprehensive JUnit unit tests.',
    ],
    repoUrl: 'https://github.com/razvicosma/Ride-Sharing-App',
    featured: true,
  },
  {
    id: 'fpga-mmx-embedded',
    title: 'Hardware, FPGA MMX SIMD & Embedded Systems',
    shortTitle: 'FPGA MMX & Embedded',
    category: 'Systems & Graphics',
    context: 'Digital Hardware & Embedded Control',
    stack: ['VHDL', 'FPGA', 'SIMD / MMX', 'C++', 'Embedded Sensors'],
    summary:
      'Hardware design of an MMX SIMD execution unit mapped to an FPGA for parallel multimedia instructions, alongside processor design and autonomous embedded robotics.',
    architecture:
      'Synthesizable VHDL datapath and SIMD ALU pipelines for FPGA targets, complemented by bare-metal C++ firmware for sensor acquisition and closed-loop actuation.',
    highlights: [
      'Designed and mapped a Multimedia Extension (MMX) SIMD instruction unit onto FPGA hardware in VHDL.',
      'Spans low-level digital logic (16-bit MIPS, hardware calculator) through embedded C++ sensing and robotics.',
    ],
    repoUrl: 'https://github.com/razvicosma/Multimedia-Extension-Unit',
    secondaryLinksLabel: 'Linked Hardware & Embedded Repositories',
    secondaryLinks: [
      { label: '16-Bit MIPS', url: 'https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS' },
      { label: 'Pocket Calculator', url: 'https://github.com/razvicosma/Pocket-Calculator' },
      { label: 'Radar Detector', url: 'https://github.com/razvicosma/Radar-Detector' },
      { label: 'Line Follower Robot', url: 'https://github.com/razvicosma/Line-Follower-Robot' },
    ],
    featured: true,
  },
  {
    id: 'tropical-grandprix',
    title: 'Tropical GrandPrix Simulation',
    shortTitle: 'Tropical GrandPrix',
    category: 'Systems & Graphics',
    context: 'Real-Time 3D Graphics & Rendering',
    stack: ['C++', 'OpenGL', 'GLSL', 'Blender'],
    summary:
      'Interactive 3D racing simulation built from custom OpenGL shaders and Blender assets with dynamic lighting, weather systems, and free camera control.',
    architecture:
      'Real-time C++ rendering loop driving Blinn-Phong/dynamic lighting, directional day-night transitions, fog, rain particle passes, and exported Blender meshes.',
    highlights: [
      'Implements dynamic lighting, rain and fog atmospheric effects, and smooth day-night cycles.',
      'Includes custom Blender 3D track/vehicle modeling and interactive user-controlled camera navigation.',
    ],
    repoUrl: 'https://github.com/razvicosma/Tropical-GrandPrix-Simulation',
    featured: true,
  },
  {
    id: 'chat-server-ai',
    title: 'Chat Server App with AI Rooms',
    shortTitle: 'Chat Server · AI Rooms',
    category: 'Backend & Full-Stack',
    context: 'Real-Time Messaging & AI Rooms',
    stack: ['Client-Server Architecture', 'Real-Time Messaging', 'AI Rooms'],
    summary:
      'Multi-room chat server application enabling real-time user conversations alongside dedicated AI-assisted rooms.',
    architecture:
      'Room-oriented server handling concurrent client sessions, channel routing, and automated AI participant responses inside dedicated rooms.',
    highlights: [
      'Supports concurrent multi-room messaging with seamless switching between human and AI-assisted rooms.',
      'Routes room context cleanly to keep conversational state isolated per channel.',
    ],
  },
  {
    id: 'apartment-booking-app',
    title: 'Apartment Booking App',
    shortTitle: 'Apartment Booking App',
    category: 'Backend & Full-Stack',
    context: 'Desktop Full-Stack & Relational Data',
    stack: ['Java', 'JavaFX', 'PostgreSQL', 'SQL'],
    summary:
      'Desktop property booking platform featuring user accounts, multi-criteria search filters, reservation management, and an administrative dashboard.',
    architecture:
      'Layered JavaFX client connected to a normalized PostgreSQL database schema for listings, bookings, and user roles.',
    highlights: [
      'Supports account authentication, filtered property discovery, and end-to-end reservation workflows.',
      'Includes an administrative dashboard for managing listings and booking records.',
    ],
    repoUrl: 'https://github.com/razvicosma/Apartment-booking-app',
  },
  {
    id: 'single-cycle-mips',
    title: 'Single-Cycle 16-Bit MIPS Processor',
    shortTitle: '16-Bit MIPS Processor',
    category: 'Systems & Graphics',
    context: 'Computer Architecture · VHDL',
    stack: ['VHDL', 'Digital Logic', 'MIPS Architecture'],
    summary:
      'Ground-up hardware implementation of a single-cycle 16-bit MIPS processor architecture.',
    architecture:
      'Modular VHDL design integrating instruction memory, register file, control unit, ALU, and data memory within a single-cycle datapath.',
    highlights: [
      'Implements instruction fetch, decode, execute, memory access, and write-back stages in VHDL.',
    ],
    repoUrl: 'https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS',
  },
  {
    id: 'pocket-calculator',
    title: 'Hardware Pocket Calculator',
    shortTitle: 'Pocket Calculator (VHDL)',
    category: 'Systems & Graphics',
    context: 'Digital System Design · VHDL',
    stack: ['VHDL', 'Finite State Machines', 'Digital Logic'],
    summary:
      'Fully functional digital pocket calculator designed and verified entirely at the hardware logic level.',
    architecture:
      'Synthesizable VHDL arithmetic unit controlled by a finite-state machine handling operand input, operations, and display output.',
    highlights: [
      'Built purely at the register-transfer and combinational logic level without software emulation.',
    ],
    repoUrl: 'https://github.com/razvicosma/Pocket-Calculator',
  },
  {
    id: 'radar-detector',
    title: 'Embedded Radar Detector',
    shortTitle: 'Radar Detector',
    category: 'Systems & Graphics',
    context: 'Embedded Systems · C++',
    stack: ['C++', 'Embedded Hardware', 'Signal Acquisition'],
    summary:
      'Embedded software project interfacing directly with hardware peripherals to capture and detect radar signals.',
    architecture:
      'Low-level C++ firmware sampling sensor inputs and classifying thresholded signal events in real time.',
    highlights: [
      'Direct hardware-software integration for deterministic radar signal detection.',
    ],
    repoUrl: 'https://github.com/razvicosma/Radar-Detector',
  },
  {
    id: 'line-follower-robot',
    title: 'Autonomous Line Follower Robot',
    shortTitle: 'Line Follower Robot',
    category: 'Systems & Graphics',
    context: 'Embedded Robotics · C++',
    stack: ['C++', 'Embedded Control', 'Sensors'],
    summary:
      'Embedded control software enabling an autonomous robot to track and follow curved paths using continuous sensor feedback.',
    architecture:
      'Closed-loop C++ motor control translating optical array sensor readings into steering corrections.',
    highlights: [
      'Real-time path tracking and motor actuation driven by on-board sensor telemetry.',
    ],
    repoUrl: 'https://github.com/razvicosma/Line-Follower-Robot',
  },
  {
    id: 'polynomial-calculator',
    title: 'Polynomial Calculator',
    shortTitle: 'Polynomial Calculator',
    category: 'Backend & Full-Stack',
    context: 'Desktop Application & Automated Testing',
    stack: ['Java', 'JavaFX', 'JUnit'],
    summary:
      'Desktop mathematics application for symbolic polynomial operations including arithmetic, differentiation, and integration.',
    architecture:
      'Object-oriented polynomial model separated from a JavaFX user interface and backed by an automated JUnit test suite.',
    highlights: [
      'Supports addition, subtraction, multiplication, division, derivatives, and indefinite integrals.',
      'Validated across edge cases with automated JUnit unit tests.',
    ],
    repoUrl: 'https://github.com/razvicosma/Polynomial-calculator',
  },
  {
    id: 'public-transit-app',
    title: 'Public Transit App',
    shortTitle: 'Public Transit App',
    category: 'Backend & Full-Stack',
    context: 'Cross-Platform Mobile',
    stack: ['Dart', 'Flutter'],
    summary:
      'Cross-platform mobile application helping commuters inspect public transit schedules and plan routes.',
    architecture:
      'Reactive Flutter widget hierarchy in Dart providing schedule browsing and route mapping views.',
    highlights: [
      'Single-codebase mobile interface built in Dart and Flutter for schedule lookup and route planning.',
    ],
    repoUrl: 'https://github.com/razvicosma/Public-Transit-App',
  },
  {
    id: 'queue-management-system',
    title: 'Queue Management System',
    shortTitle: 'Queue Management System',
    category: 'Backend & Full-Stack',
    context: 'Concurrent Systems · Java',
    stack: ['Java', 'Multithreading', 'Concurrency'],
    summary:
      'Multi-threaded Java simulation built to model, dispatch, and optimize real-time customer service queues.',
    architecture:
      'Concurrent thread-pool server workers coordinated by a central scheduler logging waiting times and throughput.',
    highlights: [
      'Simulates concurrent client arrivals and multi-server dispatch strategies using Java threads.',
    ],
    repoUrl: 'https://github.com/razvicosma/Queue-Management-System',
  },
  {
    id: 'order-management-system',
    title: 'Order Management System',
    shortTitle: 'Order Management System',
    category: 'Backend & Full-Stack',
    context: 'Layered Business Logic · Java',
    stack: ['Java', 'HTML', 'SQL'],
    summary:
      'Software tool to track, update, and process customer orders, inventory, and billing across their full lifecycle.',
    architecture:
      'Modular Java business and data-access layers paired with HTML reporting/views for order processing.',
    highlights: [
      'Manages client records, inventory stock validation, and end-to-end order lifecycle updates.',
    ],
    repoUrl: 'https://github.com/razvicosma/Order-Management-System',
  },
];

export const ONLYCHUDS_PROJECTS: ProjectEntry[] = [
  {
    id: 'onlychuds-aluminium-trading-bot',
    title: 'Aluminium Trading Bot',
    shortTitle: 'Aluminium Trading Bot',
    category: 'ML & AI',
    context: 'HRT × muniQuant · Live Commodity Challenge · 1st Place',
    organization: 'OnlyChuds',
    organizationUrl: 'https://github.com/OnlyChuds',
    repoSlug: 'aluminium-trading-bot',
    event: 'HRT × muniQuant · Dec. 2026',
    challenge: 'Live Commodity Challenge',
    placement: '1st Place (Trading)',
    placementRank: 1,
    stack: ['Python', 'Online State Machine', 'Walk-Forward Backtesting', 'WebSockets'],
    metrics: [
      { value: '+9.14%', label: 'Ann. Return' },
      { value: '1.19', label: 'Full Sharpe' },
      { value: '93.8%', label: 'H2 OOS (170d) Win Rate' },
    ],
    summary:
      'Causal online aluminium trading system built on 22 years of hourly data (68,904 hourly bars and 45,937 headlines), combining structural commodity signals with exact live-vs-backtest execution parity.',
    architecture:
      'A strictly causal StrategyEngine online state machine processes streaming bars and headlines identically in WebSocket live execution and walk-forward backtesting, verified via bot.py --verify.',
    highlights: [
      'Trained and evaluated over 22 years of historical data spanning 68,904 hourly bars and 45,937 news headlines.',
      'Combines dual crash-momentum shorts, Friday production effects, 72-bar macro drift, and physical-demand drought signals inside a strictly causal StrategyEngine.',
      'Maintains 100% live-vs-backtest bar parity checked directly through bot.py --verify.',
    ],
    repoUrl: 'https://github.com/OnlyChuds/aluminium-trading-bot',
  },
  {
    id: 'onlychuds-hrt-algo-arena',
    title: 'HRT Algo Arena',
    shortTitle: 'HRT Algo Arena',
    category: 'ML & AI',
    context: 'HRT × muniQuant · Hudson River Trading Challenge · 2nd Place',
    organization: 'OnlyChuds',
    organizationUrl: 'https://github.com/OnlyChuds',
    repoSlug: 'hrt-algo-arena',
    event: 'HRT × muniQuant · Dec. 2026',
    challenge: 'Hudson River Trading Challenge',
    placement: '2nd Place (Algo Design)',
    placementRank: 2,
    stack: ['Python', 'Bayesian Inference', 'Expectation-Maximization', 'HGBR', 'BFGS'],
    metrics: [
      { value: '0.57 → 3.52', label: 'OOF Sharpe Lift' },
      { value: '10,000', label: 'Sessions' },
      { value: '5-Fold', label: 'Leak-Free CV' },
    ],
    summary:
      'Quantitative trading strategy for the Hudson River Trading challenge that reverse-engineers the synthetic market simulator and couples Bayesian inference with gradient boosting and numerical optimization.',
    architecture:
      'Structural simulator recovery feeds a Bayesian EM + HistGradientBoostingRegressor (HGBR) + BFGS ensemble evaluated across 10,000 sessions using strict 5-fold leak-free cross-validation.',
    highlights: [
      'Reverse-engineered the synthetic market simulator covering 80 companies, 5 sectors of 16, 50 canonical headline templates, 10-bar flat boxcar drift, the Garman–Klass proportional volatility law, and OU mispricing mean-reversion.',
      'Lifted out-of-fold Sharpe from 0.57 to 3.52 via a Bayesian EM + HGBR + BFGS ensemble.',
      'Validated across 10,000 sessions with 5-fold leak-free cross-validation.',
    ],
    repoUrl: 'https://github.com/OnlyChuds/hrt-algo-arena',
  },
  {
    id: 'onlychuds-agentic-social-honey-pot',
    title: 'Agentic Social Honeypot',
    shortTitle: 'Agentic Social Honeypot',
    category: 'ML & AI',
    context: 'START Hack Munich 2026 · revel8 Challenge · 3rd Place',
    organization: 'OnlyChuds',
    organizationUrl: 'https://github.com/OnlyChuds',
    repoSlug: 'agentic-social-honey-pot',
    event: 'START Hack Munich 2026',
    challenge: 'revel8 Challenge',
    placement: '3rd Place',
    placementRank: 3,
    stack: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'SQLite WAL', 'vLLM', 'Playwright'],
    metrics: [
      { value: '6 Agents', label: 'Specialized Roles' },
      { value: '6 States', label: 'Deterministic FSM' },
      { value: 'Live SSE', label: 'Decision Replay' },
    ],
    summary:
      'Multi-agent social honeypot platform coordinated by a deterministic Python state machine, paired with a real-time Target Intelligence and Campaign Monitor dashboard for live decision replay.',
    architecture:
      'Single-writer deterministic Python orchestrator (BOOT → RESEARCH → ENGAGE → WIN / DONE / ABORT) persisted in SQLite WAL, driving six specialized agents over FastAPI and vLLM with a Next.js live SSE dashboard and Playwright automation.',
    highlights: [
      'Coordinates 6 specialized agents (OSINT, Profile, Identity, Strategy, Messaging, QA Gate) across 22 channels and 10-turn live calls.',
      'Backed by 131 automated tests verifying the single-writer deterministic orchestrator and state transitions.',
      'Streams a live SSE Target Intelligence & Campaign Monitor dashboard featuring a timeline scrubber and suspicion chart.',
    ],
    repoUrl: 'https://github.com/OnlyChuds/agentic-social-honey-pot',
    demoUrl: 'https://www.youtube.com/watch?v=31mLhBaz1e4',
    demoLabel: 'Watch Demo Video',
  },
  {
    id: 'onlychuds-takt-engine',
    title: 'Takt',
    shortTitle: 'Takt',
    category: 'ML & AI',
    context: 'CSEE × OpenAI Hackathon 2026 · Lio Challenge',
    organization: 'OnlyChuds',
    organizationUrl: 'https://github.com/OnlyChuds',
    repoSlug: 'takt-engine',
    event: 'CSEE × OpenAI Hackathon 2026',
    challenge: 'Lio Challenge',
    license: 'MIT License',
    stack: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'Gemini', 'Agentic RAG'],
    metrics: [
      { value: '80k vs. 8k', label: 'Acme Pilot Audit' },
      { value: '18 Rules', label: 'Risk Detection' },
      { value: 'MIT', label: 'Open Source' },
    ],
    summary:
      'Open-source AI procurement agent suite for manufacturers that audits ERP records against signed delivery slips, shipment updates, and supplier contracts to surface discrepancies before they stall production.',
    architecture:
      'FastAPI backend combining Gemini-powered Agentic RAG and an 18-rule deterministic risk detector with multilingual reply parsing, paired with a Next.js operations UI exposing 7 live-editable plant approval policies.',
    highlights: [
      'Reconciles ERP records against signed delivery slips, shipment updates, and supplier contracts — catching an 80,000 vs. 8,000 label discrepancy in the Acme pilot.',
      'Evaluates procurement risk through 18 detection rules and supports multilingual reply parsing across en, de, zh, ko, and pl.',
      'Includes 7 live-editable plant approval policies released under the MIT License.',
    ],
    repoUrl: 'https://github.com/OnlyChuds/takt-engine',
  },
];

export const ORGANIZATIONS: OrganizationSpotlight[] = [
  {
    id: 'onlychuds',
    name: 'OnlyChuds',
    displayPrefix: 'Only',
    displayItalic: 'Chuds',
    monogram: 'OC',
    handle: 'github.com/OnlyChuds',
    url: 'https://github.com/OnlyChuds',
    founded: 'Nov. 2026',
    teamLabel: '3-Person Hackathon Team',
    bio: 'Three-person engineering team building quantitative trading systems, deterministic multi-agent platforms, and applied AI prototypes for European hackathons and live competitions.',
    scope: 'Quantitative Trading · Multi-Agent Systems · Applied AI Prototypes',
    members: [
      {
        name: 'Sebastian Duica',
        handle: '@pireu2',
        githubUrl: 'https://github.com/pireu2',
      },
      {
        name: 'Răzvan Cosma',
        handle: '@razvicosma',
        githubUrl: 'https://github.com/razvicosma',
        isSelf: true,
      },
      {
        name: 'Cosmin Tianu',
        handle: '@cosmintianu',
        githubUrl: 'https://github.com/cosmintianu',
      },
    ],
    podiums: [
      {
        rank: 1,
        placement: '1st Place (Trading)',
        event: 'HRT × muniQuant · Dec. 2026',
        challenge: 'Live Commodity Challenge',
        projectTitle: 'Aluminium Trading Bot',
        projectId: 'onlychuds-aluminium-trading-bot',
      },
      {
        rank: 2,
        placement: '2nd Place (Algo Design)',
        event: 'HRT × muniQuant · Dec. 2026',
        challenge: 'Hudson River Trading Challenge',
        projectTitle: 'HRT Algo Arena',
        projectId: 'onlychuds-hrt-algo-arena',
      },
      {
        rank: 3,
        placement: '3rd Place',
        event: 'START Hack Munich 2026',
        challenge: 'revel8 Challenge',
        projectTitle: 'Agentic Social Honeypot',
        projectId: 'onlychuds-agentic-social-honey-pot',
      },
    ],
    projectIds: [
      'onlychuds-aluminium-trading-bot',
      'onlychuds-hrt-algo-arena',
      'onlychuds-agentic-social-honey-pot',
      'onlychuds-takt-engine',
    ],
  },
];

export const PROJECTS: ProjectEntry[] = [...INDIVIDUAL_PROJECTS, ...ONLYCHUDS_PROJECTS];

export const AWARDS: AwardEntry[] = [
  {
    title: 'HRT × muniQuant — 1st Place (Trading)',
    period: 'Dec. 2026',
    context: 'Live Commodity Challenge · OnlyChuds',
    organization: 'OnlyChuds',
    projectId: 'onlychuds-aluminium-trading-bot',
    description:
      'Won 1st Place in the live commodity trading challenge with a strictly causal online aluminium StrategyEngine trained on 22 years of hourly data (+9.14% ann. return, 1.19 full Sharpe, 93.8% H2 OOS (170d) win rate).',
  },
  {
    title: 'HRT × muniQuant — 2nd Place (Algo Design)',
    period: 'Dec. 2026',
    context: 'Hudson River Trading Challenge · OnlyChuds',
    organization: 'OnlyChuds',
    projectId: 'onlychuds-hrt-algo-arena',
    description:
      'Earned 2nd Place in algorithmic design by reverse-engineering the synthetic market simulator and building a Bayesian EM + HGBR + BFGS ensemble lifting OOF Sharpe from 0.57 to 3.52 across 10,000 sessions.',
  },
  {
    title: 'START Hack Munich 2026 — 3rd Place',
    period: '2026',
    context: 'revel8 Challenge · OnlyChuds',
    organization: 'OnlyChuds',
    projectId: 'onlychuds-agentic-social-honey-pot',
    description:
      'Placed 3rd with a deterministic 6-state, 6-agent social honeypot orchestrator, 131 automated tests, and a live SSE Target Intelligence & Campaign Monitor dashboard.',
  },
  {
    title: 'TUM.ai EHL Finale',
    period: 'Oct. 2026',
    context: 'BMW Group Challenge · Munich',
    description:
      'Finalist at the TUM.ai Entrepreneurship Hackathon League for an agentic AI product requirements platform built for the BMW Group challenge.',
  },
  {
    title: 'AI & Cyber @ TU Sofia — Best Project Award',
    period: 'Nov. 2025',
    context: 'Technical University of Sofia · BIP',
    description:
      'Awarded Best Project for building a BERT-based spam detection model in a multicultural engineering team.',
  },
  {
    title: 'Innovation Labs',
    period: 'Mar. 2024',
    context: 'National Start-Up Accelerator · Romania',
    description:
      'Qualified for the national start-up accelerator from a nationwide hackathon, leading product mockups and financial analysis.',
  },
  {
    title: 'JunctionX Budapest',
    period: 'Nov. 2023',
    context: 'International 48-Hour Hackathon · Budapest',
    description:
      'Competed in an international 48-hour engineering hackathon building a rapid software prototype under tight deadlines.',
  },
  {
    title: 'Cloudflight Coding Contest',
    period: '38th & 39th Editions',
    context: 'Algorithmic Programming Competition',
    description:
      'Competed in the 38th and 39th editions solving timed algorithmic and optimization challenges.',
  },
  {
    title: 'First Tech Challenge',
    period: '2018 & 2019 Seasons',
    context: 'Competitive Robotics · National Stage',
    description:
      'Reached the national stage across two consecutive seasons in high-school competitive robotics.',
  },
];

export const VOLUNTEERING: VolunteeringEntry[] = [
  {
    organization: 'Erasmus Student Network (ESN Cluj-Napoca)',
    role: 'Volunteer',
    period: 'Sept. 2025 – Jul. 2026',
    description:
      'Supported incoming international exchange students with academic onboarding, logistics, and community events.',
  },
  {
    organization: 'NASA Space Apps Challenge Cluj-Napoca',
    role: 'Organizer & Volunteer',
    period: 'Oct. 2025',
    description:
      'Co-organized and supported participants during the local Cluj-Napoca edition of the global space and earth-science hackathon.',
  },
  {
    organization: 'EUT+ Week — TUCN',
    role: 'Event Volunteer',
    period: 'Oct. 2025',
    description:
      'Assisted with event coordination and hosting during the European University of Technology alliance week in Cluj-Napoca.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    domain: 'Languages',
    items: ['Python', 'Java', 'C / C++', 'SQL', 'VHDL', 'Dart', 'TypeScript / JavaScript', 'HTML / CSS'],
  },
  {
    domain: 'ML & Data Science',
    items: [
      'PyTorch',
      'Transformers (BERT · DINOv3)',
      'ResUNet',
      'XGBoost',
      'Scikit-learn',
      'LIME',
      'LLM Integration (Phi-3)',
      '3D Medical Imaging (OCT)',
      'Jupyter',
    ],
  },
  {
    domain: 'Backend & Cloud',
    items: [
      'Spring Boot',
      'FastAPI',
      'Flask',
      'RabbitMQ',
      'WebSockets',
      'PostgreSQL',
      'REST APIs & Swagger',
      'Vaadin',
      'JavaFX',
      'Flutter',
      'JUnit',
      'Git',
    ],
  },
  {
    domain: 'Tools, Hardware & Graphics',
    items: [
      'OpenGL',
      'Blender',
      'FPGA & Digital Logic',
      'Embedded C++',
      'Docker',
      'Linux',
      'Agile / Scrum',
      'QA & Mainframe Workflows',
    ],
  },
];

export function getIndividualProjects(): ProjectEntry[] {
  return INDIVIDUAL_PROJECTS;
}

export function getOrganizationProjects(org: OrganizationSpotlight): ProjectEntry[] {
  return org.projectIds
    .map((id) => getProjectById(id))
    .filter((project): project is ProjectEntry => project !== undefined);
}

export function getProjectById(id: string): ProjectEntry | undefined {
  return PROJECTS.find((project) => project.id === id);
}
