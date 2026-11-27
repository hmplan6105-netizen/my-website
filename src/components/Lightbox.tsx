import { useEffect } from 'react'
import { useLocale } from '../context/LocaleContext'
import { useContent } from '../context/ContentContext'
import type { Product } from '../content/types'
import SmartImage from './SmartImage'
import Icon from './Icon'

/**
 * 产品详情弹层：桌面端左图右文，移动端上下堆叠。
 * 支持 Esc 关闭、点击遮罩关闭、打开时锁定页面滚动。
 */
interface LightboxProps {
  product: Product | null
  onClose: () => void
}

export function Lightbox({ product, onClose }: LightboxProps) {
  const { t } = useLocale()
  const { content } = useContent()

  useEffect(() => {
    if (!product) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [product, onClose])

  if (!product) return null

  const isChocolate = product.category === 'chocolate'
  const categoryNav = content.nav.find((item) => item.path === `/${product.category}`)
  const categoryLabel = categoryNav ? t(categoryNav.label) : ''

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={t(product.name)}
      onClick={onClose}
    >
      <div
        className="overlay-panel relative grid max-h-[88vh] w-full max-w-5xl overflow-hidden rounded-3xl bg-cream shadow-lift md:grid-cols-2"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t(content.ui.closeAria)}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cocoa/60 text-cream backdrop-blur-sm transition hover:bg-cocoa/85"
        >
          <span aria-hidden="true" className="text-lg leading-none">
            ×
          </span>
        </button>

        <SmartImage
          src={product.image}
          alt={t(product.alt)}
          loading="eager"
          className="h-56 w-full md:h-full md:min-h-[520px]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        <div className="overflow-y-auto p-7 sm:p-10">
          {categoryLabel ? <p className="eyebrow">{categoryLabel}</p> : null}
          <h3 className="mt-3 display-2 text-forest-900">{t(product.name)}</h3>
          <p className="mt-2 text-sm text-caramelDark">{t(product.tagline)}</p>
          <p className="mt-5 lede">{t(product.desc)}</p>

          <div className="mt-7 hairline" />

          <p className="mt-6 eyebrow">{isChocolate ? 'Cacao' : 'Features'}</p>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {product.features.map((feature) => (
              <li key={feature.en} className="flex items-start gap-2.5 text-sm text-ink/75">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" strokeWidth={2} />
                {t(feature)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Lightbox
