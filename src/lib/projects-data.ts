export interface Project {
    title: string;
    description: string;
    longDescription: string;
    technologies: string[];
    githubUrl?: string;
    liveUrl?: string;
    image?: string;
}

export const projectsData: Project[] = [
    {
        title: 'Bëgg Lire (Plateforme Littéraire)',
        description: 'Une application pensée pour connecter les passionnés de lecture.',
        longDescription: 'Bëgg Lire est né de la volonté de simplifier la gestion de bibliothèques personnelles. En utilisant Laravel et React, j\'ai créé un espace fluide où l\'ajout d\'un livre se fait en un clin d\'œil grâce à la reconnaissance ISBN. Le tableau de bord administrateur a été pensé pour être aussi intuitif que performant.',
        technologies: ['Laravel', 'React', 'Vite', 'Tailwind CSS', 'Google Books API'],
        image: '/images/projects/begglire.jpg'
    },
    {
        title: 'Ghost Production',
        description: 'Optimiser la visibilité en ligne avec élégance.',
        longDescription: 'Pour Ghost Production, l\'objectif était de rendre leur vitrine digitale aussi qualitative que leurs services. J\'ai mis en place une stratégie SEO sur mesure, garantissant que leur site se charge instantanément et s\'affiche parfaitement sur les réseaux sociaux, tout en ciblant leur public local.',
        technologies: ['SEO Local', 'JSON-LD', 'WebP/AVIF', 'OpenGraph'],
        image: '/images/projects/ghost.jpg',
        liveUrl: 'https://ghostprodsn.com/'
    },
    {
        title: 'DepannXpress',
        description: 'Une plateforme d\'urgence repensée pour la serrénité.',
        longDescription: 'Quand on a besoin d\'un dépannage, le parcours utilisateur doit être sans friction. Lors de la refonte de DepannXpress, mon but a été d\'offrir une navigation rassurante et ultra-fluide. J\'ai restructuré leur présence pour être trouvables immédiatement dans les moments critiques.',
        technologies: ['Next.js', 'React', 'SEO Local', 'Tailwind CSS'],
        image: '/images/projects/depannxpress.jpg',
        liveUrl: 'https://depannxpress.sn/'
    },
    {
        title: 'Teranga Blues',
        description: 'Un espace de réflexion et de partage sociétal.',
        longDescription: 'Teranga Blues est un projet de cœur, conçu comme un journal numérique moderne. J\'ai voulu créer une atmosphère paisible, propice à la lecture et à l\'échange d\'idées. La technologie s\'efface ici au profit du contenu, offrant une expérience immersive et accessible.',
        technologies: ['Next.js', 'TypeScript', 'MDX', 'Tailwind CSS', 'Netlify'],
        githubUrl: 'https://github.com/traffy221/blog-teranga-blues',
        liveUrl: 'https://terangablues.netlify.app/',
        image: '/images/projects/teranga-blues.jpg'
    },
    {
        title: 'Kwingo Pay',
        description: 'Simplifier la communication client au quotidien.',
        longDescription: 'Comment rapprocher les entreprises de leurs clients ? Avec Kwingo Pay, j\'ai participé à concevoir un outil permettant de gérer des campagnes WhatsApp de manière éthique et organisée. L\'interface a été imaginée pour réduire la charge mentale des équipes commerciales.',
        technologies: ['Next.js', 'Node.js', 'Supabase', 'PostgreSQL', 'WhatsApp API'],
        githubUrl: 'https://github.com/traffy221/Projet-KwingoPay',
        image: '/images/projects/kwingo.jpg'
    }
];
