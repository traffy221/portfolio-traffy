export interface Experience {
    role: string;
    company: string;
    location: string;
    period: string;
    description: string[];
    highlight?: string;
}

export const experienceData: Experience[] = [
    {
        role: 'Community Manager & Responsable Communication',
        company: 'Serge Espoir Matomba – PURS (Peuple Uni pour la Rénovation Sociale)',
        location: 'Cameroun',
        period: 'Juin 2024 – Déc. 2024',
        description: [
            'Accompagnement dans la réflexion et le déploiement d\'une stratégie de communication politique digitale impactante',
            'Création d\'une véritable communauté engagée à travers l\'animation quotidienne des réseaux sociaux (Twitter, Facebook, Instagram)',
            'Rédaction de contenus éditoriaux inspirants et adaptés à la sensibilité de chaque plateforme',
            'Réalisation d\'un audit bienveillant de la communication de For You Media Africa, avec des recommandations actionnables',
            'Suivi attentif des retours (portée, engagement) pour faire évoluer la stratégie en continu'
        ],
        highlight: 'Expérience internationale'
    },
    {
        role: 'Développeur Web – SEO – Community Manager',
        company: 'Kwingo SARL',
        location: 'Rufisque, Sénégal',
        period: 'Déc. 2023 – Mai 2024',
        description: [
            'Imagination et développement complet d\'une vitrine web moderne, fluide et agréable à parcourir sur tous les écrans',
            'Mise en place d\'une stratégie SEO bienveillante pour aider l\'application et le site à trouver naturellement leur public',
            'Élaboration d\'une voix de marque authentique sur Facebook, LinkedIn et Instagram',
            'Fidélisation et croissance naturelle (+30% de visites en 3 mois) grâce à des contenus qui résonnent avec l\'audience'
        ],
        highlight: '+30% trafic organique en 3 mois'
    },
    {
        role: 'Professeur en Informatique',
        company: 'École Le Petit Prince',
        location: 'Thiès, Sénégal',
        period: 'Nov. 2022 – Juin 2023',
        description: [
            'Partage de ma passion pour le numérique en initiant de jeunes élèves du primaire aux bases de l\'informatique',
            'Découverte ludique et bienveillante des outils de création et de bureautique (Word, Excel, Paint)',
            'Conception de supports d\'apprentissage imagés, colorés et adaptés au rythme de chaque enfant'
        ]
    }
];
