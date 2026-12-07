export const WHATSAPP_URL = 'https://wa.me/22376421890';
export const PHONE_DISPLAY = '+223 76 42 18 90';
export const ADDRESS_FULL = 'Hamdallaye ACI 2000, Rue 312, près de la Place CAN, Bamako, Mali';
export const ADDRESS_SHORT = 'Hamdallaye ACI 2000, Rue 312, Bamako, Mali';
export const HOURS_TEXT = 'Lun – Sam · 08h00 – 18h30';

export const IMAGES = {
  logo: '/assets/aistudio/Logo_MYC_D_coration___Peinture_inspir__d_Afrique_78047b03.png',
  heroCraft: '/images/mortier_karite_bogolan.jpg',
  heroPainting: '/images/salon_peinture_indigo.jpg',
  craftMortier: '/images/mortier_karite_bogolan.jpg',
  craftCalebasse: '/images/calebasse_ceremonie_mali.jpg',
  craftPilon: '/images/mortier_karite_bogolan.jpg',
  craftKourou: '/images/tabouret_kourou_atelier.jpg',
  paintInterior: '/images/salon_peinture_indigo.jpg',
  paintExterior: '/images/facade_villa_bamako.jpg',
  paintDecorative: '/images/stuc_mineral_ocre.jpg',
  beforeRoom: '/images/salon_peinture_indigo.jpg',
  afterRoom: '/images/salon_peinture_indigo.jpg',
  aboutAtelier: '/images/tabouret_kourou_atelier.jpg',
} as const;

export interface CraftItem {
  id: string;
  categoryLabel: string;
  shortTitle: string;
  fullTitle: string;
  materialTag: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  alt: string;
  useCustomPilonVisual?: boolean;
}

export const CRAFT_ITEMS: CraftItem[] = [
  {
    id: 'mortier',
    categoryLabel: 'Mortier',
    shortTitle: 'Mortier Karité Bogolan',
    fullTitle: 'Mortiers décorés',
    materialTag: 'Bois de karité massif',
    shortDesc: 'Bois massif sculpté, frise ocre et noir charbon.',
    fullDesc:
      "Pièces sculptées d'un seul bloc, poncées à la main et habillées de frises bogolan ocre, charbon et or discret.",
    image: IMAGES.craftMortier,
    alt: 'Mortier en bois sculpté motifs bogolan',
  },
  {
    id: 'calebasse',
    categoryLabel: 'Calebasse',
    shortTitle: 'Calebasse Cérémonie',
    fullTitle: "Calebasses d'apparat",
    materialTag: 'Gravure & Pigments',
    shortDesc: 'Gravure fine et rehauts dorés sur courge séchée.',
    fullDesc:
      'Calebasses séchées et gravées au ciseau fin, rehaussées de motifs géométriques maliens et protégées par un vernis mat.',
    image: IMAGES.craftCalebasse,
    alt: 'Calebasse gravée aux motifs maliens',
  },
  {
    id: 'pilon',
    categoryLabel: 'Pilons',
    shortTitle: 'Trio de Pilons Sculptés',
    fullTitle: 'Pilons sculptés',
    materialTag: 'Pièces murales & Sculpturales',
    shortDesc: 'Anneaux pyrogravés et finition cire naturelle.',
    fullDesc:
      "Pilons traditionnels en bois dur polis, ornés d'anneaux pyrogravés et de touches terre cuite pour compositions murales.",
    image: IMAGES.craftPilon,
    alt: 'Pilons en bois décorés à la main',
    useCustomPilonVisual: true,
  },
  {
    id: 'kourou',
    categoryLabel: 'Tabouret Kourou',
    shortTitle: 'Kourou Bambara',
    fullTitle: 'Tabourets « Kourou »',
    materialTag: 'Assise Bambara',
    shortDesc: 'Assise monobloc patinée pour salon ou véranda.',
    fullDesc:
      "Tabourets bas traditionnels en bois massif patiné, alliant confort d'assise, gravures discrètes et robustesse durable.",
    image: IMAGES.craftKourou,
    alt: 'Tabouret traditionnel kourou en bois',
  },
];

export interface PaintingService {
  id: string;
  tag: string;
  title: string;
  homeTitle: string;
  homeDesc: string;
  fullDesc: string;
  image: string;
  alt: string;
}

export const PAINTING_SERVICES: PaintingService[] = [
  {
    id: 'interieur',
    tag: 'Peinture intérieure',
    title: 'Peinture intérieure',
    homeTitle: 'Villa Badalabougou',
    homeDesc: "Enduit lissé, blanc cassé velours et mur d'accent indigo profond.",
    fullDesc:
      'Application de peintures mates, velours ou satinées lessivables pour chambres, séjours et espaces de travail.',
    image: IMAGES.paintInterior,
    alt: 'Salon moderne peint en blanc cassé et indigo',
  },
  {
    id: 'exterieur',
    tag: 'Façade extérieure',
    title: 'Peinture extérieure',
    homeTitle: 'Résidence ACI 2000',
    homeDesc: 'Traitement anti-humidité et revêtement haute résistance UV.',
    fullDesc:
      "Revêtements de façade résistants au soleil intense, à la poussière d'harmattan et aux pluies d'hivernage.",
    image: IMAGES.paintExterior,
    alt: 'Façade extérieure rénovée à Bamako',
  },
  {
    id: 'decorative',
    tag: 'Finition décorative',
    title: 'Finitions décoratives',
    homeTitle: 'Hall Hôtel Mandé',
    homeDesc: 'Stuc minéral effet terre cuite avec reflets dorés subtils.',
    fullDesc:
      'Stucs minéraux, effets sablés, tadelakt contemporain et patines sur mesure pour murs de prestige.',
    image: IMAGES.paintDecorative,
    alt: 'Enduit décoratif minéral ocre',
  },
  {
    id: 'renovation',
    tag: 'Rénovation',
    title: 'Rénovation & Remise à neuf',
    homeTitle: 'Rénovation Hamdallaye',
    homeDesc: 'Reprise des fissures et remise en état complète.',
    fullDesc:
      "Traitement des fissures et de l'humidité, ratissage à l'enduit et remise en état complète avant livraison.",
    image: IMAGES.afterRoom,
    alt: "Rénovation complète d'une pièce",
  },
];

export interface PortfolioProject {
  id: string;
  category: 'paint' | 'craft';
  categoryTag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'villa-badalabougou',
    category: 'paint',
    categoryTag: 'Peinture · Intérieur',
    title: 'Villa Badalabougou',
    description: "Finition velours blanc cassé et mur d'accent indigo.",
    image: IMAGES.paintInterior,
    alt: 'Salon Villa Badalabougou',
    href: '#avant-apres',
  },
  {
    id: 'collection-mande',
    category: 'craft',
    categoryTag: 'Artisanat · Mortier',
    title: 'Collection Résidence Mandé',
    description: "Série de mortiers et pilons bogolan pour hall d'accueil.",
    image: IMAGES.craftMortier,
    alt: 'Mortier sculpté collection Bamako',
    href: '/decoration-artisanale',
  },
  {
    id: 'residence-aci-2000',
    category: 'paint',
    categoryTag: 'Peinture · Extérieur',
    title: 'Résidence ACI 2000',
    description: 'Ravalement complet de façade et encadrements terre cuite.',
    image: IMAGES.paintExterior,
    alt: 'Façade Résidence ACI 2000',
    href: '#avant-apres',
  },
  {
    id: 'calebasses-djoliba',
    category: 'craft',
    categoryTag: 'Artisanat · Calebasse',
    title: 'Calebasses Hôtel Djoliba',
    description: 'Ensemble décoratif mural gravé avec filets dorés.',
    image: IMAGES.craftCalebasse,
    alt: 'Calebasse gravée or',
    href: '/decoration-artisanale',
  },
  {
    id: 'bureaux-sotuba',
    category: 'paint',
    categoryTag: 'Peinture · Décorative',
    title: 'Bureaux Sotuba',
    description: 'Enduit minéral texturé dans le hall de direction.',
    image: IMAGES.paintDecorative,
    alt: 'Stuc décoratif ocre',
    href: '#avant-apres',
  },
  {
    id: 'salon-kourou',
    category: 'craft',
    categoryTag: 'Artisanat · Kourou',
    title: 'Salon Kourou Baco-Djicoroni',
    description: 'Six tabourets bambara assortis pour un salon privé.',
    image: IMAGES.craftKourou,
    alt: 'Tabouret kourou sculpté',
    href: '/decoration-artisanale',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      '« L’équipe a repeint toute notre villa à Baco-Djicoroni en dix jours sans aucune tache. Le rendu indigo dans le salon est magnifique. »',
    author: 'Aminata Traoré',
    role: 'Particulière · Baco-Djicoroni',
  },
  {
    quote:
      '« Nous avons commandé six tabourets kourou et trois mortiers décorés pour notre espace d’accueil. Chaque pièce porte une vraie signature. »',
    author: 'Ibrahim Diallo',
    role: 'Architecte d’intérieur · ACI 2000',
  },
  {
    quote:
      '« Devis détaillé dès le lendemain de la visite et respect strict des délais pour la façade de nos bureaux à Sotuba. »',
    author: 'Fatoumata Keïta',
    role: 'Directrice · Cabinet Sotuba',
  },
];
