import { IMAGES } from './siteData';

export interface CitySeoPage {
  slug: string;
  route: string;
  name: string;
  postalCode: string;
  department: string;
  distanceFromBrunoy: string;
  driveTime: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  targetKeywords: string[];
  heroIntro: string;
  localContextTitle: string;
  localContextBody: string;
  housingTypes: string;
  neighborhoods: string[];
  priorityServices: {
    title: string;
    detail: string;
    targetRoute: string;
  }[];
  localProject: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  nearbySlugs: string[];
  mapPos: { x: number; y: number };
}

export const CITIES: CitySeoPage[] = [
  {
    slug: 'brunoy',
    route: '/couvreur-brunoy',
    name: 'Brunoy',
    postalCode: '91800',
    department: 'Essonne (91)',
    distanceFromBrunoy: 'Commune de référence',
    driveTime: 'Sur place',
    seoTitle: 'Couvreur à Brunoy (91800) – Toiture & Façade | V.Mason',
    metaDescription:
      'Artisan couvreur à Brunoy (91800) : pose et réparation de toiture, démoussage, peinture, Velux et ravalement de façade. Note 4,8/5. Devis gratuit : 06 98 15 43 65.',
    h1: 'Artisan couvreur et rénovation de façade à Brunoy (91800)',
    targetKeywords: ['Couvreur à Brunoy', 'rénovation toiture Brunoy', 'ravalement façade Brunoy', 'démoussage Brunoy'],
    heroIntro:
      'Implanté au 10 rue du Dr Roux à Brunoy, V.Mason Artisan-Couverture intervient rapidement dans tous les quartiers de la commune pour entretenir, réparer ou rénover votre toiture et vos façades.',
    localContextTitle: 'Des interventions adaptées aux maisons et pavillons de Brunoy',
    localContextBody:
      'Entre les bords de l’Yerres, la lisière de la forêt de Sénart et les hauteurs du quartier des Pyramides, les couvertures brunoyennes subissent une humidité soutenue et la chute régulière de feuilles et de mousses. Nous adaptons nos travaux de nettoyage, de démoussage, de peinture et de réparation aux tuiles terre cuite, béton ou ardoise caractéristiques de Brunoy, tout en assurant la remise en état durable des façades en enduit ou en pierre.',
    housingTypes: 'Pavillons des années 30 à 80, maisons en meulière du centre, résidences récentes et locaux professionnels.',
    neighborhoods: ['Centre-ville', 'Les Bosserons', 'Les Pyramides', 'Les Hautes Mardelles', 'Val d’Yerres', 'Gare de Brunoy'],
    priorityServices: [
      {
        title: 'Réparation et pose de couverture à Brunoy',
        detail: 'Remplacement de tuiles cassées ou déplacées, reprise de faîtage et rénovation complète ou partielle de toiture.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Entretien, démoussage et peinture de toiture',
        detail: 'Nettoyage soigné des pans exposés à l’humidité de la forêt de Sénart et mise en peinture protectrice uniforme.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Pose de fenêtres de toit Velux à Brunoy',
        detail: 'Création d’ouverture ou remplacement de Velux pour éclairer naturellement vos combles et pièces sous pente.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Ravalement, nettoyage et enduit de façade',
        detail: 'Remise en propreté des façades noircies, reprise d’enduits et peintures extérieures assorties à votre toit.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Rénovation de couverture en tuiles terre cuite à Brunoy',
      description:
        'Intervention complète sur une maison individuelle proche du centre : dépose des anciennes tuiles poreuses, pose de tuiles terre cuite neuves et reprise soignée des lucarnes et faîtages.',
      image: IMAGES.heroRoof,
      imageAlt: 'Rénovation de toiture en tuiles terre cuite à Brunoy 91800',
    },
    faqs: [
      {
        question: 'Quel est le délai pour un devis de couvreur à Brunoy ?',
        answer:
          'Étant référencé directement à Brunoy (91800), V.Mason planifie votre visite sur place rapidement du lundi au samedi entre 08h00 et 19h30. Le déplacement et le devis sont gratuits.',
      },
      {
        question: 'Intervenez-vous pour le démoussage dans les quartiers boisés de Brunoy ?',
        answer:
          'Oui, nous intervenons fréquemment près des Bosserons, des Pyramides et de la lisière de Sénart où les mousses et lichens se développent plus vite sur les tuiles.',
      },
      {
        question: 'Puis-je combiner nettoyage de toiture et ravalement de façade à Brunoy ?',
        answer:
          'Tout à fait. Regrouper ces deux chantiers avec le même artisan permet de protéger l’ensemble de l’enveloppe de votre maison et d’harmoniser les coloris en une seule planification.',
      },
    ],
    nearbySlugs: ['yerres', 'boussy-saint-antoine', 'epinay-sous-senart', 'montgeron'],
    mapPos: { x: 250, y: 175 },
  },
  {
    slug: 'yerres',
    route: '/couvreur-yerres',
    name: 'Yerres',
    postalCode: '91330',
    department: 'Essonne (91)',
    distanceFromBrunoy: '3 km de Brunoy',
    driveTime: '8 min',
    seoTitle: 'Artisan couvreur à Yerres (91330) – Toiture & Façade',
    metaDescription:
      'Artisan couvreur à Yerres (91330) : réparation de toiture, démoussage, peinture, pose de Velux et ravalement de façade. Devis gratuit au 06 98 15 43 65.',
    h1: 'Artisan couvreur à Yerres (91330) : toiture et façade',
    targetKeywords: ['Artisan couvreur Yerres', 'réparation toiture Yerres', 'ravalement façade Yerres', 'Velux Yerres'],
    heroIntro:
      'À quelques minutes de notre base de Brunoy, V.Mason intervient sur tout le territoire de Yerres pour vos travaux de couverture, d’entretien de toiture, de pose de Velux et de ravalement de façade.',
    localContextTitle: 'Un savoir-faire soigné pour le patrimoine résidentiel de Yerres',
    localContextBody:
      'Des demeures de caractère près de la Propriété Caillebotte aux quartiers pavillonnaires des Abbaye, de la Grange et du Taillis, Yerres compte un grand nombre de toitures pentues et de façades claires ou en pierre. Nous intervenons avec des méthodes adaptées à chaque revêtement afin de préserver la tenue des tuiles et la netteté des murs extérieurs.',
    housingTypes: 'Maisons bourgeoises, pavillons familiaux des bords de l’Yerres, meulières et petits immeubles résidentiels.',
    neighborhoods: ['Centre-ville', 'Quartier des Abbaye', 'La Grange', 'Le Taillis', 'Gare de Yerres', 'Les Camaldules'],
    priorityServices: [
      {
        title: 'Réparation de toiture à Yerres',
        detail: 'Intervention ciblée sur tuiles cassées, glissées ou usées et remise en état des lignes de faîtage.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Nettoyage et démoussage de tuiles',
        detail: 'Traitement doux des mousses et traces vertes favorisées par la proximité immédiate de la rivière Yerres.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Pose de Velux dans les combles à Yerres',
        detail: 'Installation ou remplacement de fenêtres de toit pour gagner en luminosité dans les étages sous pente.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Ravalement, peinture et enduit de façade',
        detail: 'Nettoyage complet, reprise d’enduits fissurés et finitions extérieures durables sur maisons individuelles.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Installation de fenêtres de toit Velux à Yerres',
      description:
        'Pose jumelée de deux fenêtres de toit Velux sur un versant en tuiles terre cuite à Yerres, avec intégration précise des raccords et alignement propre des tuiles autour de chaque ouverture.',
      image: IMAGES.velux,
      imageAlt: 'Pose de deux fenêtres de toit Velux sur pavillon à Yerres 91330',
    },
    faqs: [
      {
        question: 'Le déplacement est-il gratuit pour une réparation de toiture à Yerres ?',
        answer:
          'Oui, Yerres étant limitrophe de Brunoy, le déplacement et le diagnostic pour établir votre devis de couverture ou de façade sont intégralement gratuits.',
      },
      {
        question: 'Remplacez-vous d’anciennes fenêtres de toit Velux à Yerres ?',
        answer:
          'Oui, nous réalisons aussi bien la pose de nouvelles fenêtres Velux que le remplacement de modèles anciens devenus ternes ou moins performants.',
      },
      {
        question: 'Intervenez-vous pour les façades en pierre ou en crépi à Yerres ?',
        answer:
          'Nous adaptons le nettoyage, l’enduit ou la peinture au type de mur rencontré (crépi, enduit minéral, soubassement en pierre) afin d’éviter toute dégradation du grain.',
      },
    ],
    nearbySlugs: ['brunoy', 'montgeron', 'epinay-sous-senart', 'boussy-saint-antoine'],
    mapPos: { x: 170, y: 120 },
  },
  {
    slug: 'epinay-sous-senart',
    route: '/couvreur-epinay-sous-senart',
    name: 'Épinay-sous-Sénart',
    postalCode: '91860',
    department: 'Essonne (91)',
    distanceFromBrunoy: '2,5 km de Brunoy',
    driveTime: '7 min',
    seoTitle: 'Couvreur à Épinay-sous-Sénart (91860) | V.Mason',
    metaDescription:
      'Couvreur à Épinay-sous-Sénart (91860) : pose et réparation de toiture, démoussage, peinture, Velux et façade. Devis et déplacement gratuits : 06 98 15 43 65.',
    h1: 'Couvreur et façadier à Épinay-sous-Sénart (91860)',
    targetKeywords: ['Couvreur Épinay-sous-Sénart', 'démoussage toiture Épinay-sous-Sénart', 'façade Épinay-sous-Sénart'],
    heroIntro:
      'Commune voisine immédiate de Brunoy, Épinay-sous-Sénart fait partie du cœur de secteur de V.Mason Artisan-Couverture pour tous vos travaux de toiture et de rénovation de façade.',
    localContextTitle: 'Entretien de toiture face au microclimat de la forêt de Sénart',
    localContextBody:
      'La forte présence végétale entre l’Yerres et la forêt domaniale de Sénart expose particulièrement les pavillons d’Épinay-sous-Sénart aux lichens, mousses et traces vertes sur les tuiles et les façades nord. Un entretien planifié (nettoyage, démoussage, peinture de protection) évite le vieillissement prématuré de vos extérieurs.',
    housingTypes: 'Pavillons en lotissement, maisons mitoyennes, habitations des bords de l’Yerres et bâtiments professionnels.',
    neighborhoods: ['La Plaine', 'Les Cinéastes', 'Bords de l’Yerres', 'Avenue Victor Hugo', 'Lisière de Sénart'],
    priorityServices: [
      {
        title: 'Pose et réparation de couverture',
        detail: 'Remplacement de tuiles endommagées, remise en état de pans abîmés et réfection de toiture complète.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Démoussage de toiture à Épinay-sous-Sénart',
        detail: 'Élimination en profondeur des mousses et résidus végétaux venus de la forêt et traitement protecteur.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Peinture de toiture et rénovation esthétique',
        detail: 'Redonnez une teinte homogène et protectrice à une couverture en tuiles ternies par les intempéries.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Nettoyage, ravalement et peinture de façade',
        detail: 'Traitement des façades marquées par l’humidité et mise en peinture extérieure durable.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Reprise de couverture en tuiles à Épinay-sous-Sénart',
      description:
        'Remplacement ciblé des tuiles terre cuite fissurées et réalignement du versant sur une maison individuelle proche des bords de l’Yerres.',
      image: IMAGES.roofingWork,
      imageAlt: 'Travaux de réparation de tuiles à Épinay-sous-Sénart 91860',
    },
    faqs: [
      {
        question: 'À quelle fréquence faut-il démousser une toiture à Épinay-sous-Sénart ?',
        answer:
          'Compte tenu de la proximité de la forêt de Sénart et de l’humidité de la vallée, un contrôle visuel tous les 2 ans et un nettoyage ou démoussage régulier selon l’encrassement sont conseillés.',
      },
      {
        question: 'Proposez-vous des devis gratuits pour les particuliers et les pros ?',
        answer:
          'Oui, V.Mason se déplace gratuitement à Épinay-sous-Sénart pour établir un devis écrit détaillé destiné aux particuliers comme aux professionnels.',
      },
      {
        question: 'Intervenez-vous pour les murs pignons noircis ?',
        answer:
          'Oui, nous réalisons le nettoyage, le ravalement, la reprise d’enduit et la peinture des façades et murs pignons exposés.',
      },
    ],
    nearbySlugs: ['brunoy', 'boussy-saint-antoine', 'quincy-sous-senart', 'yerres'],
    mapPos: { x: 255, y: 265 },
  },
  {
    slug: 'boussy-saint-antoine',
    route: '/couvreur-boussy-saint-antoine',
    name: 'Boussy-Saint-Antoine',
    postalCode: '91800',
    department: 'Essonne (91)',
    distanceFromBrunoy: '3,5 km de Brunoy',
    driveTime: '9 min',
    seoTitle: 'Entreprise de couverture Boussy-Saint-Antoine (91800)',
    metaDescription:
      'Entreprise de couverture à Boussy-Saint-Antoine (91800) : toiture, réparation, démoussage, Velux et ravalement de façade. Devis gratuit : 06 98 15 43 65.',
    h1: 'Entreprise de couverture et façade à Boussy-Saint-Antoine',
    targetKeywords: ['Entreprise de couverture Boussy-Saint-Antoine', 'couvreur Boussy-Saint-Antoine', 'ravalement Boussy'],
    heroIntro:
      'Partageant le même code postal 91800 que Brunoy, Boussy-Saint-Antoine bénéficie d’une proximité directe avec V.Mason pour vos projets de couverture, de peinture de toiture et de ravalement de façade.',
    localContextTitle: 'Protection durable des toitures et façades buxaciennes',
    localContextBody:
      'Entre le secteur du Val d’Yerres, le centre ancien et les quartiers résidentiels verdoyants de Boussy-Saint-Antoine, les maisons présentent une grande variété de tuiles et d’enduits clairs. Nous accompagnons les propriétaires dans la remise en état esthétique et technique de leurs extérieurs avec des finitions nettes et soignées.',
    housingTypes: 'Pavillons individuels, maisons de lotissement, maisons anciennes en pierre et résidences du Val d’Yerres.',
    neighborhoods: ['Centre-village', 'Les Friches', 'Le Bois de Sénart', 'Vallée de l’Yerres', 'Gare de Boussy'],
    priorityServices: [
      {
        title: 'Pose et rénovation de couverture',
        detail: 'Travaux complets ou partiels sur toitures en tuiles ou ardoises avec contrôle rigoureux des alignements.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Entretien et peinture de toiture',
        detail: 'Nettoyage, démoussage complet puis application d’une peinture de toiture pour raviver et protéger vos tuiles.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Pose de fenêtres de toit Velux',
        detail: 'Création d’ouverture sur toiture existante ou remplacement de Velux pour plus de clarté et de confort.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Ravalement et enduit de façade',
        detail: 'Nettoyage des pierres et crépis, reprise d’enduits et peinture extérieure assortie à votre habitation.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Ravalement et enduit minéral à Boussy-Saint-Antoine',
      description:
        'Remise en beauté d’une maison combinant soubassement pierre et étages enduits : nettoyage doux, reprise des encadrements de fenêtres et enduit minéral lumineux.',
      image: IMAGES.facade,
      imageAlt: 'Ravalement de façade pierre et enduit à Boussy-Saint-Antoine',
    },
    faqs: [
      {
        question: 'Quels délais de visite proposez-vous à Boussy-Saint-Antoine ?',
        answer:
          'Nous intervenons toute la semaine du lundi au samedi de 08h00 à 19h30 pour visiter votre chantier à Boussy-Saint-Antoine et vous remettre un devis gratuit.',
      },
      {
        question: 'La peinture de toiture convient-elle aux pavillons de Boussy-Saint-Antoine ?',
        answer:
          'Oui, lorsque les tuiles sont structurellement saines mais ternies ou devenues légèrement poreuses, le démoussage suivi d’une peinture de toiture offre une excellente alternative à la dépose complète.',
      },
      {
        question: 'Pouvez-vous nettoyer une façade en pierre sans l’abîmer ?',
        answer:
          'Oui, nous ajustons toujours la technique et la pression de lavage au support afin de désincruster les salissures sans fragiliser les pierres ni les joints.',
      },
    ],
    nearbySlugs: ['brunoy', 'epinay-sous-senart', 'quincy-sous-senart', 'perigny-sur-yerres'],
    mapPos: { x: 355, y: 205 },
  },
  {
    slug: 'quincy-sous-senart',
    route: '/couvreur-quincy-sous-senart',
    name: 'Quincy-sous-Sénart',
    postalCode: '91480',
    department: 'Essonne (91)',
    distanceFromBrunoy: '4,5 km de Brunoy',
    driveTime: '11 min',
    seoTitle: 'Réparation toiture Quincy-sous-Sénart (91480) | V.Mason',
    metaDescription:
      'Réparation et entretien de toiture à Quincy-sous-Sénart (91480) : couverture, démoussage, peinture, Velux et façade. Devis gratuit au 06 98 15 43 65.',
    h1: 'Réparation de toiture et façade à Quincy-sous-Sénart (91480)',
    targetKeywords: ['Réparation toiture Quincy-sous-Sénart', 'couvreur Quincy-sous-Sénart', 'peinture toiture Quincy'],
    heroIntro:
      'Pour une réparation de toiture, un démoussage complet, la pose d’un Velux ou un ravalement de façade à Quincy-sous-Sénart, V.Mason se déplace gratuitement pour établir votre diagnostic et devis.',
    localContextTitle: 'Des solutions fiables pour les toitures de Quincy-sous-Sénart',
    localContextBody:
      'Les zones pavillonnaires de Quincy-sous-Sénart regroupent des couvertures en tuiles mécaniques terre cuite et béton qui nécessitent une surveillance attentive des éléments de faîtage, des tuiles cassées après les coups de vent et des dépôts de mousse. Nous intervenons également sur les façades pour redonner éclat et protection à l’ensemble du bâti.',
    housingTypes: 'Pavillons familiaux, maisons de ville traditionnelles et bâtiments tertiaires du secteur.',
    neighborhoods: ['Centre-ville', 'Le Vieillet', 'Les Bouleaux', 'La Vallée', 'Limite Combs-la-Ville'],
    priorityServices: [
      {
        title: 'Réparation de toiture à Quincy-sous-Sénart',
        detail: 'Remplacement de tuiles fissurées ou manquantes et sécurisation des zones exposées au vent.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Démoussage et peinture de toiture',
        detail: 'Nettoyage soigné, traitement anti-mousse et couche de peinture protectrice rouge terre cuite ou brun.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Pose de fenêtres de toit Velux',
        detail: 'Intégration propre sur versant en tuiles pour aménager ou éclairer vos combles.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Ravalement et peinture de façade',
        detail: 'Remise à neuf des murs extérieurs avec nettoyage, enduit et peinture résistante aux UV.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Peinture de toiture et façade à Quincy-sous-Sénart',
      description:
        'Démoussage complet suivi d’une peinture de toiture rouge terre cuite satinée et d’une mise en peinture crème de la façade sur un pavillon de Quincy-sous-Sénart.',
      image: IMAGES.roofPaint,
      imageAlt: 'Peinture de toiture et façade rénovée à Quincy-sous-Sénart 91480',
    },
    faqs: [
      {
        question: 'Que faire en cas de tuiles cassées ou glissées à Quincy-sous-Sénart ?',
        answer:
          'Contactez-nous au 06 98 15 43 65 pour planifier une inspection rapide. Nous remplaçons les tuiles abîmées à l’identique afin de préserver la bonne protection du versant.',
      },
      {
        question: 'Est-ce que le devis est vraiment sans engagement ?',
        answer:
          'Oui, chaque demande donne lieu à une visite gratuite et un devis écrit clair que vous êtes totalement libre d’étudier.',
      },
      {
        question: 'Faites-vous aussi le ravalement d’enduit à Quincy-sous-Sénart ?',
        answer:
          'Oui, nous réalisons le ravalement, le nettoyage, la peinture et la pose ou reprise d’enduit de façade.',
      },
    ],
    nearbySlugs: ['epinay-sous-senart', 'boussy-saint-antoine', 'varennes-jarcy', 'brunoy'],
    mapPos: { x: 350, y: 290 },
  },
  {
    slug: 'montgeron',
    route: '/couvreur-montgeron',
    name: 'Montgeron',
    postalCode: '91230',
    department: 'Essonne (91)',
    distanceFromBrunoy: '5,5 km de Brunoy',
    driveTime: '12 min',
    seoTitle: 'Couvreur à Montgeron (91230) – Nettoyage & Toiture',
    metaDescription:
      'Couvreur à Montgeron (91230) : nettoyage et démoussage de toiture, réparation, pose de Velux et ravalement de façade. Devis gratuit au 06 98 15 43 65.',
    h1: 'Couvreur à Montgeron (91230) : toiture, nettoyage et façade',
    targetKeywords: ['Couvreur Montgeron', 'nettoyage toiture Montgeron', 'démoussage Montgeron', 'façade Montgeron'],
    heroIntro:
      'À 12 minutes de Brunoy, V.Mason Artisan-Couverture accompagne les propriétaires montgeronnais pour la pose, la réparation, le nettoyage de toiture et le ravalement de façade.',
    localContextTitle: 'Entretenir les belles toitures et façades de Montgeron',
    localContextBody:
      'De la forêt de Sénart au Réveil-Matin et au quartier de la Glacière, Montgeron associe pavillons arborés et maisons anciennes pleines de charme. Nous apportons un soin particulier au nettoyage et au démoussage des couvertures ombragées ainsi qu’à la mise en valeur des façades claires exposées aux axes routiers.',
    housingTypes: 'Pavillons de ville, maisons en meulière, demeures arborées proche Sénart et immeubles bas.',
    neighborhoods: ['La Glacière', 'Le Réveil-Matin', 'Centre-ville', 'L’Oly', 'Quartier de la Forêt', 'Gare de Montgeron'],
    priorityServices: [
      {
        title: 'Nettoyage et démoussage de toiture à Montgeron',
        detail: 'Élimination des mousses, lichens et dépôts de pollution pour retrouver des tuiles propres et saines.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Pose et réparation de couverture',
        detail: 'Reprise de versant, remplacement de tuiles endommagées et réfection de toiture en tuiles ou ardoises.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Peinture de toiture et pose de Velux',
        detail: 'Protection esthétique de vos tuiles et apport de lumière naturelle dans vos combles.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Ravalement et nettoyage de façade à Montgeron',
        detail: 'Désincrustation de la pollution atmosphérique, enduit de façade et peinture extérieure résistante.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Démoussage intégral avant / après à Montgeron',
      description:
        'Nettoyage complet d’un versant fortement envahi par les mousses à proximité du quartier de la Forêt, suivi d’un traitement protecteur sur l’ensemble des tuiles.',
      image: IMAGES.demoussage,
      imageAlt: 'Avant et après nettoyage et démoussage de toiture à Montgeron 91230',
    },
    faqs: [
      {
        question: 'Comment nettoyer une toiture très moussue à Montgeron sans abîmer les tuiles ?',
        answer:
          'Nous adaptons toujours la technique au matériau de la toiture (brossage manuel, lavage maîtrisé et traitement anti-mousse adapté) afin de préserver la surface protectrice des tuiles.',
      },
      {
        question: 'Vos déplacements à Montgeron sont-ils gratuits ?',
        answer:
          'Oui, le déplacement et l’établissement du devis sont gratuits sur toute la commune de Montgeron.',
      },
      {
        question: 'Intervenez-vous le samedi à Montgeron ?',
        answer:
          'Oui, nous sommes ouverts du lundi au samedi de 08h00 à 19h30 pour faciliter les visites et suivis de chantier.',
      },
    ],
    nearbySlugs: ['yerres', 'brunoy', 'epinay-sous-senart', 'boussy-saint-antoine'],
    mapPos: { x: 105, y: 205 },
  },
  {
    slug: 'perigny-sur-yerres',
    route: '/couvreur-perigny-sur-yerres',
    name: 'Périgny-sur-Yerres',
    postalCode: '94520',
    department: 'Val-de-Marne (94)',
    distanceFromBrunoy: '5 km de Brunoy',
    driveTime: '12 min',
    seoTitle: 'Artisan couvreur Périgny-sur-Yerres (94520) | V.Mason',
    metaDescription:
      'Artisan couvreur à Périgny-sur-Yerres (94520) : pose et réparation de toiture, démoussage, Velux et ravalement de façade. Devis gratuit : 06 98 15 43 65.',
    h1: 'Artisan couvreur et façadier à Périgny-sur-Yerres (94520)',
    targetKeywords: ['Artisan couvreur Périgny-sur-Yerres', 'toiture Périgny-sur-Yerres', 'ravalement Périgny-sur-Yerres'],
    heroIntro:
      'En limite immédiate de l’Essonne dans le Val-de-Marne, Périgny-sur-Yerres est facilement accessible depuis Brunoy pour tous vos travaux de couverture, d’entretien de toiture et de rénovation de façade.',
    localContextTitle: 'Un artisan de proximité pour le caractère résidentiel de Périgny',
    localContextBody:
      'Au bord de la rivière Yerres et entourée d’espaces verts, Périgny-sur-Yerres rassemble des maisons de caractère, des corps de ferme rénovés et des pavillons familiaux. La qualité de l’entretien des couvertures et des enduits de façade est essentielle pour préserver la valeur de ce patrimoine calme et recherché.',
    housingTypes: 'Maisons de village, pavillons sur terrain arboré, bâtisses rénovées des bords de l’Yerres.',
    neighborhoods: ['Bourg de Périgny', 'Bords de l’Yerres', 'Les Sablons', 'Secteur limitrophe Boussy / Mandres'],
    priorityServices: [
      {
        title: 'Travaux et réparation de couverture',
        detail: 'Pose de tuiles, réfection partielle ou complète et remplacement des éléments fissurés ou déplacés.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Démoussage et entretien régulier',
        detail: 'Nettoyage soigné des toitures exposées aux brumes de la vallée et à l’ombrage des grands arbres.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Pose de Velux à Périgny-sur-Yerres',
        detail: 'Apport de lumière dans les combles aménagés avec une intégration respectueuse des tuiles en place.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Ravalement, peinture et enduit de façade',
        detail: 'Remise en état complète des murs extérieurs et harmonisation des enduits avec le style local.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Rénovation façade & peinture toiture à Périgny-sur-Yerres',
      description:
        'Un chantier extérieur complet réunissant reprise d’enduit clair sur les murs et assainissement de la couverture en tuiles terre cuite.',
      image: IMAGES.facade,
      imageAlt: 'Façade rénovée à Périgny-sur-Yerres 94520',
    },
    faqs: [
      {
        question: 'Intervenez-vous bien à Périgny-sur-Yerres même s’il s’agit du Val-de-Marne (94) ?',
        answer:
          'Oui, Périgny-sur-Yerres est juste à côté de Boussy-Saint-Antoine et à une douzaine de minutes de Brunoy. Nous y intervenons avec le même service de devis et déplacement gratuits.',
      },
      {
        question: 'Puis-je demander un avis sur ma toiture avant de vendre ou d’acheter ?',
        answer:
          'Oui, vous pouvez nous appeler au 06 98 15 43 65 pour planifier une inspection visuelle et chiffrer d’éventuels travaux de rénovation ou d’entretien.',
      },
      {
        question: 'Travaillez-vous sur les enduits anciens et peintures de façade ?',
        answer:
          'Oui, nous réalisons le nettoyage, le ravalement, la reprise d’enduit et la peinture des façades résidentielles.',
      },
    ],
    nearbySlugs: ['boussy-saint-antoine', 'varennes-jarcy', 'brunoy', 'yerres'],
    mapPos: { x: 430, y: 120 },
  },
  {
    slug: 'varennes-jarcy',
    route: '/couvreur-varennes-jarcy',
    name: 'Varennes-Jarcy',
    postalCode: '91480',
    department: 'Essonne (91)',
    distanceFromBrunoy: '6 km de Brunoy',
    driveTime: '13 min',
    seoTitle: 'Couvreur à Varennes-Jarcy (91480) – Toiture & Façade',
    metaDescription:
      'Couvreur à Varennes-Jarcy (91480) : pose et réparation de toiture, démoussage, peinture, Velux et ravalement de façade. Devis gratuit : 06 98 15 43 65.',
    h1: 'Couvreur et rénovation de façade à Varennes-Jarcy (91480)',
    targetKeywords: ['Couvreur Varennes-Jarcy', 'réparation toiture Varennes-Jarcy', 'démoussage Varennes-Jarcy'],
    heroIntro:
      'V.Mason Artisan-Couverture se déplace jusqu’à Varennes-Jarcy pour entretenir, réparer et embellir vos toitures en tuiles ainsi que vos façades extérieures avec un interlocuteur unique.',
    localContextTitle: 'Savoir-faire artisanal pour les maisons de Varennes-Jarcy',
    localContextBody:
      'Village préservé bordé par l’Yerres et les plateaux agricoles de Brie, Varennes-Jarcy se distingue par ses maisons anciennes aux toitures en tuiles plates ou mécaniques et ses pavillons plus récents. Les vents dégagés et l’humidité des vallées y demandent un suivi sérieux des tuiles, du démoussage et des enduits de façade.',
    housingTypes: 'Maisons anciennes briardes, pavillons individuels sur grandes parcelles et résidences de village.',
    neighborhoods: ['Centre-village', 'Vallée de l’Yerres', 'Secteur des Écoles', 'Limite Quincy-sous-Sénart'],
    priorityServices: [
      {
        title: 'Pose et réparation de couverture',
        detail: 'Remplacement de tuiles déplacées par le vent, reprise de faîtage et rénovation partielle ou totale.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Nettoyage, démoussage et peinture de toiture',
        detail: 'Entretien complet des tuiles exposées aux intempéries et protection durable contre le verdissement.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Pose de fenêtres de toit Velux',
        detail: 'Ouverture lumineuse ou remplacement de fenêtre de toit existante dans vos combles.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Ravalement, nettoyage et enduit de façade',
        detail: 'Remise à neuf des murs extérieurs en pierre, crépi ou enduit traditionnel.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: 'Couverture et valorisation de façade à Varennes-Jarcy',
      description:
        'Travaux de remise en état d’une couverture terre cuite accompagnés d’un ravalement clair mettant en valeur le cachet traditionnel de la propriété.',
      image: IMAGES.heroRoof,
      imageAlt: 'Maison avec toiture en tuiles rénovée à Varennes-Jarcy 91480',
    },
    faqs: [
      {
        question: 'Le déplacement est-il offert à Varennes-Jarcy pour un devis ?',
        answer:
          'Oui, Varennes-Jarcy fait partie de notre secteur d’intervention autour de Brunoy : la visite et le devis écrit sont gratuits et sans engagement.',
      },
      {
        question: 'Intervenez-vous sur les toitures de maisons anciennes à Varennes-Jarcy ?',
        answer:
          'Oui, nous travaillons aussi bien sur les habitations récentes que sur les maisons traditionnelles en respectant les matériaux et l’harmonie de la commune.',
      },
      {
        question: 'Peut-on vous appeler directement pour convenir d’un rendez-vous ?',
        answer:
          'Oui, vous pouvez joindre V.Mason directement au 06 98 15 43 65 du lundi au samedi de 08h00 à 19h30.',
      },
    ],
    nearbySlugs: ['quincy-sous-senart', 'boussy-saint-antoine', 'perigny-sur-yerres', 'brunoy'],
    mapPos: { x: 435, y: 270 },
  },
];

export function getCityByRoute(route: string): CitySeoPage | undefined {
  return CITIES.find((c) => c.route === route);
}

export function getCityBySlug(slug: string): CitySeoPage | undefined {
  return CITIES.find((c) => c.slug === slug);
}
