<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

const props = defineProps<{
  /** Alterna o fundo das linhas. */
  striped?: boolean
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div class="w-full overflow-x-auto rounded-xl border border-border bg-surface shadow-xs">
    <table
      :data-striped="striped ? '' : undefined"
      :class="cn(
        'group/table w-full caption-bottom text-sm',
        '[&_thead]:bg-surface-muted [&_thead_tr]:border-b [&_thead_tr]:border-border',
        '[&_tbody_tr]:border-b [&_tbody_tr]:border-border [&_tbody_tr:last-child]:border-0 [&_tbody_tr]:transition-colors [&_tbody_tr:hover]:bg-surface-muted/70',
        'data-[striped]:[&_tbody_tr:nth-child(even)]:bg-surface-muted/50',
        props.class,
      )"
    >
      <slot />
    </table>
  </div>
</template>
