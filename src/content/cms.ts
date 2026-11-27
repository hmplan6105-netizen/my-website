/**
 * 内容合并层
 * -----------------------------------------------------------------------------
 * 数据来源优先级：Sanity CMS（若已配置且有内容）> src/content/site.ts（本地默认内容）。
 * CMS 返回的是「部分内容」，这里做深度合并：只要 CMS 里改了某个字段，就覆盖本地默认值；
 * 未在 CMS 中维护的字段继续沿用本地默认内容，避免出现空白页面。
 */

import { siteContent } from './site'
import type { SiteContent } from './types'
import { fetchSiteContent } from '../lib/sanity'

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** 深度合并：数组按整体覆盖（便于在 CMS 中直接增删产品/门店） */
export function mergeContent<T>(base: T, override: unknown): T {
  if (override === undefined || override === null) return base
  if (Array.isArray(override)) return override as unknown as T

  if (isPlainObject(base) && isPlainObject(override)) {
    const result: Record<string, unknown> = { ...base }
    for (const key of Object.keys(override)) {
      result[key] = mergeContent((base as Record<string, unknown>)[key], override[key])
    }
    return result as T
  }

  return override as T
}

export interface ResolvedContent {
  content: SiteContent
  source: 'cms' | 'local'
}

/** 解析最终内容：失败时安静降级到本地默认内容 */
export async function resolveContent(): Promise<ResolvedContent> {
  try {
    const remote = await fetchSiteContent()
    if (remote) {
      return { content: mergeContent(siteContent, remote), source: 'cms' }
    }
  } catch (error) {
    console.warn('[OAK & CRUMB] Sanity 内容获取失败，已回退到本地默认内容。', error)
  }
  return { content: siteContent, source: 'local' }
}
