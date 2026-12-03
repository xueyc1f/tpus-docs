<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import ReadingProgress from './ReadingProgress.vue'
import DocHeaderMeta from './DocHeaderMeta.vue'
import ImageLightbox from './ImageLightbox.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #layout-top>
      <ReadingProgress />
    </template>
    <template #doc-before>
      <DocHeaderMeta />
    </template>
    <template #layout-bottom>
      <ImageLightbox />
    </template>
  </Layout>
</template>
