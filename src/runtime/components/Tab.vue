<script setup lang="ts">
import { TabsTrigger } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

const props = defineProps<{
  value: string
  disabled?: boolean
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <TabsTrigger
    :value="value"
    :disabled="disabled"
    :class="cn(
      'shrink-0 border border-transparent p-3 text-sm font-medium text-neutral-400 transition-all outline-hidden hover:text-neutral-500 focus-visible:ring-2 focus-visible:ring-primary-500 disabled:opacity-50',
      'data-[state=active]:rounded-t-md data-[state=active]:border-foreground/25 data-[state=active]:border-b-0 data-[state=active]:bg-neutral-100 data-[state=active]:px-6 data-[state=active]:text-primary-500',
      'dark:data-[state=active]:border-background/25 dark:data-[state=active]:bg-neutral-800',
      props.class,
    )"
  >
    <slot />
  </TabsTrigger>
</template>
