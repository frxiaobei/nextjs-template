# Elyfinn Next.js 标准模板

一个开箱即用的 Next.js App Router 模板，集成以下能力：

- Prisma ORM（PostgreSQL）
- Supabase（Browser + Server Client）
- shadcn/ui（基础配置 + `Button` 组件）
- TanStack Query（全局 Provider + Devtools）
- GitHub Actions CI（lint/typecheck/build + e2e）
- Playwright e2e（首页可见性用例）

## 技术栈

- Next.js 16
- React 19
- TypeScript 5
- Tailwind CSS 4
- pnpm 10

## 快速开始

1. 安装依赖

```bash
pnpm install
```

2. 配置环境变量

```bash
cp .env.example .env.local
```

按需填写：

- `DATABASE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`（可选）

3. 生成 Prisma Client

```bash
pnpm db:generate
```

4. 启动开发服务器

```bash
pnpm dev
```

## 常用命令

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm test:e2e
pnpm test:e2e:ui
pnpm db:migrate
pnpm db:studio
```

## 项目结构

```text
.
├── .github/workflows/ci.yml
├── e2e/
├── prisma/schema.prisma
├── src/
│   ├── app/
│   ├── components/
│   │   ├── providers/query-provider.tsx
│   │   └── ui/button.tsx
│   └── lib/
│       ├── prisma.ts
│       ├── utils.ts
│       └── supabase/
├── components.json
└── playwright.config.ts
```

## CI 说明

GitHub Actions 中包含两个 Job：

- `lint-type-build`: 执行 `pnpm lint`、`pnpm typecheck`、`pnpm build`
- `e2e`: 安装 Chromium 后执行 `pnpm test:e2e`

## 备注

- Prisma schema 默认使用 PostgreSQL。你可以按项目需求扩展模型。
- Supabase Server Client 已基于 App Router cookies 打通，适合在 server actions / route handlers 中复用。
