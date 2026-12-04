// @ts-check
import { createConfigForNuxt } from '@nuxt/eslint-config/flat'

export default createConfigForNuxt({
  features: {
    tooling: true,
    stylistic: {
      quotes: 'single',
      semi: false,
    },
  },
  dirs: {
    src: ['./playground', './src'],
  },
}).append({
  ignores: ['dist', '**/.nuxt', '**/.output', 'node_modules'],
}).append({
  rules: {
    'vue/multi-word-component-names': 'off',
    'vue/no-multiple-template-root': 'off',
    'vue/html-self-closing': 'off',
  },
})
