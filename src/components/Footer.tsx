import { Link } from 'react-router-dom'
import { useContent } from '../context/ContentContext'
import { useLocale } from '../context/LocaleContext'
import Icon from './Icon'

/**
 * 页脚：品牌信息 + 网站导航 + 联系方式 + 版权与免责说明。
 */
export function Footer() {
  const { content } = useContent()
  const { t } = useLocale()
  const year = new Date().getFullYear()

  const exploreLinks = content.nav.filter((item) => item.path !== '/')
  const { channels, labels, placeholders } = content.contact
  const footerChannels = [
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
    <footer className="relative bg-forest-900 text-cream">
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* 品牌 */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={content.brand.logo}
                alt={content.brand.nameEn}
                className={
                  content.brand.logoIsLockup ? 'h-14 w-auto' : 'h-11 w-11'
                }
              />
              {!content.brand.logoIsLockup ? (
                <span className="leading-none">
                  <span className="block font-serif text-lg tracking-[0.2em]">{content.brand.nameEn}</span>
                  <span className="mt-1.5 block text-[10px] tracking-[0.34em] text-cream/55">
                    {content.brand.nameZh}
                  </span>
                </span>
              ) : null}
            </div>

            <p className="mt-6 font-serif text-xl text-goldSoft">{content.brand.slogan.en}</p>
            <p className="mt-2 text-sm text-cream/65">{t(content.brand.slogan)}</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/60">{t(content.brand.positioning)}</p>

            <div className="mt-7 flex items-center gap-3">
              {content.contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream/70 transition-colors duration-300 ease-soft hover:border-goldSoft hover:text-goldSoft"
                >
                  <Icon name={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* 导航 */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow-light">{t(content.footer.linksTitle)}</h3>
            <ul className="mt-6 space-y-3">
              {exploreLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    className="text-sm text-cream/70 transition-colors duration-300 ease-soft hover:text-cream"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 联系方式 */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow-light">{t(content.footer.contactTitle)}</h3>
            <ul className="mt-6 space-y-4">
              {footerChannels.map((channel) => {
                const isEmpty = !channel.value
                return (
                  <li key={channel.key} className="flex items-start gap-3">
                    <Icon name={channel.icon} className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>
                      <span className="block text-[11px] uppercase tracking-[0.14em] text-cream/45">
                        {channel.label}
                      </span>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          className="link-underline mt-0.5 block text-sm text-cream/80 hover:text-cream"
                        >
                          {channel.value}
                        </a>
                      ) : (
                        <span
                          className={`mt-0.5 block text-sm ${isEmpty ? 'italic text-cream/35' : 'text-cream/80'}`}
                        >
                          {isEmpty ? channel.placeholder : channel.value}
                        </span>
                      )}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* 品牌所在国家 */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow-light">{t(content.footer.aboutTitle)}</h3>
            <p className="mt-6 flex items-center gap-2 text-sm text-cream/70">
              <Icon name="map" className="h-4 w-4 text-gold" />
              {t(content.footer.country)}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-cream/45">{t(content.footer.disclaimer)}</p>
            <Link to="/contact" className="btn btn-light mt-7">
              {t(content.contact.eyebrow)}
            </Link>
          </div>
        </div>

        <div className="mt-14 hairline-light" />

        <div className="mt-7 flex flex-col items-start justify-between gap-4 text-xs text-cream/45 sm:flex-row sm:items-center">
          <p>
            © {year} {content.brand.nameEn} · {content.brand.nameZh}. {t(content.footer.rights)}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
