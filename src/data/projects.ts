export type ProjectCategory =
  | 'All'
  | 'Cloud & DevOps'
  | 'AI & ML'
  | 'Full Stack'
  | 'Systems & DB';

export interface ProjectHighlight {
  number: string;
  title: string;
  description: string;
}

export interface ProjectTechGroup {
  category: string;
  items: string[];
}

export interface ProjectScreenshot {
  title: string;
  caption: string;
  image: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  eyebrow: string;
  tagline: string;
  description: string;
  summary: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured: boolean;
  starred?: boolean;
  year: string;
  githubUrl?: string;
  demoUrl?: string;
  sourceLabel?: string;
  previewImage: string;
  dashboardGallery?: ProjectScreenshot[];
  badges: string[];
  highlights: ProjectHighlight[];
  problemStatement: string;
  solutionIdea: string;
  techGroups: ProjectTechGroup[];
  architecture: string[];
  workflow: string[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Cloud & DevOps',
  'AI & ML',
  'Full Stack',
  'Systems & DB',
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'costpilot',
    title: 'CostPilot',
    eyebrow: 'AUTONOMOUS CLOUD FINOPS • NEXT.JS 15',
    tagline: 'Multi-region AWS FinOps, PostgreSQL RLS, Go AST GitOps & Prometheus/OTel platform',
    description:
      'Upgraded Next.js 15.5.31 + PostgreSQL RLS + Redis Lua AWS FinOps engine with Go hclwrite AST + moved{}, pre-PR k6 P99 gate, 90d graph, Gemini AI Chatbot (-75.8% P99 tail latency), and 78 automated tests.',
    summary:
      'Multi-tenant AWS FinOps & Well-Architected GitOps platform running Next.js 15.5.31 (18 App/API routes), transaction-local PostgreSQL RLS, endpoint-specific Redis Lua rate limits, OpenTelemetry + protected Prometheus /api/metrics + Grafana, streaming Gemini Free + rules AI Chatbot (-63.3% to -75.8% P99 reduction to 344–522ms at 500 VUs across 176,176 verified k6 reqs), Go hclwrite AST + moved{}, pre-PR k6 P99 gate, 90d dependency graph, and 78 tests + 5 trap benchmarks.',
    category: 'Cloud & DevOps',
    featured: true,
    starred: true,
    year: '2026',
    githubUrl: 'https://github.com/bhargavv2/CostPilot',
    demoUrl: 'https://cost-pilot-coral.vercel.app/',
    previewImage: '/dashboards/costpilot-overview.png',
    dashboardGallery: [
      {
        title: 'Cost Overview & Live Savings Telemetry',
        caption:
          'Tracks monthly spend reduction ($1,428.50), 14 flagged waste resources, open/merged remediation PRs, and Recharts savings breakdown.',
        image: '/dashboards/costpilot-overview.png',
      },
      {
        title: 'AWS Improvement AI Chatbot (Gemini Free + Smart Rules)',
        caption:
          'Streaming advisor drawer (/api/chat) backed by Google Gemini Free API + rules engine, 500-LRU cache, scope guard, live redaction, and 500-VU GC tuning (-75.8% P99 to 344ms).',
        image: '/dashboards/costpilot-chatbot.png',
      },
      {
        title: 'AWS Well-Architected & Trusted Advisor Redesign',
        caption:
          'Evaluates Cost, Performance, Reliability, and Security upgrades (-58.5% spend reduction, 96/100 Well-Architected Score) with Terraform PR generation.',
        image: '/dashboards/costpilot-architecture.png',
      },
      {
        title: '9-Layer Production Architecture (RLS, Redis Lua, OTel & Go AST)',
        caption:
          'End-to-end 9-layer control plane pairing Redis Lua rate limits, Next.js 15 + OTel/Prometheus, 50x batched CloudWatch scanner, PostgreSQL RLS, 90d graph, Go AST moved{}, and pre-PR k6 P99 gates.',
        image: '/dashboards/costpilot-system-architecture.svg',
      },
    ],
    badges: ['Next.js 15 & RLS', 'Go AST & k6', 'Redis Lua & OTel', 'Gemini Chatbot', 'PostgreSQL', '78 Tests'],
    highlights: [
      {
        number: '01',
        title: '176k-Req Verified P99 & Tail Optimization',
        description:
          'CPU-profiled at 500 VUs, fixing dead JSON serialization & O(N) trace ring shifts to slash /api/chat P99 from 1,423ms to 344–522ms (-75.8%), verified across 176,176 k6 requests with 0 HTTP 5xx.',
      },
      {
        number: '02',
        title: 'PostgreSQL RLS, Redis Lua & Zero-Trust Auth',
        description:
          'Enforces transaction-local SET LOCAL PostgreSQL RLS, atomic SET NX EX single-use reset tokens (1/10 race win, 9/10 HTTP 409), AES-256-GCM Role ARNs, per-upstream CircuitBreakers, and 0 critical CVEs.',
      },
      {
        number: '03',
        title: 'Go HCL AST, 90d Graph, OTel & 78 Tests',
        description:
          'Go hclwrite + moved{} AST refactor, 50x CloudWatch GetMetricData batching, 90d VPC/CloudTrail/Route53 DeletionProof, OTel W3C traces + Prometheus /api/metrics, and 78 unit tests + 5/5 trap benchmarks.',
      },
    ],
    problemStatement:
      'Multi-region AWS accounts suffer Cross-AZ/NAT egress traps and idle compute waste, while production FinOps control planes must enforce strict multi-tenant isolation, single-use auth guarantees, and low P99 tail latency under load before touching stateful Terraform.',
    solutionIdea:
      'Pair PostgreSQL Row-Level Security, atomic Redis Lua limits/reset locks, and OTel/Prometheus observability in Next.js 15.5.31 with a 90d dependency graph, Go hclwrite AST + moved{} refactorer, pre-PR k6 P99 gate, and 78 automated tests.',
    techGroups: [
      { category: 'Cloud, Go & Load', items: ['Terraform 1.5+ (moved{})', 'Go hclwrite AST', 'Grafana k6 P99 Gate (176k Reqs)', 'K8s HPA (3–50), PDB & NetworkPolicy'] },
      { category: 'AI, Telemetry & Scanner', items: ['Gemini Free + Bedrock (Redacted)', 'OTel Traceparent + Prometheus /api/metrics', '50x Batched CloudWatch + 90d Graph', '78 Tests (29 TS + 27 Agent + 18 Scan + 4 Go)'] },
      { category: 'Web, DB & Security', items: ['Next.js 15.5.31 (18 Routes, 0 Crit CVE)', 'PostgreSQL RLS + CTE + pg_dump DR', 'Redis Lua + SET NX Reset (409 Race)', 'CircuitBreaker + AES-256-GCM + scrypt'] },
    ],
    architecture: [
      'Edge, Auth & Multi-Replica Race Defense: Salted scrypt + OAuth, atomic Redis SET NX EX & used_reset_tokens blocking parallel replay (HTTP 409), Redis Lua fail-closed limits, and AES-256-GCM Role ARNs.',
      'Next.js 15 Control Plane & OTel/Prometheus: 18 App/API routes with CircuitBreaker + full-jitter retries, W3C traceparent, Bearer-protected /api/metrics, Grafana dashboard, and GC-tuned /api/chat (-75.8% P99).',
      '50x Scanner & PostgreSQL RLS: 6-region bounded fanout batching 50 instances per CloudWatch GetMetricData call, Cross-AZ ($0.02/GB) & NAT S3 ($0.045/GB) traps, and transaction-local SET LOCAL PostgreSQL RLS.',
      '90d Graph, Go hclwrite AST & k6 Gate: O(deg(v)) DeletionProof blocks warm-standby/cron deletes pre-LLM; Go mutates nested .tf blocks in place with moved{}; ephemeral Terraform + k6 aborts if P99 regresses > 5%.',
    ],
    workflow: [
      'Scanner sweeps 6 AWS regions with 50x batched CloudWatch metrics, flags Cross-AZ/NAT traps, and persists multi-tenant findings behind PostgreSQL RLS.',
      '90-day VPC/CloudTrail/Route53 DeletionProof blocks standby/batch deletions pre-LLM; sanitized signals route to Bedrock/Gemini and the streaming /api/chat advisor.',
      'Go hclwrite AST mutates target HCL blocks with deduplicated moved{} blocks while ephemeral Terraform + Grafana k6 enforces P99 <= +5% before PR creation.',
      'Human approves the Terraform PR with plan diff and k6 metrics; merge triggers GitHub Actions terraform apply and updates audit/Prometheus telemetry.',
    ],
  },
  {
    slug: 'bathsafe',
    title: 'BathSafe',
    eyebrow: 'AWS SERVERLESS & IOT SAFETY',
    tagline: 'Zero-phone elder bathroom safety check-in, CO hazard override & AWS alerting platform',
    description:
      'Live AWS Serverless + React 19 PWA platform (68 Terraform resources, 95% cost cut to $8.25/mo) with EventBridge timers, CO/PIR/temp/sound sensors, BLE watch, Alexa, and KMS encryption.',
    summary:
      'Zero-phone, elder-accessible bathroom safety & CO hazard platform live on Vercel + AWS Serverless (ap-southeast-2): 68 Terraform resources, single-request /api/bootstrap & /api/live telemetry, 2.1 MB ARM64 Lambda runtime, React 19 EN/HI/TE Web Push PWA, ESP32/Arduino Uno & Raspberry Pi gateway, and 4,436 req/sec load benchmark.',
    category: 'Cloud & DevOps',
    featured: true,
    starred: true,
    year: '2026',
    githubUrl: 'https://github.com/bhargavv2/bathsafe',
    demoUrl: 'https://bathsafe-msdo.vercel.app/',
    previewImage: '/dashboards/bathsafe-dashboard.png',
    dashboardGallery: [
      {
        title: 'Safety Check-In & Active Countdown Dashboard',
        caption:
          'Live Vercel production dashboard running server-side EventBridge countdowns with 1-tap "I\'m Done (Safe)", +10 min extension, English/Hindi/Telugu toggle, M–XXL scaling, and Safety Readiness indicator.',
        image: '/dashboards/bathsafe-dashboard.png',
      },
      {
        title: 'AWS Efficiency & Zero-Idle Infrastructure',
        caption:
          'Real-time cloud telemetry tracking 95% KMS encryption key cache hits, 0 DynamoDB full table scans, pruned stale timers, 2.1 MB runtime size, and $163.50/mo -> $8.25/mo (1,000 households) FinOps calculator.',
        image: '/dashboards/bathsafe-aws-finops.png',
      },
      {
        title: 'Live Room Sensors, CO Chart & Protection Pipeline',
        caption:
          'Monitors door/motion occupancy, temperature (27.5°C), sound (38 dB), and Bathroom Air CO level (4 ppm SAFE vs 70 ppm instant bypass) alongside the 6-stage encrypted protection pipeline.',
        image: '/dashboards/bathsafe-telemetry.png',
      },
      {
        title: 'BLE Smartwatch, Voice & Smart Sensor Hub',
        caption:
          'Zero-phone automation console integrating Web Bluetooth wrist controls, Smart Speaker Voice Assistant commands, and configurable ESP32/Arduino Uno CO, PIR, sound, and temperature thresholds.',
        image: '/dashboards/bathsafe-sensors.png',
      },
      {
        title: 'AWS Serverless Cloud Architecture (ap-southeast-2)',
        caption:
          '68 Terraform resources: CloudFront HTTP/3 + WAFv2, HTTP API v2 + Cognito, ARM64 Lambda, 4 DynamoDB tables, KMS CMK DEK cache, EventBridge Scheduler, and IoT Core SQL filter.',
        image: '/dashboards/bathsafe-aws-architecture.png',
      },
      {
        title: 'Arduino Uno, ESP32 & Raspberry Pi Hardware Prototype',
        caption:
          'Physical sensor bench integrating PIR motion, HC-SR04 ultrasonic occupancy, DHT11 climate, sound threshold, CO sensing, buzzer/LED indicators, and HMAC-signed Raspberry Pi USB gateway.',
        image: '/dashboards/bathsafe-hardware.webp',
      },
    ],
    badges: ['AWS Serverless', 'Terraform (68 Res)', 'React 19 PWA', 'DynamoDB & KMS', 'ESP32 / IoT'],
    highlights: [
      {
        number: '01',
        title: '68-Resource AWS Stack & 95% Cost Cut',
        description:
          'S3 + CloudFront (HTTP/3, WAFv2), HTTP API v2 (Cognito + /api/bootstrap & /api/live), 2.1 MB ARM64 Node 22 Lambda, EventBridge Scheduler, and 0-scan DynamoDB ($8.25/mo vs $163.50/mo naive).',
      },
      {
        number: '02',
        title: 'Zero-Phone Sensors & Trilingual Alerts',
        description:
          'CO detector (>=70 ppm instant bypass), PIR/ultrasonic auto-start/exit, sound (82 dB) & temp (42°C) routes, Alexa & BLE watch, plus EN/HI/TE Email, SMS, Polly Voice, and VAPID Push.',
      },
      {
        number: '03',
        title: '95% KMS Cache & 4,436 req/sec Verified',
        description:
          'AES-256-GCM DEK envelope cache (95% hit rate), HMAC blind indexes, RPO < 1s (35-day PITR), 11/11 backend + 5/5 Pi tests, and 1,000 concurrent users (3,000 reqs, 0 failed).',
      },
    ],
    problemStatement:
      'Elders and solo bathers rarely carry phones into bathrooms, leaving falls, unconsciousness, or carbon monoxide buildup undetected until too late.',
    solutionIdea:
      'Run deterministic EventBridge cloud countdowns triggered hands-free by door/motion/CO hardware, Alexa, or BLE watch, escalating with KMS-encrypted PII across Email, SMS, Polly voice calls, and VAPID Web Push.',
    techGroups: [
      { category: 'AWS & Security', items: ['Terraform (68 Resources)', 'Lambda ARM64 (2.1 MB ESM)', 'DynamoDB (0 Scans) + KMS CMK', 'HTTP API v2 + WAFv2 + Cognito'] },
      { category: 'PWA & Alerting', items: ['React 19 + TypeScript + Vite', 'EN/HI/TE PWA + VAPID Push', 'Amazon Polly / Translate / SESv2', 'Twilio SMS & Voice / Alexa'] },
      { category: 'IoT & Verification', items: ['ESP32 WiFi & Arduino Uno', 'Raspberry Pi USB Gateway', 'Vitest (11/11) & Pi Unittest (5/5)', '4,436 req/s Load Benchmark'] },
    ],
    architecture: [
      'Edge & API Gateway v2: CloudFront HTTP/3 + WAFv2 (500 req/5m/IP, OWASP/SQLi rules) in front of HTTP API v2 exposing Cognito-protected /api/bootstrap, /api/live, sensor, and TwiML voice endpoints.',
      'Zero-Idle Compute & Timers: 2.1 MB minified ARM64 Lambda functions + one-shot EventBridge Scheduler timers with DeleteSchedule pruning and encrypted SQS DLQ.',
      'Encrypted Zero-Scan Storage: 4 DynamoDB tables (users, contacts, sessions, alerts) with 35-day PITR, KMS CMK annual rotation, AES-256-GCM DEK cache (95% hit rate), and HMAC-SHA256 blind indexes.',
      'Hardware & Multi-Channel Dispatch: AWS IoT Core SQL filter (ppm >= 70) + signed HMAC Uno/Pi/ESP32 heartbeats routing to Email, SMS, Polly voice calls, and single-use /ack/:token links.',
    ],
    workflow: [
      'Entry sensor, BLE watch, Alexa, or 1-tap PWA arms a cloud EventBridge safety timer hands-free.',
      'Exiting arms confirmation/auto-close cleanly; any CO >= 70 ppm or high-temp signal bypasses timers immediately to CoAlarm.',
      'At 00:00, in-app EN/HI/TE sirens sound alongside Email, SMS, and Lock-Screen Push notifications.',
      'If grace expires, priority contacts receive sequential voice calls, SMS, and 2-step SHA-256 /ack/:token links before optional 112 fallback.',
    ],
  },
  {
    slug: 'scartrace',
    title: 'ScarTrace',
    eyebrow: 'HACK WITH HYDERABAD FINALIST • MULTI-AGENT AI',
    tagline: 'Top 50 / 22,000 finalist at Hack With Hyderabad (Microsoft Office) — 0.9908 F1 multi-agent supply-chain & memory intelligence',
    description:
      'Finalist project built for Hack With Hyderabad (hosted at Microsoft Office, Hyderabad). Achieves 0.9908 F1 (100% recall, 98.75% accuracy) across a 780-scenario eval suite, 1.0000 hybrid NLI hallucination detection, calibrated entity resolution, Groq dual-model LLMs, and 24 pytest tests.',
    summary:
      'Finalist project built for Hack With Hyderabad (Top 50 teams among 22,000 participants, Microsoft Office, Hyderabad) — autonomous multi-agent supply-chain quality & risk intelligence platform pairing FastAPI + Next.js 14 (24 pytest tests), Hindsight Cloud 3-hop persistent memory, calibrated fuzzy/evidence entity resolution (>=0.88 auto / 0.62–0.88 REVIEW escalation), hybrid deterministic + NLI hallucination detection (1.0000 F1 across 120 scenarios), UCI SECOM (1,567×590) & NASA IGBT telemetry, SQLite temporal policy gates, idempotent Q-learning, Groq dual-model reasoning, and a human-locked 5-agent Band AI mesh achieving 0.9908 F1 across held-out 240-scenario evaluation splits.',
    category: 'AI & ML',
    featured: true,
    starred: true,
    year: '2026',
    githubUrl: 'https://github.com/bhargavv2/scartrace',
    demoUrl: 'https://scartrace.vercel.app',
    previewImage: '/dashboards/scartrace-console.png',
    dashboardGallery: [
      {
        title: 'ScarTrace Inspection Console & Accuracy / Learning Suite',
        caption:
          'Live Next.js 14 console featuring PDF/CSV CoC ingestion, interactive Extended Stress Screen (PASS/FAIL), human sign-off lock, 3-hop supplier graph, and 780-scenario Accuracy & Learning telemetry.',
        image: '/dashboards/scartrace-console.png',
      },
      {
        title: '4-Tier Autonomous Supply-Chain & Memory Architecture',
        caption:
          'End-to-end 4-tier pipeline: HTTP 400 validation & prompt-injection redaction, calibrated entity resolution + Hindsight memory + SECOM/Groq evaluation, temporal policy/hybrid NLI grounding, and human-locked 5-agent Band mesh.',
        image: '/dashboards/scartrace-architecture.jpg',
      },
    ],
    badges: ['National Finalist', '0.9908 F1 (780 Eval)', 'Hybrid NLI 1.00 F1', 'Hindsight Memory', 'Groq Dual LLM', '24 Pytest'],
    highlights: [
      {
        number: '01',
        title: '0.9908 F1 Across 780 Scenarios & 24 Tests',
        description:
          'Top 50 / 22,000 Hack With Hyderabad finalist (Microsoft Office). 5-Agent ScarTrace hits 0.9908 F1 (98.75% accuracy, 100% policy-trap block, 1.89ms det. P50) on held-out & independent 240-case splits, outperforming single-agent (0.9655) & rules (0.8926), with 24/24 pytest passing.',
      },
      {
        number: '02',
        title: 'Hybrid NLI Detector & Entity Calibration',
        description:
          'Hybrid deterministic + NLI hallucination verifier achieves 1.0000 F1 across 120 scenarios (0.0126ms avg), while calibrated entity resolution (>=0.88 auto / 0.62–0.88 REVIEW) & fail-closed memory guards prevent silent false releases.',
      },
      {
        number: '03',
        title: '105 Injections Blocked, 100x Replay Guard & SECOM OOF',
        description:
          'Passes 105 prompt-injection & tool-smuggling attacks, blocks 100/100 concurrent duplicate Q-learning updates via SQLite BEGIN IMMEDIATE, validates 5-fold OOF UCI SECOM (1,567×590) + NASA IGBT, and runs Groq gpt-oss-120b/20b.',
      },
    ],
    problemStatement:
      'Stateless quality checks miss hidden sub-tier factory links, unmapped corporate aliases, prompt-smuggling CoC PDFs, LLM factual hallucinations, and superseded policy rules.',
    solutionIdea:
      'Unite Hindsight Cloud 3-hop memory and calibrated entity resolution with deterministic SQLite temporal policy gates, 1.0000-F1 hybrid NLI claim verification, atomic Q-learning, fail-closed REVIEW escalation, and a human-locked 5-agent mesh.',
    techGroups: [
      { category: 'AI, Memory & Grounding', items: ['Hindsight Cloud (retain/recall/reflect)', 'Groq (gpt-oss-120b -> gpt-oss-20b)', 'Hybrid NLI Claim Verifier (1.00 F1)', 'Calibrated Entity Resolution'] },
      { category: 'Telemetry, Policy & RL', items: ['UCI SECOM (1,567×590, 5-Fold OOF)', 'NASA PCoE IGBT Aging', 'SQLite Temporal Policy Gate + RBAC', 'Atomic Idempotent Q-Learning'] },
      { category: 'Eval, Security & Web', items: ['780-Scenario Eval + 105 Adversarial Suite', '24 Pytest Tests & CircuitBreaker', 'Python FastAPI + Next.js 14', 'Vercel Live Deployment'] },
    ],
    architecture: [
      'Tier 1 — Boundary Validation & Sanitization: /ingest-doc rejects non-shipment files (HTTP 400), scrubs PII/secrets/105 prompt-injection attacks via sanitize_for_memory(), and locks canonical SHA-256 hashes.',
      'Tier 2 — Parallel Intelligence: Calibrated entity resolution (>=0.88 auto / 0.62–0.88 REVIEW), Hindsight 3-hop memory with tenant-isolated TTL cache, UCI SECOM + NASA IGBT telemetry, and Groq dual-model reasoning behind a CircuitBreaker.',
      'Tier 3 — Deterministic Policy & Hybrid NLI Grounding: Enforces active vs. superseded SQLite policies, runs deterministic + NLI claim verification (1.0000 F1 on 120 cases), and propagates live Extended Stress Screen states.',
      'Tier 4 — Human Sign-Off Lock & Idempotent Q-Learning: Locks the 5-agent Band AI mesh until Final Human Sign-Off, rejects duplicate Q-updates (409 Conflict, 100/100 concurrency pass), and syncs Knowledge Pages via hindsight_outbox.',
    ],
    workflow: [
      'Upload CoC PDF/CSV at /ingest-doc (rejects non-shipments with HTTP 400), sanitize PII/injections, and optionally toggle Step 2 Extended Stress Screen (Not Performed / PASS / FAIL).',
      'System runs calibrated entity resolution + 3-hop Hindsight memory trace alongside UCI SECOM/IGBT drift scoring, temporal policy checks, and hybrid NLI claim grounding.',
      'Compare identical-hash Memory OFF vs. Memory ON counterfactual outcomes while adversarial/schema guards fail closed to REVIEW on uncertain aliases or unavailable memory.',
      'Step 3 Final Human Sign-Off unlocks the 5-agent Band AI mesh handoff and persists idempotent Q-learning strategy feedback to SQLite & Hindsight Knowledge Pages.',
    ],
  },
  {
    slug: 'kaalachakra',
    title: 'KAALACHAKRA',
    eyebrow: '3D FESTIVAL ARCADE • 120 HZ WEBGL2',
    tagline: 'Elder-friendly 120 Hz 3D Festival City Arcade across Holi, Diwali, Sankranti & Onam',
    description:
      'Ultra-responsive 120 Hz Three.js & WebGL2 Festival City Arcade featuring 4 interactive festival games, Solo & 2–4 Player Local Multiplayer podiums, a 4-step Practice Warm-up Trial, 🔥 2× Fever Rush, shareable PNG score cards, and 11 Vitest + Playwright tests.',
    summary:
      '120 Hz fixed-timestep 3D Festival City Arcade built with TypeScript, Three.js WebGL2, and Canvas 2D fallback for elder-and-family play at 100+ concurrent users. Compete Solo or 2–4 Player pass-and-play across Holi (Colour Blast), Diwali (Light the Night), Sankranti (Kite Clash), and Onam (3-lane Boat Rush) with guided practice warm-ups, 2× Fever Rush combos, Web Audio chimes, shareable PNG Score/Winner Cards, and immutable edge caching.',
    category: 'Full Stack',
    featured: true,
    starred: true,
    year: '2026',
    githubUrl: 'https://github.com/bhargavv2/kaalachakra',
    demoUrl: 'https://kaalachakra-chi.vercel.app',
    previewImage: '/dashboards/kaalachakra-opening.png',
    dashboardGallery: [
      {
        title: 'Festival City Arcade Lobby • Login, Solo & 2–4 Multiplayer',
        caption:
          'Elder-and-family-friendly 3D arcade launcher with named player login, Solo or 2–4 Player Local Multiplayer modes, Difficulty selector, Practice Warm-up entry, and personal best stats.',
        image: '/dashboards/kaalachakra-opening.png',
      },
      {
        title: '4-Step Guided Practice Warm-up Trial',
        caption:
          'Interactive no-timer warm-up onboarding walking players through single-tap/hover interaction, combo building, hazard avoidance, and launch readiness across desktop and mobile.',
        image: '/dashboards/kaalachakra-trial.png',
      },
      {
        title: 'Holi • Colour Blast (30s High-Speed Gulal Arcade)',
        caption:
          'Splash festive gulal targets across a glowing 3D festival stage while chaining streaks into 🔥 2× Fever Rush and dodging soot clouds.',
        image: '/dashboards/kaalachakra-holi.png',
      },
      {
        title: 'Diwali • Light the Night (Precision Diya & Lantern Lighting)',
        caption:
          'Spark rows of 3D terracotta diyas and sky lanterns in rhythm during the 30-second countdown while steering clear of fizzlers and gust gusts.',
        image: '/dashboards/kaalachakra-diwali.png',
      },
      {
        title: 'Sankranti • Kite Clash (3D Rooftop Sky Reflex Duel)',
        caption:
          'Cut rival kites and catch golden makar boosts across a sunlit rooftop skybox with crisp 120 Hz pointer/touch tracking.',
        image: '/dashboards/kaalachakra-sankranti.png',
      },
      {
        title: 'Onam • Boat Rush (3-Lane Snake Boat Regatta)',
        caption:
          'Steer a vallam kali snake boat across three stylized Pampa river lanes, collecting golden lotuses and Fever Rush boosts while dodging log obstacles.',
        image: '/dashboards/kaalachakra-onam.png',
      },
    ],
    badges: ['Three.js / WebGL2', '120 Hz 4-Game Arcade', '2–4P Multiplayer', 'PNG Score Cards', 'Vitest & Playwright'],
    highlights: [
      {
        number: '01',
        title: '4-Game 120 Hz Festival Arcade',
        description:
          'Runs a fixed 120 Hz simulation timestep across Holi Colour Blast, Diwali Light the Night, Sankranti Kite Clash, and 3-lane Onam Boat Rush with 🔥 2× Fever Rush.',
      },
      {
        number: '02',
        title: 'Solo, 2–4P Podium & Guided Warm-up',
        description:
          'Includes named Login profiles, 4-step Practice Warm-up Trial, seeded 2–4 Player Local Multiplayer pass-and-play Winner Podiums, and Canvas PNG Score/Winner Cards.',
      },
      {
        number: '03',
        title: 'Dual WebGL2 + 2D Fallback & Edge Scale',
        description:
          'Pairs Three.js Backdrop3D + ArcadeScene3D with a Canvas 2D fallback renderer, kaalachakra:v3 storage, stateless vercel.json CDN caching for 100+ users, and 11 automated tests.',
      },
    ],
    problemStatement:
      'Browser arcade experiences often overwhelm casual and elder family players with unclear controls, single-screen lag on modest devices, or server bottlenecks during group play.',
    solutionIdea:
      'Build an elder-friendly 120 Hz Three.js + Canvas 2D arcade featuring a 4-step Practice Warm-up, seeded 2–4 Player local turn podiums, PNG share cards, and stateless edge-cached assets.',
    techGroups: [
      { category: '3D Graphics & Audio', items: ['Three.js WebGL2 (Backdrop3D + ArcadeScene3D)', 'Canvas 2D Fallback Renderer', 'Procedural Web Audio Chimes', 'Canvas PNG Score Card Generator'] },
      { category: 'Arcade & Multiplayer', items: ['TypeScript (Strict)', 'Fixed 120 Hz Game Loop', '4 Festival Modes & 3-Lane Onam Runner', '2–4 Player Seeded Local Podium + Fever Rush'] },
      { category: 'QA & Edge Delivery', items: ['Vitest (7 Engine Tests)', 'Playwright E2E (4 Arcade Specs)', 'kaalachakra:v3 Local Storage', 'Vercel Stateless Immutable Caching (100+ Users)'] },
    ],
    architecture: [
      'Fixed 120 Hz Engine & 4 Festival Modes: Deterministic 1/120s simulation loop driving Holi (Colour Blast), Diwali (Light the Night), Sankranti (Kite Clash), and Onam (3-lane Boat Rush) with 30s rounds and 🔥 2× Fever Rush at 4× combo or final 8s.',
      'Dual Renderer Pipeline: Backdrop3D and ArcadeScene3D deliver 3D WebGL2 visuals while seamlessly falling back to Fallback2DRenderer on headless or GPU-constrained browsers.',
      'Family Multiplayer, Warm-up & PNG Cards: Seeded fairness lets 2–4 named players compete turn-by-turn to a Winner Podium, guided by a 4-step Practice Trial and shareable PNG cards (shareCard.ts).',
      'Edge Scale & Verification: Stateless bundle with immutable vercel.json asset caching for 100+ concurrent users, kaalachakra:v3 profile state, and 11 automated tests (7 Vitest + 4 Playwright).',
    ],
    workflow: [
      'Sign in with your player name on the Festival City Arcade lobby, choose Solo or 2–4 Player Local Multiplayer, and pick Easy/Normal/Fast difficulty.',
      'Optionally launch the 4-Step Practice Warm-up Trial to try tap, lane-switching, combo, and Fever Rush mechanics without any countdown pressure.',
      'Play any of the 4 30-second festival games — chaining hits to trigger 🔥 2× Fever Rush and climb the round score.',
      'Compare turns on the Multiplayer Winner Podium (or personal best leaderboard) and download a shareable PNG Score/Winner Card.',
    ],
  },
  {
    slug: 'kubeheal-ai',
    title: 'KubeHeal AI',
    eyebrow: 'AIOPS & GITOPS REMEDIATION',
    tagline: 'Self-healing Kubernetes cluster remediation in ~90 seconds',
    description:
      'Intercepts K3s pod crashes in real time, redacts PII/secrets, diagnoses root cause via Amazon Bedrock, enforces 6-layer AST guardrails, and opens ArgoCD GitOps PRs.',
    summary:
      'AI-assisted GitOps remediation engine engineered under $10 total cloud cost that cuts Kubernetes crash Mean Time to Recovery (MTTR) from ~45–60 minutes down to ~90 seconds.',
    category: 'Cloud & DevOps',
    featured: true,
    year: '2026',
    sourceLabel: 'Local Build',
    previewImage: '/dashboards/kubeheal-dashboard.png',
    dashboardGallery: [
      {
        title: 'KubeHeal AI — SRE Command Center',
        caption:
          'Real-time K8s watch timeline tracking OOMKilled, CrashLoopBackOff, and ImagePullBackOff incidents, 88s average MTTR, and ArgoCD GitOps sync status.',
        image: '/dashboards/kubeheal-dashboard.png',
      },
    ],
    badges: ['Kubernetes K3s', 'ArgoCD', 'Amazon Bedrock', 'Terraform', 'Python'],
    highlights: [
      {
        number: '01',
        title: 'Real-Time Crash Watcher',
        description:
          'Zero-mutation read-only Kubernetes RBAC ServiceAccount captures OOMKilled (Exit 137), CrashLoopBackOff, ImagePullBackOff, and probe failures.',
      },
      {
        number: '02',
        title: '6-Layer Safety Guardrails',
        description:
          'Combines regex/entropy log redaction, 15-minute PR cooldowns, AST field whitelists, and 2Gi resource ceilings.',
      },
      {
        number: '03',
        title: 'GitOps Healing via ArgoCD',
        description:
          'Opens unified-diff PRs with full Bedrock RCA; once merged, ArgoCD automatically reconciles the live cluster manifests.',
      },
    ],
    problemStatement:
      'Kubernetes restarts transient crashes automatically, but cannot fix structural manifest bugs like OOM memory caps, bad image tags, or misconfigured readiness probes at 3:00 AM.',
    solutionIdea:
      'Pair a strictly read-only in-cluster watcher with secret redaction, Bedrock RCA, AST-whitelisted YAML patching, and declarative ArgoCD sync so the cluster heals via auditable Git PRs.',
    techGroups: [
      { category: 'Orchestration & GitOps', items: ['Kubernetes (K3s)', 'ArgoCD', 'Zero-Mutation RBAC'] },
      { category: 'AI & Safety', items: ['Amazon Bedrock (Claude 3 Haiku)', 'AST Field Whitelist', 'Log Redactor'] },
      { category: 'Infrastructure', items: ['Terraform', 'AWS EC2 Spot', 'Python 3.11', 'PyGithub'] },
    ],
    architecture: [
      'Event Watcher: Streams pod failure events from Kubernetes API with read-only RBAC.',
      'Sanitization & RCA: Strips tokens/PII before sending context to Amazon Bedrock.',
      'Guardrail Engine: Blocks mutations to RBAC, secrets, volumes, and securityContext.',
      'GitOps Delivery: Pushes branch/PR to GitHub; ArgoCD syncs merged fixes to K3s.',
    ],
    workflow: [
      'Chaos endpoint or workload triggers OOMKilled or probe failure.',
      'Watcher catches event in under 5 seconds and masks credentials in logs.',
      'Bedrock diagnoses root cause and proposes a YAML patch.',
      'AST engine validates safe fields & limits, opens PR, and ArgoCD heals the pod.',
    ],
  },
  {
    slug: 'aws-private-image-processor',
    title: 'AWS Private Image Processor',
    eyebrow: 'ZERO-TRUST CLOUD PIPELINE',
    tagline: '25-resource Terraform VPC processing 11+ formats with ~60s self-healing',
    description:
      'Provisions 25 AWS resources via modular Terraform in an isolated private VPC, automating 11+ image and document formats with zero-SSH management and ~60s auto-recovery.',
    summary:
      'Zero-trust AWS cloud pipeline provisioning 25 Terraform resources across a private VPC with least-privilege IAM, automated processing for 11+ file formats, zero public exposure, and ~60-second Auto Scaling recovery.',
    category: 'Cloud & DevOps',
    featured: true,
    starred: true,
    year: '2026',
    githubUrl: 'https://github.com/bhargavv2/Aws-Private-Image-Processor',
    previewImage: '/previews/aws-private-image-processor.svg',
    badges: ['Terraform', '25 AWS Resources', 'VPC & IAM', 'SSM', 'Linux'],
    highlights: [
      {
        number: '01',
        title: '25-Resource Private VPC',
        description:
          'Modular Terraform provisions 25 AWS resources across isolated subnets with least-privilege IAM roles and zero public exposure.',
      },
      {
        number: '02',
        title: '11+ File Format Automation',
        description:
          'Processes 11+ image and document formats privately over an AWS S3 VPC Gateway Endpoint at $0 NAT Gateway cost.',
      },
      {
        number: '03',
        title: 'Zero-SSH & ~60s Self-Healing',
        description:
          'Managed portlessly via AWS SSM Session Manager inside an Auto Scaling Group recovering terminated workers in about 60 seconds.',
      },
    ],
    problemStatement:
      'Traditional private-subnet cloud pipelines require pricey NAT Gateways (~$32/mo) or bastion SSH hosts that expand the security perimeter.',
    solutionIdea:
      'Use an AWS VPC S3 Gateway Endpoint for private storage access, AWS Systems Manager (SSM) Session Manager for portless administration, and SSE-S3 encrypted lifecycle buckets.',
    techGroups: [
      { category: 'Terraform Modules', items: ['modules/network', 'modules/storage', 'modules/compute'] },
      { category: 'AWS Services', items: ['VPC Gateway Endpoint', 'EC2 Auto Scaling', 'S3 + Glacier', 'IAM & SSM'] },
      { category: 'Worker Runtime', items: ['Python 3', 'boto3', 'Systemd Daemon', 'Bash Automation'] },
    ],
    architecture: [
      'Network Layer: Custom VPC (10.0.0.0/16), isolated private subnet, and S3 Gateway Endpoint.',
      'Compute Layer: Auto-healing t3.micro Launch Template with least-privilege IAM role and SSM access.',
      'Storage Layer: Raw ingestion bucket and SSE-S3 encrypted processed bucket with public access blocked.',
    ],
    workflow: [
      'Raw images or documents arrive in the ingestion S3 bucket.',
      'Systemd Python daemon polls via private VPC Gateway Endpoint.',
      'Worker watermarks/compresses images or stamps audit headers onto documents.',
      'Output uploads to processed bucket and raw input is purged to keep queues clean.',
    ],
  },
  {
    slug: 'emotion-aware-learning-assistant',
    title: 'Emotion-Aware Learning Assistant',
    eyebrow: 'DEEP LEARNING & GENAI',
    tagline: '86%-accuracy BiLSTM emotion classifier + Gemini personalized study guidance',
    description:
      'Reaches 86% accuracy across 5 learning emotion classes with a TensorFlow BiLSTM model, delivering Gemini study guidance and a 3-chart Streamlit analytics dashboard.',
    summary:
      'Educational AI companion combining a BiLSTM classifier achieving 86% accuracy across 5 emotion classes, Google Gemini personalized study recommendations, and a 3-chart Streamlit analytics dashboard.',
    category: 'AI & ML',
    featured: true,
    starred: true,
    year: '2026',
    githubUrl: 'https://github.com/bhargavv2/Emotion-Aware-Learning-Assistant',
    previewImage: '/dashboards/emotion-3.png',
    dashboardGallery: [
      {
        title: 'Emotion Analytics Dashboard (3 Charts)',
        caption:
          'Interactive Streamlit & Plotly analytics tracking Emotion Distribution, Average Confidence by Emotion, and Academic Field breakdown.',
        image: '/dashboards/emotion-3.png',
      },
      {
        title: 'BiLSTM Emotion Analysis & Confidence Scores',
        caption:
          'Real-time 5-state emotion confidence distribution with mixed-emotion detection across Confused, Frustrated, Bored, Confident, and Curious.',
        image: '/dashboards/emotion-2.png',
      },
      {
        title: 'Learning Challenge Input & Academic Field UI',
        caption:
          'Streamlit student reflection interface feeding the BiLSTM classifier and Google Gemini personalized study coach.',
        image: '/dashboards/emotion-1.png',
      },
    ],
    badges: ['Python', 'TensorFlow', 'BiLSTM (86%)', 'Gemini API', 'Streamlit'],
    highlights: [
      {
        number: '01',
        title: '86% Accuracy BiLSTM Classifier',
        description:
          'Detects 5 emotion classes (Confused, Frustrated, Curious, Confident, Bored) with 86% classification accuracy.',
      },
      {
        number: '02',
        title: 'Adaptive Gemini Coaching',
        description:
          'Integrates Google Gemini API to generate personalized learning recommendations tailored to each detected emotional state.',
      },
      {
        number: '03',
        title: '3-Chart Analytics Dashboard',
        description:
          'Streamlit UI and analytics dashboard featuring 3 interactive charts tracking learner emotion trends and session logs.',
      },
    ],
    problemStatement:
      'Online learning platforms deliver static content without noticing when a learner becomes frustrated, confused, or disengaged.',
    solutionIdea:
      'Analyze learner reflections in real time with a TensorFlow BiLSTM model and condition Google Gemini responses on the student’s emotional state.',
    techGroups: [
      { category: 'Deep Learning & NLP', items: ['TensorFlow', 'BiLSTM Network', 'Text Tokenization'] },
      { category: 'Generative AI', items: ['Google Gemini API', 'Adaptive Prompting'] },
      { category: 'Application & Data', items: ['Python 3.12', 'Streamlit', 'CSV Analytics'] },
    ],
    architecture: [
      'NLP Preprocessing: Cleans and sequences learner input text.',
      'Inference Engine: BiLSTM predicts primary emotion + keyword enhancement detects mixed states.',
      'Guidance Generator: Gemini API creates emotion-tailored explanations and study plans.',
      'Analytics UI: Streamlit renders confidence charts and historical session logs.',
    ],
    workflow: [
      'Student enters a question or reflection describing how they feel about a topic.',
      'BiLSTM model classifies emotional state and computes confidence scores.',
      'Gemini generates tailored study guidance suited to that emotion.',
      'Interaction is logged for trend visualization on the analytics dashboard.',
    ],
  },
  {
    slug: 'smart-parking-slot-booking',
    title: 'Smart Parking Slot Booking',
    eyebrow: 'FULL-STACK MERN WEB APP',
    tagline: 'Real-time parking availability, QR pass confirmations & admin panel',
    description:
      'MERN stack web application enabling live slot discovery, secure JWT authentication, instant booking/cancellation, QR-code entry tickets, and admin lot controls.',
    summary:
      'End-to-end full-stack parking reservation platform built with MongoDB, Express.js, React.js, and Node.js featuring role-based authentication and QR-verified bookings.',
    category: 'Full Stack',
    featured: true,
    year: '2026',
    githubUrl: 'https://github.com/bhargavv2/Smart-Parking-Slot-Booking',
    previewImage: '/previews/smart-parking-slot-booking.svg',
    badges: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
    highlights: [
      {
        number: '01',
        title: 'Live Slot Availability',
        description:
          'Interactive visual slot grid showing real-time occupied and available spaces before reservation.',
      },
      {
        number: '02',
        title: 'QR Booking Confirmations',
        description:
          'Generates instant QR-code passes for reserved slots along with self-service cancellation.',
      },
      {
        number: '03',
        title: 'Secure Auth & Admin Console',
        description:
          'JWT-backed user accounts paired with an intuitive admin dashboard to manage parking lots and reservations.',
      },
    ],
    problemStatement:
      'Urban drivers waste time searching for open parking spaces while lot operators lack digital booking verification and live occupancy visibility.',
    solutionIdea:
      'Deliver a unified MERN reservation portal where drivers lock in slots beforehand with QR passes and administrators manage inventory in real time.',
    techGroups: [
      { category: 'Frontend', items: ['React.js', 'JavaScript', 'Responsive UI'] },
      { category: 'Backend', items: ['Node.js', 'Express.js', 'JWT Authentication'] },
      { category: 'Database', items: ['MongoDB', 'Mongoose Models'] },
    ],
    architecture: [
      'React Client: Interactive slot map, reservation forms, QR ticket view, and admin panel.',
      'Express REST API: Auth middleware, slot locking/booking endpoints, and cancellation handlers.',
      'MongoDB Store: Persists users, parking zones, slot states, and QR booking records.',
    ],
    workflow: [
      'User authenticates via JWT and inspects live open slots.',
      'Driver reserves an available slot and receives a QR booking confirmation.',
      'Slot state updates across the database to prevent double-booking.',
      'Admins monitor utilization and manage slots from the dashboard.',
    ],
  },
  {
    slug: 'pulseos',
    title: 'PulseOS',
    eyebrow: 'OPERATING SYSTEMS TELEMETRY',
    tagline: 'Real-time process dashboard & CPU vs I/O workload classifier',
    description:
      'OS process manager built with Python, Streamlit, psutil, Plotly, and Rich offering live CPU/RAM history, workload heuristics, CSV export, and signal controls.',
    summary:
      'Dual-interface Operating Systems monitor combining a live Streamlit + Plotly web dashboard and a Rich terminal CLI to inspect, classify, and control OS processes.',
    category: 'Systems & DB',
    featured: true,
    year: '2026',
    githubUrl: 'https://github.com/bhargavv2/PulseOs',
    previewImage: '/previews/pulseos.svg',
    badges: ['Python', 'Streamlit', 'psutil', 'Plotly', 'Rich CLI'],
    highlights: [
      {
        number: '01',
        title: 'Per-Core & Memory Telemetry',
        description:
          'Streams real-time CPU utilization, per-core breakdowns, and memory consumption timelines using psutil and Plotly.',
      },
      {
        number: '02',
        title: 'Workload Classification',
        description:
          'Applies heuristic rules over process CPU and I/O counters to tag workloads as CPU-bound or I/O-bound.',
      },
      {
        number: '03',
        title: 'Signal Control & CLI Mode',
        description:
          'Supports safe SIGTERM/SIGKILL process actions, CSV snapshot export, and a Rich-powered terminal companion.',
      },
    ],
    problemStatement:
      'Basic system monitors show raw numbers without classifying whether running processes are CPU-bound or I/O-bound or offering both web and CLI telemetry.',
    solutionIdea:
      'Wrap psutil sampling in a shared Python engine powering both a rich Plotly Streamlit dashboard and a lightweight terminal CLI inspector.',
    techGroups: [
      { category: 'Telemetry & OS', items: ['Python', 'psutil', 'SIGTERM / SIGKILL'] },
      { category: 'Visualization & CLI', items: ['Streamlit', 'Plotly', 'Rich', 'pandas'] },
    ],
    architecture: [
      'Collector Layer: psutil gathers process tree, per-core metrics, and memory statistics.',
      'Classifier Engine: Heuristic evaluator distinguishes CPU-intensive vs I/O-bound behavior.',
      'Presentation Layer: Web UI (`app.py`) and Terminal CLI (`process_manager.py`).',
    ],
    workflow: [
      'Samples active system processes and per-core telemetry at regular intervals.',
      'Computes CPU/RAM time series and applies workload classification labels.',
      'Enables interactive filtering, CSV export, or graceful process termination.',
    ],
  },
  {
    slug: 'cpu-cycle-simulator',
    title: 'CPU Instruction Cycle Simulator',
    eyebrow: 'COMPUTER ARCHITECTURE (8086)',
    tagline: 'Fetch-Decode-Execute-Store simulator in 8086 Assembly & Python',
    description:
      'Models Von Neumann CPU instruction cycles with discrete T0–T5 micro-operations, 16-bit ISA opcodes, and live register tracking (PC, MAR, MDR, IR, AC, Flags).',
    summary:
      'Low-level Computer Organization and Architecture simulator written in 8086 Assembly (NASM/emu8086) alongside a cross-platform Python emulator and static assembly validator.',
    category: 'Systems & DB',
    featured: false,
    year: '2026',
    sourceLabel: 'Local Build',
    previewImage: '/previews/cpu-cycle-simulator.svg',
    badges: ['8086 Assembly', 'NASM', 'Python', 'Von Neumann ISA'],
    highlights: [
      {
        number: '01',
        title: 'Discrete T0–T5 Micro-Ops',
        description:
          'Steps through Fetch (T0–T2), Decode (T3), and Execute/Store (T4–T5) with explicit Register Transfer Language traces.',
      },
      {
        number: '02',
        title: '16-Bit Custom ISA',
        description:
          'Implements 4-bit opcodes and 12-bit addresses supporting LOAD, STORE, ADD, SUB, AND, OR, INC, JMP, JZ, and HLT.',
      },
      {
        number: '03',
        title: 'Static Analyzer & Cross-Runner',
        description:
          'Includes validate_asm.py for 8086 syntax/label checks and sim_engine.py for instant execution on macOS/Linux.',
      },
    ],
    problemStatement:
      'Understanding how instructions move across internal CPU buses and registers (PC, MAR, MDR, IR, AC) is difficult from static textbook diagrams alone.',
    solutionIdea:
      'Build an authentic 8086 Assembly simulator paired with a Python mirror runner and static analyzer so each clock pulse T0–T5 can be stepped interactively.',
    techGroups: [
      { category: 'Low-Level', items: ['8086 Assembly', 'NASM / emu8086', 'DOS COM Binary'] },
      { category: 'Tooling', items: ['Python Emulator', 'Static ASM Validator', 'RTL Modeling'] },
    ],
    architecture: [
      'Control Unit: Sequences T0–T5 clock signals across Fetch, Decode, and Execute.',
      'Register File & ALU: Tracks 16-bit PC, MAR, MDR, IR, AC, plus Zero and Sign flags.',
      '16-Word RAM: Stores machine instruction words and data operands.',
    ],
    workflow: [
      'T0–T2 Fetch: MAR <- PC, MDR <- M[MAR], PC++, IR <- MDR.',
      'T3 Decode: Control Unit splits 4-bit opcode [15:12] and 12-bit operand address [11:0].',
      'T4–T5 Execute: Fetches operand into MDR, executes ALU operation into AC, and updates Z/S flags.',
    ],
  },
  {
    slug: 'taskflow-api',
    title: 'TaskFlow API',
    eyebrow: 'FASTAPI & JWT SECURITY',
    tagline: 'Authenticated task management REST service with RBAC & SQLAlchemy',
    description:
      'FastAPI REST API featuring secure user registration/login, JWT token authentication, user/admin role-based access control, and SQLAlchemy persistence.',
    summary:
      'Backend task management service built with FastAPI, Pydantic validation, hashed credentials, JWT bearer auth, and SQLAlchemy ORM supporting both SQLite and PostgreSQL.',
    category: 'Full Stack',
    featured: false,
    year: '2026',
    githubUrl: 'https://github.com/bhargavv2/Taskmanager',
    previewImage: '/previews/taskflow-api.svg',
    badges: ['Python', 'FastAPI', 'JWT', 'SQLAlchemy', 'RBAC'],
    highlights: [
      {
        number: '01',
        title: 'JWT & Password Hashing',
        description:
          'Stateless bearer token authentication with salted password hashing for safe credential storage.',
      },
      {
        number: '02',
        title: 'Role-Based Access Control',
        description:
          'Enforces strict permission boundaries separating regular users from administrative task operations.',
      },
      {
        number: '03',
        title: 'Flexible ORM Backend',
        description:
          'SQLAlchemy models allow seamless switching between local SQLite development and production PostgreSQL.',
      },
    ],
    problemStatement:
      'Multi-user task services need clean separation between user-owned records and admin-level governance without bloated boilerplate.',
    solutionIdea:
      'Leverage FastAPI dependency injection to enforce JWT verification and RBAC guards declaratively on every route.',
    techGroups: [
      { category: 'Backend Framework', items: ['Python', 'FastAPI', 'Pydantic'] },
      { category: 'Security & Data', items: ['JWT Tokens', 'RBAC', 'SQLAlchemy', 'PostgreSQL / SQLite'] },
    ],
    architecture: [
      'Auth Layer: Registration, hashed password verification, and JWT issuance.',
      'RBAC Middleware: Dependency guards validating user identity and role scopes.',
      'Persistence Layer: SQLAlchemy ORM session management.',
    ],
    workflow: [
      'User registers and obtains a signed JWT access token.',
      'Protected routes decode token claims and verify user/admin permissions.',
      'CRUD operations persist validated tasks to SQLAlchemy.',
    ],
  },
  {
    slug: 'real-estate-system',
    title: 'Real Estate Property System',
    eyebrow: 'JAVA 17 & MS SQL SERVER',
    tagline: 'Role-based property listing platform with PBKDF2 security & DAO layer',
    description:
      'Java 17 Maven application backed by Microsoft SQL Server via JDBC supporting Buyer, Seller, and Admin workflows with salted PBKDF2-HMAC-SHA256 auth.',
    summary:
      'Structured Java 17 enterprise console platform using JDBC prepared statements, clean DAO abstractions, salted cryptographic hashing, and comprehensive engineering documentation.',
    category: 'Full Stack',
    featured: false,
    year: '2026',
    githubUrl: 'https://github.com/bhargavv2/Real-Estate-Project',
    previewImage: '/previews/real-estate-system.svg',
    badges: ['Java 17', 'Maven', 'MS SQL Server', 'JDBC', 'PBKDF2'],
    highlights: [
      {
        number: '01',
        title: 'Buyer, Seller & Admin Flows',
        description:
          'Dedicated capabilities for browsing listings, publishing property details, and administrative moderation.',
      },
      {
        number: '02',
        title: 'PBKDF2-HMAC-SHA256 Auth',
        description:
          'Protects user credentials with salted cryptographic key derivation inside Java security utilities.',
      },
      {
        number: '03',
        title: 'Prepared-Statement DAOs',
        description:
          'Parameterized JDBC queries eliminate SQL injection risks while cleanly isolating database logic.',
      },
    ],
    problemStatement:
      'Console database applications often mix SQL strings with UI code and store weak password hashes.',
    solutionIdea:
      'Separate data access behind parameterized DAO classes and enforce PBKDF2-HMAC-SHA256 authentication across Buyer, Seller, and Admin roles.',
    techGroups: [
      { category: 'Language & Build', items: ['Java 17', 'Maven'] },
      { category: 'Database & Security', items: ['Microsoft SQL Server', 'JDBC', 'PBKDF2-HMAC-SHA256'] },
    ],
    architecture: [
      'Role Controllers: Separate menu flows for Buyer, Seller, and Admin.',
      'Security Utility: Salted PBKDF2-HMAC-SHA256 password generation and verification.',
      'DAO Persistence: JDBC prepared statements targeting Microsoft SQL Server.',
    ],
    workflow: [
      'User authenticates with PBKDF2-verified credentials.',
      'Role determines accessible property search, listing creation, or admin auditing tools.',
      'DAO executes parameterized SQL Server updates and queries.',
    ],
  },
  {
    slug: 'elitevideo-dbms',
    title: 'EliteVideo DBMS',
    eyebrow: 'RELATIONAL DATABASE DESIGN',
    tagline: 'Normalized SQL schema & analytical rental queries for video store operations',
    description:
      'Relational SQL database system modeling members, balances, movie genres, copy inventory, rental transactions, pricing tiers, and late-fee analytics.',
    summary:
      'Normalized SQL database schema and query suite powering multi-table joins, break-even rental calculations, overdue tracking, and customer balance audits.',
    category: 'Systems & DB',
    featured: false,
    year: '2026',
    githubUrl: 'https://github.com/bhargavv2/EliteVideo',
    previewImage: '/previews/elitevideo-dbms.svg',
    badges: ['SQL', 'Relational Schema', 'Joins & Aggregations'],
    highlights: [
      {
        number: '01',
        title: 'Normalized 6-Table Design',
        description:
          'Models Membership, Rental, DetailRental, Video, Movie, and Price entities with clear primary/foreign keys.',
      },
      {
        number: '02',
        title: 'Overdue & Late-Fee Joins',
        description:
          'Multi-table joins track actual return dates against due dates across individual video copy IDs.',
      },
      {
        number: '03',
        title: 'Financial Analytics Queries',
        description:
          'Computes per-genre cost averages and break-even rental counts (`Movie_cost / Price_rentfee`).',
      },
    ],
    problemStatement:
      'Inventory rental systems require strict referential integrity between titles, physical copies, pricing tiers, and line-item rental dates.',
    solutionIdea:
      'Design a normalized relational schema paired with analytical SQL queries for profitability and overdue inventory tracking.',
    techGroups: [
      { category: 'Database', items: ['SQL', 'Relational Algebra', 'Multi-Table Joins'] },
    ],
    architecture: [
      'Core Entities: Membership -> Rental -> DetailRental -> Video -> Movie -> Price.',
      'Analytical Layer: Aggregations, string pattern filters, and break-even projections.',
    ],
    workflow: [
      'Members check out specific physical video copies tracked via DetailRental.',
      'Pricing codes link movie titles to rental fees and overdue rate calculations.',
      'Analytical queries surface overdue returns and genre cost metrics.',
    ],
  },
  {
    slug: 'ipl-statistic-analyzer',
    title: 'IPL Statistic Analyzer',
    eyebrow: 'PYTHON DATA ANALYTICS',
    tagline: 'Cricket player & match performance analysis engine in Python',
    description:
      'Python-based cricket analytics project processing IPL match and player statistics to evaluate scoring rates, consistency, and team trends.',
    summary:
      'Data analysis toolkit written in Python for slicing IPL player metrics, strike-rate comparisons, and match-level performance summaries.',
    category: 'AI & ML',
    featured: false,
    year: '2026',
    githubUrl: 'https://github.com/bhargavv2/IPL-STATISTIC-ANALYZER',
    previewImage: '/previews/ipl-statistic-analyzer.svg',
    badges: ['Python', 'Data Analytics', 'Statistics'],
    highlights: [
      {
        number: '01',
        title: 'Player Performance Metrics',
        description:
          'Computes batting strike rates, averages, and run-scoring consistency across datasets.',
      },
      {
        number: '02',
        title: 'Team & Match Comparisons',
        description:
          'Aggregates historical match outcomes and head-to-head statistics in Python.',
      },
      {
        number: '03',
        title: 'Clean Analytical Scripts',
        description:
          'Structured Python workflows making sports data querying repeatable and fast.',
      },
    ],
    problemStatement:
      'Raw ball-by-ball and match cricket datasets need clean aggregation scripts to extract actionable player and team insights.',
    solutionIdea:
      'Build a modular Python statistics analyzer to parse cricket data and summarize key batting, bowling, and team KPIs.',
    techGroups: [
      { category: 'Analytics', items: ['Python', 'Statistical Aggregation'] },
    ],
    architecture: [
      'Ingestion: Loads match and player statistical records.',
      'Aggregation Engine: Computes comparative metrics and performance rankings.',
    ],
    workflow: [
      'Ingests cricket statistics datasets.',
      'Filters by player, season, or team criteria.',
      'Outputs comparative strike rates, averages, and summaries.',
    ],
  },
  {
    slug: 'simulation-engine',
    title: 'C Simulation Suite',
    eyebrow: 'ALGORITHMIC SIMULATION IN C',
    tagline: 'Discrete-state modeling and deterministic simulation logic in C',
    description:
      'Foundational C programming project exploring state transitions, iterative modeling, and deterministic system simulations.',
    summary:
      'Core C systems repository implementing structured algorithmic simulation workflows with minimal overhead and deterministic state evolution.',
    category: 'Systems & DB',
    featured: false,
    year: '2025',
    githubUrl: 'https://github.com/bhargavv2/simulation',
    previewImage: '/previews/simulation-engine.svg',
    badges: ['C', 'Algorithms', 'Simulation'],
    highlights: [
      {
        number: '01',
        title: 'State-Transition Modeling',
        description:
          'Implements step-by-step deterministic simulation loops in pure C.',
      },
      {
        number: '02',
        title: 'Low-Overhead Execution',
        description:
          'Compiles directly to native machine code with zero external runtime dependencies.',
      },
      {
        number: '03',
        title: 'Modular C Design',
        description:
          'Clean separation between state initialization, transition logic, and terminal output.',
      },
    ],
    problemStatement:
      'Modeling iterative processes cleanly requires strict control over state memory and execution order.',
    solutionIdea:
      'Implement deterministic simulation loops in C to model state progression predictably.',
    techGroups: [
      { category: 'Systems', items: ['C Language', 'GCC', 'Algorithms'] },
    ],
    architecture: [
      'Init Routine: Sets initial simulation parameters and state structures.',
      'Step Loop: Updates state transitions and logs convergence results.',
    ],
    workflow: [
      'Initialize system state variables.',
      'Run deterministic transition iterations.',
      'Output final metrics and trace logs.',
    ],
  },
  {
    slug: 'c-systems-lab',
    title: 'C Systems Lab (project.ccc)',
    eyebrow: 'C LANGUAGE FOUNDATIONS',
    tagline: 'Core C memory management, pointers, and structured systems exercises',
    description:
      'Collection of foundational C programs demonstrating pointers, data structures, control flow, and procedural problem solving.',
    summary:
      'Early C systems codebase establishing strong fundamentals in memory layout, pointers, and algorithmic problem solving.',
    category: 'Systems & DB',
    featured: false,
    year: '2025',
    githubUrl: 'https://github.com/bhargavv2/project.ccc',
    previewImage: '/previews/c-systems-lab.svg',
    badges: ['C', 'Pointers', 'Data Structures'],
    highlights: [
      {
        number: '01',
        title: 'Memory & Pointers',
        description:
          'Explores stack/heap behavior, pointer arithmetic, and structured C types.',
      },
      {
        number: '02',
        title: 'Procedural Design',
        description:
          'Breaks algorithmic problems into reusable C functions and clean CLI inputs.',
      },
      {
        number: '03',
        title: 'Compiler Discipline',
        description:
          'Built directly in standard C to cement low-level software engineering fundamentals.',
      },
    ],
    problemStatement:
      'Strong cloud and systems engineering starts with mastering how memory, pointers, and procedural logic work close to the metal.',
    solutionIdea:
      'Build a structured suite of C programs covering core data structures and algorithmic patterns.',
    techGroups: [
      { category: 'Foundations', items: ['C99', 'Pointers & Memory', 'CLI I/O'] },
    ],
    architecture: [
      'Modular C files organized inside the project source tree.',
    ],
    workflow: [
      'Compile C sources with GCC.',
      'Execute interactive CLI exercises and verify output.',
    ],
  },
];
