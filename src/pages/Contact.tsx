import { useState } from 'react'
import { useContent } from '../context/ContentContext'
import { useLocale } from '../context/LocaleContext'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Icon from '../components/Icon'
import Seo from '../components/Seo'
import { ExternalButton, LinkButton } from '../components/Button'

/**
 * 联系我们 CONTACT
 * 仅展示品牌方自己的联系方式，不收集任何用户信息。
 * 邮箱 / 电话 / 微信 / QQ 留空时显示占位符，不显示虚构号码。
 */
export default function Contact() {
  const { content } = useContent()
  const { t } = useLocale()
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

  const cardData = [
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
        title={`${t(contact.eyebrow)} · ${content.brand.nameEn} ${content.brand.nameZh}`}
        description={t(contact.intro)}
      />

      <PageHero
        eyebrow={t(contact.eyebrow)}
        title={t(contact.title)}
        intro={t(contact.intro)}
        image={contact.image}
        alt={t(contact.alt)}
      >
        <LinkButton to="/franchise" variant="lightSolid">
          {t(content.ui.franchiseWithUs)}
        </LinkButton>
      </PageHero>

      {/* 联系方式 */}
      <section className="section bg-cream">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow={t(contact.eyebrow)}
              title={t(contact.sectionTitle)}
              desc={t(contact.sectionDesc)}
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cardData.map((item, index) => {
              const isEmpty = !item.value
              return (
                <Reveal key={item.key} delay={(index % 4) * 80}>
                  <div className="flex h-full flex-col rounded-3xl border border-forest-900/10 bg-white p-7 shadow-soft">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-800/10 text-forest-700">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <p className="mt-5 text-[11px] uppercase tracking-[0.14em] text-ink/45">
                      {item.label}
                    </p>
                    <p
                      className={`mt-2 break-all ${
                        isEmpty
                          ? 'text-sm italic text-ink/35'
                          : 'text-xl font-semibold tracking-tight text-forest-900'
                      }`}
                    >
                      {isEmpty ? item.placeholder : item.value}
                    </p>

                    <div className="mt-auto pt-6">
                      {item.kind === 'link' ? (
                        isEmpty ? (
                          <span
                            aria-disabled="true"
                            className="btn btn-outline cursor-not-allowed opacity-50"
                          >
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
                </Reveal>
              )
            })}
          </div>

          {/* 品牌信息 + 社交媒体 */}
          <Reveal className="mt-14">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5 rounded-3xl border border-forest-900/10 bg-oat/40 p-8">
                <p className="font-serif text-2xl text-forest-900">{content.brand.nameEn}</p>
                <p className="mt-1 text-base text-caramelDark">{content.brand.nameZh}</p>
                <p className="mt-5 text-sm leading-relaxed text-ink/70">{t(content.brand.positioning)}</p>
                <p className="mt-6 flex items-center gap-2 text-sm text-ink/70">
                  <Icon name="map" className="h-4 w-4 text-caramelDark" />
                  {t(content.footer.country)}
                </p>
                <p className="mt-2 text-xs italic text-ink/45">
                  {t(contact.sectionDesc)}
                </p>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center rounded-3xl border border-forest-900/10 bg-white p-8">
                <p className="eyebrow">{t(content.footer.linksTitle)}</p>
                <h3 className="mt-3 font-serif text-2xl text-forest-900">
                  {content.brand.nameEn} · {content.brand.nameZh}
                </h3>
                <div className="mt-6 flex flex-wrap gap-3">
                  {contact.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="flex items-center gap-2 rounded-full border border-forest-900/15 px-5 py-2.5 text-xs text-ink/70 transition-colors duration-300 ease-soft hover:border-forest-900/40 hover:text-forest-900"
                    >
                      <Icon name={social.icon} className="h-4 w-4" />
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}