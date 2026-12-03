<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'

const { frontmatter } = useData()
const route = useRoute()

const progress = ref(0)
let frameId: number | null = null

const isDocPage = computed(() => {
  const layout = frontmatter.value.layout
  return layout !== 'home' && layout !== 'page'
})

function updateProgress(): void {
  frameId = null
  if (typeof window === 'undefined' || !isDocPage.value) {
    progress.value = 0
    return
  }
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
  if (scrollHeight <= 0) {
    progress.value = 0
    return
  }
  const ratio = window.scrollY / scrollHeight
  progress.value = Math.min(1, Math.max(0, ratio))
}

function scheduleUpdate(): void {
  if (frameId !== null) return
  frameId = window.requestAnimationFrame(updateProgress)
}

onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleUpdate)
  window.removeEventListener('resize', scheduleUpdate)
  if (frameId !== null) {
    window.cancelAnimationFrame(frameId)
  }
})

watch(
  () => route.path,
  () => {
    progress.value = 0
    if (typeof window !== 'undefined') {
      window.requestAnimationFrame(updateProgress)
    }
  }
)
</script>

<template>
  <div v-if="isDocPage" class="tpus-progress-track" aria-hidden="true">
    <div class="tpus-progress-bar" :style="{ transform: `scaleX(${progress})` }" />
  </div>
</template>

<style scoped>
.tpus-progress-track {
  position: fixed;
  top: var(--vp-nav-height);
  left: 0;
  right: 0;
  height: 2px;
  z-index: 40;
  pointer-events: none;
  background: transparent;
}

.tpus-progress-bar {
  width: 100%;
  height: 100%;
  transform-origin: left center;
  background: linear-gradient(90deg, var(--tpus-brand), var(--tpus-brand-hover));
  will-change: transform;
}
</style>
