export interface NavItem {
  id: string;
  label: string;
  index: string;
  theme: 'dark' | 'light';
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', index: '01', theme: 'light' },
  { id: 'expertise', label: 'Expertise', index: '02', theme: 'light' },
  { id: 'projects', label: 'Projects', index: '03', theme: 'dark' },
  { id: 'experience', label: 'Experience', index: '04', theme: 'light' },
  { id: 'contact', label: 'Contact', index: '06', theme: 'dark' },
];

export const PROFILE = {
  name: 'Vasantharaj S.',
  shortName: 'Vasantharaj',
  monogram: 'VS',
  role: 'AI-Native Full-Stack Developer',
  specialization: 'Artificial Intelligence & Data Science',
  heroIntro:
    'I explore the intersection of intelligent technology, thoughtful design and engineering to build meaningful digital experiences.',
  location: 'Vellore, Tamil Nadu, India',
  email: 'vasanth.ai1931@gmail.com',
  phone: '+91 93454 98983',
  github: 'https://github.com/vasanth4597',
  githubHandle: '@vasanth4597',
  linkedin: 'https://www.linkedin.com/in/vasantharaj-s45',
  linkedinHandle: 'vasantharaj-s45',
  gfg: 'https://www.geeksforgeeks.org/profile/vasanthqd3q',
  gfgHandle: '@vasanthqd3q',
  education: {
    degree: 'B.Tech Artificial Intelligence and Data Science',
    institution: 'Annai Mira College of Engineering and Technology',
    period: '2023–2027',
    cgpa: '8.21 / 10',
  },
  aboutNarrative: [
    'I am an undergraduate developer grounded in Artificial Intelligence, Data Science, and full-stack software craft. My work begins with understanding the human problem inside a system—then shaping clean architecture and calm interfaces around it.',
    'Rather than treating AI and interface engineering as separate disciplines, I design them as one cohesive practice: structured data models, thoughtful APIs, generative workflows, and expressive front-end systems that feel natural to use.',
  ],
  philosophy:
    'Clarity over spectacle. Purposeful intelligence over novelty. Every line of code and every visual decision should earn its place.',
  direction:
    'Currently focused on Artificial Intelligence, Generative AI, full-stack web architectures, and building practical intelligent applications with lasting engineering value.',
  verifiedStats: [
    { label: 'Academic Standing', value: '8.21', note: 'Cumulative CGPA' },
    { label: 'Public Repositories', value: '13', note: 'Verified on GitHub' },
    { label: 'GFG Longest Streak', value: '61d', note: 'POTD · @vasanthqd3q' },
    { label: 'Graduation Cohort', value: '2027', note: 'B.Tech AI & DS' },
  ],
};

export interface ExpertiseDomain {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  summary: string;
  technologies: string[];
  application: string;
  connectedTo: string[];
  // Percentage coordinates inside the SVG architectural constellation (viewBox 0 0 1000 560)
  node: { x: number; y: number };
}

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    shortLabel: 'Languages',
    summary:
      'Foundational languages chosen for algorithmic clarity, structured object-oriented systems, and fluid application logic.',
    technologies: ['Java', 'Python', 'JavaScript'],
    application:
      'Applied across data structures and algorithms, backend services, data pipelines, and interactive browser systems.',
    connectedTo: ['frontend', 'backend', 'ai-data'],
    node: { x: 200, y: 175 },
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    shortLabel: 'Interface',
    summary:
      'Semantic markup, typographic discipline, responsive layouts, and component-driven interfaces engineered for clarity and speed.',
    technologies: ['HTML', 'CSS', 'React.js'],
    application:
      'Used to translate product concepts into accessible, fluid single-page experiences with calm motion and crisp hierarchy.',
    connectedTo: ['programming', 'backend', 'tools'],
    node: { x: 500, y: 120 },
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend',
    shortLabel: 'Systems',
    summary:
      'Designing predictable API contracts, structured server logic, authentication flows, and dependable request lifecycles.',
    technologies: ['REST APIs', 'Backend Development Fundamentals'],
    application:
      'Connecting client applications with databases, document parsers, and AI inference pipelines through maintainable service boundaries.',
    connectedTo: ['programming', 'frontend', 'database'],
    node: { x: 785, y: 215 },
  },
  {
    id: 'database',
    index: '04',
    title: 'Database',
    shortLabel: 'Persistence',
    summary:
      'Relational schema modeling, structured querying, and modern cloud-backed data persistence for practical web applications.',
    technologies: ['SQL', 'Supabase'],
    application:
      'Structuring application records, user accounts, and relational queries with clear integrity and predictable retrieval.',
    connectedTo: ['backend', 'ai-data'],
    node: { x: 730, y: 425 },
  },
  {
    id: 'ai-data',
    index: '05',
    title: 'AI & Data',
    shortLabel: 'Intelligence',
    summary:
      'Core academic focus combining data analysis, generative model workflows, and practical AI integration inside everyday software.',
    technologies: ['Artificial Intelligence', 'Generative AI', 'Data Science'],
    application:
      'Powering resume diagnostics, structured analysis prompts, exploratory insights, and intelligent retrieval experiences.',
    connectedTo: ['programming', 'database', 'tools'],
    node: { x: 430, y: 445 },
  },
  {
    id: 'tools',
    index: '06',
    title: 'Development Tools',
    shortLabel: 'Workflow',
    summary:
      'Disciplined version control, collaborative repositories, and contemporary AI-assisted engineering environments.',
    technologies: ['Git', 'GitHub', 'VS Code', 'Modern AI Development Tools'],
    application:
      'Accelerating iteration, maintaining clean commit histories, reviewing architectures, and shipping deployable builds.',
    connectedTo: ['frontend', 'ai-data', 'programming'],
    node: { x: 185, y: 385 },
  },
];

export type ProjectLayoutVariant =
  | 'diagnostic-split'
  | 'telemetry-reverse'
  | 'stone-spread'
  | 'archive-triptych'
  | 'route-panorama'
  | 'swatch-studio';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  layout: ProjectLayoutVariant;
  description: string;
  problem: string;
  role: string;
  features: string[];
  technologies: string[];
  githubUrl?: string;
  githubLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
  secondaryLiveUrl?: string;
  secondaryLiveLabel?: string;
  availabilityNote: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ats-resume-analyzer',
    index: '01',
    title: 'ATS Resume Analyzer',
    subtitle: 'AI Compatibility & Keyword Diagnostic Platform',
    category: 'Generative AI · Full-Stack',
    year: '2026',
    layout: 'diagnostic-split',
    description:
      'An AI-powered resume evaluation suite that parses PDF and DOCX resumes against structured ATS criteria, surfaces missing role-specific keywords, and includes an interactive builder for refining and exporting tailored resumes.',
    problem:
      'Qualified candidates are frequently filtered out by Applicant Tracking Systems because of structural formatting flaws, weak phrasing, and subtle keyword mismatches that manual proofreading misses.',
    role:
      'End-to-end architecture and full-stack development — built the React 19 interface, Node/Express document-parsing backend, drag-and-drop editing workflow, and AI evaluation pipeline.',
    features: [
      'Evaluates resumes against 100+ ATS structural and content criteria',
      'Automated PDF & DOCX parsing via unpdf, pdf-parse, and mammoth',
      'Interactive visual score breakdowns powered by Recharts',
      'Drag-and-drop resume section refinement and DOCX / PDF export',
    ],
    technologies: ['React 19', 'Vite', 'Express', 'Node.js', 'Recharts', 'PDF/DOCX Parsing', 'Gemini AI'],
    githubUrl: 'https://github.com/vasanth4597/ATS_RESUME_ANALYSER_V2',
    githubLabel: 'View V2 Repository',
    liveUrl: 'https://ats-resume-analyser-final.vercel.app/',
    liveLabel: 'Launch Live App',
    secondaryLiveUrl: 'https://atsanalyser.netlify.app/',
    secondaryLiveLabel: 'Earlier Netlify Release',
    availabilityNote: 'Verified live deployment & public repository (V2 updated Dec 2026).',
  },
  {
    id: 'ai-fitness-tracker',
    index: '02',
    title: 'AI Fitness Tracker',
    subtitle: 'Cross-Platform Health & Workout Telemetry App',
    category: 'Full-Stack · Mobile & Web',
    year: '2026',
    layout: 'telemetry-reverse',
    description:
      'A cross-platform fitness tracking application combining an Expo / React Native Web frontend with a modular NestJS REST backend, JWT authentication, and structured exercise dashboards.',
    problem:
      'Many personal workout logs split mobile convenience, web clarity, and reliable backend persistence into disconnected tools, making consistent progress tracking unnecessarily tedious.',
    role:
      'Full-stack developer — designed the TypeScript Expo/React Native Web client screens, Zustand state stores, NestJS API modules, TypeORM entities, and Docker Compose setup.',
    features: [
      'Cross-platform web and mobile UI built with Expo & React Native Web',
      'Dashboard and exercise detail screens with Zustand state management',
      'NestJS 11 backend with TypeORM persistence (PostgreSQL / SQLite)',
      'Secure registration and login backed by JWT, Passport, and bcrypt',
    ],
    technologies: ['React Native', 'Expo', 'TypeScript', 'Zustand', 'NestJS', 'TypeORM', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/vasanth4597/fitness-tracker',
    githubLabel: 'View Repository',
    liveUrl: 'https://fitness-tracker-af.vercel.app/',
    liveLabel: 'Launch Live App',
    availabilityNote: 'Verified Vercel web deployment & full-stack public repository.',
  },
  {
    id: 'shopping-comparison-analyzer',
    index: '03',
    title: 'Shopping Comparison Analyzer',
    subtitle: 'Cross-Storefront Price & Specification Evaluator',
    category: 'Web Scraping · Data Analysis',
    year: '2025',
    layout: 'stone-spread',
    description:
      'A product comparison hub designed to gather pricing, core specifications, and listing signals across multiple online storefronts into one calm, readable decision view.',
    problem:
      'Shoppers routinely jump across scattered tabs to compare identical items whose prices, stock labels, and technical descriptions are formatted inconsistently across retailers.',
    role:
      'Application architect and developer — built the comparison interface layout, scraping ingestion concept, and structured product delta presentation.',
    features: [
      'Side-by-side price evaluation across multiple e-commerce sources',
      'Normalized product specification comparison tables',
      'Highlight identification for optimal savings across listings',
      'Structured review and pricing trend organization',
    ],
    technologies: ['Next.js', 'Tailwind CSS', 'MongoDB', 'Cheerio Scraper'],
    availabilityNote: 'Architecture & build documented from portfolio record; standalone public demo and repository are currently private.',
  },
  {
    id: 'ai-faculty-database',
    index: '04',
    title: 'AI-Powered Faculty Database System',
    subtitle: 'Structured Institutional Directory & Intelligent Querying',
    category: 'AI · Database Systems',
    year: '2026',
    layout: 'archive-triptych',
    description:
      'An academic data system conceived to centralize departmental faculty profiles, research interests, and administrative records behind structured schemas and intelligent search.',
    problem:
      'Academic departments often maintain faculty credentials and availability across static spreadsheets and fragmented documents, making cross-department lookup slow and error-prone.',
    role:
      'System designer & full-stack contributor — structured relational directory entities, interface hierarchy, and AI-assisted lookup workflows.',
    features: [
      'Unified department-wise directory for faculty profiles and credentials',
      'Structured relational database modeling for academic records',
      'Natural-language and attribute-filtered intelligent lookup flows',
      'Clean administrative editing and verification architecture',
    ],
    technologies: ['React.js', 'SQL', 'Supabase', 'REST APIs', 'Generative AI'],
    availabilityNote: 'Institutional project — public repository and live deployment are not published externally.',
  },
  {
    id: 'college-bus-tracking',
    index: '05',
    title: 'Real-Time College Bus Tracking System',
    subtitle: 'Campus Fleet & Interactive Route Oversight Console',
    category: 'Geospatial · Admin Platform',
    year: '2026',
    layout: 'route-panorama',
    description:
      'A web-based campus transport administration dashboard integrating interactive Leaflet maps, fleet management pages, and authenticated operator views for monitoring college bus routes.',
    problem:
      'Campus transport coordinators and students lack a clear, centralized view of active bus records, assigned routes, and real-time positional context during daily commutes.',
    role:
      'Frontend developer — built the React 19 + Vite admin dashboard, interactive Leaflet map integration, bus inventory management screen, and operator authentication/profile pages.',
    features: [
      'Interactive geospatial route monitoring via Leaflet & React-Leaflet',
      'Dedicated Buses inventory view and central operational Dashboard',
      'Operator login flow and profile management screens',
      'Fast, lightweight Vite + React 19 administrative frontend',
    ],
    technologies: ['React 19', 'Vite', 'Leaflet', 'React-Leaflet', 'JavaScript'],
    githubUrl: 'https://github.com/vasanth4597/BUS_TRACKING_MANAGEMENT',
    githubLabel: 'View Repository',
    availabilityNote: 'Verified public GitHub repository; live hosted demo not currently configured.',
  },
  {
    id: 'smart-wall-paint-visualizer',
    index: '06',
    title: 'Smart Wall Paint Visualizer',
    subtitle: 'Architectural Colour & Surface Preview Studio',
    category: 'Frontend · Interactive Visualization',
    year: '2025',
    layout: 'swatch-studio',
    description:
      'An interactive visual planning concept allowing homeowners and designers to explore harmonious interior paint tones directly against architectural wall surfaces before committing to colour.',
    problem:
      'Tiny printed paint chips fail to communicate how colour temperature, lighting shadow, and surrounding materials transform across an entire architectural wall.',
    role:
      'Concept design and frontend prototyping — crafted palette curation logic, interactive surface tint switching, and tonal pairing comparisons.',
    features: [
      'Instant interactive wall-tone switching across curated palettes',
      'Balanced architectural lighting preview with matte shadow retention',
      'Direct comparison of primary wall colour against neutral trim tones',
      'Touch-friendly swatch exploration across desktop and mobile viewports',
    ],
    technologies: ['React.js', 'CSS', 'JavaScript', 'UI Systems'],
    availabilityNote: 'Interactive concept study showcased directly in this plate; standalone public repository is currently private.',
  },
];

export interface ExperienceItem {
  id: string;
  index: string;
  organization: string;
  role: string;
  type: string;
  period: string;
  location: string;
  statusLabel: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  link?: {
    label: string;
    url: string;
  };
  secondaryLink?: {
    label: string;
    url: string;
  };
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'adic',
    index: '01',
    organization: 'ADIC',
    role: 'Frontend Development / Development Team Lead',
    type: 'AMCET Digital Innovation Cell',
    period: 'July 2026 – Present',
    location: 'On-Campus · Vellore',
    statusLabel: 'Current Role',
    summary:
      'Contributing to and leading institutional web engineering initiatives inside the AMCET Digital Innovation Cell, translating campus requirements into clean, maintainable digital platforms.',
    highlights: [
      'Engineering institutional web portals and internal tools using React.js and modern frontend architectures.',
      'Guiding responsive UI design systems, modular state management, and practical backend integration.',
      'Coordinating technical reviews, collaborative code quality, and rapid prototyping sprints across peers.',
    ],
    technologies: ['React.js', 'JavaScript', 'REST APIs', 'Git'],
  },
  {
    id: 'mimber-academy',
    index: '02',
    organization: 'Mimber Academy',
    role: 'Frontend Internship',
    type: 'Industry Internship',
    period: 'June 2024 – July 2024',
    location: 'Remote',
    statusLabel: 'Completed',
    summary:
      'Built responsive frontend interface modules in a collaborative remote team, sharpening practical React.js craft, code review discipline, and Git delivery habits.',
    highlights: [
      'Developed clean UI modules and responsive page layouts using React.js and modern CSS frameworks.',
      'Participated in daily team standups, mentor feedback loops, and collaborative code refactoring.',
      'Practiced structured Git version control workflows across iterative sprint deliveries.',
    ],
    technologies: ['React.js', 'HTML', 'CSS', 'Git'],
  },
  {
    id: 'unified-mentor',
    index: '03',
    organization: 'Unified Mentor',
    role: 'Full Stack Development Internship',
    type: 'Practical Internship',
    period: 'Verified Experience',
    location: 'Remote',
    statusLabel: 'Completed',
    summary:
      'Hands-on full-stack development internship strengthening end-to-end engineering fundamentals across frontend interfaces, API integration, and structured application delivery.',
    highlights: [
      'Applied full-stack development workflows connecting interactive web interfaces with backend logic.',
      'Strengthened problem decomposition, modular component design, and responsive layout testing.',
      'Documented implementation progress across real-world project assignments.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'SQL'],
  },
  {
    id: 'nexlevr',
    index: '04',
    organization: 'NexLevr',
    role: 'Development Assignments & Practical Learning',
    type: 'Applied Build Assignment',
    period: 'December 2026',
    location: 'Project Repository · Deployed',
    statusLabel: 'Published Build',
    summary:
      'Completed modern web development assignments exploring Next.js 16, React 19, TypeScript, and AI-assisted development workflows, published as a live deployment alongside prompt documentation.',
    highlights: [
      'Built and deployed a Next.js 16 / React 19 / TypeScript interface using Tailwind CSS v4.',
      'Documented structured AI-assisted engineering iterations in the repository prompt log.',
      'Shipped a live production deployment verified on Vercel.',
    ],
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS'],
    link: {
      label: 'Live Deployment',
      url: 'https://nexlevr-eta.vercel.app',
    },
    secondaryLink: {
      label: 'GitHub Repo',
      url: 'https://github.com/vasanth4597/Nexlevr',
    },
  },
];

export const PAINT_SWATCHES = [
  { name: 'Deep Forest', hex: '#17231F', wallBg: '#23332D', trim: '#D6C6A5', mood: 'Quiet architectural sanctuary' },
  { name: 'Muted Forest', hex: '#34483C', wallBg: '#3D5346', trim: '#F0EEE7', mood: 'Botanical studio equilibrium' },
  { name: 'Warm Stone', hex: '#D9D2C3', wallBg: '#C8C0AF', trim: '#17231F', mood: 'Natural limestone daylight' },
  { name: 'Soft Ivory', hex: '#F0EEE7', wallBg: '#E6E2D8', trim: '#34483C', mood: 'Gallery wall luminosity' },
  { name: 'Champagne', hex: '#D6C6A5', wallBg: '#BBA986', trim: '#242622', mood: 'Late afternoon brass glow' },
  { name: 'Stone Grey', hex: '#A49B89', wallBg: '#8F8674', trim: '#F0EEE7', mood: 'Monolithic gallery stillness' },
];
