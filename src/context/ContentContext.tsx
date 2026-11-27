import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { resolveContent } from '../content/cms'
import { siteContent } from '../content/site'
import type { SiteContent } from '../content/types'

/**
 * 内容上下文：页面组件统一从这里读取内容，不写死任何文案与图片。
 * 数据来源：Sanity CMS（若已配置）覆盖合并本地默认内容（src/content/site.ts）。
 */

interface ContentContextValue {
  content: SiteContent
  /** 当前内容来源，便于后台/调试显示 */
  source: 'cms' | 'local'
  loading: boolean
}

const ContentContext = createContext<ContentContextValue>({
  content: siteContent,
  source: 'local',
  loading: false,
})

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(siteContent)
  const [source, setSource] = useState<'cms' | 'local'>('local')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    resolveContent()
      .then((resolved) => {
        if (!active) return
        setContent(resolved.content)
        setSource(resolved.source)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const value = useMemo<ContentContextValue>(
    () => ({ content, source, loading }),
    [content, source, loading],
  )

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent(): ContentContextValue {
  return useContext(ContentContext)
}
