/** Resolves a file in /public against the deploy base (e.g. /Good-heart/). */
export const assetUrl = (path: string): string => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const productImageUrl = (slug: string, variant: 'main' | 'detail' = 'main'): string =>
  assetUrl(`products/${slug}${variant === 'detail' ? '-detail' : ''}.webp`)

export const PRODUCT_IMAGE_SIZE = { main: { width: 960, height: 1200 }, detail: { width: 1200, height: 1200 } } as const
