export interface Shot {
    url: string;
    image: string;
    alt: string;
    caption: string;
    mobile?: boolean;
}

export interface CaseStudy {
    slug: string;
    intro: string;
    role: string;
    need: string[];
    work: { title: string; text: string }[];
    results: { value: string; label: string; before?: string }[];
    resultsNote?: string;
    lesson: string;
    shots: Shot[];
}

const image = (name: string) => `/images/projects/${name}.webp`;

/* Seuls les projets qui ont une histoire à raconter ont leur page.
   Les chiffres viennent des sites publics ou du code : rien de confidentiel sur les clients. */
export const caseStudies: CaseStudy[] = [
    {
        slug: 'begg-lire',
        intro: 'Acheter un livre neuf, revendre un livre lu, partout au Sénégal.',
        role: 'Développement full-stack, en équipe',
        need: [
            'Bëgg Lire vend des livres neufs et permet aux lecteurs de revendre les leurs. Deux métiers très différents dans un même panier : un stock tenu par la librairie, et des annonces écrites par des centaines de particuliers.',
            'Il fallait que vendre soit simple pour un lecteur, que chaque annonce soit contrôlée avant publication, et que l\'équipe puisse tout piloter sans toucher au code.',
        ],
        work: [
            { title: 'Vendre en trois étapes', text: 'Le vendeur tape l\'ISBN : le titre, l\'auteur et la couverture se remplissent à partir du catalogue et des bases de livres en ligne. Il fixe son prix, l\'équipe valide.' },
            { title: 'Un seul panier', text: 'Livres neufs, livres d\'occasion et fournitures scolaires se commandent ensemble, avec paiement Mobile Money par PayTech ou à la livraison, puis une facture PDF.' },
            { title: 'Un vrai poste de pilotage', text: 'Le back-office réunit la modération des annonces, les commandes, les imports et exports Excel et les statistiques.' },
            { title: 'Visible sur Google', text: 'Le site est une application React : ses pages sont pré-rendues pour que les moteurs de recherche lisent chaque livre.' },
        ],
        results: [
            { value: '6 000+', label: 'livres disponibles' },
            { value: '300+', label: 'vendeurs actifs' },
            { value: '61', label: 'rayons au catalogue' },
        ],
        resultsNote: 'Chiffres affichés sur begglire.com en décembre 2026.',
        lesson: 'Le projet se construit à plusieurs, avec des merge requests relues par le développeur principal. Une marketplace vit de ses détails : un livre réservé par une personne ne doit plus pouvoir être vendu à une autre.',
        shots: [
            { url: 'https://begglire.com/acheter-livre', image: image('begglire-catalogue'), alt: 'Catalogue de livres de Bëgg Lire', caption: 'Le catalogue et ses filtres' },
            { url: 'https://begglire.com', image: image('begglire-mobile'), alt: 'Accueil de Bëgg Lire sur téléphone', caption: 'Sur téléphone', mobile: true },
            { url: 'https://begglire.com/fournitures', image: image('begglire-fournitures'), alt: 'Page des fournitures scolaires de Bëgg Lire', caption: 'Les fournitures scolaires' },
        ],
    },
    {
        slug: 'ghost-production',
        intro: 'Le site d\'une société de production qui se regarde comme un film.',
        role: 'Design, développement et SEO',
        need: [
            'Ghost Production filme des institutions, des marques et des concerts. Son site devait montrer ce niveau d\'exigence dès la première seconde, puis conduire deux publics très différents, une institution ou un artiste, vers une demande de devis.',
        ],
        work: [
            { title: 'Un plan-séquence', text: 'La page d\'accueil se déroule en scènes numérotées, comme un scénario. Elle s\'ouvre sur le logo traversé par des rayons de projecteur, dessinés en temps réel avec WebGL.' },
            { title: 'Des vidéos sans la lenteur', text: 'Les playlists YouTube sont préparées côté serveur et le lecteur ne se charge qu\'au clic. Une nouvelle vidéo publiée sur la chaîne peut rejoindre le site sans développeur.' },
            { title: 'Une page par métier', text: 'Film institutionnel, vidéo corporate, captation, clip, montage, drone : six pages de services, chacune reliée aux réalisations qui la prouvent.' },
            { title: 'Accessible et respectueux', text: 'Contrastes revus, formulaire lisible par un lecteur d\'écran, et mesure d\'audience chargée seulement après accord.' },
        ],
        results: [
            { value: '6', label: 'pages de services ciblées' },
            { value: '3', label: 'tournages racontés sur leur propre page' },
        ],
        lesson: 'Un site spectaculaire peut rester sobre : les animations les plus lourdes ont été retirées en cours de route, et la mise en scène y a gagné.',
        shots: [
            { url: 'https://ghostprodsn.com/projets', image: image('ghost-projets'), alt: 'Page des réalisations de Ghost Production', caption: 'Les réalisations' },
            { url: 'https://ghostprodsn.com/', image: image('ghost-mobile'), alt: 'Accueil de Ghost Production sur téléphone', caption: 'Sur téléphone', mobile: true },
            { url: 'https://ghostprodsn.com/services', image: image('ghost-services'), alt: 'Page des services de Ghost Production', caption: 'Les services' },
        ],
    },
    {
        slug: 'depannxpress',
        intro: 'Être trouvé au moment exact où la voiture s\'arrête.',
        role: 'Développement et SEO local',
        need: [
            'DepannXpress dépanne et remorque des voitures à Dakar, jour et nuit. L\'entreprise partait de zéro en ligne.',
            'Ses clients cherchent en urgence, au bord de la route, sur leur téléphone : 84 % des clics venaient d\'un mobile en avril 2026. Le site n\'avait qu\'un but, faire sonner le téléphone.',
        ],
        work: [
            { title: 'Un numéro, partout', text: 'Le bouton d\'appel reste sous le pouce à chaque écran. Aucune étape ne sépare la panne du dépanneur.' },
            { title: 'Une page par panne', text: 'Batterie, panne sèche, crevaison, autoroute à péage, VDN : huit pages répondent chacune à une recherche précise.' },
            { title: 'La fiche Google', text: 'Fiche d\'établissement, données structurées et contenus locaux racontent la même chose à Google.' },
            { title: 'Un site presque instantané', text: 'Toutes les pages sont générées à l\'avance et les images réduites, pour s\'ouvrir même avec un réseau faible.' },
        ],
        results: [
            { value: '58', before: '10', label: 'appels depuis la fiche Google' },
            { value: '38', before: '21', label: 'demandes d\'itinéraire' },
            { value: '1,5', before: '1,9', label: 'position moyenne sur « dépannage dakar »' },
        ],
        resultsNote: 'Appels et itinéraires : février et mars 2026 réunis, puis avril 2026 seul (Google Business Profile). Position : mars, puis avril 2026 (Search Console). Accompagnement mené avec l\'agence SpectraLab.',
        lesson: 'Tout n\'a pas progressé : le site s\'affichait plus souvent en avril, mais le taux de clic est passé de 6,8 % à 3,7 %. Être visible ne suffit pas, le titre doit aussi donner envie de cliquer.',
        shots: [
            { url: 'https://depannxpress.sn/services/remorquage-dakar', image: image('depannxpress-service'), alt: 'Page remorquage à Dakar de DepannXpress', caption: 'Une page pour chaque panne' },
            { url: 'https://depannxpress.sn/', image: image('depannxpress-mobile'), alt: 'Accueil de DepannXpress sur téléphone', caption: 'Sur téléphone', mobile: true },
            { url: 'https://depannxpress.sn/blog', image: image('depannxpress-blog'), alt: 'Blog de DepannXpress', caption: 'Les conseils du blog' },
        ],
    },
    {
        slug: 'vod',
        intro: 'La cinémathèque en ligne du cinéaste Moussa Sène Absa.',
        role: 'Conception, design et développement',
        need: [
            'Dix films, de 1991 à 2010. L\'idée : les louer à l\'unité, vingt-quatre heures, sans abonnement, depuis Dakar comme depuis Paris.',
            'Deux difficultés : protéger les films, et encaisser du Mobile Money sur un réseau qui peut couper au mauvais moment.',
        ],
        work: [
            { title: 'Chaque film a sa couleur', text: '« Les couleurs ont un sens », dit le cinéaste. Chaque film porte donc la sienne, relevée sur son affiche.' },
            { title: 'Un paiement qui ne se perd pas', text: 'Si la confirmation du paiement n\'arrive jamais, une vérification automatique toutes les cinq minutes retrouve la transaction et ouvre l\'accès au film.' },
            { title: 'Des films protégés', text: 'La vidéo s\'adapte au débit de chacun, et le lien de lecture est temporaire : le partager ne sert à rien.' },
            { title: 'Un prix juste selon le pays', text: 'Francs CFA en Afrique, euros en Europe, dollars ailleurs. Le site et ses e-mails existent en français et en anglais.' },
        ],
        results: [
            { value: '10', label: 'films en location' },
            { value: '24 h', label: 'd\'accès, sans abonnement' },
            { value: '2', label: 'langues, français et anglais' },
        ],
        lesson: 'Le plus dur n\'était pas la vidéo mais le paiement. Chaque opérateur a ses règles, et un client qui a payé doit voir son film, même si le réseau tombe.',
        shots: [
            { url: 'https://www.moussaabsasene.com/fr/browse', image: image('vod-catalogue'), alt: 'Catalogue des films de Moussa Sène Absa', caption: 'Le catalogue' },
            { url: 'https://www.moussaabsasene.com/fr', image: image('vod-mobile'), alt: 'Accueil de la plateforme sur téléphone', caption: 'Sur téléphone', mobile: true },
            { url: 'https://www.moussaabsasene.com/fr/films/cmo08iztj0002fcie2kbd8wj2', image: image('vod-film'), alt: 'Fiche du film Jaaraama', caption: 'La fiche d\'un film' },
        ],
    },
];

export const findCaseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug);
