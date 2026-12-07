<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'
import { useFobosLocale } from '../composables/useFobosLocale'

/** Placeholder de carregamento. Anuncia `aria-busy` e um rótulo acessível. */
const props = withDefaults(defineProps<{
  variant?: 'line' | 'block' | 'circle'
  width?: string | number
  height?: string | number
  label?: string
  class?: HTMLAttributes['class']
}>(), {
  variant: 'line',
})

const { t } = useFobosLocale()

const variants = {
  line: 'h-4 rounded-md',
  block: 'h-24 rounded-lg',
  circle: 'aspect-square rounded-full',
} as const

const size = computed(() => {
  const toCss = (v: string | number | undefined) => (typeof v === 'number' ? `${v}px` : v)
  return {
    width: toCss(props.width ?? (props.variant === 'line' ? '100%' : undefined)),
    height: toCss(props.height),
  }
})
</script>

<template>
  <div
    role="status"
    aria-busy="true"
    :aria-label="label ?? t('loading')"
    :class="cn('animate-pulse bg-surface-muted', variants[variant], props.class)"
    :style="size"
  />
</template>
