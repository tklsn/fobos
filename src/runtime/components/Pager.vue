<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { useFobosLocale } from '../composables/useFobosLocale'

/** Navegação anterior/próximo (ex.: entre seções de um documento). */
defineProps<{
  prev?: { label: string, to: string }
  next?: { label: string, to: string, disabled?: boolean }
  class?: HTMLAttributes['class']
}>()

const { t } = useFobosLocale()

const card = 'flex min-w-0 flex-1 flex-col gap-0.5 rounded-lg border border-border bg-surface px-4 py-3 outline-hidden transition-colors focus-visible:ring-2 focus-visible:ring-ring'
</script>

<template>
  <nav
    :aria-label="t('pagination')"
    :class="cn('flex items-stretch gap-3', $props.class)"
  >
    <NuxtLink
      v-if="prev"
      :to="prev.to"
      :class="cn(card, 'items-start hover:border-border-strong hover:bg-surface-muted')"
    >
      <span class="text-xs text-muted">{{ t('previous') }}</span>
      <span class="truncate text-sm font-medium text-foreground">{{ prev.label }}</span>
    </NuxtLink>
    <span
      v-else
      class="flex-1"
    />
    <span
      v-if="next?.disabled"
      :class="cn(card, 'items-end opacity-50')"
      aria-disabled="true"
    >
      <span class="text-xs text-muted">{{ t('next') }}</span>
      <span class="truncate text-sm font-medium text-foreground">{{ next.label }}</span>
    </span>
    <NuxtLink
      v-else-if="next"
      :to="next.to"
      :class="cn(card, 'items-end hover:border-border-strong hover:bg-surface-muted')"
    >
      <span class="text-xs text-muted">{{ t('next') }}</span>
      <span class="truncate text-sm font-medium text-foreground">{{ next.label }}</span>
    </NuxtLink>
  </nav>
</template>
