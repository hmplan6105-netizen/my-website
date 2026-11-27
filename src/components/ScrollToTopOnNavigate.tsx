import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * 路由切换时回到页面顶部（保留浏览器前进/后退的滚动位置）。
 */
export function ScrollToTopOnNavigate() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

export default ScrollToTopOnNavigate
