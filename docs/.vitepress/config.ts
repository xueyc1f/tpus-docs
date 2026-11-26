import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Tpus 操作手册',
  description: '从首次登录到多平台发布，了解 Tpus 的账号管理、内容编辑、脚本录制、知识库和 AI 创作。',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#2563eb' }],
  ],
  themeConfig: {
    logo: { src: '/logo.svg', alt: 'Tpus' },
    siteTitle: 'Tpus 操作手册',
    nav: [
      { text: '开始使用', link: '/guide/getting-started' },
      { text: '账号与发布', link: '/guide/accounts' },
      { text: '知识库与 AI', link: '/guide/knowledge' },
      { text: '常见问题', link: '/faq' },
    ],
    sidebar: [
      {
        text: '开始使用',
        items: [
          { text: '初次使用', link: '/guide/getting-started' },
          { text: '添加与检查账号', link: '/guide/accounts' },
          { text: '完成第一次发布', link: '/guide/publishing' },
        ],
      },
      {
        text: '知识库与 AI',
        items: [{ text: '配置模型与导入资料', link: '/guide/knowledge' }],
      },
      {
        text: '帮助',
        items: [{ text: '常见问题', link: '/faq' }],
      },
    ],
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            // 索引和查询都按中文词语分段；函数需自包含，以便在浏览器中执行。
            tokenize: (text) => Array.from(
              new Intl.Segmenter('zh-CN', { granularity: 'word' }).segment(text),
            ).filter((part) => part.isWordLike).map((part) => part.segment),
          },
        },
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            displayDetails: '显示详细结果',
            resetButtonTitle: '清空搜索',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有找到相关结果',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: {
      text: '最后更新',
      formatOptions: { dateStyle: 'medium', timeStyle: 'short' },
    },
    editLink: {
      pattern: 'https://github.com/xueyc1f/tpus-docs/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页',
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/xueyc1f/tpus-docs' }],
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换至浅色模式',
    darkModeSwitchTitle: '切换至深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
    skipToContentLabel: '跳至内容',
    notFound: {
      title: '页面不存在',
      quote: '这篇文档可能已移动，请返回首页或使用搜索查找。',
      linkLabel: '返回首页',
      linkText: '返回首页',
    },
    footer: {
      message: '文档内容采用 <a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hans">CC BY 4.0</a> 许可。',
    },
  },
})
