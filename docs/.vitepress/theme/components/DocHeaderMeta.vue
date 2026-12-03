<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'

interface SidebarItem {
  text?: string
  link?: string
  items?: SidebarItem[]
}

const { theme, frontmatter } = useData()
const route = useRoute()

const readingMinutes = ref<number | null>(null)

function normalizePath(path: string): string {
  return path.replace(/\.html$/, '').replace(/\/$/, '') || '/'
}

const activeSection = computed<{ group: string; title: string } | null>(() => {
  const layout = frontmatter.value.layout
  if (layout === 'home' || layout === 'page') return null

  const sidebar = theme.value.sidebar
  if (!Array.isArray(sidebar)) return null

  const current = normalizePath(route.path)
  for (const group of sidebar as SidebarItem[]) {
    if (!Array.isArray(group.items)) continue
    for (const item of group.items) {
      if (item.link && normalizePath(item.link) === current) {
        return {
          group: group.text ?? '操作手册',
          title: item.text ?? ''
        }
      }
    }
  }
  return null
})

function computeReadingTime(): void {
  if (typeof document === 'undefined') return
  const docEl = document.querySelector('.vp-doc')
  if (!docEl) {
    readingMinutes.value = null
    return
  }
  const text = (docEl.textContent ?? '').replace(/\s+/g, '')
  if (!text.length) {
    readingMinutes.value = null
    return
  }
  // 中文技术手册按约 360 字/分钟估算
  readingMinutes.value = Math.max(1, Math.ceil(text.length / 360))
}

onMounted(() => {
  void nextTick(computeReadingTime)
})

watch(
  () => route.path,
  () => {
    void nextTick(computeReadingTime)
  }
)
</script>

<template>
  <div v-if="activeSection" class="tpus-doc-meta">
    <nav class="tpus-breadcrumb" aria-label="文档位置">
      <a class="tpus-breadcrumb-link" :href="withBase('/')">首页</a>
      <span class="tpus-breadcrumb-sep" aria-hidden="true">/</span>
      <span class="tpus-breadcrumb-group">{{ activeSection.group }}</span>
    </nav>
    <span v-if="readingMinutes" class="tpus-reading-time">
      <svg
        class="tpus-meta-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15 14" />
      </svg>
      约 {{ readingMinutes }} 分钟阅读
    </span>
  </div>
</template>

<style scoped>
.tpus-doc-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-bottom: 14px;
  font-size: 12.5px;
  color: var(--tpus-text-3);
}

.tpus-breadcrumb {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.tpus-breadcrumb-link {
  color: var(--tpus-text-3);
  text-decoration: none;
  transition: color var(--tpus-duration-fast) ease;
}

.tpus-breadcrumb-link:hover {
  color: var(--tpus-brand);
}

.tpus-breadcrumb-sep {
  opacity: 0.55;
}

.tpus-breadcrumb-group {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  background-color: var(--tpus-brand-soft);
  color: var(--tpus-brand);
  font-size: 11.5px;
  font-weight: 600;
}

.tpus-reading-time {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-variant-numeric: tabular-nums;
}

.tpus-meta-icon {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
}
</style>
