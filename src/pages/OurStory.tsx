import { useContent } from '../context/ContentContext'
import { useLocale } from '../context/LocaleContext'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import SmartImage from '../components/SmartImage'
import Icon from '../components/Icon'
import Seo from '../components/Seo'
import { LinkButton } from '../components/Button'

/**
 * 品牌故事 OUR STORY
 * 内容说明：本站不虚构品牌成立年份、荣誉与门店数量，仅介绍品牌定位、
 * 名称含义、理念、价值观、产品品质追求与愿景。
 */
export default function OurStory() {
  const { content } = useContent()
  const { t } = useLocale()
  const story = content.story

  return (
    <>
      <Seo
        title={`${t(story.eyebrow)} · ${content.brand.nameEn} ${content.brand.nameZh}`}
        description={t(story.intro)}
      />

      <PageHero
        eyebrow={t(story.eyebrow)}
        title={t(story.title)}
        intro={t(story.intro)}
        image={story.heroImage}
        alt={t(story.heroAlt)}
      >
        <LinkButton to="/bakery" variant="lightSolid">
          {t(content.ui.exploreProducts)}
        </LinkButton>
      </PageHero>

      {/* 品牌起源 / 名称含义 / 产品文化 */}
      <section className="section bg-cream">
        <div className="container-x space-y-20 lg:space-y-28">
          {story.sections.map((section, index) => {
            const reversed = index % 2 === 1
            const media = (
              <Reveal className="lg:col-span-6">
                <SmartImage
                  src={section.image}
                  alt={t(section.alt)}
                  ratio="5 / 4"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full rounded-4xl"
                />
              </Reveal>
            )
            const body = (
              <Reveal delay={120} className="lg:col-span-6">
                <p className="eyebrow">
                  0{index + 1} · {t(story.eyebrow)}
                </p>
                <h2 className="mt-4 display-2 text-forest-900">{t(section.title)}</h2>
                <p className="mt-5 lede">{t(section.body)}</p>
              </Reveal>
            )

            return (
              <div key={section.title.en} className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
                {reversed ? (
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
          })}
        </div>
      </section>

      {/* 品牌价值观 */}
      <section className="section bg-oat/50">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={t(story.eyebrow)}
              title={t(story.title)}
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {story.values.map((value, index) => (
              <Reveal key={value.title.en} delay={index * 80}>
                <div className="h-full rounded-3xl border border-forest-900/10 bg-white p-8 shadow-soft">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-800/10 text-forest-700">
                    <Icon name={value.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-serif text-lg text-forest-900">{t(value.title)}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/65">{t(value.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 品牌未来愿景 */}
      <section className="relative isolate overflow-hidden bg-forest-900">
        <SmartImage
          src={story.vision.image}
          alt={t(story.vision.alt)}
          className="absolute inset-0 h-full w-full"
          imgClassName="opacity-40"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-forest-900/92 via-forest-900/80 to-forest-900/55" />

        <div className="container-x relative py-24 sm:py-32">
          <Reveal className="max-w-2xl">
            <p className="eyebrow-light">{t(content.footer.aboutTitle)}</p>
            <h2 className="mt-4 display-2 text-cream">{t(story.vision.title)}</h2>
            <p className="mt-6 lede-light">{t(story.vision.body)}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <LinkButton to="/locations" variant="lightSolid">
                {t(content.locations.eyebrow)}
              </LinkButton>
              <LinkButton to="/franchise" variant="light">
                {t(content.ui.franchiseWithUs)}
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
