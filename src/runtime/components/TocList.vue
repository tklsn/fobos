<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { useFobosLocale } from '../composables/useFobosLocale'

/** Índice de seções (`#id`). Clicar rola suavemente até a âncora. */
defineProps<{
  items: { id: string, label: string, level?: number }[]
  /** `id` do item ativo (ex.: seção visível no momento). */
  active?: string
  class?: HTMLAttributes['class']
}>()

const { t } = useFobosLocale()

function scrollTo(event: MouseEvent, id: string) {
  const target = document.getElementById(id)
  if (!target) return
  event.preventDefault()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}
</script>

<template>
  <nav
    :aria-label="t('toc')"
    :class="cn('text-sm', $props.class)"
  >
    <p class="mb-2 text-xs font-semibold tracking-wide text-muted uppercase">
      {{ t('toc') }}
    </p>
    <ul class="flex flex-col">
      <li
        v-for="item in items"
        :key="item.id"
      >
        <a
          :href="`#${item.id}`"
          :aria-current="active === item.id ? 'location' : undefined"
          :style="{ paddingLeft: `${((item.level ?? 1) - 1) * 0.75 + 0.75}rem` }"
          :class="cn(
            'block border-l-2 py-1 pr-2 leading-snug outline-hidden transition-colors focus-visible:ring-2 focus-visible:ring-ring',
            active === item.id
              ? 'border-primary font-medium text-primary'
              : 'border-border text-muted hover:border-border-strong hover:text-foreground',
          )"
          @click="scrollTo($event, item.id)"
        >
          {{ item.label }}
        </a>
      </li>
    </ul>
  </nav>
</template>
