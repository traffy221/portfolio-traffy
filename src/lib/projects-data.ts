export interface Project {
    title: string;
    description: string;
    longDescription: string;
    technologies: string[];
    githubUrl?: string;
    liveUrl?: string;
    image?: string;
    category: 'saas' | 'ecommerce' | 'vitrine' | 'iot' | 'streaming';
    highlights?: string[];
}

export const projectCategories = [
    { key: 'all', label: 'Tous' },
    { key: 'saas', label: 'SaaS' },
    { key: 'streaming', label: 'Streaming' },
    { key: 'ecommerce', label: 'E-commerce' },
    { key: 'vitrine', label: 'Vitrine' },
    { key: 'iot', label: 'IoT' },
];

export const projectsData: Project[] = [
    {
        title: 'KwingoPay',
        description: 'SaaS Fintech & Automation Multi-tenant pour la gestion de campagnes WhatsApp et de wallets XOF.',
        longDescription: 'KwingoPay est une plateforme SaaS Fintech multi-tenant conçue avec une architecture Clean Architecture. Le backend Node.js/Express avec PostgreSQL (Supabase) utilise des files d\'attente distribuées BullMQ pour l\'envoi de campagnes WhatsApp à fort volume. Le système inclut une boîte de réception temps réel multi-agents (Socket.IO), une intégration API Meta WhatsApp Cloud avec sécurisation des webhooks (HMAC) et chiffrement AES-256 des tokens. Le dashboard analytics (Next.js 16, TypeScript, Zustand, Recharts) permet l\'import/export massif de contacts et le suivi des KPIs de livraison.',
        technologies: ['Next.js 16', 'Node.js/Express', 'PostgreSQL', 'Supabase', 'Redis', 'BullMQ', 'Socket.IO', 'API WhatsApp', 'Zustand', 'Recharts'],
        githubUrl: 'https://github.com/traffy221/Projet-KwingoPay',
        category: 'saas',
        highlights: ['Multi-tenant', 'Temps réel', 'Clean Architecture']
    },
    {
        title: 'Plateforme VOD & Streaming',
        description: 'Streaming vidéo sécurisé avec paiement Mobile Money et internationalisation multi-devises.',
        longDescription: 'Architecture Full-Stack sécurisée (Express 5, Prisma, PostgreSQL, Next.js 16/React 19) avec streaming vidéo HLS adaptatif via Mux et sessions de visionnage à tokens éphémères empêchant le hotlinking. Intégration paiement Mobile Money UEMOA (PayDunya, SoftPay : Wave, Orange Money) avec moteur de réconciliation automatique (cron) garantissant la délivrabilité des accès pendant les coupures réseau. Internationalisation FR/EN (next-intl, Geo-IP) multi-devises (EUR/XOF) et back-office admin avec auto-enrichissement des métadonnées via l\'API TMDB.',
        technologies: ['Next.js 16', 'Node.js/Express 5', 'Prisma', 'PostgreSQL', 'Mux (HLS)', 'PayDunya', 'SoftPay', 'next-intl'],
        liveUrl: 'https://www.moussaabsasene.com/fr',
        image: '/images/projects/msavod.png',
        category: 'streaming',
        highlights: ['HLS Adaptatif', 'Mobile Money', 'Multi-devises FR/EN']
    },
    {
        title: 'Spectra Lab',
        description: 'Site institutionnel interactif pour agence créative avec animations GSAP et design system glassmorphism.',
        longDescription: 'Plateforme institutionnelle interactive pour une agence créative : animations au scroll (GSAP ScrollTrigger), micro-interactions custom et design system glassmorphism. Développement d\'un calculateur de ROI dynamique multi-secteurs et mise en place du SEO technique complet (JSON-LD, OpenGraph, sitemap dynamique). Performance optimisée avec lazy loading et optimisation des Core Web Vitals.',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'GSAP', 'Framer Motion', 'Tailwind CSS'],
        liveUrl: 'https://spectralab.sn/',
        image: '/images/projects/spectralab.png',
        category: 'vitrine',
        highlights: ['GSAP ScrollTrigger', 'Calculateur ROI', 'Glassmorphism']
    },
    {
        title: 'DepannXpress',
        description: 'Site vitrine d\'urgence avec SEO local : #1 Google Maps et Top 4 Google en 23 jours.',
        longDescription: 'Architecture orientée urgence avec navigation sans friction, mobile-first et chargement instantané. Top 4 Google et #1 Google Maps sur "dépannage dakar" en seulement 23 jours, également #1 sur Perplexity AI. CTR organique de 6,8% (moyenne industrie 2-5%), 957 impressions en 22 jours. SEO technique complet avec JSON-LD, données structurées et optimisation Core Web Vitals.',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'SEO Local', 'JSON-LD'],
        liveUrl: 'https://depannxpress.sn/',
        image: '/images/projects/depannxpress.jpg',
        category: 'vitrine',
        highlights: ['#1 Google Maps', 'CTR 6.8%', 'Top 4 Google en 23j']
    },
    {
        title: 'Bëgg Lire',
        description: 'Marketplace littéraire communautaire avec 115+ endpoints API, paiement Mobile Money et espace média.',
        longDescription: 'Architecture Full-Stack complète : API REST Laravel 12 (115+ endpoints, authentification Sanctum/Google OAuth) et deux applications React 19/Vite (site public + back-office admin) avec Tailwind CSS, React Query et Recharts. Marketplace C2C de revente de livres d\'occasion (soumission, modération admin, statistiques vendeurs) et panier mixte multi-catégories (livres neufs/occasion, fournitures scolaires) avec paiement PayTech (Mobile Money) et cash à la livraison. Espace média & communauté : candidature blogueurs, articles et chroniques sérialisées par chapitres, commentaires/réactions dédupliqués, facturation PDF automatisée et pré-rendu SEO (Puppeteer).',
        technologies: ['React 19', 'Laravel 12', 'MySQL', 'PayTech', 'Google OAuth', 'Puppeteer', 'React Query', 'Recharts'],
        liveUrl: 'https://begglire.com',
        category: 'ecommerce',
        highlights: ['115+ endpoints API', 'Marketplace C2C', 'SEO Puppeteer']
    },
    {
        title: 'Plateforme IoT',
        description: 'Supervision & acquisition temps réel de banc de TP universitaire avec oscilloscope numérique virtuel.',
        longDescription: 'Digitalisation d\'un banc de TP universitaire (hardware to web) : liaison série UART avec un ESP32, diffusion temps réel des mesures via WebSockets et dashboard React avec oscilloscope numérique virtuel. API REST sécurisée par JWT et contrôle d\'accès par rôles (Étudiant, Enseignant, Technicien, Administrateur), mode simulation automatique en cas de déconnexion matérielle, export des données (CSV/JSON). Projet réalisé dans le cadre du mémoire de Master à l\'Université Iba Der Thiam de Thiès.',
        technologies: ['ESP32', 'Node.js/Express', 'React 19', 'Socket.IO', 'SQLite', 'JWT', 'RBAC'],
        category: 'iot',
        highlights: ['Hardware to Web', 'Oscilloscope virtuel', 'RBAC 4 rôles']
    },
    {
        title: 'Ghost Production',
        description: 'Site vitrine de production avec intégration YouTube API et SEO technique complet.',
        longDescription: 'Site vitrine pour cette boîte de production avec intégration dynamique des playlists YouTube via l\'API YouTube Data v3. SEO technique complet (JSON-LD, OpenGraph, WebP/AVIF, Core Web Vitals optimisés). Architecture Next.js avec génération statique pour des temps de chargement instantanés et une indexation optimale.',
        technologies: ['Next.js', 'YouTube API', 'SEO Local', 'JSON-LD', 'WebP/AVIF'],
        liveUrl: 'https://ghostprodsn.com/',
        image: '/images/projects/ghost.jpg',
        category: 'vitrine',
        highlights: ['YouTube API', 'WebP/AVIF', 'Core Web Vitals']
    }
];
