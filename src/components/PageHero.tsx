import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useLocale } from '../context/LocaleContext'
import { useContent } from '../context/ContentContext'
import SmartImage from './SmartImage'

/**
 * 子页面通用首屏：大幅图片 + 品牌色蒙层 + 眉题 / 主标题 / 说明 + 面包屑。
 */
interface PageHeroProps {
  eyebrow: string
  title: string
  intro?: string
  image: string
  alt: string
  /** 右上角标签，例如「品牌概念展示」 */
  badge?: string
  children?: ReactNode
}

export function PageHero({ eyebrow, title, intro, image, alt, badge, children }: PageHeroProps) {
  const { t } = useLocale()
  const { content } = useContent()

  return (
    <section className="relative isolate overflow-hidden bg-forest-900">
      <SmartImage
        src={image}
        alt={alt}
        loading="eager"
        className="absolute inset-0 h-full w-full"
        imgClassName="opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-forest-900/75 via-forest-900/60 to-forest-900/90"
      />

      <div className="container-x relative flex min-h-[62vh] flex-col justify-end pb-16 pt-32 sm:pb-20 sm:pt-40">
        <nav aria-label="breadcrumb" className="mb-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-cream/60">
          <Link to="/" className="link-underline hover:text-cream">
            {t(content.ui.breadcrumbHome)}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-goldSoft">{eyebrow}</span>
        </nav>

        {badge ? <span className="badge-light mb-5 w-fit">{badge}</span> : null}

        <p className="eyebrow-light">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl display-1 text-cream text-shadow-soft">{title}</h1>
        {intro ? <p className="mt-6 max-w-2xl lede-light">{intro}</p> : null}
        {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
      </div>
    </section>
  )
}

export default PageHero
