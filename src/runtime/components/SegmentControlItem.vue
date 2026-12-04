<script setup lang="ts">
import { RadioGroupItem } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

const props = defineProps<{
  value: string
  disabled?: boolean
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <RadioGroupItem
    :value="value"
    :disabled="disabled"
    :class="cn(
      'inline-flex h-full cursor-pointer items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium whitespace-nowrap text-muted transition-[color,background-color,box-shadow] duration-150',
      'outline-hidden hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
      'data-[state=checked]:bg-surface data-[state=checked]:text-foreground data-[state=checked]:shadow-sm data-[state=checked]:ring-1 data-[state=checked]:ring-border',
      'dark:data-[state=checked]:bg-neutral-700 dark:data-[state=checked]:ring-white/5',
      props.class,
    )"
  >
    <slot />
  </RadioGroupItem>
</template>
