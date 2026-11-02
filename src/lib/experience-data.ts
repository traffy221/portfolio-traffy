export interface Experience {
    role: string;
    company: string;
    location: string;
    period: string;
    summary: string;
}

export const experienceData: Experience[] = [
    {
        role: 'Développeur Full-Stack freelance',
        company: 'Indépendant',
        location: 'Thiès, Sénégal',
        period: 'Depuis juin 2026',
        summary: 'Sites, plateformes SaaS, paiements Mobile Money et SEO technique, au Sénégal et à distance.',
    },
    {
        role: 'Développeur Full-Stack',
        company: 'Kwingo SARL',
        location: 'Rufisque, Sénégal',
        period: 'Juin 2025 – Juin 2026',
        summary: 'Conception d\'une plateforme SaaS fintech multi-tenant, intégration de l\'API WhatsApp Business et mise en production.',
    },
    {
        role: 'Community Manager & Communication',
        company: 'PURS',
        location: 'Cameroun, à distance',
        period: 'Juin 2024 – Déc. 2024',
        summary: 'Stratégie digitale multi-plateformes et analyse des campagnes.',
    },
    {
        role: 'Développeur Web & SEO',
        company: 'Kwingo SARL',
        location: 'Rufisque, Sénégal',
        period: 'Déc. 2023 – Mai 2024',
        summary: '+30 % de trafic organique en 3 mois grâce à une refonte et un audit SEO complet.',
    },
    {
        role: 'Enseignant en informatique',
        company: 'École Le Petit Prince',
        location: 'Thiès, Sénégal',
        period: 'Nov. 2022 – Juin 2023',
        summary: 'Initiation au numérique pour les élèves du primaire.',
    },
];
