export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'cloud' | 'brain' | 'server' | 'layout' | 'database' | 'terminal';
  skills: string[];
}

export interface ExperienceItem {
  period: string;
  title: string;
  organization: string;
  subline: string;
  summary: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  cgpa: string;
  details: string;
}

export interface CertificationItem {
  eyebrow: string;
  title: string;
  description: string;
  credentialId?: string;
  verifyUrl?: string;
  projectPath?: string;
  projectLabel?: string;
  certificateImage: string;
  badgeImage?: string;
  year: string;
  featured?: boolean;
  iconName: 'cloud' | 'sparkles' | 'code' | 'award';
}

export interface AchievementItem {
  badge: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  projectPath?: string;
  githubUrl?: string;
  demoUrl?: string;
  year: string;
}

export interface EngineeringPillar {
  eyebrow: string;
  title: string;
  description: string;
  year: string;
  iconName: 'shield' | 'cpu' | 'layers';
}

export const PROFILE = {
  name: 'Bhargav Tanguturi',
  handle: 'bhargavtanguturi',
  monogram: 'BT',
  location: 'Guntur, Andhra Pradesh, India',
  eyebrow: 'AWS CERTIFIED SOLUTIONS ARCHITECT – ASSOCIATE',
  hackathonBadge: 'HACKWITHHYDERABAD NATIONAL FINALIST',
  tagline: 'Building Intelligent Systems. Automating Everything.',
  bio: 'Engineering scalable solutions across Cloud, DevOps, Agentic AI and Full-Stack Development. Leveraging Orca to orchestrate AI agents, automate complex workflows and turn ideas into intelligent systems.',
  email: 'bhargavtanguturi2@gmail.com',
  phone: '+91 9346591636',
  languages: ['Telugu', 'English', 'Hindi'],
  githubUrl: 'https://github.com/bhargavv2',
  githubUsername: 'bhargavv2',
  linkedinUrl: 'https://www.linkedin.com/in/bhargav-tanguturi-5b36b6240',
  marqueeTech: [
    'AWS Solutions Architect',
    'Orca',
    'Agentic AI',
    'Terraform',
    'AWS',
    'Kubernetes',
    'Docker',
    'Python',
    'Go',
    'TypeScript',
    'Next.js',
    'PostgreSQL',
    'DynamoDB',
    'Three.js',
    'Amazon Bedrock',
    'Java',
  ],
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    period: 'Jan — May 2026',
    title: 'Semester Abroad Programme',
    organization: 'INTI International University, Malaysia',
    subline: 'CGPA: 8.3 • SRM University-AP Academic Exchange',
    summary:
      'Completed the international Semester Abroad & Student Mobility Programme in Malaysia with an 8.3 CGPA across computer science coursework and global collaboration.',
  },
  {
    period: 'May — Jul 2026',
    title: 'Google Cloud Generative AI Virtual Internship',
    organization: 'SmartBridge × APSCHE × Google for Developers',
    subline: '2-Month (120 Hours) Virtual Internship • ID: VIP-GENAI-2026-0576',
    summary:
      'Completed an intensive 120-hour virtual internship focused on Generative AI workflows on Google Cloud, prompt engineering, and applied LLM integration.',
  },
  {
    period: 'Sep — Nov 2026',
    title: 'AWS Certified Solutions Architect – Associate',
    organization: 'Amazon Web Services (AWS)',
    subline: 'Validation: dbcf53ed403d4cc3a1406edbe7e97fe6 • Valid Nov 2026 — Nov 2029',
    summary:
      'Completed intensive AWS architecture preparation from September to November 2026 and earned the AWS Certified Solutions Architect – Associate credential validating resilient, cost-optimized, zero-trust VPC, compute, IAM, and storage designs.',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    period: '2024 — 2028',
    degree: 'B.Tech in Computer Science and Engineering (Cloud Computing)',
    institution: 'SRM University-AP, Andhra Pradesh, India',
    cgpa: 'CGPA: 8.0',
    details:
      'Specializing in Cloud Computing with focus on AWS Architecture, DevOps, Operating Systems, Computer Architecture, DBMS, and Advanced DSA.',
  },
  {
    period: 'Jan — May 2026',
    degree: 'Semester Abroad & Student Mobility Programme',
    institution: 'INTI International University, Malaysia',
    cgpa: 'CGPA: 8.3',
    details:
      'Completed international semester abroad coursework in Malaysia; Student Mobility Programme certified by Pro Vice-Chancellor Prof. Dr. Goh Khang Wen.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    eyebrow: 'AMAZON WEB SERVICES (AWS) • CREDLY VERIFIED',
    title: 'AWS Certified Solutions Architect – Associate',
    description:
      'Validated expertise in designing resilient, high-performing, cost-optimized, and zero-trust distributed architectures across AWS compute, networking, VPC, IAM, and storage services.',
    credentialId: 'dbcf53ed403d4cc3a1406edbe7e97fe6',
    verifyUrl: 'https://aws.amazon.com/verification',
    certificateImage: '/certs/aws-saa-cert.png',
    badgeImage: '/aws-saa-badge.png',
    year: 'Nov 2026 — Nov 2029',
    featured: true,
    iconName: 'cloud',
  },
  {
    eyebrow: 'META × COURSERA (10 COURSES)',
    title: 'Meta Full Stack Developer Specialization',
    description:
      'Completed all 10 courses covering HTML, CSS, JavaScript, Version Control, React Basics, Advanced React, Python, Back-End Databases, Django Web Framework, and APIs.',
    credentialId: 'DAKQR4MR5TOW',
    verifyUrl: 'https://coursera.org/verify/specialization/DAKQR4MR5TOW',
    certificateImage: '/certs/meta-fullstack.png',
    year: 'June 2026',
    iconName: 'code',
  },
  {
    eyebrow: 'SMARTBRIDGE × APSCHE × GOOGLE FOR DEVELOPERS',
    title: 'SmartBridge Certified Generative AI (Google Cloud)',
    description:
      'Completed the 2-month (120 hours) Short-Term Virtual Internship Program on Google Cloud Generative AI organized by SmartBridge Educational Services in collaboration with APSCHE.',
    credentialId: 'VIP-GENAI-2026-0576',
    certificateImage: '/certs/smartbridge-genai.png',
    year: 'July 2026',
    iconName: 'sparkles',
  },
  {
    eyebrow: 'INTI INTERNATIONAL UNIVERSITY, MALAYSIA',
    title: 'Semester Abroad & Student Mobility Programme',
    description:
      'Awarded Certificate of Completion for the international Student Mobility Programme (12 January 2026 – 10 May 2026) in Malaysia.',
    certificateImage: '/certs/inti-mobility.jpg',
    year: 'April 2026',
    iconName: 'award',
  },
  {
    eyebrow: 'WEMAKEDEVS × AWS BUILDER CENTER',
    title: 'Winter Hacks — Bharat Builds Tour',
    description:
      'Built BathSafe — our 68-resource AWS Serverless & IoT elder bathroom safety and CO hazard platform — for Winter Hacks (Event 03 of the Bharat Builds Tour) by WeMakeDevs in collaboration with AWS Builder Center.',
    credentialId: 'PFTHNRXTP7',
    projectPath: '/projects/bathsafe',
    projectLabel: 'BathSafe',
    certificateImage: '/certs/wemakedevs-winter-hacks.jpg',
    year: 'Dec 2026 (17–20 Dec)',
    iconName: 'cloud',
  },
  {
    eyebrow: 'UNSTOP IGNITERS CLUB × SRM UNIVERSITY-AP',
    title: 'Coding in Christmas — SRM University-AP',
    description:
      'Awarded Certificate of Participation for competing in Coding in Christmas organized by the Unstop Igniters Club at SRM University, Amaravati.',
    certificateImage: '/certs/coding-in-christmas.png',
    year: 'Dec 2026 (26–27 Dec)',
    iconName: 'code',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    badge: 'National Finalist',
    eyebrow: 'HACK WITH HYDERABAD • MICROSOFT OFFICE, HYDERABAD',
    title: 'Hack With Hyderabad — National Finalist',
    subtitle: 'Top 50 teams among 22,000 participants at Hack With Hyderabad, hosted at Microsoft Office, Hyderabad · ScarTrace',
    description:
      'Selected in the Top 50 teams among 22,000 participants at Hack With Hyderabad, hosted at Microsoft Office, Hyderabad. Built ScarTrace, an autonomous multi-agent supply-chain quality & memory platform pairing Hindsight Cloud 3-hop memory, calibrated entity resolution, UCI SECOM telemetry, temporal policy gates, hybrid NLI hallucination verification (1.0000 F1), idempotent Q-learning, and a 5-agent Band AI mesh achieving 0.9908 F1 across a 780-scenario evaluation suite.',
    tags: ['Top 50 / 22,000 Participants', 'Microsoft Office, Hyderabad', 'National Finalist', 'ScarTrace', '0.9908 F1 (780 Eval)'],
    projectPath: '/projects/scartrace',
    githubUrl: 'https://github.com/bhargavv2/scartrace',
    demoUrl: 'https://scartrace.vercel.app',
    year: '2026',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cloud-iac',
    title: 'Cloud Computing & IaC',
    iconName: 'cloud',
    skills: ['AWS', 'Terraform'],
  },
  {
    id: 'devops-systems',
    title: 'DevOps & Systems',
    iconName: 'terminal',
    skills: ['Docker', 'Kubernetes', 'Linux', 'Git', 'CI/CD'],
  },
  {
    id: 'genai-automation',
    title: 'Generative AI & Automation',
    iconName: 'brain',
    skills: [
      'Generative AI',
      'Agentic AI',
      'Orca',
      'Multi-Agent Orchestration',
      'Workflow Automation',
    ],
  },
  {
    id: 'programming-fullstack',
    title: 'Programming & Full-Stack',
    iconName: 'server',
    skills: ['Python', 'Go', 'Java', 'TypeScript', 'Next.js'],
  },
  {
    id: 'databases',
    title: 'Databases',
    iconName: 'database',
    skills: ['PostgreSQL', 'SQL', 'DynamoDB'],
  },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    eyebrow: 'AUTONOMOUS INFRASTRUCTURE',
    title: 'Deterministic Guardrails',
    description:
      'In both CostPilot and KubeHeal AI, LLMs only reason and explain while deterministic AST code validates every HCL or YAML edit before opening a PR.',
    year: '2026',
    iconName: 'shield',
  },
  {
    eyebrow: 'CLOUD SECURITY & COST',
    title: 'Zero-Trust & Free-Tier Craft',
    description:
      'Provisioned 25+ AWS resources in private VPCs using S3 Gateway Endpoints and SSM Session Manager — eliminating NAT fees and inbound SSH ports.',
    year: '2026',
    iconName: 'layers',
  },
  {
    eyebrow: 'FULL-STACK TO SILICON',
    title: 'End-to-End Engineering',
    description:
      'Spanning 8086 CPU instruction cycles and OS process schedulers up to Next.js/Django/MERN apps, FastAPI microservices, and multi-region cloud platforms.',
    year: '2025–2026',
    iconName: 'cpu',
  },
];
