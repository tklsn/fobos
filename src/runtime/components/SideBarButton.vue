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

const base = 'text-md flex items-center justify-start gap-2 rounded-l-md px-3 py-2 transition-all outline-hidden focus-visible:ring-2 focus-visible:ring-primary-500 disabled:opacity-50'
const active = 'bg-neutral-700 text-white hover:bg-primary-600'
const inactive = 'bg-transparent text-foreground hover:bg-primary-500 hover:text-white dark:text-background dark:hover:bg-primary-50 dark:hover:text-foreground'
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :class="cn(base, variant === 'active' ? active : inactive, props.class)"
  >
    <slot />
  </Primitive>
</template>
