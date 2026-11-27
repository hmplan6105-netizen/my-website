/**
 * Sanity CMS 读取层（零额外依赖，直接调用 Sanity HTTP API）
 * -----------------------------------------------------------------------------
 * 未配置环境变量时，isSanityConfigured 为 false，站点自动使用本地默认内容
 * （src/content/site.ts），因此 CMS 尚未接入时网站依然可以完整运行。
 *
 * 配置方式见 README「后台内容管理」章节。
 */

import type { SiteContent } from '../content/types'

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
const dataset = import.meta.env.VITE_SANITY_DATASET
const apiVersion = import.meta.env.VITE_SANITY_API_VERSION || '2024-01-01'
const readToken = import.meta.env.VITE_SANITY_READ_TOKEN

/** 是否已完成 Sanity 配置 */
export const isSanityConfigured = Boolean(projectId && dataset)

/**
 * 拉取 CMS 中的站点内容文档（约定文档 _id 为 siteContent）。
 * 返回 null 表示 CMS 已配置但文档不存在，调用方继续使用本地默认内容兜底。
 */
export async function fetchSiteContent(): Promise<Partial<SiteContent> | null> {
  if (!isSanityConfigured) return null

  const query = encodeURIComponent('*[_id == "siteContent"][0]')
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${query}`

  const response = await fetch(url, {
    headers: readToken ? { Authorization: `Bearer ${readToken}` } : undefined,
  })

  if (!response.ok) {
    throw new Error(`Sanity request failed with status ${response.status}`)
  }

  const payload = (await response.json()) as { result?: Partial<SiteContent> | null }
  return payload.result ?? null
}
