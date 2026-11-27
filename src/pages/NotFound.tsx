import { useContent } from '../context/ContentContext'
import { useLocale } from '../context/LocaleContext'
import Seo from '../components/Seo'
import Icon from '../components/Icon'
import { LinkButton } from '../components/Button'
import { siteContent } from '../content/site'

/**
 * 404 页面：未匹配到路由时展示，并提供返回首页 / 主要栏目的入口。
 */
export default function NotFound() {
  const { content } = useContent()
  const { t, isZh } = useLocale()
  const nav = content.nav.length ? content.nav : siteContent.nav
  const featured = nav.filter((item) => item.path !== '/').slice(0, 4)

  return (
    <>
      <Seo
        title={`${isZh ? '页面未找到' : 'Page not found'} · ${content.brand.nameEn} ${content.brand.nameZh}`}
        description={t(content.brand.positioning)}
      />

      <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden bg-forest-900">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-forest-800 via-forest-900 to-forest-900"
        />
        <div className="container-x relative py-32 text-center">
          <p className="eyebrow-light">404</p>
          <h1 className="mx-auto mt-5 max-w-3xl display-1 text-cream">
            {isZh ? '这一页暂时不在菜单上' : 'This page is not on the menu'}
          </h1>
          <p className="mx-auto mt-6 max-w-xl lede-light">
            {isZh
              ? '您访问的页面可能已被移动或不存在。不妨回到首页，或从下方入口继续浏览橡木街的烘焙、咖啡与巧克力。'
              : 'The page you are looking for may have moved or no longer exists. Head back home, or continue exploring our bakery, coffee and chocolate.'}
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <LinkButton to="/" variant="lightSolid">
              {t(content.ui.breadcrumbHome)}
            </LinkButton>
            <LinkButton to="/contact" variant="light">
              {t(content.contact.eyebrow)}
            </LinkButton>
          </div>

          <div className="mx-auto mt-14 grid max-w-3xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item) => (
              <LinkButton key={item.id} to={item.path} variant="light" className="w-full justify-center">
                {t(item.label)}
              </LinkButton>
            ))}
          </div>

          <p className="mt-12 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cream/50">
            <Icon name="leaf" className="h-4 w-4" />
            {content.brand.nameEn} · {content.brand.nameZh}
          </p>
        </div>
      </section>
    </>
  )
}
