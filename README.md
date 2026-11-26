# Tpus 操作手册

Tpus 的公开用户操作手册，使用 VitePress 构建。内容面向使用者，覆盖首次登录、账号管理、内容与发布、知识库和 AI 入门及常见问题。

## 本地开发

需要 Node.js 22.22.0 或更新版本，使用 npm 和仓库中的锁文件。

```sh
git clone https://github.com/xueyc1f/tpus-docs.git
cd tpus-docs
npm ci
npm run docs:dev
```

按终端输出的本地地址访问。开发服务只监听 `127.0.0.1`。

```sh
# 构建静态站点，同时检查文档链接
npm run docs:build

# 本地预览生产构建
npm run docs:preview
```

构建输出为 `docs/.vitepress/dist/`，不会提交到 Git。预览使用 VitePress 自带的静态服务器，会监听所有网络接口；完成检查后按 `Ctrl+C` 停止。

当前固定使用 VitePress 1.6.4 正式版。该版本默认依赖的 Vite 5 / esbuild 存在已知安全告警，因此通过限定在 VitePress 下的 npm override 使用 Vite 6.4.6；其 Vue 插件支持 Vite 6。升级依赖时需重新检查构建、开发预览和搜索，并运行 `npm audit`，不要直接移除覆盖。

## 目录

```text
docs/
├── .vitepress/config.ts     # 中文导航、主题与本地搜索
├── index.md                # 手册首页
├── guide/                  # 操作指南
├── faq.md                  # 常见问题
└── public/                 # Logo 和后续脱敏截图
.github/workflows/docs.yml  # 提交与 PR 构建检查
netlify.toml                # 独立站点的 Netlify 构建配置
```

## 编写约定

- 使用中文，保留产品名称、命令和 API 原文。
- 以当前产品功能和实际界面为依据，不把规划功能写成已完成。
- 操作说明写清前提、入口、步骤、成功表现和失败处理。
- 用 Markdown 链接关联相关操作，修改导航时同步检查目标页面。
- 文档图片放在 `docs/public/`，只能提交经过脱敏、与当前界面一致的素材。
- 不公开凭据、用户数据、内部部署地址或开发审计材料。
- 修改后运行 `npm run docs:build`，再检查搜索、导航和窄屏阅读。

内置搜索在浏览器中运行，使用中文分词，不需要配置外部搜索服务。

## Netlify 部署

1. 在 Netlify 创建独立站点，连接 `xueyc1f/tpus-docs` 仓库。
2. 生产分支选择 `main`，Base directory 保持仓库根目录。
3. 使用已提交的 `netlify.toml`：构建命令为 `npm run docs:build`，发布目录为 `docs/.vitepress/dist`。
4. 检查生成的预览和生产站点，之后再按需要绑定自定义域名。

此仓库不需要产品数据库、业务后端或 API 密钥。GitHub Actions 当前只验证构建，不负责启用 Netlify 站点或配置域名。尚未在仓库中指定正式线上地址。

本配置按根路径站点构建；如果改用 GitHub Pages 的项目子路径，需要同步调整 VitePress 的 `base` 和静态资源路径。

## 许可证

文档内容采用 CC BY 4.0，完整条款见 [LICENSE](LICENSE)。
