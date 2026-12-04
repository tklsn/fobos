export default defineNuxtConfig({
  modules: ['../../../src/module'],
  compatibilityDate: '2026-12-01',
  fobos: {
    prefix: 'F',
    locale: 'en',
    messages: { en: { addFile: 'Upload!' } },
  },
})
