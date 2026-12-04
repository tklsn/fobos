import { addCollection } from '@iconify/vue'
import lucide from '@iconify-json/lucide/icons.json'

// Ícones offline no playground (sem depender da API do Iconify).
export default defineNuxtPlugin(() => {
  addCollection(lucide)
})
