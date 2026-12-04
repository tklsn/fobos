<script setup lang="ts">
import { TabsIndicator, TabsList, TabsRoot } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from '../composables/cn'

/**
 * Abas. Use `<Tab value>` como gatilhos no slot padrão e `<TabContent value>`
 * no slot `content` para os painéis.
 */
const props = withDefaults(defineProps<{
  orientation?: 'horizontal' | 'vertical'
  activationMode?: 'automatic' | 'manual'
  /** `line`: sublinhado animado. `pills`: fundo destacado. */
  variant?: 'line' | 'pills'
  class?: HTMLAttributes['class']
  listClass?: HTMLAttributes['class']
}>(), {
  orientation: 'horizontal',
  activationMode: 'automatic',
  variant: 'line',
})

const model = defineModel<string>()
</script>

<template>
  <TabsRoot
    v-model="model"
    :orientation="orientation"
    :activation-mode="activationMode"
    :data-variant="variant"
    :class="cn('group/tabs flex flex-col gap-4', props.class)"
  >
    <TabsList
      :class="cn(
        'relative flex shrink-0 items-center',
        variant === 'line'
          ? 'gap-1 overflow-x-auto border-b border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
          : 'w-fit gap-0.5 rounded-lg bg-surface-muted p-1 ring-1 ring-border ring-inset dark:bg-black/20',
        listClass,
      )"
    >
      <slot />
      <TabsIndicator
        v-if="variant === 'line'"
        class="absolute bottom-0 left-0 h-0.5 w-(--reka-tabs-indicator-size) translate-x-(--reka-tabs-indicator-position) rounded-full transition-[width,translate] duration-300 ease-out"
      >
        <div class="size-full rounded-full bg-primary" />
      </TabsIndicator>
    </TabsList>
    <slot name="content" />
  </TabsRoot>
</template>
