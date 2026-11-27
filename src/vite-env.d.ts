/// <reference types="vite/client" />

/**
 * 环境变量类型声明。
 * 所有以 VITE_ 开头的变量才会被注入到前端代码中。
 */
interface ImportMetaEnv {
  readonly VITE_SANITY_PROJECT_ID?: string
  readonly VITE_SANITY_DATASET?: string
  readonly VITE_SANITY_API_VERSION?: string
  readonly VITE_SANITY_READ_TOKEN?: string
  readonly VITE_SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
