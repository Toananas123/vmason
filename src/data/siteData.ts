export const SITE_INFO = {
  brandName: 'V.Mason Couverture',
  legalName: 'V.Mason Artisan-Couverture',
  slogan: 'Protégez et valorisez votre maison grâce à notre savoir-faire en couverture et rénovation extérieure.',
  phoneDisplay: '06 98 15 43 65',
  phoneHref: 'tel:+33698154365',
  streetAddress: '10 rue du Dr Roux',
  postalCode: '91800',
  city: 'Brunoy',
  department: 'Essonne (91)',
  region: "Val d'Yerres · Essonne & Val-de-Marne",
  hoursShort: 'Lun – Sam : 08h00 – 19h30',
  hoursDetail: 'Du lundi au samedi de 08h00 à 19h30 · Fermé le dimanche',
  ratingValue: '4,8',
  ratingNumeric: 4.8,
  reviewCount: 19,
  addressNote: 'Siège sectoriel à Brunoy · Déplacement gratuit sur rendez-vous à votre domicile ou sur chantier.',
};

export const IMAGES = {
  heroRoof: '/src/assets/images/hero_toiture_brunoy_1797756954594.jpg',
  roofingWork: '/src/assets/images/couverture_tuiles_chantier_1797756955719.jpg',
  demoussage: '/src/assets/images/demoussage_nettoyage_toiture_1797756955745.jpg',
  velux: '/src/assets/images/pose_velux_toiture_1797756956268.jpg',
  facade: '/src/assets/images/ravalement_facade_enduit_1797756956919.jpg',
  roofPaint: '/src/assets/images/peinture_toiture_renovation_1797756957348.jpg',
};

export interface ServiceItem {
  id: string;
  index: string;
  category: 'couverture' | 'facade';
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  idealFor: string;
  estimatedDelay: string;
}

export const ROOFING_SERVICES: ServiceItem[] = [
  {
    id: 'pose-couverture',
    index: '01',
    category: 'couverture',
    title: 'Pose et travaux de couverture',
    shortTitle: 'Pose de couverture',
    tagline: 'Rénovation partielle ou complète de toiture en tuiles ou ardoises.',
    description:
      'Remplacement de couverture vieillissante, pose neuve sur extension ou réfection de versant complet. Nous assurons un alignement précis des matériaux et des finitions durables adaptées aux pavillons et maisons anciennes du Val d’Yerres.',
    image: IMAGES.roofingWork,
    imageAlt: 'Artisan couvreur posant des tuiles terre cuite à Brunoy',
    deliverables: [
      'Diagnostic visuel gratuit de l’état des tuiles et du faîtage',
      'Dépose soignée des anciens éléments et protection du chantier',
      'Pose de tuiles terre cuite, béton ou ardoises selon le style local',
      'Vérification des rives, alignements et nettoyage final',
    ],
    idealFor: 'Toiture ancienne, tuiles devenues poreuses ou projet de rénovation globale.',
    estimatedDelay: 'Sur devis selon surface',
  },
  {
    id: 'reparation-toiture',
    index: '02',
    category: 'couverture',
    title: 'Réparation de toiture',
    shortTitle: 'Réparation toiture',
    tagline: 'Remplacement rapide de tuiles cassées, déplacées ou endommagées.',
    description:
      'Les intempéries et le vieillissement fragilisent les points exposés de la couverture. Nous intervenons pour remplacer les tuiles fendues ou glissées, reprendre les éléments de faîtage abîmés et sécuriser la tenue de votre toit.',
    image: IMAGES.heroRoof,
    imageAlt: 'Toiture rénovée en tuiles terre cuite dans le Val d’Yerres',
    deliverables: [
      'Repérage ciblé des zones fragilisées sur les versants',
      'Remplacement à l’identique des tuiles cassées ou manquantes',
      'Reprise des emboîtements et scellements de faîtage',
      'Contrôle préventif de l’ensemble du pan concerné',
    ],
    idealFor: 'Tuiles envolées après un coup de vent, cassures localisées ou usure ponctuelle.',
    estimatedDelay: 'Intervention planifiée rapidement',
  },
  {
    id: 'entretien-nettoyage-toiture',
    index: '03',
    category: 'couverture',
    title: 'Entretien et nettoyage de toiture',
    shortTitle: 'Nettoyage toiture',
    tagline: 'Élimination des dépôts, feuilles et salissures atmosphériques.',
    description:
      'À proximité de la forêt de Sénart et de l’Yerres, les toitures accumulent rapidement débris végétaux et pollution. Un entretien régulier préserve la perméabilité des tuiles et prolonge nettement la durée de vie de votre couverture.',
    image: IMAGES.demoussage,
    imageAlt: 'Comparaison avant et après nettoyage professionnel de toiture',
    deliverables: [
      'Brossage manuel ou lavage maîtrisé adapté au matériau',
      'Évacuation des résidus végétaux et dépôts accumulés',
      'Inspection visuelle de chaque rangée de tuiles',
      'Conseils personnalisés sur la fréquence d’entretien',
    ],
    idealFor: 'Toiture ternie par le temps ou exposée aux arbres et à l’humidité.',
    estimatedDelay: '1 à 2 jours en moyenne',
  },
  {
    id: 'demoussage-toiture',
    index: '04',
    category: 'couverture',
    title: 'Démoussage de toiture',
    shortTitle: 'Démoussage',
    tagline: 'Traitement curatif et préventif contre mousses, lichens et algues.',
    description:
      'Les mousses retiennent l’humidité en surface et fragilisent les tuiles lors des cycles de gel et de dégel. Nous réalisons un démoussage soigné respectueux de la terre cuite, du béton ou de l’ardoise pour assainir durablement la couverture.',
    image: IMAGES.demoussage,
    imageAlt: 'Démoussage de tuiles terre cuite avant et après intervention',
    deliverables: [
      'Élimination mécanique des mousses épaisses et lichens',
      'Application d’un traitement anti-mousse adapté au support',
      'Rinçage contrôlé sans agresser la surface des tuiles',
      'Protection des abords, terrasses et plantations',
    ],
    idealFor: 'Présence de plaques vertes, traces noires ou lichen tenace sur les pans nord.',
    estimatedDelay: '1 à 2 jours selon accès',
  },
  {
    id: 'peinture-toiture',
    index: '05',
    category: 'couverture',
    title: 'Peinture de toiture',
    shortTitle: 'Peinture de toiture',
    tagline: 'Rénovation esthétique et couche protectrice uniforme pour vos tuiles.',
    description:
      'Après un nettoyage et un démoussage complets, la peinture de toiture redonne une teinte homogène et soutenue aux tuiles décolorées (terre cuite, rouge tuile, brun ou ardoise) tout en renforçant la résistance de surface face aux UV et à la pluie.',
    image: IMAGES.roofPaint,
    imageAlt: 'Toiture en tuiles fraîchement repeinte en rouge terre cuite',
    deliverables: [
      'Préparation rigoureuse du support propre et parfaitement sec',
      'Application homogène en deux passes croisées',
      'Choix de teinte harmonisé avec la commune et le voisinage',
      'Protection des menuiseries, façades et abords extérieurs',
    ],
    idealFor: 'Tuiles saines mais délavées souhaitant retrouver un aspect neuf sans tout remplacer.',
    estimatedDelay: '2 à 3 jours hors séchage',
  },
  {
    id: 'pose-velux',
    index: '06',
    category: 'couverture',
    title: 'Pose de fenêtres de toit (Velux)',
    shortTitle: 'Pose de Velux',
    tagline: 'Apport de lumière naturelle et aération optimale dans les combles.',
    description:
      'Création d’ouverture sur mesure ou remplacement d’une ancienne fenêtre de toit par un modèle Velux performant. Nous soignons l’intégration des raccords extérieurs dans la couverture pour une finition esthétique et durable.',
    image: IMAGES.velux,
    imageAlt: 'Pose de deux fenêtres de toit Velux sur une toiture en tuiles',
    deliverables: [
      'Étude d’emplacement pour maximiser la luminosité naturelle',
      'Création ou mise aux dimensions de l’ouverture de toit',
      'Pose de la fenêtre de toit Velux et du raccordement adapté',
      'Remise en place soignée des tuiles périphériques',
    ],
    idealFor: 'Combles aménagés, bureau sous pente, chambre ou remplacement de fenêtre vieillissante.',
    estimatedDelay: '1 à 2 jours par fenêtre',
  },
];

export const FACADE_SERVICES: ServiceItem[] = [
  {
    id: 'ravalement-facade',
    index: '01',
    category: 'facade',
    title: 'Ravalement de façade',
    shortTitle: 'Ravalement de façade',
    tagline: 'Remise en état complète des murs extérieurs et valorisation du bien.',
    description:
      'Le ravalement protège vos murs contre les agressions climatiques et redonne toute son allure à votre habitation. Nous intervenons sur les maisons individuelles, pavillons et locaux professionnels à Brunoy et dans les communes voisines.',
    image: IMAGES.facade,
    imageAlt: 'Ravalement complet d’une maison en pierre et enduit clair',
    deliverables: [
      'Diagnostic des façades (salissures, microfissures, farinage)',
      'Préparation et assainissement complet des supports',
      'Reprise des défauts de surface et encadrements',
      'Application du revêtement de finition adapté au bâti',
    ],
    idealFor: 'Façades ternies, encrassées ou nécessitant une mise à neuf globale.',
    estimatedDelay: 'Sur devis selon surface',
  },
  {
    id: 'nettoyage-facade',
    index: '02',
    category: 'facade',
    title: 'Nettoyage de façade',
    shortTitle: 'Nettoyage façade',
    tagline: 'Décrassage doux et traitement des traces vertes, rouges ou noires.',
    description:
      'Pollution urbaine, humidité et végétation laissent des coulures disgracieuses sur les enduits et pierres. Nous adaptons la pression et le traitement nettoyant à la nature exacte de votre mur pour préserver son aspect d’origine.',
    image: IMAGES.facade,
    imageAlt: 'Façade nettoyée et assainie sur un pavillon francilien',
    deliverables: [
      'Repérage du support (crépi, enduit minéral, pierre, brique)',
      'Protection des volets, fenêtres, sols et végétaux proches',
      'Nettoyage adapté sans abîmer le grain de la façade',
      'Rinçage propre et contrôle visuel des murs',
    ],
    idealFor: 'Traces d’humidité, mousses verticales ou noircissement lié à la pollution.',
    estimatedDelay: '1 à 2 jours en moyenne',
  },
  {
    id: 'peinture-facade',
    index: '03',
    category: 'facade',
    title: 'Peinture de façade',
    shortTitle: 'Peinture façade',
    tagline: 'Application de peintures extérieures résistantes aux intempéries.',
    description:
      'Rafraîchissez durablement l’esthétique de votre maison avec des peintures de façade respirantes et résistantes aux UV. Un large choix de teintes permet d’harmoniser parfaitement les murs extérieurs avec votre toiture.',
    image: IMAGES.roofPaint,
    imageAlt: 'Peinture de façade crème associée à une toiture rouge terre cuite',
    deliverables: [
      'Lessivage, brossage et préparation soignée du support',
      'Application d’une sous-couche fixatrice si nécessaire',
      'Mise en peinture extérieure uniforme en deux couches',
      'Finitions nettes des angles, appuis et bandeaux',
    ],
    idealFor: 'Façade saine dont la couleur est passée ou que vous souhaitez moderniser.',
    estimatedDelay: '2 à 4 jours selon surface',
  },
  {
    id: 'enduit-facade',
    index: '04',
    category: 'facade',
    title: 'Enduit de façade',
    shortTitle: 'Enduit de façade',
    tagline: 'Reprise et pose d’enduits talochés, grattés ou projetés.',
    description:
      'L’enduit constitue la première barrière protectrice de vos murs extérieurs tout en signant le caractère architectural de la maison. Nous réalisons la reprise d’enduits abîmés et l’application de finitions soignées.',
    image: IMAGES.facade,
    imageAlt: 'Finition d’enduit minéral clair sur façade résidentielle',
    deliverables: [
      'Préparation mécanique et dépoussiérage des murs',
      'Reprise des zones sonnant creux ou fissurées',
      'Application régulière de l’enduit adapté à la façade',
      'Finition homogène : grattée, talochée ou écrasée',
    ],
    idealFor: 'Enduit vieillissant, microfissuré, décollé ou projet de changement d’aspect.',
    estimatedDelay: 'Sur devis selon surface',
  },
];

export const ALL_SERVICES: ServiceItem[] = [...ROOFING_SERVICES, ...FACADE_SERVICES];

export interface ProjectItem {
  id: string;
  title: string;
  city: string;
  citySlug: string;
  category: 'couverture' | 'demoussage' | 'velux' | 'facade';
  categoryLabel: string;
  summary: string;
  beforeAfterNote: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'renovation-toiture-brunoy',
    title: 'Réfection complète de toiture en tuiles terre cuite',
    city: 'Brunoy',
    citySlug: 'brunoy',
    category: 'couverture',
    categoryLabel: 'Couverture',
    summary: 'Remise à neuf des versants principaux et du faîtage d’une maison familiale avec tuiles terre cuite nuancées.',
    beforeAfterNote: 'Toiture assainie et revalorisée',
    details: ['Pose de tuiles terre cuite', 'Reprise des rives et lucarnes', 'Faîtage aligné'],
    image: IMAGES.heroRoof,
    imageAlt: 'Maison rénovée à Brunoy avec nouvelle toiture en tuiles terre cuite rouge',
  },
  {
    id: 'demoussage-tuiles-montgeron',
    title: 'Démoussage intégral et nettoyage haute précision',
    city: 'Montgeron',
    citySlug: 'montgeron',
    category: 'demoussage',
    categoryLabel: 'Démoussage & Peinture',
    summary: 'Élimination complète des mousses et lichens sur un pavillon exposé nord, redonnant l’éclat d’origine aux tuiles.',
    beforeAfterNote: 'Avant / Après sur le même versant',
    details: ['Nettoyage maîtrisé des tuiles', 'Traitement anti-mousse', 'Protection des abords'],
    image: IMAGES.demoussage,
    imageAlt: 'Avant et après démoussage de toiture à Montgeron',
  },
  {
    id: 'pose-velux-yerres',
    title: 'Installation de deux fenêtres de toit Velux',
    city: 'Yerres',
    citySlug: 'yerres',
    category: 'velux',
    categoryLabel: 'Velux',
    summary: 'Pose jumelée de deux fenêtres de toit pour éclairer naturellement les combles aménagés d’une maison de ville.',
    beforeAfterNote: 'Gain immédiat en lumière naturelle',
    details: ['Création d’ouvertures', 'Intégration des raccords', 'Reprise des tuiles canal/mécaniques'],
    image: IMAGES.velux,
    imageAlt: 'Double pose de fenêtres de toit Velux à Yerres',
  },
  {
    id: 'ravalement-facade-boussy',
    title: 'Ravalement minéral et nettoyage de pierre meulière',
    city: 'Boussy-Saint-Antoine',
    citySlug: 'boussy-saint-antoine',
    category: 'facade',
    categoryLabel: 'Façade',
    summary: 'Rénovation d’une façade combinant soubassement en pierre et enduit clair sur les étages et encadrements.',
    beforeAfterNote: 'Finition nette des ouvertures et angles',
    details: ['Nettoyage doux des pierres', 'Enduit minéral ton pierre', 'Encadrements repris'],
    image: IMAGES.facade,
    imageAlt: 'Ravalement de façade en enduit clair et pierre à Boussy-Saint-Antoine',
  },
  {
    id: 'peinture-toiture-quincy',
    title: 'Peinture de toiture rouge terre cuite & harmonisation façade',
    city: 'Quincy-sous-Sénart',
    citySlug: 'quincy-sous-senart',
    category: 'demoussage',
    categoryLabel: 'Démoussage & Peinture',
    summary: 'Remise en peinture de la couverture après démoussage complet, associée au rafraîchissement des murs extérieurs.',
    beforeAfterNote: 'Un seul artisan pour toit et façade',
    details: ['Démoussage préalable', 'Peinture de toiture satinée', 'Peinture façade ton crème'],
    image: IMAGES.roofPaint,
    imageAlt: 'Toiture repeinte en rouge terre cuite et façade crème à Quincy-sous-Sénart',
  },
  {
    id: 'reparation-tuiles-epinay',
    title: 'Reprise de couverture et remplacement de tuiles',
    city: 'Épinay-sous-Sénart',
    citySlug: 'epinay-sous-senart',
    category: 'couverture',
    categoryLabel: 'Couverture',
    summary: 'Intervention soignée de remise en état d’un versant présentant plusieurs tuiles fissurées et déplacées.',
    beforeAfterNote: 'Alignement et tenue rétablis',
    details: ['Remplacement des tuiles abîmées', 'Contrôle de l’ensemble du pan', 'Chantier sécurisé'],
    image: IMAGES.roofingWork,
    imageAlt: 'Artisan couvreur remplaçant des tuiles terre cuite à Épinay-sous-Sénart',
  },
];

export interface ReviewItem {
  author: string;
  city: string;
  rating: number;
  service: string;
  text: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    author: 'Stéphane M.',
    city: 'Brunoy',
    rating: 5,
    service: 'Démoussage & réparation',
    text: 'Intervention rapide sur notre pavillon à Brunoy pour remplacer plusieurs tuiles cassées et démousser la toiture. Devis clair, chantier laissé propre et résultat impeccable.',
  },
  {
    author: 'Nathalie D.',
    city: 'Yerres',
    rating: 5,
    service: 'Ravalement de façade',
    text: 'Très satisfaite du nettoyage et de la peinture de notre façade. Les explications avant le début des travaux étaient précises et le délai annoncé a été tenu.',
  },
  {
    author: 'Laurent G.',
    city: 'Montgeron',
    rating: 5,
    service: 'Pose de Velux',
    text: 'Deux fenêtres de toit Velux posées proprement dans nos combles. Finition très soignée autour des tuiles et bonne communication tout au long de l’intervention.',
  },
  {
    author: 'Isabelle P.',
    city: 'Boussy-Saint-Antoine',
    rating: 4,
    service: 'Nettoyage & peinture toiture',
    text: 'Un seul interlocuteur pour remettre à neuf notre toiture très marquée par les mousses et rafraîchir le mur pignon. Travail sérieux et contact direct agréable.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Prise de contact directe',
    description: 'Appelez le 06 98 15 43 65 ou envoyez votre demande en 1 minute. Vous échangez directement avec l’artisan.',
  },
  {
    number: '02',
    title: 'Déplacement & diagnostic gratuits',
    description: 'Visite sur place à Brunoy et alentours pour évaluer l’état de votre toiture ou de votre façade.',
  },
  {
    number: '03',
    title: 'Devis écrit clair et détaillé',
    description: 'Chaque prestation, surface et finition est expliquée sans engagement ni frais cachés.',
  },
  {
    number: '04',
    title: 'Travaux soignés & chantier propre',
    description: 'Intervention planifiée du lundi au samedi, protection de vos extérieurs et vérification finale avec vous.',
  },
];

export const HOME_FAQS = [
  {
    question: 'Quelles prestations propose V.Mason Artisan-Couverture ?',
    answer:
      'V.Mason intervient sur deux métiers complémentaires : les travaux de couverture et toiture (pose, réparation, entretien, nettoyage, démoussage, peinture de toiture et pose de fenêtres de toit Velux) ainsi que les travaux de façade (ravalement, nettoyage, peinture et enduit de façade).',
  },
  {
    question: 'Le devis et le déplacement sont-ils gratuits ?',
    answer:
      'Oui, le déplacement sur place et l’établissement du devis sont gratuits et sans engagement pour les particuliers comme pour les professionnels à Brunoy et dans les communes alentour.',
  },
  {
    question: 'Dans quelles communes intervenez-vous autour de Brunoy ?',
    answer:
      'Nous intervenons à Brunoy (91800) ainsi que dans les communes voisines du Val d’Yerres et des alentours : Yerres, Épinay-sous-Sénart, Boussy-Saint-Antoine, Quincy-sous-Sénart, Montgeron, Périgny-sur-Yerres et Varennes-Jarcy.',
  },
  {
    question: 'Quels sont vos horaires d’ouverture et comment vous joindre ?',
    answer:
      'L’entreprise est joignable du lundi au samedi de 08h00 à 19h30 (fermé le dimanche) par téléphone au 06 98 15 43 65 ou via le formulaire de devis en ligne.',
  },
  {
    question: 'Peut-on confier la toiture et la façade à la même entreprise ?',
    answer:
      'Oui, c’est l’un des avantages clés de V.Mason : vous bénéficiez d’un seul interlocuteur pour planifier le nettoyage ou la peinture de votre toiture ainsi que le ravalement ou la peinture de votre façade, avec une parfaite harmonie des teintes.',
  },
];

export const TRUST_COMMITMENTS = [
  {
    value: '4,8 / 5',
    label: 'Note affichée',
    detail: 'Basée sur 19 avis attribués à Google',
  },
  {
    value: '0 €',
    label: 'Devis & déplacement',
    detail: 'Étude détaillée et sans engagement',
  },
  {
    value: '2 métiers',
    label: 'Toiture & Façade',
    detail: 'Un interlocuteur unique pour vos extérieurs',
  },
  {
    value: '6 j / 7',
    label: '08h00 – 19h30',
    detail: 'Du lundi au samedi · Particuliers & pros',
  },
];
