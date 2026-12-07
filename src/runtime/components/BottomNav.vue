<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { useFobosLocale } from '../composables/useFobosLocale'
import BottomNavItem from './BottomNavItem.vue'

/**
 * Barra inferior fixa (celular). Itens via `items` ou como `<BottomNavItem>` no slot padrão.
 * `hidden` a esconde (ex.: com o teclado virtual aberto).
 */
const props = defineProps<{
  items?: { label: string, icon?: string, to?: string, active?: boolean, dot?: boolean }[]
  hidden?: boolean
  class?: HTMLAttributes['class']
}>()

const { t } = useFobosLocale()
</script>

<template>
  <nav
    v-show="!hidden"
    :aria-label="t('bottomNav')"
    :class="cn(
      'fixed inset-x-0 bottom-0 z-40 flex items-stretch gap-1 border-t border-border bg-surface px-2 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))]',
      props.class,
    )"
  >
    <BottomNavItem
      v-for="item in items"
      :key="item.label"
      v-bind="item"
    />
    <slot />
  </nav>
</template>
