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
  orcidUrl: 'https://orcid.org/0009-0001-5220-7404',
  huggingFaceUrl: 'https://huggingface.co/razvi18',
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
      'Authored Python automation scripts to gather and centralize data from distributed stations, reducing processing time by 80% compared with the previous workflow.',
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
      'Bachelor thesis focused on 3D OCT retinal drusen evolution tracking with ResUNet reconstruction and DINOv3 segmentation.',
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
      'Deep learning pipeline combining 3D reconstruction and retinal layer segmentation with a multidimensional viewer to compare retinal OCT scans from different visits, for example in age-related macular degeneration (AMD).',
    architecture:
      'A ResUNet reconstructs dense volumes from sparse slices and a fine-tuned DINOv3 model segments the retinal layers, feeding an interactive multidimensional OCT inspection view.',
    highlights: [
      'Stacks dated scans into a 4D volume, so you can step between visits in one viewer.',
      'Lets a clinician inspect drusen visually, slice by slice or in 3D. It does not measure drusen volume automatically.',
      'First-author paper “Sparse Is All You Need” published in IEEE Xplore (IEEE ICASC 2026, DOI: 10.1109/ICASC71360.2026.11815716).',
    ],
    repoUrl: 'https://github.com/razvicosma/OCT-3D-Drusen-Evolution-Tracking',
    paperUrl: 'https://doi.org/10.1109/ICASC71360.2026.11815716',
    paperLabel: 'IEEE Xplore Paper (DOI)',
    secondaryLinksLabel: 'Model weights and live demo',
    secondaryLinks: [
      { label: 'Try the demo on Hugging Face', url: 'https://huggingface.co/spaces/razvi18/OCT-3D' },
      { label: 'Reconstruction model weights', url: 'https://huggingface.co/razvi18/OCT-Volume-Reconstruction' },
      { label: 'Segmentation model weights', url: 'https://huggingface.co/razvi18/OCT-Layer-Segmentation' },
    ],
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
      'Microservices platform that monitors simulated smart-meter readings, built with FastAPI, PostgreSQL, RabbitMQ, WebSockets, and Docker with real-time threshold alerts and a local Phi-3 assistant.',
    architecture:
      'FastAPI services exchange messages over RabbitMQ and store data in PostgreSQL. Alerts reach the browser over WebSockets, and a local Phi-3 model answers questions limited to the app’s topics.',
    highlights: [
      'Devices send readings through RabbitMQ, so services run independently, and PostgreSQL stores the results.',
      'Users get an alert as soon as a device exceeds its limit.',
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
      'Shows how LIME explains an individual prediction, using one test patient as the example.',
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
    stack: ['Java', 'Spring Boot', 'Vaadin', 'Point Quadtree'],
    summary:
      'Full-stack ride-sharing platform with driver-passenger matching. It also includes a custom Point Quadtree, a separate module that the matcher does not use.',
    architecture:
      'Spring Boot domain and matching services paired with a Vaadin web interface, alongside a standalone Point Quadtree spatial index module.',
    highlights: [
      'Implements a standalone Point Quadtree for spatial lookup. The matching service does not use it.',
      'Matches drivers and passengers, with results sortable by better, cheaper or closer.',
    ],
    repoUrl: 'https://github.com/razvicosma/Ride-Sharing-App',
    featured: true,
  },
  {
    id: 'fpga-mmx-embedded',
    title: 'MMX SIMD Unit in VHDL (FPGA)',
    shortTitle: 'FPGA MMX & Embedded',
    category: 'Systems & Graphics',
    context: 'Digital Hardware & Embedded Control',
    stack: ['VHDL', 'FPGA', 'SIMD / MMX', 'C++', 'Embedded Sensors'],
    summary:
      'Hardware design of an MMX SIMD execution unit mapped to an FPGA for parallel multimedia instructions, alongside processor design and autonomous embedded robotics.',
    architecture:
      'The SIMD unit is written in VHDL for an FPGA. Separate Arduino projects in C++ read sensors and drive motors.',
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
      'Interactive 3D racetrack scene built from custom OpenGL shaders and Blender assets, with dynamic lighting, weather effects, and free camera control.',
    architecture:
      'Real-time C++ rendering loop driving Phong dynamic lighting, adjustable day and night lighting, fog, rain particle passes, and exported Blender meshes.',
    highlights: [
      'Implements dynamic lighting, rain and fog atmospheric effects, and user-controlled day and night lighting.',
      'Loads a track scene assembled in Blender, with a camera the user controls.',
    ],
    repoUrl: 'https://github.com/razvicosma/Tropical-GrandPrix-Simulation',
    featured: true,
  },
  {
    id: 'chat-server-ai',
    title: 'Chat Server with AI Rooms',
    shortTitle: 'Chat Server · AI Rooms',
    category: 'Backend & Full-Stack',
    context: 'Team Project · Distributed Systems, University of Porto',
    stack: ['Java', 'TLS Sockets', 'Virtual Threads', 'Ollama', 'Llama 3'],
    summary:
      'Multi-room chat server and terminal client in Java. In AI rooms, a Llama 3 model running locally reads the users’ messages and replies to everyone.',
    architecture:
      'The server gives each client its own virtual thread and protects shared rooms with explicit locks. Clients connect over TLS.',
    highlights: [
      'If the connection drops, the client logs back in with a short-lived token and rejoins its room.',
      'AI replies run in their own thread, so a slow answer does not block the room.',
    ],
    repoUrl: 'https://github.com/razvicosma/Chat-Server-AI-Rooms',
  },
  {
    id: 'food-ordering-system',
    title: 'Food Ordering System',
    shortTitle: 'Food Ordering System',
    category: 'Backend & Full-Stack',
    context: 'Team Project · Microservices',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'JWT', 'Docker'],
    summary:
      'Food ordering backend in Spring Boot, split into menu, order and user services behind an API gateway that checks logins.',
    architecture:
      'Each service has its own PostgreSQL database. The gateway validates JWTs, and the system runs with Docker Compose.',
    highlights: [
      'The order service checks restaurants and dishes with the menu service over HTTP.',
    ],
    repoUrl: 'https://github.com/Stupu-Eduard/Food-Ordering-System',
  },
  {
    id: 'backgammon-prolog',
    title: 'Backgammon in Prolog',
    shortTitle: 'Backgammon in Prolog',
    category: 'ML & AI',
    context: 'Team Project · Logic Programming',
    stack: ['Prolog', 'Python', 'Pygame'],
    summary:
      'Backgammon against a computer opponent. The rules and the opponent are written in Prolog, and the board is drawn with Pygame.',
    architecture:
      'A Python bridge passes each move to SWI-Prolog, which checks it, updates the board and chooses the reply.',
    highlights: [
      'The opponent scores every legal move, for example for exposed checkers and progress towards home, and plays the best one.',
    ],
    repoUrl: 'https://github.com/Francesinhas/backgammon-in-prolog',
  },
  {
    id: 'ml-models-behaviour',
    title: 'Machine Learning Models: Behaviour and Analysis',
    shortTitle: 'ML Models Analysis',
    category: 'ML & AI',
    context: 'Two-Person Project · Machine Learning',
    stack: ['Python', 'Jupyter Notebook', 'Scikit-learn'],
    summary:
      'Notebook that builds an artificial dataset to suit each of seven classifiers, from logistic regression to decision trees and SVMs, and explains why it fits.',
    architecture:
      'Tests each classifier with cross-validation on its own dataset, then studies noise, tree pruning, bias and variance, and tree ensembles.',
    highlights: [
      'Compares bagging, random forests and boosting on the same data.',
    ],
    repoUrl: 'https://github.com/cosmintianu/ml-models-behaviour-analysis',
  },
  {
    id: 'network-design',
    title: 'Computer Network Design',
    shortTitle: 'Computer Network Design',
    category: 'Systems & Graphics',
    context: 'Team Project · Computer Networks',
    stack: ['Cisco Packet Tracer', 'VLANs', 'Network Planning'],
    summary:
      'Complete network plan for a two-floor office building with 928 workstations: cabling, fibre links, VLANs, addressing and equipment.',
    architecture:
      'Departments and traffic types are separated into VLANs, and device management is reachable only from its own VLAN.',
    highlights: [
      'Includes floor plans, a Packet Tracer simulation and full written documentation.',
    ],
    repoUrl: 'https://github.com/l7aur/Network-Design-Project',
  },
  {
    id: 'apartment-booking-app',
    title: 'Apartment Booking App',
    shortTitle: 'Apartment Booking App',
    category: 'Backend & Full-Stack',
    context: 'Desktop Full-Stack & Relational Data',
    stack: ['Java', 'JavaFX', 'PostgreSQL', 'SQL'],
    summary:
      'Desktop property booking platform featuring user accounts, multi-criteria search filters, reservation management, and an admin page for users.',
    architecture:
      'Layered JavaFX client connected to a normalized PostgreSQL database schema for listings, bookings, and user roles.',
    highlights: [
      'Supports account authentication, filtered property discovery, and end-to-end reservation workflows.',
      'Includes an admin page for viewing and removing users.',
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
      'VHDL implementation of a single-cycle 16-bit MIPS processor architecture.',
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
      'Digital pocket calculator for an FPGA, built in Logisim-evolution and exported to VHDL.',
    architecture:
      'Synthesizable VHDL arithmetic unit controlled by a finite-state machine handling operand input, operations, and display output.',
    highlights: [
      'The control unit, ALU, multiplier and divider are separate hardware blocks.',
    ],
    repoUrl: 'https://github.com/razvicosma/Pocket-Calculator',
  },
  {
    id: 'radar-detector',
    title: 'Radar-Style Object Detector',
    shortTitle: 'Radar Detector',
    category: 'Systems & Graphics',
    context: 'Embedded Systems · C++',
    stack: ['C++', 'Arduino', 'Distance Sensing'],
    summary:
      'Arduino object scanner that sweeps a distance sensor on a servo and draws a radar-style display on an OLED screen.',
    architecture:
      'Arduino C++ firmware driving the servo, trigger/echo distance sensor, OLED display and buzzer.',
    highlights: [
      'Displays and signals objects detected within 40 cm.',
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
      'Each operation has a JUnit test.',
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
      'Flutter prototype for managing a public transport card: scan it over NFC, view its profile and load a subscription.',
    architecture:
      'Flutter screens for NFC scanning, card profile and subscriptions, backed by a mocked API.',
    highlights: [
      'Single-codebase mobile interface built in Dart and Flutter with NFC card scanning.',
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
      'Multi-threaded Java simulation of customers waiting in queues at several servers.',
    architecture:
      'One thread per server, with a scheduler that assigns each arriving client to a queue.',
    highlights: [
      'Simulates client arrivals and lets you choose how clients are assigned to servers.',
      'Logs the queues, the average waiting and service time, and the peak hour.',
    ],
    repoUrl: 'https://github.com/razvicosma/Queue-Management-System',
  },
  {
    id: 'order-management-system',
    title: 'Order Management System',
    shortTitle: 'Order Management System',
    category: 'Backend & Full-Stack',
    context: 'Layered Business Logic · Java',
    stack: ['Java', 'JavaFX', 'PostgreSQL'],
    summary:
      'Software tool to track, update, and process customer orders, inventory, and billing across their full lifecycle.',
    architecture:
      'Layered Java application with a JavaFX interface and a reflection-based data-access layer over PostgreSQL.',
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
      { value: '+9.14%', label: 'Backtest Ann. Return' },
      { value: '1.19', label: 'Backtest Sharpe' },
      { value: '82.2%', label: 'Rolling OOS Win Rate' },
    ],
    summary:
      'Rule-based trading bot for a synthetic aluminium market, built on 22 years of hourly data (68,904 hourly bars and 45,937 headlines). It reacts to price falls and news, and uses only information available at the time of each decision.',
    architecture:
      'The live StrategyEngine updates its state with each new price bar and headline, received over WebSocket. The backtest is a separate vectorized implementation, used to check the live engine.',
    highlights: [
      'Developed and evaluated on 22 years of synthetic data spanning 68,904 hourly bars and 45,937 news headlines.',
      'Uses four rules: go short after sharp price falls, trade Fridays based on production news, go long for 72 bars after positive macro news, and go short after 48 bars without positive demand news.',
      'Checks the live StrategyEngine against the separate vectorized backtest on the last 3,000 bars (bot.py --verify).',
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
      'The team first inferred how the simulator generates prices, then combined three models: a parametric model using Bayesian EM, one tuned directly for Sharpe with BFGS, and gradient boosting (HGBR).',
    highlights: [
      'Reverse-engineered the synthetic market simulator from its data: 80 companies in 5 sectors, 50 headline templates, a steady price drift for about 10 bars after each headline, and prices that revert toward fair value.',
      'Most of the gain came from modelling the headlines (Sharpe 0.57 to 3.04). Sector filtering, Bayesian EM and mean reversion added most of the rest.',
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
      'One Python controller moves each run through fixed stages (BOOT → RESEARCH → ENGAGE → WIN / DONE / ABORT) and saves every step in SQLite. Six agents propose content through FastAPI and vLLM, and a Next.js dashboard shows each decision live.',
    highlights: [
      'Coordinates 6 specialized agents (OSINT, Profile, Identity, Strategy, Messaging, QA Gate) across 22 channels and 10-turn live calls.',
      'Backed by 131 automated tests, including orchestrator, QA and end-to-end tests.',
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
      { value: '7 Policies', label: 'Editable in the UI' },
    ],
    summary:
      'Hackathon project: AI procurement agents for manufacturers that check ERP records against signed delivery slips, shipment updates, and supplier contracts to surface discrepancies before they stall production.',
    architecture:
      'FastAPI backend combining Gemini-powered Agentic RAG and an 18-rule deterministic risk detector with multilingual reply parsing, paired with a Next.js operations UI exposing 7 live-editable plant approval policies.',
    highlights: [
      'Reconciles ERP records against signed delivery slips, shipment updates, and supplier contracts. In the fictional Acme pilot, it caught 80,000 labels booked instead of 8,000.',
      'Evaluates procurement risk through 18 detection rules and supports multilingual reply parsing across en, de, zh, ko, and pl.',
      'Includes 7 plant approval policies that can be edited while the app runs.',
    ],
    repoUrl: 'https://github.com/OnlyChuds/takt-engine',
    demoUrl: 'https://github.com/OnlyChuds/takt-engine#video-demo',
    demoLabel: 'Watch Demo Video',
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
    bio: 'A three-person hackathon team that builds trading bots, multi-agent systems and AI prototypes.',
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
      'Won 1st place with a causal, rule-based trading bot for a synthetic aluminium market, developed on 22 years of hourly data. A related variant of the strategy backtested at +9.14% a year with a Sharpe ratio of 1.19.',
  },
  {
    title: 'HRT × muniQuant — 2nd Place (Algo Design)',
    period: 'Dec. 2026',
    context: 'Hudson River Trading Challenge · OnlyChuds',
    organization: 'OnlyChuds',
    projectId: 'onlychuds-hrt-algo-arena',
    description:
      'Earned 2nd Place in algorithmic design by reverse-engineering the synthetic market simulator and modelling it, which raised cross-validated Sharpe from 0.57 to 3.52 on 10,000 synthetic sessions.',
  },
  {
    title: 'START Hack Munich 2026 — 3rd Place',
    period: 'Nov. 2026',
    context: 'revel8 Challenge · OnlyChuds',
    organization: 'OnlyChuds',
    projectId: 'onlychuds-agentic-social-honey-pot',
    description:
      'Placed 3rd in the revel8 challenge with a simulator of social-engineering attacks: six AI agents coordinated by a deterministic state machine, with 131 automated tests and a live dashboard.',
  },
  {
    title: 'TUM.ai EHL Finale',
    period: 'Oct. 2026',
    context: 'BMW Group Challenge · Munich',
    description:
      'Took part in the finale of the European Hackathon League (EHL), founded by TUM.ai, with an agentic AI product requirements platform for the BMW Group challenge.',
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
      'AWS (ECR, EC2)',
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
