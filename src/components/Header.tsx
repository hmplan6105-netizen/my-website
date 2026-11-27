import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useContent } from '../context/ContentContext'
import { useLocale } from '../context/LocaleContext'

/**
 * 顶部导航：吸顶、滚动后由透明切换为奶油白毛玻璃；移动端抽屉式菜单；中英切换。
 * 菜单项与品牌信息全部来自内容层，可直接增删改。
 */
export function Header() {
  const { content } = useContent()
  const { t, locale, toggleLocale } = useLocale()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  /** true = 深色首屏模式：透明背景 + 浅色文字 */
  const onHero = menuOpen || !scrolled

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ease-soft ${
        onHero ? 'bg-transparent py-4' : 'border-b border-forest-900/10 bg-cream/90 py-2 backdrop-blur-md'
      }`}
    >
      <div className="container-x flex items-center justify-between gap-6">
        {/* 品牌标识 */}
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label={`${content.brand.nameEn} ${content.brand.nameZh}`}
        >
          <span
            className={`inline-flex items-center rounded-lg px-2 py-1 transition-colors duration-500 ${
              content.brand.logoIsLockup && onHero ? 'bg-cream/95 shadow-soft' : 'bg-transparent'
            }`}
          >
            <img
              src={content.brand.logo}
              alt={content.brand.nameEn}
              className={
                content.brand.logoIsLockup
                  ? 'h-8 w-auto sm:h-9'
                  : 'h-9 w-9 shrink-0 sm:h-10 sm:w-10'
              }
            />
          </span>
          {!content.brand.logoIsLockup ? (
            <span className="leading-none">
              <span
                className={`block font-serif text-[15px] tracking-[0.2em] transition-colors duration-500 sm:text-base ${
                  onHero ? 'text-cream' : 'text-forest-900'
                }`}
              >
                {content.brand.nameEn}
              </span>
              <span
                className={`mt-1 block text-[10px] tracking-[0.34em] transition-colors duration-500 ${
                  onHero ? 'text-cream/65' : 'text-ink/50'
                }`}
              >
                {content.brand.nameZh}
              </span>
            </span>
          ) : null}
        </Link>

        {/* 桌面端导航 */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {content.nav.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `link-underline text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-500 ${
                  onHero
                    ? isActive
                      ? 'text-goldSoft'
                      : 'text-cream/85 hover:text-cream'
                    : isActive
                      ? 'text-caramelDark'
                      : 'text-ink/70 hover:text-forest-900'
                }`
              }
            >
              {t(item.label)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* 语言切换 */}
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t(content.ui.langSwitchAria)}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors duration-500 ${
              onHero
                ? 'border-cream/30 text-cream/80 hover:border-cream/70 hover:text-cream'
                : 'border-forest-900/15 text-ink/60 hover:border-forest-900/40 hover:text-forest-900'
            }`}
          >
            <span className={locale === 'en' ? 'opacity-100' : 'opacity-45'}>EN</span>
            <span aria-hidden="true" className="opacity-30">
              /
            </span>
            <span className={locale === 'zh' ? 'opacity-100' : 'opacity-45'}>中文</span>
          </button>

          {/* 桌面端加盟入口 */}
          <Link
            to="/franchise"
            className={`hidden rounded-full px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-all duration-500 lg:inline-flex ${
              onHero
                ? 'bg-cream text-forest-900 hover:bg-white'
                : 'bg-forest-800 text-cream hover:bg-forest-700'
            }`}
          >
            {t(content.ui.franchiseWithUs)}
          </Link>

          {/* 移动端菜单按钮 */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t(content.ui.closeAria) : t(content.ui.menuAria)}
            aria-expanded={menuOpen}
            className={`flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border transition-colors duration-500 lg:hidden ${
              onHero ? 'border-cream/30 text-cream' : 'border-forest-900/15 text-forest-900'
            }`}
          >
            <span
              className={`block h-[1.5px] w-4 bg-current transition-transform duration-300 ease-soft ${
                menuOpen ? 'translate-y-[3.2px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[1.5px] w-4 bg-current transition-transform duration-300 ease-soft ${
                menuOpen ? '-translate-y-[3.2px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* 移动端抽屉 */}
      <div
        className={`fixed inset-0 top-0 z-[-1] bg-forest-900 transition-opacity duration-500 lg:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex h-full flex-col justify-between overflow-y-auto px-7 pb-10 pt-28">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {content.nav.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `border-b border-cream/10 py-4 font-serif text-2xl transition-colors ${
                    isActive ? 'text-goldSoft' : 'text-cream/90'
                  }`
                }
              >
                {t(item.label)}
              </NavLink>
            ))}
          </nav>

          <div className="mt-10">
            <p className="text-[11px] uppercase tracking-label text-goldSoft">{content.brand.slogan.en}</p>
            <p className="mt-2 text-sm text-cream/70">{t(content.brand.slogan)}</p>
            <Link to="/franchise" className="btn btn-light-solid mt-6 w-full">
              {t(content.ui.franchiseWithUs)}
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
