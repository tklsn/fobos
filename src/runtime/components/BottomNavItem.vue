<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { useFobosLocale } from '../composables/useFobosLocale'
import Icon from './Icon.vue'

/** Item da `<BottomNav>`. Com `to` vira link (NuxtLink); sem `to`, botão. */
const props = defineProps<{
  label: string
  /** Ícone Iconify, ex.: `lucide:home`. */
  icon?: string
  to?: string
  active?: boolean
  /** Indicador de atividade em segundo plano (ex.: geração em andamento). */
  dot?: boolean
  class?: HTMLAttributes['class']
}>()

const { t } = useFobosLocale()

const classes = computed(() => cn(
  'relative flex min-h-11 min-w-11 flex-1 flex-col items-center justify-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium outline-hidden transition-colors focus-visible:ring-2 focus-visible:ring-ring',
  props.active ? 'text-primary' : 'text-muted hover:text-foreground',
  props.class,
))
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    :class="classes"
    :aria-current="active ? 'page' : undefined"
  >
    <Icon
      v-if="icon"
      :icon="icon"
      class="size-5"
    />
    <span>{{ label }}</span>
    <span
      v-if="dot"
      class="absolute top-1.5 right-3 size-2 animate-pulse rounded-full bg-primary"
      role="img"
      :aria-label="t('generating')"
    />
  </NuxtLink>
  <button
    v-else
    type="button"
    :class="classes"
    :aria-current="active ? 'true' : undefined"
  >
    <Icon
      v-if="icon"
      :icon="icon"
      class="size-5"
    />
    <span>{{ label }}</span>
    <span
      v-if="dot"
      class="absolute top-1.5 right-3 size-2 animate-pulse rounded-full bg-primary"
      role="img"
      :aria-label="t('generating')"
    />
  </button>
</template>
