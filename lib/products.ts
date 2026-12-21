import { BUNDLE_PRICES } from './config'

/**
 * Centralized product dataset. Every card, page, recommendation, comparison and
 * cart line reads from here. Names, images and prices come from taurusmaroc.ma
 * (December 2026) when available. Fields marked DEMO are demonstration data
 * that must be replaced by the WooCommerce catalogue during integration.
 */

export type BrandId = 'taurus' | 'mellerware' | 'solac'
export type StockStatus = 'en-stock' | 'stock-limite' | 'indisponible'

export interface Spec {
  label: string
  value: string
}

export interface Product {
  id: string
  sku: string
  name: string
  shortName: string
  brand: BrandId
  category: string
  subcategory: string
  /** Price in MAD. `null` means price not communicated — never displayed as 0. */
  price: number | null
  oldPrice?: number
  stock: StockStatus
  images: string[]
  /** Numeric values used by listing filters. */
  powerW?: number
  capacityL?: number
  /** One or two short specs displayed on product cards. */
  highlights: string[]
  specs: Spec[]
  benefits: string[]
  description: string
  boxContents: string[]
  usage?: string
  complements: string[]
  comparables: string[]
  bundles: string[]
  rating?: { value: number; count: number }
  isNew?: boolean
  addedAt: string
}

export const BRANDS: Record<BrandId, { id: BrandId; name: string; tagline: string; heroProduct: string }> = {
  taurus: { id: 'taurus', name: 'Taurus', tagline: 'L’électroménager espagnol pensé pour la cuisine du quotidien.', heroProduct: 'optima-vintage' },
  solac: { id: 'solac', name: 'Solac', tagline: 'Beauté, café et confort avec une exigence de performance.', heroProduct: 'robusta' },
  mellerware: { id: 'mellerware', name: 'Mellerware', tagline: 'Des appareils malins et accessibles pour toute la maison.', heroProduct: 'mdf-g55' },
}

const p = (img: string) => `/products/${img}`

export const PRODUCTS: Product[] = [
  {
    id: 'optima-vintage',
    sku: 'MA9912480000',
    name: 'Blender Taurus OPTIMA VINTAGE 1500 MAX',
    shortName: 'OPTIMA VINTAGE 1500 MAX',
    brand: 'taurus',
    category: 'blenders',
    subcategory: 'Blenders',
    price: 499,
    oldPrice: 589,
    stock: 'en-stock',
    images: [p('optima-vintage.png'), '/images/lifestyle-cuisine.png'],
    powerW: 1500,
    capacityL: 1.8,
    highlights: ['1 500 W max', 'Carafe verre 1,8 L'],
    specs: [
      { label: 'Puissance maximale', value: '1 500 W' },
      { label: 'Carafe', value: 'Verre, 1,8 L' },
      { label: 'Capacité utile', value: '1,5 L' },
      { label: 'Vitesses', value: '2 vitesses + fonction Pulse' },
      { label: 'Coloris', value: 'Crème vintage' },
    ],
    benefits: [
      'Une puissance adaptée à vos recettes : smoothies, soupes, jus et sauces.',
      'Une capacité pensée pour la famille avec 1,5 L utiles.',
      'Une utilisation simple au quotidien avec un seul sélecteur.',
    ],
    description:
      'Préparez vos smoothies, soupes et jus maison en toute simplicité grâce à une carafe en verre généreuse et une puissance adaptée à vos préparations quotidiennes. Son design vintage crème s’intègre élégamment à toutes les cuisines.',
    boxContents: ['Bloc moteur', 'Carafe en verre 1,8 L avec couvercle', 'Bouchon doseur', 'Notice d’utilisation'],
    usage: 'Smoothies, soupes et jus du quotidien',
    complements: ['chopper-fast-3', 'scale-chef', 'citrus-glass'],
    comparables: ['power-total-2000', 'luxury-1200'],
    bundles: ['pack-preparation-ramadan'],
    addedAt: '2026-10-02',
  },
  {
    id: 'power-total-2000',
    sku: 'TAU-BL-PT2000', // DEMO reference
    name: 'Blender Taurus POWER TOTAL 2000',
    shortName: 'POWER TOTAL 2000',
    brand: 'taurus',
    category: 'blenders',
    subcategory: 'Blenders',
    price: 1299,
    stock: 'en-stock',
    images: [p('power-total-2000.jpg')],
    powerW: 2000,
    capacityL: 2,
    highlights: ['2 000 W max', 'Programmes automatiques'],
    specs: [
      { label: 'Puissance maximale', value: '2 000 W' },
      { label: 'Carafe', value: '2 L' }, // DEMO: capacity to confirm
      { label: 'Vitesses', value: 'Variateur + Pulse' }, // DEMO
      { label: 'Programmes', value: 'Programmes automatiques' },
    ],
    benefits: [
      'Une puissance supérieure pour la glace pilée et les préparations denses.',
      'Une grande carafe pour les familles nombreuses et les réceptions.',
      'Des programmes automatiques pour des résultats réguliers.',
    ],
    description:
      'Le POWER TOTAL 2000 s’adresse aux cuisines exigeantes : sa puissance de 2 000 W et ses programmes automatiques viennent à bout des préparations les plus denses, idéal pour les grandes tablées de Ramadan.',
    boxContents: ['Bloc moteur', 'Carafe avec couvercle', 'Bouchon doseur', 'Notice d’utilisation'],
    usage: 'Grandes quantités, glace pilée et préparations denses',
    complements: ['chopper-fast-3', 'scale-chef', 'tc-8'],
    comparables: ['optima-vintage', 'luxury-1200'],
    bundles: [],
    addedAt: '2026-09-12',
  },
  {
    id: 'luxury-1200',
    sku: 'TAU-BL-LX1200', // DEMO reference
    name: 'Blender Taurus LUXURY 1200',
    shortName: 'LUXURY 1200',
    brand: 'taurus',
    category: 'blenders',
    subcategory: 'Blenders',
    price: 899,
    stock: 'stock-limite',
    images: [p('luxury-1200.jpg')],
    powerW: 1200,
    capacityL: 1.5, // DEMO
    highlights: ['1 200 W', 'Lames 4 branches'],
    specs: [
      { label: 'Puissance', value: '1 200 W' },
      { label: 'Bol', value: 'Gradué, compatible lave-vaisselle' },
      { label: 'Lames', value: 'Inox, 4 branches' },
    ],
    benefits: ['Un bol gradué pour doser sans balance.', 'Un nettoyage facilité au lave-vaisselle.'],
    description: 'Un blender élégant aux finitions soignées, avec un bol gradué compatible lave-vaisselle et des lames inox à 4 branches.',
    boxContents: ['Bloc moteur', 'Bol gradué avec couvercle', 'Notice d’utilisation'],
    usage: 'Préparations quotidiennes, entretien facile',
    complements: ['chopper-fast-3', 'citrus-glass'],
    comparables: ['optima-vintage', 'power-total-2000'],
    bundles: [],
    addedAt: '2026-06-20',
  },
  {
    id: 'robot-1000',
    sku: 'TAU-MP-R1000', // DEMO reference
    name: 'Mixeur plongeant Taurus Robot 1000 Inox',
    shortName: 'Robot 1000 Inox',
    brand: 'taurus',
    category: 'mixeurs-plongeants',
    subcategory: 'Mixeurs plongeants',
    price: null, // Price not communicated on the live site: displayed as unavailable, never 0 MAD.
    stock: 'indisponible',
    images: [p('robot-1000.png')],
    powerW: 1000,
    highlights: ['1 000 W', 'Pied inox'],
    specs: [
      { label: 'Puissance', value: '1 000 W' },
      { label: 'Pied', value: 'Inox amovible' },
    ],
    benefits: ['Mixez soupes et purées directement dans la casserole.'],
    description: 'Un mixeur plongeant robuste en inox pour vos soupes, purées et sauces.',
    boxContents: ['Poignée moteur', 'Pied mixeur inox', 'Notice d’utilisation'],
    complements: ['chopper-fast-3'],
    comparables: [],
    bundles: [],
    addedAt: '2026-03-01',
  },
  {
    id: 'chopper-fast-3',
    sku: 'TAU-HA-FAST3', // DEMO reference
    name: 'Hachoir Taurus Chopper Fast 3',
    shortName: 'Chopper Fast 3',
    brand: 'taurus',
    category: 'hachoirs',
    subcategory: 'Hachoirs',
    price: 389,
    oldPrice: 499,
    stock: 'en-stock',
    images: [p('chopper-kwik-pro-3.jpg')],
    capacityL: 3,
    highlights: ['Bol en verre 3 L', '2 vitesses'],
    specs: [
      { label: 'Bol', value: 'Verre, 3 L' },
      { label: 'Lames', value: 'Double lame inox' },
      { label: 'Vitesses', value: '2 vitesses' },
    ],
    benefits: ['Hachez oignons, herbes et viande pour vos chorbas en quelques secondes.', 'Un grand bol en verre de 3 L.'],
    description: 'Le hachoir idéal pour préparer harira, kefta et farces : bol en verre de 3 litres et double lame inox.',
    boxContents: ['Bloc moteur', 'Bol en verre 3 L', 'Couteau double lame', 'Couvercle'],
    complements: ['optima-vintage', 'scale-chef'],
    comparables: [],
    bundles: ['pack-preparation-ramadan'],
    addedAt: '2026-11-04',
  },
  {
    id: 'forza-2000',
    sku: 'TAU-PE-FZ2000', // DEMO reference
    name: 'Pétrin Taurus Forza 2000 – 10 L',
    shortName: 'Forza 2000',
    brand: 'taurus',
    category: 'petrins',
    subcategory: 'Pétrins',
    price: 3799,
    stock: 'en-stock',
    images: [p('forza-2000.png')],
    powerW: 2000,
    capacityL: 10,
    highlights: ['2 000 W', 'Bol inox 10 L'],
    specs: [
      { label: 'Puissance', value: '2 000 W' },
      { label: 'Bol', value: 'Inox, 10 L' },
    ],
    benefits: ['Pétrissez pain, msemen et pâtisseries en grande quantité.'],
    description: 'Un pétrin puissant à grand bol inox de 10 litres, conçu pour les familles et les préparations de fête.',
    boxContents: ['Bloc moteur', 'Bol inox 10 L', 'Crochet pétrisseur', 'Fouet', 'Batteur'],
    complements: ['scale-chef'],
    comparables: [],
    bundles: [],
    addedAt: '2026-08-15',
  },
  {
    id: 'vital-air-8l',
    sku: 'TAU-AF-VA8L', // DEMO reference
    name: 'Friteuse sans huile Taurus Air Fry Vital Air 8 L',
    shortName: 'Air Fry Vital Air 8 L',
    brand: 'taurus',
    category: 'air-fryers',
    subcategory: 'Air Fryers',
    price: 1599,
    oldPrice: 1999,
    stock: 'en-stock',
    images: [p('vital-air-8l.jpg')],
    powerW: 1800,
    capacityL: 8,
    highlights: ['8 L', '1 800 W'],
    specs: [
      { label: 'Puissance', value: '1 800 W' },
      { label: 'Capacité', value: '8 L' },
      { label: 'Température', value: '80 °C à 200 °C' },
      { label: 'Minuterie', value: 'Jusqu’à 60 minutes' },
    ],
    benefits: ['Cuisinez pour toute la famille en une seule fournée.', 'Une cuisson croustillante avec peu ou pas d’huile.'],
    description: 'Une grande friteuse sans huile de 8 litres et 1 800 W pour des briouates, frites et poulets croustillants, avec température réglable de 80 à 200 °C.',
    boxContents: ['Friteuse', 'Panier antiadhésif', 'Notice d’utilisation'],
    usage: 'Familles de 5 personnes et plus',
    complements: ['scale-chef', 'couscoussier-vital'],
    comparables: ['mdf-g55'],
    bundles: ['pack-cuisine-familiale'],
    addedAt: '2026-11-20',
  },
  {
    id: 'mdf-g55',
    sku: 'MEL-AF-MDFG55', // DEMO reference
    name: 'Friteuse sans huile Mellerware MDF G55',
    shortName: 'MDF G55',
    brand: 'mellerware',
    category: 'air-fryers',
    subcategory: 'Air Fryers',
    price: 599,
    oldPrice: 1299,
    stock: 'stock-limite',
    images: [p('mdf-g55.png')],
    capacityL: 5.5, // DEMO
    highlights: ['5,5 L', 'Commandes digitales'],
    specs: [
      { label: 'Capacité', value: '5,5 L' }, // DEMO
      { label: 'Commandes', value: 'Digitales' }, // DEMO
    ],
    benefits: ['Un format compact pour les couples et petites familles.'],
    description: 'Une friteuse sans huile accessible pour des cuissons saines au quotidien.',
    boxContents: ['Friteuse', 'Panier', 'Notice d’utilisation'],
    usage: 'Couples et petites familles',
    complements: ['scale-chef'],
    comparables: ['vital-air-8l'],
    bundles: [],
    addedAt: '2026-07-01',
  },
  {
    id: 'volcano-duo',
    sku: 'TAU-PI-VOLDUO', // DEMO reference
    name: 'Plaque à induction Taurus Volcano Duo Inox',
    shortName: 'Volcano Duo Inox',
    brand: 'taurus',
    category: 'plaques-de-cuisson',
    subcategory: 'Plaques de cuisson',
    price: 499,
    oldPrice: 799,
    stock: 'en-stock',
    images: [p('volcano-duo.png')],
    highlights: ['Double foyer', 'Finition inox'],
    specs: [
      { label: 'Foyers', value: '2' },
      { label: 'Finition', value: 'Inox' },
    ],
    benefits: ['Un deuxième point de cuisson pour les grandes préparations.'],
    description: 'Une plaque double foyer en inox, pratique en appoint pendant les repas de fête.',
    boxContents: ['Plaque', 'Notice d’utilisation'],
    complements: ['couscoussier-vital'],
    comparables: [],
    bundles: [],
    rating: { value: 5, count: 1 },
    addedAt: '2026-05-10',
  },
  {
    id: 'modena',
    sku: 'TAU-CF-MOD20', // DEMO reference
    name: 'Machine expresso Taurus Modena 20 bar',
    shortName: 'Modena 20 bar',
    brand: 'taurus',
    category: 'cafetieres',
    subcategory: 'Cafetières',
    price: 1999,
    oldPrice: 2699,
    stock: 'en-stock',
    images: [p('modena.jpg')],
    highlights: ['Pression 20 bar', 'Buse vapeur'],
    specs: [{ label: 'Pression', value: '20 bar' }],
    benefits: ['Un expresso crémeux comme au café.'],
    description: 'Une machine expresso 20 bar pour savourer un café riche et crémeux à la maison.',
    boxContents: ['Machine', 'Porte-filtre', 'Filtres 1 et 2 tasses', 'Cuillère doseuse'],
    complements: ['my-toast', 'tangis'],
    comparables: ['parma', 'robusta'],
    bundles: [],
    addedAt: '2026-10-25',
  },
  {
    id: 'parma',
    sku: 'TAU-CF-PAR20', // DEMO reference
    name: 'Machine expresso Taurus Parma 20 bar',
    shortName: 'Parma 20 bar',
    brand: 'taurus',
    category: 'cafetieres',
    subcategory: 'Cafetières',
    price: 1499,
    stock: 'en-stock',
    images: [p('parma.jpg')],
    highlights: ['Pression 20 bar', 'Format compact'],
    specs: [{ label: 'Pression', value: '20 bar' }],
    benefits: ['Un format compact pour les petites cuisines.'],
    description: 'Une machine expresso 20 bar compacte, idéale pour un café de qualité au quotidien.',
    boxContents: ['Machine', 'Porte-filtre', 'Filtres', 'Cuillère doseuse'],
    complements: ['my-toast'],
    comparables: ['modena', 'robusta'],
    bundles: [],
    addedAt: '2026-04-11',
  },
  {
    id: 'robusta',
    sku: 'SOL-CF-ROB', // DEMO reference
    name: 'Machine expresso Solac Robusta',
    shortName: 'Robusta',
    brand: 'solac',
    category: 'cafetieres',
    subcategory: 'Cafetières',
    price: 3299,
    oldPrice: 4299,
    stock: 'en-stock',
    images: [p('robusta.jpg')],
    highlights: ['Broyeur intégré', 'Finition premium'],
    specs: [{ label: 'Broyeur', value: 'Intégré' }], // DEMO
    benefits: ['Du grain à la tasse, pour les amateurs de café.'],
    description: 'Une machine expresso Solac haut de gamme pour les amateurs exigeants.',
    boxContents: ['Machine', 'Accessoires', 'Notice d’utilisation'],
    complements: ['my-toast'],
    comparables: ['modena', 'parma'],
    bundles: [],
    addedAt: '2026-11-28',
    isNew: true,
  },
  {
    id: 'tangis',
    sku: 'TAU-BO-TANGIS', // DEMO reference
    name: 'Bouilloire électrique Taurus Tangis 1,8 L',
    shortName: 'Tangis 1,8 L',
    brand: 'taurus',
    category: 'bouilloires',
    subcategory: 'Bouilloires',
    price: 169,
    oldPrice: 299,
    stock: 'en-stock',
    images: [p('tangis.jpg')],
    powerW: 1500,
    capacityL: 1.8,
    highlights: ['1,8 L', '1 500 W'],
    specs: [
      { label: 'Puissance', value: '1 500 W' },
      { label: 'Capacité', value: '1,8 L' },
    ],
    benefits: ['L’eau chaude en quelques minutes pour le thé à la menthe.'],
    description: 'Une bouilloire de 1,8 L et 1 500 W, parfaite pour le thé et les préparations du ftour.',
    boxContents: ['Bouilloire', 'Socle 360°', 'Notice d’utilisation'],
    complements: ['tc-8', 'my-toast'],
    comparables: ['sidon', 'royalis'],
    bundles: ['pack-petit-dejeuner'],
    addedAt: '2026-09-30',
  },
  {
    id: 'sidon',
    sku: 'TAU-BO-SIDON', // DEMO reference
    name: 'Bouilloire électrique Taurus Sidon 1,8 L',
    shortName: 'Sidon 1,8 L',
    brand: 'taurus',
    category: 'bouilloires',
    subcategory: 'Bouilloires',
    price: 199,
    stock: 'en-stock',
    images: [p('sidon.jpeg')],
    capacityL: 1.8,
    highlights: ['1,8 L', 'Socle 360°'],
    specs: [{ label: 'Capacité', value: '1,8 L' }],
    benefits: ['Une bouilloire simple et fiable.'],
    description: 'Une bouilloire 1,8 L au design épuré pour un usage quotidien.',
    boxContents: ['Bouilloire', 'Socle', 'Notice d’utilisation'],
    complements: ['tc-8'],
    comparables: ['tangis', 'royalis'],
    bundles: [],
    addedAt: '2026-02-14',
  },
  {
    id: 'royalis',
    sku: 'MEL-BO-MKEROY', // DEMO reference
    name: 'Bouilloire Mellerware MKE Royalis 1,8 L Noir',
    shortName: 'MKE Royalis 1,8 L',
    brand: 'mellerware',
    category: 'bouilloires',
    subcategory: 'Bouilloires',
    price: 159,
    stock: 'en-stock',
    images: [p('royalis.jpg')],
    powerW: 1500,
    capacityL: 1.8,
    highlights: ['1,8 L', '1 500 W'],
    specs: [
      { label: 'Puissance', value: '1 500 W' },
      { label: 'Capacité', value: '1,8 L' },
    ],
    benefits: ['Un design noir élégant à petit prix.'],
    description: 'Bouilloire 1,8 L et 1 500 W au design noir élégant.',
    boxContents: ['Bouilloire', 'Socle', 'Notice d’utilisation'],
    complements: ['tc-8'],
    comparables: ['tangis', 'sidon'],
    bundles: [],
    addedAt: '2026-01-20',
  },
  {
    id: 'my-toast',
    sku: 'TAU-GP-MYTOAST2', // DEMO reference
    name: 'Grille-pain Taurus My Toast II Legend',
    shortName: 'My Toast II Legend',
    brand: 'taurus',
    category: 'grille-pain',
    subcategory: 'Grille-pain',
    price: 549,
    oldPrice: 699,
    stock: 'en-stock',
    images: [p('my-toast.jpg')],
    highlights: ['2 fentes', 'Design rétro'],
    specs: [{ label: 'Fentes', value: '2' }],
    benefits: ['Des tartines dorées pour un petit-déjeuner réussi.'],
    description: 'Un grille-pain au design rétro pour des tartines dorées à souhait.',
    boxContents: ['Grille-pain', 'Notice d’utilisation'],
    complements: ['tangis', 'tc-8'],
    comparables: [],
    bundles: ['pack-petit-dejeuner'],
    addedAt: '2026-08-02',
  },
  {
    id: 'tc-8',
    sku: 'TAU-PA-TC8', // DEMO reference
    name: 'Presse-agrumes Taurus TC 8',
    shortName: 'TC 8',
    brand: 'taurus',
    category: 'presse-agrumes',
    subcategory: 'Presse-agrumes',
    price: 189,
    oldPrice: 249,
    stock: 'en-stock',
    images: [p('tc-8.jpg')],
    highlights: ['Double sens de rotation', 'Compact'],
    specs: [{ label: 'Rotation', value: 'Double sens' }],
    benefits: ['Un jus d’orange frais chaque matin.'],
    description: 'Un presse-agrumes compact pour des jus frais au petit-déjeuner et au ftour.',
    boxContents: ['Presse-agrumes', 'Cône', 'Couvercle'],
    complements: ['tangis', 'optima-vintage'],
    comparables: ['citrus-glass'],
    bundles: ['pack-petit-dejeuner'],
    rating: { value: 5, count: 5 },
    addedAt: '2026-06-01',
  },
  {
    id: 'citrus-glass',
    sku: 'TAU-PA-CGLASS', // DEMO reference
    name: 'Presse-agrumes Taurus Citrus Glass',
    shortName: 'Citrus Glass',
    brand: 'taurus',
    category: 'presse-agrumes',
    subcategory: 'Presse-agrumes',
    price: 249,
    oldPrice: 399,
    stock: 'en-stock',
    images: [p('citrus-glass.jpg')],
    highlights: ['Carafe en verre', 'Double cône'],
    specs: [{ label: 'Carafe', value: 'Verre' }],
    benefits: ['Une carafe en verre qui passe directement à table.'],
    description: 'Un presse-agrumes à carafe en verre pour servir vos jus directement.',
    boxContents: ['Presse-agrumes', 'Carafe en verre', 'Cônes'],
    complements: ['optima-vintage'],
    comparables: ['tc-8'],
    bundles: [],
    addedAt: '2026-07-18',
  },
  {
    id: 'scale-chef',
    sku: 'TAU-BA-SCHEF', // DEMO reference
    name: 'Balance de cuisine Taurus Scale Chef',
    shortName: 'Scale Chef',
    brand: 'taurus',
    category: 'balances-cuisine',
    subcategory: 'Balances de cuisine',
    price: 299,
    stock: 'en-stock',
    images: [p('scale-chef.jpg')],
    highlights: ['Écran digital', 'Fonction tare'],
    specs: [{ label: 'Affichage', value: 'Digital' }],
    benefits: ['Des dosages précis pour la pâtisserie.'],
    description: 'Une balance de cuisine digitale pour réussir pâtisseries et chebakia au gramme près.',
    boxContents: ['Balance', 'Piles', 'Notice d’utilisation'],
    complements: ['forza-2000', 'optima-vintage'],
    comparables: [],
    bundles: ['pack-cuisine-familiale'],
    addedAt: '2026-05-22',
  },
  {
    id: 'couscoussier-vital',
    sku: 'TAU-CS-VITAL4', // DEMO reference
    name: 'Couscoussier Taurus Vital 4 L',
    shortName: 'Couscoussier Vital 4 L',
    brand: 'taurus',
    category: 'couscoussiers',
    subcategory: 'Couscoussiers',
    price: 399, // DEMO price
    stock: 'en-stock',
    images: [p('couscoussier-vital.jpg')],
    capacityL: 4,
    highlights: ['4 L', 'Inox'],
    specs: [{ label: 'Capacité', value: '4 L' }],
    benefits: ['Le couscous du vendredi en toute sérénité.'],
    description: 'Un couscoussier de 4 litres pour vos repas en famille.',
    boxContents: ['Marmite', 'Keskes', 'Couvercle'],
    complements: ['vital-air-8l'],
    comparables: [],
    bundles: ['pack-cuisine-familiale'],
    addedAt: '2026-03-30',
  },
  {
    id: 'homeland-infinity',
    sku: 'TAU-AS-HLINF', // DEMO reference
    name: 'Aspirateur balai Taurus Homeland Infinity',
    shortName: 'Homeland Infinity',
    brand: 'taurus',
    category: 'aspirateurs-balais',
    subcategory: 'Aspirateurs balais',
    price: 499,
    oldPrice: 899,
    stock: 'en-stock',
    images: [p('homeland-infinity.png'), '/images/lifestyle-maison.png'],
    highlights: ['2 en 1 balai et main', 'Sans sac'],
    specs: [
      { label: 'Type', value: 'Balai 2 en 1, filaire' },
      { label: 'Réservoir', value: 'Sans sac' },
    ],
    benefits: ['Se transforme en aspirateur à main pour les canapés.'],
    description: 'Un aspirateur balai 2 en 1 léger, sans sac, pour un ménage rapide au quotidien.',
    boxContents: ['Bloc moteur', 'Tube', 'Brosse sol', 'Accessoires'],
    complements: ['liberte'],
    comparables: ['vc25-glow'],
    bundles: [],
    addedAt: '2026-09-05',
  },
  {
    id: 'vc25-glow',
    sku: 'TAU-AS-VC25', // DEMO reference
    name: 'Aspirateur balai sans fil Taurus VC 25 Glow 3 en 1',
    shortName: 'VC 25 Glow',
    brand: 'taurus',
    category: 'aspirateurs-balais',
    subcategory: 'Aspirateurs balais',
    price: 899,
    stock: 'en-stock',
    images: [p('vc25-glow.jpg')],
    highlights: ['Sans fil', '3 en 1'],
    specs: [{ label: 'Type', value: 'Balai sans fil 3 en 1' }],
    benefits: ['Sans fil pour circuler librement dans toute la maison.'],
    description: 'Un aspirateur balai sans fil 3 en 1 avec éclairage pour repérer la poussière.',
    boxContents: ['Aspirateur', 'Chargeur', 'Accessoires'],
    complements: ['liberte'],
    comparables: ['homeland-infinity'],
    bundles: [],
    addedAt: '2026-11-10',
    isNew: true,
  },
  {
    id: 'liberte',
    sku: 'TAU-AS-LIBDF', // DEMO reference
    name: 'Aspirateur à main sans fil Taurus Liberté Double Force',
    shortName: 'Liberté Double Force',
    brand: 'taurus',
    category: 'aspirateurs',
    subcategory: 'Aspirateurs',
    price: 749,
    oldPrice: 899,
    stock: 'en-stock',
    images: [p('liberte.png')],
    highlights: ['Sans fil', 'Format main'],
    specs: [{ label: 'Type', value: 'Aspirateur à main sans fil' }],
    benefits: ['Idéal pour la voiture, les miettes et les canapés.'],
    description: 'Un aspirateur à main sans fil, compact et puissant.',
    boxContents: ['Aspirateur', 'Chargeur', 'Embouts'],
    complements: ['homeland-infinity'],
    comparables: [],
    bundles: [],
    addedAt: '2026-04-28',
  },
  {
    id: 'clima-boost',
    sku: 'TAU-CH-CB2000', // DEMO reference
    name: 'Chauffage électrique Taurus Clima Boost 2000',
    shortName: 'Clima Boost 2000',
    brand: 'taurus',
    category: 'chauffage',
    subcategory: 'Chauffage',
    price: 599,
    oldPrice: 999,
    stock: 'en-stock',
    images: [p('clima-boost.png')],
    powerW: 2000,
    highlights: ['2 000 W', 'Soufflant'],
    specs: [{ label: 'Puissance', value: '2 000 W' }],
    benefits: ['Une chaleur rapide pour les soirées d’hiver.'],
    description: 'Un chauffage soufflant 2 000 W pour réchauffer rapidement une pièce.',
    boxContents: ['Chauffage', 'Notice d’utilisation'],
    complements: [],
    comparables: [],
    bundles: [],
    addedAt: '2026-10-15',
  },
  {
    id: 'air-cooler',
    sku: 'TAU-R950-CO700', // DEMO reference
    name: 'Rafraîchisseur d’air Taurus R950',
    shortName: 'Air Cooler R950',
    brand: 'taurus',
    category: 'ventilateurs',
    subcategory: 'Ventilateurs',
    price: 1499,
    oldPrice: 1999,
    stock: 'indisponible', // DEMO: out of season, purchase disabled
    images: [p('air-cooler.webp')],
    highlights: ['Rafraîchisseur', 'Réservoir d’eau'],
    specs: [{ label: 'Type', value: 'Rafraîchisseur d’air' }],
    benefits: ['Une sensation de fraîcheur l’été.'],
    description: 'Un rafraîchisseur d’air pour les journées chaudes.',
    boxContents: ['Appareil', 'Télécommande'],
    complements: [],
    comparables: [],
    bundles: [],
    addedAt: '2026-05-01',
  },
  {
    id: 'ion-flow',
    sku: 'SOL-BS-IONFLOW', // DEMO reference
    name: 'Brosse soufflante Solac Expert Ion Flow 6 en 1',
    shortName: 'Expert Ion Flow 6 en 1',
    brand: 'solac',
    category: 'brosses-coiffantes',
    subcategory: 'Brosses coiffantes',
    price: 599,
    oldPrice: 799,
    stock: 'en-stock',
    images: [p('ion-flow.avif'), '/images/lifestyle-beaute.png'],
    highlights: ['6 en 1', 'Technologie ionique'],
    specs: [{ label: 'Accessoires', value: '6 embouts' }],
    benefits: ['Séchez, lissez et donnez du volume avec un seul appareil.'],
    description: 'Une brosse soufflante multifonction 6 en 1 avec technologie ionique anti-frisottis.',
    boxContents: ['Poignée', '6 embouts', 'Pochette'],
    complements: ['slimlook'],
    comparables: ['expert-2600'],
    bundles: [],
    addedAt: '2026-11-15',
  },
  {
    id: 'expert-2600',
    sku: 'SOL-SC-EXP2600', // DEMO reference
    name: 'Sèche-cheveux Solac Expert 2600 Tourmaline',
    shortName: 'Expert 2600 Tourmaline',
    brand: 'solac',
    category: 'seche-cheveux',
    subcategory: 'Sèche-cheveux',
    price: 439,
    oldPrice: 899,
    stock: 'en-stock',
    images: [p('expert-2600.jpg')],
    powerW: 2600,
    highlights: ['2 600 W', 'Tourmaline'],
    specs: [{ label: 'Puissance', value: '2 600 W' }],
    benefits: ['Un séchage rapide et des cheveux brillants.'],
    description: 'Un sèche-cheveux professionnel 2 600 W avec revêtement tourmaline.',
    boxContents: ['Sèche-cheveux', 'Concentrateur', 'Diffuseur'],
    complements: ['slimlook'],
    comparables: ['ion-flow'],
    bundles: [],
    addedAt: '2026-08-21',
  },
  {
    id: 'slimlook',
    sku: 'TAU-LI-SLIMDUO', // DEMO reference
    name: 'Lisseur Taurus Slimlook Duo',
    shortName: 'Slimlook Duo',
    brand: 'taurus',
    category: 'lisseurs',
    subcategory: 'Lisseurs',
    price: 399,
    oldPrice: 699,
    stock: 'en-stock',
    images: [p('slimlook.png')],
    highlights: ['Lisse et boucle', 'Plaques céramique'],
    specs: [{ label: 'Plaques', value: 'Céramique' }],
    benefits: ['Lissez ou bouclez avec le même appareil.'],
    description: 'Un lisseur 2 en 1 pour lisser ou boucler vos cheveux.',
    boxContents: ['Lisseur', 'Notice d’utilisation'],
    complements: ['expert-2600'],
    comparables: [],
    bundles: [],
    addedAt: '2026-06-12',
  },
]

export interface Bundle {
  id: string
  name: string
  description: string
  productIds: string[]
  image: string
}

export const BUNDLES: Bundle[] = [
  {
    id: 'pack-preparation-ramadan',
    name: 'Pack Préparation Ramadan',
    description: 'Le blender et le hachoir pour vos jus, soupes et farces du ftour.',
    productIds: ['optima-vintage', 'chopper-fast-3'],
    image: '/images/hero-ramadan.png',
  },
  {
    id: 'pack-petit-dejeuner',
    name: 'Pack Petit-Déjeuner',
    description: 'Thé, jus frais et tartines dorées pour bien commencer la journée.',
    productIds: ['tangis', 'tc-8', 'my-toast'],
    image: '/images/hero-ramadan.png',
  },
  {
    id: 'pack-cuisine-familiale',
    name: 'Pack Cuisine Familiale',
    description: 'Une grande friteuse sans huile, une balance et un couscoussier pour les repas en famille.',
    productIds: ['vital-air-8l', 'scale-chef', 'couscoussier-vital'],
    image: '/images/hero-ramadan.png',
  },
]

const productMap = new Map(PRODUCTS.map((item) => [item.id, item]))
const bundleMap = new Map(BUNDLES.map((item) => [item.id, item]))

export function getProduct(id: string) {
  return productMap.get(id)
}

export function getProducts(ids: string[]) {
  return ids.map((id) => productMap.get(id)).filter((item): item is Product => Boolean(item))
}

export function getBundle(id: string) {
  return bundleMap.get(id)
}

export function isPurchasable(product: Product) {
  return product.price !== null && product.stock !== 'indisponible'
}

export function discountPercent(product: Product) {
  if (product.price === null || !product.oldPrice || product.oldPrice <= product.price) return null
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
}

export interface BundlePricing {
  bundle: Bundle
  products: Product[]
  separateTotal: number
  price: number
  savings: number
  available: boolean
}

/** Savings are always calculated from individual product prices. */
export function getBundlePricing(id: string): BundlePricing | null {
  const bundle = bundleMap.get(id)
  if (!bundle) return null
  const products = getProducts(bundle.productIds)
  const available = products.length === bundle.productIds.length && products.every(isPurchasable)
  const separateTotal = products.reduce((sum, item) => sum + (item.price ?? 0), 0)
  const configured = BUNDLE_PRICES[id]
  const price = configured && configured < separateTotal ? configured : separateTotal
  return { bundle, products, separateTotal, price, savings: separateTotal - price, available }
}

export function searchProducts(query: string) {
  const normalized = normalize(query)
  if (!normalized) return []
  const terms = normalized.split(/\s+/)
  return PRODUCTS.filter((item) => {
    const haystack = normalize(
      [item.name, item.brand, BRANDS[item.brand].name, item.subcategory, item.sku, item.category].join(' '),
    )
    return terms.every((term) => haystack.includes(term) || haystack.includes(term.replace(/s$/, '')))
  })
}

export function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[-–]/g, ' ')
    .trim()
}
