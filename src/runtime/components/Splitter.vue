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
        'bg-neutral-300 transition-colors outline-hidden hover:bg-primary-500 focus-visible:bg-primary-500 data-[state=drag]:bg-primary-600 dark:bg-neutral-700',
        direction === 'horizontal' ? 'w-1' : 'h-1',
      )"
    />
    <SplitterPanel
      :default-size="defaultSize[1]"
      :min-size="minSize"
    >
      <slot name="b" />
    </SplitterPanel>
  </SplitterGroup>
</template>
