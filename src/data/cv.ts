import type {
  AwardEntry,
  ContactInfo,
  FeaturedGalleryWork,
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
};

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'tum-msc',
    kind: 'education',
    organization: 'Technical University of Munich',
    roleOrDegree: 'MSc in Informatics — Machine Learning & Data Analysis',
    period: 'Oct. 2026 – Present',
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
    summary: 'Backend-focused software engineering across enterprise REST services and cross-stack training.',
    highlights: [
      'Built a REST API from scratch using Spring Boot in an Agile team, collaborating via Git and documenting endpoints with Swagger.',
      'Completed intensive hands-on training across the stack, covering Frontend development, QA practices, and Mainframe systems.',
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

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'oct-3d-drusen',
    title: '3D OCT Drusen Evolution Tracking',
    shortTitle: '3D OCT Drusen Tracking',
    category: 'ML & AI',
    context: 'BEng Thesis · Medical Computer Vision',
    stack: ['Python', 'PyTorch', 'ResUNet', 'DINOv3', '3D Visualization'],
    summary:
      'Deep learning pipeline combining retinal layer/drusen segmentation and 3D reconstruction with a multidimensional viewer to track age-related macular degeneration (AMD) progression across longitudinal OCT scans.',
    architecture:
      'Integrates a ResUNet segmentation stage with DINOv3 feature representations and volumetric alignment feeding an interactive multidimensional OCT inspection view.',
    highlights: [
      'Couples automated segmentation with 3D volumetric reconstruction for longitudinal retinal evaluation.',
      'Provides multidimensional slice and volume inspection to monitor drusen morphology over time.',
    ],
    repoUrl: 'https://github.com/razvicosma/OCT-3D-Drusen-Evolution-Tracking',
    featured: true,
  },
  {
    id: 'energy-management-system',
    title: 'Energy Management System',
    shortTitle: 'Energy Management System',
    category: 'Backend & Full-Stack',
    context: 'Distributed Microservices & Local AI',
    stack: ['Python', 'FastAPI', 'RabbitMQ', 'WebSockets', 'Phi-3', 'Docker'],
    summary:
      'Microservices-based smart energy monitoring platform handling real-time device telemetry, asynchronous message brokering, threshold alerting, and local Phi-3 assistant support.',
    architecture:
      'Decoupled FastAPI services communicating over RabbitMQ queues, pushing live consumption alerts via WebSockets and exposing a Phi-3-backed query layer.',
    highlights: [
      'Asynchronous device telemetry ingestion and decoupled service orchestration through RabbitMQ.',
      'Real-time WebSocket alerting paired with an integrated Phi-3 language model assistant.',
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

export const AWARDS: AwardEntry[] = [
  {
    title: 'TUM.ai EHL Finale',
    period: '2026',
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

export function getProjectById(id: string): ProjectEntry | undefined {
  return PROJECTS.find((project) => project.id === id);
}
