<script setup lang="ts">
import { Primitive, type PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

interface CardBaseProps extends PrimitiveProps {
  variant?: 'default' | 'primary' | 'danger' | 'success' | 'warning'
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<CardBaseProps>(), {
  as: 'article',
  variant: 'default',
})

const variants: Record<NonNullable<CardBaseProps['variant']>, string> = {
  default: 'border-foreground/25 bg-neutral-100 dark:border-background/25 dark:bg-neutral-800',
  primary: 'border-primary-600 bg-primary-600 text-white dark:border-primary-500 dark:bg-primary-500',
  danger: 'border-red-500 bg-red-500 text-white',
  success: 'border-emerald-500 bg-emerald-500 text-white',
  warning: 'border-yellow-500 bg-yellow-500',
}
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :class="cn('flex rounded-md border transition-all', variants[variant], props.class)"
  >
    <slot />
  </Primitive>
</template>
