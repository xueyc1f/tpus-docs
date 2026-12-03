<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'

interface LightboxState {
  src: string
  alt: string
}

const route = useRoute()
const active = ref<LightboxState | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)
let lastFocusedElement: HTMLElement | null = null

function openLightbox(img: HTMLImageElement): void {
  if (!img.src) return
  lastFocusedElement =
    document.activeElement instanceof HTMLElement ? document.activeElement : null
  active.value = {
    src: img.currentSrc || img.src,
    alt: img.alt || '界面截图预览'
  }
  document.body.style.overflow = 'hidden'
  void nextTick(() => {
    closeButtonRef.value?.focus()
  })
}

function closeLightbox(): void {
  if (!active.value) return
  active.value = null
  document.body.style.overflow = ''
  if (lastFocusedElement && lastFocusedElement.isConnected) {
    lastFocusedElement.focus()
  }
  lastFocusedElement = null
}

function handleDocumentClick(event: MouseEvent): void {
  const target = event.target
  if (!(target instanceof HTMLImageElement)) return
  if (target.closest('.tpus-lightbox-backdrop')) return
  const isDocScreenshot = Boolean(
    target.closest('.vp-doc') || target.hasAttribute('data-lightbox-img')
  )
  if (!isDocScreenshot) return
  event.preventDefault()
  openLightbox(target)
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && active.value) {
    event.preventDefault()
    closeLightbox()
  }
}

onMounted(() => {
  document.addEventListener('click', handleDocumentClick)
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleDocumentClick)
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})

watch(
  () => route.path,
  () => {
    closeLightbox()
  }
)
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <Transition name="tpus-lightbox">
        <div
          v-if="active"
          class="tpus-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          :aria-label="active.alt"
          @click.self="closeLightbox"
        >
          <div class="tpus-lightbox-panel">
            <div class="tpus-lightbox-toolbar">
              <span class="tpus-lightbox-caption">{{ active.alt }}</span>
              <button
                ref="closeButtonRef"
                type="button"
                class="tpus-lightbox-close"
                aria-label="关闭预览"
                @click="closeLightbox"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                <span>关闭</span>
                <kbd>Esc</kbd>
              </button>
            </div>
            <div class="tpus-lightbox-stage" @click.self="closeLightbox">
              <img :src="active.src" :alt="active.alt" class="tpus-lightbox-image" />
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </ClientOnly>
</template>

<style scoped>
.tpus-lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background-color: rgba(10, 14, 24, 0.78);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.tpus-lightbox-panel {
  display: flex;
  flex-direction: column;
  width: min(1320px, 100%);
  max-height: calc(100vh - 40px);
  border-radius: var(--tpus-radius-lg);
  border: 1px solid rgba(255, 255, 255, 0.14);
  background-color: #121620;
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.55);
  overflow: hidden;
}

.tpus-lightbox-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  background-color: rgba(255, 255, 255, 0.03);
}

.tpus-lightbox-caption {
  font-size: 13px;
  font-weight: 500;
  color: #d6dce8;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tpus-lightbox-close {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  height: 30px;
  padding: 0 10px;
  border-radius: var(--tpus-radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.16);
  background-color: rgba(255, 255, 255, 0.06);
  color: #eef2fa;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color var(--tpus-duration-fast) ease,
    border-color var(--tpus-duration-fast) ease;
}

.tpus-lightbox-close:hover {
  background-color: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.28);
}

.tpus-lightbox-close svg {
  width: 14px;
  height: 14px;
}

.tpus-lightbox-close kbd {
  padding: 1px 5px;
  border-radius: 4px;
  background-color: rgba(255, 255, 255, 0.1);
  font-family: var(--tpus-font-sans);
  font-size: 10.5px;
  color: #bcc5d6;
}

.tpus-lightbox-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  overflow: auto;
}

.tpus-lightbox-image {
  display: block;
  max-width: 100%;
  max-height: calc(100vh - 130px);
  width: auto;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
}

.tpus-lightbox-enter-active,
.tpus-lightbox-leave-active {
  transition: opacity var(--tpus-duration-base) var(--tpus-ease);
}

.tpus-lightbox-enter-from,
.tpus-lightbox-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .tpus-lightbox-backdrop {
    padding: 10px;
  }

  .tpus-lightbox-close kbd {
    display: none;
  }
}
</style>
