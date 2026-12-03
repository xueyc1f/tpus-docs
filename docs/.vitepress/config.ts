import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "zh-CN",
  title: "Tpus 操作手册",
  description:
    "TPUS（Task Playback Unburdening System）是一个平台中立的浏览器工作流录制、校验和回放服务。了解从首次安装、账号管理、脚本录制到多平台发布与 AI 创作的完整操作。",
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: "/logo.svg" }],
    [
      "link",
      {
        rel: "preload",
        href: "/fonts/sora-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossorigin: "",
      },
    ],
    ["meta", { name: "theme-color", content: "#1f4eb0" }],
  ],
  themeConfig: {
    logo: { src: "/logo.svg", alt: "Tpus" },
    siteTitle: "Tpus 操作手册",
    nav: [
      { text: "开始使用", link: "/guide/getting-started" },
      { text: "内容与发布", link: "/guide/content" },
      { text: "知识库与 AI", link: "/guide/knowledge" },
      { text: "设置与维护", link: "/guide/settings" },
      { text: "常见问题", link: "/faq" },
    ],
    sidebar: [
      {
        text: "开始使用",
        items: [
          { text: "初次使用", link: "/guide/getting-started" },
          { text: "个人资料与会员", link: "/guide/profile" },
        ],
      },
      {
        text: "账号与内容",
        collapsed: false,
        items: [
          { text: "平台管理", link: "/guide/platforms" },
          { text: "添加与检查账号", link: "/guide/accounts" },
          { text: "管理与编辑内容", link: "/guide/content" },
        ],
      },
      {
        text: "录制与发布",
        collapsed: false,
        items: [
          { text: "发布脚本与录制", link: "/guide/scripts" },
          { text: "变量与预设", link: "/guide/variables" },
          { text: "完成第一次发布", link: "/guide/publishing" },
        ],
      },
      {
        text: "知识库与 AI",
        collapsed: false,
        items: [
          { text: "AI 模型配置", link: "/guide/ai-configuration" },
          { text: "知识库与订阅", link: "/guide/knowledge" },
          { text: "AI 工坊与创作助手", link: "/guide/ai-studio" },
        ],
      },
      {
        text: "设置与维护",
        collapsed: false,
        items: [
          { text: "设置与日常维护", link: "/guide/settings" },
          { text: "代理与指纹", link: "/guide/proxy-fingerprint" },
          { text: "通知与后台任务", link: "/guide/notifications" },
          { text: "数据迁移", link: "/guide/data-transfer" },
          { text: "连接 AI 客户端（MCP）", link: "/guide/mcp" },
        ],
      },
      {
        text: "帮助",
        items: [{ text: "常见问题", link: "/faq" }],
      },
    ],
    search: {
      provider: "local",
      options: {
        miniSearch: {
          options: {
            // 索引和查询都按中文词语分段；函数需自包含，以便在浏览器中执行。
            tokenize: (text) =>
              Array.from(
                new Intl.Segmenter("zh-CN", { granularity: "word" }).segment(
                  text,
                ),
              )
                .filter((part) => part.isWordLike)
                .map((part) => part.segment),
          },
        },
        translations: {
          button: { buttonText: "搜索文档", buttonAriaLabel: "搜索文档" },
          modal: {
            displayDetails: "显示详细结果",
            resetButtonTitle: "清空搜索",
            backButtonTitle: "关闭搜索",
            noResultsText: "没有找到相关结果",
            footer: {
              selectText: "选择",
              navigateText: "切换",
              closeText: "关闭",
            },
          },
        },
      },
    },
    outline: { level: [2, 3], label: "本页目录" },
    docFooter: { prev: "上一篇", next: "下一篇" },
    lastUpdated: {
      text: "最后更新",
      formatOptions: { dateStyle: "medium", timeStyle: "short" },
    },
    editLink: {
      pattern: "https://github.com/xueyc1f/tpus-docs/edit/main/docs/:path",
      text: "在 GitHub 上编辑此页",
    },
    socialLinks: [
      { icon: "github", link: "https://github.com/xueyc1f/tpus-docs" },
    ],
    darkModeSwitchLabel: "外观",
    lightModeSwitchTitle: "切换至浅色模式",
    darkModeSwitchTitle: "切换至深色模式",
    sidebarMenuLabel: "菜单",
    returnToTopLabel: "返回顶部",
    skipToContentLabel: "跳至内容",
    notFound: {
      title: "页面不存在",
      quote: "这篇文档可能已移动，请返回首页或使用搜索查找。",
      linkLabel: "返回首页",
      linkText: "返回首页",
    },
    footer: {
      message:
        '文档内容采用 <a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hans">CC BY 4.0</a> 许可。',
    },
  },
  vite: {
    plugins: [
      {
        name: "tpus-fix-local-search-hmr",
        // VitePress 1.6.4 在 VPLocalSearchBox.vue 中对 '/@localSearchIndex' 注册 HMR，
        // 搭配 Vite 6 时内置 resolveId 仅匹配 '@localSearchIndex'，补齐解析可消除开发态告警并恢复索引热更新。
        resolveId(id) {
          if (id === "/@localSearchIndex") {
            return id;
          }
        },
      },
    ],
  },
});
