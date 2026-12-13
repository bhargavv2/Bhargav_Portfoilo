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
    eyebrow: 'AUTONOMOUS CLOUD FINOPS',
    tagline: 'Multi-region AWS FinOps, Well-Architected GitOps & Gemini AI Advisor platform',
    description:
      'Multi-region AWS cost scanner with a Gemini-powered AWS Improvement Chatbot, Well-Architected Terraform PRs, AES-256-GCM/RBAC security, and 56 automated tests.',
    summary:
      'Multi-tenant AWS cost optimization & Well-Architected GitOps platform featuring a Google Gemini Free + rules-based AWS Improvement Chatbot (/api/chat with 500-entry LRU cache & scope guard), 6-table PostgreSQL store across 16 Next.js routes (8 UI, 8 API), AES-256-GCM/RBAC/DDoS hardening, HPA scaling (3–50 pods), and 56 automated tests.',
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
          'Streaming ChatGPT-style advisor drawer (/api/chat) backed by Google Gemini Free API + deterministic rules engine, 500-entry LRU cache, Clear Chat, scope guard, and live secret redaction.',
        image: '/dashboards/costpilot-chatbot.png',
      },
      {
        title: 'AWS Well-Architected & Trusted Advisor Redesign',
        caption:
          'Evaluates Cost, Performance, Reliability, and Security upgrades (-58.5% spend reduction, 96/100 Well-Architected Score) with Terraform PR generation.',
        image: '/dashboards/costpilot-architecture.png',
      },
    ],
    badges: ['Terraform', 'Kubernetes', 'Gemini AI Chatbot', 'Amazon Bedrock', 'Next.js', 'PostgreSQL'],
    highlights: [
      {
        number: '01',
        title: 'AWS Improvement AI Chatbot',
        description:
          'Streaming ChatGPT-style advisor (/api/chat) powered by Google Gemini Free API + deterministic rules engine, 500-entry LRU cache, scope guard, and live secret redaction.',
      },
      {
        number: '02',
        title: 'Well-Architected AI & GitOps Guardrails',
        description:
          'Scans EC2, EBS, EIP, NAT Gateway, and RDS across AWS regions; Claude (Bedrock) & Gemini propose redesigns while deterministic HCL fixers open validated Terraform PRs.',
      },
      {
        number: '03',
        title: '10k-User Security & 56 Automated Tests',
        description:
          'AES-256-GCM Role ARN encryption, NextAuth 8h JWT + RBAC, sliding-window DDoS limiter, Kubernetes HPA (3–50 pods), encrypted DR backups, and 56 Python + TS tests.',
      },
    ],
    problemStatement:
      'Multi-region AWS accounts accumulate idle EC2, EBS, EIP, NAT Gateway, and RDS waste, while engineering teams need instant cloud-cost guidance without leaking account secrets or letting LLMs run destructive CLI deletions.',
    solutionIdea:
      'Pair a strict-scoped Gemini + rules-engine AI Advisor chatbot and Bedrock Well-Architected analyzer with deterministic Terraform PR validation, AES-256-GCM/RBAC security, and DDoS rate limiting — terraform apply executes strictly post-merge.',
    techGroups: [
      { category: 'Cloud & Infra', items: ['Terraform 1.5+', 'AWS (EC2, EBS, EIP, NAT, RDS)', 'Kubernetes HPA (3–50 pods)', 'GitHub Actions OIDC'] },
      { category: 'AI & Chatbot', items: ['Google Gemini Free API', 'Amazon Bedrock (Claude)', 'Scope Guard & 500-LRU Cache', '56 Tests (Python + TS)'] },
      { category: 'Web, DB & Security', items: ['Next.js 14 (16 Routes)', 'PostgreSQL (6 Tables)', 'AES-256-GCM / scrypt / RBAC', 'Sliding-Window DDoS Limiter'] },
    ],
    architecture: [
      'Multi-Region Scanner & 6-Table PostgreSQL: Read-only Boto3 sweep feeding 6 normalized PostgreSQL tables (accounts, scans, findings, recommendations, well_architected_reviews, audit_log) across 16 Next.js routes.',
      'AWS Improvement AI Chatbot (/api/chat): Streaming ChatGPT-style advisor backed by Google Gemini Free API (gemini-2.5-flash / 2.0-flash), 10-intent deterministic rules fallback, 500-entry LRU cache, and Clear Chat.',
      'Defense-in-Depth & 10k-User Scale: AES-256-GCM Role ARN encryption, salted scrypt + 8h HttpOnly JWT RBAC, SQLi/SSRF guards, sliding-window DDoS rate limiter, Kubernetes HPA (3–50 pods), and encrypted pg_dump DR scripts.',
      'Deterministic GitOps PRs: Bedrock & Gemini analyze telemetry while Python Regex/AST fixers validate HCL edits with terraform fmt/validate/plan; apply runs strictly post-human-merge.',
    ],
    workflow: [
      'Kubernetes CronJobs scan multi-region AWS resources and persist masked telemetry into PostgreSQL.',
      'Users query the AWS Improvement Chatbot for EC2/EBS/RDS savings or expansion architecture; the scope guard and redactor mask ARNs, keys, IPs, and URIs before calling Gemini or rules fallback.',
      'Deterministic safety guardrails check protected=true locks, CPU thresholds, and forbidden resource prefixes before editing HCL and running terraform validate.',
      'Agent opens a human-reviewed Terraform PR with rollback notes; merging triggers GitHub Actions terraform apply and updates PostgreSQL audit logs.',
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
    starred: true,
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
    githubUrl: 'https://github.com/bhargavv2/dbms',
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
