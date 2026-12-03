<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'

type CategoryKey = 'all' | 'account-content' | 'publish' | 'ai-knowledge' | 'ops'

interface QuickStep {
  index: string
  title: string
  description: string
  link: string
  linkText: string
}

interface TaskLink {
  label: string
  href: string
}

interface TaskCard {
  id: string
  category: Exclude<CategoryKey, 'all'>
  categoryLabel: string
  featured?: boolean
  title: string
  description: string
  icon:
    | 'users'
    | 'file-text'
    | 'workflow'
    | 'send'
    | 'book'
    | 'sparkles'
    | 'bell'
    | 'sliders'
    | 'shield'
  links: TaskLink[]
}

const activeCategory = ref<CategoryKey>('all')

const categories: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: '全部场景' },
  { key: 'account-content', label: '账号与内容' },
  { key: 'publish', label: '录制与发布' },
  { key: 'ai-knowledge', label: '知识库与 AI' },
  { key: 'ops', label: '设置与维护' }
]

const workflowSteps: QuickStep[] = [
  {
    index: '01',
    title: '启用平台并添加账号',
    description: '在受管浏览器中完成平台登录，区分已确认登录、待检查与已失效状态。',
    link: '/guide/accounts',
    linkText: '管理账号'
  },
  {
    index: '02',
    title: '准备与编辑内容',
    description: '统一管理文章、图文和视频，保存标题、正文、封面与本地素材。',
    link: '/guide/content',
    linkText: '编辑内容'
  },
  {
    index: '03',
    title: '录制脚本与变量预设',
    description: '把平台操作录成可复用脚本，并通过变量与预设管理固定栏目与声明。',
    link: '/guide/scripts',
    linkText: '配置脚本'
  },
  {
    index: '04',
    title: '发起任务并核实结果',
    description: '组合内容、账号和脚本执行预检与发布，依据平台作品证据确认终态。',
    link: '/guide/publishing',
    linkText: '了解发布'
  }
]

const taskCards: TaskCard[] = [
  {
    id: 'publish-verify',
    category: 'publish',
    categoryLabel: '录制与发布',
    featured: true,
    title: '发布到多个账号、确认执行结果',
    description: '创建普通或快速发布任务，查看每个账号的排队进度、业务证据与待核实处理步骤。',
    icon: 'send',
    links: [{ label: '完成第一次发布', href: '/guide/publishing' }]
  },
  {
    id: 'record-scripts',
    category: 'publish',
    categoryLabel: '录制与发布',
    featured: true,
    title: '把操作录成可重复使用的流程',
    description: '录制、测试与维护平台发布脚本，并为重复填写的字段创建变量和预设组合。',
    icon: 'workflow',
    links: [
      { label: '发布脚本与录制', href: '/guide/scripts' },
      { label: '变量与预设', href: '/guide/variables' }
    ]
  },
  {
    id: 'accounts-platforms',
    category: 'account-content',
    categoryLabel: '账号与内容',
    title: '添加平台账号、处理登录失效',
    description: '启用或新增平台，添加登录账号，掌握自动检查、手动检查与重新登录的边界。',
    icon: 'users',
    links: [
      { label: '平台管理', href: '/guide/platforms' },
      { label: '账号管理', href: '/guide/accounts' }
    ]
  },
  {
    id: 'content-edit',
    category: 'account-content',
    categoryLabel: '账号与内容',
    title: '写文章、整理图文或视频',
    description: '在内容库和编辑器中创建、筛选与维护不同形态的作品，并准备封面与素材。',
    icon: 'file-text',
    links: [{ label: '管理与编辑内容', href: '/guide/content' }]
  },
  {
    id: 'knowledge-rss',
    category: 'ai-knowledge',
    categoryLabel: '知识库与 AI',
    title: '导入资料、订阅 RSS、检索原文',
    description: '导入文档资料、订阅信息源并构建向量索引，为创作提供可溯源的原文检索。',
    icon: 'book',
    links: [{ label: '知识库与订阅', href: '/guide/knowledge' }]
  },
  {
    id: 'ai-models-studio',
    category: 'ai-knowledge',
    categoryLabel: '知识库与 AI',
    title: '配置模型、生成文案和图片',
    description: '接入对话、向量与图像模型，测试连通性并在 AI 工坊中辅助生成内容。',
    icon: 'sparkles',
    links: [
      { label: 'AI 模型配置', href: '/guide/ai-configuration' },
      { label: 'AI 工坊与创作助手', href: '/guide/ai-studio' }
    ]
  },
  {
    id: 'notifications-jobs',
    category: 'ops',
    categoryLabel: '设置与维护',
    title: '查看任务失败原因、配置通知',
    description: '追踪后台任务进度、排查失败摘要，并配置应用内、系统或 Webhook 外部通知。',
    icon: 'bell',
    links: [{ label: '通知与后台任务', href: '/guide/notifications' }]
  },
  {
    id: 'settings-migration',
    category: 'ops',
    categoryLabel: '设置与维护',
    title: '调整浏览器、更新应用或更换电脑',
    description: '配置受管浏览器与发布行为参数，安全执行应用更新以及跨设备备份恢复。',
    icon: 'sliders',
    links: [
      { label: '设置与日常维护', href: '/guide/settings' },
      { label: '数据迁移', href: '/guide/data-transfer' }
    ]
  },
  {
    id: 'proxy-mcp',
    category: 'ops',
    categoryLabel: '设置与维护',
    title: '配置代理、指纹或外部 AI 客户端',
    description: '管理账号代理节点与指纹浏览器模板，或通过 MCP 协议与外部 AI 客户端安全对接。',
    icon: 'shield',
    links: [
      { label: '代理与指纹', href: '/guide/proxy-fingerprint' },
      { label: '连接 AI 客户端（MCP）', href: '/guide/mcp' }
    ]
  }
]

const filteredCards = computed(() => {
  if (activeCategory.value === 'all') return taskCards
  return taskCards.filter((card) => card.category === activeCategory.value)
})

function openSearch(): void {
  if (typeof document === 'undefined') return
  const searchBtn = document.querySelector<HTMLButtonElement>('.DocSearch-Button')
  searchBtn?.click()
}
</script>

<template>
  <div class="tpus-home">
    <!-- Hero 区域：非对称双栏编辑排版 + 真实桌面预览 -->
    <section class="tpus-hero" aria-labelledby="tpus-hero-title">
      <div class="tpus-hero-bg" aria-hidden="true" />
      <div class="tpus-container tpus-hero-grid">
        <div class="tpus-hero-copy">
          <div class="tpus-hero-eyebrow">
            <span class="tpus-eyebrow-dot" aria-hidden="true" />
            <span>TPUS · Task Playback Unburdening System</span>
            <span class="tpus-eyebrow-sep" aria-hidden="true">·</span>
            <span>桌面应用与 HTTP 服务端</span>
          </div>

          <h1 id="tpus-hero-title" class="tpus-hero-title">
            平台中立的<br />
            <span class="tpus-hero-accent">工作流录制与发布</span>手册
          </h1>

          <p class="tpus-hero-desc">
            TPUS（Task Playback Unburdening System）是一个平台中立的浏览器工作流录制、校验和回放服务。本手册带你从安装启动、登录平台账号、录制脚本到核实发布结果，按真实界面逐步完成每一项操作。
          </p>

          <div class="tpus-hero-actions">
            <a :href="withBase('/guide/getting-started')" class="tpus-btn tpus-btn-primary">
              <span>开始使用</span>
              <svg
                class="tpus-btn-arrow"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a :href="withBase('/guide/publishing')" class="tpus-btn tpus-btn-secondary">
              <span>完成第一次发布</span>
            </a>
            <button type="button" class="tpus-btn tpus-btn-ghost" @click="openSearch">
              <svg
                class="tpus-btn-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <span>搜索手册</span>
              <kbd class="tpus-kbd">⌘K</kbd>
            </button>
          </div>

          <div class="tpus-hero-links">
            <span class="tpus-hero-links-label">常用直达：</span>
            <a :href="withBase('/guide/getting-started#在-mac-上选择安装包')">Mac 安装与首次启动</a>
            <a :href="withBase('/guide/scripts#录制脚本注意事项')">录制脚本注意事项</a>
            <a :href="withBase('/guide/mcp')">MCP 接入</a>
            <a :href="withBase('/faq')">常见问题</a>
          </div>
        </div>

        <!-- 右侧真实桌面窗口预览 -->
        <div class="tpus-hero-visual">
          <div class="tpus-window-frame">
            <div class="tpus-window-chrome">
              <div class="tpus-window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span class="tpus-window-title">Tpus 桌面端 · 仪表盘总览（隔离演示数据）</span>
              <span class="tpus-window-hint">点击放大</span>
            </div>
            <div class="tpus-window-body">
              <img
                :src="withBase('/screenshots/dashboard.png')"
                alt="Tpus 仪表盘界面预览：展示合成账号状态、内容摘要、近期动态与发布记录"
                width="1471"
                height="892"
                loading="eager"
                fetchpriority="high"
                data-lightbox-img
              />
            </div>
            <div class="tpus-window-strip" aria-label="核心发布链路">
              <span class="tpus-strip-item"><strong>01</strong> 账号登录</span>
              <span class="tpus-strip-arrow" aria-hidden="true">→</span>
              <span class="tpus-strip-item"><strong>02</strong> 编辑内容</span>
              <span class="tpus-strip-arrow" aria-hidden="true">→</span>
              <span class="tpus-strip-item"><strong>03</strong> 录制脚本</span>
              <span class="tpus-strip-arrow" aria-hidden="true">→</span>
              <span class="tpus-strip-item"><strong>04</strong> 核实发布</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 四步上手闭环 -->
    <section class="tpus-section" aria-labelledby="tpus-workflow-title">
      <div class="tpus-container">
        <header class="tpus-section-header">
          <div>
            <p class="tpus-section-kicker">GETTING STARTED</p>
            <h2 id="tpus-workflow-title" class="tpus-section-title">首次使用，按四步跑通发布闭环</h2>
          </div>
          <a :href="withBase('/guide/getting-started')" class="tpus-section-more">
            <span>阅读完整初次使用指南</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </a>
        </header>

        <ol class="tpus-steps-grid">
          <li v-for="step in workflowSteps" :key="step.index" class="tpus-step-card">
            <a :href="withBase(step.link)" class="tpus-step-inner">
              <div class="tpus-step-top">
                <span class="tpus-step-num">{{ step.index }}</span>
                <span class="tpus-step-cta">
                  {{ step.linkText }}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </span>
              </div>
              <h3 class="tpus-step-title">{{ step.title }}</h3>
              <p class="tpus-step-desc">{{ step.description }}</p>
            </a>
          </li>
        </ol>
      </div>
    </section>

    <!-- 按任务意图组织的 Bento 导航矩阵 -->
    <section class="tpus-section" aria-labelledby="tpus-tasks-title">
      <div class="tpus-container">
        <header class="tpus-section-header">
          <div>
            <p class="tpus-section-kicker">TASK DIRECTORY</p>
            <h2 id="tpus-tasks-title" class="tpus-section-title">按你要完成的事情阅读</h2>
            <p class="tpus-section-subtitle">
              已有账号和内容可以直接按场景跳转；首次使用建议先完成
              <a :href="withBase('/guide/getting-started')">初次使用</a>。
            </p>
          </div>

          <div class="tpus-filter-group" role="tablist" aria-label="按功能分类筛选">
            <button
              v-for="cat in categories"
              :key="cat.key"
              type="button"
              role="tab"
              :aria-selected="activeCategory === cat.key"
              class="tpus-filter-btn"
              :class="{ 'is-active': activeCategory === cat.key }"
              @click="activeCategory = cat.key"
            >
              {{ cat.label }}
            </button>
          </div>
        </header>

        <div class="tpus-bento-grid">
          <article
            v-for="card in filteredCards"
            :key="card.id"
            class="tpus-task-card"
            :class="{ 'is-featured': card.featured && activeCategory === 'all' }"
          >
            <div class="tpus-task-head">
              <div class="tpus-task-icon" aria-hidden="true">
                <svg
                  v-if="card.icon === 'users'"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <svg
                  v-else-if="card.icon === 'file-text'"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
                <svg
                  v-else-if="card.icon === 'workflow'"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                  <path d="M10 6.5h4.5a2 2 0 0 1 2 2V14" />
                </svg>
                <svg
                  v-else-if="card.icon === 'send'"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
                <svg
                  v-else-if="card.icon === 'book'"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
                <svg
                  v-else-if="card.icon === 'sparkles'"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"
                  />
                </svg>
                <svg
                  v-else-if="card.icon === 'bell'"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                <svg
                  v-else-if="card.icon === 'sliders'"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <line x1="4" y1="21" x2="4" y2="14" />
                  <line x1="4" y1="10" x2="4" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12" y2="3" />
                  <line x1="20" y1="21" x2="20" y2="16" />
                  <line x1="20" y1="12" x2="20" y2="3" />
                  <line x1="1" y1="14" x2="7" y2="14" />
                  <line x1="9" y1="8" x2="15" y2="8" />
                  <line x1="17" y1="16" x2="23" y2="16" />
                </svg>
                <svg
                  v-else
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <span class="tpus-task-tag">{{ card.categoryLabel }}</span>
            </div>

            <h3 class="tpus-task-title">{{ card.title }}</h3>
            <p class="tpus-task-desc">{{ card.description }}</p>

            <div class="tpus-task-links">
              <a
                v-for="item in card.links"
                :key="item.href"
                :href="withBase(item.href)"
                class="tpus-task-link"
              >
                <span>{{ item.label }}</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </a>
            </div>
          </article>
        </div>

        <!-- 辅助入口条：个人资料与 FAQ -->
        <div class="tpus-aux-bar">
          <a :href="withBase('/guide/profile')" class="tpus-aux-item">
            <div>
              <strong>个人资料与会员</strong>
              <span>编辑资料、查看 VIP 权益、邀请记录与退出登录</span>
            </div>
            <span class="tpus-aux-arrow" aria-hidden="true">→</span>
          </a>
          <a :href="withBase('/faq')" class="tpus-aux-item">
            <div>
              <strong>常见问题（FAQ）</strong>
              <span>按报错现象快速排查账号检查、任务排队、浏览器与更新问题</span>
            </div>
            <span class="tpus-aux-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 阅读说明与演示数据声明 -->
    <section class="tpus-section tpus-section-last" aria-labelledby="tpus-notice-title">
      <div class="tpus-container">
        <div class="tpus-notice-card">
          <div class="tpus-notice-badge" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          </div>
          <div class="tpus-notice-content">
            <h2 id="tpus-notice-title" class="tpus-notice-title">阅读说明与截图声明</h2>
            <p>
              手册默认描述桌面应用操作。通过浏览器访问 HTTP
              服务端时，涉及部署访问验证、浏览器路径和组件安装的区别会在对应页面说明。
            </p>
            <p>
              文档中的示例账号、内容、模型和任务仅用于演示操作流程，不代表真实发布、模型推荐或平台可用性保证。不同安装版本的局部入口可能存在差异，以应用实际界面提示为准。
            </p>
            <p>
              截图均采自隔离数据目录的 Tpus
              桌面窗口，使用合成数据。截图只展示管理与准备界面，未向外部平台提交作品，也未调用真实付费模型；操作正式账号前，请先阅读对应章节的确认步骤。
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.tpus-home {
  width: 100%;
  color: var(--tpus-text-1);
}

.tpus-container {
  width: 100%;
  max-width: calc(var(--tpus-home-max-width) + 48px);
  margin: 0 auto;
  padding: 0 24px;
}

/* ── Hero 区 ── */
.tpus-hero {
  position: relative;
  overflow: hidden;
  padding: clamp(36px, 4.5vw, 60px) 0 clamp(34px, 4vw, 56px);
  border-bottom: 1px solid var(--vp-c-divider);
}

.tpus-hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    radial-gradient(ellipse 70% 55% at 72% -10%, var(--tpus-brand-soft-strong), transparent 70%),
    linear-gradient(to right, var(--tpus-grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--tpus-grid-line) 1px, transparent 1px);
  background-size:
    100% 100%,
    36px 36px,
    36px 36px;
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.9) 55%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.9) 55%, transparent 100%);
}

.tpus-hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.18fr);
  gap: clamp(24px, 3.2vw, 44px);
  align-items: center;
}

.tpus-hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  margin-bottom: 18px;
  border-radius: 999px;
  border: 1px solid var(--tpus-border);
  background-color: var(--tpus-surface);
  box-shadow: var(--tpus-shadow-xs);
  font-size: 12px;
  font-weight: 500;
  color: var(--tpus-text-2);
}

.tpus-eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--tpus-brand);
}

.tpus-eyebrow-sep {
  opacity: 0.45;
}

.tpus-hero-title {
  margin: 0 0 16px;
  font-size: clamp(2rem, 1.5rem + 2vw, 3.05rem);
  font-weight: 700;
  line-height: 1.16;
  letter-spacing: -0.03em;
  color: var(--tpus-text-1);
}

.tpus-hero-accent {
  color: var(--tpus-brand);
}

.tpus-hero-desc {
  margin: 0 0 26px;
  max-width: 520px;
  font-size: 15px;
  line-height: 1.75;
  color: var(--tpus-text-2);
}

.tpus-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.tpus-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 40px;
  padding: 0 18px;
  border-radius: var(--tpus-radius-md);
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color var(--tpus-duration-fast) ease,
    border-color var(--tpus-duration-fast) ease,
    color var(--tpus-duration-fast) ease,
    box-shadow var(--tpus-duration-fast) ease,
    transform var(--tpus-duration-fast) var(--tpus-ease);
}

.tpus-btn-primary {
  background-color: var(--tpus-brand);
  border: 1px solid var(--tpus-brand);
  color: #ffffff;
  box-shadow: 0 2px 10px rgba(31, 78, 176, 0.24);
}

.tpus-btn-primary:hover {
  background-color: var(--tpus-brand-hover);
  border-color: var(--tpus-brand-hover);
  transform: translateY(-1px);
}

.tpus-btn-primary:hover .tpus-btn-arrow {
  transform: translateX(3px);
}

.tpus-btn-arrow,
.tpus-btn-icon {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  transition: transform var(--tpus-duration-fast) var(--tpus-ease);
}

.tpus-btn-secondary {
  background-color: var(--tpus-surface);
  border: 1px solid var(--tpus-border);
  color: var(--tpus-text-1);
  box-shadow: var(--tpus-shadow-xs);
}

.tpus-btn-secondary:hover {
  border-color: var(--tpus-brand-border);
  color: var(--tpus-brand);
  transform: translateY(-1px);
}

.tpus-btn-ghost {
  background-color: transparent;
  border: 1px solid transparent;
  color: var(--tpus-text-2);
  padding: 0 12px;
}

.tpus-btn-ghost:hover {
  background-color: var(--tpus-surface-subtle);
  color: var(--tpus-text-1);
}

.tpus-kbd {
  padding: 1px 6px;
  border-radius: 5px;
  border: 1px solid var(--tpus-border);
  background-color: var(--tpus-surface);
  font-family: var(--tpus-font-sans);
  font-size: 11px;
  font-weight: 500;
  color: var(--tpus-text-3);
}

.tpus-hero-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  font-size: 12.5px;
  color: var(--tpus-text-3);
}

.tpus-hero-links a {
  color: var(--tpus-text-2);
  text-decoration: none;
  border-bottom: 1px dashed var(--tpus-border-strong);
  transition:
    color var(--tpus-duration-fast) ease,
    border-color var(--tpus-duration-fast) ease;
}

.tpus-hero-links a:hover {
  color: var(--tpus-brand);
  border-color: var(--tpus-brand);
}

/* ── 右侧桌面预览窗口 ── */
.tpus-window-frame {
  border-radius: var(--tpus-radius-lg);
  border: 1px solid var(--tpus-border);
  background-color: var(--tpus-surface);
  box-shadow: var(--tpus-shadow-window);
  overflow: hidden;
}

.tpus-window-chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  background-color: var(--tpus-surface-subtle);
}

.tpus-window-dots {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.tpus-window-dots span {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background-color: var(--tpus-border-strong);
}

.tpus-window-title {
  font-size: 11.5px;
  font-weight: 500;
  color: var(--tpus-text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tpus-window-hint {
  flex-shrink: 0;
  padding: 2px 7px;
  border-radius: 999px;
  background-color: var(--tpus-surface);
  border: 1px solid var(--tpus-border);
  font-size: 10.5px;
  font-weight: 500;
  color: var(--tpus-text-3);
}

.tpus-window-body {
  background-color: var(--tpus-bg);
  overflow: hidden;
}

.tpus-window-body img {
  display: block;
  width: 100%;
  height: auto;
  cursor: zoom-in;
  transition: transform var(--tpus-duration-base) var(--tpus-ease);
}

.tpus-window-body img:hover {
  transform: scale(1.012);
}

.tpus-window-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 10px;
  padding: 10px 14px;
  border-top: 1px solid var(--vp-c-divider);
  background-color: var(--tpus-surface);
  font-size: 12px;
  color: var(--tpus-text-2);
}

.tpus-strip-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.tpus-strip-item strong {
  color: var(--tpus-brand);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.tpus-strip-arrow {
  color: var(--tpus-text-3);
  opacity: 0.6;
}

/* ── 通用区块排版 ── */
.tpus-section {
  padding: clamp(36px, 4.5vw, 56px) 0 0;
}

.tpus-section-last {
  padding-bottom: clamp(48px, 5vw, 72px);
}

.tpus-section-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 22px;
}

.tpus-section-kicker {
  margin: 0 0 6px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--tpus-brand);
}

.tpus-section-title {
  margin: 0;
  font-size: clamp(1.3rem, 1.15rem + 0.6vw, 1.65rem);
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: var(--tpus-text-1);
}

.tpus-section-subtitle {
  margin: 8px 0 0;
  font-size: 14px;
  color: var(--tpus-text-2);
}

.tpus-section-subtitle a {
  color: var(--tpus-brand);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.tpus-section-more {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
  color: var(--tpus-brand);
  text-decoration: none;
  transition: gap var(--tpus-duration-fast) ease;
}

.tpus-section-more:hover {
  gap: 7px;
}

.tpus-section-more svg {
  width: 15px;
  height: 15px;
}

/* ── 四步上手闭环卡片 ── */
.tpus-steps-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.tpus-step-card {
  display: flex;
}

.tpus-step-inner {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 18px;
  border-radius: var(--tpus-radius-md);
  border: 1px solid var(--tpus-border);
  background-color: var(--tpus-surface);
  box-shadow: var(--tpus-shadow-xs);
  text-decoration: none;
  transition:
    border-color var(--tpus-duration-fast) ease,
    box-shadow var(--tpus-duration-fast) ease,
    transform var(--tpus-duration-fast) var(--tpus-ease);
}

.tpus-step-inner:hover {
  border-color: var(--tpus-brand-border);
  box-shadow: var(--tpus-shadow-sm);
  transform: translateY(-2px);
}

.tpus-step-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 14px;
}

.tpus-step-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background-color: var(--tpus-brand-soft);
  border: 1px solid var(--tpus-brand-border);
  color: var(--tpus-brand);
  font-size: 12.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.tpus-step-cta {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 12px;
  font-weight: 600;
  color: var(--tpus-text-3);
  transition: color var(--tpus-duration-fast) ease;
}

.tpus-step-cta svg {
  width: 13px;
  height: 13px;
}

.tpus-step-inner:hover .tpus-step-cta {
  color: var(--tpus-brand);
}

.tpus-step-title {
  margin: 0 0 8px;
  font-size: 15px;
  font-weight: 650;
  line-height: 1.4;
  color: var(--tpus-text-1);
}

.tpus-step-desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.65;
  color: var(--tpus-text-2);
}

/* ── 场景筛选器 ── */
.tpus-filter-group {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  border-radius: var(--tpus-radius-md);
  border: 1px solid var(--tpus-border);
  background-color: var(--tpus-surface-subtle);
}

.tpus-filter-btn {
  height: 30px;
  padding: 0 12px;
  border-radius: 7px;
  border: none;
  background-color: transparent;
  color: var(--tpus-text-2);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color var(--tpus-duration-fast) ease,
    color var(--tpus-duration-fast) ease,
    box-shadow var(--tpus-duration-fast) ease;
}

.tpus-filter-btn:hover {
  color: var(--tpus-text-1);
}

.tpus-filter-btn.is-active {
  background-color: var(--tpus-surface);
  color: var(--tpus-brand);
  font-weight: 600;
  box-shadow: var(--tpus-shadow-xs);
}

/* ── Bento 任务矩阵 ── */
.tpus-bento-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 14px;
}

.tpus-task-card {
  grid-column: span 2;
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: var(--tpus-radius-md);
  border: 1px solid var(--tpus-border);
  background-color: var(--tpus-surface);
  box-shadow: var(--tpus-shadow-xs);
  transition:
    border-color var(--tpus-duration-fast) ease,
    box-shadow var(--tpus-duration-fast) ease,
    transform var(--tpus-duration-fast) var(--tpus-ease);
}

.tpus-task-card.is-featured {
  grid-column: span 3;
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--tpus-surface) 95%, var(--tpus-brand) 5%) 0%,
    var(--tpus-surface) 100%
  );
  border-color: var(--tpus-brand-border);
}

.tpus-task-card:hover {
  border-color: var(--tpus-brand-border);
  box-shadow: var(--tpus-shadow-sm);
  transform: translateY(-2px);
}

.tpus-task-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.tpus-task-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background-color: var(--tpus-surface-subtle);
  border: 1px solid var(--tpus-border);
  color: var(--tpus-brand);
}

.tpus-task-card.is-featured .tpus-task-icon {
  background-color: var(--tpus-brand-soft);
  border-color: var(--tpus-brand-border);
}

.tpus-task-icon svg {
  width: 17px;
  height: 17px;
}

.tpus-task-tag {
  font-size: 11.5px;
  font-weight: 500;
  color: var(--tpus-text-3);
}

.tpus-task-title {
  margin: 0 0 8px;
  font-size: 15.5px;
  font-weight: 650;
  line-height: 1.4;
  color: var(--tpus-text-1);
}

.tpus-task-desc {
  margin: 0 0 18px;
  flex-grow: 1;
  font-size: 13px;
  line-height: 1.65;
  color: var(--tpus-text-2);
}

.tpus-task-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tpus-task-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid var(--tpus-border);
  background-color: var(--tpus-surface-subtle);
  color: var(--tpus-text-1);
  font-size: 12.5px;
  font-weight: 500;
  text-decoration: none;
  transition:
    background-color var(--tpus-duration-fast) ease,
    border-color var(--tpus-duration-fast) ease,
    color var(--tpus-duration-fast) ease;
}

.tpus-task-link:hover {
  background-color: var(--tpus-brand-soft);
  border-color: var(--tpus-brand-border);
  color: var(--tpus-brand);
}

.tpus-task-link svg {
  width: 13px;
  height: 13px;
  opacity: 0.7;
}

/* ── 辅助入口条 ── */
.tpus-aux-bar {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 14px;
}

.tpus-aux-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 16px 20px;
  border-radius: var(--tpus-radius-md);
  border: 1px solid var(--tpus-border);
  background-color: var(--tpus-surface);
  text-decoration: none;
  transition:
    border-color var(--tpus-duration-fast) ease,
    box-shadow var(--tpus-duration-fast) ease,
    transform var(--tpus-duration-fast) var(--tpus-ease);
}

.tpus-aux-item:hover {
  border-color: var(--tpus-brand-border);
  box-shadow: var(--tpus-shadow-sm);
  transform: translateY(-1px);
}

.tpus-aux-item strong {
  display: block;
  margin-bottom: 3px;
  font-size: 14.5px;
  font-weight: 600;
  color: var(--tpus-text-1);
}

.tpus-aux-item span {
  display: block;
  font-size: 12.5px;
  color: var(--tpus-text-2);
}

.tpus-aux-arrow {
  flex-shrink: 0;
  font-size: 16px;
  color: var(--tpus-brand);
}

/* ── 阅读说明卡片 ── */
.tpus-notice-card {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 22px 24px;
  border-radius: var(--tpus-radius-md);
  border: 1px solid var(--tpus-border);
  border-left: 3px solid var(--tpus-brand);
  background-color: var(--tpus-surface);
  box-shadow: var(--tpus-shadow-xs);
}

.tpus-notice-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: var(--tpus-brand-soft);
  color: var(--tpus-brand);
}

.tpus-notice-badge svg {
  width: 17px;
  height: 17px;
}

.tpus-notice-title {
  margin: 0 0 8px;
  font-size: 14.5px;
  font-weight: 650;
  color: var(--tpus-text-1);
}

.tpus-notice-content p {
  margin: 0 0 8px;
  font-size: 13px;
  line-height: 1.7;
  color: var(--tpus-text-2);
}

.tpus-notice-content p:last-child {
  margin-bottom: 0;
}

/* ── 响应式适配（1024 / 768 / 375） ── */
@media (max-width: 1024px) {
  .tpus-hero-grid {
    grid-template-columns: 1fr;
  }

  .tpus-steps-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .tpus-bento-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .tpus-task-card,
  .tpus-task-card.is-featured {
    grid-column: span 1;
  }
}

@media (max-width: 640px) {
  .tpus-container {
    padding: 0 16px;
  }

  .tpus-steps-grid,
  .tpus-bento-grid,
  .tpus-aux-bar {
    grid-template-columns: 1fr;
  }

  .tpus-window-strip {
    justify-content: flex-start;
  }

  .tpus-notice-card {
    flex-direction: column;
    padding: 18px;
  }
}
</style>
