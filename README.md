# OAK & CRUMB 橡木街 · 品牌官方网站

> 源自爱尔兰的精品烘焙 · 精品咖啡 · 手工巧克力品牌官网
> **Leisure Moments, Every Day. / 每天，都有一刻休闲时光。**

一个内容与页面完全分离的国际化品牌展示官网。使用 React + TypeScript + Vite + Tailwind CSS 构建，
内置中英文切换、产品展示系统、加盟招商页与品牌联系方式，并预留 **Sanity CMS** 接入能力
（未配置时自动使用本地默认内容，网站照常运行）。

> **重要说明**：本网站**不设置任何加盟申请表单、不收集任何用户个人信息、不建立数据库、不开发管理后台**。
> 网站仅展示品牌信息与品牌方自己的联系方式，由有意向的投资者主动联系品牌方。

---

## 目录

1. [技术栈](#一技术栈)
2. [目录结构](#二目录结构)
3. [本地启动方法](#三本地启动方法)
4. [站点路由](#四站点路由)
5. [内容修改方法（重点）](#五内容修改方法重点)
6. [联系方式配置（邮箱 / 电话 / 微信 / QQ）](#六联系方式配置邮箱--电话--微信--qq)
7. [接入 Sanity CMS（可选，非技术人员在线编辑）](#七接入-sanity-cms可选非技术人员在线编辑)
8. [图片与 Logo 替换](#八图片与-logo-替换)
9. [中英文切换](#九中英文切换)
10. [SEO 说明](#十seo-说明)
11. [上线部署说明](#十一上线部署说明)
12. [已知限制与上线前检查清单](#十二已知限制与上线前检查清单)

---

## 一、技术栈

| 类别 | 选型 |
| --- | --- |
| 框架 | React 18 + TypeScript 5 |
| 构建 | Vite 5 |
| 样式 | Tailwind CSS 3（自定义品牌色板 / 字体 / 圆角 / 阴影） |
| 路由 | React Router v6 |
| 内容 | 本地默认内容 `src/content/site.ts` ＋ 可选 Sanity CMS（零额外依赖，走 HTTP API） |
| 数据存储 | 无（不收集任何用户信息） |

---

## 二、目录结构

```
temp_20261126_01/
├─ index.html                 # Vite 入口（含 SEO / OG / hreflang / JSON-LD）
├─ package.json               # 脚本与依赖
├─ vite.config.ts             # 构建配置（@ 别名 -> src）
├─ tailwind.config.js         # 品牌色板、字体、圆角、阴影
├─ postcss.config.js
├─ tsconfig.json
├─ .env.example               # 环境变量示例（复制为 .env 使用）
├─ public/
│  ├─ logo.svg                # ★ 品牌 Logo（用你的真实 Logo 覆盖同名文件即可）
│  ├─ favicon.svg
│  ├─ robots.txt
│  └─ _redirects              # Cloudflare Pages SPA 回退规则
└─ src/
   ├─ main.tsx                # 应用入口（Provider 装配）
   ├─ App.tsx                 # 路由与整体布局
   ├─ index.css               # Tailwind 指令 + 全站基础样式/工具类
   ├─ vite-env.d.ts
   ├─ content/                # ★ 内容层（改文案 / 换图只动这里）
   │  ├─ types.ts             #   内容模型（类型定义）
   │  ├─ site.ts              #   ★ 本地默认内容（唯一数据源）
   │  └─ cms.ts               #   Sanity 内容合并逻辑
   ├─ lib/
   │  ├─ images.ts            #   图片地址工具（Unsplash WebP / srcset）
   │  └─ sanity.ts            #   Sanity 读取层（HTTP API，可选）
   ├─ context/
   │  ├─ LocaleContext.tsx    #   中英文切换与持久化
   │  └─ ContentContext.tsx   #   内容读取与 CMS 合并
   ├─ components/            # 复用组件（导航 / 页脚 / 图片 / 卡片 / 弹层…）
   └─ pages/                 # 8 个前台页面 + 404
```

---

## 三、本地启动方法

> **前提**：本机需安装 [Node.js 18+](https://nodejs.org/)（含 npm）。
> 当前环境未检测到 Node.js，因此**未能实际执行** `npm install` 与 `npm run build` 验证；
> 请在具备 Node 18+ 的机器上按以下步骤运行。

```bash
# 1. 进入项目目录
cd temp_20261126_01

# 2. 安装依赖
npm install

# 3. 启动本地开发服务器（默认 http://localhost:5173）
npm run dev
```

其它命令：

```bash
npm run build      # 类型检查(tsc --noEmit) + 生产构建，产物在 dist/
npm run preview    # 本地预览 dist/ 构建产物
npm run typecheck  # 仅做 TypeScript 类型检查
```

可选：把 `.env.example` 复制为 `.env` 并按需填写（见第六、七章）。

```bash
copy .env.example .env      # Windows
cp .env.example .env        # macOS / Linux
```

---

## 四、站点路由

| 路径 | 页面 | 说明 |
| --- | --- | --- |
| `/` | 首页 HOME | 首屏、品牌理念、三大核心产品、面包/咖啡/巧克力展示、品质理念、生活场景、招商入口、联系方式 |
| `/our-story` | 品牌故事 OUR STORY | 品牌起源、名称含义、理念、价值观、品质追求、未来愿景 |
| `/bakery` | 精品烘焙 BAKERY | 可颂 / 丹麦酥 / 肉桂卷 / 法棍 / 恰巴塔 / 三明治 + FRESHLY BAKED DAILY 专区 |
| `/coffee` | 精品咖啡 COFFEE | 美式 / 拿铁 / 卡布奇诺 / 摩卡 / 馥芮白 + 品牌专属咖啡豆系列 |
| `/chocolate` | 精品巧克力 CHOCOLATE | 手工巧克力 / 松露 / 巧克力棒 / 热巧克力 / 精品礼盒（深巧克力色 + 金色主题） |
| `/locations` | 品牌门店 LOCATIONS | 门店场景图 + 概念门店卡（统一标注「品牌概念展示」） |
| `/franchise` | 连锁加盟 FRANCHISE | GROW WITH OAK & CRUMB、8 大优势、4 种合作模式、8 步加盟流程、品牌联系方式 |
| `/contact` | 联系我们 CONTACT | 邮箱 / 电话 / 微信 / QQ 联系方式、社交媒体 |
| `*` | 404 | 未匹配路由提示页 |

> 全站**无** `/admin` 后台、**无**表单提交、**无**用户信息收集。

---

## 五、内容修改方法（重点）

网站采用**内容与页面分离**架构：所有页面组件都不写死文案与图片，全部从内容层读取。

### 修改本地默认内容（无需任何后台，适合开发者 / 一次性修改）

直接编辑 **[src/content/site.ts](src/content/site.ts)**，可修改：

- **品牌信息** `brand`：中英文名、口号、定位、Logo 路径
- **导航菜单** `nav`：菜单项顺序、名称、链接
- **界面文案** `ui`：按钮、提示等
- **首页** `home`：首屏 Banner 文案与图片、品牌理念、三大产品、展示区、品质理念、生活场景、招商入口
- **品牌故事** `story`：起源、名称含义、理念、价值观、愿景
- **产品页** `productPages.bakery / coffee / chocolate`：区块文案、亮点、专属展示区、风味系列
- **产品列表** `products`：每一款产品的中英文名、简介、特色、图片（可任意增删）
- **门店** `locations`：概念门店信息、场景图片、地址/电话/营业时间
- **加盟** `franchise`：8 大优势、8 步流程、合作模式、联系方式文案
- **联系** `contact`：邮箱 / 电话 / 微信 / QQ 及占位符
- **页脚** `footer`

改完保存，开发模式下页面即时热更新；构建后即为最新内容。

> 字段类型定义见 [src/content/types.ts](src/content/types.ts)。

### 内容来源优先级

```
Sanity CMS（已配置且有内容）  >  src/content/site.ts（本地默认内容兜底）
```

合并逻辑见 [src/content/cms.ts](src/content/cms.ts)。

---

## 六、联系方式配置（邮箱 / 电话 / 微信 / QQ）

所有联系方式集中在 [src/content/site.ts](src/content/site.ts) 的 `contact.channels` 中：

```ts
contact: {
  // ...
  channels: {
    email: '',        // 留空显示 [待填写邮箱]，填写后启用「发送邮件」按钮
    phone: '',        // 留空显示 [待填写电话]，填写后启用「拨打电话」按钮
    wechat: '',       // 留空显示 [待填写微信]，填写后启用「复制」按钮
    qq: '',           // 留空显示 [待填写QQ]，填写后启用「复制」按钮
  },
  // ...
}
```

**规则**：

- 留空字符串（`''`）→ 页面显示对应占位符（如 `[待填写邮箱]`），按钮置灰不可点击。
- 填写真实信息 → 页面自动展示，并启用对应按钮。
  - **邮箱**：点击「发送邮件」打开邮件客户端（`mailto:`）。
  - **电话**：点击「拨打电话」调用拨号（`tel:`）。
  - **微信 / QQ**：点击「复制」将号码复制到剪贴板，按钮短暂显示「已复制」。
- 联系方式同时显示在**首页**、**联系页**、**加盟页**和**页脚**，修改一处全站同步。

---

## 七、接入 Sanity CMS（可选，非技术人员在线编辑）

配置完成后，管理员可在 Sanity 网页后台编辑内容，网站自动拉取；**未在 CMS 中维护的字段会沿用本地默认值**，不会出现空白。

### 1. 创建 Sanity 项目

1. 注册并登录 <https://www.sanity.io/>
2. 在 <https://www.sanity.io/manage> 创建项目，记下 **Project ID**，数据集（Dataset）默认 `production`。
3. 记下 **API Version**（可填 `2024-01-01`）。

### 2. 配置环境变量

复制 `.env.example` 为 `.env`，填写：

```bash
VITE_SANITY_PROJECT_ID=你的项目ID
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2024-01-01
VITE_SANITY_READ_TOKEN=        # 数据集为 public 时可留空；private 时填「只读」令牌
VITE_SITE_URL=https://www.oakandcrumb.com
```

> 本网站不收集用户信息，因此 Sanity 仅需**只读**权限，无需写入令牌。

### 3. 创建内容文档

网站读取的是一份 **`_id` 必须为 `siteContent`** 的文档，字段结构与
[src/content/types.ts](src/content/types.ts) 中的 `SiteContent` 对应。
最简单的方式：在 Sanity Studio 中新建文档，将 `_id` 设为 `siteContent`，
按 `SiteContent` 结构填入你想覆盖的字段（可以只填一部分，其余自动沿用本地默认内容），发布后刷新网站即可。

### 4. 未配置时的行为

- `VITE_SANITY_PROJECT_ID` 或 `VITE_SANITY_DATASET` 为空 → 直接使用本地默认内容，**不发起任何网络请求**。
- 已配置但请求失败 / 文档不存在 → 控制台打印警告并**自动降级**到本地默认内容。

---

## 八、图片与 Logo 替换

### 图片

- 全站图片地址统一由 [src/lib/images.ts](src/lib/images.ts) 的 `unsplash()` 生成，默认输出 **WebP**（`fm=webp`）并按设备生成 `srcset` 响应式尺寸。
- 替换为自有商业摄影：把 `site.ts` 中对应字段的 `image` 改成你的图片地址（本地图片放到 `public/` 下并用 `/xxx.webp` 引用，或使用 CDN 绝对地址）。
- 非 Unsplash 图片不会生成 `srcset`，但仍会正常显示，并带**加载失败渐变兜底**（不会出现破图）。

### Logo

- 用你的真实 Logo **覆盖 `public/logo.svg`** 同名文件即可，全站导航与页脚会自动使用。
- 当前 `public/logo.svg` 为根据上传 Logo 重构的完整组合标识（橡树叶 + 咖啡豆 + 麦穗 + 橡木街 + OAK & CRUMB + COFFEE·BAKERY·CHOCOLATE）。
- 若你的 Logo 已是含品牌文字的完整组合标识，请保持 `src/content/site.ts` 中 `brand.logoIsLockup: true`；若为纯图标，请改为 `false`，页面会在旁边显示品牌文字字标。

---

## 九、中英文切换

- 组件：`src/context/LocaleContext.tsx`，提供 `locale / setLocale / toggleLocale / t(value) / isZh`。
- 默认语言为**英文**，切换后写入 `localStorage`（键 `oakcrumb.locale`），并同步 `<html lang>`。
- 所有文案均为 `{ en, zh }` 结构，通过 `t()` 取值。
- 修改默认语言：在 `LocaleProvider` 的初始值中把 `'en'` 改为 `'zh'`。

---

## 十、SEO 说明

- `index.html` 内置：双语 `title` / `description` / `keywords`、`canonical`、`hreflang`、Open Graph、`theme-color`，以及**仅基于已知事实**的品牌 `JSON-LD`（不含虚构年份 / 荣誉 / 门店数量）。
- 子页面通过 [src/components/Seo.tsx](src/components/Seo.tsx) 动态更新标题与描述（零依赖）。
- 图片均带 `alt`；`public/robots.txt` 已就绪。
- 上线前请把 `index.html` 与 `.env` 中的域名（`https://www.oakandcrumb.com`）替换为你自己的域名。
- 可选：在 `public/` 下新增 `sitemap.xml` 并提交到搜索引擎。

---

## 十一、上线部署说明

### 方案一：Cloudflare Pages（推荐，已内置 SPA 回退）

1. 把项目推到 GitHub / GitLab 仓库。
2. Cloudflare Dashboard → **Pages** → **Create a project** → 连接该仓库。
3. 构建设置：
   - **Framework preset**：Vite
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **Node version**：18 或更高（环境变量中设 `NODE_VERSION=20`）
4. 环境变量：把 `.env` 中需要的内容（如 `VITE_SANITY_PROJECT_ID`、`VITE_SITE_URL`）加到 Pages 的 **Environment variables**。
5. 部署。`public/_redirects`（`/* /index.html 200`）会确保直接访问 `/bakery` 等子路由不会 404。

> 也可以不使用 Git：执行 `npm run build` 后，把 `dist/` 目录直接拖拽上传到 Cloudflare Pages。

### 方案二：Vercel / Netlify

- **Vercel**：导入仓库即可，框架自动识别 Vite；如需 SPA 回退，添加 `vercel.json` 的 rewrites 到 `/index.html`。
- **Netlify**：Build command `npm run build`，Publish directory `dist`，并添加 `public/_redirects`（已存在）或 `netlify.toml`。

### 方案三：静态托管（Nginx / 对象存储）

1. `npm run build` 生成 `dist/`。
2. 上传 `dist/` 到服务器 / 对象存储。
3. 配置「所有未知路径回退到 `index.html`」（SPA 单页路由必需）。

---

## 十二、已知限制与上线前检查清单

**已知限制**

- 当前环境未检测到 Node.js，**未实际执行**安装与构建验证；请在 Node 18+ 环境运行 `npm install && npm run dev` 确认。
- 本站不收集任何用户信息，无后台、无数据库、无表单。

**上线前检查清单**

- [ ] 用真实 Logo 覆盖 `public/logo.svg`，并按需设置 `brand.logoIsLockup`
- [ ] 在 `site.ts` 的 `contact.channels` 中填写真实的邮箱 / 电话 / 微信 / QQ
- [ ] 替换 `site.ts` 中其余占位信息（门店信息、社媒链接等）
- [ ] 替换所有 `https://www.oakandcrumb.com` 为你自己的域名（`index.html`、`.env`）
- [ ] 图片替换为自有授权素材（避免版权与图片/文字不符问题）
- [ ] 配置 `.env`（Sanity / 站点地址）并在部署平台同步环境变量
- [ ] 确认门店页仍标注「品牌概念展示」（当前已标注，未虚构真实门店）
- [ ] 在桌面 / 平板 / iPhone / Android 上逐一验证响应式与导航

---

**OAK & CRUMB 橡木街** — Leisure Moments, Every Day.
