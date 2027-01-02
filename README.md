# Bhargav Tanguturi — Developer Portfolio

Personal portfolio for **Bhargav Tanguturi** (`@bhargavtanguturi`), B.Tech CSE (Cloud Computing) student at **SRM University-AP**, **AWS Certified Solutions Architect – Associate**, and **HackWithHyderabad National Finalist** — engineering scalable solutions across Cloud, DevOps, Agentic AI, Orca orchestration, and Full-Stack Development.

- **Live Deployment:** [bhargav-portfolio-nine-theta.vercel.app](https://bhargav-portfolio-nine-theta.vercel.app)
- **GitHub:** [github.com/bhargavv2](https://github.com/bhargavv2)
- **LinkedIn:** [linkedin.com/in/bhargav-tanguturi-5b36b6240](https://www.linkedin.com/in/bhargav-tanguturi-5b36b6240)

---

## Overview & Design System

Built around a flat, minimal dark monochrome (`#030304`) visual system engineered for clean typography, fast navigation, and zero unnecessary visual noise:

- **2D Minimal UI:** Uses CSS `1px` borders, radial ambient glow, `32px` grid backdrop, and pointer-tracked flat 2D spotlight highlights (`--mx` / `--my` / `--spot-opacity` via refs with zero React re-renders on mouse move).
- **Performance & Accessibility:** Route-level code splitting via `React.lazy` & `Suspense`, lazy-loaded images with `decoding="async"`, subtle background canvas that pauses when tab is hidden (`AmbientCanvas`), and `<MotionConfig reducedMotion="user">` respecting OS motion preferences.
- **Interactive Inspection:** Full-resolution certificate & dashboard modal lightbox (`ImageLightbox`) supporting `Escape` close and keyboard/screen-reader accessibility.
- **SPA Routing:** Configured with [vercel.json](vercel.json) rewrites so direct visits to nested routes like `/projects` and `/projects/costpilot` resolve cleanly on Vercel.

---

## Dashboard Previews

| CostPilot — Live Cost Overview | CostPilot — AWS Improvement AI Chatbot |
|---|---|
| ![CostPilot Overview](public/dashboards/costpilot-overview.png) | ![CostPilot AI Chatbot](public/dashboards/costpilot-chatbot.png) |

| KubeHeal AI — SRE Command Center | Emotion-Aware Learning Assistant |
|---|---|
| ![KubeHeal AI Dashboard](public/dashboards/kubeheal-dashboard.png) | ![Emotion-Aware Analytics](public/dashboards/emotion-3.png) |

| BathSafe — Live Safety & Sensor Dashboard | CostPilot — 9-Layer Production Architecture |
|---|---|
| ![BathSafe Dashboard](public/dashboards/bathsafe-dashboard.png) | ![CostPilot System Architecture](public/dashboards/costpilot-system-architecture.svg) |

| ScarTrace — Inspection Console & Eval Suite | ScarTrace — 4-Tier Architecture |
|---|---|
| ![ScarTrace Console](public/dashboards/scartrace-console.png) | ![ScarTrace Architecture](public/dashboards/scartrace-architecture.jpg) |

| KAALACHAKRA — Festival City Arcade Lobby | KAALACHAKRA — Onam Boat Rush & Modes |
|---|---|
| ![Kaalachakra Arcade Lobby](public/dashboards/kaalachakra-opening.png) | ![Kaalachakra Onam Boat Rush](public/dashboards/kaalachakra-onam.png) |

---

## Tech Stack & Routes

### Core Stack
- **Framework & Routing:** React `18.3.1`, React DOM `18.3.1`, React Router `7.1.1`
- **Language & Tooling:** TypeScript `~5.6.2`, Vite `6.0.5`
- **Styling & Animation:** Tailwind CSS `3.4.17`, PostCSS, Autoprefixer, Framer Motion `11.15.0`, Lucide React `0.469.0`
- **Deployment:** Vercel (SPA rewrites via `vercel.json`)

### Application Routes (`src/App.tsx`)
| Route | Page Component | Purpose |
|---|---|---|
| `/` | `HomePage` | Hero, Tech Marquee, Experience Timeline, Selected Projects (`★ Featured`), Technical Skills, Education, Achievements, Certifications, and Contact |
| `/projects` | `ProjectsPage` | Filterable archive across all 16 projects (`All`, `Cloud & DevOps`, `AI & ML`, `Full Stack`, `Systems & DB`) |
| `/projects/:slug` | `ProjectDetailPage` | Architecture breakdown, problem/solution summary, workflow steps, tech stack, and interactive dashboard gallery |
| `/featured` | `ProjectsPage` | Alias to the project showcase view |

---

## Projects Showcased (`16` Projects)

| Project | Category | Summary | Links |
|---|---|---|---|
| **CostPilot** ★ | Cloud & DevOps | Upgraded Next.js `15.5.31` (18 routes, 0 critical CVEs), transaction-local PostgreSQL RLS, Redis Lua rate limits, OTel + Prometheus `/api/metrics` + Grafana, Go `hclwrite` AST + `moved{}`, pre-PR `k6` P99 gate (`176,176` reqs), Gemini AI Chatbot (`-75.8%` P99 to `344ms` at 500 VUs), and `78` tests + `5` trap benchmarks | [Repo](https://github.com/bhargavv2/CostPilot) · [Live Demo](https://cost-pilot-coral.vercel.app/) |
| **BathSafe** ★ | Cloud & DevOps | 68-resource AWS Serverless Terraform platform (`$8.25/mo` for 1,000 elders — 95% cost cut) with React 19 EN/HI/TE Web Push PWA, EventBridge timers, DynamoDB + KMS, ESP32/Uno CO & motion sensors, Raspberry Pi USB gateway, and `4,436 req/sec` load benchmark | [Repo](https://github.com/bhargavv2/bathsafe) · [Live Demo](https://bathsafe-msdo.vercel.app/) |
| **ScarTrace** ★ | AI & ML | **Finalist project built for Hack With Hyderabad (Top 50 / 22,000 at Microsoft Office)** — autonomous multi-agent supply-chain & memory intelligence (`0.9908` F1 across `780` eval scenarios, `1.0000` F1 hybrid NLI, calibrated entity resolution, UCI SECOM OOF, `105` injections blocked, idempotent Q-learning, Groq dual LLM, and `24` pytest tests) | [Repo](https://github.com/bhargavv2/scartrace) · [Live Demo](https://scartrace.vercel.app) |
| **KAALACHAKRA** ★ | Full Stack | 120 Hz elder-and-family-friendly 3D Festival City Arcade across Holi, Diwali, Sankranti & Onam (3 lanes) with Login, Solo & 2–4P Local Multiplayer Podiums, 4-Step Practice Warm-up, 🔥 2× Fever Rush, PNG Score Cards, WebGL2 + Canvas 2D fallback, stateless edge caching (100+ users), and 11 Vitest + Playwright tests | [Repo](https://github.com/bhargavv2/kaalachakra) · [Live Demo](https://kaalachakra-chi.vercel.app) |
| **KubeHeal AI** | Cloud & DevOps | Self-healing K3s remediation in ~90s via real-time crash watcher, PII/secret redaction, Amazon Bedrock diagnostics, 6-layer AST guardrails, and ArgoCD GitOps PRs | Local Build (`/projects/kubeheal-ai`) |
| **AWS Private Image Processor** ★ | Cloud & DevOps | 25-resource zero-SSH private Terraform VPC processing 11+ file formats with S3 Gateway Endpoints, SSM Session Manager, and ~60s ASG self-healing | [Repo](https://github.com/bhargavv2/Aws-Private-Image-Processor) |
| **Emotion-Aware Learning Assistant** ★ | AI & ML | 86%-accuracy TensorFlow BiLSTM emotion classifier across 5 emotions paired with Google Gemini adaptive study coaching and a 3-chart Streamlit analytics UI | [Repo](https://github.com/bhargavv2/Emotion-Aware-Learning-Assistant) |
| **Smart Parking Slot Booking** | Full Stack | Full-stack MERN parking reservation platform with live slot availability, QR code passes, auth, and admin console | [Repo](https://github.com/bhargavv2/Smart-Parking-Slot-Booking) |
| **PulseOS** | Systems & DB | Operating systems telemetry dashboard tracking per-core CPU/memory utilization and classifying CPU-bound vs I/O-bound workloads | [Repo](https://github.com/bhargavv2/PulseOs) |
| **CPU Instruction Cycle Simulator** | Systems & DB | Discrete T0–T5 fetch-decode-execute-store micro-operation simulator built in 8086 Assembly & Python | Local Build (`/projects/cpu-cycle-simulator`) |
| **TaskFlow API** | Full Stack | FastAPI task management REST service with JWT authentication, password hashing, RBAC, and SQLAlchemy ORM | [Repo](https://github.com/bhargavv2/Taskmanager) |
| **Real Estate Property System** | Full Stack | Java 17 & MS SQL Server role-based property platform with PBKDF2-HMAC-SHA256 auth and prepared-statement DAOs | [Repo](https://github.com/bhargavv2/Real-Estate-Project) |
| **EliteVideo DBMS** | Systems & DB | Normalized 6-table relational SQL schema with overdue calculation, late-fee joins, and financial analytics queries | [Repo](https://github.com/bhargavv2/EliteVideo) |
| **IPL Statistic Analyzer** | AI & ML | Python analytics suite computing cricket player performance metrics and head-to-head team/match comparisons | [Repo](https://github.com/bhargavv2/IPL-STATISTIC-ANALYZER) |
| **C Simulation Suite** | Systems & DB | Discrete-state modeling and deterministic algorithmic simulation modules written in modular C | [Repo](https://github.com/bhargavv2/simulation) |
| **C Systems Lab (`project.ccc`)** | Systems & DB | Core C systems programming exercises covering pointers, dynamic memory management, and procedural design | [Repo](https://github.com/bhargavv2/project.ccc) |

---

## Technical Skills, Education & Certifications

### Technical Skills (`#skills`)
- **Cloud Computing & IaC:** AWS, Terraform
- **DevOps & Systems:** Docker, Kubernetes, Linux, Git, CI/CD
- **Generative AI & Automation:** Generative AI, Agentic AI, Orca, Multi-Agent Orchestration, Workflow Automation
- **Programming & Full-Stack:** Python, Go, Java, TypeScript, Next.js
- **Databases:** PostgreSQL, SQL, DynamoDB

### Achievements (`#achievements`)
- **Hack With Hyderabad — National Finalist (`2026`)**: Selected in the **Top 50 teams among 22,000 participants at Hack With Hyderabad, hosted at Microsoft Office, Hyderabad**. Built **ScarTrace**, an autonomous multi-agent supply-chain & memory intelligence platform achieving `0.9908` F1 across `780` evaluation scenarios, `1.0000` F1 hybrid NLI hallucination detection, `105` injections blocked, and `24` pytest checks ([Repo](https://github.com/bhargavv2/scartrace) · [Live Demo](https://scartrace.vercel.app)).

### Education (`#education`)
- **B.Tech in Computer Science & Engineering (Cloud Computing)** — SRM University-AP (`2024 — 2028`, **CGPA: 8.0**)
- **Semester Abroad & Student Mobility Programme** — INTI International University, Malaysia (`Jan — May 2026`, **CGPA: 8.3**)

### Verified Certifications (`#certifications`)
- **AWS Certified Solutions Architect – Associate** — Valid `Nov 2026 — Nov 2029` · Validation ID: `dbcf53ed403d4cc3a1406edbe7e97fe6` ([Verify](https://aws.amazon.com/verification))
- **Meta Full Stack Developer Specialization (10 Courses)** — `Jun 2026` · Coursera ID: `DAKQR4MR5TOW` ([Verify](https://coursera.org/verify/specialization/DAKQR4MR5TOW))
- **SmartBridge × APSCHE × Google for Developers — Generative AI (Google Cloud)** — `Jul 2026` (120-hour Virtual Internship) · ID: `VIP-GENAI-2026-0576`
- **INTI International University — Student Mobility Programme** — `Apr 2026` (12 Jan 2026 – 10 May 2026)
- **WeMakeDevs × AWS Builder Center — Winter Hacks (Bharat Builds Tour, Event 03)** — `Dec 2026` (17–20 Dec 2026) · ID: `PFTHNRXTP7` · Built **BathSafe** (`68`-resource AWS Serverless + IoT safety platform)
- **Unstop Igniters Club × SRM University-AP — Coding in Christmas** — `Dec 2026` (26–27 Dec 2026)

---

## Project Structure

```text
.
├── index.html                           # Document metadata, fonts (Inter & JetBrains Mono), dark entry point
├── package.json                         # Dependencies and Vite build scripts
├── tailwind.config.js                   # Tailwind theme, font families, and dark color tokens
├── tsconfig.json                        # Strict TypeScript configuration
├── vercel.json                          # SPA fallback rewrite rules for React Router
├── vite.config.ts                       # Vite + React plugin configuration
├── public/
│   ├── aws-saa-badge.png                # Credly AWS Certified Solutions Architect badge
│   ├── certs/                           # Visible certificate scans (AWS SAA, Meta, SmartBridge, INTI)
│   ├── dashboards/                      # Real project dashboard screenshots & gameplay/diagrams (CostPilot, BathSafe, ScarTrace, Kaalachakra, KubeHeal AI, Emotion AI)
│   └── previews/                        # Crisp monochrome vector architecture diagrams for projects
└── src/
    ├── App.tsx                          # BrowserRouter, lazy routes, MotionConfig, global shell
    ├── index.css                        # Dark monochrome styles, marquee keyframes, content-visibility helpers
    ├── main.tsx                         # React root mount
    ├── data/
    │   ├── profile.ts                   # Personal profile, 3-stage experience timeline, skills, education, certifications
    │   └── projects.ts                  # Full catalog of 16 projects with architecture, workflow, & galleries
    ├── pages/
    │   ├── HomePage.tsx                 # Main landing page assembling all 8 sections
    │   ├── ProjectsPage.tsx             # Category-filterable portfolio archive
    │   └── ProjectDetailPage.tsx        # Individual project case study, workflow & dashboard lightbox
    └── components/
        ├── AmbientCanvas.tsx            # Low-overhead ambient background particle canvas
        ├── Icons.tsx                    # Brand SVG icons & Featured star badge
        ├── ImageLightbox.tsx            # Accessible fullscreen zoom modal for certificates & dashboards
        ├── Navbar.tsx                   # Floating scroll-spy navigation pill
        ├── ProjectCard.tsx              # Overlay & archive card variants with Featured star badge
        ├── ScrollProgress.tsx           # Scroll progress indicator
        ├── SectionHeader.tsx            # Consistent eyebrow/title/subtitle section header
        ├── SpotlightCard.tsx            # Flat 2D pointer-tracked radial spotlight card container
        ├── TechMarquee.tsx              # Infinite scrolling core technology strip
        └── sections/
            ├── HeroSection.tsx
            ├── ExperienceSection.tsx
            ├── ProjectsSection.tsx
            ├── SkillsSection.tsx
            ├── EducationSection.tsx
            ├── AchievementsSection.tsx
            ├── CertificationsSection.tsx
            └── ContactSection.tsx
```

---

## Local Development & Build

### Prerequisites
- **Node.js** 18+ and **npm**

### Commands
```bash
# 1. Install dependencies
npm install

# 2. Start local Vite dev server
npm run dev

# 3. Type-check and create production build in dist/
npm run build

# 4. Preview the production build locally
npm run preview
```

### Deploying to Vercel
1. Connect the GitHub repository (`main` branch) to Vercel with framework preset **Vite**.
2. Build Command: `npm run build` · Output Directory: `dist`.
3. [vercel.json](vercel.json) automatically routes all paths (`/projects`, `/projects/:slug`, etc.) to `/index.html`.

---

## Contact

- **Email:** [bhargavtanguturi2@gmail.com](mailto:bhargavtanguturi2@gmail.com)
- **Phone:** `+91 9346591636`
- **Location:** Guntur, Andhra Pradesh, India
- **GitHub:** [github.com/bhargavv2](https://github.com/bhargavv2)
- **LinkedIn:** [linkedin.com/in/bhargav-tanguturi-5b36b6240](https://www.linkedin.com/in/bhargav-tanguturi-5b36b6240)
