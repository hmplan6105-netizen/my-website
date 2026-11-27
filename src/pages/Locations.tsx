import { useContent } from '../context/ContentContext'
import { useLocale } from '../context/LocaleContext'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import SmartImage from '../components/SmartImage'
import Icon from '../components/Icon'
import Seo from '../components/Seo'
import { ExternalButton, LinkButton } from '../components/Button'

/**
 * 品牌门店 LOCATIONS
 * 说明：当前品牌尚无实际营业门店，页面统一标注「品牌概念展示」，
 * 地址 / 电话显示「待公布」，避免虚构真实门店信息。
 */
export default function Locations() {
  const { content } = useContent()
  const { t } = useLocale()
  const locations = content.locations
  const scenes = locations.scenes
  const [sceneA, sceneB, sceneC, sceneD, sceneE, sceneF] = scenes

  return (
    <>
      <Seo
        title={`${t(locations.eyebrow)} · ${content.brand.nameEn} ${content.brand.nameZh}`}
        description={t(locations.intro)}
      />

      <PageHero
        eyebrow={t(locations.eyebrow)}
        title={t(locations.title)}
        intro={t(locations.intro)}
        image={sceneA ? sceneA.image : content.home.philosophy.image}
        alt={sceneA ? t(sceneA.alt) : t(content.home.philosophy.alt)}
        badge={t(content.ui.conceptNote)}
      >
        <LinkButton to="/franchise" variant="lightSolid">
          {t(content.ui.franchiseWithUs)}
        </LinkButton>
        <LinkButton to="/contact" variant="light">
          {t(content.contact.eyebrow)}
        </LinkButton>
      </PageHero>

      {/* 概念展示声明 */}
      <section className="bg-gold/15">
        <div className="container-x flex items-start gap-4 py-6">
          <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-caramelDark" />
          <p className="text-sm leading-relaxed text-ink/75">{t(locations.disclaimer)}</p>
        </div>
      </section>

      {/* 门店场景 */}
      <section className="section bg-cream">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow={t(locations.eyebrow)} title={t(locations.title)} desc={t(locations.intro)} />
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            {sceneA ? (
              <Reveal className="lg:col-span-7">
                <SmartImage
                  src={sceneA.image}
                  alt={t(sceneA.alt)}
                  ratio="4 / 3"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="w-full rounded-3xl"
                />
              </Reveal>
            ) : null}
            {sceneB ? (
              <Reveal delay={100} className="lg:col-span-5">
                <SmartImage
                  src={sceneB.image}
                  alt={t(sceneB.alt)}
                  ratio="4 / 3"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="w-full rounded-3xl"
                />
              </Reveal>
            ) : null}
            {[sceneC, sceneD, sceneE].filter(Boolean).map((scene, index) => (
              <Reveal key={scene!.image} delay={index * 80} className="lg:col-span-4">
                <SmartImage
                  src={scene!.image}
                  alt={t(scene!.alt)}
                  ratio="1 / 1"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="w-full rounded-3xl"
                />
              </Reveal>
            ))}
            {sceneF ? (
              <Reveal delay={120} className="lg:col-span-12">
                <SmartImage
                  src={sceneF.image}
                  alt={t(sceneF.alt)}
                  ratio="21 / 9"
                  sizes="100vw"
                  className="w-full rounded-3xl"
                />
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      {/* 概念门店信息 */}
      <section className="section bg-oat/50">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={t(locations.eyebrow)}
              title={t(locations.title)}
              desc={t(locations.intro)}
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {locations.concepts.map((concept, index) => (
              <Reveal key={concept.id} delay={index * 90}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-forest-900/10 bg-white shadow-soft">
                  <SmartImage
                    src={concept.image}
                    alt={t(concept.alt)}
                    ratio="16 / 10"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="w-full"
                  />
                  <div className="flex flex-1 flex-col p-7">
                    <span className="badge w-fit">{t(locations.conceptBadge)}</span>
                    <h3 className="mt-4 font-serif text-xl text-forest-900">{t(concept.name)}</h3>
                    <p className="mt-1.5 text-sm text-caramelDark">{t(concept.storeType)}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-ink/40">{t(concept.city)}</p>

                    <ul className="mt-5 space-y-2">
                      {concept.highlights.map((highlight) => (
                        <li key={highlight.en} className="flex items-start gap-2.5 text-sm text-ink/70">
                          <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" strokeWidth={2} />
                          {t(highlight)}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 hairline" />

                    <dl className="mt-5 space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <Icon name="map" className="mt-0.5 h-4 w-4 shrink-0 text-ink/45" />
                        <span>
                          <dt className="text-[11px] uppercase tracking-[0.14em] text-ink/40">Address</dt>
                          <dd className="text-ink/75">{t(concept.address)}</dd>
                        </span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-ink/45" />
                        <span>
                          <dt className="text-[11px] uppercase tracking-[0.14em] text-ink/40">Phone</dt>
                          <dd className="text-ink/75">{t(concept.phone)}</dd>
                        </span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-ink/45" />
                        <span>
                          <dt className="text-[11px] uppercase tracking-[0.14em] text-ink/40">Opening hours</dt>
                          <dd className="text-ink/75">{t(concept.hours)}</dd>
                        </span>
                      </div>
                    </dl>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-forest-900/10 bg-white p-8 md:flex-row md:items-center">
              <div>
                <p className="eyebrow">{t(content.contact.eyebrow)}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{t(locations.disclaimer)}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ExternalButton href={`mailto:${content.contact.channels[0]?.value ?? ''}`} variant="outline">
                  {t(content.contact.eyebrow)}
                </ExternalButton>
                <LinkButton to="/franchise" variant="primary">
                  {t(content.ui.franchiseWithUs)}
                </LinkButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
