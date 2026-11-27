/**
 * 图片工具
 * -----------------------------------------------------------------------------
 * 全站图片都通过这里生成地址，方便统一切换 CDN、尺寸策略或替换为自有素材。
 * Unsplash 支持通过 URL 参数直接输出 WebP（fm=webp）与目标宽度（w=）。
 */

/** 生成一张 Unsplash 图片地址（默认输出 WebP） */
export const unsplash = (id: string, w: number, q = 72): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fm=webp&fit=crop&w=${w}&q=${q}`

/** 判断是否为 Unsplash 图片（只有它支持按宽度参数生成响应式 srcset） */
export const isUnsplash = (url: string): boolean => url.includes('images.unsplash.com/')

/** 把地址中的 w= 参数替换为目标宽度，用于生成 srcset */
export const atWidth = (url: string, w: number): string =>
  /([?&])w=\d+/.test(url) ? url.replace(/([?&])w=\d+/, `$1w=${w}`) : url
