import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useContent } from '../context/ContentContext'
import { useLocale } from '../context/LocaleContext'
import type { L, Product, ProductCategory } from '../content/types'
import SmartImage from '../components/SmartImage'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Lightbox from '../components/Lightbox'
import Seo from '../components/Seo'
import { LinkButton } from '../components/Button'

interface CategoryBandProps {
  category: ProductCategory
  products: Product[]
  reverse?: boolean
  dark?: boolean
  onOpen: (product: Product) => void
}

function CategoryBand({ category, products, reverse = false, dark = false, onOpen }: CategoryBandProps) {
  const { content } = useContent()
  const { t } = useLocale()
  const page = content.productPages[category]

  const media = (
    <Reveal className="lg:col-span-6">
      <SmartImage
        src={page.feature.image}
        alt={t(page.feature.alt)}
        ratio="5 / 4"
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="w-full rounded-4xl"
      />
    </Reveal>
  )

  const body = (
    <Reveal delay={120} className="lg:col-span-6">
      <p className={dark ? 'eyebrow text-gold' : 'eyebrow'}>{t(page.eyebrow)}</p>
      <h3 className={`mt-4 display-2 ${dark ? 'text-cream' : 'text-forest-900'}`}>{t(page.title)}</h3>
      <p className={`mt-5 ${dark ? 'lede-light' : 'lede'}`}>{t(page.intro)}</p>

      <ul className={`mt-9 divide-y ${dark ? 'divide-cream/10' : 'divide-forest-900/10'}`}>
        {products.map((product) => (
          <li key={product.id}>
            <button
              type="button"
              onClick={() => onOpen(product)}
              className="group flex w-full items-center gap-4 py-3.5 text-left"
            >
              <SmartImage
                src={product.image}
                alt={t(product.alt)}
                className="h-16 w-16 shrink-0 rounded-2xl"
                sizes="64px"
                imgClassName="group-hover:scale-105"
              />
              <span className="min-w-0 flex-1">
                <span className={`block font-serif text-base ${dark ? 'text-cream' : 'text-forest-900'}`}>
                  {t(product.name)}
                </span>
                <span className={`mt-0.5 block truncate text-xs ${dark ? 'text-cream/55' : 'text-ink/55'}`}>
                  {t(product.tagline)}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={`transition-transform duration-300 ease-soft group-hover:translate-x-1 ${
                  dark ? 'text-gold' : 'text-caramelDark'
                }`}
              >
                →
              </span>
            </button>
          </li>
        ))}
      </ul>

      <LinkButton to={`/${category}`} variant={dark ? 'gold' : 'outline'} className="mt-9">
        {t(page.eyebrow)}
      </LinkButton>
    </Reveal>
  )

  return (
    <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
      {reverse ? (
        <>
          {body}
          {media}
        </>
      ) : (
        <>
          {media}
          {body}
        </>
      )}
    </div>
  )
}

export default function Home() {
  const { content } = useContent()
  const { t } = useLocale()
  const home = content.home
  const [active, setActive] = useState<Product | null>(null)

  const bakeryProducts = content.products.filter((product) => product.category === 'bakery').slice(0, 4)
  const coffeeProducts = content.products.filter((product) => product.category === 'coffee').slice(0, 4)
  const chocolateProducts = content.products.filter((product) => product.category === 'chocolate').slice(0, 4)

  const { channels, labels, placeholders } = content.contact
  const contactStrip = [
    {
      key: 'email' as const,
      icon: 'mail' as const,
      label: t(labels.email),
      value: channels.email,
      placeholder: t(placeholders.email),
      href: channels.email ? `mailto:${channels.email}` : undefined,
    },
    {
      key: 'phone' as const,
      icon: 'phone' as const,
      label: t(labels.phone),
      value: channels.phone,
      placeholder: t(placeholders.phone),
      href: channels.phone ? `tel:${channels.phone.replace(/\s+/g, '')}` : undefined,
    },
    {
      key: 'wechat' as const,
      icon: 'wechat' as const,
      label: t(labels.wechat),
      value: channels.wechat,
      placeholder: t(placeholders.wechat),
      href: undefined,
    },
  ]

  return (
    <>
      <Seo
        title={`${content.brand.nameEn} ${content.brand.nameZh} | ${content.brand.slogan.en}`}
        description={`${t(content.brand.positioning)} ${t(content.brand.slogan)}`}
      />

      <section className="min-h-[100svh] w-full bg-forest-900 pt-24 pb-16 lg:flex lg:items-center lg:py-24">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 sm:px-10 lg:grid-cols-2 lg:gap-14 lg:px-16">
          <div className="w-full">
            <img
              src="/hero.png"
              alt={content.brand.nameZh}
              className="h-[360px] w-full rounded-3xl border border-cream/15 object-cover shadow-2xl sm:h-[460px] lg:h-[580px]"
            />
          </div>

          <div className="flex w-full flex-col items-center text-center">
            <span className="badge-light">{t(home.heroBadge)}</span>

            <h1 className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.04] text-cream text-shadow-soft">
              {content.brand.nameEn}
            </h1>
            <p className="mt-3 font-serif text-[clamp(1.1rem,2vw,1.5rem)] tracking-[0.42em] text-goldSoft">
              {content.brand.nameZh}
            </p>

            <p className="mt-7 font-serif text-xl text-cream/95 sm:text-2xl">{content.brand.slogan.en}</p>
            <p className="mt-2.5 text-sm text-cream/70">{t(content.brand.slogan)}</p>

            <p className="mx-auto mt-6 max-w-xl lede-light">{t(home.heroSubtitle)}</p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <LinkButton to="/bakery" variant="lightSolid" className="whitespace-nowrap">
                {t(content.ui.exploreProducts)}
              </LinkButton>
              <LinkButton to="/franchise" variant="light" className="whitespace-nowrap">
                {t(content.ui.franchiseWithUs)}
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SmartImage
              src={home.philosophy.image}
              alt={t(home.philosophy.alt)}
              ratio="5 / 4"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full rounded-4xl"
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6">
            <p className="eyebrow">{t(home.philosophy.eyebrow)}</p>
            <h2 className="mt-4 display-2 text-forest-900">{t(home.philosophy.title)}</h2>
            <p className="mt-5 lede">{t(home.philosophy.body)}</p>

            <div className="mt-10 space-y-6">
              {home.philosophy.pillars.map((pillar) => (
                <div key={pillar.title.en} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-800/10 text-forest-700">
                    <Icon name={pillar.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg text-forest-900">{t(pillar.title)}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{t(pillar.desc)}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-oat/50">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={t(home.categories.eyebrow)}
              title={t(home.categories.title)}
              desc={t(home.categories.desc)}
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {home.categories.items.map((item, index) => (
              <Reveal key={item.name.en} delay={index * 100}>
                <Link
                  to={item.path}
                  className="group block h-full overflow-hidden rounded-3xl border border-forest-900/10 bg-white shadow-soft transition-all duration-500 ease-soft hover:-translate-y-1.5 hover:shadow-lift"
                >
                  <SmartImage
                    src={item.image}
                    alt={t(item.alt)}
                    ratio="4 / 3"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full"
                    imgClassName="group-hover:scale-[1.05]"
                  />
                  <div className="p-7">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-caramelDark">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-serif text-xl text-forest-900">{t(item.name)}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink/65">{t(item.desc)}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-forest-800">
                      {t(content.ui.viewDetails)}
                      <span aria-hidden="true" className="transition-transform duration-300 ease-soft group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <CategoryBand category="bakery" products={bakeryProducts} onOpen={setActive} />
      </section>

      <section className="section bg-oat/40">
        <CategoryBand category="coffee" products={coffeeProducts} reverse onOpen={setActive} />
      </section>

      <section className="section bg-cocoa text-cream">
        <CategoryBand category="chocolate" products={chocolateProducts} dark onOpen={setActive} />
      </section>

      <section className="section bg-cream">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={t(home.quality.eyebrow)}
              title={t(home.quality.title)}
              desc={t(home.quality.desc)}
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {home.quality.items.map((item, index) => (
              <Reveal key={item.title.en} delay={index * 80}>
                <div className="h-full rounded-3xl border border-forest-900/10 bg-white p-8 shadow-soft">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-800/10 text-forest-700">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-serif text-lg text-forest-900">{t(item.title)}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/65">{t(item.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-forest-900 text-cream">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={t(home.lifestyle.eyebrow)}
              title={t(home.lifestyle.title)}
              desc={t(home.lifestyle.desc)}
              tone="light"
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {home.lifestyle.images.map((scene, index) => (
              <Reveal key={scene.image} delay={index * 100}>
                <SmartImage
                  src={scene.image}
                  alt={t(scene.alt)}
                  ratio="4 / 5"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full rounded-3xl"
                  imgClassName="hover:scale-[1.04] transition-transform duration-[900ms]"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-x">
          <Reveal>
            <div className="overflow-hidden rounded-4xl border border-forest-900/10 bg-oat/60 p-8 sm:p-12 lg:p-16">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="eyebrow">{t(home.franchiseTeaser.eyebrow)}</p>
                  <h2 className="mt-4 display-2 text-forest-900">{t(home.franchiseTeaser.title)}</h2>
                  <p className="mt-5 lede">{t(home.franchiseTeaser.desc)}</p>
                  <LinkButton to="/franchise" variant="primary" className="mt-9">
                    {t(home.franchiseTeaser.cta)}
                  </LinkButton>
                </div>
                <div className="lg:col-span-5">
                  <ul className="space-y-4">
                    {home.franchiseTeaser.points.map((point: L) => (
                      <li
                        key={point.en}
                        className="flex items-start gap-3 rounded-2xl bg-white/70 px-5 py-4 text-sm text-ink/75"
                      >
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" strokeWidth={2} />
                        {t(point)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-oat/60 py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">{t(content.contact.eyebrow)}</p>
            <h2 className="mt-4 display-3 text-forest-900">{t(content.contact.title)}</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/65">{t(content.contact.intro)}</p>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-8">
            <div className="grid gap-5 sm:grid-cols-3">
              {contactStrip.map((channel) => {
                const isEmpty = !channel.value
                return (
                  <div key={channel.key} className="rounded-2xl border border-forest-900/10 bg-white p-6">
                    <Icon name={channel.icon} className="h-5 w-5 text-caramelDark" />
                    <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-ink/60">{channel.label}</p>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className="mt-2 block break-all text-base font-medium text-forest-900 underline decoration-forest-900/30 decoration-1 underline-offset-4 transition-colors hover:text-caramelDark hover:decoration-caramelDark"
                      >
                        {channel.value}
                      </a>
                    ) : (
                      <p
                        className={`mt-2 break-all text-base font-medium ${
                          isEmpty ? 'italic text-ink/40' : 'text-forest-900'
                        }`}
                      >
                        {isEmpty ? channel.placeholder : channel.value}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
            <div className="mt-7">
              <LinkButton to="/contact" variant="primary">
                {t(content.contact.eyebrow)}
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </section>

      <Lightbox product={active} onClose={() => setActive(null)} />
    </>
  )
}
