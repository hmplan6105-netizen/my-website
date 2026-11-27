import { useEffect, useState } from 'react'
import { useLocale } from '../context/LocaleContext'
import { useContent } from '../context/ContentContext'

/**
 * 回到顶部按钮：滚动一段距离后出现。
 */
export function BackToTop() {
  const { t } = useLocale()
  const { content } = useContent()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      aria-label={t(content.ui.backToTop)}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-6 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-forest-800 text-cream shadow-lift transition-all duration-500 ease-soft hover:bg-forest-700 sm:bottom-8 sm:right-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  )
}

export default BackToTop
