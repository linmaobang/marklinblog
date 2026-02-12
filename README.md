# 双端写作现代博客系统

一个支持电脑端和手机端双端写作的现代化博客系统，基于 Astro 构建，集成 Keystatic CMS，支持多主题切换和自动部署。

![Astro](https://img.shields.io/badge/Astro-5.17.1-FF5D01?logo=astro&style=flat)
![Keystatic](https://img.shields.io/badge/Keystatic-CMS-7C3AED?style=flat)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.12-06B6D4?logo=tailwindcss&style=flat)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&style=flat)

## ✨ 核心特性

### 🖥️📱 双端写作工作流
- **电脑端**：VS Code 直接编辑 Markdown 文件，通过 Git 推送
- **手机端**：访问 `/keystatic` 使用可视化 CMS 编辑，自动提交到 GitHub
- **无缝同步**：所有更改自动触发 Vercel 部署

### 🎨 主题管理系统
- **多主题支持**：默认 Astro 主题 + Saral 主题（极简 Tailwind CSS 设计）
- **实时切换**：平滑过渡动画，即时视觉反馈
- **持久化存储**：使用 localStorage 保存用户主题偏好
- **可扩展架构**：轻松添加新主题

### 🚀 现代化技术栈
- **Astro v5.17.1**：高性能静态站点生成器
- **View Transitions**：页面切换平滑动效
- **Tailwind CSS v4**：实用优先的 CSS 框架
- **Keystatic CMS**：基于 Git 的无数据库内容管理
- **React 集成**：支持 Keystatic 界面渲染

## 🏗️ 项目结构

```
d:/vibecoding/blog/
├── public/                    # 静态资源
├── src/
│   ├── components/           # 可复用组件
│   │   ├── ThemeSwitcher.astro  # 主题切换器
│   │   ├── BaseHead.astro    # 头部元数据
│   │   └── Header.astro      # 导航栏
│   ├── content/
│   │   └── posts/           # 所有博客文章（Markdown/MDX）
│   ├── layouts/             # 页面布局
│   ├── pages/               # 路由页面
│   ├── styles/              # 全局样式
│   ├── themes/              # 主题目录
│   │   └── saral/           # Saral 主题完整实现
│   │       ├── components/  # 主题专用组件
│   │       ├── layouts/     # 主题布局
│   │       ├── styles/      # 主题样式
│   │       └── content/     # 主题示例内容
│   ├── theme.config.ts      # 主题配置中心
│   └── consts.ts            # 全局常量
├── astro.config.mjs         # Astro 配置
├── keystatic.config.ts      # Keystatic CMS 配置
├── tailwind.config.js       # Tailwind 配置
├── package.json
└── README.md
```

## 🚀 快速开始

### 1. 克隆并安装

```bash
# 克隆仓库
git clone <your-repo-url>
cd blog

# 安装依赖
npm install
```

### 2. 本地开发

```bash
# 启动开发服务器
npm run dev

# 访问本地站点
# http://localhost:4321
# http://localhost:4321/keystatic (CMS 管理界面)
```

### 3. 配置 Keystatic

编辑 `keystatic.config.ts`，更新 GitHub 仓库信息：

```typescript
storage: {
  kind: 'github',
  repo: 'YOUR_USERNAME/YOUR_REPO_NAME', // 替换为你的仓库
},
```

### 4. 部署到 Vercel

1. 推送代码到 GitHub：
   ```bash
   git add . && git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

2. 访问 [Vercel](https://vercel.com)，导入 GitHub 仓库

3. 保持默认设置，Vercel 将自动检测并部署

4. 访问部署后的网站：
   - 主站：`https://your-site.vercel.app`
   - CMS：`https://your-site.vercel.app/keystatic`

## 📱 双端写作指南

### 电脑端工作流

1. 使用 VS Code 或其他编辑器打开项目
2. 编辑 `src/content/posts/` 目录下的 Markdown 文件
3. 提交更改并推送到 GitHub：
   ```bash
   git add .
   git commit -m "添加新文章"
   git push origin main
   ```
4. Vercel 自动检测并部署更新（约 1-2 分钟）

### 手机端工作流

1. 访问 `https://your-site.vercel.app/keystatic`
2. 点击 "Sign in with GitHub"
3. 授权 Keystatic GitHub App 访问你的仓库
4. 在可视化界面中：
   - 创建新文章
   - 编辑现有文章
   - 上传图片
   - 格式化文本
5. 点击保存，Keystatic 自动提交到 GitHub
6. Vercel 自动触发部署

## 🎨 主题管理

### 可用主题

1. **Default Astro Blog**
   - 经典的 Astro 博客主题
   - 简洁设计，响应式布局
   - Atkinson 字体，柔和配色

2. **Saral Theme** (新增)
   - 极简、内容聚焦的设计
   - 深色/浅色模式支持
   - Inter + JetBrains Mono 字体
   - Tailwind CSS 实用类
   - 平滑过渡动画

### 切换主题

1. 访问网站首页
2. 找到 "Theme Management" 区域
3. 从下拉框选择主题
4. 页面将平滑过渡到新主题
5. 刷新页面查看完整布局变化

### 添加新主题

1. 将主题文件放入 `src/themes/{theme-name}/`
2. 在 `src/theme.config.ts` 中注册：
   ```typescript
   export const themes: Record<Theme, ThemeConfig> = {
     // ... 现有主题
     'new-theme': {
       id: 'new-theme',
       name: 'New Theme',
       description: '...',
       layout: 'src/themes/new-theme/layouts/Layout.astro',
       components: { ... },
       styles: [ ... ],
     },
   };
   ```
3. 主题切换器自动包含新选项

## 🔧 配置说明

### 关键配置文件

**`astro.config.mjs`** - 主配置
```javascript
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://example.com',
  integrations: [react(), keystatic(), icon()],
  vite: { plugins: [tailwindcss()] },
});
```

**`keystatic.config.ts`** - CMS 配置
```typescript
export default config({
  storage: { kind: 'github', repo: 'user/repo' },
  collections: {
    posts: collection({
      label: '文章',
      path: 'src/content/posts/*',
      schema: { ... }
    }),
  },
});
```

**`src/theme.config.ts`** - 主题配置中心
```typescript
export const themes = {
  default: { ... },
  saral: { ... },
};
```

### 环境变量

如需本地开发 Keystatic，创建 `.env` 文件：
```
KEYSTATIC_GITHUB_CLIENT_ID=your_client_id
KEYSTATIC_GITHUB_CLIENT_SECRET=your_client_secret
KEYSTATIC_SECRET=your_secret_key
```

## 📖 内容管理

### 文章格式

文章位于 `src/content/posts/`，支持 Markdown 和 MDX：

```markdown
---
title: "文章标题"
description: "文章描述"
pubDate: "2026-02-12"
tags: ["标签1", "标签2"]
---

# 文章内容

支持 Markdown 所有语法...
```

### 内容集合

项目使用 Astro 内容集合管理文章：
- 类型安全的前言数据
- 自动生成的路由
- SEO 友好的元数据
- RSS 订阅支持

## 🧪 开发命令

```bash
# 开发服务器
npm run dev

# 生产构建
npm run build

# 预览生产构建
npm run preview

# 类型检查
npm run check

# 格式化代码
npm run format

# Lint 检查
npm run lint
```

## 🛠️ 故障排除

### Keystatic 无法访问
1. 确保已安装 `@astrojs/react` 和 `react` 依赖
2. 检查 `astro.config.mjs` 已集成 React
3. 确认端口 4321 未被占用

### 主题切换无效
1. 清除浏览器 localStorage：`localStorage.removeItem('theme')`
2. 刷新页面后重试
3. 检查浏览器控制台是否有 JavaScript 错误

### 部署失败
1. 检查 GitHub 仓库权限
2. 确认 Vercel 项目设置正确
3. 查看构建日志中的具体错误

## 🔮 路线图

- [ ] 添加更多主题（Fuwari、Vitesse 等）
- [ ] 集成评论系统（如 Giscus）
- [ ] 添加文章搜索功能
- [ ] 支持多语言
- [ ] 添加文章统计和阅读时间
- [ ] 优化移动端编辑体验

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 🙏 致谢

- [Astro](https://astro.build) - 出色的静态站点生成器
- [Keystatic](https://keystatic.com) - 基于 Git 的 CMS
- [Saral Theme](https://github.com/yashjawale/saral-theme-astro) - 优秀的主题设计
- [Tailwind CSS](https://tailwindcss.com) - 实用的 CSS 框架
- [Vercel](https://vercel.com) - 优秀的部署平台

---

**快乐写作！** 🚀

如果有任何问题，请查看 [Astro 文档](https://docs.astro.build) 或开启 Issue。
