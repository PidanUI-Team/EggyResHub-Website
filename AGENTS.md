# AGENTS.md

> 本文件仅适用于 **EggyResHub-Website（蛋仔资源站）** 仓库，请勿套用到其他项目。

## 项目概况

| 项       | 值                                                                                                                                    |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 定位     | 蛋仔相关资源的集中展示与检索站点，纯静态（SSG），assets-only Worker 部署于 Cloudflare Workers                                         |
| 计划地址 | https://eggyreshub.skystarlight.top                                                                                                   |
| 技术栈   | Nuxt 4.7.0（SSG，`future.compatibilityVersion: 5`）+ @nuxt/content 3 + Vuetify 4.3.4 + Vue 3.5 / Vue Router 5 + TypeScript 7.0 + Sass |
| 包管理   | pnpm（`packageManager` 锁定），CI 用 `pnpm install --frozen-lockfile`                                                                 |
| 发布流程 | Cloudflare Workers Builds 连接 Git 仓库，main 推送自动构建部署；CI 只校验不部署                                                       |
| 许可证   | AGPL-3.0（见 LICENSE）                                                                                                                |

## 常用命令

```bash
pnpm dev                 # 本地开发
pnpm build               # 生产构建 = nuxi generate + sitemap + 字体灌注 + 产物校验
pnpm generate            # 仅 nuxi generate
pnpm preview             # wrangler dev：按 Cloudflare 规则验收产物
pnpm exec nuxi prepare   # 生成 .nuxt 类型与别名（改 nuxt.config 后手动跑一次）
pnpm lint                # oxlint
pnpm typecheck           # tsc --noEmit -p tsconfig.check.json
pnpm format              # prettier 全量重排
pnpm format:check        # 只检查不写入（CI 用）
```

- 构建必须零错误。`nitro.prerender.failOnError: true`，任何路由 404 都会让构建失败。
- `verify-output.mjs` 会逐条对账 `buildRoutes()` 是否都有产物，抓「该枚举却漏了」的页面。
- **不要把 `nitro` 加进依赖**：Nuxt 4.7 自带 `nitropack@2.x`（Nitro v2），另装 `nitro@3 RC` 会激活 `@nuxt/nitro-v3-server` 兼容层，报 `NUXT_B9001`（externals 被忽略）/ `NUXT_B9003`（v2 兼容层）并使 route-rules 虚拟模块构建失败。Nitro v3 相关升级等 Nuxt 正式支持后再做。
- 构建日志里的 `PLUGIN_TIMINGS`（rolldown 性能提示）与 `cache-driver.mjs ... external`（nitro-server 内部解析提示）不影响产物，无需处理。

## 硬性规则

### 样式

- **优先用 Vuetify 组件与工具类**，只有需要特殊处理的部分才手写 SCSS（`app/assets/styles/`，全局包进 `@layer components`）。
- 手写 CSS **不要加入大位移、旋转等夸张效果**；hover 只用颜色 / 阴影 / 发光，新增动效补 `prefers-reduced-motion` 分支。
- **颜色走 Vuetify 运行时主题变量** `rgb(var(--v-theme-*))`，深色只写 `.dark` 一条；**尺寸 / 字体 / 圆角等静态令牌走 Sass 变量**（`app/assets/styles/_vars.scss`，由 `additionalData` 注入每个 scss 文件）。不要用 Sass 变量控制运行时深色状态。
- Vuetify Sass 变量入口是 `app/assets/styles/settings.scss`（`@use 'vuetify/settings' with (...)`），由 `vuetify-nuxt-module` 的 `styles.configFile` 注入；该文件只放静态令牌，不含运行时颜色。
- `_vars.scss` 只含纯变量定义，不含任何 `@use` / 规则——否则会破坏 Vuetify settings 的 `@use` 顺序约束。

### 禁止注入式增强（硬性规则）

- **禁止在 `public/` 下新增 JS / CSS，再通过 `app.head` 的 `link` / `script` 注入它们来做功能增强。** 需要新交互就写 Vue 组件（`app/components/*.vue`）、composable（`app/composables/`）或客户端插件（`app/plugins/*.client.ts`）；需要新样式就写进 `app/assets/styles/` 或组件的 `<style scoped>`。`nuxt.config.ts` 的 `app.head` 只用于**站点元信息**、**首帧标记脚本**与**下列两处例外**，不放本站自己写的业务逻辑；字体也不从这里从 CDN 引（见「字体与图标」）。
- 为什么：注入层绕开 Vue 组件树与 SPA 路由——脚本只在首次加载扫一遍 DOM，站内跳转后新增页面不会被处理；`public/` 的 CSS 拿不到 `@layer components`，只能靠 `!important` 和特异性堆叠压既有规则；而且 `public/` 是原样拷贝，oxlint / tsc / 构建都不检查，等于在受管代码之外开了个无人守的口子。
- **`public/` 例外一：`giscus/`**——`{light,dark}.css` 是 giscus iframe 跨源拉取的第三方评论皮肤，必须公网可访问的独立 URL，不属于本站样式。这两份皮肤必须由 `public/_headers` 补 `Access-Control-Allow-Origin: *`（Workers 静态资源默认不带 CORS 头，缺了 giscus 会拦掉样式表、退回默认皮肤）。
- **`public/` 例外二：`_support/`**——`detect-browser-version.js` 与 `index.htm` 是**旧浏览器迁移提醒页**，专门给不支持本站现代技术栈的老浏览器用：检测脚本必须以普通 `<script src="/_support/detect-browser-version.js">` 外置并在首帧执行（走 `app.head.script`，`tagPriority: 'critical'`），命中旧浏览器时跳到 `index.htm` 提示迁移。它刻意不进主构建链、也不需要 SPA 接管，所以**必须外置**。`index.htm` 只是独立静态页，**不属于本网站的任何路由**，也不进 `build/content-index.ts` 的 `buildRoutes()` / sitemap；改动它时不要试图把它改成 Nuxt 页面或加进路由表。
- 除上述两处外，`public/` 只放**原样发给浏览器、不需要加工的资源**：图片、`favicon`、`_headers` 之类。**不要新增注入式 JS / CSS，也不要在 `public/` 放字体文件。**

### 代码风格

- **语句一律带分号**（Prettier `semi: true`），不采用无分号风格。
- 排版交 Prettier，oxlint 只管「可能出错的地方」；职责重叠规则由 `.oxlintrc.json` 关掉。
- `content/` 与 `public/` 不进 Prettier（MDC / 公式 / 中文长句经不起换行重排）。
- TypeScript 已升级到正式版 7.0（`typescript@7.0.2`），不再用 `@typescript/typescript6` 别名；oxlint / tsc 已验证兼容。
- `@nuxt/icon@2.6.3` 通过 pnpm patch（`patches/`，配置在 `pnpm-workspace.yaml` 的 `patchedDependencies`）把弃用的 `addCustomTab` 换成 `onDevtoolsReady`，以消除构建的 NDT_DEP_0005 警告；**升级 @nuxt/icon 后要检查 patch 是否仍适用**。
- 注释风格：中文、`// ====` 分节横幅，只解释「为什么」，不复述代码。

### 路由与内容

- **新增页面必须同步 `build/content-index.ts` 的 `buildRoutes()`**，`crawlLinks: false` 下没登记的页线上就是 404。
- 中文分类 / 标签名传给 `prerender:routes` 用**原始 UTF-8**，不要预先编码；拼链接时才 `encodeURIComponent`。
- 站内链接一律 `<NuxtLink :to>`，严禁裸 `<a href>` 指向站内路由；站外链接 `target="_blank" rel="noopener noreferrer"`（正文由 `rehype-external-links.ts` 构建期处理）。
- **站内路由一律不带尾斜杠**（`/resources`、`/categories`、`/tags`、`/categories/<folder>/<category>`）；页内分页链接由 `ResourceListView.pageHref()` 统一生成。带尾斜杠会退化成整页跳转，破坏页面过渡。
- 分类三层的目录看起来是嵌套（`categories/[folder]/[category]/`），但 `nuxt.config.ts` 的 `pages:extend` hook 会把 children 递归提升为**三个平级独立路由**（path 不变）。**不要删掉这个 hook，也不要在分类页里加回 `<NuxtPage>` / 手动 `<Transition>`**：平级后 app 级 `pageTransition` 才会接管层间动画，父子嵌套或页内 Transition 都会让第二↔三层切换没有过渡。
- 每个实质页面都要用 `usePageSeo(标题, 描述)` 写 title / description / OG；分页标题用 `withPageSuffix()` 追加「· 第 N 页」。`app.vue` 的全局 `titleTemplate` 补「· 蛋仔资源站」后缀，已含品牌名的不重复追加（`shared/utils/title.ts`）。
- 内容 frontmatter：`title / date / categories / tags / description / stickypost / cover`；字段类型在 `content.config.ts` 用 zod 声明，**新增字段先改 schema**。
- `date` 按字符串接收，须经 `shared/utils/date.ts` 的 UTC 解析，避免构建机时区漂移。
- 资源文档按 `content/<folder>/<slug>.md` 存放：文件夹是分类页第一层，分类页统一为 文件夹 → 分类 → 文章 三层（`/categories/` → `/categories/<folder>` → `/categories/<folder>/<category>/`）；分类来自 frontmatter 的 `categories`，详情页统一为 `/resources/<slug>`。
- 数据链路：`server/routes/api/*.json.ts` 在构建期生成静态 JSON，前端 composable 读取；**不要在组件里直接 `queryCollection`**（预渲染阶段拿不到请求上下文）。文件命名用 `<dir>/index.json.ts`，不要 `[slug].json.ts`。

### 字体与图标

- 字体自包含、构建期灌注、仓库零字体文件、不走 CDN：HarmonyOS Sans SC 由 `sync-fonts.mjs` 在 generate 之后注入 `.output/public/fonts/`；Cascadia Code 走 `@fontsource/cascadia-code` 由 Vite 打包。
- 图标只用 `@iconify-json/mdi` + `@iconify-json/simple-icons`，`@nuxt/icon` 构建期内联 SVG。**动态 `:name` 绑定的图标必须登记进 `nuxt.config.ts` 的 `icon.clientBundle.icons`**，否则静态站运行时会去 Iconify API 取图。

### 主题

- 三态主题（深浅）由 `app/composables/useSiteTheme.ts` 独占（写 `<html data-theme>` + `.dark` / `.light`），首帧防闪由 `nuxt.config.ts` 的 critical 内联脚本负责，storage key 是 `THEME_STORAGE_KEY`，两处必须一致。
- **主题色（primary）**：色板定义在 `shared/theme-colors.ts`（单一数据源，取 Vuetify MD 调色板色值，默认 indigo）。新增色板只需往 `THEME_COLORS` 加一项，下拉菜单、持久化、运行时换色自动包含。设置页下拉通过 `useThemeColor` 改 `currentKey`；布局用 `useTheme().themes.value` 把对应深浅色值写进 `primary` / `primary-soft`，storage key 是 `THEME_COLOR_STORAGE_KEY`。**不要在组件里手写主题色 hex，也不要改 `nuxt.config.ts` 里各色值——它们从 `DEFAULT_SHADES` 派生。**
- 顶栏是否用主题色填充由 `useTopbarAccent` 控制（`TOPBAR_ACCENT_STORAGE_KEY`），与主题色选择是两件事。
- 布局里用 `useTheme()`（Vuetify）把 `resolvedDark` 同步到 `vTheme.global.name`，让组件颜色跟着切。

### Giscus

- 配置在 `shared/site.ts` 的 `GISCUS`；皮肤 `public/giscus/{light,dark}.css` 由 `public/_headers` 补 ACAO（Workers 默认不带 CORS，缺了评论主题失效）。
- 组件懒加载 + SPA 路由重建 + postMessage 换肤，改动时保持这三个机制。

### 目录结构

```
app/                       # 页面 / 布局 / 组件 / composables / data / assets
├─ app.vue                 # NuxtLayout + NuxtPage
├─ layouts/default.vue     # VApp 外壳：顶栏 + 宽侧栏 + 主内容 + 全局对话框
├─ pages/                  # 首页 / 资源 / 分类 / 标签 / 友链 / 社区 / 搜索 / 详情
├─ components/             # 卡片 / 轮播 / 对话框 / Giscus 等
│  └─ content/             # Prose 覆盖：ProsePre / ProseTable / ProseH2/H3 / ProseUl/Ol/Li
├─ composables/            # useSiteTheme / useResources / useSearch / useSidebar / usePageSeo
├─ data/                   # nav / home / links / communities / about / folders
└─ assets/styles/          # settings.scss / _vars.scss / main / prose / animation
content/                   # 资源文档（content/<folder>/<slug>.md，分类由 frontmatter 决定）
shared/                    # site.ts（SITE / PAGE_SIZE / GISCUS）、types、utils（title / post / date / content）
build/                     # content-index.ts（路由枚举）、rehype-external-links.ts
server/routes/api/         # 构建期静态 JSON
scripts/                   # generate-sitemap / sync-fonts / verify-output
public/                    # images / _headers / giscus 皮肤 / _support（旧浏览器迁移提醒，见「禁止注入式增强」）
```

不要提交 `.nuxt/`、`.output/`、`.data/`、`.wrangler/`、`dist/`、`public/fonts/`、`node_modules/`（已在 `.gitignore`）。

## CI

- `.github/workflows/check.yml`：`nuxi prepare` → `oxlint` → `tsc` → `build`。
- `.github/workflows/prettier.yml`：`prettier --check`。两者独立、同时进行，格式检查不阻塞检查流程。
- 部署不在 CI 里 `wrangler deploy`，由 Cloudflare Workers Builds 处理。
