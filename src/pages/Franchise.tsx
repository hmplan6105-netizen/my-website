import { useState } from 'react'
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
 * 连锁加盟 FRANCHISE
 * 面向中国市场潜在加盟投资者：品牌优势、合作模式、加盟流程、联系方式。
 * 本页不收集任何用户信息，只展示品牌方联系方式。
 */
export default function Franchise() {
  const { content } = useContent()
  const { t } = useLocale()
  const franchise = content.franchise
  const contact = content.contact
  const { channels, labels, placeholders, actions } = contact
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const copy = async (key: 'wechat' | 'qq', value: string) => {
    if (!value) return
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = value
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      /* 复制失败时静默处理 */
    }
  }

  const channelCards = [
    {
      key: 'email' as const,
      icon: 'mail' as const,
      value: channels.email,
      placeholder: t(placeholders.email),
      label: t(labels.email),
      kind: 'link' as const,
      href: channels.email ? `mailto:${channels.email}` : undefined,
      action: t(actions.email),
    },
    {
      key: 'phone' as const,
      icon: 'phone' as const,
      value: channels.phone,
      placeholder: t(placeholders.phone),
      label: t(labels.phone),
      kind: 'link' as const,
      href: channels.phone ? `tel:${channels.phone.replace(/\s+/g, '')}` : undefined,
      action: t(actions.phone),
    },
    {
      key: 'wechat' as const,
      icon: 'wechat' as const,
      value: channels.wechat,
      placeholder: t(placeholders.wechat),
      label: t(labels.wechat),
      kind: 'copy' as const,
    },
    {
      key: 'qq' as const,
      icon: 'qq' as const,
      value: channels.qq,
      placeholder: t(placeholders.qq),
      label: t(labels.qq),
      kind: 'copy' as const,
    },
  ]

  return (
    <>
      <Seo
        title={`${t(franchise.title)} · ${content.brand.nameEn} ${content.brand.nameZh}`}
        description={t(franchise.subtitle)}
      />

      <PageHero
        eyebrow={t(franchise.eyebrow)}
        title={t(franchise.title)}
        intro={t(franchise.subtitle)}
        image={franchise.heroImage}
        alt={t(franchise.heroAlt)}
      >
        <a href="#franchise-contact" className="btn btn-light-solid">
          {t(content.ui.franchiseWithUs)}
        </a>
        <a href="#franchise-advantages" className="btn btn-light">
          {t(content.ui.learnMore)}
        </a>
      </PageHero>

      {/* 品牌介绍 */}
      <section className="section bg-cream">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">{t(franchise.eyebrow)}</p>
            <h2 className="mt-4 display-2 text-forest-900">{t(franchise.subtitle)}</h2>
            <p className="mt-5 lede">{t(franchise.intro)}</p>
          </Reveal>
        </div>
      </section>

      {/* 加盟优势 */}
      <section id="franchise-advantages" className="section bg-oat/50">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={t(franchise.eyebrow)}
              title={t(franchise.title)}
              desc={t(franchise.subtitle)}
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {franchise.advantages.map((advantage, index) => (
              <Reveal key={advantage.title.en} delay={(index % 4) * 80}>
                <div className="h-full rounded-3xl border border-forest-900/10 bg-white p-7 shadow-soft">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-800/10 text-forest-700">
                    <Icon name={advantage.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-serif text-base leading-snug text-forest-900">{t(advantage.title)}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/65">{t(advantage.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 合作模式 */}
      <section className="section bg-cream">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={t(franchise.eyebrow)}
              title={t(content.home.categories.title)}
              desc={t(franchise.subtitle)}
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {franchise.models.map((model, index) => (
              <Reveal key={model.name.en} delay={index * 90}>
                <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-forest-900/10 bg-white shadow-soft">
                  <SmartImage
                    src={model.image}
                    alt={t(model.alt)}
                    ratio="4 / 3"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="w-full"
                  />
                  <div className="p-6">
                    <h3 className="font-serif text-lg text-forest-900">{t(model.name)}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink/65">{t(model.desc)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 加盟流程 */}
      <section className="section bg-forest-900 text-cream">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={t(franchise.eyebrow)}
              title={t(franchise.title)}
              desc={t(franchise.subtitle)}
              tone="light"
            />
          </Reveal>

          <ol className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {franchise.steps.map((step, index) => (
              <Reveal key={step.title.en} delay={(index % 4) * 80}>
                <li className="border-t border-cream/15 pt-6">
                  <span className="font-serif text-3xl text-goldSoft">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-serif text-base leading-snug text-cream">{t(step.title)}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-cream/65">{t(step.desc)}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 联系方式（不收集信息） */}
      <section id="franchise-contact" className="section bg-cream">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">{t(franchise.contact.eyebrow)}</p>
            <h2 className="mt-4 display-2 text-forest-900">{t(franchise.contact.title)}</h2>
            <p className="mt-5 lede">{t(franchise.contact.desc)}</p>

            <div className="mt-10 rounded-3xl border border-forest-900/10 bg-oat/40 p-7">
              <p className="font-serif text-lg text-forest-900">{content.brand.nameEn}</p>
              <p className="mt-1 text-sm text-caramelDark">{content.brand.nameZh}</p>
              <p className="mt-4 flex items-center gap-2 text-sm text-ink/70">
                <Icon name="map" className="h-4 w-4 text-caramelDark" />
                {t(content.footer.country)}
              </p>
              <p className="mt-5 text-xs italic leading-relaxed text-ink/50">
                {t(franchise.contact.note)}
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-4xl border border-forest-900/10 bg-white p-7 shadow-soft sm:p-10">
              <h3 className="font-serif text-2xl text-forest-900">{t(contact.sectionTitle)}</h3>
              <p className="mt-2 text-sm text-ink/60">{t(contact.sectionDesc)}</p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {channelCards.map((item) => {
                  const isEmpty = !item.value
                  return (
                    <div
                      key={item.key}
                      className="flex flex-col rounded-2xl border border-forest-900/10 bg-cream/40 p-5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-800/10 text-forest-700">
                          <Icon name={item.icon} className="h-4 w-4" />
                        </span>
                        <p className="text-[11px] uppercase tracking-[0.14em] text-ink/45">{item.label}</p>
                      </div>
                      <p className={`mt-3 break-words text-sm ${isEmpty ? 'italic text-ink/35' : 'text-forest-900'}`}>
                        {isEmpty ? item.placeholder : item.value}
                      </p>
                      <div className="mt-4">
                        {item.kind === 'link' ? (
                          isEmpty ? (
                            <span aria-disabled="true" className="btn btn-outline w-full justify-center cursor-not-allowed opacity-50">
                              {item.action}
                            </span>
                          ) : (
                            <ExternalButton href={item.href!} variant="primary" className="w-full justify-center">
                              {item.action}
                            </ExternalButton>
                          )
                        ) : (
                          <button
                            type="button"
                            onClick={() => copy(item.key, item.value)}
                            disabled={isEmpty}
                            className={`btn w-full justify-center ${isEmpty ? 'btn-outline cursor-not-allowed opacity-50' : 'btn-gold'}`}
                          >
                            <Icon
                              name={copiedKey === item.key ? 'check' : 'chat'}
                              className="h-4 w-4"
                              strokeWidth={2}
                            />
                            {copiedKey === item.key ? t(actions.copied) : t(actions.copy)}
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              <p className="mt-7 text-center">
                <LinkButton to="/contact" variant="outline">
                  {t(contact.eyebrow)} →
                </LinkButton>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
