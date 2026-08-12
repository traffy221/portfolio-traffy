export interface Experience {
    role: string;
    company: string;
    location: string;
    period: string;
    description: string[];
    highlight?: string;
    isCurrent?: boolean;
}

export const experienceData: Experience[] = [
    {
        role: 'Développeur Full-Stack',
        company: 'Kwingo SARL',
        location: 'Rufisque, Sénégal',
        period: 'Juin 2025 – Juin 2026',
        description: [
            'Conçu et développé KwingoPay, plateforme SaaS Fintech multi-tenant (Next.js 16, Node.js) : architecture Clean Architecture, module Wallet XOF temps réel et isolation stricte des données par entreprise cliente',
            'Intégré l\'API Meta WhatsApp Business (webhooks sécurisés HMAC) pour automatiser la communication client à grande échelle',
            'Déployé et maintenu l\'infrastructure de production sur Railway et Netlify, garantissant la continuité de service'
        ],
        highlight: 'SaaS Multi-tenant',
        isCurrent: true
    },
    {
        role: 'Community Manager & Responsable Communication',
        company: 'PURS (Serge Espoir Matomba)',
        location: 'Cameroun (Télétravail)',
        period: 'Juin 2024 – Déc. 2024',
        description: [
            'Stratégie digitale multi-plateformes (Facebook, Instagram, LinkedIn, TikTok) et audit de la communication de For You Media Africa',
            'Analyse data-driven des campagnes et augmentation significative de l\'engagement communautaire',
            'Création de contenus éditoriaux adaptés à la sensibilité de chaque plateforme'
        ],
        highlight: 'Expérience internationale'
    },
    {
        role: 'Développeur Web, SEO & Community Manager',
        company: 'Kwingo SARL',
        location: 'Rufisque, Sénégal',
        period: 'Déc. 2023 – Mai 2024',
        description: [
            '+30% de trafic organique en 3 mois grâce à une refonte WordPress et un audit SEO complet',
            'Optimisation des Core Web Vitals et mise en place d\'une stratégie de contenu multi-plateformes',
            'Fidélisation et croissance naturelle de l\'audience grâce à des contenus qui résonnent'
        ],
        highlight: '+30% trafic organique'
    },
    {
        role: 'Enseignant Informatique',
        company: 'École Le Petit Prince',
        location: 'Thiès, Sénégal',
        period: 'Nov. 2022 – Juin 2023',
        description: [
            'Initiation aux outils numériques, bureautique et usages du web pour les élèves du primaire',
            'Conception de supports d\'apprentissage adaptés au rythme de chaque enfant'
        ]
    }
];
