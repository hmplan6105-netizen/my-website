import { useLocale } from '../context/LocaleContext'
import { useContent } from '../context/ContentContext'
import type { Product } from '../content/types'
import SmartImage from './SmartImage'
import Icon from './Icon'

/**
 * 产品卡片：图片 + 中英文名称 + 简介 + 产品特色，点击查看详情弹层。
 * 新增产品只需在内容层 products 数组中增加一项，此处自动渲染。
 */
interface ProductCardProps {
  product: Product
  onOpen: (product: Product) => void
}

export function ProductCard({ product, onOpen }: ProductCardProps) {
  const { t } = useLocale()
  const { content } = useContent()
  const isChocolate = product.category === 'chocolate'

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border shadow-soft transition-all duration-500 ease-soft hover:-translate-y-1.5 hover:shadow-lift ${
        isChocolate ? 'border-cream/10 bg-cocoa text-cream' : 'border-forest-900/10 bg-white'
      }`}
    >
      <SmartImage
        src={product.image}
        alt={t(product.alt)}
        ratio="4 / 3"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="w-full"
        imgClassName="group-hover:scale-[1.05]"
      />

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className={`display-3 ${isChocolate ? 'text-cream' : 'text-forest-900'}`}>{t(product.name)}</h3>
        </div>
        <p className={`mt-2 text-sm ${isChocolate ? 'text-goldSoft' : 'text-caramelDark'}`}>{t(product.tagline)}</p>

        <p className={`mt-4 text-sm leading-relaxed ${isChocolate ? 'text-cream/70' : 'text-ink/70'}`}>
          {t(product.desc)}
        </p>

        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2">
          {product.features.map((feature) => (
            <li
              key={feature.en}
              className={`flex items-start gap-2 text-xs leading-relaxed ${
                isChocolate ? 'text-cream/65' : 'text-ink/60'
              }`}
            >
              <Icon
                name="check"
                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${isChocolate ? 'text-gold' : 'text-forest-600'}`}
                strokeWidth={2}
              />
              {t(feature)}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onOpen(product)}
          className={`mt-7 inline-flex w-fit items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ease-soft ${
            isChocolate ? 'text-gold hover:text-goldSoft' : 'text-forest-800 hover:text-caramelDark'
          }`}
        >
          {t(content.ui.viewDetails)}
          <span aria-hidden="true" className="transition-transform duration-300 ease-soft group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>
    </article>
  )
}

export default ProductCard
