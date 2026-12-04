<script setup lang="ts">
import { SplitterGroup, SplitterPanel, SplitterResizeHandle } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

/** Divide a área em dois painéis redimensionáveis (slots `a` e `b`). */
const props = withDefaults(defineProps<{
  direction?: 'horizontal' | 'vertical'
  defaultSize?: [number, number]
  minSize?: number
  /** Persiste o tamanho no localStorage com esta chave. */
  autoSaveId?: string
  class?: HTMLAttributes['class']
}>(), {
  direction: 'horizontal',
  defaultSize: () => [50, 50],
  minSize: 10,
})
</script>

<template>
  <SplitterGroup
    :direction="direction"
    :auto-save-id="autoSaveId"
    :class="cn('size-full', props.class)"
  >
    <SplitterPanel
      :default-size="defaultSize[0]"
      :min-size="minSize"
    >
      <slot name="a" />
    </SplitterPanel>
    <SplitterResizeHandle
      :class="cn(
        'group/handle relative flex items-center justify-center bg-border outline-hidden transition-colors hover:bg-primary/60 focus-visible:bg-primary data-[state=drag]:bg-primary',
        direction === 'horizontal'
          ? 'w-px after:absolute after:inset-y-0 after:-inset-x-1.5'
          : 'h-px after:absolute after:inset-x-0 after:-inset-y-1.5',
      )"
    >
      <div
        :class="cn(
          'z-10 rounded-full border border-border-strong bg-surface shadow-xs transition-colors group-hover/handle:border-primary group-data-[state=drag]/handle:border-primary',
          direction === 'horizontal' ? 'h-8 w-1.5' : 'h-1.5 w-8',
        )"
      />
    </SplitterResizeHandle>
    <SplitterPanel
      :default-size="defaultSize[1]"
      :min-size="minSize"
    >
      <slot name="b" />
    </SplitterPanel>
  </SplitterGroup>
</template>
