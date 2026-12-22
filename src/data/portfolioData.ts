export type ProjectType = 'client' | 'personal';

export interface ProjectCaseStudy {
  type: ProjectType;
  slug:
    | 'mahi'
    | 'snhop'
    | 'opd'
    | 'ekadanta'
    | 'aura-hr'
    | 'drill-core-lithology'
    | 'smart-dustbin';
  title: string;
  shortTitle: string;
  date?: string;
  location?: string;
  role?: string;
  category: string;
  status: string;
  isInProgress?: boolean;
  liveUrl?: string;
  tagline: string;
  intro: string;
  problem: string;
  solution: string;
  disclaimer?: string;
  features: { title: string; detail: string }[];
  implementation: string[];
  techStack: string[];
  desktopImage?: string;
  mobileImage?: string;
  galleryImages?: { src: string; alt: string }[];
}

export const PERSONAL_INFO = {
  name: 'Kurra Pavan',
  headline: 'Building digital experiences through code and creativity',
  description:
    'Computer Science student at Lovely Professional University building web apps, client storefronts, machine learning systems, and interactive simulations.',
  email: 'pavankurra555@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pavan-kurra/',
  github: 'https://github.com/pavankurra-lpu',
  resumeUrl: '/Kurra_Pavan_Resume.pdf',
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    type: 'client',
    slug: 'mahi',
    title: 'MAHI Sarees and Dresses',
    shortTitle: 'MAHI Sarees and Dresses',
    location: 'Brodipet 5th Line, Guntur',
    role: 'Design and development',
    category: 'Client Storefront',
    status: 'Launching soon',
    liveUrl: 'https://mahi-dresses-sarees.vercel.app/',
    tagline:
      'Boutique e-commerce website for sarees and dresses with an owner-managed admin panel',
    intro:
      'Designed and developed a boutique e-commerce storefront for MAHI Sarees and Dresses at Brodipet 5th Line, Guntur, pairing editorial product presentation with an owner-managed admin panel.',
    problem:
      'A local boutique expanding online needs effortless browsing across saree and dress collections on mobile, direct WhatsApp shopping for styling inquiries, and an admin panel the owner can update independently.',
    solution:
      'Built an installable web app with collection and product pages, cart, wishlist, checkout flows, WhatsApp shopping, responsive WebP imagery, and an owner-managed admin workspace for products, stock, and home page content.',
    features: [
      {
        title: 'Collections and product pages',
        detail: 'Curated browsing across saree and dress collections with detailed product views',
      },
      {
        title: 'Cart, wishlist and checkout',
        detail: 'Persistent shopping bag, saved wishlist items, and streamlined checkout',
      },
      {
        title: 'WhatsApp shopping',
        detail: 'Direct product inquiry and order assistance via WhatsApp',
      },
      {
        title: 'Owner-managed admin panel',
        detail: 'Manage products, stock levels, and home page content independently',
      },
      {
        title: 'Responsive images',
        detail: 'Optimized responsive imagery for mobile and desktop viewports',
      },
      {
        title: 'Installable web app',
        detail: 'Progressive web app setup for quick home-screen access',
      },
    ],
    implementation: [
      'React and TypeScript storefront with Tailwind CSS styling',
      'GSAP, Framer Motion, and Lenis smooth scrolling',
      'Embla Carousel and Swiper for touch-friendly galleries',
      'Supabase backend integration for catalog, stock, and home content',
      'Deployed on Vercel',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'GSAP',
      'Framer Motion',
      'Lenis',
      'Embla',
      'Swiper',
      'Supabase',
      'Vercel',
    ],
    desktopImage: '/projects/mahi/hero-desktop.webp',
    mobileImage: '/projects/mahi/hero-mobile.webp',
    galleryImages: [
      { src: '/projects/mahi/hero-desktop.webp', alt: 'MAHI Sarees and Dresses home hero' },
      { src: '/projects/mahi/categories-desktop.webp', alt: 'MAHI collections and categories' },
      { src: '/projects/mahi/product-desktop.webp', alt: 'MAHI collection and product view' },
    ],
  },
  {
    type: 'personal',
    slug: 'snhop',
    title: 'Smart National Highway Operations Platform',
    shortTitle: 'SNHOP',
    category: 'Simulation Platform',
    status: 'Live simulation',
    liveUrl: 'https://smart-national-highway-operations-p.vercel.app/',
    tagline: 'Unified highway management workflows, traveller services, and command operations',
    intro:
      'A unified highway operations platform that simulates national highway management workflows—combining traveller services, FASTag wallet simulation, interactive mapping, vehicle tracking, and emergency operations.',
    problem:
      'Highway travellers and operations teams interact with fragmented touchpoints—toll estimation, route navigation, plaza identification, emergency SOS, and corridor monitoring typically live in disconnected interfaces.',
    solution:
      'SNHOP models both sides of the highway ecosystem in one gateway: a Traveller Portal and an Operations Control interface, showing how telemetry, route toll calculations, and alert workflows connect.',
    disclaimer:
      'Simulation Notice: SNHOP is explicitly built as a technical simulation project. It is not an official NHAI deployment, does not process real FASTag payments, and does not contact real emergency services.',
    features: [
      {
        title: 'FASTag wallet and toll simulation',
        detail: 'Simulated wallet balance management and plaza-level toll transactions',
      },
      {
        title: 'Interactive maps and route planning',
        detail: 'Highway route planning with corridor visualization',
      },
      {
        title: 'Toll plaza identification',
        detail: 'Identifies plazas along planned routes and estimates route toll costs',
      },
      {
        title: 'Vehicle journey tracking',
        detail: 'Simulated vehicle transit progress across highway segments',
      },
      {
        title: 'Emergency SOS workflows',
        detail: 'Structured SOS trigger and simulated dispatch interface',
      },
      {
        title: 'Operations dashboard',
        detail: 'Centralized monitoring for corridor status and highway alerts',
      },
    ],
    implementation: [
      'Dual-mode gateway separating Traveller Portal and Operations Control views',
      'Interactive map integration paired with route toll calculation logic',
      'Modular state for simulated wallet, telemetry, and SOS alert states',
      'Deployed on Vercel',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS', 'Interactive Maps', 'Vercel'],
    desktopImage: '/projects/snhop/desktop.webp',
    mobileImage: '/projects/snhop/mobile.webp',
  },
  {
    type: 'personal',
    slug: 'opd',
    title: 'Hospital OPD Management Platform',
    shortTitle: 'AYUVA Health',
    category: 'Healthcare Web App',
    status: 'Live web app',
    liveUrl: 'https://opd-rosy.vercel.app/login',
    tagline: 'Multiple hospital files in one unified application',
    intro:
      'A hospital-focused digital application designed to consolidate scattered hospital files, records, and outpatient workflows into a single organized platform.',
    problem:
      'Outpatient departments often rely on separate physical files and disconnected processes for patient details, visit records, and follow-up tracking.',
    solution:
      'AYUVA Health brings multiple hospital records and outpatient workflows into one unified application with entry points for patients, new registrations, and staff and doctors.',
    features: [
      {
        title: 'Centralized hospital information',
        detail: 'Brings clinic timings, helpline access, and outpatient info into one view',
      },
      {
        title: 'Organized hospital records',
        detail: 'Replaces scattered files with unified access in one application',
      },
      {
        title: 'Patient workflows',
        detail: 'Structured entry for Patient Login, New Registration, and Staff and Doctors',
      },
      {
        title: 'Follow-up management',
        detail: 'Keeps ongoing outpatient follow-ups organized in one platform',
      },
    ],
    implementation: [
      'Healthcare-first UI with clear contrast and approachable hierarchy',
      'Multi-tab authentication gateway for patients, registrations, and staff',
      'Structured feature cards for OPD workflows, prescriptions, and reports',
      'Hosted on Vercel',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS', 'Web Portal UI', 'Vercel'],
    desktopImage: '/projects/opd/desktop.webp',
    mobileImage: '/projects/opd/mobile.webp',
  },
  {
    type: 'client',
    slug: 'ekadanta',
    title: 'Ekadanta Digital Solutions',
    shortTitle: 'Ekadanta',
    category: 'Client Storefront & Brand',
    status: 'Live website',
    liveUrl: 'https://ekadanta-digital-solutions.vercel.app/',
    tagline: 'Business growth architecture, service clarity, and conversion-focused web design',
    intro:
      'A digital solutions and performance-marketing website crafted to present modern digital services, growth strategy, and direct client conversion flows.',
    problem:
      'Service businesses need clear service architecture, immediate credibility, and frictionless paths for prospective clients to request an audit or start a conversation.',
    solution:
      'Designed a conversion-oriented web experience with structured service sections, editorial typography, clear audit navigation, and direct WhatsApp calls to action.',
    features: [
      {
        title: 'SEO and GEO',
        detail: 'Positioned for both traditional search visibility and answer engines',
      },
      {
        title: 'Performance ads and social strategy',
        detail: 'Dedicated service architecture for Meta Ads, Google Ads, and content',
      },
      {
        title: 'Website design and WhatsApp automation',
        detail: 'High-converting web experiences paired with automated WhatsApp flows',
      },
      {
        title: 'Brand identity and video production',
        detail: 'Cohesive design systems and short-form reels production offerings',
      },
    ],
    implementation: [
      'Editorial typography pairing with warm ivory-and-gold palette',
      'Conversion-focused hero with direct WhatsApp and Free Audit CTAs',
      'Modular service, pricing, and tools navigation structure',
      'Deployed on Vercel',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Responsive UI', 'Vercel'],
    desktopImage: '/projects/ekadanta/desktop.webp',
    mobileImage: '/projects/ekadanta/mobile.webp',
  },
  {
    type: 'personal',
    slug: 'aura-hr',
    title: 'Aura HR',
    shortTitle: 'Aura HR',
    category: 'Internal Tool Concept',
    status: 'Work in progress',
    isInProgress: true,
    liveUrl: 'https://hr-employee-dashboard-navy.vercel.app/',
    tagline: 'Experimental HR and employee management dashboard interface under active iteration',
    intro:
      'An experimental HR and employee management dashboard concept built to explore internal business tooling, role-based portal entry, and clean management UI patterns.',
    problem:
      'Internal HR tools are often cluttered and dated. This prototype explores how a focused interface can structure administrative and employee entry flows.',
    solution:
      'Created an early-stage portal foundation featuring role-aware entry for Admin and Employee accounts as a sandbox for future HR modules.',
    disclaimer:
      'Work in Progress: Aura HR is an early prototype and experimental concept—not a finished or production-ready HR platform.',
    features: [
      {
        title: 'Focused portal entry',
        detail: 'Minimalist authentication screen with Admin and Employee role access',
      },
      {
        title: 'Internal tooling aesthetic',
        detail: 'Midnight-navy and gold visual language designed for clarity',
      },
      {
        title: 'Iterative architecture',
        detail: 'Structured as an evolving frontend prototype for employee workflows',
      },
    ],
    implementation: [
      'Centered card layout with restrained midnight-navy surface elevation',
      'Role-based demo credential preview for testing Admin and Employee flows',
      'Deployed early prototype on Vercel',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS', 'Dashboard UI', 'Vercel'],
    desktopImage: '/projects/aura-hr/desktop.webp',
    mobileImage: '/projects/aura-hr/mobile.webp',
  },
  {
    type: 'personal',
    slug: 'drill-core-lithology',
    title: 'Drill Core Lithology Classification System',
    shortTitle: 'Drill Core ML',
    date: 'April 2025',
    category: 'Machine Learning Pipeline',
    status: 'Completed — April 2025',
    tagline: 'Machine learning pipeline classifying lithology from drill core imagery',
    intro:
      'Built a machine learning classification pipeline that identifies rock lithology categories from drill core images using Random Forest and classical image-feature extraction.',
    problem:
      'Manual visual logging of geological drill core samples is time-consuming and subject to inconsistent interpretation across large sample sets.',
    solution:
      'Implemented an end-to-end Python pipeline for preprocessing drill core imagery, extracting structured features, training a Random Forest classifier, and visualizing evaluation metrics.',
    features: [
      {
        title: 'Image feature preprocessing',
        detail: 'Structured dataset preparation and normalization with NumPy and Pandas',
      },
      {
        title: 'Random Forest classification',
        detail: 'Multi-class lithology prediction trained and evaluated in Scikit-learn',
      },
      {
        title: 'Visual evaluation',
        detail: 'Confusion matrices and feature distributions plotted with Matplotlib and Seaborn',
      },
    ],
    implementation: [
      'Data cleaning and feature tabularization using Pandas and NumPy',
      'Model training, validation, and scoring with Scikit-learn Random Forest',
      'Exploratory plots and metric visualization via Matplotlib and Seaborn',
    ],
    techStack: ['Python', 'Random Forest', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  {
    type: 'personal',
    slug: 'smart-dustbin',
    title: 'AI-Based Smart Dustbin',
    shortTitle: 'Smart Dustbin',
    date: 'March 2025',
    category: 'Embedded & IoT System',
    status: 'Completed — March 2025',
    tagline: 'Sensor-based touch-free lid actuation and fill-level monitoring',
    intro:
      'Designed an embedded smart waste-monitoring prototype featuring touch-free automated lid opening and real-time bin fill-level detection.',
    problem:
      'Conventional waste bins require physical contact to open and lack visibility into fill capacity, leading to hygiene issues and overflowing bins.',
    solution:
      'Programmed an Arduino controller in Embedded C paired with ultrasonic distance sensors to trigger touch-free lid operation and measure internal fill levels.',
    features: [
      {
        title: 'Touch-free lid actuation',
        detail: 'Ultrasonic proximity detection triggers automatic lid opening',
      },
      {
        title: 'Fill-level monitoring',
        detail: 'Internal ultrasonic sensing tracks remaining bin capacity',
      },
      {
        title: 'Embedded control logic',
        detail: 'Low-latency sensor polling and actuator control written in Embedded C',
      },
    ],
    implementation: [
      'Dual ultrasonic sensor integration for proximity and fill-depth measurement',
      'Firmware state machine written in Embedded C for Arduino',
      'Debounced threshold checks to avoid false triggers',
    ],
    techStack: ['Arduino', 'Embedded C', 'Ultrasonic Sensing'],
  },
];

export const CLIENT_PROJECTS = PROJECTS.filter((p) => p.type === 'client');
export const PERSONAL_PROJECTS = PROJECTS.filter((p) => p.type === 'personal');

export const SKILLS_CONSTELLATION = [
  {
    category: 'Frontend & Motion',
    skills: [
      { name: 'React', projects: ['MAHI Sarees and Dresses', 'Portfolio'] },
      { name: 'TypeScript', projects: ['MAHI Sarees and Dresses', 'Portfolio'] },
      { name: 'JavaScript', projects: ['SNHOP', 'Hospital OPD', 'Ekadanta', 'Aura HR'] },
      { name: 'Tailwind CSS', projects: ['MAHI Sarees and Dresses', 'Portfolio'] },
      { name: 'HTML & CSS', projects: ['SNHOP', 'Hospital OPD', 'Ekadanta', 'Aura HR'] },
      { name: 'GSAP & Lenis', projects: ['MAHI Sarees and Dresses', 'Portfolio'] },
      { name: 'Framer Motion', projects: ['MAHI Sarees and Dresses', 'Portfolio'] },
      { name: 'Three.js / R3F', projects: ['Portfolio'] },
    ],
  },
  {
    category: 'Languages & Backend',
    skills: [
      { name: 'Python', projects: ['Drill Core Lithology Classification System'] },
      { name: 'C / Embedded C', projects: ['AI-Based Smart Dustbin'] },
      { name: 'Node.js', projects: ['Backend APIs'] },
      { name: 'Express.js', projects: ['Backend APIs'] },
      { name: 'Supabase', projects: ['MAHI Sarees and Dresses'] },
    ],
  },
  {
    category: 'Machine Learning & Data',
    skills: [
      { name: 'Scikit-learn', projects: ['Drill Core Lithology Classification System'] },
      { name: 'Random Forest', projects: ['Drill Core Lithology Classification System'] },
      { name: 'Pandas & NumPy', projects: ['Drill Core Lithology Classification System'] },
      { name: 'Matplotlib & Seaborn', projects: ['Drill Core Lithology Classification System'] },
    ],
  },
  {
    category: 'Hardware & Platforms',
    skills: [
      { name: 'Arduino', projects: ['AI-Based Smart Dustbin'] },
      { name: 'Git & GitHub', projects: ['All repositories'] },
      { name: 'Vercel', projects: ['MAHI', 'SNHOP', 'Hospital OPD', 'Ekadanta', 'Aura HR'] },
      { name: 'VS Code & Google Colab', projects: ['Web & ML workflows'] },
    ],
  },
];

export const MARQUEE_TOOLS = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Three.js',
  'GSAP',
  'Framer Motion',
  'Lenis',
  'Python',
  'Scikit-learn',
  'Pandas',
  'Node.js',
  'Express.js',
  'Supabase',
  'Arduino',
  'Git',
  'Vercel',
];

export const TIMELINE_ENTRIES = [
  {
    period: 'October 2026 – Present',
    title: 'Business Development Executive Intern',
    org: 'Learners Track',
    type: 'Experience',
    summary:
      'Student outreach and engagement, lead generation and follow-ups, promoting technical training and internship programs, and client requirement discovery.',
  },
  {
    period: 'July 2025',
    title: 'Summer Training — Algorithms & Highway Emergency Detection',
    org: 'Lovely Infotech',
    type: 'Training',
    summary:
      'Focused on core algorithms and built a program to detect highway emergencies.',
  },
  {
    period: '2023 – 2027',
    title: 'B.Tech Computer Science and Engineering',
    org: 'Lovely Professional University',
    type: 'Education',
    summary:
      'Undergraduate engineering studies in software development, data structures, machine learning, and web applications.',
  },
  {
    period: 'Volunteering',
    title: 'National Service Scheme (NSS) Volunteer',
    org: 'Community Outreach',
    type: 'Volunteering',
    summary:
      'Active participation in community service and student-led social initiatives.',
  },
  {
    period: 'Completed',
    title: 'Intermediate & Matriculation',
    org: 'Bhashyam Junior College • Live IIT Olympiad School',
    type: 'Education',
    summary: 'Higher secondary and secondary schooling foundations in mathematics and sciences.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Oracle Data Platform 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    date: '2025',
  },
  {
    title: 'Oracle Cloud Infrastructure AI Foundations Associate',
    issuer: 'Oracle',
    date: '2025',
  },
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    date: '2024',
  },
  {
    title: 'Computer Communications',
    issuer: 'Coursera',
    date: '2024',
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: 'November 2023',
  },
];
