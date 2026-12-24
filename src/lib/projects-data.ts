export interface Project {
    slug: string;
    title: string;
    kind: string;
    summary: string;
    proofValue: string;
    proofLabel: string;
    technologies: string[];
    liveUrl?: string;
    poster?: string;
    /** Le site autorise l'affichage en iframe : aperçu en direct possible. */
    embeddable?: boolean;
}

export const projectsData: Project[] = [
    {
        slug: 'begg-lire',
        title: 'Bëgg Lire',
        kind: 'Marketplace littéraire',
        summary: 'Une marketplace de livres neufs et d\'occasion : revente entre particuliers avec modération, panier mixte, paiement PayTech ou à la livraison, espace média et facturation PDF. Un site public, un back-office et une API sur mesure.',
        proofValue: '115+',
        proofLabel: 'endpoints d\'API REST',
        technologies: ['React 19', 'Laravel 12', 'MySQL', 'PayTech', 'Google OAuth', 'Puppeteer'],
        liveUrl: 'https://begglire.com',
        poster: '/images/projects/begglire.webp',
        embeddable: true,
    },
    {
        slug: 'ghost-production',
        title: 'Ghost Production',
        kind: 'Production audiovisuelle',
        summary: 'L\'identité web d\'une société de production vidéo à Dakar : une mise en scène cinématographique, des playlists YouTube intégrées dynamiquement et une génération statique pour un chargement immédiat.',
        proofValue: 'API YouTube',
        proofLabel: 'pour des réalisations toujours à jour',
        technologies: ['Next.js', 'YouTube Data API', 'SEO local', 'JSON-LD', 'WebP/AVIF'],
        liveUrl: 'https://ghostprodsn.com/',
        poster: '/images/projects/ghost.webp',
        embeddable: true,
    },
    {
        slug: 'depannxpress',
        title: 'DepannXpress',
        kind: 'Dépannage d\'urgence',
        summary: 'Un site pensé pour décrocher des appels : navigation sans friction, mobile d\'abord, chargement instantané et SEO local complet. Top 4 Google sur « dépannage dakar » en 23 jours, et presque six fois plus d\'appels en avril 2026 que sur les deux mois précédents.',
        proofValue: '#1',
        proofLabel: 'sur Google Maps en 23 jours',
        technologies: ['Next.js', 'React', 'Tailwind CSS', 'SEO local', 'JSON-LD'],
        liveUrl: 'https://depannxpress.sn/',
        poster: '/images/projects/depannxpress.webp',
        embeddable: true,
    },
    {
        slug: 'vod',
        title: 'Plateforme VOD',
        kind: 'Streaming vidéo',
        summary: 'Un service de vidéo à la demande avec sessions de visionnage sécurisées, paiement Wave et Orange Money, réconciliation automatique pendant les coupures réseau, site bilingue et multi-devises EUR/XOF.',
        proofValue: 'HLS',
        proofLabel: 'streaming adaptatif et Mobile Money',
        technologies: ['Next.js 16', 'Express 5', 'Prisma', 'PostgreSQL', 'Mux', 'PayDunya'],
        liveUrl: 'https://www.moussaabsasene.com/fr',
        poster: '/images/projects/vod.webp',
    },
    {
        slug: 'spectra-lab',
        title: 'Spectra Lab',
        kind: 'Agence créative',
        summary: 'Le site d\'une agence de communication à Dakar : une page par service, des formules claires, une étude de cas chiffrée, un blog et un calculateur de retour sur investissement publicitaire.',
        proofValue: 'ROI',
        proofLabel: 'calculateur dynamique multi-secteurs',
        technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'SEO local'],
        liveUrl: 'https://spectralab.sn/',
        poster: '/images/projects/spectralab.webp',
    },
    {
        slug: 'banc-tp',
        title: 'Banc de TP',
        kind: 'Projet de Master, IoT',
        summary: 'Des travaux pratiques d\'électricité à distance, conçus pour l\'Université Iba Der Thiam de Thiès. Un ESP32 envoie les mesures en Wi-Fi, le serveur calcule la résistance et le navigateur l\'affiche en temps réel. Quatre espaces, de l\'étudiant à l\'administrateur.',
        proofValue: '2 méthodes',
        proofLabel: 'voltampèremétrique et pont de Wheatstone',
        technologies: ['ESP32', 'C++', 'Next.js 16', 'TypeScript', 'Supabase Realtime', 'PostgreSQL'],
        liveUrl: 'https://projetmaster.vercel.app/',
        poster: '/images/projects/banc-tp.webp',
    },
];
