export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  status: string;
  isInProgress?: boolean;
  liveUrl: string;
  description: string;
  note?: string;
  features: string[];
  techStack: string[];
  accentColor: string;
  mockupType: 'snhop' | 'ayuva' | 'ekadanta' | 'aurahr';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period?: string;
  detail: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
}

export const PERSONAL_INFO = {
  name: 'Kurra Pavan',
  shortMark: '// KP',
  role: 'Computer Science Graduate | Developer | Problem Solver',
  heroHeadline: 'Building Digital Experiences That Solve Real Problems.',
  heroIntro:
    "I'm a Computer Science graduate passionate about building practical digital products, interactive web applications, and technology-driven solutions. I enjoy transforming ideas into functional experiences through development, problem-solving, and continuous learning.",
  email: 'pavankurra555@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pavan-kurra/',
  github: 'https://github.com/pavankurra-lpu',
  resumeUrl: '/Kurra_Pavan_Resume.pdf',
};

export const ABOUT_DOMAINS = [
  {
    title: 'Highway Operations & FASTag Systems',
    description:
      'Simulating unified traveller services, interactive route toll estimation, and highway command workflows.',
  },
  {
    title: 'Hospital Management Workflows',
    description:
      'Centralizing scattered outpatient records, patient information, and follow-up processes into one portal.',
  },
  {
    title: 'Digital Solutions & Web Experiences',
    description:
      'Crafting conversion-focused business websites with clear service architecture and modern UI.',
  },
  {
    title: 'HR Management Dashboards',
    description:
      'Prototyping internal management interfaces for employee workflows and administrative visibility.',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'snhop',
    index: '01',
    title: 'Smart National Highway Operations Platform (SNHOP)',
    subtitle: 'Unified Highway Ecosystem Simulation',
    status: 'Simulation Project',
    liveUrl: 'https://smart-national-highway-operations-p.vercel.app/',
    description:
      'A unified highway operations platform designed to simulate different aspects of India’s national highway ecosystem, bringing traveller services and administrative operations into one digital environment.',
    note: 'Built as a technical simulation demonstrating unified highway operations—not an official NHAI system, and does not process real FASTag payments or contact real emergency services.',
    features: [
      'FASTag wallet and toll transaction simulation',
      'Highway route planning using interactive maps',
      'Toll plaza identification and route-based toll cost estimation',
      'Vehicle journey tracking',
      'Emergency SOS and dispatch workflows',
      'Admin operations dashboard & highway alerts monitoring',
      'Traveller portal and operations control interface',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS', 'Interactive Maps', 'Vercel'],
    accentColor: '#3B82F6',
    mockupType: 'snhop',
  },
  {
    id: 'ayuva',
    index: '02',
    title: 'AYUVA Health – Hospital Outpatient & Records Portal',
    subtitle: 'Centralized Hospital Records & Workflows',
    status: 'Live Web App',
    liveUrl: 'https://opd-rosy.vercel.app/login',
    description:
      'A hospital-focused digital platform designed to bring multiple hospital-related records and workflows into one application instead of requiring separate files and disconnected processes.',
    features: [
      'Centralized hospital information architecture',
      'Multiple hospital records accessible through one application',
      'Patient-related information and outpatient workflows',
      'Follow-up management in an organized digital interface',
      'Unified experience for hospital-related operations',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS', 'Web Portal UI', 'Vercel'],
    accentColor: '#14B8A6',
    mockupType: 'ayuva',
  },
  {
    id: 'ekadanta',
    index: '03',
    title: 'Ekadanta Digital Solutions',
    subtitle: 'Digital Solutions & Performance Marketing Web Experience',
    status: 'Live Website',
    liveUrl: 'https://ekadanta-digital-solutions.vercel.app/',
    description:
      'A digital solutions and performance-marketing website built to present digital services and business growth solutions with strong visual presentation, clear service architecture, and conversion-focused sections.',
    features: [
      'SEO and Generative Engine Optimization (GEO)',
      'Meta and Google Ads management',
      'Social media strategy and content',
      'Website design and development',
      'WhatsApp marketing and automation',
      'Brand identity, design systems & video/reels production',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Responsive UI', 'Vercel'],
    accentColor: '#EAB308',
    mockupType: 'ekadanta',
  },
  {
    id: 'aurahr',
    index: '04',
    title: 'Aura HR – HR Management Dashboard',
    subtitle: 'Internal Business Tool & Management Interface',
    status: 'In Progress',
    isInProgress: true,
    liveUrl: 'https://hr-employee-dashboard-navy.vercel.app/',
    description:
      'An HR and employee management dashboard concept currently under development, built as an experimental project to explore internal business tools and structured management interfaces.',
    note: 'Early prototype / work in progress — actively evolving rather than a production-ready HR suite.',
    features: [
      'Role-based portal entry (Admin & Employee views)',
      'Clean internal management interface layout',
      'Foundational authentication & dashboard structure',
      'Designed for iterative expansion of HR workflows',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS', 'Dashboard UI', 'Vercel'],
    accentColor: '#8B5CF6',
    mockupType: 'aurahr',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core foundations & problem solving',
    skills: ['Python', 'C', 'JavaScript'],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Frontend interfaces & server basics',
    skills: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js'],
  },
  {
    id: 'data',
    title: 'Libraries & Data Tools',
    subtitle: 'Data analysis & machine learning',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Version control, notebooks & deployment',
    skills: ['Git', 'GitHub', 'VS Code', 'Google Colab', 'Vercel'],
  },
];

export const EXPERIENCE = {
  role: 'Business Development Executive Intern',
  company: 'Learners Track',
  period: 'October 2026 – Present',
  highlights: [
    'Student outreach and engagement across academic communities',
    'Lead generation and structured follow-up workflows',
    'Promoting technical training and internship programs',
    'Clear communication and client interaction',
    'Understanding customer requirements and aligning program solutions',
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'Lovely Professional University (LPU)',
    period: '2023 – 2026',
    detail: 'Undergraduate engineering studies focused on software development, data structures, and applied computing.',
  },
  {
    degree: 'Intermediate',
    institution: 'Bhashyam Junior College',
    detail: 'Higher secondary education with a focus on mathematics and sciences.',
  },
  {
    degree: 'Matriculation',
    institution: 'Live IIT Olympiad School',
    detail: 'Secondary school foundation in mathematics, science, and analytical reasoning.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Oracle Data Platform 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    category: 'Data Platforms',
  },
  {
    title: 'Oracle Cloud Infrastructure AI Foundations Associate',
    issuer: 'Oracle',
    category: 'Cloud & AI',
  },
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    category: 'Cloud Systems',
  },
  {
    title: 'Computer Communications',
    issuer: 'Coursera',
    category: 'Networking',
  },
];
