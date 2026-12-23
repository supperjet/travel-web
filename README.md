# LocalLoop Travel Web

LocalLoop 客户端前端，通过 `travel-api` 完成注册、登录、目录浏览、行程草稿和订单流程。

## 前端技术栈

- React 19、TypeScript、Vite 7 和 React Router 7。
- TanStack React Query 管理服务端状态。
- Tailwind CSS 4 与 CSS Variables 管理响应式布局和语义设计令牌。
- 项目内 `src/components/ui` 维护基础 UI；Radix UI 提供复杂交互的无障碍行为。
- React Hook Form + Zod 管理表单状态和校验。
- Lucide React 提供图标，Jost、Playfair Display 和 Cormorant Garamond 由前端自托管。
- GSAP 负责首屏、移动菜单与预约确认条的入场动效，并遵守减少动态效果的系统设置。
- Vitest + Testing Library 覆盖逻辑和 UI 模块。

样式入口为 `src/styles/app.css`。颜色、字体、圆角和阴影统一定义在 `src/styles/tokens.css`；页面不应新增硬编码品牌颜色。

网站视觉、组件与交互基线见 [Lǚ 网站设计规范](docs/design-guidelines.md)。

## 页面与语言

- 页面放在 `src/pages/<页面>/`，以 `index.tsx` 和 `index.less` 组织。SPA 共用 `src/templates/index.html` 和 `src/routing/routes.ts` 路由表；构建输出单个 HTML 入口。
- 本地及 Cloudflare 保留 `/companions/:companionId`、`/orders/:orderId` 等链接，分别加载 `companion.html` 与 `order.html`。直接访问详情 HTML 时可用 `?id=…` 指定数据。
- 首次访问默认英语，页头和页脚可切换简体中文，选择会保留到其他页面及下次访问。前端文案以消息键引用，英文与简体中文分别维护在 `src/i18n/en.ts` 和 `src/i18n/zh-CN.ts`，包括页面标题和描述。服务端提供的标题与介绍由目录数据决定。

## 本地开发

```bash
npm install
npm run dev
```

访问 `http://localhost:3000`。Vite 会将 `/api`、`/v1`、`/health` 和 `/ready` 代理到测试 API，浏览器因此可以使用同源 Session Cookie。

测试和生产配置分别放在 `.env.test` 和 `.env.prod`。本机覆盖请使用对应的 `.env.test.local` 或 `.env.prod.local`。两者均可独立设置 `VITE_API_TARGET` 和 `VITE_CDN_URL`。

## 可用命令

- `npm run dev`：在 3000 端口启动本地开发服务器。
- `npm run typecheck`：运行 TypeScript 类型检查。
- `npm test`：运行 Vitest 测试。
- `npm run build`：生成生产构建到 `dist`。
- `npm run check`：依次执行类型检查、测试和生产构建。
- `npm run deploy:test`：检查并部署 `travel-web-test` Cloudflare Worker。

- `npm run build:test` 生成测试构建，配合 `npm run preview:test` 预览。
- `npm run dev:prod` 使用生产代理，`npm run build:prod` 配合 `npm run preview` 预览生产构建。
- `npm run deploy:prod` 检查并部署 `travel-web-production`。

## Cloudflare 环境

前端使用 Worker Static Assets 托管 Vite 产物。`/api`、`/v1`、`/health` 和 `/ready` 由前端 Worker 通过 Service Binding 按 `wrangler.jsonc` 的环境转发到 `travel-api-test` 或 `travel-api-production`，浏览器始终保持同源请求。Worker 按页面路由表查找对应的 HTML。

## 当前范围

- 注册、登录、退出。
- 读取 `/v1/me` 并展示客户资料和角色。
- 未登录用户的路由保护。
- 酒店预告。地陪预订是本期开放的产品流程。
- 地陪列表、筛选、档案、服务和连续小时档期。
- 本地持久化行程草稿及目录价格预览。
- 创建、查询、倒计时和取消订单；当前不会发起支付。
- 桌面导航与移动端抽屉导航，支持安全区和减少动画偏好。

### Google 快捷登录

用户先按注册页填写会员资料并同意条款，在账户页关联同邮箱的 Google 账号，之后可从登录页直接继续。OAuth 由 travel-api 的 Better Auth 处理，网站和 API 通过同一个公开站点访问。

在 API Worker 的对应环境设置 `GOOGLE_CLIENT_ID`、`GOOGLE_CLIENT_SECRET` 和 `AUTH_PUBLIC_ORIGIN`。其中 `AUTH_PUBLIC_ORIGIN` 是浏览器访问的站点源，例如本地 `http://localhost:3000`。把这个源加入 API 的 `CORS_ORIGINS`，并在 Google Cloud 的 Web OAuth 客户端登记该源加 `/api/auth/callback/google` 作为完整回调地址。本地联调时让 Vite 的 `VITE_API_TARGET` 指向配置了这些变量的开发 API。Google 密钥仅配置在 API 侧。
