import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './styles/tokens.css'
import './styles/layout.css'
import './styles/prose.css'
import Layout from './components/Layout.vue'
import HomePage from './components/HomePage.vue'

const theme: Theme = {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomePage', HomePage)
  }
}

export default theme
