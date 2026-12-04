<script setup lang="ts">
import { Primitive, type PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

const props = withDefaults(defineProps<PrimitiveProps & {
  /** `inative` mantido por compatibilidade com o moon. */
  variant?: 'active' | 'inactive' | 'inative'
  class?: HTMLAttributes['class']
}>(), {
  as: 'button',
  variant: 'inactive',
})
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :data-active="variant === 'active' ? '' : undefined"
    :class="cn(
      'group/sb relative flex h-9 w-full items-center justify-start gap-3 rounded-md px-3 text-sm font-medium transition-colors',
      'outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
      '[&_svg]:size-[18px] [&_svg]:shrink-0',
      variant === 'active'
        ? 'bg-primary-soft text-primary-soft-foreground [&_svg]:text-primary'
        : 'text-muted hover:bg-surface-muted hover:text-foreground dark:hover:bg-white/5',
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>
