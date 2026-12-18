# Portfolio & CV Technical Audit — `razvicosma.github.io`

**Subject:** Răzvan-Claudiu Cosma (`https://razvicosma.github.io`)  
**Scope:** Existing static site inspection (`index.html`, `style.css`, `logos/*`), Reference CV reconciliation, link verification, and v2.0 architecture & UI/UX upgrade plan.

---

## 1. Existing Tech Stack, File Structure & Asset Audit

### 1.1 Legacy Static Footprint
The existing production site at the repository root was a single-page static document with zero build pipeline, zero bundling, and no TypeScript or modular data layer:

| Artifact | Size / Lines | Observed Implementation |
| --- | --- | --- |
| `index.html` | 287 lines (14,837 B) | Semantic-light HTML5 document loading Google Fonts `Inter` (`400;500;600;700`), inline `<button id="theme-toggle">🌓</button>`, static sections (`#experience`, `#education`, `#projects`, `#awards`, `#volunteering`), and an inline `<script>` (lines 262–284) managing `data-theme="dark"` via `localStorage` and `prefers-color-scheme`. |
| `style.css` | 314 lines (6,579 B) | Vanilla CSS with `:root` light tokens (`#f3f4f6`, `#ffffff`, `#2563eb`) and `[data-theme="dark"]` overrides (`#111827`, `#1f2937`, `#60a5fa`). No `@media print` stylesheet, no `:focus-visible` ring rules, and no `prefers-reduced-motion` handling. |
| `logos/` | 6 files (497,734 B total) | Referenced directly via relative `logos/*.png` paths inside `.edu-logo` / `.exp-logo` (`56×56px` white `#ffffff` boxes). |

### 1.2 Logo Asset Defects & Remediation (`logos/` → `static/logos/`)
Direct binary inspection (`file` + byte measurements) revealed severe format, dimension, and transparency defects in the legacy `logos/` assets:

| File | Legacy `logos/` Inspection | Defect Found | Remediated `static/logos/` Asset |
| --- | --- | --- | --- |
| `tum.png` | `840×490`, JPEG (`JFIF 1.01`, 3-component), **61,311 B (~61 KB)** | Misnamed `.png` actually encoded as a JPEG with a **baked-in fake gray/white checkerboard background** instead of an alpha channel. | **`280×155`, 8-bit RGBA PNG, 3,078 B** — true transparent alpha channel, fake checkerboard stripped. |
| `bosch.png` | `1768×1730`, JPEG (`baseline`, 3-component), **338,385 B (~338 KB)** | Massive print-resolution JPEG misnamed `.png`, accounting for ~68% of the entire `logos/` directory payload. | **`256×250`, 8-bit RGBA PNG, 23,006 B (~23 KB)** — downsized to UI scale (~93% size reduction). |
| `ntt.png` | `1596×438`, 8-bit RGBA PNG, 14,315 B | Oversized horizontal wordmark for a 56px container. | **`280×77`, 8-bit RGBA PNG, 8,689 B** — crisp UI-sized wordmark. |
| `porto.png` | `600×600`, 8-bit colormap PNG, 6,965 B | Indexed palette PNG upscaled beyond badge dimensions. | **`280×280`, 8-bit RGBA PNG, 10,409 B** — normalized RGBA asset. |
| `sofia.png` | `962×962`, 8-bit RGBA PNG, 58,954 B | Oversized raster + dark ink/indigo emblem illegible against obsidian surfaces without backing. | **`280×280`, 8-bit RGBA PNG, 34,823 B** — paired with a light `#ECEAF4` pearl architectural badge. |
| `utcn.png` | `350×350`, 8-bit RGBA PNG, 17,808 B | Dark ink/indigo crest illegible on dark obsidian/indigo surfaces without light backing. | **`280×280`, 8-bit RGBA PNG, 24,985 B** — paired with a light `#ECEAF4` pearl architectural badge. |

### 1.3 New GitHub Pages-Compatible Build Architecture
To support a modern TypeScript + WebGL experience without breaking GitHub Pages root serving on `main` (`https://razvicosma.github.io`) or requiring repository Pages-source reconfiguration, the v2.0 stack uses:

- **Core Stack:** Vite `^6.2.0`, TypeScript `^5.7.3` (`strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `noFallthroughCasesInSwitch: true`), Three.js `^0.174.0`, and GSAP `^3.12.7` (with `ScrollTrigger`).
- **Build Configuration (`vite.config.ts`):**
  - `root: 'src'`
  - `publicDir: '../static'` (serves cleaned `static/logos/*` directly to root `logos/*` on build)
  - `base: './'`
  - `build.outDir: '..'`, `emptyOutDir: false`, `assetsDir: 'assets'`
  - Rollup `manualChunks` separating `vendor-three` (`['three']`) and `vendor-gsap` (`['gsap']`) for deterministic caching.
- **Deployment Result:** `npm run build` type-checks via `tsc --noEmit`, cleans stale `assets/`, and outputs production `index.html`, `assets/`, and `logos/` directly to the repository root so GitHub Pages serves the compiled bundle seamlessly.

---

## 2. Unified, Verified Content Inventory (Existing Site vs. Reference CV)

All entries below reconcile the legacy `index.html`, the Reference CV, and live GitHub repository verification. Every item is tagged with its provenance: **`Existing Site`**, **`Merged from Reference CV`**, or **`Reconciled`**.

### 2.1 Identity, Contact & Links

| Item | Value | Status | Visibility / Notes |
| --- | --- | --- | --- |
| Full Name | `Răzvan-Claudiu Cosma` | `Existing Site` | Preserves native Romanian diacritic `ă` (`U+0103`). |
| Email | `razvicosma@icloud.com` | `Existing Site` | Public screen + print resume. |
| GitHub | `https://github.com/razvicosma` | `Existing Site` | Verified HTTP 200. |
| Portfolio URL | `https://razvicosma.github.io` | `Existing Site` | Verified HTTP 200. |
| LinkedIn | `https://linkedin.com/in/razvicosma` | `Merged from Reference CV` | Verified HTTP 200; absent from legacy `index.html`. |
| Phone Number | `+40 724 966 977` | `Reconciled` | Preserves public privacy preference: **omitted from public screen UI**, rendered **only in `@media print`** via `phonePrintOnly`. |

### 2.2 Education (4 Entries)

| Institution | Degree / Program | Period | Status | Notes |
| --- | --- | --- | --- | --- |
| Technical University of Munich (TUM) | MSc in Informatics — Machine Learning and Data Analysis | `Oct. 2026 – Present` | `Existing Site` | Uses cleaned transparent `tum.png`. |
| Technical University of Cluj-Napoca (UTCN) | BEng in Computer Science | `Oct. 2022 – Jul. 2026` | `Existing Site` | Requires `#ECEAF4` pearl badge for dark crest legibility. |
| University of Porto | Erasmus Mobility — BSc in CS / BEng Informatics and Computing Engineering | `Feb. 2025 – Jul. 2025` | `Existing Site` | Normalized `porto.png`. |
| Technical University of Sofia | Blended Intensive Program in AI & Cybersecurity | `Nov. 2025` | `Existing Site` | Preserved BIP detail; requires `#ECEAF4` pearl badge for `sofia.png`. |

### 2.3 Experience (2 Entries)

| Organization | Role | Period | Status | Notes |
| --- | --- | --- | --- | --- |
| NTT DATA Romania | Software Developer | `Dec. 2025 – Jun. 2026` | `Existing Site` | Spring Boot REST API (Swagger, Agile), full-stack/QA/Mainframe training, enterprise backend transition. |
| Bosch Romania | Software Developer | `Aug. 2025 – Oct. 2025` | `Existing Site` | Python data-collection automation (-80% processing time), Flask + SQL migration app, automated endpoint health monitoring. |

### 2.4 Projects (16 Total: 15 Existing + 1 Merged from Reference CV)

| # | Project | Status | Provenance & Enriched Technical Details |
| --- | --- | --- | --- |
| 1 | **OCT 3D Drusen Tracking (Thesis)** | `Reconciled` | **Existing repo** enriched from Reference CV: ResUNet with perceptual loss for image reconstruction, fine-tuned DINOv3 Vision Transformer for RPE segmentation, and volumetric 3D drusen evolution tracking for AMD analysis. |
| 2 | **Energy Management System** | `Reconciled` | **Existing repo** enriched from Reference CV + GitHub README: FastAPI microservices, RabbitMQ async messaging, WebSockets alerts, PostgreSQL, AWS, CI/CD, local Phi-3 via Ollama, Traefik routing, monitoring, and device simulator. |
| 3 | **ICU Stay Predictor** | `Reconciled` | **Existing repo** enriched from Reference CV: MIMIC-III dataset filtered specifically for **ICD9 `4270` tachycardia** cohorts; XGBoost regression/classification paired with LIME explainability. |
| 4 | **Ride Sharing App** | `Reconciled` | **Existing repo** enriched from Reference CV: Spring Boot full-stack matching engine using **Point Quadtree** spatial indexing, Google Maps integration, and JUnit validation. |
| 5 | **Chat Server App with AI Rooms** | `Merged from Reference CV` | **Added from Reference CV** (absent from legacy `index.html`). **No public GitHub repository URL exists** on `github.com/razvicosma` — rendered as a local/private repository without inventing a link. |
| 6 | **Tropical GrandPrix** | `Existing Site` | C++ / OpenGL / Blender 3D racing simulation with dynamic lighting, rain, fog, day-night cycle, and interactive camera. |
| 7 | **Polynomial Calculator** | `Existing Site` | Java / JavaFX / JUnit desktop symbolic operations (derivatives, integrals) with automated test suite. |
| 8 | **Apartment Booking App** | `Existing Site` | Java / JavaFX / PostgreSQL desktop reservation platform with user accounts, filters, and admin dashboard. |
| 9 | **Multimedia Extension Unit** | `Existing Site` | VHDL hardware design of an MMX unit mapped to FPGA for SIMD multimedia execution. |
| 10 | **16-Bit MIPS Processor** | `Existing Site` | VHDL ground-up single-cycle 16-bit MIPS processor architecture. |
| 11 | **Pocket Calculator** | `Existing Site` | VHDL pocket calculator implemented at hardware logic level. |
| 12 | **Radar Detector** | `Existing Site` | C++ embedded software interfacing with hardware to detect radar signals. |
| 13 | **Line Follower Robot** | `Existing Site` | C++ embedded autonomous line-tracking control logic from sensor feedback. |
| 14 | **Public Transit App** | `Existing Site` | Dart / Flutter cross-platform mobile transit schedule and route mapping app. |
| 15 | **Queue Management System** | `Existing Site` | Multi-threaded Java simulation for real-time customer queue optimization. |
| 16 | **Order Management System** | `Existing Site` | HTML / Java order lifecycle tracking and processing tool. |

### 2.5 Awards & Competitions (6 Entries)

| Award / Competition | Period | Status | Notes |
| --- | --- | --- | --- |
| **TUM.ai EHL Finale (BMW Group)** | `2026` | `Merged from Reference CV` | Newly added flagship AI competition milestone; absent from legacy `index.html`. |
| Best Project Award (TU Sofia AI & Cyber) | `Nov. 2025` | `Existing Site` | Multicultural team winning spam detection model. |
| Innovation Labs | `Mar. 2024` | `Existing Site` | Qualified for national start-up accelerator; handled mockups and financial analysis. |
| JunctionX Budapest | `Nov. 2023` | `Existing Site` | International 48-hour hackathon competitor. |
| Cloudflight Coding Contest | `38th & 39th editions` | `Existing Site` | Algorithmic programming competition. |
| First Tech Challenge | `2018 & 2019` | `Existing Site` | National-stage competitive robotics. |

### 2.6 Volunteering (3 Entries)

| Organization | Role / Context | Period | Status | Notes |
| --- | --- | --- | --- | --- |
| **Erasmus Student Network (ESN Cluj-Napoca)** | Volunteer | `Sept. 2025 – Jul. 2026` | `Reconciled` | Updated from `Sep. 2025 – Present` in legacy `index.html` to `Sept. 2025 – Jul. 2026` per Reference CV, aligning with the Oct. 2026 move to Munich for TUM MSc. |
| NASA Space Apps | Organizer & Volunteer (Cluj-Napoca) | `Oct. 2025` | `Existing Site` | Local Cluj-Napoca challenge. |
| EUT+ Week | Event Volunteer (TUCN) | `Oct. 2025` | `Existing Site` | Technical University of Cluj-Napoca. |

### 2.7 Technical Skills Matrix (4 Domains)

- **Status:** `Merged from Reference CV` (the legacy `index.html` had no Technical Skills section at all).
- **Structure (`SkillGroup[]`):** Organized into 4 distinct technical domains covering AI & Machine Learning, Backend & Distributed Systems, Frontend & Mobile, and Systems, Hardware & DevOps/Cloud tooling — explicitly eliminating generic percentage/skill bars in favor of scannable domain-grouped competencies.

### 2.8 Link Verification Table (18 Verified HTTP 200 URLs & Flagged Gaps)

| # | Target Resource | URL | Verification Status |
| --- | --- | --- | --- |
| 1 | GitHub Profile | `https://github.com/razvicosma` | **Verified HTTP 200** |
| 2 | GitHub Pages Root | `https://razvicosma.github.io` | **Verified HTTP 200** |
| 3 | LinkedIn Profile | `https://linkedin.com/in/razvicosma` | **Verified HTTP 200** |
| 4 | OCT 3D Drusen Tracking | `https://github.com/razvicosma/OCT-3D-Drusen-Evolution-Tracking` | **Verified HTTP 200** |
| 5 | Energy Management System | `https://github.com/razvicosma/Energy-Management-System` | **Verified HTTP 200** |
| 6 | ICU Stay Predictor | `https://github.com/razvicosma/ICU-Length-of-Stay-Prediction` | **Verified HTTP 200** |
| 7 | Ride Sharing App | `https://github.com/razvicosma/Ride-Sharing-App` | **Verified HTTP 200** |
| 8 | Tropical GrandPrix | `https://github.com/razvicosma/Tropical-GrandPrix-Simulation` | **Verified HTTP 200** |
| 9 | Polynomial Calculator | `https://github.com/razvicosma/Polynomial-calculator` | **Verified HTTP 200** |
| 10 | Apartment Booking App | `https://github.com/razvicosma/Apartment-booking-app` | **Verified HTTP 200** |
| 11 | Multimedia Extension Unit | `https://github.com/razvicosma/Multimedia-Extension-Unit` | **Verified HTTP 200** |
| 12 | 16-Bit MIPS Processor | `https://github.com/razvicosma/Single-Cycle-16-Bit-MIPS` | **Verified HTTP 200** |
| 13 | Pocket Calculator | `https://github.com/razvicosma/Pocket-Calculator` | **Verified HTTP 200** |
| 14 | Radar Detector | `https://github.com/razvicosma/Radar-Detector` | **Verified HTTP 200** |
| 15 | Line Follower Robot | `https://github.com/razvicosma/Line-Follower-Robot` | **Verified HTTP 200** |
| 16 | Public Transit App | `https://github.com/razvicosma/Public-Transit-App` | **Verified HTTP 200** |
| 17 | Queue Management System | `https://github.com/razvicosma/Queue-Management-System` | **Verified HTTP 200** |
| 18 | Order Management System | `https://github.com/razvicosma/Order-Management-System` | **Verified HTTP 200** |

**Explicitly Flagged Missing / Unlinked Items (Do Not Invent URLs):**
1. **`Chat Server App with AI Rooms`:** **No public GitHub repository URL** exists on `github.com/razvicosma`. Must be surfaced explicitly as a local/private repository (`repoUrl?: string` omitted) until a public URL is provided.
2. **Live Demo / Deployment URLs:** **None of the 15 public repositories** specify a `homepage` deployment URL in their GitHub metadata; no demo links should be fabricated.

---

## 3. Brutally Honest UI/UX Critique & Upgrade Plan

### 3.1 Critique of the Legacy Site (`index.html` & `style.css`)
1. **Generic Template Aesthetics:** Default `#f3f4f6` light-gray canvas, `#ffffff` 12px-radius cards, `#e5e7eb` hairline borders, and `#2563eb` system blue (`#111827` / `#1f2937` / `#60a5fa` in dark mode) read like an unstyled Tailwind/Bootstrap starter rather than an MSc ML & Systems engineer's flagship portfolio.
2. **Amateur Controls & Missing Accessibility:**
   - Top-right dark-mode toggle uses a raw emoji (`🌓`) inside a `2.5rem` (`40×40px` — below `44×44px` touch target minimum) circle.
   - Zero `:focus-visible` outlines anywhere in `style.css`, zero skip-navigation landmarks, and `target="_blank"` anchors omit `rel="noopener noreferrer"`.
   - Zero `prefers-reduced-motion` support on hover transforms and transitions.
3. **Flat Typographic Hierarchy:** Everything uses a single `Inter` weight ramp (`h1` at `2.5rem`, `h2` at `1.5rem` with a generic CSS `::after` divider line). Dates lack `font-variant-numeric: tabular-nums`, and inline `style="margin-bottom: 0.5rem;"` overrides litter the awards and volunteering lists.
4. **Undifferentiated 15-Card Project Wall:** All 15 projects sit in an identical `repeat(auto-fill, minmax(300px, 1fr))` grid with single-token `.tech-stack` pills (`Python`, `VHDL`, `C++`, `Java`). A ResUNet + DINOv3 3D medical imaging thesis receives the exact same visual priority and metadata density as a first-year Java Swing/HTML coursework exercise, with zero category filtering or architectural depth.
5. **Critical Content Omissions:** No Technical Skills Matrix, no LinkedIn link, no `TUM.ai EHL Finale (2026 — BMW Group)`, no `Chat Server App with AI Rooms`, and stale `Sep. 2025 – Present` ESN dates.
6. **Asset & Surface Defects:** Shipping a 338 KB JPEG misnamed `bosch.png` and a 61 KB fake-checkerboard JPEG misnamed `tum.png` inside `#ffffff` 56px boxes creates visible visual artifacts and unnecessary payload bloat.
7. **Zero Storytelling & Zero Print Support:** No interactive 3D/visual craft demonstrating graphics/ML engineering, and printing the page dumps web card shadows and dark-theme tokens with no `@media print` resume layout.

### 3.2 v2.0 Upgrade Plan

1. **Art Direction — Obsidian, Midnight Indigo & Smoked Violet:**
   - Replace generic grays/blues with a calibrated nocturnal palette: `#07070D` void obsidian, `#0E0F1F` midnight indigo, `#18142C` velvet plum, `#ECEAF4` cool mist pearl, `#9D9AB5` silver lavender, `#6E56CF` smoked amethyst, `#9B87F5` electric iris, and `#C4B5FD` soft violet glow — maintaining WCAG AA (`>= 4.5:1`) contrast across all text/surface pairs.
   - Pair editorial display typography with `tabular-nums` metadata and crisp `>= 44×44px` interactive hit targets with visible `:focus-visible` rings.
2. **8-Scene WebGL Scroll Narrative (`src/webgl/types.ts` & `src/data/types.ts`):**
   - Build a progressive Three.js + GSAP `ScrollTrigger` stage spanning 8 choreographed chapters (`SceneConfig[]`) driven by procedural studio textures (`brushedNormal`, `brushedRoughness`, `circuitBump`, `octSlice`, `particle`, and `panelTextures`).
   - Showcase featured works (`FeaturedGalleryWork[]`) via interactive 3D gallery panels (`InteractiveGalleryAssembly`) with pointer parallax, keyboard/accessibility fallback, and strict `prefers-reduced-motion` compliance (pausing/simplifying motion while preserving full content access).
3. **Calm, Scannable Recruiter CV View:**
   - **Timeline (`Experience` & `Education`):** Expandable/structured cards using cleaned `static/logos/*` assets inside `#ECEAF4` pearl architectural badges so dark crests (`utcn.png`, `sofia.png`) remain sharp on `#07070D`/`#0E0F1F` surfaces.
   - **Filterable 16-Project Archive:** Category filtering across `ML & AI`, `Backend & Full-Stack`, and `Systems & Graphics`, multi-chip stacks, architectural summaries, verified repo links (plus honest local/private badge for `Chat Server App with AI Rooms`), and secondary repo links where applicable.
   - **4-Domain Skills Matrix, 6 Awards & 3 Volunteering Entries:** Complete reconciled dataset from Reference CV + existing site with zero fake skill bars or emoji chrome.
4. **Dedicated 2-Page `@media print` Resume:**
   - Dedicated print stylesheet stripping the WebGL canvas, interactive chrome, and dark backgrounds into a crisp monochrome 2-page A4/Letter CV layout, and selectively revealing `phonePrintOnly` (`+40 724 966 977`) exclusively in print output.
