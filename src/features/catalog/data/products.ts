import type { Localized, MetalTone, Product } from '../model'

const metalLabel: Record<MetalTone, Localized> = {
  gold: { es: 'cadena y herrajes en tono dorado (latón con baño, libre de níquel)', en: 'gold-tone chain and findings (plated brass, nickel-free)' },
  silver: { es: 'cadena y herrajes en tono plateado (acero inoxidable)', en: 'silver-tone chain and findings (stainless steel)' },
}

const materials = (metal: MetalTone, beads: Localized): Localized => ({
  es: `${beads.es}; ${metalLabel[metal].es}. Broche de langosta con extensor de 5 cm.`,
  en: `${beads.en}; ${metalLabel[metal].en}. Lobster clasp with a 5 cm extender.`,
})

const bust: Localized = { es: 'sobre un busto blanco con fondo degradado rosa y lila', en: 'on a white bust over a pink-to-lilac gradient' }

export const products: Product[] = [
  {
    slug: 'butterfly',
    name: { es: 'Mariposa Jardín Secreto', en: 'Secret Garden Butterfly' },
    description: {
      es: 'Cuentas verde menta y flores rosadas en doble cadena dorada, con una mariposa traslúcida que parece recién posada.',
      en: 'Mint beads and pink blossoms on a double gold chain, finished with a translucent butterfly that looks freshly landed.',
    },
    alt: {
      main: { es: `Collar de cuentas verde menta con flores rosadas y dije de mariposa verde, ${bust.es}`, en: `Mint bead necklace with pink flowers and a green butterfly charm, ${bust.en}` },
      detail: { es: 'Primer plano de la mariposa verde traslúcida y las flores rosadas sobre cadena dorada', en: 'Close-up of the translucent green butterfly and pink flowers on a gold chain' },
    },
    materials: materials('gold', { es: 'Cuentas de vidrio, flores de resina y dije acrílico', en: 'Glass beads, resin flowers and an acrylic charm' }),
    price: 64900,
    styles: ['garden', 'cute'],
    metal: 'gold',
    badges: ['bestseller'],
    stock: 6,
    addedAt: '2026-02-14',
    featuredRank: 2,
  },
  {
    slug: 'heart',
    name: { es: 'Corazón Lila', en: 'Lilac Heart' },
    description: {
      es: 'Cristales lila facetados, pequeñas estrellas y un corazón cromado con gota de cristal. Nuestro clásico para todos los días.',
      en: 'Faceted lilac crystals, tiny stars and a chrome heart with a crystal drop. Our everyday classic.',
    },
    alt: {
      main: { es: `Collar de cristales lila con dije de corazón plateado y gota transparente, ${bust.es}`, en: `Lilac crystal necklace with a silver heart charm and a clear drop, ${bust.en}` },
      detail: { es: 'Primer plano del corazón plateado brillante con gota de cristal', en: 'Close-up of the glossy silver heart with a crystal drop' },
    },
    materials: materials('silver', { es: 'Cristales facetados y dije metálico', en: 'Faceted crystals and a metal charm' }),
    price: 54900,
    styles: ['romantic'],
    metal: 'silver',
    badges: ['bestseller'],
    stock: 8,
    addedAt: '2026-01-20',
    featuredRank: 1,
  },
  {
    slug: 'flowers',
    name: { es: 'Rosas de Té', en: 'Tea Roses' },
    description: {
      es: 'Rosas rosadas, perlas y hojitas verdes como un ramo diminuto alrededor del cuello. Romántico sin esfuerzo.',
      en: 'Pink roses, pearls and little green leaves like a tiny bouquet around your neck. Effortlessly romantic.',
    },
    alt: {
      main: { es: `Collar de rosas rosadas, perlas y hojas verdes en cadena dorada, ${bust.es}`, en: `Necklace of pink roses, pearls and green leaves on a gold chain, ${bust.en}` },
      detail: { es: 'Primer plano de las rosas de resina rosadas entre perlas', en: 'Close-up of the pink resin roses between pearls' },
    },
    materials: materials('gold', { es: 'Rosas de resina, perlas de vidrio y hojas de cristal', en: 'Resin roses, glass pearls and crystal leaves' }),
    price: 69900,
    styles: ['garden', 'romantic'],
    metal: 'gold',
    badges: [],
    stock: 5,
    addedAt: '2026-03-02',
    featuredRank: 4,
  },
  {
    slug: 'coquette-bow',
    name: { es: 'Lazo Coquette', en: 'Coquette Bow' },
    description: {
      es: 'Perlas rosadas, cadenas en cascada y un lazo blanco nacarado. El collar para cuando quieres sentirte de película.',
      en: 'Pink pearls, cascading chains and a pearly white bow. The necklace for main-character days.',
    },
    alt: {
      main: { es: `Collar de perlas rosadas con cadenas en cascada y lazo blanco, ${bust.es}`, en: `Pink pearl necklace with cascading chains and a white bow, ${bust.en}` },
      detail: { es: 'Primer plano del lazo blanco nacarado con gota rosada', en: 'Close-up of the pearly white bow with a pink drop' },
    },
    materials: materials('silver', { es: 'Perlas de vidrio y lazo de resina nacarada', en: 'Glass pearls and a pearlescent resin bow' }),
    price: 74900,
    styles: ['romantic', 'cute'],
    metal: 'silver',
    badges: ['bestseller'],
    stock: 4,
    addedAt: '2026-02-01',
    featuredRank: 3,
  },
  {
    slug: 'cherry',
    name: { es: 'Cerezas Dulces', en: 'Sweet Cherries' },
    description: {
      es: 'Perlas blancas y cuentas rosa chicle con cerezas rojas de cristal que se mueven contigo.',
      en: 'White pearls and bubblegum beads with red glass cherries that swing as you move.',
    },
    alt: {
      main: { es: `Collar de perlas blancas y cuentas rosadas con dijes de cerezas rojas, ${bust.es}`, en: `White pearl and pink bead necklace with red cherry charms, ${bust.en}` },
      detail: { es: 'Primer plano de las cerezas rojas de cristal', en: 'Close-up of the red glass cherries' },
    },
    materials: materials('silver', { es: 'Perlas de vidrio, cuentas acrílicas y cerezas de cristal', en: 'Glass pearls, acrylic beads and glass cherries' }),
    price: 59900,
    styles: ['sweet', 'cute'],
    metal: 'silver',
    badges: ['new'],
    stock: 7,
    addedAt: '2026-10-05',
    featuredRank: 6,
  },
  {
    slug: 'sparkle-star',
    name: { es: 'Estrella Cromada', en: 'Chrome Sparkle Star' },
    description: {
      es: 'Cuentas iridiscentes, cadenas plateadas y una estrella de cuatro puntas con brillo cromado. Puro Y2K.',
      en: 'Iridescent beads, silver chains and a four-point star with a chrome shine. Pure Y2K.',
    },
    alt: {
      main: { es: `Collar de cuentas iridiscentes con estrella plateada de cuatro puntas, ${bust.es}`, en: `Iridescent bead necklace with a four-point silver star, ${bust.en}` },
      detail: { es: 'Primer plano de la estrella cromada de cuatro puntas', en: 'Close-up of the chrome four-point star' },
    },
    materials: materials('silver', { es: 'Cuentas de vidrio AB iridiscente y dije de aleación', en: 'Iridescent AB glass beads and an alloy charm' }),
    price: 79900,
    styles: ['celestial'],
    metal: 'silver',
    badges: ['new', 'bestseller'],
    stock: 3,
    addedAt: '2026-11-12',
    featuredRank: 5,
  },
  {
    slug: 'pearl-cloud',
    name: { es: 'Nube de Perlas', en: 'Pearl Cloud' },
    description: {
      es: 'Perlas azul cielo y blancas con estrellitas plateadas y una nube esponjosa al centro.',
      en: 'Sky-blue and white pearls with tiny silver stars and a puffy cloud at the center.',
    },
    alt: {
      main: { es: `Collar de perlas azules y blancas con dije de nube blanca, ${bust.es}`, en: `Blue and white pearl necklace with a white cloud charm, ${bust.en}` },
      detail: { es: 'Primer plano del dije de nube blanca entre perlas azules', en: 'Close-up of the white cloud charm between blue pearls' },
    },
    materials: materials('silver', { es: 'Perlas de vidrio y nube de arcilla polimérica', en: 'Glass pearls and a polymer clay cloud' }),
    price: 62900,
    styles: ['celestial', 'cute'],
    metal: 'silver',
    badges: ['new'],
    stock: 6,
    addedAt: '2026-09-18',
    featuredRank: 7,
  },
  {
    slug: 'strawberry',
    name: { es: 'Fresas con Crema', en: 'Strawberries & Cream' },
    description: {
      es: 'Cuentas verde agua, perlas crema y fresas de cristal en cadena dorada. Un antojo que se lleva puesto.',
      en: 'Seafoam beads, cream pearls and glass strawberries on a gold chain. A sweet treat you can wear.',
    },
    alt: {
      main: { es: `Collar de cuentas verde agua y perlas con dijes de fresas rojas, ${bust.es}`, en: `Seafoam bead and pearl necklace with red strawberry charms, ${bust.en}` },
      detail: { es: 'Primer plano de las fresas rojas de cristal sobre cadena dorada', en: 'Close-up of the red glass strawberries on a gold chain' },
    },
    materials: materials('gold', { es: 'Cuentas de vidrio, perlas y fresas de cristal', en: 'Glass beads, pearls and glass strawberries' }),
    price: 59900,
    styles: ['sweet', 'garden'],
    metal: 'gold',
    badges: [],
    stock: 9,
    addedAt: '2026-04-22',
    featuredRank: 8,
  },
  {
    slug: 'angel-wings',
    name: { es: 'Alas de Ángel', en: 'Angel Wings' },
    description: {
      es: 'Perlas rosadas, cadenas en capas y un corazón alado en plata envejecida. Edición limitada.',
      en: 'Pink pearls, layered chains and a winged heart in antique silver. Limited edition.',
    },
    alt: {
      main: { es: `Collar de perlas rosadas con cadenas en capas y corazón con alas plateado, ${bust.es}`, en: `Pink pearl necklace with layered chains and a silver winged heart, ${bust.en}` },
      detail: { es: 'Primer plano del corazón alado plateado con gota rosada', en: 'Close-up of the silver winged heart with a pink drop' },
    },
    materials: materials('silver', { es: 'Perlas de vidrio y dije de aleación con acabado envejecido', en: 'Glass pearls and an antique-finish alloy charm' }),
    price: 84900,
    styles: ['romantic', 'celestial'],
    metal: 'silver',
    badges: ['new'],
    stock: 2,
    addedAt: '2026-11-28',
    featuredRank: 9,
  },
  {
    slug: 'moon-dream',
    name: { es: 'Sueño de Luna', en: 'Moon Dream' },
    description: {
      es: 'Cristales lavanda, estrellas doradas y una luna creciente con esmalte lila. Para soñar despierta.',
      en: 'Lavender crystals, golden stars and a crescent moon with lilac enamel. For daydreamers.',
    },
    alt: {
      main: { es: `Collar de cristales lavanda con estrellas doradas y dije de luna creciente, ${bust.es}`, en: `Lavender crystal necklace with gold stars and a crescent moon charm, ${bust.en}` },
      detail: { es: 'Primer plano de la luna creciente dorada con esmalte lila', en: 'Close-up of the gold crescent moon with lilac enamel' },
    },
    materials: materials('gold', { es: 'Cristales facetados y dije esmaltado', en: 'Faceted crystals and an enamel charm' }),
    price: 76900,
    styles: ['celestial'],
    metal: 'gold',
    badges: ['new'],
    stock: 5,
    addedAt: '2026-10-30',
    featuredRank: 10,
  },
]

const bySlug = new Map(products.map((product) => [product.slug, product]))

export const getProduct = (slug: string): Product | undefined => bySlug.get(slug)

export const getRelatedProducts = (slug: string, limit = 4): Product[] => {
  const product = getProduct(slug)
  if (!product) return []
  return products
    .filter((candidate) => candidate.slug !== slug)
    .map((candidate) => ({
      candidate,
      score: candidate.styles.filter((style) => product.styles.includes(style)).length + (candidate.metal === product.metal ? 0.5 : 0),
    }))
    .filter(({ score }) => score >= 1)
    .sort((a, b) => b.score - a.score || a.candidate.featuredRank - b.candidate.featuredRank)
    .slice(0, limit)
    .map(({ candidate }) => candidate)
}

export const getNewArrivals = (limit = 4): Product[] =>
  products
    .filter((product) => product.badges.includes('new'))
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt))
    .slice(0, limit)
