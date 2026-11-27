import { useState } from 'react'
import { atWidth, isUnsplash } from '../lib/images'

/**
 * 统一图片组件：
 * - 自动为 Unsplash 图片生成 WebP + 响应式 srcset，加快加载
 * - 加载失败时显示品牌色渐变兜底，避免出现破图
 * - 图片地址全部来自内容层，替换只需改 src/content/site.ts（或 CMS）
 */

const WIDTHS = [480, 768, 1024, 1440, 1920]

interface SmartImageProps {
  src: string
  alt: string
  /** 作用于外层容器（用于控制尺寸 / 圆角 / 比例） */
  className?: string
  /** 作用于 img 本身 */
  imgClassName?: string
  /** 例如 '4 / 3'，不传则由 className 控制高度 */
  ratio?: string
  sizes?: string
  loading?: 'lazy' | 'eager'
}

export function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  ratio,
  sizes = '100vw',
  loading = 'lazy',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false)

  const unsplashSource = isUnsplash(src)
  const srcSet = unsplashSource
    ? WIDTHS.map((width) => `${atWidth(src, width)} ${width}w`).join(', ')
    : undefined
  const fallbackSrc = unsplashSource ? atWidth(src, 1024) : src

  return (
    <span
      className={`relative block overflow-hidden bg-oat ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {failed ? (
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-forest-800 via-forest-700 to-caramelDark"
        >
          <svg viewBox="0 0 24 24" className="h-10 w-10 text-cream/40" fill="none" stroke="currentColor" strokeWidth={1.2}>
            <path d="M20 4C10.2 4.4 4.5 9.6 4.5 17.6c0 1 .2 1.8.5 2.4C14 20 20 13.6 20 4Z" />
            <path d="M8.8 19.8c1.5-4.4 4.3-7.5 8.1-9.4" />
          </svg>
        </span>
      ) : (
        <img
          src={fallbackSrc}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </span>
  )
}

export default SmartImage
