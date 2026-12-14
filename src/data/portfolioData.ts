export interface ProjectCaseStudy {
  slug: 'snhop' | 'opd' | 'ekadanta' | 'aura-hr';
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  status: string;
  isFlagship?: boolean;
  isInProgress?: boolean;
  liveUrl: string;
  tagline: string;
  intro: string;
  problem: string;
  solution: string;
  disclaimer?: string;
  features: { title: string; detail: string }[];
  implementation: string[];
  techStack: string[];
  mockupType: 'snhop' | 'ayuva' | 'ekadanta' | 'aurahr';
  accentBg: string;
}

export const PERSONAL_INFO = {
  name: 'KURRA PAVAN',
  displayName: 'Kurra Pavan',
  monogram: '// KP',
  headline: 'Building Digital Experiences Through Code & Creativity.',
  description:
    'Computer Science graduate passionate about developing practical digital products, thoughtful interfaces, and technology-driven solutions.',
  email: 'pavankurra555@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pavan-kurra/',
  github: 'https://github.com/pavankurra-lpu',
  resumeUrl: '/Kurra_Pavan_Resume.pdf',
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'snhop',
    index: '01',
    title: 'Smart National Highway Operations Platform',
    shortTitle: 'SNHOP',
    category: 'Simulation Platform • Flagship',
    status: 'Live Simulation',
    isFlagship: true,
    liveUrl: 'https://smart-national-highway-operations-p.vercel.app/',
    tagline: 'Unified highway management workflows, traveller services, and command operations.',
    intro:
      'A unified highway operations platform that simulates India’s national highway management workflows—combining traveller services, FASTag wallet simulation, interactive mapping, vehicle tracking, and emergency operations in a single digital environment.',
    problem:
      'Highway travellers and operations teams interact with fragmented touchpoints—toll estimation, route navigation, plaza identification, emergency SOS, and corridor monitoring typically live in disconnected interfaces.',
    solution:
      'SNHOP models both sides of the highway ecosystem in one cohesive gateway: a Citizen Transit Traveller Portal and a Level-4 Operations Control interface, demonstrating how telemetry, route toll calculations, and alert workflows can operate together.',
    disclaimer:
      'Simulation Notice: SNHOP is explicitly built as a technical simulation project. It is not an official NHAI deployment, does not process real FASTag payments, and does not contact real emergency services.',
    features: [
      {
        title: 'FASTag Wallet & Toll Simulation',
        detail: 'Simulated wallet balance management and plaza-level toll transaction tracking.',
      },
      {
        title: 'Interactive Maps & Route Planning',
        detail: 'Route planning with interactive highway mapping and corridor visualization.',
      },
      {
        title: 'Toll Plaza Identification & Cost Estimation',
        detail: 'Identifies plazas along planned routes and estimates total route-based toll charges.',
      },
      {
        title: 'Vehicle Journey Tracking',
        detail: 'Simulated live vehicle transit progress across highway segments.',
      },
      {
        title: 'Emergency SOS & Dispatch Workflows',
        detail: 'Structured SOS trigger and simulated dispatch response interface.',
      },
      {
        title: 'Admin Operations & Highway Alerts',
        detail: 'Centralized operations dashboard for monitoring corridor status and highway alerts.',
      },
    ],
    implementation: [
      'Dual-mode gateway architecture separating Traveller Portal and Operations Control views',
      'Interactive map integration paired with route-based toll plaza calculation logic',
      'Modular frontend state for simulated wallet, journey telemetry, and SOS alert states',
      'Deployed on Vercel with responsive dark-command UI',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS', 'Interactive Maps', 'Vercel'],
    mockupType: 'snhop',
    accentBg: '#121520',
  },
  {
    slug: 'opd',
    index: '02',
    title: 'Hospital OPD Management Platform',
    shortTitle: 'AYUVA Health',
    category: 'Healthcare Web Application',
    status: 'Live Web App',
    liveUrl: 'https://opd-rosy.vercel.app/login',
    tagline: 'Multiple hospital files. One unified application.',
    intro:
      'A hospital-focused digital application designed to consolidate scattered hospital-related files, records, and outpatient workflows into a single organized platform.',
    problem:
      'Outpatient departments often rely on separate physical files and disconnected processes for patient details, visit records, and follow-up tracking—slowing down both patients and staff.',
    solution:
      'AYUVA Health brings multiple hospital-related records and outpatient workflows into one unified application with role-focused entry points for patients, new registrations, and staff & doctors.',
    features: [
      {
        title: 'Centralized Hospital Information',
        detail: 'Brings clinic timings, helpline access, and outpatient information into one view.',
      },
      {
        title: 'Organized Hospital Records',
        detail: 'Replaces scattered files with unified access to hospital-related records in one app.',
      },
      {
        title: 'Patient-Related Workflows',
        detail: 'Structured entry for Patient Login, New Registration, and Staff & Doctors.',
      },
      {
        title: 'Follow-Up Management',
        detail: 'Keeps ongoing outpatient follow-ups organized within the same digital platform.',
      },
    ],
    implementation: [
      'Clean healthcare-first UI with clear contrast and approachable teal visual hierarchy',
      'Multi-tab authentication gateway (Patient Login, New Register, Staff & Doctors)',
      'Structured feature cards for OPD queues, prescriptions, lab reports, and medicine tracking',
      'Hosted on Vercel for instant browser access',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS', 'Web Portal UI', 'Vercel'],
    mockupType: 'ayuva',
    accentBg: '#0E2224',
  },
  {
    slug: 'ekadanta',
    index: '03',
    title: 'Ekadanta Digital Solutions',
    shortTitle: 'Ekadanta',
    category: 'Digital Solutions & Brand Web',
    status: 'Live Website',
    liveUrl: 'https://ekadanta-digital-solutions.vercel.app/',
    tagline: 'Business growth architecture, service clarity, and conversion-focused web design.',
    intro:
      'A digital solutions and performance-marketing website crafted to present modern digital services, growth strategy, and direct client conversion flows with an editorial ivory-and-gold aesthetic.',
    problem:
      'Service businesses need more than a generic brochure—they need clear service architecture, immediate credibility, and frictionless paths for prospective clients to request an audit or start a conversation.',
    solution:
      'Designed a conversion-oriented web experience with structured service sections, editorial serif typography, clear pricing/audit navigation, and direct WhatsApp & marketing-plan calls to action.',
    features: [
      {
        title: 'SEO & Generative Engine Optimization (GEO)',
        detail: 'Positioned for both traditional search visibility and AI-era answer engines.',
      },
      {
        title: 'Performance Ads & Social Strategy',
        detail: 'Dedicated service architecture for Meta Ads, Google Ads, and social content.',
      },
      {
        title: 'Website Design & WhatsApp Automation',
        detail: 'High-converting web experiences paired with automated WhatsApp client flows.',
      },
      {
        title: 'Brand Identity & Video Production',
        detail: 'Cohesive design systems and short-form video/reels production offerings.',
      },
    ],
    implementation: [
      'Editorial typography pairing with warm ivory-and-gold brand palette',
      'Conversion-focused hero and announcement bar with direct WhatsApp & Free Audit CTAs',
      'Modular service, pricing, and tools navigation structure',
      'Responsive layout deployed on Vercel',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Responsive UI', 'Vercel'],
    mockupType: 'ekadanta',
    accentBg: '#1A1610',
  },
  {
    slug: 'aura-hr',
    index: '04',
    title: 'Aura HR — Employee Management Concept',
    shortTitle: 'Aura HR',
    category: 'Internal Business Tool Concept',
    status: 'IN PROGRESS — EARLY PROTOTYPE',
    isInProgress: true,
    liveUrl: 'https://hr-employee-dashboard-navy.vercel.app/',
    tagline: 'Experimental HR and employee management dashboard interface under active iteration.',
    intro:
      'An experimental HR and employee management dashboard concept built to explore internal business tooling, role-based portal entry, and clean management UI patterns.',
    problem:
      'Internal HR tools are often cluttered and dated. This prototype explores how a focused, calm, midnight-navy interface can structure administrative and employee entry flows.',
    solution:
      'Created an early-stage portal foundation featuring role-aware entry (Admin and Employee accounts) and a refined dark-navy & gold visual system as a sandbox for future HR modules.',
    disclaimer:
      'Work in Progress: Aura HR is an early prototype and experimental concept—not a finished or production-ready HR platform.',
    features: [
      {
        title: 'Focused Portal Entry',
        detail: 'Minimalist authentication screen with Admin and Employee role demo access.',
      },
      {
        title: 'Internal Tooling Aesthetic',
        detail: 'Midnight-navy and gold visual language designed for clarity and low visual fatigue.',
      },
      {
        title: 'Iterative Architecture',
        detail: 'Structured as an evolving frontend prototype for employee management workflows.',
      },
    ],
    implementation: [
      'Centered card layout with restrained midnight-navy surface elevation',
      'Role-based demo credential preview for testing Admin vs Employee flows',
      'Deployed early prototype on Vercel for iterative UI testing',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS', 'Dashboard UI', 'Vercel'],
    mockupType: 'aurahr',
    accentBg: '#101424',
  },
];

export const SKILLS_GROUPED = [
  { category: 'Programming', items: ['Python', 'C', 'JavaScript'] },
  { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript'] },
  { category: 'Backend', items: ['Node.js', 'Express.js'] },
  { category: 'Libraries', items: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Google Colab', 'Vercel'] },
];

export const EXPERIENCE_ITEM = {
  role: 'Business Development Executive Intern',
  company: 'Learners Track',
  period: 'October 2026 – Present',
  summary:
    'Working directly with students and prospective learners—bridging technical training programs with real student goals through structured outreach and clear communication.',
  highlights: [
    'Student outreach and engagement across academic communities',
    'Lead generation and consistent follow-up management',
    'Promoting technical training and internship programs',
    'Client interaction, active listening, and requirement discovery',
  ],
};

export const EDUCATION_TIMELINE = [
  {
    degree: 'B.Tech — Computer Science and Engineering',
    institution: 'Lovely Professional University (LPU)',
    period: '2023 – 2027',
    note: 'Core software engineering, data structures, web development, and applied project building.',
  },
  {
    degree: 'Intermediate',
    institution: 'Bhashyam Junior College',
    period: 'Completed',
    note: 'Higher secondary studies in mathematics and sciences.',
  },
  {
    degree: 'Matriculation',
    institution: 'Live IIT Olympiad School',
    period: 'Completed',
    note: 'Secondary school foundation in analytical problem solving.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Oracle Data Platform 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    tag: 'Data',
  },
  {
    title: 'Oracle Cloud Infrastructure AI Foundations Associate',
    issuer: 'Oracle',
    tag: 'Cloud & AI',
  },
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    tag: 'Cloud',
  },
  {
    title: 'Computer Communications',
    issuer: 'Coursera',
    tag: 'Networking',
  },
];
