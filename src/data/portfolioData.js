// ============================================================
// PORTFOLIO DATA — Synced with Mahathir Mohammad's CV
// ============================================================

export const personalInfo = {
  name: 'Mahathir Mohammad',
  role: 'Full-Stack Developer',
  tagline: 'E-Commerce, Custom Web Applications & Multi-Tenant SaaS',
  stackHeadline: 'React · Next.js · TypeScript · Node.js · PostgreSQL',
  shortBio:
    'Full-Stack Developer capable of independently designing, developing, deploying, and maintaining custom e-commerce systems, web applications, and multi-tenant SaaS platforms end to end.',
  longBio:
    'I specialize in translating complex business workflows into fast, secure, and maintainable web software—spanning conversion-focused storefronts, multi-tenant SaaS architectures, local and international payment integrations (SSLCommerz, bKash, Stripe), courier APIs, cloud storage, caching, and containerized CI/CD deployments.',
  location: 'Dhaka, Bangladesh',
  available: true,
  email: 'mahathirm880@gmail.com',
  phone: '+880 1301-563161',
  website: 'https://devmahathir.netlify.app',
  resumeLink: '/resume.pdf',
  profileImage: '/profile.jpg',
}

export const socialLinks = {
  github: 'https://github.com/grontho69',
  linkedin: 'https://www.linkedin.com/in/mahathir-mohammad-4073b33b2/',
  website: 'https://devmahathir.netlify.app',
}

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '#contact' },
]

// ============================================================
// CORE METRICS / CAPABILITIES (For Hero & About Bento Grid)
// ============================================================
export const coreMetrics = [
  { value: '4+', label: 'Production Systems', sub: 'E-Commerce, SaaS & Multi-Portal Apps' },
  { value: '<50ms', label: 'Query Latency', sub: 'Indexed PostgreSQL & Redis Caching' },
  { value: 'End-to-End', label: 'Full Ownership', sub: 'System Design to Linux Deployment' },
  { value: '3+', label: 'Payment Gateways', sub: 'SSLCommerz · bKash · Stripe' },
]

// ============================================================
// TECHNICAL SKILLS — 6 Architectural Domains from CV
// ============================================================
export const skillCategories = [
  {
    id: 'frontend',
    category: 'Frontend & UI',
    code: '01',
    summary: 'High-conversion SSR storefronts, responsive dashboards, and smooth state architecture.',
    skills: [
      'React.js',
      'Next.js (App Router, SSR, SEO)',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'Responsive Design',
      'Tailwind CSS',
      'Zustand',
    ],
  },
  {
    id: 'backend',
    category: 'Backend & APIs',
    code: '02',
    summary: 'Resilient REST services, serverless webhooks, and multi-tenant SaaS backends.',
    skills: [
      'Node.js',
      'Fastify',
      'Express.js',
      'Python (FastAPI)',
      'Serverless Functions',
      'REST APIs',
      'Webhooks',
      'Multi-Tenant SaaS Architecture',
    ],
  },
  {
    id: 'ecommerce',
    category: 'E-Commerce Systems',
    code: '03',
    summary: 'End-to-end commerce workflows tailored for both local Bangladeshi and global markets.',
    skills: [
      'Product & Inventory Management',
      'Cart & Checkout',
      'Promo Codes',
      'Order Tracking',
      'SSLCommerz',
      'bKash',
      'Stripe',
      'Steadfast Courier API',
    ],
  },
  {
    id: 'databases',
    category: 'Databases & Storage',
    code: '04',
    summary: 'Normalized relational schemas, NoSQL stores, caching queues, and high-res media pipelines.',
    skills: [
      'PostgreSQL (Supabase)',
      'MySQL',
      'Drizzle ORM',
      'MongoDB',
      'Redis (Caching & Queues)',
      'AWS S3 / R2',
      'Image Upload & Processing (300 DPI)',
    ],
  },
  {
    id: 'security',
    category: 'Auth, Security & QA',
    code: '05',
    summary: 'Hardened access control, OWASP compliance, and automated API & end-to-end test suites.',
    skills: [
      'OAuth 2.0',
      'JWT / Session & Token Auth',
      'Role-Based Access Control (RBAC)',
      'OWASP Security',
      'Jest',
      'Supertest',
      'E2E Testing',
    ],
  },
  {
    id: 'devops',
    category: 'DevOps & Analytics',
    code: '06',
    summary: 'Containerized Linux deployments, scheduled CI/CD pipelines, and Core Web Vitals tuning.',
    skills: [
      'Linux',
      'Docker',
      'Git & GitHub',
      'GitHub Actions (CI/CD)',
      'Cloud Hosting',
      'Analytics & Conversion Tracking',
      'Core Web Vitals Optimization',
    ],
  },
]

// ============================================================
// PROJECTS — Flagship Production Systems from CV
// ============================================================
export const projects = [
  {
    id: 'kagojforge',
    title: 'KagojForge – Multi-Tenant Studio E-Commerce & Print-on-Demand SaaS',
    description:
      'Unified multi-tenant studio e-commerce & print-on-demand SaaS engine featuring 300 DPI artwork validation, live gallery wall customizer, local & global payment webhooks, and 1-click Steadfast Courier dispatch.',
    problemSolved:
      'Replaces fragmented storefront, custom artwork ordering, and manual Steadfast courier dispatch with one unified studio e-commerce & SaaS engine.',
    longDescription:
      'Engineered an end-to-end multi-tenant SaaS commerce platform for print studios with live artwork framing, dynamic pricing, promo engine, metered SaaS usage billing, and RBAC for Studio Admins and Fulfillment Staff.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1000&auto=format&fit=crop&q=80',
    tags: [
      'TypeScript',
      'JavaScript',
      'Node.js Serverless APIs',
      'Supabase PostgreSQL',
      'Steadfast API',
      'SSLCommerz / bKash / Stripe',
      'Docker',
    ],
    category: 'SaaS & E-Commerce',
    liveLink: 'https://kagojforge.netlify.app/',
    githubLink: 'https://github.com/grontho69',
    featured: true,
    highlights: [
      'Built custom artwork upload (JPG/PNG/WebP up to 15 MB) with 300 DPI print-readiness check, live gallery wall frame/size/mat customizer, and dynamic pricing.',
      'Engineered slide-over cart, promo engine (STUDIO15/WELCOME10), SSLCommerz/bKash/Stripe webhooks, 1-click Steadfast Courier API dispatch, and 4-stage tracking.',
      'Designed multi-tenant PostgreSQL schema, RBAC (Studio Admin vs Fulfillment Staff), metered SaaS usage billing, conversion KPIs, and ops automation rules.',
    ],
  },
  {
    id: 'volans-zenji',
    title: 'Volans (Zenji) – Custom Full-Stack E-Commerce & Order Management Platform',
    description:
      'High-conversion SSR apparel storefront and order management suite built with Next.js App Router, Zustand state management, Stripe checkout, and hardened OAuth/JWT RBAC.',
    problemSolved:
      'Eliminates slow checkout drop-offs and unauthorized admin access via SSR storefronts, inventory management, and RBAC.',
    longDescription:
      'Built an end-to-end full-stack e-commerce storefront and internal operations suite with product & inventory dashboards, OWASP input validation, and containerized Docker deployment.',
    image: '/projects/volans-zenji.jpg',
    tags: [
      'Next.js (App Router)',
      'TypeScript',
      'React',
      'Node.js',
      'Zustand',
      'RBAC / JWT Auth',
      'Stripe',
      'Docker',
    ],
    category: 'SaaS & E-Commerce',
    liveLink: 'https://zenji-project.vercel.app/',
    githubLink: 'https://github.com/grontho69/zenji-project',
    featured: true,
    highlights: [
      'Built end-to-end SSR storefront with fast cart & checkout flows designed to minimize conversion drop-offs.',
      'Developed product & inventory management dashboards protected by OAuth/JWT Role-Based Access Control (RBAC).',
      'Applied OWASP security validation and packaged the full stack for reproducible Dockerized deployment.',
    ],
  },
  {
    id: 'edutec-1',
    title: 'EduTec 1.0 – Scalable SaaS Web Application (TypeScript Monorepo)',
    description:
      'Offline-resilient, high-concurrency SaaS web application architected as a pnpm TypeScript monorepo with Fastify APIs, normalized PostgreSQL schemas, and sub-50ms composite-indexed queries.',
    problemSolved:
      'Prevents data loss during unstable connections and resolves SQL bottlenecks under concurrent multi-user sessions.',
    longDescription:
      'Architected a pnpm TypeScript monorepo (apps/web, apps/api) combining IndexedDB client-side persistence, strict Zod schema validation, Drizzle ORM, and automated Jest test coverage.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop&q=80',
    tags: [
      'Next.js',
      'TypeScript',
      'Node.js (Fastify)',
      'PostgreSQL',
      'Drizzle ORM',
      'IndexedDB',
      'Zod',
      'Jest',
    ],
    category: 'Full Stack',
    liveLink: 'https://web-theta-jade-69.vercel.app/',
    githubLink: 'https://github.com/grontho69/edu_tec_1.0',
    featured: true,
    highlights: [
      'Architected a clean pnpm TypeScript monorepo (apps/web, apps/api) with shared Zod contracts and strict type safety.',
      'Designed normalized PostgreSQL schemas with Drizzle ORM and composite indexes achieving sub-50ms queries under concurrent load.',
      'Implemented IndexedDB offline persistence to prevent user data loss during unstable connections, backed by Jest tests.',
    ],
  },
  {
    id: 'foodflow',
    title: 'FoodFlow – Multi-Portal Restaurant & Delivery Platform',
    description:
      'Production-ready culinary operations & delivery ecosystem uniting dedicated workflows for customers, Kitchen Display System (KDS), logistics riders, and admin control.',
    problemSolved:
      'Unifies fragmented customer ordering, kitchen ticket management, and live rider GPS dispatch into one synchronized multi-portal restaurant platform.',
    longDescription:
      'Complete restaurant and on-demand food delivery architecture uniting 4 discrete operational interfaces—Customer ordering, Kitchen Display System (KDS), Logistics Rider Dispatch, and Admin Control—backed by interactive Leaflet map tracking and MongoDB/Mongoose.',
    image: '/projects/foodflow.jpg',
    tags: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'MongoDB / Mongoose',
      'Leaflet Maps',
    ],
    category: 'Full Stack',
    liveLink: 'https://restuarent-website-flax.vercel.app/',
    githubLink: 'https://github.com/grontho69/restuarent-website',
    featured: true,
    highlights: [
      'Multi-portal architecture uniting Customer Storefront, Kitchen Display System (KDS), Logistics Rider Dispatch, and Admin Dashboard.',
      'Interactive Leaflet Maps live delivery GPS tracking with real-time order state transitions.',
      'Hybrid MongoDB & Mongoose datastore built on Next.js 16, React 19, and TypeScript.',
    ],
  },
]

export const projectCategories = ['All', 'SaaS & E-Commerce', 'Full Stack']

// ============================================================
// WORK EXPERIENCE & EDUCATION (Synced with CV)
// ============================================================
export const workExperiences = [
  {
    role: 'Full-Stack Developer (E-Commerce & Web Applications)',
    company: 'Independent / Contract',
    period: 'June 2024 – Present',
    location: 'Dhaka, Bangladesh · Remote',
    highlights: [
      'Independently architect, build, deploy, and maintain custom e-commerce storefronts, admin dashboards, and multi-tenant SaaS applications end to end.',
      'Develop product/inventory management, customer image upload & print customization, SSLCommerz/bKash/Stripe payment webhooks, and Steadfast courier dispatch.',
      'Implement OAuth/JWT authentication, role-based access control (RBAC), Dockerized Linux deployments, and automated internal operations.',
    ],
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'SSLCommerz/bKash/Stripe', 'Docker'],
  },
  {
    role: 'Campus Ambassador & Technical Mentor',
    company: 'Programming Hero',
    period: 'May 2024 – Present',
    location: 'Bangladesh',
    highlights: [
      'Mentor junior developers on clean maintainable code, React/Next.js performance, REST API design, debugging, and Git collaboration workflows.',
    ],
    technologies: ['React.js', 'Next.js', 'REST APIs', 'Debugging', 'Git Workflows'],
  },
]

export const educationList = [
  {
    degree: 'Diploma in Computer Science & Engineering',
    institution: 'Kushtia Polytechnic Institute',
    year: '2025',
  },
  {
    degree: 'Complete Web Development Specialization',
    institution: 'Programming Hero',
    year: '2024',
  },
]

// ============================================================
// ADMIN CONFIG (Hidden — do not share publicly)
// ============================================================
export const ADMIN_SECRET_ROUTE = '/sys-dashboard-9x7k'
