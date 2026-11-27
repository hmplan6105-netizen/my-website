import { useEffect } from 'react'

/**
 * 轻量 SEO 组件：在不引入额外依赖的前提下，更新页面标题与描述。
 * 首页的静态 title/description 已写在 index.html 中，这里负责子路由。
 */
interface SeoProps {
  title: string
  description?: string
}

export function Seo({ title, description }: SeoProps) {
  useEffect(() => {
    document.title = title

    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }

    let ogTitle = document.querySelector('meta[property="og:title"]')
    if (!ogTitle) {
      ogTitle = document.createElement('meta')
      ogTitle.setAttribute('property', 'og:title')
      document.head.appendChild(ogTitle)
    }
    ogTitle.setAttribute('content', title)
  }, [title, description])

  return null
}

export default Seo
