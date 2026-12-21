import { BRANDS, PRODUCTS, discountPercent, type BrandId, type Product } from './products'

export interface NavLeaf {
  slug: string
  label: string
}
export interface NavGroup {
  slug: string
  label: string
  children: NavLeaf[]
}
export interface Universe {
  slug: string
  label: string
  image: string
  intro: string
  groups: NavGroup[]
}

export const UNIVERSES: Universe[] = [
  {
    slug: 'cuisine',
    label: 'Cuisine',
    image: '/products/optima-vintage.png',
    intro: 'Préparation, cuisson et petit-déjeuner : les appareils qui simplifient vos recettes du quotidien.',
    groups: [
      {
        slug: 'preparation-culinaire',
        label: 'Préparation culinaire',
        children: [
          { slug: 'blenders', label: 'Blenders' },
          { slug: 'mixeurs-plongeants', label: 'Mixeurs plongeants' },
          { slug: 'petrins', label: 'Pétrins' },
          { slug: 'hachoirs', label: 'Hachoirs' },
          { slug: 'batteurs', label: 'Batteurs' },
        ],
      },
      {
        slug: 'cuisson',
        label: 'Cuisson',
        children: [
          { slug: 'air-fryers', label: 'Air Fryers' },
          { slug: 'fours-micro-ondes', label: 'Fours et micro-ondes' },
          { slug: 'grills-paninis', label: 'Grills et paninis' },
          { slug: 'plaques-de-cuisson', label: 'Plaques de cuisson' },
        ],
      },
      {
        slug: 'petit-dejeuner',
        label: 'Petit-déjeuner',
        children: [
          { slug: 'cafetieres', label: 'Cafetières' },
          { slug: 'bouilloires', label: 'Bouilloires' },
          { slug: 'grille-pain', label: 'Grille-pain' },
          { slug: 'presse-agrumes', label: 'Presse-agrumes' },
        ],
      },
      {
        slug: 'ustensiles',
        label: 'Ustensiles de cuisine',
        children: [
          { slug: 'poeles', label: 'Poêles' },
          { slug: 'casseroles', label: 'Casseroles' },
          { slug: 'cocottes', label: 'Cocottes' },
          { slug: 'couscoussiers', label: 'Couscoussiers' },
          { slug: 'balances-cuisine', label: 'Balances de cuisine' },
        ],
      },
    ],
  },
  {
    slug: 'entretien-maison',
    label: 'Entretien maison',
    image: '/products/homeland-infinity.png',
    intro: 'Aspirateurs, repassage et nettoyage pour une maison impeccable sans effort.',
    groups: [
      {
        slug: 'entretien',
        label: 'Entretien',
        children: [
          { slug: 'aspirateurs', label: 'Aspirateurs' },
          { slug: 'aspirateurs-balais', label: 'Aspirateurs balais' },
          { slug: 'nettoyeurs', label: 'Nettoyeurs' },
        ],
      },
      {
        slug: 'repassage',
        label: 'Repassage',
        children: [
          { slug: 'fers-a-repasser', label: 'Fers à repasser' },
          { slug: 'centrales-vapeur', label: 'Centrales vapeur' },
          { slug: 'defroisseurs', label: 'Défroisseurs' },
        ],
      },
    ],
  },
  {
    slug: 'climatisation-confort',
    label: 'Climatisation et confort',
    image: '/products/clima-boost.png',
    intro: 'Chauffage, ventilation et traitement de l’air pour votre confort toute l’année.',
    groups: [
      {
        slug: 'confort',
        label: 'Confort thermique',
        children: [
          { slug: 'chauffage', label: 'Chauffage' },
          { slug: 'climatisation', label: 'Climatisation' },
          { slug: 'ventilateurs', label: 'Ventilateurs' },
          { slug: 'traitement-air', label: 'Traitement de l’air' },
          { slug: 'chauffe-eau', label: 'Chauffe-eau' },
        ],
      },
    ],
  },
  {
    slug: 'beaute',
    label: 'Beauté et bien-être',
    image: '/products/ion-flow.avif',
    intro: 'Coiffure et soin pour une routine beauté de salon, à la maison.',
    groups: [
      {
        slug: 'coiffure',
        label: 'Coiffure et soin',
        children: [
          { slug: 'seche-cheveux', label: 'Sèche-cheveux' },
          { slug: 'lisseurs', label: 'Lisseurs' },
          { slug: 'brosses-coiffantes', label: 'Brosses coiffantes' },
          { slug: 'tondeuses', label: 'Tondeuses' },
          { slug: 'pese-personnes', label: 'Pèse-personnes' },
        ],
      },
    ],
  },
  {
    slug: 'gros-electromenager',
    label: 'Gros électroménager',
    image: '/products/forza-2000.png',
    intro: 'Cuisson, lavage et froid pour équiper durablement votre maison.',
    groups: [
      {
        slug: 'gros',
        label: 'Gros électroménager',
        children: [
          { slug: 'gros-cuisson', label: 'Cuisson' },
          { slug: 'lavage', label: 'Lavage' },
          { slug: 'froid', label: 'Froid' },
        ],
      },
    ],
  },
]

export interface Crumb {
  label: string
  href: string
}

export interface Collection {
  slug: string
  title: string
  intro: string
  breadcrumb: Crumb[]
  products: Product[]
  /** Sibling links shown above the grid. */
  related: NavLeaf[]
}

function leafIndex() {
  const map = new Map<string, { universe: Universe; group: NavGroup; leaf: NavLeaf }>()
  for (const universe of UNIVERSES)
    for (const group of universe.groups) for (const leaf of group.children) map.set(leaf.slug, { universe, group, leaf })
  return map
}
const LEAVES = leafIndex()

export function getLeafPath(category: string) {
  return LEAVES.get(category)
}

export function categoryHref(slug: string) {
  return `/categorie/${slug}`
}

function leavesOf(universe: Universe) {
  return universe.groups.flatMap((g) => g.children.map((c) => c.slug))
}

const HOME: Crumb = { label: 'Accueil', href: '/' }

export function getCollection(slug: string): Collection | null {
  if (slug === 'tous') {
    return {
      slug,
      title: 'Tous nos produits',
      intro: 'L’ensemble du catalogue Taurus, Solac et Mellerware.',
      breadcrumb: [HOME, { label: 'Tous nos produits', href: categoryHref(slug) }],
      products: PRODUCTS,
      related: UNIVERSES.map((u) => ({ slug: u.slug, label: u.label })),
    }
  }
  if (slug === 'promotions' || slug === 'prix-choc') {
    const products = PRODUCTS.filter((item) => {
      const pct = discountPercent(item)
      return pct !== null && (slug === 'promotions' || pct >= 40)
    })
    const title = slug === 'promotions' ? 'Promotions' : 'Prix choc'
    return {
      slug,
      title,
      intro:
        slug === 'promotions'
          ? 'Toutes nos réductions en cours, calculées sur le prix de référence.'
          : 'Nos plus fortes réductions : 40 % et plus.',
      breadcrumb: [HOME, { label: 'Offres et packs', href: '/offres-ramadan' }, { label: title, href: categoryHref(slug) }],
      products,
      related: [],
    }
  }
  const universe = UNIVERSES.find((u) => u.slug === slug)
  if (universe) {
    const slugs = leavesOf(universe)
    return {
      slug,
      title: universe.label,
      intro: universe.intro,
      breadcrumb: [HOME, { label: universe.label, href: categoryHref(slug) }],
      products: PRODUCTS.filter((item) => slugs.includes(item.category)),
      related: universe.groups.flatMap((g) => g.children),
    }
  }
  for (const u of UNIVERSES) {
    const group = u.groups.find((g) => g.slug === slug)
    if (group) {
      const slugs = group.children.map((c) => c.slug)
      return {
        slug,
        title: group.label,
        intro: u.intro,
        breadcrumb: [HOME, { label: u.label, href: categoryHref(u.slug) }, { label: group.label, href: categoryHref(slug) }],
        products: PRODUCTS.filter((item) => slugs.includes(item.category)),
        related: group.children,
      }
    }
  }
  const leaf = LEAVES.get(slug)
  if (leaf) {
    return {
      slug,
      title: leaf.leaf.label,
      intro: CATEGORY_INTROS[slug] ?? leaf.universe.intro,
      breadcrumb: [
        HOME,
        { label: leaf.universe.label, href: categoryHref(leaf.universe.slug) },
        { label: leaf.group.label, href: categoryHref(leaf.group.slug) },
        { label: leaf.leaf.label, href: categoryHref(slug) },
      ],
      products: PRODUCTS.filter((item) => item.category === slug),
      related: leaf.group.children,
    }
  }
  return null
}

export function getBrandCollection(brand: string): Collection | null {
  const info = BRANDS[brand as BrandId]
  if (!info) return null
  return {
    slug: brand,
    title: info.name,
    intro: info.tagline,
    breadcrumb: [HOME, { label: 'Nos marques', href: '/marque/taurus' }, { label: info.name, href: `/marque/${brand}` }],
    products: PRODUCTS.filter((item) => item.brand === brand),
    related: (Object.keys(BRANDS) as BrandId[]).map((id) => ({ slug: id, label: BRANDS[id].name })),
  }
}

export function productBreadcrumb(product: Product): Crumb[] {
  const leaf = LEAVES.get(product.category)
  const crumbs: Crumb[] = [HOME]
  if (leaf) {
    crumbs.push(
      { label: leaf.universe.label, href: categoryHref(leaf.universe.slug) },
      { label: leaf.group.label, href: categoryHref(leaf.group.slug) },
      { label: leaf.leaf.label, href: categoryHref(leaf.leaf.slug) },
    )
  }
  crumbs.push({ label: product.shortName, href: `/produit/${product.id}` })
  return crumbs
}

const CATEGORY_INTROS: Record<string, string> = {
  blenders:
    'Smoothies, soupes, jus et sauces : choisissez votre blender selon la puissance et la capacité dont votre famille a besoin.',
  'air-fryers': 'Des fritures croustillantes avec peu ou pas d’huile. Choisissez la capacité selon la taille de votre foyer.',
  bouilloires: 'L’eau chaude en quelques minutes pour le thé, les infusions et les préparations du quotidien.',
  cafetieres: 'Expresso, café filtre ou broyeur intégré : savourez un café de qualité à la maison.',
  'aspirateurs-balais': 'Légers et maniables, ils facilitent le ménage quotidien dans toutes les pièces.',
}

export const SEARCH_SUGGESTED_CATEGORIES: NavLeaf[] = [
  { slug: 'blenders', label: 'Blenders' },
  { slug: 'air-fryers', label: 'Air Fryers' },
  { slug: 'bouilloires', label: 'Bouilloires' },
  { slug: 'aspirateurs-balais', label: 'Aspirateurs balais' },
  { slug: 'cafetieres', label: 'Cafetières' },
]
