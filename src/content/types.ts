/**
 * OAK & CRUMB · 内容模型
 * -----------------------------------------------------------------------------
 * 所有页面都只消费这里定义的类型，页面组件内不写死任何文案与图片地址。
 * 数据来源优先级：Sanity CMS（若已配置）> src/content/site.ts（本地默认内容）。
 */

/** 站点语言 */
export type Locale = 'en' | 'zh'

/** 双语文案：所有可翻译字符串统一使用该结构 */
export interface L {
  en: string
  zh: string
}

/**
 * 图标名称（映射到 src/components/Icon.tsx 中的内联 SVG）
 * 同时作为白名单，用于校验来自 CMS 的图标字段，避免出现空白图标。
 */
export const ICON_NAMES = [
  'wheat',
  'leaf',
  'flame',
  'coffee',
  'cocoa',
  'croissant',
  'heart',
  'truck',
  'sparkle',
  'box',
  'clock',
  'users',
  'shield',
  'map',
  'phone',
  'mail',
  'chat',
  'check',
  'wechat',
  'qq',
] as const

export type IconName = (typeof ICON_NAMES)[number]

/** 产品分类 */
export type ProductCategory = 'bakery' | 'coffee' | 'chocolate'

export interface Product {
  id: string
  category: ProductCategory
  name: L
  tagline: L
  desc: L
  features: L[]
  /** 图片地址（可直接替换为自有商业摄影，建议 WebP） */
  image: string
  alt: L
}

/** 概念门店（当前品牌尚无实际门店，统一标注为概念展示） */
export interface ConceptLocation {
  id: string
  name: L
  city: L
  storeType: L
  image: string
  alt: L
  address: L
  phone: L
  hours: L
  highlights: L[]
}

/** 门店场景图（外立面 / 内装 / 陈列 / 咖啡区 / 顾客场景） */
export interface SceneImage {
  image: string
  alt: L
}

export interface NavItem {
  id: string
  path: string
  label: L
}

export interface Highlight {
  icon: IconName
  title: L
  desc: L
}

/** 产品页（BAKERY / COFFEE / CHOCOLATE）共用的内容结构 */
export interface ProductPageContent {
  eyebrow: L
  title: L
  intro: L
  highlights: Highlight[]
  /** 该分类的专属展示区，例如 FRESHLY BAKED DAILY、品牌专属咖啡豆、精品巧克力礼盒 */
  feature: {
    eyebrow: L
    title: L
    desc: L
    image: string
    alt: L
    points: L[]
  }
  /** 风味 / 系列展示区（咖啡的风味方向、巧克力的可可风味） */
  series: {
    title: L
    desc: L
    items: { name: L; desc: L }[]
  }
}

export interface HomeContent {
  heroBadge: L
  heroSubtitle: L
  heroImage: string
  heroAlt: L
  philosophy: {
    eyebrow: L
    title: L
    body: L
    image: string
    alt: L
    pillars: { icon: IconName; title: L; desc: L }[]
  }
  categories: {
    eyebrow: L
    title: L
    desc: L
    items: { icon: IconName; name: L; desc: L; path: string; image: string; alt: L }[]
  }
  showcaseTitle: L
  showcaseDesc: L
  quality: {
    eyebrow: L
    title: L
    desc: L
    items: Highlight[]
  }
  lifestyle: {
    eyebrow: L
    title: L
    desc: L
    images: SceneImage[]
  }
  franchiseTeaser: {
    eyebrow: L
    title: L
    desc: L
    points: L[]
    cta: L
  }
}

export interface StoryContent {
  eyebrow: L
  title: L
  intro: L
  heroImage: string
  heroAlt: L
  sections: { title: L; body: L; image: string; alt: L }[]
  values: { icon: IconName; title: L; desc: L }[]
  vision: { title: L; body: L; image: string; alt: L }
}

export interface LocationsContent {
  eyebrow: L
  title: L
  intro: L
  disclaimer: L
  conceptBadge: L
  scenes: SceneImage[]
  concepts: ConceptLocation[]
}

export interface FranchiseContent {
  eyebrow: L
  title: L
  subtitle: L
  intro: L
  heroImage: string
  heroAlt: L
  advantages: Highlight[]
  steps: { title: L; desc: L }[]
  models: { name: L; desc: L; image: string; alt: L }[]
  /** 加盟联系方式区域（不收集用户信息，仅展示品牌方联系方式） */
  contact: {
    eyebrow: L
    title: L
    desc: L
    note: L
  }
}

/**
 * 联系方式（统一管理，空字符串代表「待填写」，页面会显示占位符并禁用对应按钮）。
 * 上线前请在 src/content/site.ts 中替换为真实信息。
 */
export interface ContactChannels {
  email: string
  phone: string
  wechat: string
  qq: string
}

export interface ContactContent {
  eyebrow: L
  title: L
  intro: L
  image: string
  alt: L
  /** 联系方式：留空字符串即显示占位符，不显示虚构号码 */
  channels: ContactChannels
  /** 联系方式标签（中英） */
  labels: {
    email: L
    phone: L
    wechat: L
    qq: L
  }
  /** 占位符文案（当对应渠道为空时显示） */
  placeholders: {
    email: L
    phone: L
    wechat: L
    qq: L
  }
  /** 按钮文案 */
  actions: {
    email: L
    phone: L
    copy: L
    copied: L
  }
  socials: { label: string; href: string; icon: IconName }[]
  sectionTitle: L
  sectionDesc: L
}

/** 界面通用文案（按钮、提示等） */
export interface UiStrings {
  langName: L
  langSwitchAria: L
  menuAria: L
  closeAria: L
  exploreProducts: L
  franchiseWithUs: L
  learnMore: L
  viewDetails: L
  backToTop: L
  breadcrumbHome: L
  conceptNote: L
  scrollHint: L
}

export interface FooterContent {
  aboutTitle: L
  linksTitle: L
  contactTitle: L
  country: L
  rights: L
  disclaimer: L
}

export interface SiteContent {
  brand: {
    nameEn: string
    nameZh: string
    slogan: L
    positioning: L
    logo: string
    /** true 表示 logo 文件本身已含品牌文字，页面不再重复渲染文字 */
    logoIsLockup: boolean
  }
  nav: NavItem[]
  ui: UiStrings
  home: HomeContent
  story: StoryContent
  productPages: Record<ProductCategory, ProductPageContent>
  products: Product[]
  locations: LocationsContent
  franchise: FranchiseContent
  contact: ContactContent
  footer: FooterContent
}
