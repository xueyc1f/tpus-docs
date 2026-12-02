# Tpus 操作手册

Tpus 的公开用户操作手册，使用 VitePress 构建。内容面向使用者，覆盖首次登录、平台与账号、内容编辑、脚本录制、变量与发布、知识库与 AI、代理与指纹、通知、更新、数据迁移和 MCP 接入。

从 [手册首页](docs/index.md) 或 [初次使用](docs/guide/getting-started.md) 开始阅读。常见操作的前提、步骤、结果确认和故障处理分别放在对应章节中。

## 安装 Tpus MCP Skill

```sh
npx skills add xueyc1f/tpus-docs --skill tpus-mcp
```

在本仓库的本地检出中试用时，可将 `xueyc1f/tpus-docs` 换成仓库路径。Skill 的入口和操作参考在 [skills/tpus-mcp](skills/tpus-mcp/SKILL.md)。安装后按[连接 AI 客户端](docs/guide/mcp.md#安装-tpus-mcp-skill)验证 Tpus MCP 并开始使用。

已安装的用户可以按原安装范围更新。[更新 Tpus MCP Skill](docs/guide/mcp.md#更新-tpus-mcp-skill)

## 本地开发

需要 Node.js 22.11.0 或更新版本，使用 npm 和仓库中的锁文件。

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

重新构建后请重启预览服务，再检查新页面和搜索，避免预览进程继续使用上一次构建的资源列表。

当前固定使用 VitePress 1.6.4 正式版。该版本默认依赖的 Vite 5 / esbuild 存在已知安全告警，因此通过限定在 VitePress 下的 npm override 使用 Vite 6.4.6；其 Vue 插件支持 Vite 6。升级依赖时需重新检查构建、开发预览和搜索，并运行 `npm audit`，不要直接移除覆盖。

## 目录

```text
docs/
├── .vitepress/config.ts     # 中文导航、主题与本地搜索
├── index.md                # 手册首页
├── guide/                  # 操作指南
├── faq.md                  # 常见问题
└── public/                 # Logo 和隔离演示环境的截图
skills/tpus-mcp/             # Tpus 产品 MCP 的 Agent Skill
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

## 截图维护

`docs/public/screenshots/` 保存 25 张经过脱敏的界面截图。2026 年 11 月 30 日重新采集了仪表盘、内容库、平台概览、设置、AI 工坊和产品 MCP 页面，其余截图沿用已核对的隔离演示素材。采集使用当前应用代码和前端构建，在隔离的 macOS Wails 桌面窗口中运行。账号、文章、知识库和模型配置均使用模拟数据，不包含真实平台登录凭据，也未向平台发布作品或调用真实模型。

通过 Wails 应用 MCP 导航、读取 DOM，并在同一个原生应用窗口中保存位图。当前固定版本的 `screenshot_dom` 返回 DOM 结构而非位图，因此配套使用应用绑定的原生窗口截图。图片保存在 `docs/public/screenshots/`，不包含其他桌面窗口。

截图覆盖仪表盘、平台与账号、内容与文章编辑器、脚本与录制准备、变量、发布向导、知识库、AI 配置与工坊、浏览器与发布行为、数据迁移、通知、代理与指纹、产品 MCP。新增或替换截图时，在对应操作章节引用图片并提供描述性替代文字；关键模拟状态另加图注。

更新截图时先准备独立数据目录，保留示例标识，核对敏感字段，再替换对应图片及图注。示例模型名、接口地址、维度和账号状态只说明界面，不应作为用户配置建议。真实平台兼容性、发布成功和模型可用性需要另外验证。

采集时区分 `wails3 mcp` 项目生命周期服务和带 `mcp` 构建标签的应用测试服务：前者用于项目检查与进程管理，后者提供窗口、点击、DOM 和绑定工具。两者都不使用产品「对接 AI 大模型」页面的令牌。文档中的 MCP 截图保留产品服务关闭状态，避免展示接入令牌。

采集完成后停止演示应用和 MCP 监听，删除隔离数据、DOM 快照和测试日志。公开目录只保留通过核对的图片。

## Netlify 部署

1. 在 Netlify 创建独立站点，连接 `xueyc1f/tpus-docs` 仓库。
2. 生产分支选择 `main`，Base directory 保持仓库根目录。
3. 使用已提交的 `netlify.toml`：构建命令为 `npm run docs:build`，发布目录为 `docs/.vitepress/dist`。
4. 检查生成的预览和生产站点，之后再按需要绑定自定义域名。

此仓库不需要产品数据库、业务后端或 API 密钥。GitHub Actions 当前只验证构建，不负责启用 Netlify 站点或配置域名。尚未在仓库中指定正式线上地址。

本配置按根路径站点构建；如果改用 GitHub Pages 的项目子路径，需要同步调整 VitePress 的 `base` 和静态资源路径。

## 许可证

文档内容采用 CC BY 4.0，完整条款见 [LICENSE](LICENSE)。
