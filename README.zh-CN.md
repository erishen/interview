# Interview Project

基于 Next.js 和 Turborepo Monorepo 架构的现代化面试项目。

# Vercel 地址
- https://admin.erishen.cn
- https://web.erishen.cn

## 🏗️ 架构

项目采用 Monorepo 结构：

```
interview/
├── apps/
│   ├── web/          # 主 Next.js 应用
│   └── admin/        # 管理后台 (Next.js)
├── packages/
│   ├── ui/           # 共享 UI 组件
│   ├── utils/        # 工具函数
│   ├── config/       # 配置文件
│   ├── types/        # TypeScript 类型定义
│   └── eslint-config/ # 共享 ESLint 配置
├── package.json
├── pnpm-workspace.yaml
├── turbo.json        # Turborepo 配置
└── tsconfig.json
```

## 🚀 快速开始

### 前置要求

- Node.js 18+
- pnpm 8+

### 安装

```bash
git clone <repository-url>
cd interview
pnpm install
pnpm dev
```

启动后：
- Web 应用: http://localhost:3000
- 管理后台: http://localhost:3003

## 📦 可用命令

- `pnpm dev` — 启动所有应用（开发模式）
- `pnpm build` — 构建所有应用
- `pnpm lint` — ESLint 检查
- `pnpm type-check` — TypeScript 类型检查
- `pnpm test` — 运行测试
- `pnpm clean` — 清理构建产物
- `pnpm format` — Prettier 格式化

## 🏗️ 项目结构

### 应用

- **web**: 现代化 UI 的主 Next.js 应用
- **admin**: 管理后台

### 包

- **ui**: 基于 Tailwind CSS 的可复用 React 组件
- **utils**: 工具函数和辅助方法
- **config**: 配置文件和常量
- **types**: 共享 TypeScript 类型定义
- **eslint-config**: 共享 ESLint 配置

## 🛠️ 技术栈

- **框架**: Next.js 14 + App Router
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **构建工具**: Turborepo
- **包管理器**: pnpm
- **代码检查**: ESLint + Prettier

## 📚 相关文章

- 🇨🇳 **[个人博客](https://erishen.cn/?p=180)** — 从零搭建全栈技术知识库：Monorepo + Next.js 14 + FastAPI
- 🇨🇳 **[掘金](https://juejin.cn/post/7589110783146164258)** — 从零搭建全栈技术知识库
- 🇨🇳 **[SegmentFault](https://segmentfault.com/a/1190000047510388)** — 从零搭建全栈技术知识库
- 🌍 **[Medium](https://medium.com/@leisun8309/building-a-full-stack-technical-knowledge-base-from-scratch-monorepo-next-js-14-fastapi-8d5cc533d401)** — Building a Full-Stack Technical Knowledge Base

## 🔧 开发

### 新增包

在 `packages/` 下创建新目录，命名规范 `@interview/package-name`。

### 使用共享组件

```tsx
import { Button, Card, Input } from "@interview/ui";
```

### 环境变量

在各应用的 `.env.local` 文件中配置：

```bash
# apps/web/.env.local
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## 🚀 部署

```bash
pnpm build
```

各应用可独立部署：

```bash
cd apps/web
pnpm build
pnpm start
```

## 🤝 贡献

1. Fork 仓库
2. 创建特性分支
3. 提交更改
4. 运行测试和代码检查
5. 提交 Pull Request

## 📄 License

MIT License

## 相关文章
- [从零构建全栈技术知识库平台：Monorepo + Next.js 14 + FastAPI 实践](https://erishen.cn/building-fullstack-knowledge-base-platform-cn/)
