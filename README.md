# 数据结构与算法 · 可视化知识库

纯静态、零构建、移动端友好的课程可视化复习站点。

## 目录结构

- `index.html`：统一导航主页（支持搜索、分类筛选、明暗主题切换）
- `catalog.js`：专题索引清单（兼容本地双击 `file://` 直接打开与云端托管）
- `assets/hub.css`：主页响应式样式
- `visualizations/`：各章节独立交互式可视化页面

## 部署到网上（手机随时查看）

因为是纯静态网页，无需任何构建命令，以下任意一种方式 1 分钟即可上线：

### 方式 A：Vercel（最简单，支持直接拖拽或 CLI / 插件）
1. 在 Antigravity 安装 **Vercel** 插件，或本地运行 `npx vercel`（将项目根目录指向 `dsa-viz-hub/`）。
2. 自动获得一个 `https://xxx.vercel.app` 网址，手机浏览器打开即可添加到主屏幕当作 App 使用。

### 方式 B：GitHub Pages（完全免费、永久稳定）
1. 在 GitHub 新建一个仓库，将 `dsa-viz-hub/` 目录推送到 `main` 分支。
2. 在仓库 `Settings → Pages` 中选择 `Deploy from a branch`，选中 `main` 分支根目录即可获得 `https://<你的用户名>.github.io/<仓库名>/`。
