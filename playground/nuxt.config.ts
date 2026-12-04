export default defineNuxtConfig({
  modules: ['../src/module'],
  devtools: { enabled: true },
  future: {
    // Antecipa o comportamento do Nuxt 5
    compatibilityVersion: 5,
  },
  compatibilityDate: '2026-12-01',
  fobos: {
    dark: true,
    locale: 'pt-BR',
  },
})
