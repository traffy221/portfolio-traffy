export interface Skill {
    name: string;
    category: string;
    level?: 'Expert' | 'Avancé' | 'Maîtrisé';
    hot?: boolean;
}

export const skillCategories = [
    'Frontend',
    'Backend',
    'Bases de données',
    'Architecture & APIs',
    'DevOps & Outils',
    'SEO technique'
];

export const skillsData: Skill[] = [
    // Frontend
    { name: 'Next.js 16', category: 'Frontend', level: 'Expert', hot: true },
    { name: 'React 19', category: 'Frontend', level: 'Expert', hot: true },
    { name: 'TypeScript', category: 'Frontend', level: 'Expert', hot: true },
    { name: 'Tailwind CSS', category: 'Frontend', level: 'Expert', hot: true },
    { name: 'JavaScript ES6+', category: 'Frontend', level: 'Expert' },
    { name: 'GSAP ScrollTrigger', category: 'Frontend', level: 'Avancé' },
    { name: 'Framer Motion', category: 'Frontend', level: 'Avancé' },
    { name: 'Shadcn/UI', category: 'Frontend', level: 'Expert' },
    { name: 'Zustand / React Query', category: 'Frontend', level: 'Expert' },
    { name: 'Angular', category: 'Frontend', level: 'Avancé' },
    { name: 'Flutter', category: 'Frontend', level: 'Maîtrisé' },

    // Backend
    { name: 'Node.js', category: 'Backend', level: 'Expert', hot: true },
    { name: 'Express.js 5', category: 'Backend', level: 'Expert', hot: true },
    { name: 'Laravel 12', category: 'Backend', level: 'Expert', hot: true },
    { name: 'PHP', category: 'Backend', level: 'Avancé' },
    { name: 'Python', category: 'Backend', level: 'Avancé' },
    { name: 'Prisma ORM', category: 'Backend', level: 'Expert' },

    // Bases de données
    { name: 'PostgreSQL', category: 'Bases de données', level: 'Expert', hot: true },
    { name: 'Supabase (RLS)', category: 'Bases de données', level: 'Expert', hot: true },
    { name: 'Redis (Caching & Queues)', category: 'Bases de données', level: 'Expert', hot: true },
    { name: 'MySQL', category: 'Bases de données', level: 'Avancé' },
    { name: 'Firebase', category: 'Bases de données', level: 'Avancé' },

    // Architecture & APIs
    { name: 'Clean Architecture', category: 'Architecture & APIs', level: 'Expert', hot: true },
    { name: 'Multi-Tenant SaaS', category: 'Architecture & APIs', level: 'Expert', hot: true },
    { name: 'REST API Design', category: 'Architecture & APIs', level: 'Expert', hot: true },
    { name: 'WebSockets / Socket.IO', category: 'Architecture & APIs', level: 'Expert', hot: true },
    { name: 'API Meta WhatsApp Cloud', category: 'Architecture & APIs', level: 'Expert', hot: true },
    { name: 'BullMQ Queues', category: 'Architecture & APIs', level: 'Expert' },
    { name: 'HMAC SHA256 & AES-256', category: 'Architecture & APIs', level: 'Expert' },
    { name: 'JWT & RBAC 4 Rôles', category: 'Architecture & APIs', level: 'Expert' },

    // DevOps & Outils
    { name: 'Docker & Compose', category: 'DevOps & Outils', level: 'Avancé', hot: true },
    { name: 'Git & GitHub Workflow', category: 'DevOps & Outils', level: 'Expert' },
    { name: 'Railway / Netlify / Vercel', category: 'DevOps & Outils', level: 'Expert' },
    { name: 'CI/CD Pipelines', category: 'DevOps & Outils', level: 'Avancé' },

    // SEO technique
    { name: 'Core Web Vitals 95+', category: 'SEO technique', level: 'Expert', hot: true },
    { name: 'JSON-LD & Schema.org', category: 'SEO technique', level: 'Expert', hot: true },
    { name: 'SEO Local (#1 Google Maps)', category: 'SEO technique', level: 'Expert', hot: true },
    { name: 'Puppeteer Pre-rendering', category: 'SEO technique', level: 'Expert' },
    { name: 'OpenGraph & Metatags', category: 'SEO technique', level: 'Expert' },
];
