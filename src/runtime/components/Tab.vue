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
      'relative inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium whitespace-nowrap text-muted transition-colors',
      'outline-hidden hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
      'data-[state=active]:text-foreground',
      'group-data-[variant=line]/tabs:mb-1.5 group-data-[variant=line]/tabs:hover:bg-surface-muted dark:group-data-[variant=line]/tabs:hover:bg-white/5',
      'group-data-[variant=pills]/tabs:h-8 group-data-[variant=pills]/tabs:data-[state=active]:bg-surface group-data-[variant=pills]/tabs:data-[state=active]:shadow-sm dark:group-data-[variant=pills]/tabs:data-[state=active]:bg-neutral-700',
      props.class,
    )"
  >
    <slot />
  </TabsTrigger>
</template>
