import { useContent } from '../context/ContentContext'
import { useLocale } from '../context/LocaleContext'
import type { ProductCategory } from '../content/types'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProductGrid from '../components/ProductGrid'
import SmartImage from '../components/SmartImage'
import Icon from '../components/Icon'
import { LinkButton } from '../components/Button'
import Seo from '../components/Seo'

/**
 * BAKERY / COFFEE / CHOCOLATE 三个产品页共用同一套版式，
 * 内容全部来自 content.productPages[category]，因此三个页面结构一致但文案独立。
 */
export function ProductCategoryPage({ category }: { category: ProductCategory }) {
  const { content } = useContent()
  const { t } = useLocale()

  const page = content.productPages[category]
  const products = content.products.filter((product) => product.category === category)
  const categoryCard = content.home.categories.items.find((item) => item.path === `/${category}`)
  const isChocolate = category === 'chocolate'

  const heroImage = categoryCard ? categoryCard.image : page.feature.image
  const heroAlt = categoryCard ? categoryCard.alt : page.feature.alt

  return (
    <>
      <Seo
        title={`${t(page.title)} · ${content.brand.nameEn} ${content.brand.nameZh}`}
        description={`${t(page.eyebrow)} — ${t(page.intro)}`}
      />

      <PageHero
        eyebrow={t(page.eyebrow)}
        title={t(page.title)}
        intro={t(page.intro)}
        image={heroImage}
        alt={t(heroAlt)}
      >
        <LinkButton to="/franchise" variant="lightSolid">
          {t(content.ui.franchiseWithUs)}
        </LinkButton>
        <LinkButton to="/contact" variant="light">
          {t(content.ui.learnMore)}
        </LinkButton>
      </PageHero>

      {/* 产品卖点 */}
      <section className="section bg-cream">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.highlights.map((highlight, index) => (
              <Reveal key={highlight.title.en} delay={index * 80}>
                <div className="surface h-full p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-800/10 text-forest-700">
                    <Icon name={highlight.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-serif text-lg text-forest-900">{t(highlight.title)}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/65">{t(highlight.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 产品列表 */}
      <section className="section bg-oat/50">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={t(page.eyebrow)}
              title={t(content.home.showcaseTitle)}
              desc={t(content.home.showcaseDesc)}
            />
          </Reveal>
          <div className="mt-14">
            <ProductGrid products={products} />
          </div>
        </div>
      </section>

      {/* 专属展示区：FRESHLY BAKED DAILY / 品牌专属咖啡豆 / 精品巧克力礼盒 */}
      <section className={`section ${isChocolate ? 'bg-cocoa text-cream' : 'bg-forest-900 text-cream'}`}>
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <SmartImage
              src={page.feature.image}
              alt={t(page.feature.alt)}
              ratio="4 / 3"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full rounded-3xl"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className={isChocolate ? 'eyebrow text-gold' : 'eyebrow-light'}>{t(page.feature.eyebrow)}</p>
            <h2 className="mt-4 display-2 text-cream">{t(page.feature.title)}</h2>
            <p className="mt-5 lede-light">{t(page.feature.desc)}</p>
            <ul className="mt-8 space-y-3.5">
              {page.feature.points.map((point) => (
                <li key={point.en} className="flex items-start gap-3 text-sm text-cream/80">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2} />
                  {t(point)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 系列 / 风味方向 */}
      <section className="section bg-cream">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={t(page.eyebrow)}
              title={t(page.series.title)}
              desc={t(page.series.desc)}
              align="center"
            />
          </Reveal>
          <div className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-3">
            {page.series.items.map((item, index) => (
              <Reveal key={item.name.en} delay={index * 90}>
                <div className="h-full rounded-3xl border border-forest-900/10 bg-white p-8 text-center shadow-soft">
                  <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-caramelDark">
                    <Icon name={isChocolate ? 'cocoa' : 'sparkle'} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-serif text-lg text-forest-900">{t(item.name)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{t(item.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 底部转化区 */}
      <section className="bg-oat/60 py-16 sm:py-20">
        <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">{t(content.franchise.eyebrow)}</p>
            <h2 className="mt-3 display-3 text-forest-900">{t(content.franchise.title)}</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <LinkButton to="/locations" variant="outline">
              {t(content.nav.find((item) => item.path === '/locations')?.label ?? content.locations.eyebrow)}
            </LinkButton>
            <LinkButton to="/franchise" variant="primary">
              {t(content.ui.franchiseWithUs)}
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  )
}

export default ProductCategoryPage
