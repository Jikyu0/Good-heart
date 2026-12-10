import { ZoomIn, ZoomOut } from 'lucide-react'
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { localize, useLocale } from '../../../shared/i18n'
import { PRODUCT_IMAGE_SIZE, productImageUrl } from '../../../shared/lib/assets'
import { cn } from '../../../shared/lib/cn'
import type { Product } from '../../catalog/model'

type Variant = 'main' | 'detail'
const VARIANTS: Variant[] = ['main', 'detail']
const PAN_STEP = 10
const clampPercent = (value: number) => Math.min(100, Math.max(0, value))

export const Gallery = ({ product }: { product: Product }) => {
  const { t } = useTranslation()
  const locale = useLocale()
  const [active, setActive] = useState<Variant>('main')
  const [pinned, setPinned] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [origin, setOrigin] = useState({ x: 50, y: 50 })
  const lastPointer = useRef<string>('keyboard')
  const zoomed = pinned || hovering

  const moveOrigin = (event: PointerEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    setOrigin({
      x: clampPercent(((event.clientX - rect.left) / rect.width) * 100),
      y: clampPercent(((event.clientY - rect.top) / rect.height) * 100),
    })
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    lastPointer.current = 'keyboard'
    if (event.key === 'Escape' && pinned) {
      event.preventDefault()
      event.stopPropagation()
      setPinned(false)
      return
    }
    if (!pinned) return
    const deltas: Record<string, [number, number]> = {
      ArrowLeft: [-PAN_STEP, 0],
      ArrowRight: [PAN_STEP, 0],
      ArrowUp: [0, -PAN_STEP],
      ArrowDown: [0, PAN_STEP],
    }
    const delta = deltas[event.key]
    if (!delta) return
    event.preventDefault()
    setOrigin((current) => ({ x: clampPercent(current.x + delta[0]), y: clampPercent(current.y + delta[1]) }))
  }

  const select = (variant: Variant) => {
    setActive(variant)
    setPinned(false)
    setOrigin({ x: 50, y: 50 })
  }

  return (
    <section aria-label={t('product.gallery')} className="flex flex-col gap-4 lg:sticky lg:top-28">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-blush-50 shadow-soft ring-1 ring-ink/5">
        <img
          key={active}
          src={productImageUrl(product.slug, active)}
          alt={localize(product.alt[active], locale)}
          {...PRODUCT_IMAGE_SIZE[active]}
          decoding="async"
          fetchPriority={active === 'main' ? 'high' : 'auto'}
          style={{ transformOrigin: `${origin.x}% ${origin.y}%` }}
          className={cn('size-full object-cover transition-transform duration-300 ease-(--ease-soft)', zoomed && 'scale-[2.2]')}
        />
        <button
          type="button"
          aria-pressed={pinned}
          aria-label={pinned ? t('product.zoomOut') : t('product.zoomIn')}
          aria-describedby="gallery-zoom-hint"
          onPointerDown={(event) => {
            lastPointer.current = event.pointerType
          }}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') {
              setHovering(true)
              moveOrigin(event)
            }
          }}
          onPointerMove={(event) => {
            if (event.pointerType === 'mouse' || pinned) moveOrigin(event)
          }}
          onPointerLeave={() => setHovering(false)}
          onClick={(event) => {
            if (lastPointer.current === 'mouse') return
            if (lastPointer.current !== 'keyboard') moveOrigin(event as unknown as PointerEvent<HTMLButtonElement>)
            setPinned((value) => !value)
          }}
          onKeyDown={onKeyDown}
          className={cn('absolute inset-0 rounded-[2rem]', zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in')}
        >
          <span className="absolute right-4 bottom-4 grid size-10 place-items-center rounded-full bg-white/85 text-ink shadow-soft backdrop-blur">
            {pinned ? <ZoomOut className="size-4" aria-hidden="true" /> : <ZoomIn className="size-4" aria-hidden="true" />}
          </span>
        </button>
      </div>
      <p id="gallery-zoom-hint" className="sr-only">
        {t('product.zoomHint')}
      </p>
      <div className="flex gap-3">
        {VARIANTS.map((variant, index) => (
          <button
            key={variant}
            type="button"
            onClick={() => select(variant)}
            aria-pressed={active === variant}
            aria-label={t('product.showImage', { index: index + 1 })}
            className={cn(
              'size-20 overflow-hidden rounded-2xl ring-2 transition sm:size-24',
              active === variant ? 'ring-blush-500' : 'ring-transparent opacity-70 hover:opacity-100',
            )}
          >
            <img src={productImageUrl(product.slug, variant)} alt="" width={96} height={96} loading="lazy" className="size-full object-cover" />
          </button>
        ))}
      </div>
    </section>
  )
}
